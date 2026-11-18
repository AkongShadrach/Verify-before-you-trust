import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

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
    if (typeof payload.uid !== "string" || typeof payload.exp !== "number" ||
        payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CyberTrust activity storage is not configured.");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return jsonError("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  const params = request.nextUrl.searchParams;
  const rawLimit = Number(params.get("limit") ?? 25);
  const rawOffset = Number(params.get("offset") ?? 0);
  const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(50, Math.floor(rawLimit))) : 25;
  const offset = Number.isFinite(rawOffset) ? Math.max(0, Math.min(5000, Math.floor(rawOffset))) : 0;
  const fetchLimit = Math.min(5000, offset + limit);

  try {
    const client = admin();
    const [
      activityResult,
      personalResult,
      businessResult,
      simulationResult,
      matchResult,
      achievementResult,
      membershipResult,
      invitationResult,
    ] = await Promise.all([
      client.from("cybertrust_pi_activity")
        .select("id,activity_type,title,description,xp_earned,metadata,created_at")
        .eq("pi_uid", session.uid).order("created_at", { ascending: false }).limit(fetchLimit),
      client.from("cybertrust_pi_personal_security_attempts")
        .select("id,assessment_scope,domain_id,question_count,overall_score,completed_at")
        .eq("pi_uid", session.uid).order("completed_at", { ascending: false }).limit(fetchLimit),
      client.from("cybertrust_pi_business_security_attempts")
        .select("id,organisation_name,assessment_scope,domain_id,question_count,overall_score,completed_at")
        .eq("pi_uid", session.uid).order("completed_at", { ascending: false }).limit(fetchLimit),
      client.from("cybertrust_pi_simulation_attempts")
        .select("id,scenario_title,scenario_category,status,xp_awarded,attempt_number,started_at,completed_at,metadata")
        .eq("pi_uid", session.uid).order("last_activity_at", { ascending: false }).limit(fetchLimit),
      client.from("cybertrust_pi_competition_matches")
        .select("id,player_one_pi_uid,player_two_pi_uid,status,winner_pi_uid,created_at,completed_at")
        .or(`player_one_pi_uid.eq.${session.uid},player_two_pi_uid.eq.${session.uid}`)
        .order("created_at", { ascending: false }).limit(fetchLimit),
      client.from("cybertrust_pi_user_achievements")
        .select("achievement_id,earned_at,achievement:cybertrust_pi_achievements(id,title,description,xp_reward)")
        .eq("pi_uid", session.uid).order("earned_at", { ascending: false }).limit(fetchLimit),
      client.from("cybertrust_pi_competition_community_members")
        .select("community_id").eq("pi_uid", session.uid),
      client.from("cybertrust_pi_competition_invitations")
        .select("id,inviter_pi_uid,invitee_pi_uid,status,created_at,responded_at")
        .or(`inviter_pi_uid.eq.${session.uid},invitee_pi_uid.eq.${session.uid}`)
        .order("created_at", { ascending: false }).limit(fetchLimit),
    ]);

    for (const result of [activityResult, personalResult, businessResult, simulationResult, matchResult, achievementResult, membershipResult, invitationResult]) {
      if (result.error) throw result.error;
    }

    type ActivityRow = {
      id: string; activity_type: string; title: string; description: string | null;
      xp_earned: number; metadata?: Record<string, unknown> | null; created_at: string;
    };
    const rows: ActivityRow[] = (activityResult.data ?? []).map((item) => ({
      ...item, xp_earned: Math.max(0, Number(item.xp_earned) || 0),
    }));
    const activityByAttempt = new Set<string>();
    const simulationById = new Map<string, any>();
    for (const attempt of simulationResult.data ?? []) simulationById.set(attempt.id, attempt);

    // The simulation completion ledger also powers Adventure. Reclassify those
    // existing log entries using the authoritative attempt category, avoiding duplicates.
    for (const item of rows) {
      const attemptId = typeof item.metadata?.attempt_id === "string" ? item.metadata.attempt_id : "";
      if (!attemptId) continue;
      activityByAttempt.add(attemptId);
      const attempt = simulationById.get(attemptId);
      if (attempt?.scenario_category === "cybertrust_adventure") {
        item.activity_type = item.activity_type.includes("completed")
          ? "adventure_episode_completed" : "adventure_episode_activity";
        item.title = item.activity_type === "adventure_episode_completed"
          ? "Adventure episode completed" : item.title;
        item.description = attempt.scenario_title || item.description;
      }
    }

    // Add start/resume events when no canonical activity event already exists.
    for (const attempt of simulationResult.data ?? []) {
      if (activityByAttempt.has(attempt.id)) continue;
      const adventure = attempt.scenario_category === "cybertrust_adventure";
      const completed = attempt.status === "completed";
      rows.push({
        id: `attempt-ledger:${attempt.id}`,
        activity_type: adventure
          ? completed ? "adventure_episode_completed" : "adventure_episode_started"
          : completed ? "simulation_completed" : "simulation_started",
        title: adventure
          ? completed ? "Adventure episode completed" : "Adventure episode started"
          : completed ? "Simulation completed" : "Simulation started",
        description: attempt.scenario_title || "Cybersecurity scenario",
        xp_earned: completed ? Math.max(0, Number(attempt.xp_awarded) || 0) : 0,
        metadata: { attempt_id: attempt.id, attempt_number: attempt.attempt_number, status: attempt.status },
        created_at: completed ? attempt.completed_at || attempt.started_at : attempt.started_at,
      });
    }

    for (const attempt of personalResult.data ?? []) {
      rows.push({
        id: `personal-clinic:${attempt.id}`,
        activity_type: "personal_clinic_assessment",
        title: "Personal Security Clinic assessment completed",
        description: `${attempt.overall_score ?? "Unscored"}/100 · ${attempt.question_count} questions · ${attempt.assessment_scope === "domain" ? "domain assessment" : "full assessment"}`,
        xp_earned: 0,
        metadata: { assessment_id: attempt.id, domain_id: attempt.domain_id, score: attempt.overall_score },
        created_at: attempt.completed_at,
      });
    }

    for (const attempt of businessResult.data ?? []) {
      rows.push({
        id: `business-clinic:${attempt.id}`,
        activity_type: "business_clinic_assessment",
        title: "Business Security Clinic assessment completed",
        description: `${attempt.organisation_name} · ${attempt.overall_score ?? "Unscored"}/100 · ${attempt.question_count} questions · ${attempt.assessment_scope === "domain" ? "domain assessment" : "full assessment"}`,
        xp_earned: 0,
        metadata: { assessment_id: attempt.id, domain_id: attempt.domain_id, score: attempt.overall_score },
        created_at: attempt.completed_at,
      });
    }

    for (const invitation of invitationResult.data ?? []) {
      const sent = invitation.inviter_pi_uid === session.uid;
      rows.push({
        id: `competition-invitation:${invitation.id}`,
        activity_type: "competition_invitation",
        title: sent
          ? `Competition invitation ${invitation.status}`
          : `Competition invitation ${invitation.status}`,
        description: sent ? "You invited another CyberTrust Pioneer to compete." : "You received an invitation to a CyberTrust competition.",
        xp_earned: 0,
        metadata: { invitation_id: invitation.id, status: invitation.status, direction: sent ? "sent" : "received" },
        created_at: invitation.responded_at || invitation.created_at,
      });
    }

    for (const match of matchResult.data ?? []) {
      const isCompleted = match.status === "completed";
      const won = isCompleted && match.winner_pi_uid === session.uid;
      const lost = isCompleted && match.winner_pi_uid && match.winner_pi_uid !== session.uid;
      rows.push({
        id: `competition-match:${match.id}`,
        activity_type: isCompleted ? "competition_match_completed" : "competition_match",
        title: isCompleted ? (won ? "Competition match won" : lost ? "Competition match completed" : "Competition match ended in a draw") : "Competition match activity",
        description: isCompleted ? "Your individual CyberTrust competition result was recorded." : `Match status: ${match.status.replaceAll("_", " ")}`,
        xp_earned: 0,
        metadata: { match_id: match.id, status: match.status, outcome: won ? "win" : lost ? "loss" : isCompleted ? "draw" : null },
        created_at: match.completed_at || match.created_at,
      });
    }

    for (const earned of achievementResult.data ?? []) {
      const achievement = Array.isArray(earned.achievement) ? earned.achievement[0] : earned.achievement;
      if (!achievement) continue;
      const alreadyLogged = rows.some((item) =>
        item.activity_type.toLowerCase().includes("achievement") &&
        item.metadata?.achievement_id === earned.achievement_id
      );
      if (alreadyLogged) continue;
      rows.push({
        id: `achievement:${earned.achievement_id}`,
        activity_type: "achievement_earned",
        title: `Achievement unlocked: ${achievement.title}`,
        description: achievement.description || "You earned a CyberTrust achievement.",
        xp_earned: Math.max(0, Number(achievement.xp_reward) || 0),
        metadata: { achievement_id: earned.achievement_id },
        created_at: earned.earned_at,
      });
    }

    const communityIds = [...new Set((membershipResult.data ?? []).map((item) => item.community_id))];
    if (communityIds.length) {
      const { data: teamCompetitions, error: teamError } = await client
        .from("cybertrust_pi_intercommunity_competitions")
        .select("id,title,community_a_id,community_b_id,status,created_at,responded_at,starts_at,ends_at")
        .or(`community_a_id.in.(${communityIds.join(",")}),community_b_id.in.(${communityIds.join(",")})`)
        .order("created_at", { ascending: false }).limit(fetchLimit);
      if (teamError) throw teamError;
      for (const competition of teamCompetitions ?? []) {
        rows.push({
          id: `community-competition:${competition.id}`,
          activity_type: "community_competition",
          title: `Community competition: ${competition.title}`,
          description: `Inter-community competition · ${competition.status.replaceAll("_", " ")}`,
          xp_earned: 0,
          metadata: { competition_id: competition.id, status: competition.status, starts_at: competition.starts_at, ends_at: competition.ends_at },
          created_at: competition.responded_at || competition.created_at,
        });
      }
      const { data: communityEvents, error: eventError } = await client
        .from("cybertrust_pi_competition_community_events")
        .select("id,community_id,title,description,status,starts_at,ends_at,created_at,created_by_pi_uid")
        .or(`community_id.in.(${communityIds.join(",")}),created_by_pi_uid.eq.${session.uid}`)
        .order("created_at", { ascending: false }).limit(fetchLimit);
      if (eventError) throw eventError;
      const joinedEventIds = new Set<string>();
      const { data: eventParticipations, error: participationError } = await client
        .from("cybertrust_pi_competition_community_event_players")
        .select("event_id,joined_at")
        .eq("pi_uid", session.uid).order("joined_at", { ascending: false }).limit(fetchLimit);
      if (participationError) throw participationError;
      for (const event of communityEvents ?? []) {
        const joined = (eventParticipations ?? []).find((item) => item.event_id === event.id);
        const createdByUser = event.created_by_pi_uid === session.uid;
        if (!joined && !createdByUser) continue;
        joinedEventIds.add(event.id);
        rows.push({
          id: `community-event:${event.id}`,
          activity_type: "community_competition_event",
          title: `Community event: ${event.title}`,
          description: event.description || `Community competition · ${event.status.replaceAll("_", " ")}`,
          xp_earned: 0,
          metadata: { event_id: event.id, status: event.status, starts_at: event.starts_at, ends_at: event.ends_at },
          created_at: joined?.joined_at || event.created_at,
        });
      }
    }

    const unique = new Map<string, ActivityRow>();
    for (const item of rows) {
      if (!item.created_at || Number.isNaN(new Date(item.created_at).getTime())) continue;
      unique.set(item.id, item);
    }
    const ordered = [...unique.values()].sort((a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    const activities = ordered.slice(offset, offset + limit);
    const total = ordered.length;
    return NextResponse.json({
      activities,
      pagination: { limit, offset, total, hasMore: offset + activities.length < total },
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Pi Activity] History read failed:", cause);
    return jsonError("Your activity history is temporarily unavailable. Please try again.", 503);
  }
}
