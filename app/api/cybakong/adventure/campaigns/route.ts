import { NextRequest, NextResponse } from "next/server";
import {
  publicSimulationAdmin,
  publicSimulationUser,
  simulationFail,
} from "@/lib/cybakong-public/simulation-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const userId = publicSimulationUser(request);
  if (!userId) return simulationFail("Your CybaKong session has expired. Please sign in again.", 401);

  try {
    const db = publicSimulationAdmin();
    const { data: campaigns, error: campaignError } = await db
      .from("challenge_campaigns")
      .select("id,slug,title,subtitle,description,theme,difficulty,cover_icon,completion_xp,region,sort_order")
      .eq("active", true)
      .order("sort_order", { ascending: true });
    if (campaignError) throw campaignError;

    const campaignIds = (campaigns ?? []).map((campaign) => campaign.id);
    const { data: episodes, error: episodeError } = campaignIds.length
      ? await db.from("challenge_missions")
          .select("id,campaign_id,slug,mission_number,title,briefing,objective,difficulty,challenge_count,completion_xp,sort_order")
          .eq("active", true).in("campaign_id", campaignIds)
          .order("sort_order", { ascending: true })
      : { data: [], error: null };
    if (episodeError) throw episodeError;

    const missionIds = (episodes ?? []).map((episode) => episode.id);
    const { data: attempts, error: attemptsError } = missionIds.length
      ? await db.from("cybakong_public_adventure_attempts")
          .select("id,mission_id,status,xp_awarded,attempt_number,started_at,last_activity_at,completed_at")
          .eq("user_id", userId).in("mission_id", missionIds)
      : { data: [], error: null };
    if (attemptsError) throw attemptsError;

    const latestByMission = new Map<string, {
      id: string; status: string; xp: number; updatedAt: string; attemptNumber: number;
    }>();
    for (const attempt of attempts ?? []) {
      const previous = latestByMission.get(attempt.mission_id);
      const updatedAt = String(attempt.last_activity_at || attempt.completed_at || attempt.started_at || "");
      if (!previous || Number(attempt.attempt_number) > previous.attemptNumber ||
          (Number(attempt.attempt_number) === previous.attemptNumber && updatedAt > previous.updatedAt)) {
        latestByMission.set(attempt.mission_id, {
          id: attempt.id,
          status: attempt.status,
          xp: Number(attempt.xp_awarded || 0),
          updatedAt,
          attemptNumber: Number(attempt.attempt_number),
        });
      }
    }

    const grouped = (campaigns ?? []).map((campaign) => ({
      ...campaign,
      episodes: (episodes ?? []).filter((episode) => episode.campaign_id === campaign.id).map((episode) => {
        const saved = latestByMission.get(episode.id);
        const completed = (attempts ?? []).some((attempt) =>
          attempt.mission_id === episode.id && attempt.status === "completed"
        );
        return {
          ...episode,
          progress: {
            status: completed ? "completed" : saved?.status === "in_progress" ? "in_progress" : "available",
            xp_earned: (attempts ?? []).filter((attempt) =>
              attempt.mission_id === episode.id && attempt.status === "completed"
            ).reduce((sum, attempt) => sum + Number(attempt.xp_awarded || 0), 0),
            attempt_id: saved?.id ?? null,
          },
        };
      }),
    }));

    const completedMissionIds = new Set((attempts ?? [])
      .filter((attempt) => attempt.status === "completed").map((attempt) => attempt.mission_id));
    const completedXp = (attempts ?? []).reduce((sum, attempt) =>
      sum + (attempt.status === "completed" ? Number(attempt.xp_awarded || 0) : 0), 0);

    return NextResponse.json({
      campaigns: grouped,
      totals: {
        campaigns: grouped.length,
        episodes: (episodes ?? []).length,
        challenges: (episodes ?? []).reduce((sum, episode) => sum + Number(episode.challenge_count || 0), 0),
        completedEpisodes: completedMissionIds.size,
        totalXp: completedXp,
      },
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong public Adventure] Campaign load failed:", error);
    return simulationFail("We could not load the Adventure story library. Please try again.", 503);
  }
}
