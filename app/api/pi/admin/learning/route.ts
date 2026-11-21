import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type PiSession = { uid: string; username: string; exp: number };
const COOKIE = "cybertrust_pi_session";

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function readSession(request: NextRequest): PiSession | null {
  const token = request.cookies.get(COOKIE)?.value;
  const secret = process.env.PI_SESSION_SECRET;
  if (!token || !secret || secret.length < 32) return null;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    const expected = createHmac("sha256", secret).update(payload).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PiSession;
    return session.uid && Number.isFinite(session.exp) && session.exp > Math.floor(Date.now() / 1000) ? session : null;
  } catch { return null; }
}

export async function GET(request: NextRequest) {
  const session = readSession(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
  if (!rootUid) return fail("Root Admin access has not been configured.", 503);
  if (session.uid !== rootUid) return fail("You are not authorised to oversee learning content.", 403);
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return fail("The Pi database connection is not configured.", 503);

  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
  try {
    const [
      lessons, completedLessons, startedLessons,
      assessmentQuestions, publishedQuestions, assessmentAttempts, completedAssessments,
      simulationAttempts, completedSimulations, inProgressSimulations,
    ] = await Promise.all([
      db.from("cybertrust_pi_individual_lesson_progress").select("lesson_id", { count: "exact", head: true }),
      db.from("cybertrust_pi_individual_lesson_progress").select("lesson_id", { count: "exact", head: true }).eq("status", "completed"),
      db.from("cybertrust_pi_individual_lesson_progress").select("lesson_id", { count: "exact", head: true }).eq("status", "started"),
      db.from("cybertrust_assessment_questions").select("question_id", { count: "exact", head: true }),
      db.from("cybertrust_assessment_questions").select("question_id", { count: "exact", head: true }).eq("active", true).eq("publication_status", "published"),
      db.from("cybertrust_assessment_attempts").select("id", { count: "exact", head: true }),
      db.from("cybertrust_assessment_attempts").select("id", { count: "exact", head: true }).eq("status", "completed"),
      db.from("cybertrust_pi_simulation_attempts").select("id", { count: "exact", head: true }),
      db.from("cybertrust_pi_simulation_attempts").select("id", { count: "exact", head: true }).eq("status", "completed"),
      db.from("cybertrust_pi_simulation_attempts").select("id", { count: "exact", head: true }).eq("status", "in_progress"),
    ]);
    const results = [lessons,completedLessons,startedLessons,assessmentQuestions,publishedQuestions,assessmentAttempts,completedAssessments,simulationAttempts,completedSimulations,inProgressSimulations];
    const failed = results.find(result => result.error);
    if (failed?.error) throw failed.error;
    return NextResponse.json({
      lessons: { learner_lesson_records: lessons.count || 0, completed: completedLessons.count || 0, started: startedLessons.count || 0 },
      assessments: { question_bank: assessmentQuestions.count || 0, published_questions: publishedQuestions.count || 0, attempts: assessmentAttempts.count || 0, completed_attempts: completedAssessments.count || 0 },
      simulations: { attempts: simulationAttempts.count || 0, completed_attempts: completedSimulations.count || 0, in_progress_attempts: inProgressSimulations.count || 0 },
      generated_at: new Date().toISOString(),
      scope: "Pi learning and assessment records; lesson counts are learner progress records, not unique lesson catalogue entries.",
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Root Admin Learning] Overview failed:", error);
    return fail("Learning and simulation data could not be loaded. Please try again.", 503);
  }
}
