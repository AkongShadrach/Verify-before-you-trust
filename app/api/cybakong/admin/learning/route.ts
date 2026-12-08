import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (message: string, status: number) =>
  NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });

export async function GET() {
  try {
    const auth = await createSupabaseServerClient();
    const { data: { user }, error } = await auth.auth.getUser();
    if (error || !user) return fail("Sign in with your public CybaKong account.", 401);

    const { data: root, error: permissionError } = await auth.rpc("is_cybakong_public_root_admin" as never);
    if (permissionError) return fail("Root Admin permission could not be verified.", 503);
    if (root !== true) return fail("Not authorised to oversee public learning content.", 403);

    const db = createSupabaseAdminClient() as unknown as SupabaseClient<any>;
    const [lessons, completedLessons, startedLessons, questionBank, publishedQuestions, assessmentAttempts,
      completedAssessments, inProgressAssessments, simulations, completedSimulations, inProgressSimulations] =
      await Promise.all([
        db.from("cybakong_public_lesson_progress").select("lesson_id", { count: "exact", head: true }),
        db.from("cybakong_public_lesson_progress").select("lesson_id", { count: "exact", head: true }).eq("status", "completed"),
        db.from("cybakong_public_lesson_progress").select("lesson_id", { count: "exact", head: true }).eq("status", "in_progress"),
        db.from("cybertrust_assessment_questions").select("question_id", { count: "exact", head: true }),
        db.from("cybertrust_assessment_questions").select("question_id", { count: "exact", head: true }).eq("active", true).eq("publication_status", "published"),
        db.from("cybakong_public_assessment_attempts").select("id", { count: "exact", head: true }),
        db.from("cybakong_public_assessment_attempts").select("id", { count: "exact", head: true }).eq("status", "submitted"),
        db.from("cybakong_public_assessment_attempts").select("id", { count: "exact", head: true }).eq("status", "in_progress"),
        db.from("cybakong_public_simulation_attempts").select("id", { count: "exact", head: true }),
        db.from("cybakong_public_simulation_attempts").select("id", { count: "exact", head: true }).eq("status", "completed"),
        db.from("cybakong_public_simulation_attempts").select("id", { count: "exact", head: true }).eq("status", "in_progress"),
      ]);

    const results = [lessons, completedLessons, startedLessons, questionBank, publishedQuestions, assessmentAttempts,
      completedAssessments, inProgressAssessments, simulations, completedSimulations, inProgressSimulations];
    const failed = results.find((result) => result.error);
    if (failed?.error) throw failed.error;

    return NextResponse.json({
      lessons: {
        learner_lesson_records: lessons.count || 0,
        completed: completedLessons.count || 0,
        started: startedLessons.count || 0,
      },
      assessments: {
        question_bank: questionBank.count || 0,
        published_questions: publishedQuestions.count || 0,
        attempts: assessmentAttempts.count || 0,
        completed_attempts: completedAssessments.count || 0,
        in_progress_attempts: inProgressAssessments.count || 0,
      },
      simulations: {
        attempts: simulations.count || 0,
        completed_attempts: completedSimulations.count || 0,
        in_progress_attempts: inProgressSimulations.count || 0,
      },
      generated_at: new Date().toISOString(),
      scope: "Public CybaKong learner progress, public assessment attempts and public Simulation Lab attempts. Question bank and published-question counts use the shared assessment content bank.",
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Public CybaKong Admin Learning]", error);
    return fail("Public learning and simulation data could not be loaded.", 503);
  }
}
