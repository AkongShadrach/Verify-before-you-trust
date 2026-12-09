import { NextRequest, NextResponse } from "next/server";
import { publicSimulationAdmin, publicSimulationUser, simulationFail, rejectCrossOrigin } from "@/lib/cybakong-public/simulation-api";
export const runtime="nodejs";export const dynamic="force-dynamic";
const UUID_RE=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export async function POST(request:NextRequest,{params}:{params:Promise<{attemptId:string}>}){
 if(rejectCrossOrigin(request))return simulationFail("Request origin was not accepted.",403);
 const userId=publicSimulationUser(request);if(!userId)return simulationFail("Your CybaKong session has expired. Please sign in again.",401);
 const {attemptId}=await params;if(!UUID_RE.test(attemptId))return simulationFail("The episode attempt identifier is invalid.",400);
 try{
  const db=publicSimulationAdmin();
  const {data:attempt,error:attemptError}=await db.from("cybakong_public_adventure_attempts").select("id,user_id,mission_id,campaign_id,status,metadata,xp_awarded").eq("id",attemptId).eq("user_id",userId).maybeSingle();
  if(attemptError)throw attemptError;if(!attempt)return simulationFail("This episode attempt was not found.",404);
  const {data:snapshotRow,error:snapshotError}=await db.from("cybakong_public_adventure_events").select("payload").eq("attempt_id",attemptId).eq("user_id",userId).eq("event_key","episode:snapshot").maybeSingle();
  if(snapshotError)throw snapshotError;
  const root=snapshotRow?.payload&&typeof snapshotRow.payload==="object"?snapshotRow.payload as Record<string,unknown>:{};
  const snapshot=root.snapshot&&typeof root.snapshot==="object"?root.snapshot as Record<string,unknown>:null;
  if(!snapshot||root.source!=="cybakong_public_adventure"||root.mission_id!==attempt.mission_id||!Array.isArray(snapshot.challenges))return simulationFail("The saved episode snapshot is invalid.",409);
  const challenges=snapshot.challenges as Record<string,unknown>[];if(!challenges.length)return simulationFail("This episode has no challenges to complete.",409);
  const {data:events,error:eventsError}=await db.from("cybakong_public_adventure_events").select("event_key,event_type,payload,sequence_number").eq("attempt_id",attemptId).eq("user_id",userId).in("event_type",["decision","evidence_step"]).order("sequence_number",{ascending:true});
  if(eventsError)throw eventsError;
  const decisions=new Map<string,Record<string,unknown>>();
  const evidence:Record<string,unknown>[]=[];
  for(const event of events||[]){const p=event.payload&&typeof event.payload==="object"?event.payload as Record<string,unknown>:{};if(p.source!=="cybakong_public_adventure"||p.mission_id!==attempt.mission_id)continue;if(event.event_type==="decision"&&typeof p.challenge_id==="string"&&event.event_key===`challenge:${p.challenge_id}`)decisions.set(p.challenge_id,p);if(event.event_type==="evidence_step"&&typeof p.challenge_id==="string")evidence.push(p);}
  const missing=challenges.filter(c=>!decisions.has(String(c.id)));
  if(missing.length)return NextResponse.json({error:"Complete every challenge before finishing this episode.",remainingChallenges:missing.length,completedChallenges:challenges.length-missing.length,totalChallenges:challenges.length},{status:409,headers:{"Cache-Control":"no-store"}});
  const correct=challenges.filter(c=>decisions.get(String(c.id))?.is_correct===true).length;
  const branchEvidence=new Set(evidence.filter(p=>typeof p.step_key==="string"&&!["scene-reviewed","challenge-scenario","challenge-risk","challenge-verification","source-check","request-check","pressure-check"].includes(String(p.step_key))).map(p=>`${p.challenge_id}:${p.step_key}`)).size;
  const scoreRules=snapshot.rules&&typeof snapshot.rules==="object"&&(snapshot.rules as Record<string,unknown>).investigationScore&&typeof (snapshot.rules as Record<string,unknown>).investigationScore==="object"?(snapshot.rules as Record<string,unknown>).investigationScore as Record<string,unknown>:{};
  const weights=scoreRules.weights&&typeof scoreRules.weights==="object"?scoreRules.weights as Record<string,unknown>:{};
  const evidenceCapacity=Number.isInteger(scoreRules.evidenceCapacity)?Number(scoreRules.evidenceCapacity):0;
  const inspected=new Set(evidence.filter(p=>["challenge-scenario","challenge-risk","challenge-verification","scene-reviewed"].includes(String(p.step_key))).map(p=>p.challenge_id)).size;
  const lastRisk=([...decisions.values()].at(-1)?.risk_after);
  const finalRisk=Number.isInteger(lastRisk)?Number(lastRisk):30;
  const decisionPoints=Math.round(correct/challenges.length*Number(weights.decisionQuality??50));
  const evidencePoints=evidenceCapacity>0?Math.round(Math.min(1,branchEvidence/evidenceCapacity)*Number(weights.evidenceCollection??30)):0;
  const inspectionPoints=Math.round(inspected/challenges.length*Number(weights.investigationDiscipline??10));
  const containmentPoints=Math.round(Math.max(0,Math.min(100,100-finalRisk))/100*Number(weights.riskContainment??10));
  const score=decisionPoints+evidencePoints+inspectionPoints+containmentPoints;
  const threshold=scoreRules.gradeThresholds&&typeof scoreRules.gradeThresholds==="object"?scoreRules.gradeThresholds as Record<string,unknown>:{};
  const investigationScore={total:Math.max(0,Math.min(100,score)),grade:score>=Number(threshold.strong??70)?"Strong":score>=Number(threshold.developing??45)?"Developing":"Needs practice",breakdown:{decisionQuality:{score:decisionPoints,max:50,correct,total:challenges.length},evidenceCollection:{score:evidencePoints,max:30,collected:branchEvidence,available:evidenceCapacity},investigationDiscipline:{score:inspectionPoints,max:10,inspected,total:challenges.length},riskContainment:{score:containmentPoints,max:10,finalRisk}}};
  const meta=attempt.metadata&&typeof attempt.metadata==="object"?attempt.metadata as Record<string,unknown>:{};
  const reward=meta.retry_only===true?0:Number(snapshot.rules&&typeof snapshot.rules==="object"?(snapshot.rules as Record<string,unknown>).completionXp:0);
  if(!Number.isInteger(reward)||reward<0||reward>500)throw new Error("Episode completion reward is invalid.");
  if(attempt.status==="completed")return NextResponse.json({completed:true,alreadyCompleted:true,mission:{id:attempt.mission_id},completion:{xpAwarded:attempt.xp_awarded},investigationScore},{headers:{"Cache-Control":"private, no-store"}});
  if(attempt.status!=="in_progress")return simulationFail("This episode attempt cannot be completed.",409);
  const {data:completion,error:completionError}=await db.rpc("complete_cybakong_public_adventure_attempt",{p_user_id:userId,p_attempt_id:attemptId,p_completion_xp:reward,p_metadata:{source:"cybakong_public_adventure",mission_id:attempt.mission_id,campaign_id:attempt.campaign_id,answered_challenges:decisions.size,total_challenges:challenges.length,investigation_score:investigationScore}});
  if(completionError)throw completionError;
  return NextResponse.json({completed:true,alreadyCompleted:false,mission:{id:attempt.mission_id},completion,investigationScore},{headers:{"Cache-Control":"private, no-store"}});
 }catch(error){console.error("[CybaKong public Adventure] Episode completion failed:",error);return simulationFail("We could not complete this episode. Please try again.",503);}
}
