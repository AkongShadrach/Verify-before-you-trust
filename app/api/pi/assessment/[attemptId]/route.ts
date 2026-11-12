import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const COOKIE_NAME = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };
type Context = { params: Promise<{ attemptId: string }> };

function readSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature), wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    if (typeof payload.uid !== "string" || typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch { return null; }
}
function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Assessment storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function sessionFrom(request: NextRequest) {
  return readSession(request.cookies.get(COOKIE_NAME)?.value);
}
function validId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function GET(request: NextRequest, context: Context) {
  const session = sessionFrom(request);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);
  const { attemptId } = await context.params;
  if (!validId(attemptId)) return fail("Assessment attempt was not found.", 404);
  try {
    const client = admin();
    const { data: attempt, error: attemptError } = await client.from("cybertrust_assessment_attempts")
      .select("id,assessment_mode,module_number,primary_domain,status,question_count,answered_count,correct_count,score_percent,started_at,submitted_at")
      .eq("id", attemptId).eq("pi_uid", session.uid).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt) return fail("Assessment attempt was not found.", 404);

    const { data: rows, error: rowsError } = await client.from("cybertrust_assessment_attempt_questions")
      .select("question_id,question_order,selected_option_index,is_correct,answered_at,question:cybertrust_assessment_questions(question_id,module_number,primary_domain,prompt,options,explanation)")
      .eq("attempt_id", attemptId).order("question_order", { ascending: true });
    if (rowsError) throw rowsError;
    return NextResponse.json({
      attempt,
      questions: (rows ?? []).map((row: any) => ({
        questionId: row.question_id,
        order: row.question_order,
        selectedOptionIndex: attempt.status === "submitted" ? row.selected_option_index : null,
        isCorrect: attempt.status === "submitted" ? row.is_correct : null,
        moduleNumber: row.question?.module_number,
        domain: row.question?.primary_domain,
        prompt: row.question?.prompt,
        options: row.question?.options,
        ...(attempt.status === "submitted" ? { explanation: row.question?.explanation } : {}),
      })),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Assessment] Attempt read failed:", cause);
    return fail("We could not load this assessment. Please try again.", 503);
  }
}

export async function POST(request: NextRequest, context: Context) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = sessionFrom(request);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);
  const { attemptId } = await context.params;
  if (!validId(attemptId)) return fail("Assessment attempt was not found.", 404);

  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide your assessment answers.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide your assessment answers.", 400);
  const answers = (body as Record<string, unknown>).answers;
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) return fail("Provide answers for every question.", 400);
  const submitted = answers as Record<string, unknown>;

  try {
    const client = admin();
    const { data: attempt, error: attemptError } = await client.from("cybertrust_assessment_attempts")
      .select("id,status,question_count,started_at")
      .eq("id", attemptId).eq("pi_uid", session.uid).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt) return fail("Assessment attempt was not found.", 404);
    if (attempt.status !== "in_progress") return fail("This assessment has already been submitted.", 409);
    const { data: rows, error: rowsError } = await client.from("cybertrust_assessment_attempt_questions")
      .select("question_id,question_order,question:cybertrust_assessment_questions(correct_option_index,options,explanation)")
      .eq("attempt_id", attemptId).order("question_order", { ascending: true });
    if (rowsError) throw rowsError;
    if (!rows?.length || rows.length !== attempt.question_count) throw new Error("Assessment question set is incomplete.");
    const expectedIds = new Set(rows.map((row: any) => row.question_id));
    const suppliedIds = Object.keys(submitted);
    if (suppliedIds.length !== expectedIds.size || suppliedIds.some((id) => !expectedIds.has(id))) {
      return fail("Your answers do not match this assessment. Please reload and try again.", 400);
    }

    const now = new Date().toISOString();
    let correctCount = 0;
    for (const row of rows as any[]) {
      const selected = submitted[row.question_id];
      const options = row.question?.options;
      const correctIndex = row.question?.correct_option_index;
      if (typeof selected !== "number" || !Number.isInteger(selected) || selected < 0 || !Array.isArray(options) || selected >= options.length ||
          !Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= options.length) {
        return fail("One or more answers are invalid. Please review your selections.", 400);
      }
      const isCorrect = selected === correctIndex;
      if (isCorrect) correctCount += 1;
      const { error: answerError } = await client.from("cybertrust_assessment_attempt_questions")
        .update({ selected_option_index: selected, is_correct: isCorrect, answered_at: now })
        .eq("attempt_id", attemptId).eq("question_id", row.question_id);
      if (answerError) throw answerError;
    }
    const scorePercent = Math.round((correctCount / rows.length) * 100);
    const { data: completed, error: updateError } = await client.from("cybertrust_assessment_attempts")
      .update({
        status: "submitted",
        answered_count: rows.length,
        correct_count: correctCount,
        score_percent: scorePercent,
        submitted_at: now,
        updated_at: now,
      })
      .eq("id", attemptId).eq("pi_uid", session.uid).eq("status", "in_progress")
      .select("id,status,question_count,answered_count,correct_count,score_percent,submitted_at")
      .maybeSingle();
    if (updateError) throw updateError;
    if (!completed) return fail("This assessment was submitted elsewhere. Refresh to view your result.", 409);

    const { data: reviewRows, error: reviewError } = await client.from("cybertrust_assessment_attempt_questions")
      .select("question_id,question_order,selected_option_index,is_correct,question:cybertrust_assessment_questions(prompt,options,correct_option_index,explanation,primary_domain,module_number)")
      .eq("attempt_id", attemptId).order("question_order", { ascending: true });
    if (reviewError) throw reviewError;
    return NextResponse.json({
      attempt: completed,
      questions: (reviewRows ?? []).map((row: any) => ({
        questionId: row.question_id,
        order: row.question_order,
        prompt: row.question?.prompt,
        options: row.question?.options,
        selectedOptionIndex: row.selected_option_index,
        correctOptionIndex: row.question?.correct_option_index,
        isCorrect: row.is_correct,
        explanation: row.question?.explanation,
        domain: row.question?.primary_domain,
        moduleNumber: row.question?.module_number,
      })),
      xpAwarded: 0,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Assessment] Submission failed:", cause);
    return fail("We could not submit your assessment. Your attempt remains available; please try again.", 503);
  }
}
