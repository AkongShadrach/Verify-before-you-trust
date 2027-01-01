import { NextRequest, NextResponse } from "next/server";
import { requirePublicCybaKongUser } from "@/lib/cybakong-ai/auth";
import { offlineCoachAdapter, runCoachGateway } from "@/lib/cybakong-ai/coach-gateway";
import {
  type CoachCapability,
  type CoachLanguage,
} from "@/lib/cybakong-ai/offline-coach";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedLanguages: CoachLanguage[] = ["english", "pidgin", "yoruba", "igbo", "hausa"];
const requests = new Map<string, number[]>();
const MAX_REQUEST_BODY_BYTES = 12_288;

/**
 * Capability routing remains explicit: the user-selected capability determines
 * the workflow. All currently released choices use the offline adapter until
 * reviewed specialist adapters are available. Image analysis is not enabled.
 */
type CoachCapabilityRoute = {
  adapter: typeof offlineCoachAdapter;
  mode: "explicit";
};

const capabilityRoutes: Record<CoachCapability, CoachCapabilityRoute> = {
  ask: { adapter: offlineCoachAdapter, mode: "explicit" },
  threat: { adapter: offlineCoachAdapter, mode: "explicit" },
  personal: { adapter: offlineCoachAdapter, mode: "explicit" },
  learn: { adapter: offlineCoachAdapter, mode: "explicit" },
  incident: { adapter: offlineCoachAdapter, mode: "explicit" },
  language: { adapter: offlineCoachAdapter, mode: "explicit" },
};

function resolveCoachCapability(value: unknown): { capability: CoachCapability; adapter: typeof offlineCoachAdapter } | null {
  if (typeof value !== "string" || !Object.prototype.hasOwnProperty.call(capabilityRoutes, value)) {
    return null;
  }

  const capability = value as CoachCapability;
  return { capability, adapter: capabilityRoutes[capability].adapter };
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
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

  const now = Date.now();
  const recent = (requests.get(user.id) ?? []).filter((time) => now - time < 60_000);
  if (recent.length >= 12) return json({ error: "Please wait a moment before sending another message." }, 429);
  recent.push(now);
  requests.set(user.id, recent);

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

  const record = body && typeof body === "object" && !Array.isArray(body)
    ? body as Record<string, unknown>
    : {};
  const route = resolveCoachCapability(record.capability);
  if (!route) return json({ error: "Choose a valid Coach capability." }, 400);

  if (typeof record.message !== "string" || record.message.trim().length < 3 || record.message.length > 3000) {
    return json({ error: "Enter a question or describe what happened (3–3,000 characters)." }, 400);
  }

  const language = allowedLanguages.includes(record.language as CoachLanguage)
    ? record.language as CoachLanguage
    : "english";

  try {
    const execution = await runCoachGateway({
      capability: route.capability,
      message: record.message.slice(0, 3000),
      language,
    }, route.adapter);

    return json(execution);
  } catch {
    return json({ error: "CybaKong could not complete this request. Please try again." }, 500);
  }
}
