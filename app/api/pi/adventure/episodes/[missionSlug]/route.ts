import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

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
    if (
      typeof payload.uid !== "string" ||
      typeof payload.username !== "string" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) return null;
    return payload;
  } catch {
    return null;
  }
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Pi Adventure storage is not configured.");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

function fail(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ missionSlug: string }> },
) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return fail("Request origin was not accepted.", 403);
  }

  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);

  const { missionSlug } = await params;
  if (!missionSlug || missionSlug.length > 180 || !/^[a-z0-9-]+$/.test(missionSlug)) {
    return fail("The episode identifier is invalid.", 400);
  }

  try {
    const client = admin();
    const [{ data: profile, error: profileError }, { data: mission, error: missionError }] =
      await Promise.all([
        client.from("cybertrust_pi_profiles")
          .select("pi_uid")
          .eq("pi_uid", session.uid)
          .maybeSingle(),
        client.from("challenge_missions")
          .select("id,slug,title,briefing,objective,mission_number,campaign_id,challenge_count,completion_xp,difficulty,active")
          .eq("slug", missionSlug)
          .maybeSingle(),
      ]);

    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Sign in again.", 403);
    if (missionError) throw missionError;
    if (!mission) return fail("This episode is not available.", 404);

    // An unfinished replay takes precedence over older completed history.
    // Otherwise a player who has completed an episode once would be sent back
    // to the old read-only report immediately after starting a fresh replay.
    const { data: activeAttempts, error: activeError } = await client
      .from("cybertrust_pi_simulation_attempts")
      .select("id,scenario_id,scenario_category,metadata")
      .eq("pi_uid", session.uid)
      .eq("scenario_id", `adventure:${mission.id}`)
      .eq("scenario_category", "cybertrust_adventure")
      .eq("status", "in_progress")
      .order("attempt_number", { ascending: false })
      .limit(10);
    if (activeError) throw activeError;
    const ownedActive = (activeAttempts || []).find((item) => {
      const metadata = item.metadata && typeof item.metadata === "object"
        ? item.metadata as Record<string, unknown> : {};
      return metadata.source === "cybertrust_adventure" && metadata.mission_id === mission.id;
    });
    let completedAttempt: { id: string; status: string } | null = null;
    if (!ownedActive) {
      const { data: historicalAttempts, error: historicalError } = await client
        .from("cybertrust_pi_simulation_attempts")
        .select("id,status,scenario_id,scenario_category,metadata")
        .eq("pi_uid", session.uid)
        .eq("scenario_id", `adventure:${mission.id}`)
        .eq("scenario_category", "cybertrust_adventure")
        .eq("status", "completed")
        .order("attempt_number", { ascending: false })
        .limit(10);
      if (historicalError) throw historicalError;
      const ownedCompleted = (historicalAttempts || []).find((item) => {
        const metadata = item.metadata && typeof item.metadata === "object"
          ? item.metadata as Record<string, unknown> : {};
        return metadata.source === "cybertrust_adventure" && metadata.mission_id === mission.id;
      });
      if (ownedCompleted) completedAttempt = { id: ownedCompleted.id, status: ownedCompleted.status };
    }
    if (mission.active !== true && !completedAttempt && !ownedActive) {
      return fail("This episode is no longer available.", 404);
    }

    const [{ data: campaign, error: campaignError }, { data: challengeRows, error: challengesError }] =
      await Promise.all([
        client.from("challenge_campaigns")
          .select("id,slug,title,theme,difficulty,active")
          .eq("id", mission.campaign_id)
          .maybeSingle(),
        client.from("challenge_definitions")
          .select("id,slug,title,description,challenge_type,difficulty,scenario_text,options,explanation,warning_signs,base_xp,bonus_xp,mission_order,time_limit_seconds,active")
          .eq("mission_id", mission.id)
          .order("mission_order", { ascending: true }),
      ]);

    if (campaignError) throw campaignError;
    if (challengesError) throw challengesError;
    const isHistoricalView = Boolean(completedAttempt) && (mission.active !== true || campaign?.active !== true);
    if (!campaign || (campaign.active !== true && !completedAttempt)) {
      return fail("The episode campaign is not available.", 404);
    }
    const challenges = isHistoricalView
      ? (challengeRows || [])
      : (challengeRows || []).filter((item) => item.active === true);

    const safeChallenges = (challenges ?? []).map((challenge) => {
      const safeChallenge = { ...challenge, options: Array.isArray(challenge.options) ? challenge.options : [] } as Record<string, unknown>;
      delete safeChallenge.correct_choice_index;
      delete safeChallenge.branching_content;
      return safeChallenge;
    });
    let responseMission = mission;
    let responseCampaign = campaign;
    let responseChallenges = safeChallenges;
    if (completedAttempt) {
      const { data: snapshotEvent, error: snapshotError } = await client.from("cybertrust_pi_simulation_events")
        .select("payload").eq("attempt_id", completedAttempt.id).eq("event_key", "episode:snapshot").maybeSingle();
      if (snapshotError) throw snapshotError;
      const snapshotPayload = snapshotEvent?.payload && typeof snapshotEvent.payload === "object"
        ? snapshotEvent.payload as Record<string, unknown> : {};
      const snapshot = snapshotPayload.snapshot && typeof snapshotPayload.snapshot === "object"
        ? snapshotPayload.snapshot as Record<string, unknown> : null;
      if (snapshot && snapshotPayload.source === "cybertrust_adventure" && snapshotPayload.mission_id === mission.id) {
        if (snapshot.mission && typeof snapshot.mission === "object") responseMission = snapshot.mission as typeof mission;
        if (snapshot.campaign && typeof snapshot.campaign === "object") responseCampaign = snapshot.campaign as typeof campaign;
        if (Array.isArray(snapshot.challenges)) {
          responseChallenges = snapshot.challenges.map((challenge) => {
            const safeChallenge = { ...(challenge as Record<string, unknown>) };
            delete safeChallenge.correct_choice_index;
            delete safeChallenge.branching_content;
            return safeChallenge;
          }) as typeof safeChallenges;
        }
      }
    }

    return NextResponse.json(
      {
        pioneer: { uid: session.uid, username: session.username },
        campaign: responseCampaign,
        mission: responseMission,
        completedAttempt,
        challenges: responseChallenges,
      },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (cause) {
    console.error("[Pi Adventure] Episode load failed:", cause);
    return fail("We could not load this episode. Please try again.", 503);
  }
}
