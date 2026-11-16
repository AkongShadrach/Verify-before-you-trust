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
    if (typeof payload.uid !== "string" || typeof payload.username !== "string" ||
      typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch { return null; }
}
function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Pi community storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function validId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function GET(request: NextRequest, context: { params: Promise<{ topicId: string }> }) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const { topicId } = await context.params;
  if (!validId(topicId)) return fail("The discussion identifier is invalid.", 400);
  try {
    const db = admin();
    const [{ data: profile, error: profileError }, { data: topic, error: topicError }] = await Promise.all([
      db.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid", session.uid).maybeSingle(),
      db.from("cybertrust_pi_community_topics")
        .select("id,pi_uid,pi_username,category,title,excerpt,content,status,is_pinned,view_count,created_at,updated_at")
        .eq("id", topicId).in("status", ["published", "locked"]).maybeSingle(),
    ]);
    if (profileError) throw profileError;
    if (topicError) throw topicError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);
    if (!topic) return fail("This discussion could not be found.", 404);
    return NextResponse.json({
      topic: { ...topic, author: { pi_uid: topic.pi_uid, username: topic.pi_username }, is_owner: topic.pi_uid === session.uid },
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Pi Community] Topic detail failed:", error);
    return fail("We could not load this discussion right now.", 503);
  }
}

async function mutationSession(request:NextRequest) {
  const session=readSession(request.cookies.get(COOKIE_NAME)?.value);
  if(!session)return {session:null,db:null as ReturnType<typeof admin>|null,response:fail("Your Pi session has expired. Sign in with Pi again.",401)};
  const db=admin();
  const {data:profile,error}=await db.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",session.uid).maybeSingle();
  if(error)throw error;
  if(!profile)return {session:null,db:null,response:fail("Your Pi profile could not be verified.",403)};
  return {session,db,response:null};
}
export async function PATCH(request:NextRequest,context:{params:Promise<{topicId:string}>}) {
  const origin=request.headers.get("origin");
  if(origin&&origin!==request.nextUrl.origin)return fail("Request origin was not accepted.",403);
  const {topicId}=await context.params;
  if(!validId(topicId))return fail("The discussion identifier is invalid.",400);
  let body:unknown;try{body=await request.json();}catch{return fail("Provide valid discussion changes.",400);}
  if(!body||typeof body!=="object"||Array.isArray(body))return fail("Provide valid discussion changes.",400);
  const input=body as Record<string,unknown>;
  const title=typeof input.title==="string"?input.title.trim():"";
  const content=typeof input.content==="string"?input.content.trim():"";
  if(title.length<5||title.length>180)return fail("The title must contain between 5 and 180 characters.",400);
  if(content.length<10||content.length>10000)return fail("Discussion content must contain between 10 and 10,000 characters.",400);
  try{
    const auth=await mutationSession(request);if(auth.response)return auth.response;
    const {data,error}=await auth.db!.from("cybertrust_pi_community_topics")
      .update({title,content,excerpt:content.slice(0,220),updated_at:new Date().toISOString()})
      .eq("id",topicId).eq("pi_uid",auth.session!.uid).eq("status","published").eq("is_pinned",false)
      .select("id,title,content,excerpt,updated_at").maybeSingle();
    if(error)throw error;
    if(!data)return fail("You can only edit your own published, unpinned discussion.",403);
    return NextResponse.json({topic:data},{headers:{"Cache-Control":"no-store"}});
  }catch(error){console.error("[Pi Community] Topic edit failed:",error);return fail("Your discussion could not be updated.",503);}
}
export async function DELETE(request:NextRequest,context:{params:Promise<{topicId:string}>}) {
  const origin=request.headers.get("origin");
  if(origin&&origin!==request.nextUrl.origin)return fail("Request origin was not accepted.",403);
  const {topicId}=await context.params;
  if(!validId(topicId))return fail("The discussion identifier is invalid.",400);
  try{
    const auth=await mutationSession(request);if(auth.response)return auth.response;
    const {data,error}=await auth.db!.from("cybertrust_pi_community_topics")
      .update({status:"removed",updated_at:new Date().toISOString()})
      .eq("id",topicId).eq("pi_uid",auth.session!.uid).eq("status","published").eq("is_pinned",false)
      .select("id").maybeSingle();
    if(error)throw error;
    if(!data)return fail("You can only remove your own published, unpinned discussion.",403);
    return NextResponse.json({ok:true},{headers:{"Cache-Control":"no-store"}});
  }catch(error){console.error("[Pi Community] Topic removal failed:",error);return fail("Your discussion could not be removed.",503);}
}
