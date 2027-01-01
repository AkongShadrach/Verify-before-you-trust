import { NextRequest, NextResponse } from "next/server";
import { requirePublicCybaKongUser } from "@/lib/cybakong-ai/auth";
import { runCybaKongAiTask } from "@/lib/cybakong-ai/gateway";
import { AiProviderError } from "@/lib/cybakong-ai/provider";
import { validateAiInput } from "@/lib/cybakong-ai/input";
import {
  finalizeCybaKongAiCoachUse,
  releaseCybaKongAiCoachUse,
  recordCybaKongAiProviderOutcome,
  reserveCybaKongAiCoachUse,
  type CybaKongAiReservation,
} from "@/lib/cybakong-ai/usage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 4;
const requestLog = new Map<string, number[]>();
const MAX_REQUEST_BODY_BYTES = 12_288;

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

async function readBoundedRequestText(request: Request, maximumBytes: number): Promise<string> {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(declaredLength) && declaredLength > maximumBytes) {
    throw new Error("CYBAKONG_AI_REQUEST_TOO_LARGE");
  }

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

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

function isPreviewUserAllowed(userId: string): boolean {
  const configured = process.env.CYBAKONG_AI_PREVIEW_USER_IDS || "";
  const allowedIds = configured.split(",").map((value) => value.trim()).filter(Boolean);
  return allowedIds.includes(userId);
}

