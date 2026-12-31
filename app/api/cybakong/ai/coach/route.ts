import { NextRequest, NextResponse } from "next/server";
import { requirePublicCybaKongUser } from "@/lib/cybakong-ai/auth";
import { runOfflineCoach, type CoachCapability, type CoachLanguage } from "@/lib/cybakong-ai/offline-coach";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedCapabilities: CoachCapability[] = ["ask", "threat", "personal", "learn", "incident", "language"];
const allowedLanguages: CoachLanguage[] = ["english", "pidgin", "yoruba", "igbo", "hausa"];
const requests = new Map<string, number[]>();

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: NextRequest) {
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
  try { body = await request.json(); } catch { return json({ error: "The request could not be read." }, 400); }
  const record = body && typeof body === "object" ? body as Record<string, unknown> : {};
  if (!allowedCapabilities.includes(record.capability as CoachCapability)) return json({ error: "Choose a valid Coach capability." }, 400);
  if (typeof record.message !== "string" || record.message.trim().length < 3 || record.message.length > 3000) {
    return json({ error: "Enter a question or describe what happened (3–3,000 characters)." }, 400);
  }
  const language = allowedLanguages.includes(record.language as CoachLanguage) ? record.language as CoachLanguage : "english";

  const result = runOfflineCoach({
    capability: record.capability as CoachCapability,
    message: record.message.slice(0, 3000),
    language,
  });
  return json({ result, engine: "cybakong-offline-knowledge", charged: false });
}
