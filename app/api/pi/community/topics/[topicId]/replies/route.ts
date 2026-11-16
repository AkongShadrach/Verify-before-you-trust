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
    const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);
    const { data: topic, error: topicError } = await db.from("cybertrust_pi_community_topics")
      .select("id,status").eq("id", topicId).in("status", ["published", "locked"]).maybeSingle();
    if (topicError) throw topicError;
    if (!topic) return fail("This discussion could not be found.", 404);
    const { data, error } = await db.from("cybertrust_pi_community_replies")
      .select("id,topic_id,pi_uid,pi_username,content,status,created_at,updated_at")
      .eq("topic_id", topicId).eq("status", "published").order("created_at", { ascending: true });
    if (error) throw error;
    return NextResponse.json({
      replies: (data || []).map(row => ({ ...row, author: { pi_uid: row.pi_uid, username: row.pi_username }, is_owner: row.pi_uid === session.uid })),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Pi Community] Reply load failed:", error);
    return fail("We could not load replies right now.", 503);
  }
}

export async function POST(request: NextRequest, context: { params: Promise<{ topicId: string }> }) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const { topicId } = await context.params;
  if (!validId(topicId)) return fail("The discussion identifier is invalid.", 400);
  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide a valid reply.", 400); }
  const content = body && typeof body === "object" && !Array.isArray(body) &&
    typeof (body as Record<string, unknown>).content === "string"
    ? ((body as Record<string, unknown>).content as string).trim() : "";
  if (content.length < 1 || content.length > 5000) return fail("A reply must contain between 1 and 5,000 characters.", 400);
  try {
    const db = admin();
    const [{ data: profile, error: profileError }, { data: topic, error: topicError }] = await Promise.all([
      db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").eq("pi_uid", session.uid).maybeSingle(),
      db.from("cybertrust_pi_community_topics").select("id,status").eq("id", topicId).maybeSingle(),
    ]);
    if (profileError) throw profileError;
    if (topicError) throw topicError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);
    if (!topic || topic.status !== "published") return fail("Replies are not available for this discussion.", 404);
    const { data, error } = await db.from("cybertrust_pi_community_replies").insert({
      topic_id: topicId, pi_uid: session.uid,
      pi_username: profile.pi_username || session.username, content,
    }).select("id,topic_id,pi_uid,pi_username,content,status,created_at,updated_at").single();
    if (error) throw error;
    return NextResponse.json({ reply: { ...data, author: { pi_uid: data.pi_uid, username: data.pi_username } } }, {
      status: 201, headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[Pi Community] Reply creation failed:", error);
    return fail("We could not publish your reply. Please try again.", 503);
  }
}

export async function PATCH(request:NextRequest,context:{params:Promise<{topicId:string}>}) {
  const origin=request.headers.get("origin");
  if(origin&&origin!==request.nextUrl.origin)return fail("Request origin was not accepted.",403);
  const session=readSession(request.cookies.get(COOKIE_NAME)?.value);
  if(!session)return fail("Your Pi session has expired. Sign in with Pi again.",401);
  const {topicId}=await context.params;
  if(!validId(topicId))return fail("The discussion identifier is invalid.",400);
  let body:unknown;try{body=await request.json();}catch{return fail("Provide valid reply changes.",400);}
  const input=body&&typeof body==="object"&&!Array.isArray(body)?body as Record<string,unknown>:{};
  const replyId=typeof input.replyId==="string"?input.replyId:"";
  const content=typeof input.content==="string"?input.content.trim():"";
  if(!validId(replyId))return fail("The reply identifier is invalid.",400);
  if(content.length<1||content.length>5000)return fail("A reply must contain between 1 and 5,000 characters.",400);
  try{
    const db=admin();
    const {data:profile,error:profileError}=await db.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",session.uid).maybeSingle();
    if(profileError)throw profileError;if(!profile)return fail("Your Pi profile could not be verified.",403);
    const {data,error}=await db.from("cybertrust_pi_community_replies")
      .update({content,updated_at:new Date().toISOString()}).eq("id",replyId).eq("topic_id",topicId).eq("pi_uid",session.uid).eq("status","published")
      .select("id,content,updated_at").maybeSingle();
    if(error)throw error;
    if(!data)return fail("You can only edit your own published reply.",403);
    return NextResponse.json({reply:data},{headers:{"Cache-Control":"no-store"}});
  }catch(error){console.error("[Pi Community] Reply edit failed:",error);return fail("Your reply could not be updated.",503);}
}
export async function DELETE(request:NextRequest,context:{params:Promise<{topicId:string}>}) {
  const origin=request.headers.get("origin");
  if(origin&&origin!==request.nextUrl.origin)return fail("Request origin was not accepted.",403);
  const session=readSession(request.cookies.get(COOKIE_NAME)?.value);
  if(!session)return fail("Your Pi session has expired. Sign in with Pi again.",401);
  const {topicId}=await context.params;
  if(!validId(topicId))return fail("The discussion identifier is invalid.",400);
  const replyId=request.nextUrl.searchParams.get("replyId")||"";
  if(!validId(replyId))return fail("The reply identifier is invalid.",400);
  try{
    const db=admin();
    const {data:profile,error:profileError}=await db.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",session.uid).maybeSingle();
    if(profileError)throw profileError;if(!profile)return fail("Your Pi profile could not be verified.",403);
    const {data,error}=await db.from("cybertrust_pi_community_replies")
      .update({status:"removed",updated_at:new Date().toISOString()}).eq("id",replyId).eq("topic_id",topicId).eq("pi_uid",session.uid).eq("status","published")
      .select("id").maybeSingle();
    if(error)throw error;
    if(!data)return fail("You can only remove your own published reply.",403);
    return NextResponse.json({ok:true},{headers:{"Cache-Control":"no-store"}});
  }catch(error){console.error("[Pi Community] Reply removal failed:",error);return fail("Your reply could not be removed.",503);}
}
