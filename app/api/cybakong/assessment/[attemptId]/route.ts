import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

export const runtime = "nodejs";
type Context = { params: Promise<{ attemptId: string }> };
const ATTEMPTS = "cybakong_public_assessment_attempts";
const ANSWERS = "cybakong_public_assessment_attempt_questions";
function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Public assessment storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
async function currentUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  return error || !data.user ? null : data.user;
}
function validId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
function optionId(option: any, index: number) {
  return typeof option === "string" ? String.fromCharCode(65 + index) : String(option?.id ?? String.fromCharCode(65 + index));
}
export async function GET(_request: NextRequest, context: Context) {
  const user = await currentUser();
  if (!user) return json({ error: "Sign in to view this assessment." }, 401);
  const { attemptId } = await context.params;
  if (!validId(attemptId)) return json({ error: "Assessment attempt was not found." }, 404);
  try {
    const client = admin();
    const { data: attempt, error } = await client.from(ATTEMPTS)
      .select("id,assessment_mode,module_number,primary_domain,status,question_count,answered_count,correct_count,score_percent,started_at,submitted_at")
      .eq("id", attemptId).eq("user_id", user.id).maybeSingle();
    if (error) throw error;
    if (!attempt) return json({ error: "Assessment attempt was not found." }, 404);
    const { data: rows, error: rowsError } = await client.from(ANSWERS)
      .select("question_id,question_order,selected_option_id,is_correct,question_snapshot")
      .eq("attempt_id", attemptId).order("question_order");
    if (rowsError) throw rowsError;
    return json({ attempt, questions: (rows ?? []).map((row: any) => ({
      questionId: row.question_id, order: row.question_order,
      selectedOptionId: attempt.status === "submitted" ? row.selected_option_id : null,
      isCorrect: attempt.status === "submitted" ? row.is_correct : null,
      moduleNumber: row.question_snapshot?.moduleNumber, domain: row.question_snapshot?.domain,
      prompt: row.question_snapshot?.prompt, options: row.question_snapshot?.options,
      ...(attempt.status === "submitted" ? { explanation: row.question_snapshot?.explanation } : {}),
    })) });
  } catch (cause) {
    console.error("[CybaKong public assessment] Read failed:", cause);
    return json({ error: "We could not load this assessment." }, 503);
  }
}
export async function POST(request: NextRequest, context: Context) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);
  const user = await currentUser();
  if (!user) return json({ error: "Sign in to submit your assessment." }, 401);
  const { attemptId } = await context.params;
  if (!validId(attemptId)) return json({ error: "Assessment attempt was not found." }, 404);
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Provide your assessment answers." }, 400);
  const answers = (body as Record<string, unknown>).answers;
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) return json({ error: "Provide answers for every question." }, 400);
  try {
    const client = admin();
    const { data: attempt, error: attemptError } = await client.from(ATTEMPTS)
      .select("id,status,question_count,assessment_mode,free_slot_claimed").eq("id", attemptId).eq("user_id", user.id).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt) return json({ error: "Assessment attempt was not found." }, 404);
    if (attempt.status === "submitted") return json({ error: "This assessment has already been submitted. Refresh to view your result." }, 409);
    if (attempt.question_count < 10) return json({ error: "Every assessment must contain at least 10 questions." }, 400);
    const isPremium = await hasPublicCybaKongPremium(client, user.id);
    const { data: priorFreeAssessment, error: priorFreeError } = await client.from(ATTEMPTS)
      .select("id").eq("user_id", user.id).eq("free_slot_claimed", true).eq("status", "submitted").neq("id", attemptId).limit(1).maybeSingle();
    if (priorFreeError) throw priorFreeError;
    if (!isPremium && (attempt.question_count !== 10 || priorFreeAssessment)) return json({
      error: "Your one free 10-question assessment has already been used, or this attempt exceeds the free question limit. Further assessments require CybaKong Premium.",
      code: "PREMIUM_REQUIRED",
    }, 402);
    const { data: rows, error: rowsError } = await client.from(ANSWERS)
      .select("question_id,question_order,question_snapshot,correct_option_id_snapshot")
      .eq("attempt_id", attemptId).order("question_order");
    if (rowsError) throw rowsError;
    const answerMap = answers as Record<string, unknown>;
    if (!rows || rows.length !== attempt.question_count || Object.keys(answerMap).length !== rows.length) {
      return json({ error: "Provide exactly one answer for every question." }, 400);
    }
    let correctCount = 0;
    for (const row of rows as any[]) {
      const selected = answerMap[row.question_id];
      const options = Array.isArray(row.question_snapshot?.options) ? row.question_snapshot.options : [];
      const allowed = options.map((option: any, index: number) => optionId(option, index));
      if (typeof selected !== "string" || !allowed.includes(selected)) return json({ error: "One or more answers are invalid. Please review your selections." }, 400);
      const isCorrect = selected === row.correct_option_id_snapshot;
      if (isCorrect) correctCount += 1;
      const { error: saveError } = await client.from(ANSWERS).update({
        selected_option_id: selected, is_correct: isCorrect, answered_at: new Date().toISOString(),
      }).eq("attempt_id", attemptId).eq("question_id", row.question_id);
      if (saveError) throw saveError;
    }
    const score = Math.round((correctCount / rows.length) * 100);
    const { data: completed, error: completeError } = await client.from(ATTEMPTS).update({
      status: "submitted", free_slot_claimed: !isPremium, answered_count: rows.length, correct_count: correctCount,
      score_percent: score, submitted_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    }).eq("id", attemptId).eq("user_id", user.id).eq("status", "in_progress")
      .select("id,status,question_count,answered_count,correct_count,score_percent,submitted_at").maybeSingle();
    if (completeError) {
      if (completeError.code === "23505" && !isPremium) return json({
        error: "Your free assessment allowance has already been used. Further assessments require CybaKong Premium.",
        code: "PREMIUM_REQUIRED",
      }, 402);
      throw completeError;
    }
    if (!completed) return json({ error: "This assessment was submitted in another session. Refresh to view your result." }, 409);
    const { data: reviewRows, error: reviewError } = await client.from(ANSWERS)
      .select("question_id,question_order,selected_option_id,is_correct,question_snapshot,correct_option_id_snapshot")
      .eq("attempt_id", attemptId).order("question_order");
    if (reviewError) throw reviewError;
    return json({ attempt: completed, questions: (reviewRows ?? []).map((row: any) => ({
      questionId: row.question_id, order: row.question_order,
      prompt: row.question_snapshot?.prompt, options: row.question_snapshot?.options,
      selectedOptionId: row.selected_option_id, correctOptionId: row.correct_option_id_snapshot,
      isCorrect: row.is_correct, explanation: row.question_snapshot?.explanation,
      domain: row.question_snapshot?.domain, moduleNumber: row.question_snapshot?.moduleNumber,
    })) });
  } catch (cause) {
    console.error("[CybaKong public assessment] Submit failed:", cause);
    return json({ error: "We could not submit your assessment. Your attempt remains available; please try again." }, 503);
  }
}
