import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { requirePublicCybaKongUser } from "@/lib/cybakong-ai/auth";
import { runCoachGateway } from "@/lib/cybakong-ai/coach-gateway";
import { buildCoachFallbackResponse } from "@/lib/cybakong-ai/offline-coach";
import { validateCoachRequest } from "@/lib/cybakong-ai/coach-request";
import { resolveCoachCapability } from "@/lib/cybakong-ai/capability-router";
import { buildCoachLearningJourney } from "@/lib/cybakong-ai/learning-journey";
import { resolveCoachLesson } from "@/lib/cybakong-ai/lesson-resolver";
import { loadDevelopmentCoachLearningContext } from "@/lib/cybakong-ai/server-learning-context";
import { createConfiguredCoachRateLimiter } from "@/lib/cybakong-ai/rate-limit";
import { createCoachConcurrencyGuard } from "@/lib/cybakong-ai/concurrency";
import { createCoachIdempotencyGuard } from "@/lib/cybakong-ai/idempotency";
import { createCoachRequestContext, type CoachOperationalOutcome } from "@/lib/cybakong-ai/operational-telemetry";
import { withCoachExecutionDeadline, CoachExecutionTimeoutError } from "@/lib/cybakong-ai/execution-control";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requests = new Map<string, number[]>();
const coachConcurrency = createCoachConcurrencyGuard({ maximumPerUser: 2, maximumGlobal: 100 });
const coachIdempotency = createCoachIdempotencyGuard();
const MAX_REQUEST_BODY_BYTES = 12_288;

function json(body: unknown, status = 200, requestId?: string) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      ...(requestId ? { "X-CybaKong-Request-Id": requestId } : {}),
    },
  });
}

function rateLimitedResponse(retryAfterSeconds: number) {
  return NextResponse.json(
    { error: "Please wait a moment before sending another message." },
    {
      status: 429,
      headers: {
        "Cache-Control": "private, no-store",
        "Retry-After": String(Math.max(1, Math.ceil(retryAfterSeconds))),
      },
    },
  );
}

