import { NextRequest, NextResponse } from "next/server";
import { publicSimulationAdmin, publicSimulationUser, simulationFail, rejectCrossOrigin } from "@/lib/cybakong-public/simulation-api";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, { params }: { params: Promise<{ missionSlug: string }> }) {
  if (rejectCrossOrigin(request)) return simulationFail("Request origin was not accepted.", 403);
  const userId = publicSimulationUser(request);
  if (!userId) return simulationFail("Your CybaKong session has expired. Please sign in again.", 401);
  const { missionSlug } = await params;
  if (!missionSlug || missionSlug.length > 180 || !/^[a-z0-9-]+$/.test(missionSlug)) return simulationFail("The episode identifier is invalid.", 400);
  try {
    const db = publicSimulationAdmin();
    const { data: mission, error: missionError } = await db.from("challenge_missions")
      .select("id,slug,title,briefing,objective,mission_number,campaign_id,challenge_count,completion_xp,difficulty,active")
      .eq("slug", missionSlug).maybeSingle();
    if (missionError) throw missionError;
    if (!mission) return simulationFail("This episode is not available.", 404);

    const [{ data: campaign, error: campaignError }, { data: attempts, error: attemptsError }] = await Promise.all([
      db.from("challenge_campaigns").select("id,slug,title,theme,difficulty,active")
        .eq("id", mission.campaign_id).maybeSingle(),
      db.from("cybakong_public_adventure_attempts")
        .select("id,status,attempt_number").eq("user_id", userId).eq("mission_id", mission.id)
        .in("status", ["in_progress", "completed"]).order("attempt_number", { ascending: false }).limit(10),
    ]);
    if (campaignError) throw campaignError;
    if (attemptsError) throw attemptsError;
    const activeAttempt = (attempts ?? []).find((item) => item.status === "in_progress");
    const completedAttempt = activeAttempt ? null : (attempts ?? []).find((item) => item.status === "completed");
    if (mission.active !== true && !activeAttempt && !completedAttempt) return simulationFail("This episode is no longer available.", 404);
    if (!campaign || (campaign.active !== true && !completedAttempt)) return simulationFail("The episode campaign is not available.", 404);

    const { data: challengeRows, error: challengeError } = await db.from("challenge_definitions")
      .select("id,slug,title,description,challenge_type,difficulty,scenario_text,options,explanation,warning_signs,base_xp,bonus_xp,mission_order,time_limit_seconds,active")
      .eq("mission_id", mission.id).order("mission_order", { ascending: true });
    if (challengeError) throw challengeError;
    let challenges = (challengeRows ?? []).filter((item) => item.active === true);
    let responseMission = mission;
    let responseCampaign = campaign;
    if (completedAttempt) {
      const { data: snapshotEvent, error: snapshotError } = await db.from("cybakong_public_adventure_events")
        .select("payload").eq("attempt_id", completedAttempt.id).eq("user_id", userId).eq("event_key", "episode:snapshot").maybeSingle();
      if (snapshotError) throw snapshotError;
      const payload = snapshotEvent?.payload && typeof snapshotEvent.payload === "object" ? snapshotEvent.payload as Record<string, unknown> : {};
      const snapshot = payload.snapshot && typeof payload.snapshot === "object" ? payload.snapshot as Record<string, unknown> : null;
      if (snapshot && payload.source === "cybakong_public_adventure" && payload.mission_id === mission.id) {
        if (snapshot.mission && typeof snapshot.mission === "object") responseMission = snapshot.mission as typeof mission;
        if (snapshot.campaign && typeof snapshot.campaign === "object") responseCampaign = snapshot.campaign as typeof campaign;
        if (Array.isArray(snapshot.challenges)) challenges = snapshot.challenges as typeof challenges;
      }
    }
    const safeChallenges = challenges.map((challenge) => {
      const safe = { ...challenge, options: Array.isArray(challenge.options) ? challenge.options : [] } as Record<string, unknown>;
      delete safe.correct_choice_index;
      delete safe.branching_content;
      // Completed episodes may show their debrief; active episodes must not reveal it early.
      if (!completedAttempt) {
        delete safe.explanation;
        delete safe.warning_signs;
      }
      return safe;
    });
    return NextResponse.json({
      campaign: responseCampaign, mission: responseMission,
      completedAttempt: completedAttempt ? { id: completedAttempt.id, status: completedAttempt.status } : null,
      activeAttempt: activeAttempt ? { id: activeAttempt.id, status: activeAttempt.status } : null,
      challenges: safeChallenges,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong public Adventure] Episode load failed:", error);
    return simulationFail("We could not load this episode. Please try again.", 503);
  }
}
