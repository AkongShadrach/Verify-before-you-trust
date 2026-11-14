import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const COOKIE_NAME = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };
const EVENT_TYPES = new Set(["decision", "evidence_step", "evidence_answer", "stage_reached", "risk_updated", "resume_marker"]);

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
  if (!url || !key) throw new Error("Simulation storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function validUuid(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
function validText(value: unknown, max: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide a valid simulation event.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide a valid simulation event.", 400);
  const input = body as Record<string, unknown>;
  const { attemptId, eventKey, eventType, stageId, optionId, riskScore, payload } = input;

  if (!validUuid(attemptId)) return fail("A valid simulation attempt is required.", 400);
  if (!validText(eventKey, 180)) return fail("A valid event key is required.", 400);
  if (!validText(eventType, 40) || !EVENT_TYPES.has(eventType)) return fail("This simulation event type is not supported.", 400);
  if (stageId !== undefined && stageId !== null && !validText(stageId, 180)) return fail("The stage identifier is invalid.", 400);
  if (optionId !== undefined && optionId !== null && !validText(optionId, 180)) return fail("The option identifier is invalid.", 400);
  if (riskScore !== undefined && riskScore !== null && (typeof riskScore !== "number" || !Number.isInteger(riskScore) || riskScore < 0 || riskScore > 100)) {
    return fail("The risk score must be between 0 and 100.", 400);
  }
  if (payload !== undefined && (payload === null || typeof payload !== "object" || Array.isArray(payload))) return fail("Event details must be an object.", 400);
  const payloadText = JSON.stringify(payload ?? {});
  if (payloadText.length > 8000) return fail("The event details are too large.", 413);

  try {
    const client = admin();
    const { data: profile, error: profileError } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Please sign in again.", 403);

    const { data, error } = await client.rpc("record_cybertrust_pi_simulation_event", {
      p_pi_uid: session.uid,
      p_attempt_id: attemptId,
      p_event_key: eventKey.trim(),
      p_event_type: eventType,
      p_stage_id: typeof stageId === "string" ? stageId.trim() : null,
      p_option_id: typeof optionId === "string" ? optionId.trim() : null,
      p_risk_score: typeof riskScore === "number" ? riskScore : null,
      p_payload: payload ?? {},
    });
    if (error) {
      if ((error.message || "").includes("not found")) return fail("Simulation attempt was not found.", 404);
      if ((error.message || "").includes("not in progress")) return fail("This simulation attempt is no longer active.", 409);
      throw error;
    }
    return NextResponse.json({ result: data }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Simulations] Event save failed:", cause);
    return fail("We could not save this simulation action. Please retry.", 503);
  }
}
