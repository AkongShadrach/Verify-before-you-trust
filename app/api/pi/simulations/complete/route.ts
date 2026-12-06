import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { CYBERTRUST_STARTER_SCENARIOS } from "@/lib/cybertrust-simulations/starter-scenarios";
import { applySimulationRiskDelta, SIMULATION_STARTING_RISK } from "@/lib/cybertrust-simulations/risk-engine";
import { finalizeCybaKongFeatureUsage } from "@/lib/pi/entitlement-guard";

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
function rewardFor(scenario: (typeof CYBERTRUST_STARTER_SCENARIOS)[number]): number {
  if (typeof scenario.xpReward === "number" && Number.isInteger(scenario.xpReward)) {
    return Math.max(0, Math.min(500, scenario.xpReward));
  }
  // Default completion rewards; the browser never supplies or controls this value.
  const defaults = { beginner: 50, intermediate: 100, advanced: 150 } as const;
  return defaults[scenario.difficulty] ?? 0;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide a valid completion request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide a valid completion request.", 400);
  const input = body as Record<string, unknown>;
  if (!validUuid(input.attemptId)) return fail("A valid simulation attempt is required.", 400);

  try {
    const client = admin();
    const { data: profile, error: profileError } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Please sign in again.", 403);

    const { data: attempt, error: attemptError } = await client.from("cybertrust_pi_simulation_attempts")
      .select("id,scenario_id,scenario_category,status,risk_score,xp_awarded,metadata")
      .eq("id", input.attemptId).eq("pi_uid", session.uid).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt) return fail("Simulation attempt was not found.", 404);
    if (attempt.status === "completed") {
      const publicPremiumBypass = attempt.metadata && typeof attempt.metadata === "object" && (attempt.metadata as Record<string, unknown>).publicPremiumBypass === true;
      if (attempt.scenario_category !== "cybertrust_adventure" && !publicPremiumBypass) {
        // Idempotently repair a reservation if completion succeeded but the
        // previous request ended before usage finalization.
        await finalizeCybaKongFeatureUsage(client, {
          piUid: session.uid,
          feature: "simulation_scenarios",
          resourceKey: attempt.scenario_id,
          periodKey: "lifetime",
          outcome: "consume",
        });
      }
      const savedOutcomeId = attempt.metadata && typeof attempt.metadata === "object"
        ? (attempt.metadata as Record<string, unknown>).completionStageId
        : null;
      if (typeof savedOutcomeId === "string") {
        const { error: outcomeRepairError } = await client.from("cybertrust_pi_simulation_attempts")
          .update({ current_stage_id: savedOutcomeId })
          .eq("id", attempt.id)
          .eq("pi_uid", session.uid)
          .eq("status", "completed");
        if (outcomeRepairError) throw outcomeRepairError;
      }
      return NextResponse.json({
        completed: true,
        alreadyCompleted: true,
        xpAwarded: typeof attempt.xp_awarded === "number" ? attempt.xp_awarded : 0,
      }, { headers: { "Cache-Control": "no-store" } });
    }
    if (attempt.status !== "in_progress") return fail("This simulation attempt is no longer active.", 409);

    const scenario = CYBERTRUST_STARTER_SCENARIOS.find((item) => item.id === attempt.scenario_id || item.slug === attempt.scenario_id);
    if (!scenario) return fail("This simulation is not available in the verified scenario library.", 409);

    const { data: events, error: eventsError } = await client.from("cybertrust_pi_simulation_events")
      .select("event_type,stage_id,option_id,sequence_number")
      .eq("attempt_id", attempt.id).eq("pi_uid", session.uid)
      .order("sequence_number", { ascending: true });
    if (eventsError) throw eventsError;

    const entry = scenario.stages.find((stage) => stage.isEntry);
    if (!entry) return fail("This simulation has no valid entry stage.", 409);
    let currentStageId: string = entry.id;
    let finalRiskScore = SIMULATION_STARTING_RISK;
    const acceptedDecisionByStage = new Map<string, string>();
    for (const event of events ?? []) {
      if (event.event_type !== "decision") continue;
      if (!event.stage_id || !event.option_id) {
        return fail("The saved decision path contains an incomplete choice.", 409);
      }

      // Network retries or rapid repeated taps can persist the same choice twice.
      // Treat an identical replay as idempotent; conflicting choices for one
      // stage remain invalid and cannot manipulate the server-verified path.
      const priorOptionId = acceptedDecisionByStage.get(event.stage_id);
      if (priorOptionId) {
        if (priorOptionId === event.option_id) continue;
        return fail("The saved decision path contains conflicting choices for one stage.", 409);
      }

      if (event.stage_id !== currentStageId) {
        return fail("The saved decision path could not be verified. Resume the simulation and continue from its current stage.", 409);
      }
      const stage = scenario.stages.find((item) => item.id === currentStageId);
      const option = stage?.options.find((item) => item.id === event.option_id);
      if (!stage || stage.type !== "decision" || !option?.nextStageId) {
        return fail("The saved decision path contains an invalid choice.", 409);
      }
      acceptedDecisionByStage.set(event.stage_id, event.option_id);
      const delta = typeof option.riskDelta === "number"
        ? option.riskDelta
        : option.isCorrect ? -12 : 18;
      finalRiskScore = applySimulationRiskDelta(finalRiskScore, delta);
      currentStageId = option.nextStageId;
    }
    const finalStage = scenario.stages.find((stage) => stage.id === currentStageId);
    if (!finalStage || finalStage.type !== "outcome") {
      return fail("Complete the scenario's decision path before claiming its completion reward.", 409);
    }

    const xpReward = rewardFor(scenario);
    const { data: completed, error: completionError } = await client.rpc("complete_cybertrust_pi_simulation_attempt", {
      p_pi_uid: session.uid,
      p_attempt_id: attempt.id,
      p_xp_reward: xpReward,
      p_final_risk_score: finalRiskScore,
      p_metadata: { scenarioSlug: scenario.slug, difficulty: scenario.difficulty, completionStageId: finalStage.id },
    });
    if (completionError) {
      const message = completionError.message || "";
      if (message.includes("not found")) return fail("Simulation attempt was not found.", 404);
      if (message.includes("not in progress")) return fail("This simulation attempt is no longer active.", 409);
      throw completionError;
    }

    // The atomic completion RPC owns XP/progress updates. Persist the terminal
    // stage separately so completed attempts reopen on their actual outcome.
    const { error: stageUpdateError } = await client.from("cybertrust_pi_simulation_attempts")
      .update({ current_stage_id: finalStage.id })
      .eq("id", attempt.id)
      .eq("pi_uid", session.uid)
      .eq("status", "completed");
    if (stageUpdateError) throw stageUpdateError;

    const publicPremiumBypass = attempt.metadata && typeof attempt.metadata === "object" && (attempt.metadata as Record<string, unknown>).publicPremiumBypass === true;
    if (attempt.scenario_category !== "cybertrust_adventure" && !publicPremiumBypass) {
      // Finalize only after the authoritative completion RPC succeeds. If this
      // write fails, the request returns retryable 503; the completed-attempt
      // branch above repairs it idempotently on the learner's next retry.
      await finalizeCybaKongFeatureUsage(client, {
        piUid: session.uid,
        feature: "simulation_scenarios",
        resourceKey: attempt.scenario_id,
        periodKey: "lifetime",
        outcome: "consume",
      });
    }

    const awardedXp = completed && typeof completed === "object" && typeof completed.xpAwarded === "number"
      ? completed.xpAwarded
      : xpReward;
    const firstScenarioCompletion = completed && typeof completed === "object"
      ? completed.firstScenarioCompletion === true
      : true;
    return NextResponse.json({
      completed: true,
      result: completed,
      xpAwarded: awardedXp,
      firstScenarioCompletion,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Simulations] Completion failed:", cause);
    return fail("We could not complete this simulation yet. Your saved attempt remains available; please retry.", 503);
  }
}
