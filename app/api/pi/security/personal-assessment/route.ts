import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { PERSONAL_SECURITY_DOMAINS } from "@/lib/cybertrust-security/personal-assessment";
import { finalizeCybaKongFeatureUsage, reserveCybaKongFeature, type CybaKongReservation } from "@/lib/pi/entitlement-guard";
import { getCybaKongEntitlement } from "@/lib/pi/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };
type ResponseValue = "consistently" | "sometimes" | "no" | "not_sure" | "not_applicable";

function readSession(request: NextRequest): Session | null {
  const value=request.cookies.get(COOKIE)?.value,secret=process.env.PI_SESSION_SECRET;
  if(!value||!secret||secret.length<32)return null;
  try {
    const [encoded,signature]=value.split(".");
    if(!encoded||!signature)return null;
    const expected=createHmac("sha256",secret).update(encoded).digest("base64url");
    const a=Buffer.from(signature),b=Buffer.from(expected);
    if(a.length!==b.length||!timingSafeEqual(a,b))return null;
    const payload=JSON.parse(Buffer.from(encoded,"base64url").toString("utf8")) as Session;
    return typeof payload.uid==="string"&&typeof payload.exp==="number"&&payload.exp>Math.floor(Date.now()/1000)?payload:null;
  }catch{return null;}
}
function db(){
  const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;
  if(!url||!key)throw new Error("Security Clinic storage is not configured.");
  return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});
}
function fail(message:string,status=400){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});}
const choices:ResponseValue[]=["consistently","sometimes","no","not_sure","not_applicable"];
const points:Record<ResponseValue,number|null>={consistently:100,sometimes:50,no:0,not_sure:0,not_applicable:null};

export async function GET(request:NextRequest){
  const session=readSession(request);if(!session)return fail("Your CyberTrust session has expired. Sign in with Pi again.",401);
  try{
    const client=db();
    const [{data:profile,error:profileError},{data:attempts,error:attemptError}]=await Promise.all([
      client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",session.uid).maybeSingle(),
      client.from("cybertrust_pi_personal_security_attempts").select("id,assessment_version,assessment_scope,domain_id,question_count,answered_count,applicable_count,overall_score,domain_scores,strengths,improvement_areas,completed_at").eq("pi_uid",session.uid).order("completed_at",{ascending:false}).limit(20)
    ]);
    if(profileError)throw profileError;if(attemptError)throw attemptError;
    if(!profile)return fail("Your Pi profile could not be verified. Please sign in again.",403);
    return NextResponse.json({
      assessmentVersion:"1.0.0",
      domains:PERSONAL_SECURITY_DOMAINS.map(d=>({id:d.id,title:d.title,description:d.description,questionCount:d.questions.length})),
      questionCount:PERSONAL_SECURITY_DOMAINS.reduce((n,d)=>n+d.questions.length,0),
      questionBank:PERSONAL_SECURITY_DOMAINS.map(d=>({id:d.id,title:d.title,description:d.description,order:d.order,questions:d.questions.map(q=>({id:q.id,title:q.title,prompt:q.prompt,why:q.why,recommendation:q.recommendation,weight:q.weight}))})),
      attempts:attempts||[]
    },{headers:{"Cache-Control":"private,no-store"}});
  }catch(error){console.error("[Security Clinic] Load failed:",error);return fail("Your Security Clinic could not be loaded. Please try again.",503);}
}

