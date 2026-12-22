import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
type Session={uid:string;username:string;exp:number};
function sessionFrom(value?:string):Session|null{const secret=process.env.PI_SESSION_SECRET;if(!value||!secret||secret.length<32)return null;try{const [encoded,sig]=value.split(".");if(!encoded||!sig)return null;const expected=createHmac("sha256",secret).update(encoded).digest("base64url");const a=Buffer.from(sig),b=Buffer.from(expected);if(a.length!==b.length||!timingSafeEqual(a,b))return null;const p=JSON.parse(Buffer.from(encoded,"base64url").toString("utf8")) as Session;return typeof p.uid==="string"&&typeof p.username==="string"&&typeof p.exp==="number"&&p.exp>Math.floor(Date.now()/1000)?p:null;}catch{return null;}}
function db(){const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)throw new Error("Supabase server configuration missing");return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});}
function fail(message:string,status=400){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});}
export async function GET(req:NextRequest){const s=sessionFrom(req.cookies.get("cybertrust_pi_session")?.value);if(!s)return fail("Sign in with Pi to view your matches.",401);try{const client=db();const {data:profile,error:pe}=await client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",s.uid).maybeSingle();if(pe)throw pe;if(!profile)return fail("Pi profile not found.",403);
const now=new Date().toISOString();const {error:launchError}=await client.from("cybertrust_pi_competition_matches").update({status:"active"}).eq("status","countdown").lte("starts_at",now);if(launchError)throw launchError;const {error:finishError}=await client.from("cybertrust_pi_competition_matches").update({status:"completed",completed_at:now}).eq("status","active").lte("ends_at",now);if(finishError)throw finishError;
const {data:rows,error}=await client.from("cybertrust_pi_competition_matches").select("id,invitation_id,player_one_pi_uid,player_two_pi_uid,status,challenge_path_id,player_one_ready,player_two_ready,player_one_ready_at,player_two_ready_at,countdown_started_at,starts_at,ends_at,duration_seconds,created_at,player_one_score,player_two_score,winner_pi_uid,completed_reason").or(`player_one_pi_uid.eq.${s.uid},player_two_pi_uid.eq.${s.uid}`).order("created_at",{ascending:false}).limit(100);if(error)throw error;
for(const match of rows||[]){
 if(match.status!=="completed"||match.completed_reason)continue;
 const {data:attempts,error:attemptError}=await client.from("cybertrust_pi_competition_attempts").select("player_pi_uid,points").eq("match_id",match.id);
 if(attemptError)throw attemptError;
 const one=(attempts||[]).filter(a=>a.player_pi_uid===match.player_one_pi_uid).reduce((sum,a)=>sum+Number(a.points||0),0);
 const two=(attempts||[]).filter(a=>a.player_pi_uid===match.player_two_pi_uid).reduce((sum,a)=>sum+Number(a.points||0),0);
 const winner=one===two?null:one>two?match.player_one_pi_uid:match.player_two_pi_uid;
 const {error:resultError}=await client.from("cybertrust_pi_competition_matches").update({player_one_score:one,player_two_score:two,winner_pi_uid:winner,completed_reason:"time_expired"}).eq("id",match.id).eq("status","completed");
 if(resultError)throw resultError;
 match.player_one_score=one;match.player_two_score=two;match.winner_pi_uid=winner;match.completed_reason="time_expired";
}
const ids=[...new Set((rows||[]).map(x=>x.player_one_pi_uid===s.uid?x.player_two_pi_uid:x.player_one_pi_uid))];const {data:people,error:personError}=ids.length?await client.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid",ids):{data:[],error:null};if(personError)throw personError;const names=new Map((people||[]).map(x=>[x.pi_uid,x.pi_username]));return NextResponse.json({current_pi_uid:s.uid,matches:(rows||[]).map(x=>({...x,opponent_pi_uid:x.player_one_pi_uid===s.uid?x.player_two_pi_uid:x.player_one_pi_uid,opponent_username:names.get(x.player_one_pi_uid===s.uid?x.player_two_pi_uid:x.player_one_pi_uid)||"CyberTrust Pioneer",my_ready:x.player_one_pi_uid===s.uid?x.player_one_ready:x.player_two_ready,opponent_ready:x.player_one_pi_uid===s.uid?x.player_two_ready:x.player_one_ready}))},{headers:{"Cache-Control":"private,no-store"}});}catch(e){console.error("Pi competition matches GET failed",e);return fail("Could not load your competition matches.",503);}}
export async function POST(req:NextRequest){const s=sessionFrom(req.cookies.get("cybertrust_pi_session")?.value);if(!s)return fail("Sign in with Pi to update match readiness.",401);const origin=req.headers.get("origin");if(origin&&origin!==req.nextUrl.origin)return fail("Request origin not accepted.",403);const body=await req.json().catch(()=>null) as {action?:string;match_id?:string;ready?:boolean}|null;if(!body||body.action!=="ready"||!body.match_id||typeof body.ready!=="boolean")return fail("Invalid readiness request.");
try{const client=db();const {data:m,error}=await client.from("cybertrust_pi_competition_matches").select("id,player_one_pi_uid,player_two_pi_uid,status,challenge_path_id,player_one_ready,player_two_ready,duration_seconds").eq("id",body.match_id).maybeSingle();if(error)throw error;if(!m)return fail("Match not found.",404);const first=m.player_one_pi_uid===s.uid;const second=m.player_two_pi_uid===s.uid;if(!first&&!second)return fail("You are not a participant in this match.",403);if(m.status!=="preparing"&&m.status!=="countdown")return fail("This match is no longer accepting readiness changes.",409);if(!m.challenge_path_id)return fail("The inviter must configure the challenge path before either player can become ready.",409);
const updates=first?{player_one_ready:body.ready,player_one_ready_at:body.ready?new Date().toISOString():null}:{player_two_ready:body.ready,player_two_ready_at:body.ready?new Date().toISOString():null};
const {error:readyError}=await client.from("cybertrust_pi_competition_matches").update(updates).eq("id",m.id).select("id").single();if(readyError)throw readyError;
let updated:any=null;
if(body.ready){
 const {data:latest,error:latestError}=await client.from("cybertrust_pi_competition_matches").select("id,status,player_one_ready,player_two_ready,duration_seconds,countdown_started_at,starts_at,ends_at").eq("id",m.id).single();if(latestError)throw latestError;
 updated=latest;
 if(latest.status==="preparing"&&latest.player_one_ready&&latest.player_two_ready){
  const now=new Date();const {data:started,error:startError}=await client.from("cybertrust_pi_competition_matches").update({status:"countdown",countdown_started_at:now.toISOString(),starts_at:new Date(now.getTime()+10000).toISOString(),ends_at:new Date(now.getTime()+10000+latest.duration_seconds*1000).toISOString()}).eq("id",m.id).eq("status","preparing").eq("player_one_ready",true).eq("player_two_ready",true).select("id,status,player_one_ready,player_two_ready,countdown_started_at,starts_at,ends_at").maybeSingle();if(startError)throw startError;if(started)updated=started;
 }
}else{
 const {data:latest,error:latestError}=await client.from("cybertrust_pi_competition_matches").select("id,status,player_one_ready,player_two_ready,countdown_started_at,starts_at,ends_at").eq("id",m.id).single();if(latestError)throw latestError;updated=latest;
}
return NextResponse.json({success:true,match:updated},{headers:{"Cache-Control":"no-store"}});
}catch(e){console.error("Pi competition readiness update failed",e);return fail("Could not update match readiness.",503);}}
