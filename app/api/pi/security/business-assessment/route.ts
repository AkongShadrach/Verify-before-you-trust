import {createHmac,timingSafeEqual} from "node:crypto";
import {createClient} from "@supabase/supabase-js";
import {NextRequest,NextResponse} from "next/server";
import {BUSINESS_SECURITY_DOMAINS} from "@/lib/cybertrust-security/business-assessment";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const COOKIE="cybertrust_pi_session";
type Session={uid:string;username:string;exp:number};
type Choice="implemented"|"partially_implemented"|"not_implemented"|"not_known"|"not_applicable";
const choices:Choice[]=["implemented","partially_implemented","not_implemented","not_known","not_applicable"];
const points:Record<Choice,number|null>={implemented:100,partially_implemented:50,not_implemented:0,not_known:0,not_applicable:null};
const organisationTypes=["small_business","medium_business","school","nonprofit","community_group","other"] as const;
const respondentRoles=["owner","director","it_admin","operations","staff","consultant","other"] as const;
function readSession(req:NextRequest):Session|null{
 const value=req.cookies.get(COOKIE)?.value,secret=process.env.PI_SESSION_SECRET;
 if(!value||!secret||secret.length<32)return null;
 try{const [encoded,signature]=value.split(".");if(!encoded||!signature)return null;const expected=createHmac("sha256",secret).update(encoded).digest("base64url");const a=Buffer.from(signature),b=Buffer.from(expected);if(a.length!==b.length||!timingSafeEqual(a,b))return null;const p=JSON.parse(Buffer.from(encoded,"base64url").toString("utf8")) as Session;return typeof p.uid==="string"&&typeof p.exp==="number"&&p.exp>Math.floor(Date.now()/1000)?p:null;}catch{return null;}
}
function db(){const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)throw new Error("Business Security storage is not configured.");return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});}
function fail(message:string,status=400){return NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});}
export async function GET(req:NextRequest){
 const session=readSession(req);if(!session)return fail("Your CyberTrust session has expired. Sign in with Pi again.",401);
 try{const client=db();const [{data:profile,error:pe},{data:attempts,error:ae}]=await Promise.all([client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",session.uid).maybeSingle(),client.from("cybertrust_pi_business_security_attempts").select("id,assessment_version,organisation_name,organisation_type,respondent_role,assessment_scope,domain_id,question_count,answered_count,applicable_count,overall_score,domain_scores,strengths,improvement_areas,completed_at").eq("pi_uid",session.uid).order("completed_at",{ascending:false}).limit(20)]);if(pe)throw pe;if(ae)throw ae;if(!profile)return fail("Your Pi profile could not be verified.",403);
 return NextResponse.json({assessmentVersion:"1.0.0",domains:BUSINESS_SECURITY_DOMAINS.map(d=>({id:d.id,title:d.title,description:d.description,questionCount:d.questions.length})),questionCount:BUSINESS_SECURITY_DOMAINS.reduce((n,d)=>n+d.questions.length,0),questionBank:BUSINESS_SECURITY_DOMAINS,attempts:attempts||[]},{headers:{"Cache-Control":"private,no-store"}});
 }catch(e){console.error("[Business Security Clinic] Load failed:",e);return fail("Business Security could not be loaded. Please try again.",503);}
}
export async function POST(req:NextRequest){
 const origin=req.headers.get("origin");if(origin&&origin!==req.nextUrl.origin)return fail("Request origin was not accepted.",403);
 const session=readSession(req);if(!session)return fail("Your CyberTrust session has expired. Sign in with Pi again.",401);
 const body=await req.json().catch(()=>null) as Record<string,unknown>|null;if(!body)return fail("Provide your business assessment details.");
 const scope=body.scope,domainId=body.domainId,answers=body.answers,organisationName=typeof body.organisationName==="string"?body.organisationName.trim():"",organisationType=body.organisationType,respondentRole=body.respondentRole;
 if(organisationName.length<2||organisationName.length>120)return fail("Enter an organisation name between 2 and 120 characters.");
 if(!organisationTypes.includes(organisationType as typeof organisationTypes[number]))return fail("Choose a valid organisation type.");
 if(!respondentRoles.includes(respondentRole as typeof respondentRoles[number]))return fail("Choose your role in this assessment.");
 if(scope!=="full"&&scope!=="domain")return fail("Choose a valid assessment scope.");
 if(scope==="domain"&&(typeof domainId!=="string"||!BUSINESS_SECURITY_DOMAINS.some(d=>d.id===domainId)))return fail("Choose a valid business security domain.");
 if(scope==="full"&&domainId!==undefined&&domainId!==null)return fail("A full assessment cannot specify one domain.");
 if(!answers||typeof answers!=="object"||Array.isArray(answers))return fail("Provide a response for every question.");
 const selected=scope==="full"?BUSINESS_SECURITY_DOMAINS:BUSINESS_SECURITY_DOMAINS.filter(d=>d.id===domainId);
 const questions=selected.flatMap(d=>d.questions.map(q=>({...q,domainId:d.id,domainTitle:d.title})));
 const input=answers as Record<string,unknown>,ids=new Set(questions.map(q=>q.id));
 if(Object.keys(input).length!==questions.length||Object.keys(input).some(id=>!ids.has(id)))return fail("Answer every question in this assessment exactly once.");
 for(const q of questions){const v=input[q.id];if(!v||typeof v!=="object"||!choices.includes((v as {response?:Choice}).response as Choice))return fail("One or more business control responses are invalid.");const note=(v as {evidenceNote?:unknown}).evidenceNote;if(note!==undefined&&(typeof note!=="string"||note.length>500))return fail("An evidence note is too long.");}
 const answerRows=questions.map(q=>{const v=input[q.id] as {response:Choice;evidenceNote?:string};return {question_id:q.id,domain_id:q.domainId,response:v.response,points:points[v.response],weight:q.weight,evidence_note:v.evidenceNote?.trim()||null,question_snapshot:{title:q.title,prompt:q.prompt,why:q.why,recommendation:q.recommendation,domainTitle:q.domainTitle,weight:q.weight}};});
 const domainScores=selected.map(d=>{const rows=answerRows.filter(a=>a.domain_id===d.id&&a.points!==null),w=rows.reduce((n,a)=>n+a.weight,0);return {domainId:d.id,title:d.title,score:w?Math.round(rows.reduce((n,a)=>n+Number(a.points)*a.weight,0)/w):null,applicable:rows.length,questionCount:d.questions.length,implemented:rows.filter(a=>a.response==="implemented").length,notImplemented:rows.filter(a=>a.response==="not_implemented"||a.response==="not_known").length};});
 const applicable=answerRows.filter(a=>a.points!==null),totalWeight=applicable.reduce((n,a)=>n+a.weight,0);if(!totalWeight)return fail("At least one business control must have an applicable response.");
 const score=Math.round(applicable.reduce((n,a)=>n+Number(a.points)*a.weight,0)/totalWeight),improvementAreas=domainScores.filter(d=>d.score!==null&&d.score<70).sort((a,b)=>(a.score??0)-(b.score??0)),strengths=domainScores.filter(d=>d.score!==null&&d.score>=80).sort((a,b)=>(b.score??0)-(a.score??0));
 try{const client=db();const {data:profile,error:pe}=await client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid",session.uid).maybeSingle();if(pe)throw pe;if(!profile)return fail("Your Pi profile could not be verified.",403);
 const {data:attempt,error:ae}=await client.from("cybertrust_pi_business_security_attempts").insert({pi_uid:session.uid,assessment_version:"1.0.0",organisation_name:organisationName,organisation_type:organisationType,respondent_role:respondentRole,assessment_scope:scope,domain_id:scope==="domain"?domainId:null,question_count:questions.length,answered_count:questions.length,applicable_count:applicable.length,overall_score:score,domain_scores:domainScores,strengths,improvement_areas:improvementAreas}).select("id,assessment_version,organisation_name,organisation_type,respondent_role,assessment_scope,domain_id,question_count,answered_count,applicable_count,overall_score,domain_scores,strengths,improvement_areas,completed_at").single();if(ae||!attempt)throw ae||new Error("Could not save the business assessment.");
 const {error:answerError}=await client.from("cybertrust_pi_business_security_answers").insert(answerRows.map(a=>({...a,attempt_id:attempt.id})));if(answerError){await client.from("cybertrust_pi_business_security_attempts").delete().eq("id",attempt.id).eq("pi_uid",session.uid);throw answerError;}
 const recommendations=questions.filter(q=>{const v=input[q.id] as {response:Choice};return v.response==="partially_implemented"||v.response==="not_implemented"||v.response==="not_known";}).map(q=>{const v=input[q.id] as {response:Choice;evidenceNote?:string};return {questionId:q.id,title:q.title,domainId:q.domainId,domainTitle:q.domainTitle,response:v.response,recommendation:q.recommendation,why:q.why,evidenceNote:v.evidenceNote||null};});
 return NextResponse.json({attempt,recommendations,score,domainScores,strengths,improvementAreas},{status:201,headers:{"Cache-Control":"private,no-store"}});
 }catch(e){console.error("[Business Security Clinic] Submission failed:",e);return fail("Your business assessment could not be saved. Please try again.",503);}
}
