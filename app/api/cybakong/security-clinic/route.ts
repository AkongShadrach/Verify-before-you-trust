import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { PERSONAL_SECURITY_DOMAINS } from "@/lib/cybertrust-security/personal-assessment";
import { BUSINESS_SECURITY_DOMAINS } from "@/lib/cybertrust-security/business-assessment";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

export const runtime="nodejs";
export const dynamic="force-dynamic";
const personalChoices=["consistently","sometimes","no","not_sure","not_applicable"] as const;
const businessChoices=["implemented","partially_implemented","not_implemented","not_known","not_applicable"] as const;
const personalPoints:Record<string,number|null>={consistently:100,sometimes:50,no:0,not_sure:0,not_applicable:null};
const businessPoints:Record<string,number|null>={implemented:100,partially_implemented:50,not_implemented:0,not_known:0,not_applicable:null};
const organisationTypes=["small_business","medium_business","school","nonprofit","community_group","other"] as const;
const respondentRoles=["owner","director","it_admin","operations","staff","consultant","other"] as const;
function response(message:string,status=400,code?:string){return NextResponse.json({error:message,...(code?{code}:{})},{status,headers:{"Cache-Control":"no-store"}});}
function admin(){const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)throw new Error("Clinic storage is not configured.");return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false}});}
async function learner(){const supabase=await createSupabaseServerClient();const {data:{user}}=await supabase.auth.getUser();return user;}
export async function GET(){
 const user=await learner();if(!user)return response("Sign in to use the Security Clinic.",401);
 try{const db=admin();const [historyResult,personalCountResult,businessCountResult,isPremium]=await Promise.all([db.from("cybakong_public_clinic_assessments").select("id,assessment_type,domain_id,domain_title,organisation_name,question_count,domain_scores,overall_score,risk_level,completed_at,recommendations,strengths,improvement_areas").eq("user_id",user.id).order("completed_at",{ascending:false}).limit(30),db.from("cybakong_public_clinic_assessments").select("id",{count:"exact",head:true}).eq("user_id",user.id).eq("assessment_type","personal"),db.from("cybakong_public_clinic_assessments").select("id",{count:"exact",head:true}).eq("user_id",user.id).eq("assessment_type","business"),hasPublicCybaKongPremium(db,user.id)]);if(historyResult.error)throw historyResult.error;if(personalCountResult.error)throw personalCountResult.error;if(businessCountResult.error)throw businessCountResult.error;
 return NextResponse.json({personalDomains:PERSONAL_SECURITY_DOMAINS.map(d=>({id:d.id,title:d.title,description:d.description,questions:d.questions.map(q=>({id:q.id,title:q.title,prompt:q.prompt,why:q.why,recommendation:q.recommendation,weight:q.weight}))})),businessDomains:BUSINESS_SECURITY_DOMAINS.map(d=>({id:d.id,title:d.title,description:d.description,questions:d.questions.map(q=>({id:q.id,title:q.title,prompt:q.prompt,why:q.why,recommendation:q.recommendation,weight:q.weight}))})),history:historyResult.data||[],entitlement:{isPremium},usage:{personalAssessments:personalCountResult.count||0,businessAssessments:businessCountResult.count||0}},{headers:{"Cache-Control":"private,no-store"}})
 }catch(e){console.error("[CybaKong Clinic] load",e);return response("The Security Clinic could not be loaded.",503);}
}
export async function POST(req:NextRequest){
 const origin=req.headers.get("origin");if(origin&&origin!==req.nextUrl.origin)return response("Request origin was not accepted.",403);
 const user=await learner();if(!user)return response("Sign in to use the Security Clinic.",401);
 const body=await req.json().catch(()=>null) as Record<string,unknown>|null;if(!body)return response("Assessment details are required.");
 const type=body.type,domainId=body.domainId,answers=body.answers;
 if(type!=="personal"&&type!=="business")return response("Choose a valid assessment type.");
 const domains=type==="personal"?PERSONAL_SECURITY_DOMAINS:BUSINESS_SECURITY_DOMAINS;
 const domain=domains.find(d=>d.id===domainId);if(!domain)return response("Choose a valid security domain.");
 if(!answers||typeof answers!=="object"||Array.isArray(answers))return response("Answer every question before submitting.");
 const input=answers as Record<string,unknown>,questions=domain.questions,expected=new Set(questions.map(q=>q.id));
 if(Object.keys(input).length!==questions.length||Object.keys(input).some(k=>!expected.has(k)))return response("Answer every question exactly once.");
 const choices=type==="personal"?personalChoices:businessChoices,points=type==="personal"?personalPoints:businessPoints;
 for(const q of questions)if(typeof input[q.id]!=="string"||!choices.includes(input[q.id] as never))return response("One or more responses are invalid.");
 const rows=questions.map(q=>({questionId:q.id,title:q.title,response:input[q.id],points:points[String(input[q.id])],weight:q.weight,recommendation:q.recommendation,why:q.why}));
 const applicable=rows.filter(r=>r.points!==null);if(!applicable.length)return response("At least one answer must be applicable.");
 const weight=applicable.reduce((n,r)=>n+r.weight,0),score=Math.round(applicable.reduce((n,r)=>n+Number(r.points)*r.weight,0)/weight);
 const risk=score>=85?"low":score>=65?"moderate":score>=40?"high":"critical";
 const recommendations=rows.filter(r=>r.response==="no"||r.response==="sometimes"||r.response==="not_sure"||r.response==="not_implemented"||r.response==="partially_implemented"||r.response==="not_known").map(r=>({questionId:r.questionId,title:r.title,recommendation:r.recommendation,reason:r.why,response:r.response}));
 const strengths=rows.filter(r=>Number(r.points)>=80).map(r=>({questionId:r.questionId,title:r.title}));
 const improvementAreas=rows.filter(r=>r.points!==null&&Number(r.points)<50).map(r=>({questionId:r.questionId,title:r.title}));
 try{
  const db=admin();
  const isPremium=await hasPublicCybaKongPremium(db,user.id);
  if(!isPremium&&type==="personal"){const {count,error}=await db.from("cybakong_public_clinic_assessments").select("id",{count:"exact",head:true}).eq("user_id",user.id).eq("assessment_type","personal");if(error)throw error;if((count||0)>=2)return response("Your two free Personal Clinic domains have been used. Upgrade to CybaKong Premium for continued access.",402,"PREMIUM_REQUIRED");}
  else if(!isPremium&&type==="business"){const {count,error}=await db.from("cybakong_public_clinic_assessments").select("id",{count:"exact",head:true}).eq("user_id",user.id).eq("assessment_type","business");if(error)throw error;if((count||0)>=1)return response("Your free Business Security Assessment has been used. Upgrade to CybaKong Premium for continued access.",402,"PREMIUM_REQUIRED");}
  const organisationName=typeof body.organisationName==="string"?body.organisationName.trim():"";
  if(type==="business"&&(organisationName.length<2||organisationName.length>120))return response("Enter an organisation name between 2 and 120 characters.");
  if(type==="business"&&!organisationTypes.includes(body.organisationType as typeof organisationTypes[number]))return response("Choose a valid organisation type.");
  if(type==="business"&&!respondentRoles.includes(body.respondentRole as typeof respondentRoles[number]))return response("Choose your role in this assessment.");
  const payload={user_id:user.id,assessment_type:type,domain_id:domain.id,domain_title:domain.title,organisation_name:type==="business"?organisationName:null,organisation_type:type==="business"?body.organisationType as string:null,respondent_role:type==="business"?body.respondentRole as string:null,question_count:questions.length,applicable_count:applicable.length,overall_score:score,risk_level:risk,domain_scores:[{domainId:domain.id,title:domain.title,score}],strengths,improvement_areas:improvementAreas,recommendations,answers:rows};
  const {data:attempt,error}=await db.from("cybakong_public_clinic_assessments").insert(payload).select("id,assessment_type,domain_id,domain_title,organisation_name,overall_score,risk_level,completed_at,recommendations,strengths,improvement_areas").single();if(error){if(error.code==="23505")return response("This personal domain has already been assessed on your free plan.",409);throw error;}
  const {data:reward,error:rewardError}=await db.rpc("complete_cybakong_public_clinic_assessment",{p_user_id:user.id,p_assessment_id:attempt.id,p_xp:25});if(rewardError)throw rewardError;
  return NextResponse.json({attempt,reward},{status:201,headers:{"Cache-Control":"no-store"}});
 }catch(e){const message=e&&typeof e==="object"&&"message" in e?String((e as {message:unknown}).message):e instanceof Error?e.message:"";if(message.includes("free allowance exhausted"))return response("Your free Security Clinic allowance has been used. Upgrade to CybaKong Premium for continued access.",402,"PREMIUM_REQUIRED");console.error("[CybaKong Clinic] submit",e);return response("Your assessment could not be saved. Please try again.",503);}
}
