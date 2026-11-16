import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Session = { uid: string; username: string; exp: number };
type Target = "topic" | "reply";
type Reaction = "helpful" | "insightful";
const COOKIE = "cybertrust_pi_session";

function session(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const data = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    return typeof data.uid === "string" && typeof data.username === "string" &&
      typeof data.exp === "number" && data.exp > Math.floor(Date.now()/1000) ? data : null;
  } catch { return null; }
}
function db() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Community storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken:false, persistSession:false, detectSessionInUrl:false } });
}
function fail(message:string,status:number) {
  return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});
}
function validId(value:string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
function parseTarget(body:Record<string,unknown>) {
  const targetType = body.targetType;
  const targetId = typeof body.targetId === "string" ? body.targetId : "";
  const reaction = body.reaction;
  if ((targetType !== "topic" && targetType !== "reply") || !validId(targetId) ||
      (reaction !== "helpful" && reaction !== "insightful")) return null;
  return { targetType:targetType as Target, targetId, reaction:reaction as Reaction };
}
async function verifyTarget(client:ReturnType<typeof db>, targetType:Target, targetId:string) {
  const table = targetType === "topic" ? "cybertrust_pi_community_topics" : "cybertrust_pi_community_replies";
  const key = targetType === "topic" ? "id" : "id";
  const {data,error} = await client.from(table).select("id,status").eq(key,targetId).maybeSingle();
  if (error) throw error;
  return !!data && data.status === "published";
}
export async function GET(request:NextRequest) {
  const member = session(request.cookies.get(COOKIE)?.value);
  if (!member) return fail("Your Pi session has expired. Sign in with Pi again.",401);
  const targetType = request.nextUrl.searchParams.get("targetType");
  const targetId = request.nextUrl.searchParams.get("targetId") || "";
  if ((targetType !== "topic" && targetType !== "reply") || !validId(targetId)) return fail("The reaction target is invalid.",400);
  try {
    const client=db();
    const table=targetType === "topic" ? "cybertrust_pi_community_topic_reactions" : "cybertrust_pi_community_reply_reactions";
    const idColumn=targetType === "topic" ? "topic_id" : "reply_id";
    const {data,error}=await client.from(table).select("pi_uid,reaction").eq(idColumn,targetId);
    if(error) throw error;
    const counts={helpful:0,insightful:0};
    const mine:Reaction[]=[];
    for(const row of data||[]) {
      if(row.reaction==="helpful"||row.reaction==="insightful") {
        const reaction: Reaction = row.reaction;
        counts[reaction]++;
        if(row.pi_uid===member.uid) mine.push(reaction);
      }
    }
    return NextResponse.json({counts,mine},{headers:{"Cache-Control":"private, no-store"}});
  } catch(error) {
    console.error("[Pi Community] Reaction read failed:",error);
    return fail("Reactions could not be loaded.",503);
  }
}
export async function POST(request:NextRequest) {
  const origin=request.headers.get("origin");
  if(origin && origin!==request.nextUrl.origin) return fail("Request origin was not accepted.",403);
  const member=session(request.cookies.get(COOKIE)?.value);
  if(!member) return fail("Your Pi session has expired. Sign in with Pi again.",401);
  let body:unknown; try{body=await request.json();}catch{return fail("Provide a valid reaction.",400);}
  if(!body||typeof body!=="object"||Array.isArray(body)) return fail("Provide a valid reaction.",400);
  const target=parseTarget(body as Record<string,unknown>);
  if(!target) return fail("Choose a valid discussion or reply reaction.",400);
  try {
    const client=db();
    const {data:profile,error:profileError}=await client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",member.uid).maybeSingle();
    if(profileError) throw profileError;
    if(!profile) return fail("Your Pi profile could not be verified.",403);
    if(!(await verifyTarget(client,target.targetType,target.targetId))) return fail("This content is not available for reactions.",404);
    const table=target.targetType==="topic"?"cybertrust_pi_community_topic_reactions":"cybertrust_pi_community_reply_reactions";
    const idColumn=target.targetType==="topic"?"topic_id":"reply_id";
    const {error}=await client.from(table).upsert({[idColumn]:target.targetId,pi_uid:member.uid,reaction:target.reaction},{onConflict:idColumn+",pi_uid,reaction",ignoreDuplicates:true});
    if(error) throw error;
    return NextResponse.json({ok:true},{headers:{"Cache-Control":"no-store"}});
  } catch(error) {
    console.error("[Pi Community] Reaction save failed:",error);
    return fail("Your reaction could not be saved.",503);
  }
}
export async function DELETE(request:NextRequest) {
  const origin=request.headers.get("origin");
  if(origin && origin!==request.nextUrl.origin) return fail("Request origin was not accepted.",403);
  const member=session(request.cookies.get(COOKIE)?.value);
  if(!member) return fail("Your Pi session has expired. Sign in with Pi again.",401);
  const params=request.nextUrl.searchParams;
  const targetType=params.get("targetType"), targetId=params.get("targetId")||"", reaction=params.get("reaction");
  if((targetType!=="topic"&&targetType!=="reply")||!validId(targetId)||(reaction!=="helpful"&&reaction!=="insightful")) return fail("The reaction details are invalid.",400);
  try {
    const client=db();
    const table=targetType==="topic"?"cybertrust_pi_community_topic_reactions":"cybertrust_pi_community_reply_reactions";
    const idColumn=targetType==="topic"?"topic_id":"reply_id";
    const {error}=await client.from(table).delete().eq(idColumn,targetId).eq("pi_uid",member.uid).eq("reaction",reaction);
    if(error) throw error;
    return NextResponse.json({ok:true},{headers:{"Cache-Control":"no-store"}});
  } catch(error) {
    console.error("[Pi Community] Reaction removal failed:",error);
    return fail("Your reaction could not be removed.",503);
  }
}
