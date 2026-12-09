import { NextRequest, NextResponse } from "next/server";
import { getAdventureBranch } from "@/lib/pi-adventure/branching-content";
import {
  publicSimulationAdmin, publicSimulationUser, simulationFail,
  validSimulationText, rejectCrossOrigin,
} from "@/lib/cybakong-public/simulation-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const userId = publicSimulationUser(request);
  if (!userId) return simulationFail("Your CybaKong session has expired. Please sign in again.", 401);
  const rawLimit = Number(request.nextUrl.searchParams.get("limit") ?? "30");
  const limit = Number.isInteger(rawLimit) ? Math.max(1, Math.min(200, rawLimit)) : 30;
  const missionId = request.nextUrl.searchParams.get("missionId");
  if (missionId !== null && !validSimulationText(missionId, 64)) {
    return simulationFail("The episode identifier is invalid.", 400);
  }
  try {
    const db = publicSimulationAdmin();
    let query = db.from("cybakong_public_adventure_attempts")
      .select("id,mission_id,campaign_id,attempt_number,status,xp_awarded,started_at,last_activity_at,completed_at")
      .eq("user_id", userId);
    if (missionId) query = query.eq("mission_id", missionId);
    const { data, error } = await query.order("started_at", { ascending: false }).limit(limit);
    if (error) throw error;
    return NextResponse.json({ attempts: data ?? [] }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong public Adventure] Attempt history failed:", error);
    return simulationFail("We could not load your Adventure history. Please try again.", 503);
  }
}

