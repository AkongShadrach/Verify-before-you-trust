import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const COOKIE_NAME = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };
type Context = { params: Promise<{ attemptId: string }> };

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
function validUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function GET(request: NextRequest, context: Context) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);
  const { attemptId } = await context.params;
  if (!validUuid(attemptId)) return fail("Simulation attempt was not found.", 404);

  try {
    const client = admin();
    const { data: attempt, error: attemptError } = await client.from("cybertrust_pi_simulation_attempts")
      .select("id,scenario_id,scenario_slug,scenario_title,scenario_category,attempt_number,status,risk_score,current_stage_id,xp_awarded,started_at,last_activity_at,completed_at")
      .eq("id", attemptId).eq("pi_uid", session.uid).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt) return fail("Simulation attempt was not found.", 404);

    const { data: events, error: eventsError } = await client.from("cybertrust_pi_simulation_events")
      .select("id,event_key,event_type,stage_id,option_id,risk_score,payload,sequence_number,created_at")
      .eq("attempt_id", attemptId).eq("pi_uid", session.uid)
      .order("sequence_number", { ascending: true });
    if (eventsError) throw eventsError;

    return NextResponse.json({ attempt, events: events ?? [] }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Simulations] Attempt resume read failed:", cause);
    return fail("We could not restore this simulation. Please try again.", 503);
  }
}
