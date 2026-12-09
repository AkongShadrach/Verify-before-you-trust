import { NextRequest, NextResponse } from "next/server";
import { CYBERTRUST_STARTER_SCENARIOS } from "@/lib/cybertrust-simulations/starter-scenarios";
import { publicSimulationAdmin, publicSimulationUser, simulationFail, validSimulationText, rejectCrossOrigin } from "@/lib/cybakong-public/simulation-api";
export const runtime = "nodejs";
export async function GET(request: NextRequest) {
 const userId=publicSimulationUser(request); if(!userId)return simulationFail("Your CybaKong session has expired. Please sign in again.",401);
 const raw=Number(request.nextUrl.searchParams.get("limit")??"30"); const limit=Number.isInteger(raw)?Math.max(1,Math.min(500,raw)):30;
 const scenarioId=request.nextUrl.searchParams.get("scenarioId"); if(scenarioId!==null&&(!scenarioId.trim()||scenarioId.length>180))return simulationFail("The simulation identifier is invalid.",400);
 try { const client=publicSimulationAdmin(); let q=client.from("cybakong_public_simulation_lab_attempts").select("id,scenario_id,scenario_slug,scenario_title,scenario_category,attempt_number,status,risk_score,current_stage_id,xp_awarded,started_at,last_activity_at,completed_at").eq("user_id",userId); if(scenarioId!==null)q=q.eq("scenario_id",scenarioId); const {data,error}=await q.order("started_at",{ascending:false}).limit(limit); if(error)throw error; return NextResponse.json({attempts:data??[]},{headers:{"Cache-Control":"no-store"}}); } catch(e){console.error("[CybaKong] History read failed:",e);return simulationFail("We could not load your simulation history. Please try again.",503);}
}
export async function POST(request:NextRequest){
 if(rejectCrossOrigin(request))return simulationFail("Request origin was not accepted.",403); const userId=publicSimulationUser(request);if(!userId)return simulationFail("Your CybaKong session has expired. Please sign in again.",401);
 let body:unknown;try{body=await request.json()}catch{return simulationFail("Provide a valid simulation request.",400)} if(!body||typeof body!=="object"||Array.isArray(body))return simulationFail("Provide a valid simulation request.",400);
 const input=body as Record<string,unknown>;const {scenarioId,scenarioSlug,scenarioTitle}=input;const scenarioCategory=input.scenarioCategory??null;
 if(!validSimulationText(scenarioId,180)||!validSimulationText(scenarioSlug,180)||!validSimulationText(scenarioTitle,240))return simulationFail("The selected simulation details are invalid.",400);
 if(scenarioCategory!==null&&!validSimulationText(scenarioCategory,120))return simulationFail("The simulation category is invalid.",400);
 if(scenarioCategory==="cybertrust_adventure")return simulationFail("Adventure missions must be started through the Adventure experience.",400);
 const scenario=CYBERTRUST_STARTER_SCENARIOS.find(x=>(x.id===scenarioId.trim()||x.slug===scenarioId.trim())&&x.slug===scenarioSlug.trim());
 if(!scenario||scenario.title!==scenarioTitle.trim()||scenario.categoryId!==(typeof scenarioCategory==="string"?scenarioCategory.trim():null))return simulationFail("The selected simulation could not be verified.",400);
 try{const client=publicSimulationAdmin();const {data,error}=await client.rpc("start_cybakong_public_simulation_lab_attempt",{p_user_id:userId,p_scenario_id:scenarioId.trim(),p_scenario_slug:scenario.slug,p_scenario_title:scenario.title,p_scenario_category:scenario.categoryId??null,p_metadata:{source:"simulation_centre"},p_force_new:input.forceNew===true});if(error)throw error;
 if(data&&typeof data==="object"&&data.allowed===false)return NextResponse.json({error:"You have used your two free Simulation Lab scenarios. Upgrade to Premium to unlock more scenarios.",code:"PREMIUM_REQUIRED",used:data.used,limit:data.limit,feature:"simulation_scenarios"},{status:402,headers:{"Cache-Control":"no-store"}});
 const attempt=data&&typeof data==="object"&&"attempt"in data?data.attempt:null;if(!attempt||typeof attempt!=="object"||!("id"in attempt)||!("status"in attempt))throw new Error("Simulation attempt response was incomplete.");return NextResponse.json({attempt},{status:201,headers:{"Cache-Control":"no-store"}});
 }catch(e){const m=e instanceof Error?e.message:"";if(m.includes("unfinished public simulation attempt"))return simulationFail("An unfinished attempt already exists. Resume it before starting another.",409);console.error("[CybaKong] Attempt start failed:",e);return simulationFail("We could not start this simulation. Please try again.",503);}
}