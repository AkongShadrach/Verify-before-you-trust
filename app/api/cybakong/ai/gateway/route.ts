import { NextRequest, NextResponse } from "next/server";
import { requirePublicCybaKongUser } from "@/lib/cybakong-ai/auth";
import { runCybaKongAiTask } from "@/lib/cybakong-ai/gateway";
import { AiProviderError } from "@/lib/cybakong-ai/provider";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 4;
const requestLog = new Map<string, number[]>();

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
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

  // This first milestone is preview-only. Production remains disabled until
  // persistent usage accounting, entitlement policy and cost controls are approved.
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

  // Preview deployments can be publicly reachable. Require an explicit
  // server-side allowlist in addition to the feature flag and Supabase auth.
  if (!isPreviewUserAllowed(user.id)) {
    return json({ error: "This AI Gateway preview is limited to approved test accounts." }, 403);
  }

  if (isPreviewRateLimited(user.id)) {
    return json({ error: "Please wait before sending another AI request." }, 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "The request could not be read." }, 400);
  }

  const record = body && typeof body === "object" ? body as Record<string, unknown> : {};
  if (record.task !== "gateway_test") {
    return json({ error: "This AI Gateway task is not enabled." }, 400);
  }

  try {
    const result = await runCybaKongAiTask({
      user,
      task: "gateway_test",
      message: record.message,
    });
    return json({ result: result.text, model: result.model });
  } catch (error) {
    if (error instanceof AiProviderError) {
      if (error.code === "NOT_CONFIGURED") {
        return json({ error: "AI analysis is not configured for this preview." }, 503);
      }
      return json({ error: "AI analysis is temporarily unavailable." }, 503);
    }

    const code = error instanceof Error ? error.message : "";
    if (code === "CYBAKONG_AI_INPUT_TOO_SHORT") {
      return json({ error: "Please provide a little more detail for analysis." }, 400);
    }
    if (code === "CYBAKONG_AI_INPUT_TOO_LONG") {
      return json({ error: "Your message is too long. Please shorten it and try again." }, 413);
    }
    if (code === "CYBAKONG_AI_INVALID_INPUT") {
      return json({ error: "Please provide a valid text message." }, 400);
    }
    console.error("[CybaKong AI Gateway] Request failed:", code || "Unknown error");
    return json({ error: "AI analysis could not be completed." }, 503);
  }
}
