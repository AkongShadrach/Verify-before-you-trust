import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { finalizeCybaKongFeatureUsage, reserveCybaKongFeature } from "@/lib/pi/entitlement-guard";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

export const runtime = "nodejs";
const COOKIE_NAME = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };

function readSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature);
    const wanted = Buffer.from(expected);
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

function sessionFrom(request: NextRequest) {
  return readSession(request.cookies.get(COOKIE_NAME)?.value);
}

function validText(value: unknown, max: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

export async function GET(request: NextRequest) {
  const session = sessionFrom(request);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);
  const limitValue = Number(request.nextUrl.searchParams.get("limit") ?? "30");
  const limit = Number.isInteger(limitValue) ? Math.max(1, Math.min(500, limitValue)) : 30;
  const scenarioId = request.nextUrl.searchParams.get("scenarioId");
  if (scenarioId !== null && (scenarioId.trim().length === 0 || scenarioId.length > 180)) return fail("The simulation identifier is invalid.", 400);

  try {
    const client = admin();
    const { data: profile, error: profileError } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Please sign in again.", 403);

    let historyQuery = client.from("cybertrust_pi_simulation_attempts")
      .select("id,scenario_id,scenario_slug,scenario_title,scenario_category,attempt_number,status,risk_score,current_stage_id,xp_awarded,started_at,last_activity_at,completed_at")
      .eq("pi_uid", session.uid);
    if (scenarioId !== null) historyQuery = historyQuery.eq("scenario_id", scenarioId);
    const { data, error } = await historyQuery
      .order("started_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return NextResponse.json({ attempts: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Simulations] History read failed:", cause);
    return fail("We could not load your simulation history. Please try again.", 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = sessionFrom(request);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide a valid simulation request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide a valid simulation request.", 400);
  const input = body as Record<string, unknown>;
  const scenarioId = input.scenarioId;
  const scenarioSlug = input.scenarioSlug;
  const scenarioTitle = input.scenarioTitle;
  const scenarioCategory = input.scenarioCategory ?? null;
  const forceNew = input.forceNew === true;

  if (!validText(scenarioId, 180) || !validText(scenarioSlug, 180) || !validText(scenarioTitle, 240)) {
    return fail("The selected simulation details are invalid.", 400);
  }
  if (scenarioCategory !== null && !validText(scenarioCategory, 120)) {
    return fail("The simulation category is invalid.", 400);
  }
  // Adventure missions have their own API and entitlement allowance. Do not
  // let a browser-supplied category bypass the Simulation Lab guard here.
  if (scenarioCategory === "cybertrust_adventure") {
    return fail("Adventure missions must be started through the Adventure experience.", 400);
  }

  try {
    const client = admin();
    const { data: profile, error: profileError } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Please sign in again.", 403);

    const publicAuth = await createSupabaseServerClient();
    const { data: { user: publicUser } } = await publicAuth.auth.getUser();
    const publicPremium = publicUser ? await hasPublicCybaKongPremium(client, publicUser.id) : false;
    let reservation: Awaited<ReturnType<typeof reserveCybaKongFeature>> | null = null;

    // An existing in-progress attempt is a resume, not a new free-tier use.
    // Let the existing start RPC retain ownership of its resume semantics.
    let hasResumableAttempt = false;
    if (!forceNew) {
      const { data: resumable, error: resumableError } = await client
        .from("cybertrust_pi_simulation_attempts")
        .select("id")
        .eq("pi_uid", session.uid)
        .eq("scenario_id", scenarioId.trim())
        .eq("status", "in_progress")
        .limit(1)
        .maybeSingle();
      if (resumableError) throw resumableError;
      hasResumableAttempt = Boolean(resumable);
    }

    if (!hasResumableAttempt && !publicPremium) {
      reservation = await reserveCybaKongFeature(client, {
        piUid: session.uid,
        feature: "simulation_scenarios",
        resourceKey: scenarioId.trim(),
        metadata: { source: "simulation_centre", scenarioSlug: scenarioSlug.trim() },
      });
      if (!reservation.allowed) {
        const exhausted = reservation.reason === "allowance_exhausted";
        return NextResponse.json({
          error: exhausted
            ? "You have used your two free Simulation Lab scenarios. Upgrade to Premium to unlock more scenarios."
            : "This scenario is already being opened. Please wait a moment and try again.",
          code: exhausted ? "PREMIUM_REQUIRED" : "USAGE_IN_PROGRESS",
          used: reservation.used,
          limit: reservation.limit,
          feature: "simulation_scenarios",
        }, { status: exhausted ? 402 : 409, headers: { "Cache-Control": "no-store" } });
      }
    }

    const { data, error } = await client.rpc("start_cybertrust_pi_simulation_attempt", {
      p_pi_uid: session.uid,
      p_scenario_id: scenarioId.trim(),
      p_scenario_slug: scenarioSlug.trim(),
      p_scenario_title: scenarioTitle.trim(),
      p_scenario_category: typeof scenarioCategory === "string" ? scenarioCategory.trim() : null,
      p_metadata: { source: "simulation_centre", publicPremiumBypass: publicPremium },
      p_force_new: forceNew,
    });
    if (error) {
      if (reservation?.allowed && reservation.plan === "free" && reservation.reservationRequired && reservation.reservationState === "reserved") {
        await finalizeCybaKongFeatureUsage(client, {
          piUid: session.uid,
          feature: "simulation_scenarios",
          resourceKey: scenarioId.trim(),
          periodKey: reservation.periodKey,
          outcome: "release",
        });
      }
      throw error;
    }
    // The RPC returns { attempt: <row> }; unwrap it here so the API
    // response matches the shape consumed by ScenarioDraftPreview.
    const attempt = data && typeof data === "object" && "attempt" in data ? data.attempt : data;
    if (!attempt || typeof attempt !== "object" || !("id" in attempt) || !("status" in attempt)) {
      if (reservation?.allowed && reservation.plan === "free" && reservation.reservationRequired && reservation.reservationState === "reserved") {
        await finalizeCybaKongFeatureUsage(client, {
          piUid: session.uid,
          feature: "simulation_scenarios",
          resourceKey: scenarioId.trim(),
          periodKey: reservation.periodKey,
          outcome: "release",
        });
      }
      throw new Error("Simulation attempt response was incomplete.");
    }
    return NextResponse.json({ attempt }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Simulations] Attempt start failed:", cause);
    return fail("We could not start this simulation. Please try again.", 503);
  }
}
