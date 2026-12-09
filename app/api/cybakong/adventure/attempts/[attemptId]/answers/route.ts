import { NextRequest, NextResponse } from "next/server";
import { getAdventureBranch } from "@/lib/pi-adventure/branching-content";
import { publicSimulationAdmin, publicSimulationUser, simulationFail, rejectCrossOrigin } from "@/lib/cybakong-public/simulation-api";
export const runtime="nodejs"; export const dynamic="force-dynamic";
const UUID_RE=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export async function POST(request:NextRequest,{params}:{params:Promise<{attemptId:string}>}){
 if(rejectCrossOrigin(request))return simulationFail("Request origin was not accepted.",403);
 const userId=publicSimulationUser(request);if(!userId)return simulationFail("Your CybaKong session has expired. Please sign in again.",401);
 const {attemptId}=await params;if(!UUID_RE.test(attemptId))return simulationFail("The episode attempt identifier is invalid.",400);
 let body:unknown;try{body=await request.json();}catch{return simulationFail("Provide a valid answer submission.",400);}
 if(!body||typeof body!=="object"||Array.isArray(body))return simulationFail("Provide a valid answer submission.",400);
 const input=body as Record<string,unknown>;
 if(typeof input.challengeId!=="string"||!UUID_RE.test(input.challengeId)||!Number.isInteger(input.selectedIndex)||Number(input.selectedIndex)<0||Number(input.selectedIndex)>20)return simulationFail("The challenge or selected answer is invalid.",400);
 try{
  const db=publicSimulationAdmin();
  const {data:attempt,error:attemptError}=await db.from("cybakong_public_adventure_attempts").select("id,user_id,mission_id,status,metadata").eq("id",attemptId).eq("user_id",userId).maybeSingle();
  if(attemptError)throw attemptError;if(!attempt||attempt.status!=="in_progress")return simulationFail("This episode attempt is not active.",409);
  const {data:snapshotRow,error:snapshotError}=await db.from("cybakong_public_adventure_events").select("payload").eq("attempt_id",attemptId).eq("user_id",userId).eq("event_key","episode:snapshot").maybeSingle();
  if(snapshotError)throw snapshotError;
  const root=snapshotRow?.payload&&typeof snapshotRow.payload==="object"?snapshotRow.payload as Record<string,unknown>:{};
  const snapshot=root.snapshot&&typeof root.snapshot==="object"?root.snapshot as Record<string,unknown>:null;
  if(!snapshot||root.source!=="cybakong_public_adventure"||root.mission_id!==attempt.mission_id||!Array.isArray(snapshot.challenges))return simulationFail("The saved episode snapshot is invalid.",409);
  const challenge=(snapshot.challenges as Record<string,unknown>[]).find(item=>item.id===input.challengeId);
  if(!challenge)return simulationFail("This challenge is not part of the episode.",404);
  const options=Array.isArray(challenge.options)?challenge.options:[];
  const selectedIndex=Number(input.selectedIndex);if(selectedIndex>=options.length)return simulationFail("The selected answer is out of range.",400);
  const correctIndex=challenge.correct_choice_index;
  if(!Number.isInteger(correctIndex)||Number(correctIndex)<0||Number(correctIndex)>=options.length)throw new Error("Challenge answer key is not configured.");
  const challengeId=String(input.challengeId),slug=typeof challenge.slug==="string"?challenge.slug:"";
  const {data:prior,error:priorError}=await db.from("cybakong_public_adventure_events").select("payload").eq("attempt_id",attemptId).eq("user_id",userId).eq("event_key",`challenge:${challengeId}`).maybeSingle();
  if(priorError)throw priorError;
  if(prior?.payload&&typeof prior.payload==="object"){
   const p=prior.payload as Record<string,unknown>;
   return NextResponse.json({saved:true,duplicate:true,answer:{challengeId,selectedIndex:p.selected_index,isCorrect:p.is_correct===true,timedOut:p.timed_out===true,xpEarned:p.challenge_xp||0,explanation:p.explanation_snapshot||""}},{headers:{"Cache-Control":"private, no-store"}});
  }
  const required=["challenge-scenario","challenge-risk","challenge-verification"];
  const {data:inspected,error:inspectedError}=await db.from("cybakong_public_adventure_events").select("event_key").eq("attempt_id",attemptId).eq("user_id",userId).eq("event_type","evidence_step").in("event_key",required.map(key=>`evidence-step:${challengeId}:${key}`));
  if(inspectedError)throw inspectedError;const keys=new Set((inspected||[]).map(e=>e.event_key));
  if(required.some(key=>!keys.has(`evidence-step:${challengeId}:${key}`)))return simulationFail("Inspect and save all three investigation clues before making this decision.",409);
  const {data:start,error:startError}=await db.from("cybakong_public_adventure_events").select("created_at").eq("attempt_id",attemptId).eq("user_id",userId).eq("event_key",`challenge-start:${challengeId}`).maybeSingle();
  if(startError)throw startError;if(!start?.created_at)return simulationFail("Start the timed challenge before submitting a decision.",409);
  const timeLimit=Number(challenge.time_limit_seconds);const timedOut=Number.isInteger(timeLimit)&&timeLimit>0&&Date.now()>new Date(start.created_at).getTime()+timeLimit*1000;
  const isCorrect=!timedOut&&selectedIndex===Number(correctIndex);
  const {data:previousEvents,error:previousError}=await db.from("cybakong_public_adventure_events").select("payload").eq("attempt_id",attemptId).eq("user_id",userId).eq("event_type","decision").order("sequence_number",{ascending:false}).limit(1);
  if(previousError)throw previousError;
  const previousPayload=previousEvents?.[0]?.payload&&typeof previousEvents[0].payload==="object"?previousEvents[0].payload as Record<string,unknown>:{};
  const riskRules=snapshot.rules&&typeof snapshot.rules==="object"&&(snapshot.rules as Record<string,unknown>).risk&&typeof (snapshot.rules as Record<string,unknown>).risk==="object"?(snapshot.rules as Record<string,unknown>).risk as Record<string,unknown>:{};
  const before=Number.isInteger(previousPayload.risk_after)?Number(previousPayload.risk_after):Number(riskRules.initial??30);
  const delta=isCorrect?Number(riskRules.correctDelta??-8):Number(riskRules.incorrectDelta??15);
  const after=Math.max(Number(riskRules.minimum??0),Math.min(Number(riskRules.maximum??100),before+delta));
  const baseXp=Number.isInteger(challenge.base_xp)?Number(challenge.base_xp):0;
  const bonusXp=Number.isInteger(challenge.bonus_xp)?Number(challenge.bonus_xp):0;
  const meta=attempt.metadata&&typeof attempt.metadata==="object"?attempt.metadata as Record<string,unknown>:{};
  const challengeXp=isCorrect&&meta.retry_only!==true?baseXp+bonusXp:0;
  const branching=challenge.branching_content&&typeof challenge.branching_content==="object"?challenge.branching_content as Record<string,unknown>:{};
  const branch=branching[isCorrect?"controlled":"exposed"]||getAdventureBranch(slug,isCorrect);
  const selected=options[selectedIndex];
  const {data:recorded,error:recordError}=await db.rpc("record_cybakong_public_adventure_event",{p_user_id:userId,p_attempt_id:attemptId,p_event_key:`challenge:${challengeId}`,p_event_type:"decision",p_stage_id:slug||challengeId,p_option_id:String(selectedIndex),p_payload:{source:"cybakong_public_adventure",mission_id:attempt.mission_id,challenge_id:challengeId,selected_index:selectedIndex,selected_answer:typeof selected==="string"?selected:selected&&typeof selected==="object"&&"label" in selected?String((selected as {label:unknown}).label):"",challenge_title:challenge.title,explanation_snapshot:challenge.explanation||"",warning_signs_snapshot:Array.isArray(challenge.warning_signs)?challenge.warning_signs:[],is_correct:isCorrect,timed_out:timedOut,challenge_xp:challengeXp,base_xp:baseXp,bonus_xp:bonusXp,risk_before:before,risk_after:after,risk_delta:delta,branch}});
  if(recordError)throw recordError;
  return NextResponse.json({saved:true,duplicate:Boolean(recorded&&typeof recorded==="object"&&"duplicate" in recorded&&recorded.duplicate===true),answer:{challengeId,selectedIndex,isCorrect,timedOut,xpEarned:challengeXp,baseXp,bonusXp,riskScore:after,riskDelta:delta,branch,path:isCorrect?"controlled":"exposed",explanation:challenge.explanation||"",warningSigns:Array.isArray(challenge.warning_signs)?challenge.warning_signs:[]}},{headers:{"Cache-Control":"private, no-store"}});
 }catch(error){console.error("[CybaKong public Adventure] Answer submission failed:",error);return simulationFail("We could not save this answer. Please try again.",503);}
}