function isPreviewRateLimited(userId: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(userId) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    requestLog.set(userId, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(userId, recent);
  if (requestLog.size > 2000) {
    for (const [key, times] of requestLog) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) requestLog.delete(key);
    }
  }
  return false;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return json({ error: "Request origin was not accepted." }, 403);
  }

  // Preview-only until persistent usage accounting and entitlement controls
  // have been migrated and verified in a non-production environment.
  if (process.env.VERCEL_ENV === "production") {
    return json({ error: "The CybaKong AI Gateway is not enabled in production." }, 503);
  }
  if (process.env.CYBAKONG_AI_GATEWAY_PREVIEW_ENABLED !== "true") {
    return json({ error: "The CybaKong AI Gateway is not enabled." }, 503);
  }

  let user;
  try {
    user = await requirePublicCybaKongUser();
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    if (code === "CYBAKONG_AUTH_REQUIRED" || code === "CYBAKONG_IDENTITY_REQUIRED") {
      return json({ error: "Sign in to your CybaKong email account to continue." }, 401);
    }
    console.error("[CybaKong AI Gateway] Authentication failed.");
    return json({ error: "Your CybaKong session could not be verified." }, 503);
  }

  if (!isPreviewUserAllowed(user.id)) {
    return json({ error: "This AI Gateway preview is limited to approved test accounts." }, 403);
  }
  if (isPreviewRateLimited(user.id)) {
    return json({ error: "Please wait before sending another AI request." }, 429);
  }

  let body: unknown;
  try {
    body = JSON.parse(await readBoundedRequestText(request, MAX_REQUEST_BODY_BYTES));
  } catch (error) {
    if (error instanceof Error && error.message === "CYBAKONG_AI_REQUEST_TOO_LARGE") {
      return json({ error: "The request is too large. Shorten the message and try again." }, 413);
    }
    return json({ error: "The request could not be read." }, 400);
  }

  const record = body && typeof body === "object" && !Array.isArray(body)
    ? body as Record<string, unknown>
    : {};
  if (record.task !== "gateway_test") {
    return json({ error: "This AI Gateway task is not enabled." }, 400);
  }

  let safeMessage: string;
  try {
    safeMessage = validateAiInput(record.message);
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    if (code === "CYBAKONG_AI_INPUT_TOO_SHORT") {
      return json({ error: "Please provide a little more detail for analysis." }, 400);
    }
    if (code === "CYBAKONG_AI_INPUT_TOO_LONG") {
      return json({ error: "Your message is too long. Please shorten it and try again." }, 413);
    }
    return json({ error: "Please provide a valid text message." }, 400);
  }

  let reservation: CybaKongAiReservation;
  try {
    reservation = await reserveCybaKongAiCoachUse(user.id);
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    const usage = error && typeof error === "object" && "usage" in error
      ? (error as { usage?: unknown }).usage
      : undefined;
    if (code === "CYBAKONG_AI_MONTHLY_LIMIT_REACHED") {
      return json({
        error: "Your monthly AI Cyber Coach allowance has been used.",
        usage,
      }, 429);
    }
    console.error("[CybaKong AI Gateway] Usage reservation failed.");
    return json({ error: "AI usage could not be checked. Please try again." }, 503);
  }

  try {
    const result = await runCybaKongAiTask({
      user,
      task: "gateway_test",
      message: safeMessage,
      correlationId: reservation.id,
    });

    let finalized = false;
    // The database function is idempotent: retrying also safely handles a
    // committed transaction whose HTTP response was lost in transit.
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        await finalizeCybaKongAiCoachUse(reservation, {
          input: result.usage.inputTokens,
          output: result.usage.outputTokens,
          model: result.model,
          providerRequestId: result.providerRequestId,
        });
        finalized = true;
        break;
      } catch {
        if (attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
        }
      }
    }

    if (!finalized) {
      // Persist the provider success separately so a failed usage finalization
      // can be reconciled without relying only on ephemeral platform logs.
      try {
        await recordCybaKongAiProviderOutcome(reservation, "succeeded", {
          providerRequestId: result.providerRequestId,
          inputTokens: result.usage.inputTokens,
          outputTokens: result.usage.outputTokens,
          model: result.model,
        });
      } catch {
        console.error("[CybaKong AI Gateway] Provider success reconciliation record failed.");
      }
      // Keep the reservation held; releasing it could grant a free retry after
      // the provider has already generated a billable response.
      console.error(JSON.stringify({ event: "cybakong_ai_usage_finalization_uncertain", reservationId: reservation.id, providerRequestId: result.providerRequestId, model: result.model, occurredAt: new Date().toISOString() }));
      return json({ error: "The AI response could not be safely recorded. Please try again." }, 503);
    }

    console.info(JSON.stringify({ event: "cybakong_ai_request_completed", reservationId: reservation.id, providerRequestId: result.providerRequestId, model: result.model, inputTokens: result.usage.inputTokens, outputTokens: result.usage.outputTokens, occurredAt: new Date().toISOString() }));

    return json({
      result: result.text,
      model: result.model,
      usage: reservation.usage,
      tokens: result.usage,
    });
  } catch (error) {
    // Only release when configuration validation proves no provider request
    // was attempted. Network failures, timeouts, provider errors, and unreadable
    // responses are ambiguous: the provider may have processed a billable call.
    if (error instanceof AiProviderError && error.code === "NOT_CONFIGURED") {
      try {
        await releaseCybaKongAiCoachUse(reservation);
      } catch {
        console.error("[CybaKong AI Gateway] Safe preflight release failed.");
      }
      return json({ error: "AI analysis is not configured for this preview." }, 503);
    }

    // Keep ambiguous outcomes reserved for reconciliation. The database must
    // continue counting reserved rows even after expires_at has passed.
    if (error instanceof AiProviderError) {
      try {
        await recordCybaKongAiProviderOutcome(reservation, "unknown", {
          providerRequestId: error.providerRequestId,
          errorCode: error.code,
        });
      } catch {
        console.error("[CybaKong AI Gateway] Provider uncertainty record failed.");
      }
      console.error(JSON.stringify({ event: "cybakong_ai_provider_outcome_uncertain", reservationId: reservation.id, providerRequestId: error.providerRequestId, providerError: error.code, occurredAt: new Date().toISOString() }));
      return json({ error: "AI analysis is temporarily unavailable. Your allowance is being protected while the request is checked." }, 503);
    }

    try {
      await recordCybaKongAiProviderOutcome(reservation, "unknown", {
        providerRequestId: null,
        errorCode: "UNEXPECTED",
      });
    } catch {
      console.error("[CybaKong AI Gateway] Unexpected outcome reconciliation record failed.");
    }
    console.error(JSON.stringify({ event: "cybakong_ai_request_uncertain", reservationId: reservation.id, occurredAt: new Date().toISOString() }));
    return json({ error: "AI analysis could not be safely completed. Your allowance is being protected." }, 503);
  }
}