export async function POST(request: NextRequest) {
  if (rejectCrossOrigin(request)) return simulationFail("Request origin was not accepted.", 403);
  const userId = publicSimulationUser(request);
  if (!userId) return simulationFail("Your CybaKong session has expired. Please sign in again.", 401);

  let body: unknown;
  try { body = await request.json(); } catch { return simulationFail("Provide a valid episode request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return simulationFail("Provide a valid episode request.", 400);
  const input = body as Record<string, unknown>;
  if (!validSimulationText(input.missionSlug, 180) || !/^[a-z0-9-]+$/.test(input.missionSlug.trim())) {
    return simulationFail("The episode identifier is invalid.", 400);
  }
  if (input.retry !== undefined && typeof input.retry !== "boolean") return simulationFail("The retry flag is invalid.", 400);
  if (input.retryChallengeIds !== undefined && (!Array.isArray(input.retryChallengeIds) ||
      input.retryChallengeIds.length < 1 || input.retryChallengeIds.length > 100 ||
      input.retryChallengeIds.some((id) => typeof id !== "string" ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) ||
      new Set(input.retryChallengeIds).size !== input.retryChallengeIds.length)) {
    return simulationFail("The missed challenge selection is invalid.", 400);
  }

  try {
    const db = publicSimulationAdmin();
    const { data: mission, error: missionError } = await db.from("challenge_missions")
      .select("id,slug,title,briefing,objective,mission_number,campaign_id,challenge_count,completion_xp,difficulty,active")
      .eq("slug", input.missionSlug.trim()).eq("active", true).maybeSingle();
    if (missionError) throw missionError;
    if (!mission) return simulationFail("This episode is not available.", 404);

    const [{ data: campaign, error: campaignError }, { data: challengeRows, error: challengeError }] = await Promise.all([
      db.from("challenge_campaigns").select("id,slug,title,theme,difficulty,active")
        .eq("id", mission.campaign_id).eq("active", true).maybeSingle(),
      db.from("challenge_definitions")
        .select("id,slug,title,description,challenge_type,difficulty,scenario_text,options,correct_choice_index,explanation,warning_signs,base_xp,bonus_xp,mission_order,time_limit_seconds,active")
        .eq("mission_id", mission.id).eq("active", true).order("mission_order", { ascending: true }),
    ]);
    if (campaignError) throw campaignError;
    if (challengeError) throw challengeError;
    if (!campaign) return simulationFail("The episode campaign is not available.", 404);
    if (!challengeRows?.length) return simulationFail("This episode is not ready to play yet.", 409);

    let selectedChallenges = challengeRows;
    if (Array.isArray(input.retryChallengeIds)) {
      const requested = new Set(input.retryChallengeIds as string[]);
      selectedChallenges = challengeRows.filter((challenge) => requested.has(challenge.id));
      if (selectedChallenges.length !== requested.size) return simulationFail("One or more missed challenges do not belong to this episode.", 400);
    }

    const { data: started, error: startError } = await db.rpc("start_cybakong_public_adventure_attempt", {
      p_user_id: userId, p_mission_id: mission.id, p_campaign_id: campaign.id,
      p_metadata: { source: "cybakong_public_adventure", mission_slug: mission.slug, retry_only: Array.isArray(input.retryChallengeIds) },
    });
    if (startError) {
      if (startError.message.includes("not available")) return simulationFail("This episode is no longer available.", 404);
      throw startError;
    }
    const attempt = started && typeof started === "object" && "attempt" in started ? started.attempt : null;
    if (!attempt || typeof attempt !== "object" || !("id" in attempt)) throw new Error("Adventure attempt response was incomplete.");

    const evidenceCapacity = selectedChallenges.reduce((total, challenge) => {
      const controlled = getAdventureBranch(challenge.slug || "", true);
      const exposed = getAdventureBranch(challenge.slug || "", false);
      return total + Math.max(controlled?.followUpEvidence.length || 0, exposed?.followUpEvidence.length || 0);
    }, 0);
    const snapshot = {
      version: 1, capturedAt: new Date().toISOString(),
      rules: {
        completionXp: Array.isArray(input.retryChallengeIds) ? 0 : mission.completion_xp,
        risk: { initial: 30, correctDelta: -8, incorrectDelta: 15, minimum: 0, maximum: 100 },
        investigationScore: {
          weights: { decisionQuality: 50, evidenceCollection: 30, investigationDiscipline: 10, riskContainment: 10 },
          evidenceCapacity, gradeThresholds: { strong: 70, developing: 45 },
          excellent: { allDecisionsCorrect: true, evidenceCollectionRatio: 0.75, maximumFinalRisk: 30 },
        },
      },
      campaign, mission,
      challenges: selectedChallenges.map((challenge) => ({
        ...challenge, options: Array.isArray(challenge.options) ? challenge.options : [],
        branching_content: {
          controlled: getAdventureBranch(challenge.slug || "", true),
          exposed: getAdventureBranch(challenge.slug || "", false),
        },
      })),
    };

    const { error: snapshotError } = await db.rpc("record_cybakong_public_adventure_event", {
      p_user_id: userId, p_attempt_id: String((attempt as Record<string, unknown>).id),
      p_event_key: "episode:snapshot", p_event_type: "resume_marker",
      p_stage_id: mission.slug, p_option_id: null,
      p_payload: { source: "cybakong_public_adventure", mission_id: mission.id, snapshot },
    });
    if (snapshotError) throw snapshotError;
    const { data: savedEvent, error: savedError } = await db.from("cybakong_public_adventure_events")
      .select("payload").eq("attempt_id", String((attempt as Record<string, unknown>).id))
      .eq("user_id", userId).eq("event_key", "episode:snapshot").maybeSingle();
    if (savedError) throw savedError;
    const savedPayload = savedEvent?.payload && typeof savedEvent.payload === "object" ? savedEvent.payload as Record<string, unknown> : {};
    const savedSnapshot = savedPayload.snapshot && typeof savedPayload.snapshot === "object" ? savedPayload.snapshot as Record<string, unknown> : snapshot;

    return NextResponse.json({
      attempt, resumed: Boolean(started && typeof started === "object" && started.resumed),
      campaign: savedSnapshot.campaign || campaign, mission: savedSnapshot.mission || mission,
      challenges: (Array.isArray(savedSnapshot.challenges) ? savedSnapshot.challenges : snapshot.challenges).map((item) => {
        const safe = { ...(item as Record<string, unknown>) };
        delete safe.correct_choice_index;
        delete safe.branching_content;
        // Keep answer explanations and warning signs server-side until the player submits.
        delete safe.explanation;
        delete safe.warning_signs;
        return safe;
      }),
    }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong public Adventure] Attempt start failed:", error);
    return simulationFail("We could not start this episode. Please try again.", 503);
  }
}
