import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
type Session={uid:string;username:string;exp:number};
function fail(message:string,status:number){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});}
function readSession(req:NextRequest):Session|null{
 const token=req.cookies.get("cybertrust_pi_session")?.value,secret=process.env.PI_SESSION_SECRET;
 if(!token||!secret||secret.length<32)return null;
 try{const [payload,signature]=token.split(".");if(!payload||!signature)return null;const expected=createHmac("sha256",secret).update(payload).digest("base64url");const a=Buffer.from(signature),b=Buffer.from(expected);if(a.length!==b.length||!timingSafeEqual(a,b))return null;const s=JSON.parse(Buffer.from(payload,"base64url").toString("utf8")) as Session;return s.uid&&Number.isFinite(s.exp)&&s.exp>Math.floor(Date.now()/1000)?s:null;}catch{return null;}
}
export async function GET(req:NextRequest){
 const session=readSession(req);if(!session)return fail("Your Pi session has expired. Sign in with Pi again.",401);
 const rootUid=process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();if(!rootUid)return fail("Root Admin access has not been configured.",503);if(session.uid!==rootUid)return fail("You are not authorised to view administrative audit logs.",403);
 const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)return fail("The Pi database connection is not configured.",503);
 const db=createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});
 try{
  const {data:profile,error:profileError}=await db.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",session.uid).maybeSingle();if(profileError)throw profileError;if(!profile)return fail("Your Pi profile could not be verified.",403);
  const source=req.nextUrl.searchParams.get("source")||"all",rawDays=req.nextUrl.searchParams.get("days"),parsedDays=rawDays===null?30:Number(rawDays),days=Number.isFinite(parsedDays)?Math.min(365,Math.max(0,parsedDays)):30,limit=Math.min(200,Math.max(20,Number(req.nextUrl.searchParams.get("limit"))||100));
  const since=days?new Date(Date.now()-days*86400000).toISOString():null;
  const query=(table:string)=>{let q=db.from(table).select("*").order("created_at",{ascending:false}).limit(limit);if(since)q=q.gte("created_at",since);return q;};
  const [moderation,intercommunity]=await Promise.all([
   source==="all"||source==="community_moderation"?query("cybertrust_pi_community_moderation_audit"):Promise.resolve({data:[],error:null}),
   source==="all"||source==="intercommunity_admin"?query("cybertrust_pi_intercommunity_admin_audit"):Promise.resolve({data:[],error:null})
  ]);
  if(moderation.error)throw moderation.error;if(intercommunity.error)throw intercommunity.error;
  const rows=[
   ...(moderation.data||[]).map((r:any)=>({id:r.id,source:"community_moderation",action:r.action,actor_pi_uid:r.moderator_pi_uid,target_pi_uid:r.target_moderator_pi_uid||null,created_at:r.created_at,details:r.details||{},references:{topic_id:r.topic_id,reply_id:r.reply_id,report_id:r.report_id,announcement_id:r.announcement_id}})),
   ...(intercommunity.data||[]).map((r:any)=>({id:r.id,source:"intercommunity_admin",action:r.action,actor_pi_uid:r.actor_pi_uid,target_pi_uid:r.subject_pi_uid||null,created_at:r.created_at,details:{...(r.details||{}),replacement_pi_uid:r.replacement_pi_uid,roster_version:r.roster_version},references:{competition_id:r.competition_id,community_id:r.community_id}}))
  ].sort((a,b)=>new Date(b.created_at).getTime()-new Date(a.created_at).getTime()).slice(0,limit);
  const [moderationCount,intercommunityCount]=await Promise.all([
   (source==="all"||source==="community_moderation"?db.from("cybertrust_pi_community_moderation_audit").select("id",{count:"exact",head:true}):Promise.resolve({count:0,error:null})),
   (source==="all"||source==="intercommunity_admin"?db.from("cybertrust_pi_intercommunity_admin_audit").select("id",{count:"exact",head:true}):Promise.resolve({count:0,error:null}))
  ]);
  if(moderationCount.error)throw moderationCount.error;if(intercommunityCount.error)throw intercommunityCount.error;
  return NextResponse.json({generated_at:new Date().toISOString(),period_days:days||null,source,limit,total_available:(moderationCount.count||0)+(intercommunityCount.count||0),sources:{community_moderation:{count:moderationCount.count||0},intercommunity_admin:{count:intercommunityCount.count||0}},records:rows,coverage_note:"This view shows only actions already written to the two Pi-specific audit tables. It does not reconstruct earlier actions or imply that every Root Admin page currently emits an audit event."},{headers:{"Cache-Control":"private, no-store"}});
 }catch(error){console.error("[Root Admin Audit Logs] Load failed:",error);return fail("Administrative audit logs could not be loaded. Please try again.",503);}
}
