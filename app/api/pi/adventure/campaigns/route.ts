import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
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
    if (typeof payload.uid !== "string" || typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch { return null; }
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Adventure storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  try {
    const client = admin();
    const [{ data: profile, error: profileError }, { data: campaigns, error: campaignError }] = await Promise.all([
      client.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid", session.uid).maybeSingle(),
      client.from("challenge_campaigns")
        .select("id,slug,title,subtitle,description,theme,difficulty,cover_icon,completion_xp,region,sort_order")
        .eq("active", true).order("sort_order", { ascending: true }),
    ]);
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Please sign in again.", 403);
    if (campaignError) throw campaignError;

    const campaignIds = (campaigns ?? []).map((campaign) => campaign.id);
    const { data: episodes, error: episodeError } = campaignIds.length
      ? await client.from("challenge_missions")
          .select("id,campaign_id,slug,mission_number,title,briefing,objective,difficulty,challenge_count,completion_xp,sort_order")
          .eq("active", true).in("campaign_id", campaignIds)
          .order("sort_order", { ascending: true })
      : { data: [], error: null };
    if (episodeError) throw episodeError;

    const missionIds = (episodes ?? []).map((episode) => episode.id);
    const { data: attempts, error: attemptsError } = missionIds.length
      ? await client.from("cybertrust_pi_simulation_attempts")
          .select("id,scenario_id,status,metadata,xp_awarded,started_at,last_activity_at,completed_at")
          .eq("pi_uid", session.uid).eq("scenario_category", "cybertrust_adventure")
      : { data: [], error: null };
    if (attemptsError) throw attemptsError;

    const attemptByMission = new Map<string, { status: string; xp: number; attemptId: string; updatedAt: string }>();
    for (const attempt of attempts ?? []) {
      const metadata = attempt.metadata && typeof attempt.metadata === "object"
        ? attempt.metadata as Record<string, unknown> : {};
      const missionId = metadata.mission_id;
      if (metadata.source !== "cybertrust_adventure" || typeof missionId !== "string" ||
        attempt.scenario_id !== `adventure:${missionId}` || !missionIds.includes(missionId)) continue;
      const previous = attemptByMission.get(missionId);
      if (!previous || (attempt.status === "completed" && previous.status !== "completed") ||
        (attempt.status === previous.status && String(attempt.last_activity_at || attempt.completed_at || attempt.started_at || "") > previous.updatedAt)) {
        attemptByMission.set(missionId, {
          status: attempt.status,
          xp: Number(attempt.xp_awarded || 0),
          attemptId: attempt.id,
          updatedAt: String(attempt.last_activity_at || attempt.completed_at || attempt.started_at || ""),
        });
      }
    }
    const grouped = (campaigns ?? []).map((campaign) => ({
      ...campaign,
      episodes: (episodes ?? []).filter((episode) => episode.campaign_id === campaign.id).map((episode) => {
        const saved = attemptByMission.get(episode.id);
        return {
          ...episode,
          progress: {
            status: saved?.status === "completed" ? "completed" : saved?.status === "in_progress" ? "in_progress" : "available",
            xp_earned: saved?.xp ?? 0,
            attempt_id: saved?.attemptId ?? null,
          },
        };
      }),
    }));
    return NextResponse.json({
      campaigns: grouped,
      totals: {
        campaigns: grouped.length,
        episodes: (episodes ?? []).length,
        challenges: (episodes ?? []).reduce((sum, episode) => sum + (episode.challenge_count ?? 0), 0),
        completedEpisodes: [...attemptByMission.values()].filter((item) => item.status === "completed").length,
        totalXp: [...attemptByMission.values()].filter((item) => item.status === "completed").reduce((sum, item) => sum + item.xp, 0),
      },
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[CyberTrust Adventure] Campaign load failed:", error);
    return fail("We could not load the Adventure story library. Please try again.", 503);
  }
}
