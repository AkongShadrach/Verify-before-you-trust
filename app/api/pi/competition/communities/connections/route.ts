import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE_NAME = "cybertrust_pi_session";
type PiSession = { uid: string; username: string; exp: number };
function readSession(value?: string): PiSession | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature), wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as PiSession;
    return typeof payload.uid === "string" && typeof payload.exp === "number" && payload.exp > Math.floor(Date.now()/1000) ? payload : null;
  } catch { return null; }
}
function dbClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CyberTrust community storage is not configured.");
  return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});
}
function fail(message:string,status=400){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});}
function session(request:NextRequest){return readSession(request.cookies.get(COOKIE_NAME)?.value);}
async function isAdmin(db:ReturnType<typeof dbClient>,communityId:string,uid:string){
  const {data,error}=await db.from("cybertrust_pi_competition_community_members").select("role").eq("community_id",communityId).eq("pi_uid",uid).maybeSingle();
  if(error)throw error;
  return data?.role==="owner"||data?.role==="admin";
}
export async function GET(request:NextRequest){
  const auth=session(request); if(!auth)return fail("Your Pi session has expired. Sign in with Pi again.",401);
  try{
    const db=dbClient();
    const {data:members,error:memberError}=await db.from("cybertrust_pi_competition_community_members").select("community_id,role").eq("pi_uid",auth.uid);
    if(memberError)throw memberError;
    const ids=(members||[]).map(x=>x.community_id);
    if(!ids.length)return NextResponse.json({connections:[]},{headers:{"Cache-Control":"private,no-store"}});
    const [left,right]=await Promise.all([
      db.from("cybertrust_pi_competition_community_connections").select("*").in("community_a_id",ids).order("created_at",{ascending:false}),
      db.from("cybertrust_pi_competition_community_connections").select("*").in("community_b_id",ids).order("created_at",{ascending:false})
    ]);
    if(left.error)throw left.error;if(right.error)throw right.error;
    const rows=Array.from(new Map([...(left.data||[]),...(right.data||[])].map(x=>[x.id,x])).values());
    const communityIds=Array.from(new Set(rows.flatMap(x=>[x.community_a_id,x.community_b_id])));
    const {data:communities,error}=await db.from("cybertrust_pi_competition_communities").select("id,name").in("id",communityIds);
    if(error)throw error;
    const names=new Map((communities||[]).map(x=>[x.id,x.name]));
    const roles=new Map((members||[]).map(x=>[x.community_id,x.role]));
    const result=rows.map(x=>({
      connection_id:x.id,community_a_id:x.community_a_id,community_a_name:names.get(x.community_a_id)||"Community",
      community_b_id:x.community_b_id,community_b_name:names.get(x.community_b_id)||"Community",
      status:x.status,requested_by:x.requested_by_pi_uid,created_at:x.created_at,
      received:x.requested_by_pi_uid!==auth.uid && (roles.get(x.community_a_id)==="owner"||roles.get(x.community_a_id)==="admin"||roles.get(x.community_b_id)==="owner"||roles.get(x.community_b_id)==="admin"),
      can_manage:roles.get(x.community_a_id)==="owner"||roles.get(x.community_a_id)==="admin"||roles.get(x.community_b_id)==="owner"||roles.get(x.community_b_id)==="admin"
    }));
    return NextResponse.json({connections:result},{headers:{"Cache-Control":"private,no-store"}});
  }catch(error){console.error("[CyberTrust community connections] GET failed",error);return fail("Community connections could not be loaded.",503);}
}
export async function POST(request:NextRequest){
  const origin=request.headers.get("origin");if(origin&&origin!==request.nextUrl.origin)return fail("Request origin was not accepted.",403);
  const auth=session(request);if(!auth)return fail("Your Pi session has expired. Sign in with Pi again.",401);
  const body=await request.json().catch(()=>null) as Record<string,unknown>|null;
  if(!body||typeof body.action!=="string")return fail("Provide a valid connection action.");
  try{
    const db=dbClient();
    if(body.action==="request"){
      const source=typeof body.source_community_id==="string"?body.source_community_id:"";
      const target=typeof body.target_community_id==="string"?body.target_community_id:"";
      if(!source||!target||source===target)return fail("Choose two different communities.");
      if(!await isAdmin(db,source,auth.uid))return fail("Only community owners and admins can request connections.",403);
      const {data:targetCommunity,error:targetError}=await db.from("cybertrust_pi_competition_communities").select("id,discovery_visibility,competition_requests_enabled").eq("id",target).maybeSingle();
      if(targetError)throw targetError;
      if(!targetCommunity||targetCommunity.discovery_visibility!=="discoverable")return fail("That community is not publicly discoverable.",404);
      if(!targetCommunity.competition_requests_enabled)return fail("That community is not accepting connection requests.",409);
      const {data:existing,error:existingError}=await db.from("cybertrust_pi_competition_community_connections").select("id,status").or(`and(community_a_id.eq.${source},community_b_id.eq.${target}),and(community_a_id.eq.${target},community_b_id.eq.${source})`).in("status",["pending","approved"]).maybeSingle();
      if(existingError)throw existingError;
      if(existing?.status==="approved")return fail("These communities are already connected.",409);
      if(existing?.status==="pending")return fail("A connection request is already pending.",409);
      const {data,error}=await db.from("cybertrust_pi_competition_community_connections").insert({community_a_id:source,community_b_id:target,requested_by_pi_uid:auth.uid}).select("id").single();
      if(error?.code==="23505")return fail("A connection request is already pending.",409);
      if(error)throw error;
      return NextResponse.json({success:true,connection_id:data.id},{status:201,headers:{"Cache-Control":"no-store"}});
    }
    const id=typeof body.connection_id==="string"?body.connection_id:"";
    if(!id)return fail("Choose a connection.");
    const {data:connection,error:connectionError}=await db.from("cybertrust_pi_competition_community_connections").select("*").eq("id",id).maybeSingle();
    if(connectionError)throw connectionError;if(!connection)return fail("Connection not found.",404);
    const aAdmin=await isAdmin(db,connection.community_a_id,auth.uid);
    const bAdmin=await isAdmin(db,connection.community_b_id,auth.uid);
    if(!aAdmin&&!bAdmin)return fail("Only a community owner or admin can manage this connection.",403);
    if(body.action==="respond"){
      if(connection.status!=="pending")return fail("This request is no longer pending.",409);
      if(connection.requested_by_pi_uid===auth.uid)return fail("The requesting community cannot approve its own request.",403);
      const {data:requester,error:requesterError}=await db.from("cybertrust_pi_competition_community_members").select("community_id").eq("pi_uid",connection.requested_by_pi_uid).in("community_id",[connection.community_a_id,connection.community_b_id]).maybeSingle();
      if(requesterError)throw requesterError;
      const targetId=connection.community_a_id===requester?.community_id?connection.community_b_id:connection.community_a_id;
      if(!await isAdmin(db,targetId,auth.uid))return fail("Only the receiving community's owner or admin can respond.",403);
      const {error}=await db.from("cybertrust_pi_competition_community_connections").update({status:body.approve===true?"approved":"declined",responded_at:new Date().toISOString()}).eq("id",id).eq("status","pending");
      if(error)throw error;
      return NextResponse.json({success:true,status:body.approve===true?"approved":"declined"},{headers:{"Cache-Control":"no-store"}});
    }
    if(body.action==="remove"){
      const {error}=await db.from("cybertrust_pi_competition_community_connections").update({status:"removed",responded_at:new Date().toISOString()}).eq("id",id);
      if(error)throw error;
      return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
    }
    return fail("Unsupported connection action.");
  }catch(error){console.error("[CyberTrust community connections] POST failed",error);return fail("We could not complete that connection action.",503);}
}
