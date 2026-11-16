import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getAdventureBranch } from "@/lib/pi-adventure/branching-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE_NAME = "cybertrust_pi_session";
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

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Pi Adventure storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);

  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide a valid episode request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide a valid episode request.", 400);
  const input = body as Record<string, unknown>;
  const missionSlug = input.missionSlug;
  const retry = input.retry === true;
  if (input.retry !== undefined && typeof input.retry !== "boolean") return fail("The retry flag is invalid.", 400);
  const retryChallengeIds = input.retryChallengeIds;
  if (retryChallengeIds !== undefined && (!retry || !Array.isArray(retryChallengeIds) ||
    retryChallengeIds.length < 1 || retryChallengeIds.length > 100 ||
    retryChallengeIds.some((id) => typeof id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) ||
    new Set(retryChallengeIds).size !== retryChallengeIds.length)) {
    return fail("The missed challenge selection is invalid.", 400);
  }
  if (typeof missionSlug !== "string" || !/^[a-z0-9-]{1,180}$/.test(missionSlug)) {
    return fail("The episode identifier is invalid.", 400);
  }

  try {
    const client = admin();
    const [{ data: profile, error: profileError }, { data: mission, error: missionError }] = await Promise.all([
      client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid", session.uid).maybeSingle(),
      client.from("challenge_missions")
        .select("id,slug,title,briefing,objective,mission_number,campaign_id,challenge_count,completion_xp,difficulty")
        .eq("slug", missionSlug).eq("active", true).maybeSingle(),
    ]);
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Sign in again.", 403);
    if (missionError) throw missionError;
    if (!mission) return fail("This episode is not available.", 404);

    const { data: campaign, error: campaignError } = await client.from("challenge_campaigns")
      .select("id,slug,title,theme,difficulty")
      .eq("id", mission.campaign_id).eq("active", true).maybeSingle();
    if (campaignError) throw campaignError;
    if (!campaign) return fail("The episode campaign is not available.", 404);

    const { data: challengeRows, error: challengeError } = await client.from("challenge_definitions")
      .select("id,slug,title,description,challenge_type,difficulty,scenario_text,options,correct_choice_index,explanation,warning_signs,base_xp,bonus_xp,mission_order,time_limit_seconds")
      .eq("mission_id", mission.id).eq("active", true)
      .order("mission_order", { ascending: true });
    if (challengeError) throw challengeError;
    if (!challengeRows?.length) return fail("This episode is not ready to play yet.", 409);
    let episodeChallengeRows = challengeRows;
    if (Array.isArray(retryChallengeIds)) {
      const requestedIds = new Set(retryChallengeIds as string[]);
      const matchedRows = challengeRows.filter((challenge) => requestedIds.has(challenge.id));
      if (matchedRows.length !== requestedIds.size) {
        return fail("One or more missed challenges do not belong to this episode.", 400);
      }
      episodeChallengeRows = matchedRows;
    }

    const scenarioId = `adventure:${mission.id}`;
    if (retry) {
      const { data: completedAttempt, error: completedError } = await client.from("cybertrust_pi_simulation_attempts")
        .select("id,status,attempt_number").eq("pi_uid", session.uid).eq("scenario_id", scenarioId)
        .eq("scenario_category", "cybertrust_adventure").eq("status", "completed")
        .order("attempt_number", { ascending: false }).limit(1).maybeSingle();
      if (completedError) throw completedError;
      if (!completedAttempt) return fail("Complete this episode once before starting a replay.", 409);
      const { data: activeAttempt, error: activeError } = await client.from("cybertrust_pi_simulation_attempts")
        .select("id").eq("pi_uid", session.uid).eq("scenario_id", scenarioId)
        .eq("scenario_category", "cybertrust_adventure").eq("status", "in_progress").limit(1).maybeSingle();
      if (activeError) throw activeError;
      if (activeAttempt) return fail("An unfinished attempt already exists. Resume it before starting a replay.", 409);
    }
    const { data: started, error: startError } = await client.rpc("start_cybertrust_pi_simulation_attempt", {
      p_pi_uid: session.uid,
      p_scenario_id: scenarioId,
      p_scenario_slug: `adventure-${mission.slug}`,
      p_scenario_title: mission.title,
      p_scenario_category: "cybertrust_adventure",
      p_metadata: {
        source: "cybertrust_adventure",
        mission_id: mission.id,
        mission_slug: mission.slug,
        campaign_id: campaign.id,
        retry_only: Array.isArray(retryChallengeIds),
      },
      p_force_new: retry,
    });
    if (startError) throw startError;

    const attempt = started && typeof started === "object" && "attempt" in started ? started.attempt : null;
    if (!attempt || typeof attempt !== "object" || !("id" in attempt) || !("status" in attempt)) {
      throw new Error("Adventure attempt response was incomplete.");
    }

    const evidenceCapacity = episodeChallengeRows.reduce((total, challenge) => {
      const controlled = getAdventureBranch(challenge.slug || "", true);
      const exposed = getAdventureBranch(challenge.slug || "", false);
      return total + Math.max(controlled?.followUpEvidence.length || 0, exposed?.followUpEvidence.length || 0);
    }, 0);
    const currentSnapshot = {
      version: 1,
      capturedAt: new Date().toISOString(),
      rules: {
        completionXp: Array.isArray(retryChallengeIds) ? 0 : mission.completion_xp,
        risk: { initial: 30, correctDelta: -8, incorrectDelta: 15, minimum: 0, maximum: 100 },
        investigationScore: {
          weights: { decisionQuality: 50, evidenceCollection: 30, investigationDiscipline: 10, riskContainment: 10 },
          evidenceCapacity,
          gradeThresholds: { strong: 70, developing: 45 },
          excellent: { allDecisionsCorrect: true, evidenceCollectionRatio: 0.75, maximumFinalRisk: 30 },
        },
      },
      campaign,
      mission,
      challenges: episodeChallengeRows.map((challenge) => ({
        ...challenge,
        options: Array.isArray(challenge.options) ? challenge.options : [],
        branching_content: {
          controlled: getAdventureBranch(challenge.slug || "", true),
          exposed: getAdventureBranch(challenge.slug || "", false),
        },
      })),
    };
    // The unique event key makes the first snapshot immutable when an attempt is resumed.
    const { error: snapshotError } = await client.rpc("record_cybertrust_pi_simulation_event", {
      p_pi_uid: session.uid,
      p_attempt_id: String((attempt as Record<string, unknown>).id),
      p_event_key: "episode:snapshot",
      p_event_type: "resume_marker",
      p_stage_id: mission.slug,
      p_option_id: null,
      p_payload: { source: "cybertrust_adventure", mission_id: mission.id, snapshot: currentSnapshot },
    });
    if (snapshotError) throw snapshotError;
    const { data: snapshotEvent, error: snapshotReadError } = await client.from("cybertrust_pi_simulation_events")
      .select("payload").eq("attempt_id", String((attempt as Record<string, unknown>).id))
      .eq("event_key", "episode:snapshot").maybeSingle();
    if (snapshotReadError) throw snapshotReadError;
    const savedPayload = snapshotEvent?.payload && typeof snapshotEvent.payload === "object"
      ? snapshotEvent.payload as Record<string, unknown> : {};
    const savedSnapshot = savedPayload.snapshot && typeof savedPayload.snapshot === "object"
      ? savedPayload.snapshot as Record<string, unknown> : currentSnapshot;
    return NextResponse.json({
      attempt,
      resumed: Boolean(started && typeof started === "object" && "resumed" in started && started.resumed),
      campaign: savedSnapshot.campaign || campaign,
      mission: savedSnapshot.mission || mission,
      challenges: (Array.isArray(savedSnapshot.challenges) ? savedSnapshot.challenges : currentSnapshot.challenges)
        .map((challenge) => {
          const publicChallenge = { ...(challenge as Record<string, unknown>) };
          delete publicChallenge.correct_choice_index;
          delete publicChallenge.branching_content;
          return publicChallenge;
        }),
    }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
  } catch (cause) {
    console.error("[Pi Adventure] Attempt start failed:", cause);
    return fail("We could not start this episode. Please try again.", 503);
  }
}
