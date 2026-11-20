import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { finalizeCybaKongFeatureUsage } from "@/lib/pi/entitlement-guard";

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
      .select("question_id,question_order,selected_option_id,is_correct,answered_at,question_snapshot")
      .eq("attempt_id", attemptId).order("question_order", { ascending: true });
    if (rowsError) throw rowsError;
    return NextResponse.json({
      attempt,
      questions: (rows ?? []).map((row: any) => ({
        questionId: row.question_id,
        order: row.question_order,
        selectedOptionId: attempt.status === "submitted" ? row.selected_option_id : null,
        isCorrect: attempt.status === "submitted" ? row.is_correct : null,
        moduleNumber: row.question_snapshot?.moduleNumber,
        domain: row.question_snapshot?.domain,
        prompt: row.question_snapshot?.prompt,
        options: row.question_snapshot?.options,
        ...(attempt.status === "submitted" ? { explanation: row.question_snapshot?.explanation } : {}),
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

  try {
    const client = admin();
    const { data: existingAttempt, error: existingAttemptError } = await client
      .from("cybertrust_assessment_attempts")
      .select("id,status")
      .eq("id", attemptId)
      .eq("pi_uid", session.uid)
      .maybeSingle();
    if (existingAttemptError) throw existingAttemptError;
    if (!existingAttempt) return fail("Assessment attempt was not found.", 404);
    if (existingAttempt.status === "submitted") {
      // Repair a usage-ledger write if the original submission succeeded but
      // the request ended before its free allowance was finalized.
      await finalizeCybaKongFeatureUsage(client, {
        piUid: session.uid,
        feature: "assessment_attempts",
        resourceKey: attemptId,
        periodKey: "lifetime",
        outcome: "consume",
      });
      return fail("This assessment has already been submitted. Refresh to view your result.", 409);
    }

    const { error: submitError } = await client.rpc("submit_cybertrust_assessment_attempt", {
      p_attempt_id: attemptId,
      p_pi_uid: session.uid,
      p_answers: answers,
    });

    if (submitError) {
      const message = submitError.message || "";
      if (message.includes("already been submitted") || message.includes("submitted elsewhere")) {
        return fail("This assessment has already been submitted. Refresh to view your result.", 409);
      }
      if (
        message.includes("Submitted answer count") ||
        message.includes("required answer") ||
        message.includes("invalid format") ||
        message.includes("available options") ||
        message.includes("stored answer key") ||
        message.includes("JSON object")
      ) {
        return fail("One or more answers are invalid. Please review your selections.", 400);
      }
      if (message.includes("not found")) return fail("Assessment attempt was not found.", 404);
      throw submitError;
    }

    const { data: completed, error: completedError } = await client.from("cybertrust_assessment_attempts")
      .select("id,status,question_count,answered_count,correct_count,score_percent,submitted_at")
      .eq("id", attemptId).eq("pi_uid", session.uid).eq("status", "submitted").maybeSingle();
    if (completedError) throw completedError;
    if (!completed) throw new Error("Submitted assessment result could not be loaded.");

    // Count an assessment only after its answers have been authoritatively
    // submitted. This is idempotent and preserves in-progress attempts.
    await finalizeCybaKongFeatureUsage(client, {
      piUid: session.uid,
      feature: "assessment_attempts",
      resourceKey: attemptId,
      periodKey: "lifetime",
      outcome: "consume",
    });

    const { data: reviewRows, error: reviewError } = await client.from("cybertrust_assessment_attempt_questions")
      .select("question_id,question_order,selected_option_id,is_correct,question_snapshot,correct_option_id_snapshot")
      .eq("attempt_id", attemptId).order("question_order", { ascending: true });
    if (reviewError) throw reviewError;

    return NextResponse.json({
      attempt: completed,
      questions: (reviewRows ?? []).map((row: any) => ({
        questionId: row.question_id,
        order: row.question_order,
        prompt: row.question_snapshot?.prompt,
        options: row.question_snapshot?.options,
        selectedOptionId: row.selected_option_id,
        correctOptionId: row.correct_option_id_snapshot,
        isCorrect: row.is_correct,
        explanation: row.question_snapshot?.explanation,
        domain: row.question_snapshot?.domain,
        moduleNumber: row.question_snapshot?.moduleNumber,
      })),
      xpAwarded: 0,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Assessment] Atomic submission failed:", cause);
    return fail("We could not submit your assessment. Your attempt remains available; please try again.", 503);
  }
}
