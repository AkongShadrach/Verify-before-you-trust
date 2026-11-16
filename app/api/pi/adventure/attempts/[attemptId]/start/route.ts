import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE_NAME = "cybertrust_pi_session";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
type PiSession = { uid: string; username: string; exp: number };

function readSession(value?: string): PiSession | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature);
    const wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as PiSession;
    if (typeof payload.uid !== "string" || typeof payload.username !== "string" ||
      typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch { return null; }
}

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ attemptId: string }> }) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const { attemptId } = await params;
  if (!UUID_RE.test(attemptId)) return fail("The episode attempt identifier is invalid.", 400);
  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide a valid challenge start request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide a valid challenge start request.", 400);
  const challengeId = (body as Record<string, unknown>).challengeId;
  if (typeof challengeId !== "string" || !UUID_RE.test(challengeId)) return fail("The challenge identifier is invalid.", 400);
  try {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) throw new Error("Pi Adventure storage is not configured.");
    const client = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
    const { data: attempt, error: attemptError } = await client.from("cybertrust_pi_simulation_attempts")
      .select("id,pi_uid,scenario_id,scenario_category,status,metadata")
      .eq("id", attemptId).eq("pi_uid", session.uid).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt || attempt.status !== "in_progress" || attempt.scenario_category !== "cybertrust_adventure") return fail("This episode attempt is not active.", 409);
    const metadata = attempt.metadata && typeof attempt.metadata === "object" ? attempt.metadata as Record<string, unknown> : {};
    if (metadata.source !== "cybertrust_adventure" || typeof metadata.mission_id !== "string" ||
      attempt.scenario_id !== `adventure:${metadata.mission_id}`) return fail("This is not a valid CyberTrust Adventure attempt.", 409);
    const { data: snapshotEvent, error: snapshotError } = await client.from("cybertrust_pi_simulation_events")
      .select("payload").eq("attempt_id", attemptId).eq("event_key", "episode:snapshot").maybeSingle();
    if (snapshotError) throw snapshotError;
    const snapshotPayload = snapshotEvent?.payload && typeof snapshotEvent.payload === "object" ? snapshotEvent.payload as Record<string, unknown> : {};
    const snapshot = snapshotPayload.snapshot && typeof snapshotPayload.snapshot === "object" ? snapshotPayload.snapshot as Record<string, unknown> : {};
    const challenges = Array.isArray(snapshot.challenges) ? snapshot.challenges as Array<Record<string, unknown>> : [];
    const challenge = challenges.find((item) => item.id === challengeId);
    if (!challenge) return fail("This challenge is not part of the saved episode.", 404);
    const timeLimit = Number(challenge.time_limit_seconds);
    const { data: existing, error: existingError } = await client.from("cybertrust_pi_simulation_events")
      .select("created_at,payload").eq("attempt_id", attemptId).eq("pi_uid", session.uid)
      .eq("event_key", `challenge-start:${challengeId}`).maybeSingle();
    if (existingError) throw existingError;
    if (existing) return NextResponse.json({ startedAt: existing.created_at, timeLimitSeconds: Number.isInteger(timeLimit) && timeLimit > 0 ? timeLimit : null, resumed: true }, { headers: { "Cache-Control": "private, no-store" } });
    const { error: recordError } = await client.rpc("record_cybertrust_pi_simulation_event", {
      p_pi_uid: session.uid, p_attempt_id: attemptId, p_event_key: `challenge-start:${challengeId}`,
      p_event_type: "challenge_started", p_stage_id: String(challenge.slug || challengeId), p_option_id: null,
      p_payload: { source: "cybertrust_adventure", mission_id: metadata.mission_id, challenge_id: challengeId, time_limit_seconds: Number.isInteger(timeLimit) && timeLimit > 0 ? timeLimit : null },
    });
    if (recordError) throw recordError;
    const { data: saved, error: savedError } = await client.from("cybertrust_pi_simulation_events")
      .select("created_at").eq("attempt_id", attemptId).eq("event_key", `challenge-start:${challengeId}`).maybeSingle();
    if (savedError) throw savedError;
    if (!saved?.created_at) throw new Error("The challenge start time could not be confirmed.");
    return NextResponse.json({ startedAt: saved.created_at, timeLimitSeconds: Number.isInteger(timeLimit) && timeLimit > 0 ? timeLimit : null, resumed: false }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
  } catch (cause) {
    console.error("[Pi Adventure] Challenge start failed:", cause);
    return fail("We could not start this challenge. Please try again.", 503);
  }
}
