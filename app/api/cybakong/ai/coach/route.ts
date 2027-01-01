import { NextRequest, NextResponse } from "next/server";
import { requirePublicCybaKongUser } from "@/lib/cybakong-ai/auth";
import {
  runOfflineCoach,
  type CoachCapability,
  type CoachInput,
  type CoachLanguage,
  type CoachResponse,
} from "@/lib/cybakong-ai/offline-coach";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedLanguages: CoachLanguage[] = ["english", "pidgin", "yoruba", "igbo", "hausa"];
const requests = new Map<string, number[]>();

/**
 * Provider-independent execution contract.
 * Future live providers must implement this server-side interface; clients
 * cannot select an adapter or provider through request data.
 */
type CoachEngineAdapter = {
  id: string;
  charged: boolean;
  execute(input: CoachInput): Promise<CoachResponse> | CoachResponse;
};

type CoachGatewayResult = {
  result: CoachResponse;
  engine: string;
  charged: boolean;
};

/** Existing rules-based Coach, now running behind the shared gateway contract. */
const offlineCoachAdapter: CoachEngineAdapter = {
  id: "cybakong-offline-knowledge",
  charged: false,
  execute: runOfflineCoach,
};

/**
 * Explicit capability registry. Each currently released Coach choice is
 * routed through the shared gateway. A specialist adapter can replace the
 * offline adapter when that workflow is implemented and reviewed.
 *
 * Image analysis is intentionally absent until secure attachment handling
 * and image-specific safeguards are available.
 */
type CoachCapabilityRoute = {
  adapter: CoachEngineAdapter;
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

function resolveCoachCapability(value: unknown): { capability: CoachCapability; adapter: CoachEngineAdapter } | null {
  if (typeof value !== "string" || !Object.prototype.hasOwnProperty.call(capabilityRoutes, value)) {
    return null;
  }

  const capability = value as CoachCapability;
  return { capability, adapter: capabilityRoutes[capability].adapter };
}

async function runCoachGateway(
  input: CoachInput,
  adapter: CoachEngineAdapter = offlineCoachAdapter,
): Promise<CoachGatewayResult> {
  const result = await adapter.execute(input);

  return {
    result,
    engine: adapter.id,
    charged: adapter.charged,
  };
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "The request could not be read." }, 400);
  }

  const record = body && typeof body === "object" ? body as Record<string, unknown> : {};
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
