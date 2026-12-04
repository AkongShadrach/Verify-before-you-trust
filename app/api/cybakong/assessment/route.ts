import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
const ATTEMPTS = "cybakong_public_assessment_attempts";
const ANSWERS = "cybakong_public_assessment_attempt_questions";
type Mode = "full" | "module" | "domain";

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
function shuffle<T>(items: T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function safeQuestion(row: any, order: number) {
  return {
    questionId: row.question_id,
    order,
    moduleNumber: row.module_number,
    domain: row.primary_domain,
    prompt: row.prompt,
    options: row.options,
  };
}
export async function GET() {
  const user = await currentUser();
  if (!user) return json({ error: "Sign in to use the Learning Assessment." }, 401);
  try {
    const client = admin();
    const [{ data: rows, error }, { data: attempts, error: attemptsError }, isPremium] = await Promise.all([
      client.from("cybertrust_assessment_questions")
        .select("module_number,primary_domain")
        .eq("active", true).eq("publication_status", "published")
        .or("editorial_review_status.eq.approved,source_acceptance_status.eq.accepted_from_academy"),
      client.from(ATTEMPTS)
        .select("id,assessment_mode,module_number,primary_domain,status,question_count,answered_count,correct_count,score_percent,free_slot_claimed,started_at,submitted_at")
        .eq("user_id", user.id).order("created_at", { ascending: false }).limit(50),
      hasPublicCybaKongPremium(client, user.id),
    ]);
    if (error) throw error;
    if (attemptsError) throw attemptsError;
    const modules = new Map<number, number>();
    const domains = new Map<string, number>();
    for (const row of rows ?? []) {
      if (row.module_number != null) modules.set(row.module_number, (modules.get(row.module_number) ?? 0) + 1);
      if (row.primary_domain) domains.set(row.primary_domain, (domains.get(row.primary_domain) ?? 0) + 1);
    }
    const freeAssessmentUsed = (attempts ?? []).some((attempt) => attempt.status === "submitted" && attempt.free_slot_claimed === true);
    const pendingFreeAttempt = !isPremium ? (attempts ?? []).find((attempt) => attempt.status === "in_progress") ?? null : null;
    return json({
      available: (rows?.length ?? 0) > 0,
      publishedQuestionCount: rows?.length ?? 0,
      modules: [...modules].sort((a,b)=>a[0]-b[0]).map(([moduleNumber,count])=>({moduleNumber,count})),
      domains: [...domains].sort((a,b)=>a[0].localeCompare(b[0])).map(([domain,count])=>({domain,count})),
      attempts: attempts ?? [],
      entitlement: { isPremium },
      usage: { freeAssessmentUsed, freeAssessmentLimit: 1, freeAssessmentAvailable: isPremium || !freeAssessmentUsed, pendingFreeAttemptId: pendingFreeAttempt?.id ?? null, minimumQuestions: 10 },
    });
  } catch (cause) {
    console.error("[CybaKong public assessment] Availability read failed:", cause);
    return json({ error: "Assessment availability is temporarily unavailable." }, 503);
  }
}
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);
  const user = await currentUser();
  if (!user) return json({ error: "Sign in to use the Learning Assessment." }, 401);
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Provide a valid assessment request." }, 400);
  const input = body as Record<string, unknown>;
  const mode = input.mode;
  const questionCount = input.questionCount;
  const moduleNumber = input.moduleNumber;
  const primaryDomain = input.primaryDomain;
  if (mode !== "full" && mode !== "module" && mode !== "domain") return json({ error: "Choose a valid assessment mode." }, 400);
  if (typeof questionCount !== "number" || !Number.isInteger(questionCount) || questionCount < 10 || questionCount > 100) return json({ error: "Every assessment must contain at least 10 questions." }, 400);
  if (mode === "module" && (typeof moduleNumber !== "number" || !Number.isInteger(moduleNumber) || moduleNumber < 1 || moduleNumber > 40)) return json({ error: "Choose a valid module." }, 400);
  if (mode === "domain" && (typeof primaryDomain !== "string" || !primaryDomain.trim() || primaryDomain.length > 120)) return json({ error: "Choose a valid security domain." }, 400);
  if (mode !== "module" && moduleNumber != null) return json({ error: "Module selection does not match the assessment mode." }, 400);
  if (mode !== "domain" && primaryDomain != null) return json({ error: "Domain selection does not match the assessment mode." }, 400);

  try {
    const client = admin();
    const isPremium = await hasPublicCybaKongPremium(client, user.id);
    if (!isPremium && questionCount !== 10) return json({
      error: "CybaKong Free includes one 10-question assessment. Upgrade to Premium for longer assessments.",
      code: "PREMIUM_REQUIRED",
      premiumFeature: "longer_assessments",
    }, 402);

    const { data: userAttempts, error: userAttemptsError } = await client.from(ATTEMPTS)
      .select("id,status,free_slot_claimed,question_count").eq("user_id", user.id)
      .order("created_at", { ascending: false }).limit(100);
    if (userAttemptsError) throw userAttemptsError;
    if (!isPremium) {
      const alreadySubmitted = (userAttempts ?? []).some((item) => item.status === "submitted" && item.free_slot_claimed === true);
      if (alreadySubmitted) return json({
        error: "Your one free assessment has been completed. Further assessments require CybaKong Premium.",
        code: "PREMIUM_REQUIRED",
      }, 402);
      const pending = (userAttempts ?? []).find((item) => item.status === "in_progress");
      if (pending) {
        const { data: savedQuestions, error: savedQuestionsError } = await client.from(ANSWERS)
          .select("question_id,question_order,question_snapshot").eq("attempt_id", pending.id).order("question_order");
        if (savedQuestionsError) throw savedQuestionsError;
        return json({
          attempt: pending,
          questions: (savedQuestions ?? []).map((row: any) => ({
            questionId: row.question_id, order: row.question_order,
            moduleNumber: row.question_snapshot?.moduleNumber, domain: row.question_snapshot?.domain,
            prompt: row.question_snapshot?.prompt, options: row.question_snapshot?.options,
          })),
          resumed: true,
        });
      }
    }
    let query = client.from("cybertrust_assessment_questions")
      .select("question_id,module_number,primary_domain,prompt,options,explanation,correct_option_id")
      .eq("active", true).eq("publication_status", "published")
      .or("editorial_review_status.eq.approved,source_acceptance_status.eq.accepted_from_academy")
      .not("correct_option_id", "is", null);
    if (mode === "module") query = query.eq("module_number", moduleNumber as number);
    if (mode === "domain") query = query.eq("primary_domain", (primaryDomain as string).trim());
    const { data: candidates, error } = await query;
    if (error) throw error;
    if (!candidates?.length) return json({ error: "There are no fully validated published questions available for this assessment yet." }, 409);
    if (questionCount > candidates.length) return json({ error: `Only ${candidates.length} eligible questions are available for this selection.` }, 409);

    const selected = shuffle(candidates).slice(0, questionCount);
    const attemptId = randomUUID();
    const { data: attempt, error: attemptError } = await client.from(ATTEMPTS).insert({
      id: attemptId,
      user_id: user.id,
      assessment_mode: mode as Mode,
      module_number: mode === "module" ? moduleNumber : null,
      primary_domain: mode === "domain" ? (primaryDomain as string).trim() : null,
      status: "in_progress",
      question_count: selected.length,
      free_slot_claimed: false,
    }).select("id,assessment_mode,module_number,primary_domain,question_count,status,started_at").single();
    if (attemptError) {
      if (attemptError.code === "23505") return json({
        error: "Your free assessment allowance has already been used. Further assessments require CybaKong Premium.",
        code: "PREMIUM_REQUIRED",
      }, 402);
      throw attemptError;
    }

    const snapshots = selected.map((row, index) => {
      const options = shuffle(Array.isArray(row.options) ? row.options : []);
      return {
        attempt_id: attempt.id,
        question_id: row.question_id,
        question_order: index + 1,
        question_snapshot: { prompt: row.prompt, options, explanation: row.explanation, moduleNumber: row.module_number, domain: row.primary_domain },
        correct_option_id_snapshot: row.correct_option_id,
      };
    });
    const { error: answerError } = await client.from(ANSWERS).insert(snapshots);
    if (answerError) {
      await client.from(ATTEMPTS).delete().eq("id", attempt.id).eq("user_id", user.id);
      throw answerError;
    }
    return json({ attempt, questions: snapshots.map((row, index) => ({
      questionId: row.question_id,
      order: index + 1,
      moduleNumber: row.question_snapshot.moduleNumber,
      domain: row.question_snapshot.domain,
      prompt: row.question_snapshot.prompt,
      options: row.question_snapshot.options,
    })) }, 201);
  } catch (cause) {
    const message = cause && typeof cause === "object" && "message" in cause ? String((cause as {message:unknown}).message) : "";
    console.error("[CybaKong public assessment] Start failed:", cause);
    return json({ error: "We could not start your assessment. Please try again." }, 503);
  }
}
