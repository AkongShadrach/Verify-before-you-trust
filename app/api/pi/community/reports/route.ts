import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";
type Session={uid:string;username:string;exp:number};
const COOKIE="cybertrust_pi_session";
const REASONS=["spam","harassment","misinformation","scam","impersonation","other"] as const;
function readSession(value?:string):Session|null {
 const secret=process.env.PI_SESSION_SECRET;
 if(!value||!secret||secret.length<32)return null;
 try{
  const [encoded,signature]=value.split(".");
  if(!encoded||!signature)return null;
  const expected=createHmac("sha256",secret).update(encoded).digest("base64url");
  const a=Buffer.from(signature),b=Buffer.from(expected);
  if(a.length!==b.length||!timingSafeEqual(a,b))return null;
  const payload=JSON.parse(Buffer.from(encoded,"base64url").toString("utf8")) as Session;
  return typeof payload.uid==="string"&&typeof payload.username==="string"&&typeof payload.exp==="number"&&payload.exp>Math.floor(Date.now()/1000)?payload:null;
 }catch{return null;}
}
function admin(){
 const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;
 if(!url||!key)throw new Error("Community storage is not configured.");
 return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});
}
function fail(message:string,status:number){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});}
function validId(value:string){return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);}
export async function POST(request:NextRequest){
 const origin=request.headers.get("origin");
 if(origin&&origin!==request.nextUrl.origin)return fail("Request origin was not accepted.",403);
 const member=readSession(request.cookies.get(COOKIE)?.value);
 if(!member)return fail("Your Pi session has expired. Sign in with Pi again.",401);
 let body:unknown;try{body=await request.json();}catch{return fail("Provide a valid report.",400);}
 if(!body||typeof body!=="object"||Array.isArray(body))return fail("Provide a valid report.",400);
 const input=body as Record<string,unknown>;
 const topicId=typeof input.topicId==="string"?input.topicId:"";
 const replyId=typeof input.replyId==="string"?input.replyId:"";
 const reason=typeof input.reason==="string"?input.reason:"";
 const details=typeof input.details==="string"?input.details.trim():"";
 if((!!topicId===!!replyId)||((topicId&&!validId(topicId))||(replyId&&!validId(replyId))))return fail("Select exactly one valid item to report.",400);
 if(!(REASONS as readonly string[]).includes(reason))return fail("Choose a valid report reason.",400);
 if(details.length>1000)return fail("Report details must be 1,000 characters or fewer.",400);
 try{
  const client=admin();
  const {data:profile,error:profileError}=await client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",member.uid).maybeSingle();
  if(profileError)throw profileError;
  if(!profile)return fail("Your Pi profile could not be verified.",403);
  if(topicId){
   const {data,error}=await client.from("cybertrust_pi_community_topics").select("id,status").eq("id",topicId).maybeSingle();
   if(error)throw error;if(!data||!["published","locked"].includes(data.status))return fail("This discussion is not available to report.",404);
  }else{
   const {data,error}=await client.from("cybertrust_pi_community_replies").select("id,status").eq("id",replyId).maybeSingle();
   if(error)throw error;if(!data||data.status!=="published")return fail("This reply is not available to report.",404);
  }
  const {data:existing,error:existingError}=await client.from("cybertrust_pi_community_reports").select("id").eq("reporter_pi_uid",member.uid).eq(topicId?"topic_id":"reply_id",topicId||replyId).eq("status","open").limit(1);
  if(existingError)throw existingError;
  if(existing?.length)return fail("You have already reported this item. The community team can review your existing report.",409);
  const {error}=await client.from("cybertrust_pi_community_reports").insert({
   reporter_pi_uid:member.uid,topic_id:topicId||null,reply_id:replyId||null,reason,details:details||null
  });
  if(error)throw error;
  return NextResponse.json({ok:true,message:"Your report has been sent to the community moderation team."},{status:201,headers:{"Cache-Control":"no-store"}});
 }catch(error){
  console.error("[Pi Community] Report submission failed:",error);
  return fail("Your report could not be submitted. Please try again.",503);
 }
}
