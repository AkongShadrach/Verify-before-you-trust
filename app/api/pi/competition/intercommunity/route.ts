import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };

function session(request: NextRequest): Session | null {
  const value = request.cookies.get(COOKIE)?.value;
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    return parsed.uid && parsed.exp > Math.floor(Date.now()/1000) ? parsed : null;
  } catch { return null; }
}
function dbClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Competition storage is not configured.");
  return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});
}
function fail(message:string,status=400) {
  return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});
}
async function context(request:NextRequest) {
  const actor=session(request);
  if(!actor) return {response:fail("Your Pi session has expired. Sign in with Pi again.",401)} as const;
  const db=dbClient();
  const {data:profile,error}=await db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").eq("pi_uid",actor.uid).maybeSingle();
  if(error) throw error;
  if(!profile) return {response:fail("Your Pi profile could not be verified.",403)} as const;
  const {data:members,error:memberError}=await db.from("cybertrust_pi_competition_community_members").select("community_id,role").eq("pi_uid",actor.uid);
  if(memberError) throw memberError;
  return {db,uid:actor.uid,username:profile.pi_username,members:members||[]} as const;
}
const isManager=(members:any[],id:string)=>members.some(m=>m.community_id===id&&(m.role==="owner"||m.role==="admin"));

export async function GET(request:NextRequest) {
  try {
    const ctx=await context(request);
    if("response" in ctx) return ctx.response;
    const ids=ctx.members.map(m=>m.community_id);
    const [{data:communities,error:communityError},{data:rows,error}] = await Promise.all([
      ids.length?ctx.db.from("cybertrust_pi_competition_communities").select("id,name,community_type").in("id",ids):Promise.resolve({data:[],error:null}),
      ids.length?ctx.db.from("cybertrust_pi_intercommunity_competitions").select("*").or("community_a_id.in.("+ids.join(",")+"),community_b_id.in.("+ids.join(",")+")").order("created_at",{ascending:false}).limit(100):Promise.resolve({data:[],error:null})
    ]);
    if(communityError) throw communityError;
    if(error) throw error;
    const competitions=rows||[];
    const communityIds=[...new Set(competitions.flatMap(c=>[c.community_a_id,c.community_b_id]))];
    const [{data:allCommunities,error:allError},{data:players,error:playerError}]=await Promise.all([
      communityIds.length?ctx.db.from("cybertrust_pi_competition_communities").select("id,name,community_type").in("id",communityIds):Promise.resolve({data:[],error:null}),
      competitions.length?ctx.db.from("cybertrust_pi_intercommunity_competition_players").select("competition_id,community_id,pi_uid,baseline_xp,joined_at").in("competition_id",competitions.map(c=>c.id)):Promise.resolve({data:[],error:null})
    ]);
    if(allError) throw allError;
    if(playerError) throw playerError;
    const pRows=players||[], uids=[...new Set(pRows.map(p=>p.pi_uid))];
    const [{data:profiles,error:profileError},{data:progress,error:progressError}] = await Promise.all([
      uids.length?ctx.db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid",uids):Promise.resolve({data:[],error:null}),
      uids.length?ctx.db.from("cybertrust_pi_progress").select("pi_uid,total_xp,current_level,current_streak").in("pi_uid",uids):Promise.resolve({data:[],error:null})
    ]);
    if(profileError) throw profileError;
    if(progressError) throw progressError;
    const earliestStart=competitions.length?new Date(Math.min(...competitions.map(c=>new Date(c.starts_at).getTime()))).toISOString():null;
    const latestEnd=competitions.length?new Date(Math.max(...competitions.map(c=>new Date(c.ends_at).getTime()))).toISOString():null;
    const {data:xpEvents,error:xpError}=uids.length&&earliestStart&&latestEnd
      ?await ctx.db.from("cybertrust_pi_activity").select("pi_uid,xp_earned,created_at").in("pi_uid",uids).gt("xp_earned",0).gte("created_at",earliestStart).lte("created_at",latestEnd).order("created_at",{ascending:true}).range(0,9999)
      :{data:[],error:null};
    if(xpError) throw xpError;
    const communityMap=new Map((allCommunities||[]).map(c=>[c.id,c]));
    const profileMap=new Map((profiles||[]).map(p=>[p.pi_uid,p]));
    const progressMap=new Map((progress||[]).map(p=>[p.pi_uid,p]));
    const now=Date.now();
    const result=competitions.map(c=>{
      const startMs=new Date(c.starts_at).getTime(),endMs=new Date(c.ends_at).getTime();
      const status=c.status==="accepted"?(now<startMs?"accepted":now<=endMs?"active":"completed"):c.status;
      const scoreEnd=Math.min(now,endMs);
      const roster=pRows.filter(p=>p.competition_id===c.id).map(p=>{
        const pr=progressMap.get(p.pi_uid);
        const eventXp=(xpEvents||[]).reduce((sum,event)=>{
          const t=new Date(event.created_at).getTime();
          return event.pi_uid===p.pi_uid&&t>=startMs&&t<=scoreEnd?sum+Math.max(0,Number(event.xp_earned)||0):sum;
        },0);
        return {...p,username:profileMap.get(p.pi_uid)?.pi_username||"Pioneer",total_xp:pr?.total_xp||0,
          event_xp:eventXp,current_level:pr?.current_level||1,current_streak:pr?.current_streak||0};
      });
      const team=(id:string)=>roster.filter(p=>p.community_id===id).sort((a,b)=>b.event_xp-a.event_xp);
      const a=team(c.community_a_id),b=team(c.community_b_id);
      return {...c,status,community_a:communityMap.get(c.community_a_id)||null,community_b:communityMap.get(c.community_b_id)||null,
        teams:{a:{participants:a,count:a.length,total_xp:a.reduce((s,p)=>s+p.event_xp,0)},b:{participants:b,count:b.length,total_xp:b.reduce((s,p)=>s+p.event_xp,0)}},
        my_community_ids:ids.filter(id=>id===c.community_a_id||id===c.community_b_id),
        is_sent:c.status==="pending"&&c.proposed_by_pi_uid===ctx.uid,is_received:c.status==="pending"&&c.proposed_by_pi_uid!==ctx.uid,
        can_manage_a:isManager(ctx.members,c.community_a_id),can_manage_b:isManager(ctx.members,c.community_b_id),
        can_respond:isManager(ctx.members,c.community_b_id)&&c.status==="pending",
        can_join:status==="accepted"&&now<new Date(c.starts_at).getTime()&&ids.some(id=>id===c.community_a_id||id===c.community_b_id)&&!roster.some(p=>p.pi_uid===ctx.uid)};
    });
    return NextResponse.json({communities:communities||[],competitions:result,user:{pi_uid:ctx.uid,username:ctx.username}},{headers:{"Cache-Control":"private,no-store"}});
  } catch(e) {
    console.error("[CyberTrust Inter-Community] Load failed:",e);
    return fail("Inter-community competitions could not be loaded.",503);
  }
}

