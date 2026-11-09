import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getLearningModule } from "@/lib/learning-curriculum";

export const runtime = "nodejs";
const COOKIE_NAME = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };

function readSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature), wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    if (typeof payload.uid !== "string" || typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now()/1000)) return null;
    return payload;
  } catch { return null; }
}
function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Pi progress storage is not configured.");
  return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});
}
function error(message:string,status:number){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}})}
function sessionFrom(request:NextRequest){return readSession(request.cookies.get(COOKIE_NAME)?.value)}

export async function GET(request:NextRequest) {
  const session=sessionFrom(request);
  if(!session) return error("Your CyberTrust session has expired. Sign in with Pi again.",401);
  try {
    const {data,error:dbError}=await admin().from("cybertrust_pi_lesson_progress")
      .select("module_slug,completed_at,xp_awarded,last_opened_at")
      .eq("pi_uid",session.uid).order("last_opened_at",{ascending:false});
    if(dbError) throw dbError;
    return NextResponse.json({lessons:data??[]},{headers:{"Cache-Control":"no-store"}});
  } catch(e) {
    console.error("[CyberTrust learning] Progress read failed:",e);
    return error("Learning progress is temporarily unavailable.",503);
  }
}

export async function POST(request:NextRequest) {
  const origin=request.headers.get("origin");
  if(origin && origin!==request.nextUrl.origin) return error("Request origin was not accepted.",403);
  const session=sessionFrom(request);
  if(!session) return error("Your CyberTrust session has expired. Sign in with Pi again.",401);
  let body:unknown;
  try{body=await request.json()}catch{return error("Provide a valid learning progress request.",400)}
  if(!body || typeof body!=="object" || Array.isArray(body)) return error("Provide a valid learning progress request.",400);
  const input=body as Record<string,unknown>;
  const slug=typeof input.slug==="string"?input.slug:"";
  const action=input.action;
  if(action!=="start" && action!=="complete") return error("Unsupported learning action.",400);
  const module=getLearningModule(slug);
  if(!module) return error("That learning module was not found.",404);
  try{
    const {data,error:dbError}=await admin().rpc("record_cybertrust_pi_lesson",{
      p_pi_uid:session.uid,p_module_slug:module.slug,p_module_number:module.number,
      p_complete:action==="complete",p_xp_reward:25
    });
    if(dbError) throw dbError;
    return NextResponse.json({success:true,...(data as Record<string,unknown>)},{headers:{"Cache-Control":"no-store"}});
  }catch(e){
    console.error("[CyberTrust learning] Progress write failed:",e);
    return error("We could not save your learning progress. Please try again.",503);
  }
}