export async function POST(request:NextRequest){
  const origin=request.headers.get("origin");if(origin&&origin!==request.nextUrl.origin)return fail("Request origin was not accepted.",403);
  const session=readSession(request);if(!session)return fail("Your CyberTrust session has expired. Sign in with Pi again.",401);
  const body=await request.json().catch(()=>null) as Record<string,unknown>|null;
  if(!body||typeof body!=="object")return fail("Provide your assessment responses.");
  const scope=body.scope,domainId=body.domainId,answers=body.answers;
  if(scope!=="full"&&scope!=="domain")return fail("Choose a valid assessment scope.");
  if(scope==="domain"&&(typeof domainId!=="string"||!PERSONAL_SECURITY_DOMAINS.some(d=>d.id===domainId)))return fail("Choose a valid security domain.");
  if(scope==="full"&&domainId!==undefined&&domainId!==null)return fail("A full assessment cannot specify one domain.");
  if(!answers||typeof answers!=="object"||Array.isArray(answers))return fail("Provide a response for every question.");
  const selectedDomains=scope==="full"?PERSONAL_SECURITY_DOMAINS:PERSONAL_SECURITY_DOMAINS.filter(d=>d.id===domainId);
  const questions=selectedDomains.flatMap(d=>d.questions.map(q=>({...q,domainId:d.id,domainTitle:d.title})));
  const input=answers as Record<string,unknown>,expectedIds=new Set(questions.map(q=>q.id));
  if(Object.keys(input).length!==questions.length||Object.keys(input).some(id=>!expectedIds.has(id)))return fail("Answer every question in this assessment exactly once.");
  for(const q of questions)if(!choices.includes(input[q.id] as ResponseValue))return fail("One or more responses are invalid.");
  const answerRows=questions.map(q=>{
    const response=input[q.id] as ResponseValue;
    return {question_id:q.id,domain_id:q.domainId,response,points:points[response],weight:q.weight,
      question_snapshot:{title:q.title,prompt:q.prompt,why:q.why,recommendation:q.recommendation,control:q.control,lessonSlug:q.lessonSlug,domainTitle:q.domainTitle,weight:q.weight}};
  });
  const domainScores=selectedDomains.map(d=>{
    const rows=answerRows.filter(a=>a.domain_id===d.id&&a.points!==null);
    const totalWeight=rows.reduce((n,a)=>n+a.weight,0);
    const score=totalWeight?Math.round(rows.reduce((n,a)=>n+Number(a.points)*a.weight,0)/totalWeight):null;
    return {domainId:d.id,title:d.title,score,answered: d.questions.length,applicable:rows.length,questionCount:d.questions.length,
      strengths:rows.filter(a=>Number(a.points)>=80).length,weaknesses:rows.filter(a=>Number(a.points)<50).length};
  });
  const applicable=answerRows.filter(a=>a.points!==null),totalWeight=applicable.reduce((n,a)=>n+a.weight,0);
  if(!applicable.length)return fail("At least one question must have an applicable response.");
  const overallScore=Math.round(applicable.reduce((n,a)=>n+Number(a.points)*a.weight,0)/totalWeight);
  const improvementAreas=domainScores.filter(d=>d.score!==null&&d.score<70).sort((a,b)=>(a.score??0)-(b.score??0));
  const strengths=domainScores.filter(d=>d.score!==null&&d.score>=80).sort((a,b)=>(b.score??0)-(a.score??0));
  let client: ReturnType<typeof db> | null = null;
  const reservations:{resourceKey:string;periodKey:string;reservation:CybaKongReservation}[]=[];
  try{
    client=db();
    const entitlement=await getCybaKongEntitlement(client,session.uid);
    if(entitlement.plan==="free"){
      const selectedIds=scope==="full"?PERSONAL_SECURITY_DOMAINS.map(d=>d.id):[String(domainId)];
      for(const selectedId of selectedIds){
        const resourceKey=randomUUID();
        const reservation=await reserveCybaKongFeature(client,{piUid:session.uid,feature:"personal_clinic_domains",resourceKey,metadata:{source:"personal_security_clinic",domainId:selectedId,scope}});
        if(!reservation.allowed){
          for(const item of reservations)await finalizeCybaKongFeatureUsage(client,{piUid:session.uid,feature:"personal_clinic_domains",resourceKey:item.resourceKey,periodKey:item.periodKey,outcome:"release"});
          const exhausted=reservation.reason==="allowance_exhausted";
          return NextResponse.json({error:exhausted?"You have completed your two free Personal Security Clinic domains. Upgrade to Premium to assess additional domains.":"A domain assessment is already being processed. Please wait and try again.",code:exhausted?"PREMIUM_REQUIRED":"USAGE_IN_PROGRESS",used:reservation.used,limit:reservation.limit},{status:exhausted?402:409,headers:{"Cache-Control":"no-store"}});
        }
        if(reservation.plan==="free"&&reservation.reservationRequired&&reservation.reservationState==="reserved")reservations.push({resourceKey,periodKey:reservation.periodKey,reservation});
      }
    }
    const {data:profile,error:profileError}=await client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",session.uid).maybeSingle();
    if(profileError)throw profileError;if(!profile)throw new Error("Your Pi profile could not be verified.");
    const {data:attempt,error:attemptError}=await client.from("cybertrust_pi_personal_security_attempts").insert({
      pi_uid:session.uid,assessment_version:"1.0.0",assessment_scope:scope,domain_id:scope==="domain"?domainId:null,
      question_count:questions.length,answered_count:questions.length,applicable_count:applicable.length,overall_score:overallScore,
      domain_scores:domainScores,strengths,improvement_areas:improvementAreas
    }).select("id,assessment_version,assessment_scope,domain_id,question_count,answered_count,applicable_count,overall_score,domain_scores,strengths,improvement_areas,completed_at").single();
    if(attemptError||!attempt)throw attemptError||new Error("Assessment record was not created.");
    const rows=answerRows.map(row=>({...row,attempt_id:attempt.id}));
    const {error:answerError}=await client.from("cybertrust_pi_personal_security_answers").insert(rows);
    if(answerError){await client.from("cybertrust_pi_personal_security_attempts").delete().eq("id",attempt.id).eq("pi_uid",session.uid);throw answerError;}
    const recommendations=questions.filter(q=>input[q.id]==="no"||input[q.id]==="sometimes"||input[q.id]==="not_sure").map(q=>({
      questionId:q.id,title:q.title,domainId:q.domainId,domainTitle:q.domainTitle,response:input[q.id],
      recommendation:q.recommendation,lessonSlug:q.lessonSlug,why:q.why
    }));
    for(const item of reservations)await finalizeCybaKongFeatureUsage(client,{piUid:session.uid,feature:"personal_clinic_domains",resourceKey:item.resourceKey,periodKey:item.periodKey,outcome:"consume"});
    return NextResponse.json({attempt,recommendations,score:overallScore,domainScores,strengths,improvementAreas},{status:201,headers:{"Cache-Control":"private,no-store"}});
  }catch(error){
    if(client)for(const item of reservations)await finalizeCybaKongFeatureUsage(client,{piUid:session.uid,feature:"personal_clinic_domains",resourceKey:item.resourceKey,periodKey:item.periodKey,outcome:"release"}).catch(()=>undefined);
    console.error("[Security Clinic] Submission failed:",error);return fail("Your assessment could not be saved. Please try again.",503);
  }
}
