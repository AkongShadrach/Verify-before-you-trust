import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (message: string, status: number) =>
  NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });

type SimulationRow = {
  user_id?: string;
  pi_uid?: string;
  scenario_id: string;
  scenario_category?: string | null;
  status: string;
};

async function fetchAllRows(db: SupabaseClient<any>, table: string, select: string, publicOnly = false) {
  const pageSize = 1000;
  const rows: SimulationRow[] = [];
  for (let offset = 0; ; offset += pageSize) {
    let query = db.from(table).select(select).range(offset, offset + pageSize - 1);
    if (publicOnly) query = query.like("pi_uid", "public:%");
    const { data, error } = await query;
    if (error) throw error;
    const page = (data ?? []) as SimulationRow[];
    rows.push(...page);
    if (page.length < pageSize) break;
  }
  return rows;
}

async function getPublicSimulationTotals(db: SupabaseClient<any>) {
  // Match /api/cybakong/progress: public attempts and legacy Pi-UID attempts
  // belonging only to public email-authenticated users, deduplicated per
  // learner and scenario. Never include native Pi Network accounts.
  const [publicRows, legacyRows] = await Promise.all([
    fetchAllRows(db, "cybakong_public_simulation_attempts",
      "user_id,scenario_id,scenario_category,status"),
    fetchAllRows(db, "cybertrust_pi_simulation_attempts",
      "pi_uid,scenario_id,scenario_category,status", true),
  ]);

  const unique = new Map<string, { status: string }>();
  const add = (identity: string | undefined, row: SimulationRow) => {
    if (!identity || !row.scenario_id || row.scenario_category === "cybertrust_adventure") return;
    const key = identity + ":" + row.scenario_id;
    const previous = unique.get(key);
    // A completed record wins over an in-progress duplicate for the same scenario.
    unique.set(key, {
      status: previous?.status === "completed" || row.status === "completed"
        ? "completed"
        : row.status === "in_progress" || previous?.status === "in_progress"
          ? "in_progress"
          : row.status,
    });
  };

  publicRows.forEach((row) => add(row.user_id ? "public:" + row.user_id : undefined, row));
  legacyRows.forEach((row) => add(row.pi_uid, row));

  const values = [...unique.values()];
  return {
    attempts: values.length,
    completed_attempts: values.filter((row) => row.status === "completed").length,
    in_progress_attempts: values.filter((row) => row.status === "in_progress").length,
  };
}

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
      completedAssessments, inProgressAssessments, simulations] =
      await Promise.all([
        db.from("cybakong_public_lesson_progress").select("lesson_id", { count: "exact", head: true }),
        db.from("cybakong_public_lesson_progress").select("lesson_id", { count: "exact", head: true }).eq("status", "completed"),
        db.from("cybakong_public_lesson_progress").select("lesson_id", { count: "exact", head: true }).eq("status", "in_progress"),
        db.from("cybertrust_assessment_questions").select("question_id", { count: "exact", head: true }),
        db.from("cybertrust_assessment_questions").select("question_id", { count: "exact", head: true }).eq("active", true).eq("publication_status", "published"),
        db.from("cybakong_public_assessment_attempts").select("id", { count: "exact", head: true }),
        db.from("cybakong_public_assessment_attempts").select("id", { count: "exact", head: true }).eq("status", "submitted"),
        db.from("cybakong_public_assessment_attempts").select("id", { count: "exact", head: true }).eq("status", "in_progress"),
        Promise.resolve(null),
      ]);

    const simulationTotals = await getPublicSimulationTotals(db);
    const results = [lessons, completedLessons, startedLessons, questionBank, publishedQuestions, assessmentAttempts,
      completedAssessments, inProgressAssessments, simulations];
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
      simulations: simulationTotals,
      generated_at: new Date().toISOString(),
      scope: "Public CybaKong learner progress and assessment attempts. Simulation totals match the Command Center and profile by merging public-account simulation records across both compatible ledgers and deduplicating each learner's scenarios. Native Pi Network accounts are excluded. Question bank and published-question counts use the shared assessment content bank.",
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Public CybaKong Admin Learning]", error);
    return fail("Public learning and simulation data could not be loaded.", 503);
  }
}
