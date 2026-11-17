import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
type Session={uid:string;username:string;exp:number};
function getSession(value?:string):Session|null{const secret=process.env.PI_SESSION_SECRET;if(!value||!secret||secret.length<32)return null;try{const [encoded,signature]=value.split(".");if(!encoded||!signature)return null;const expected=createHmac("sha256",secret).update(encoded).digest("base64url");const a=Buffer.from(signature),b=Buffer.from(expected);if(a.length!==b.length||!timingSafeEqual(a,b))return null;const payload=JSON.parse(Buffer.from(encoded,"base64url").toString("utf8")) as Session;return typeof payload.uid==="string"&&typeof payload.exp==="number"&&payload.exp>Math.floor(Date.now()/1000)?payload:null;}catch{return null;}}
function fail(message:string,status=400){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});}
export async function GET(req:NextRequest){const session=getSession(req.cookies.get("cybertrust_pi_session")?.value);if(!session)return fail("Sign in with Pi to view your competition record.",401);try{const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)throw new Error("Supabase server configuration missing");const client=createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});
const {data:matches,error:matchError}=await client.from("cybertrust_pi_competition_matches").select("id,player_one_pi_uid,player_two_pi_uid,status,player_one_score,player_two_score,winner_pi_uid,completed_reason,created_at,completed_at,starts_at,ends_at").or(`player_one_pi_uid.eq.${session.uid},player_two_pi_uid.eq.${session.uid}`).order("created_at",{ascending:false}).limit(250);if(matchError)throw matchError;
const matchRows=matches||[];const ids=matchRows.map(m=>m.id);let attempts:{match_id:string;player_pi_uid:string;points:number;is_correct:boolean}[]=[];
if(ids.length){const {data,error}=await client.from("cybertrust_pi_competition_attempts").select("match_id,player_pi_uid,points,is_correct").in("match_id",ids);if(error)throw error;attempts=(data||[]) as typeof attempts;}
const opponentIds=[...new Set(matchRows.map(m=>m.player_one_pi_uid===session.uid?m.player_two_pi_uid:m.player_one_pi_uid))];const {data:profiles,error:profileError}=opponentIds.length?await client.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid",opponentIds):{data:[],error:null};if(profileError)throw profileError;const names=new Map((profiles||[]).map(p=>[p.pi_uid,p.pi_username]));
const completed=matchRows.filter(m=>m.status==="completed");let wins=0,losses=0,draws=0,totalXp=0,correct=0,answered=0;
const history=completed.map(m=>{const mine=attempts.filter(a=>a.match_id===m.id&&a.player_pi_uid===session.uid);const otherUid=m.player_one_pi_uid===session.uid?m.player_two_pi_uid:m.player_one_pi_uid;const opponentAttempts=attempts.filter(a=>a.match_id===m.id&&a.player_pi_uid===otherUid);const myScore=mine.reduce((n,a)=>n+Number(a.points||0),0);const opponentScore=opponentAttempts.reduce((n,a)=>n+Number(a.points||0),0);const winner=m.winner_pi_uid??(myScore===opponentScore?null:myScore>opponentScore?session.uid:otherUid);const outcome=winner===null?"draw":winner===session.uid?"win":"loss";if(outcome==="win")wins++;else if(outcome==="loss")losses++;else draws++;totalXp+=myScore;correct+=mine.filter(a=>a.is_correct).length;answered+=mine.length;return {id:m.id,opponent_username:names.get(otherUid)||"CyberTrust Pioneer",outcome,my_score:myScore,opponent_score:opponentScore,completed_at:m.completed_at||m.ends_at||m.created_at,completed_reason:m.completed_reason};});
const total=completed.length;
const winStreak=(()=>{let n=0;for(const item of history){if(item.outcome!=="win")break;n++;}return n;})();
const perfectRound=completed.some(m=>{const own=attempts.filter(a=>a.match_id===m.id&&a.player_pi_uid===session.uid);return own.length>0&&own.every(a=>a.is_correct);});
const eligible:string[]=[];
if(total>=1)eligible.push("competition-first-match");
if(wins>=1)eligible.push("competition-first-victory");
if(wins>=5)eligible.push("competition-five-wins");
if(total>=10)eligible.push("competition-ten-matches");
if(winStreak>=3)eligible.push("competition-three-win-streak");
if(perfectRound)eligible.push("competition-perfect-round");
const {data:earnedBefore,error:earnedError}=await client.from("cybertrust_pi_user_achievements").select("achievement_id,earned_at").eq("pi_uid",session.uid);
if(earnedError)throw earnedError;
const earnedSet=new Set((earnedBefore||[]).map(x=>x.achievement_id));
const newlyEarned=eligible.filter(id=>!earnedSet.has(id));
if(newlyEarned.length){const {error:awardError}=await client.from("cybertrust_pi_user_achievements").upsert(newlyEarned.map(achievement_id=>({pi_uid:session.uid,achievement_id})),{onConflict:"pi_uid,achievement_id",ignoreDuplicates:true});if(awardError)throw awardError;}
const {data:achievementRows,error:achievementError}=await client.from("cybertrust_pi_achievements").select("id,title,description,category,rarity,icon,xp_reward").eq("category","competition").eq("is_active",true);
if(achievementError)throw achievementError;
const {data:earnedAfter,error:earnedAfterError}=await client.from("cybertrust_pi_user_achievements").select("achievement_id,earned_at").eq("pi_uid",session.uid);
if(earnedAfterError)throw earnedAfterError;
const earnedMap=new Map((earnedAfter||[]).map(x=>[x.achievement_id,x.earned_at]));
const achievements=(achievementRows||[]).map(a=>({...a,earned:earnedMap.has(a.id),earned_at:earnedMap.get(a.id)||null}));
const {data:memberships,error:membershipError}=await client.from("cybertrust_pi_competition_community_members").select("community_id").eq("pi_uid",session.uid);
if(membershipError)throw membershipError;
const communityIds=[...new Set((memberships||[]).map(m=>m.community_id))];
let intercommunityHistory:any[]=[];
if(communityIds.length){
 const {data:teamMatches,error:teamError}=await client.from("cybertrust_pi_intercommunity_competitions").select("*").or("community_a_id.in.("+communityIds.join(",")+"),community_b_id.in.("+communityIds.join(",")+")").order("ends_at",{ascending:false}).limit(100);
 if(teamError)throw teamError;
 const teams=teamMatches||[];
 const allIds=[...new Set(teams.flatMap(m=>[m.community_a_id,m.community_b_id]))];
 const competitionIds=teams.map(m=>m.id);
 const [{data:communityRows,error:communityError},{data:playerRows,error:playerError}]=await Promise.all([
  allIds.length?client.from("cybertrust_pi_competition_communities").select("id,name").in("id",allIds):Promise.resolve({data:[],error:null}),
  competitionIds.length?client.from("cybertrust_pi_intercommunity_competition_players").select("competition_id,community_id,pi_uid,baseline_xp").in("competition_id",competitionIds):Promise.resolve({data:[],error:null})
 ]);
 if(communityError)throw communityError;
 if(playerError)throw playerError;
 const playerUids=[...new Set((playerRows||[]).map(p=>p.pi_uid))];
 const earliestStart=teams.length?new Date(Math.min(...teams.map(m=>new Date(m.starts_at).getTime()))).toISOString():null;
 const latestEnd=teams.length?new Date(Math.max(...teams.map(m=>new Date(m.ends_at).getTime()))).toISOString():null;
 const {data:xpEvents,error:xpError}=playerUids.length&&earliestStart&&latestEnd
  ?await client.from("cybertrust_pi_activity").select("pi_uid,xp_earned,created_at").in("pi_uid",playerUids).gt("xp_earned",0).gte("created_at",earliestStart).lte("created_at",latestEnd).order("created_at",{ascending:true}).range(0,9999)
  :{data:[],error:null};
 if(xpError)throw xpError;
 const communityNames=new Map((communityRows||[]).map(c=>[c.id,c.name]));
 const now=Date.now();
 intercommunityHistory=teams.map(m=>{
  const startMs=new Date(m.starts_at).getTime(),endMs=new Date(m.ends_at).getTime(),scoreEnd=Math.min(now,endMs);
  const status=m.status==="accepted"?(now<startMs?"accepted":now<=endMs?"active":"completed"):m.status;
  const participants=(playerRows||[]).filter(p=>p.competition_id===m.id);
  const score=(communityId:string)=>participants.filter(p=>p.community_id===communityId).reduce((sum,p)=>sum+(xpEvents||[]).reduce((playerSum,event)=>{
   const t=new Date(event.created_at).getTime();
   return event.pi_uid===p.pi_uid&&t>=startMs&&t<=scoreEnd?playerSum+Math.max(0,Number(event.xp_earned)||0):playerSum;
  },0),0);
  const a=score(m.community_a_id),b=score(m.community_b_id);
  return {id:m.id,title:m.title,starts_at:m.starts_at,ends_at:m.ends_at,status,community_a_name:communityNames.get(m.community_a_id)||"Community A",community_b_name:communityNames.get(m.community_b_id)||"Community B",my_community_ids:communityIds.filter(id=>id===m.community_a_id||id===m.community_b_id),team_a_xp:a,team_b_xp:b,my_team_xp:communityIds.includes(m.community_a_id)?a:communityIds.includes(m.community_b_id)?b:0,opponent_team_xp:communityIds.includes(m.community_a_id)?b:a,result:status!=="completed"?"—":a===b?"Draw":a>b?"Community A won":"Community B won",participants:participants.length};
 });
}
return NextResponse.json({username:session.username,intercommunity_history:intercommunityHistory,stats:{total_matches:total,wins,losses,draws,win_rate:total?Math.round(wins/total*100):0,total_xp:totalXp,questions_answered:answered,correct_answers:correct,accuracy:answered?Math.round(correct/answered*100):0,current_win_streak:winStreak},history,achievements,newly_earned:newlyEarned},{headers:{"Cache-Control":"private,no-store"}});
}catch(error){console.error("CyberTrust competition statistics failed:",error);return fail("Unable to load your competition record.",503);}}
