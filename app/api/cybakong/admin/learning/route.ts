import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";
export const runtime="nodejs";export const dynamic="force-dynamic";
const fail=(message:string,status:number)=>NextResponse.json({error:message},{status,headers:{"Cache-Control":"no-store"}});
export async function GET(){try{
 const auth=await createSupabaseServerClient();const {data:{user},error}=await auth.auth.getUser();if(error||!user)return fail("Sign in with your public CybaKong account.",401);
 const {data:root,error:pe}=await auth.rpc("is_cybakong_public_root_admin" as never);if(pe)return fail("Root Admin permission could not be verified.",503);if(root!==true)return fail("Not authorised to oversee public learning content.",403);
 const db=createSupabaseAdminClient() as unknown as SupabaseClient<any>;
 const [lessons,completed,started,simulations,completedSim,inProgress,progress]=await Promise.all([
  db.from("cybakong_public_lesson_progress").select("lesson_id",{count:"exact",head:true}),
  db.from("cybakong_public_lesson_progress").select("lesson_id",{count:"exact",head:true}).eq("status","completed"),
  db.from("cybakong_public_lesson_progress").select("lesson_id",{count:"exact",head:true}).eq("status","in_progress"),
  db.from("cybakong_public_simulation_attempts").select("id",{count:"exact",head:true}),
  db.from("cybakong_public_simulation_attempts").select("id",{count:"exact",head:true}).eq("status","completed"),
  db.from("cybakong_public_simulation_attempts").select("id",{count:"exact",head:true}).eq("status","in_progress"),
  db.from("cybakong_public_progress").select("assessments_completed")
 ]);
 for(const r of [lessons,completed,started,simulations,completedSim,inProgress,progress])if(r.error)throw r.error;
 return NextResponse.json({lessons:{learner_lesson_records:lessons.count||0,completed:completed.count||0,started:started.count||0},assessments:{question_bank:0,published_questions:0,attempts:(progress.data||[]).reduce((n:any,p:any)=>n+Number(p.assessments_completed||0),0),completed_attempts:(progress.data||[]).reduce((n:any,p:any)=>n+Number(p.assessments_completed||0),0)},simulations:{attempts:simulations.count||0,completed_attempts:completedSim.count||0,in_progress_attempts:inProgress.count||0},generated_at:new Date().toISOString(),scope:"Public CybaKong Academy and Simulation Lab records only. Pi learner records are excluded."},{headers:{"Cache-Control":"private,no-store"}});
}catch(e){console.error("[Public CybaKong Admin Learning]",e);return fail("Public learning and simulation data could not be loaded.",503);}}