export async function POST(request:NextRequest) {
  const origin=request.headers.get("origin");
  if(origin&&origin!==request.nextUrl.origin) return fail("Request origin was not accepted.",403);
  try {
    const ctx=await context(request);
    if("response" in ctx) return ctx.response;
    const body=await request.json().catch(()=>null) as Record<string,unknown>|null;
    if(!body||typeof body.action!=="string") return fail("Choose a valid competition action.");
    const action=body.action;
    if(action==="propose") {
      const a=typeof body.community_a_id==="string"?body.community_a_id:"";
      const b=typeof body.community_b_id==="string"?body.community_b_id:"";
      const title=typeof body.title==="string"?body.title.trim():"";
      const description=typeof body.description==="string"?body.description.trim():"";
      const start=typeof body.starts_at==="string"?Date.parse(body.starts_at):NaN;
      const end=Number.isFinite(start)?start+50*60*1000:NaN;
      if(!isManager(ctx.members,a)) return fail("Only an owner or admin can issue a challenge for your community.",403);
      if(a===b||!b) return fail("Choose a different community to challenge.");
      if(title.length<3||title.length>100||description.length>1000) return fail("Enter a title of 3–100 characters and description up to 1,000 characters.");
      if(!Number.isFinite(start)||!Number.isFinite(end)||start<=Date.now()) return fail("Choose a valid future start time.");
      const {data:target,error:targetError}=await ctx.db.from("cybertrust_pi_competition_communities").select("id").eq("id",b).maybeSingle();
      if(targetError) throw targetError;
      if(!target) return fail("The challenged community could not be found.",404);
      const {data:created,error}=await ctx.db.from("cybertrust_pi_intercommunity_competitions").insert({
        community_a_id:a,community_b_id:b,proposed_by_pi_uid:ctx.uid,title,description,
        starts_at:new Date(start).toISOString(),ends_at:new Date(end).toISOString()
      }).select("id").single();
      if(error) throw error;
      return NextResponse.json({success:true,id:created.id},{status:201,headers:{"Cache-Control":"no-store"}});
    }
    const id=typeof body.competition_id==="string"?body.competition_id:"";
    if(!id) return fail("Choose a competition.");
    const {data:c,error:ce}=await ctx.db.from("cybertrust_pi_intercommunity_competitions").select("*").eq("id",id).maybeSingle();
    if(ce) throw ce;
    if(!c) return fail("Competition not found.",404);
    if(action==="accept"||action==="decline") {
      if(!isManager(ctx.members,c.community_b_id)) return fail("Only an owner or admin of the challenged community can respond.",403);
      if(c.status!=="pending") return fail("This invitation has already been answered.",409);
      const {error}=await ctx.db.from("cybertrust_pi_intercommunity_competitions").update({
        status:action==="accept"?"accepted":"declined",responded_by_pi_uid:ctx.uid,responded_at:new Date().toISOString()
      }).eq("id",id).eq("status","pending");
      if(error) throw error;
      return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
    }
    if(action==="cancel") {
      if(!isManager(ctx.members,c.community_a_id)&&!isManager(ctx.members,c.community_b_id)) return fail("Only a community owner or admin can cancel this challenge.",403);
      if(c.status!=="pending"&&c.status!=="accepted") return fail("This competition can no longer be cancelled.",409);
      const {error}=await ctx.db.from("cybertrust_pi_intercommunity_competitions").update({status:"cancelled"}).eq("id",id);
      if(error) throw error;
      return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
    }
    if(action==="join") {
      const now=Date.now();
      if(c.status!=="accepted"||now>=new Date(c.starts_at).getTime()) return fail("Team registration closes when the competition starts.",409);
      const communityId=typeof body.community_id==="string"?body.community_id:"";
      if(![c.community_a_id,c.community_b_id].includes(communityId)) return fail("Choose one of the competing communities.");
      if(!ctx.members.some(m=>m.community_id===communityId)) return fail("You must belong to that community before joining its team.",403);
      const {data:progress,error:pe}=await ctx.db.from("cybertrust_pi_progress").select("total_xp").eq("pi_uid",ctx.uid).maybeSingle();
      if(pe) throw pe;
      const {error}=await ctx.db.from("cybertrust_pi_intercommunity_competition_players").insert({
        competition_id:id,community_id:communityId,pi_uid:ctx.uid,baseline_xp:progress?.total_xp||0
      });
      if(error?.code==="23505") return fail("You are already registered in this competition.",409);
      if(error) throw error;
      return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
    }
    if(action==="leave") {
      if(Date.now()>=new Date(c.starts_at).getTime()) return fail("You can no longer withdraw after the competition starts.",409);
      const {error}=await ctx.db.from("cybertrust_pi_intercommunity_competition_players").delete().eq("competition_id",id).eq("pi_uid",ctx.uid);
      if(error) throw error;
      return NextResponse.json({success:true},{headers:{"Cache-Control":"no-store"}});
    }
    return fail("Unsupported competition action.");
  } catch(e) {
    console.error("[CyberTrust Inter-Community] Action failed:",e);
    return fail("We could not complete that competition action. Please try again.",503);
  }
}
