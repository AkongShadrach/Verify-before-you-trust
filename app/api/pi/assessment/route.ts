import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { finalizeCybaKongFeatureUsage, reserveCybaKongFeature } from "@/lib/pi/entitlement-guard";

export const runtime = "nodejs";
const COOKIE_NAME = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };

function readSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature);
    const wanted = Buffer.from(expected);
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

export async function GET(request: NextRequest) {
  const session = sessionFrom(request);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);
  try {
    const client = admin();
    const [{ data: profile, error: profileError }, { data: questions, error: questionError }] = await Promise.all([
      client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid", session.uid).maybeSingle(),
      client.from("cybertrust_assessment_questions")
        .select("module_number,primary_domain")
        .eq("active", true)
        .eq("publication_status", "published")
        .or("editorial_review_status.eq.approved,source_acceptance_status.eq.accepted_from_academy"),
    ]);
    if (profileError || questionError) throw profileError ?? questionError;
    if (!profile) return fail("Your Pi profile could not be verified. Please sign in again.", 403);

    const moduleCounts = new Map<number, number>();
    const domainCounts = new Map<string, number>();
    for (const row of questions ?? []) {
      moduleCounts.set(row.module_number, (moduleCounts.get(row.module_number) ?? 0) + 1);
      domainCounts.set(row.primary_domain, (domainCounts.get(row.primary_domain) ?? 0) + 1);
    }
    return NextResponse.json({
      available: (questions?.length ?? 0) > 0,
      publishedQuestionCount: questions?.length ?? 0,
      modules: [...moduleCounts.entries()].sort((a, b) => a[0] - b[0]).map(([moduleNumber, count]) => ({ moduleNumber, count })),
      domains: [...domainCounts.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([domain, count]) => ({ domain, count })),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Assessment] Availability read failed:", cause);
    return fail("Assessment availability is temporarily unavailable.", 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = sessionFrom(request);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide a valid assessment request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide a valid assessment request.", 400);
  const input = body as Record<string, unknown>;
  const mode = input.mode;
  const questionCount = input.questionCount;
  const moduleNumber = input.moduleNumber;
  const primaryDomain = input.primaryDomain;
  if (mode !== "full" && mode !== "module" && mode !== "domain") return fail("Choose a valid assessment mode.", 400);
  if (typeof questionCount !== "number" || !Number.isInteger(questionCount) || questionCount < 1 || questionCount > 100) return fail("Choose between 1 and 100 questions.", 400);
  if (mode === "module" && (typeof moduleNumber !== "number" || !Number.isInteger(moduleNumber) || moduleNumber < 1 || moduleNumber > 40)) return fail("Choose a valid module.", 400);
  if (mode === "domain" && (typeof primaryDomain !== "string" || !primaryDomain.trim() || primaryDomain.length > 120)) return fail("Choose a valid security domain.", 400);
  if (mode !== "module" && moduleNumber !== undefined && moduleNumber !== null) return fail("Module selection does not match the assessment mode.", 400);
  if (mode !== "domain" && primaryDomain !== undefined && primaryDomain !== null) return fail("Domain selection does not match the assessment mode.", 400);

  const client = admin();
  try {
    const { data: profile, error: profileError } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Please sign in again.", 403);

    let query = client.from("cybertrust_assessment_questions")
      .select("question_id,source_question_id,module_id,module_number,lesson_id,primary_domain,prompt,options,explanation,correct_option_id,sort_order")
      .eq("active", true).eq("publication_status", "published").or("editorial_review_status.eq.approved,source_acceptance_status.eq.accepted_from_academy");
    if (mode === "module") query = query.eq("module_number", moduleNumber as number);
    if (mode === "domain") query = query.eq("primary_domain", (primaryDomain as string).trim());

    const { data: candidates, error: candidatesError } = await query;
    if (candidatesError) throw candidatesError;
    if (!candidates?.length) return fail("There are no published questions available for this assessment yet.", 409);
    if ((questionCount as number) > candidates.length) {
      return fail(`Only ${candidates.length} published questions are available for this selection.`, 409);
    }

    const shuffled = [...candidates];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    const selected = shuffled.slice(0, questionCount as number);
    const attemptId = randomUUID();
    const reservation = await reserveCybaKongFeature(client, {
      piUid: session.uid,
      feature: "assessment_attempts",
      resourceKey: attemptId,
      metadata: { source: "assessment_centre", mode, questionCount: selected.length },
    });
    if (!reservation.allowed) {
      const exhausted = reservation.reason === "allowance_exhausted";
      return NextResponse.json({
        error: exhausted
          ? "You have used your two free assessment attempts. Upgrade to Premium to continue assessing your cybersecurity knowledge."
          : "An assessment attempt is already being prepared. Please wait a moment and try again.",
        code: exhausted ? "PREMIUM_REQUIRED" : "USAGE_IN_PROGRESS",
        used: reservation.used,
        limit: reservation.limit,
        feature: "assessment_attempts",
      }, { status: exhausted ? 402 : 409, headers: { "Cache-Control": "no-store" } });
    }

    const { data: attempt, error: attemptError } = await client.from("cybertrust_assessment_attempts").insert({
      id: attemptId,
      pi_uid: session.uid,
      assessment_mode: mode,
      module_number: mode === "module" ? moduleNumber : null,
      primary_domain: mode === "domain" ? (primaryDomain as string).trim() : null,
      question_count: selected.length,
      status: "in_progress",
    }).select("id,assessment_mode,module_number,primary_domain,question_count,started_at").single();
    if (attemptError || !attempt) {
      if (reservation.allowed && reservation.plan === "free" && reservation.reservationRequired && reservation.reservationState === "reserved") {
        await finalizeCybaKongFeatureUsage(client, {
          piUid: session.uid,
          feature: "assessment_attempts",
          resourceKey: attemptId,
          periodKey: reservation.periodKey,
          outcome: "release",
        }).catch(() => undefined);
      }
      throw attemptError ?? new Error("Assessment attempt could not be created.");
    }

    const attemptQuestionRows = selected.map((question, index) => {
      const optionShuffle = [...(question.options as Array<{ id: string; text: string }>)];
      for (let optionIndex = optionShuffle.length - 1; optionIndex > 0; optionIndex -= 1) {
        const swapIndex = Math.floor(Math.random() * (optionIndex + 1));
        [optionShuffle[optionIndex], optionShuffle[swapIndex]] = [optionShuffle[swapIndex], optionShuffle[optionIndex]];
      }
      return {
        attempt_id: attempt.id,
        question_id: question.question_id,
        question_order: index + 1,
        question_snapshot: {
          prompt: question.prompt,
          options: optionShuffle,
          explanation: question.explanation,
          moduleNumber: question.module_number,
          domain: question.primary_domain,
        },
        correct_option_id_snapshot: question.correct_option_id,
      };
    });
    const { error: linkError } = await client.from("cybertrust_assessment_attempt_questions").insert(attemptQuestionRows);
    if (linkError) {
      if (reservation.allowed && reservation.plan === "free" && reservation.reservationRequired && reservation.reservationState === "reserved") {
        await finalizeCybaKongFeatureUsage(client, {
          piUid: session.uid,
          feature: "assessment_attempts",
          resourceKey: attempt.id,
          periodKey: reservation.periodKey,
          outcome: "release",
        }).catch(() => undefined);
      }
      await client.from("cybertrust_assessment_attempts").delete().eq("id", attempt.id).eq("pi_uid", session.uid);
      throw linkError;
    }

    return NextResponse.json({
      attempt,
      questions: selected.map((question, index) => ({
        questionId: question.question_id,
        moduleNumber: question.module_number,
        domain: question.primary_domain,
        prompt: question.prompt,
        options: attemptQuestionRows[index].question_snapshot.options,
        order: index + 1,
      })),
    }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Assessment] Attempt creation failed:", cause);
    return fail("We could not start your assessment. Please try again.", 503);
  }
}