async function readBoundedRequestText(request: Request, maximumBytes: number): Promise<string> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("CYBAKONG_AI_INVALID_REQUEST_BODY");

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maximumBytes) {
        await reader.cancel();
        throw new Error("CYBAKONG_AI_REQUEST_TOO_LARGE");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

export async function POST(request: NextRequest) {
  // Keep AI unavailable in production until the separate release gates pass.
  if (process.env.VERCEL_ENV === "production") {
    return json({ error: "The offline AI Coach is not enabled in production yet." }, 503);
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);

  let user;
  try {
    user = await requirePublicCybaKongUser();
  } catch {
    return json({ error: "Sign in to your CybaKong account to continue." }, 401);
  }

  const allowlist = (process.env.CYBAKONG_AI_PREVIEW_USER_IDS || "").split(",").map((value) => value.trim()).filter(Boolean);
  if (!allowlist.includes(user.id)) return json({ error: "This Coach preview is limited to approved test accounts." }, 403);

  // Distributed limiting is opt-in. If explicitly enabled, missing or
  // unavailable Upstash configuration fails closed; it never falls back to
  // the process-local limiter. The legacy limiter remains preview-only fallback
  // while the distributed feature flag is off.
  let distributedLimiter;
  try {
    distributedLimiter = createConfiguredCoachRateLimiter(process.env);
  } catch {
    return json({ error: "The Coach is temporarily unavailable. Please try again shortly." }, 503);
  }

  if (distributedLimiter) {
    try {
      const decision = await distributedLimiter({ verifiedUserId: user.id });
      if (!decision.allowed) return rateLimitedResponse(decision.retryAfterSeconds);
    } catch {
      return json({ error: "The Coach is temporarily unavailable. Please try again shortly." }, 503);
    }
  } else {
    const now = Date.now();
    const recent = (requests.get(user.id) ?? []).filter((time) => now - time < 60_000);
    if (recent.length >= 12) {
      const retryAfterSeconds = Math.max(1, Math.ceil((recent[0] + 60_000 - now) / 1000));
      return rateLimitedResponse(retryAfterSeconds);
    }
    recent.push(now);
    requests.set(user.id, recent);
    if (requests.size > 2000) {
      for (const [key, times] of requests) {
        if (times.every((time) => now - time >= 60_000)) requests.delete(key);
      }
    }
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_REQUEST_BODY_BYTES) {
    return json({ error: "The request is too large. Shorten the message and try again." }, 413);
  }

  let body: unknown;
  try {
    const rawBody = await readBoundedRequestText(request, MAX_REQUEST_BODY_BYTES);
    body = JSON.parse(rawBody);
  } catch (error) {
    if (error instanceof Error && error.message === "CYBAKONG_AI_REQUEST_TOO_LARGE") {
      return json({ error: "The request is too large. Shorten the message and try again." }, 413);
    }
    return json({ error: "The request could not be read." }, 400);
  }

  const validation = validateCoachRequest(body);
  if (!validation.ok) return json({ error: validation.error }, 400);
  const { capability, message, language, conversationHistory } = validation.value;
  const route = resolveCoachCapability(capability);
  if (!route) return json({ error: "Choose a valid Coach capability." }, 400);

  // Hash validated request content so the guard never retains raw learner text.
  const fingerprint = createHash("sha256")
    .update(JSON.stringify([capability, language, message, conversationHistory]))
    .digest("hex");
  const releaseDuplicateGuard = coachIdempotency.acquire(user.id, fingerprint);
  if (!releaseDuplicateGuard) {
    return json({ error: "A matching Coach request is already being processed. Please wait for it to finish." }, 409);
  }

  const releaseExecution = coachConcurrency.acquire(user.id);
  if (!releaseExecution) {
    releaseDuplicateGuard();
    return rateLimitedResponse(2);
  }

  const requestContext = createCoachRequestContext();
  let outcome: CoachOperationalOutcome = "failed";
  try {
    const execution = await withCoachExecutionDeadline(
      (signal) => runCoachGateway({ capability, message, language, conversationHistory }, route.adapter, signal),
      { parentSignal: request.signal },
    );

    // The loader is opt-in and hard-pinned to the isolated development
    // Supabase project. Production and unconfigured environments fail closed.
    // Learner context is optional enrichment. A source outage must never
    // prevent the core offline Coach from returning its guidance.
    let learningJourney;
    try {
      const learningContext = await loadDevelopmentCoachLearningContext(user.id);
      learningJourney = buildCoachLearningJourney(capability, learningContext.context);
    } catch {
      learningJourney = { status: "unavailable" as const, stages: [] };
    }
    outcome = "completed";
    return json({
      ...execution,
      result: {
        ...execution.result,
        learningJourney,
        // Deterministic, registry-validated deep link; never accept model-generated URLs.
        lessonRecommendation: resolveCoachLesson(message),
      },
    }, 200, requestContext.requestId);
  } catch (error) {
    if (error instanceof CoachExecutionTimeoutError) {
      outcome = "timed_out";
      return json({ error: "The Coach took too long to respond. Please try again." }, 504, requestContext.requestId);
    }
    if (error instanceof Error && error.message === "CYBAKONG_AI_EXECUTION_ABORTED") {
      outcome = "cancelled";
      return json({ error: "The Coach request was cancelled." }, 408, requestContext.requestId);
    }
    // A safe offline answer is preferable to exposing an internal engine
    // failure to the learner. Timeouts and explicit cancellations retain
    // their dedicated responses above.
    try {
      const fallback = buildCoachFallbackResponse({ capability, message, language, conversationHistory });
      outcome = "completed";
      return json({
        result: {
          ...fallback,
          learningJourney: { status: "unavailable", stages: [] },
          lessonRecommendation: resolveCoachLesson(message),
        },
        engine: "cybakong-offline-safe-fallback",
        charged: false,
      }, 200, requestContext.requestId);
    } catch {
      return json({ error: "The Coach is temporarily unavailable. Please try again shortly." }, 503, requestContext.requestId);
    }
  } finally {
    requestContext.complete(outcome);
    releaseExecution();
    releaseDuplicateGuard();
  }
}
