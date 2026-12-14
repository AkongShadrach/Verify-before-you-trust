import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Public learner progress storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

export async function GET() {
  const auth = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await auth.auth.getUser();
  if (authError || !user) return json({ error: "Sign in to view your learning progress." }, 401);

  try {
    const db = admin();
    const [progressResult, legacyProgressResult, lessonsResult, simulationsResult, legacySimulationsResult, adventureAttemptsResult, clinicResult, xpResult, earnedResult] = await Promise.all([
      db.from("cybakong_public_progress").select("total_xp,current_level,lessons_started,lessons_completed,simulations_started,simulations_completed,assessments_completed,current_streak,longest_streak,last_activity_at,created_at,updated_at").eq("user_id", user.id).maybeSingle(),
      db.from("cybertrust_pi_progress").select("total_xp,current_level,current_streak,longest_streak,last_activity_at").eq("pi_uid", "public:" + user.id).maybeSingle(),
      db.from("cybakong_public_lesson_progress").select("lesson_id,module_slug,status,started_at,completed_at,updated_at").eq("user_id", user.id).order("updated_at", { ascending: false }),
      db.from("cybakong_public_simulation_attempts").select("id,scenario_id,scenario_category,status,score,xp_awarded,started_at,completed_at,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(100),
      db.from("cybertrust_pi_simulation_attempts").select("id,scenario_id,scenario_category,status,xp_awarded,started_at,completed_at").eq("pi_uid", "public:" + user.id).order("started_at", { ascending: false }).limit(100),
      db.from("cybertrust_pi_simulation_attempts").select("scenario_id,metadata").eq("pi_uid", "public:" + user.id).eq("scenario_category", "cybertrust_adventure").eq("status", "completed"),
      db.from("cybakong_public_clinic_assessments").select("id,assessment_type,domain_title,overall_score,risk_level,completed_at").eq("user_id", user.id).order("completed_at", { ascending: false }).limit(30),
      db.from("cybakong_public_xp_events").select("id,source_type,source_id,xp_delta,metadata,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(12),
      db.from("cybakong_public_achievements").select("achievement_key,earned_at,achievement:cybakong_public_achievement_catalog(achievement_key,title,description,category,icon_key,xp_reward)").eq("user_id", user.id).order("earned_at", { ascending: false }),
    ]);
    for (const result of [progressResult, legacyProgressResult, lessonsResult, simulationsResult, legacySimulationsResult, adventureAttemptsResult, clinicResult, xpResult, earnedResult]) {
      if (result.error) throw result.error;
    }

    const progress = progressResult.data;
    const legacyProgress = legacyProgressResult.data;
    const lessons = lessonsResult.data ?? [];
    const publicSimulations = simulationsResult.data ?? [];
    const legacySimulations = legacySimulationsResult.data ?? [];
    const completedAdventureEpisodes = new Set(
      (adventureAttemptsResult.data ?? [])
        .filter((attempt) => {
          const metadata = attempt.metadata && typeof attempt.metadata === "object"
            ? attempt.metadata as Record<string, unknown>
            : {};
          return metadata.source === "cybertrust_adventure" &&
            typeof metadata.mission_id === "string";
        })
        .map((attempt) => attempt.scenario_id)
    );
    // Public Academy writes to the public learner ledger; Simulation Lab still
    // uses the compatible Pi-UID ledger for public accounts. Merge by scenario
    // ID so retries and duplicate storage never inflate learner totals.
    const simulationRows = [...publicSimulations, ...legacySimulations]
      .filter((item) => item.scenario_category !== "cybertrust_adventure");
    const simulations = Array.from(
      new Map(simulationRows.map((item) => [item.scenario_id, item])).values()
    );
    const completedScenarioIds = new Set(
      simulationRows.filter((item) => item.status === "completed").map((item) => item.scenario_id)
    );
    const clinics = clinicResult.data ?? [];
    const xpEvents = xpResult.data ?? [];
    const activity = [
      ...xpEvents.map((event) => ({
        id: event.id,
        activity_type: event.source_type,
        title: event.source_type === "lesson" ? "Learning milestone" :
          event.source_type === "simulation" ? "Simulation completed" :
          event.source_type === "assessment" ? "Security assessment completed" : "CybaKong achievement",
        description: typeof event.metadata?.moduleTitle === "string" ? event.metadata.moduleTitle :
          typeof event.metadata?.scenarioTitle === "string" ? event.metadata.scenarioTitle : event.source_id,
        xp_earned: event.xp_delta,
        created_at: event.created_at,
      })),
      ...clinics.map((item) => ({
        id: item.id, activity_type: "assessment", title: "Security Clinic assessment",
        description: item.domain_title + " · " + item.risk_level + " risk",
        xp_earned: 0, created_at: item.completed_at,
      })),
    ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 12);

    return json({
      progress: {
        total_xp: (progress?.total_xp ?? 0) + (legacyProgress?.total_xp ?? 0),
        current_level: Math.max(progress?.current_level ?? 1, legacyProgress?.current_level ?? 1),
        lessons_started: lessons.length,
        lessons_completed: lessons.filter((item) => item.status === "completed").length,
        simulations_started: simulations.length,
        simulations_completed: completedScenarioIds.size,
        simulations_total: 0,
        adventure_episodes_completed: completedAdventureEpisodes.size,
        flags_found: 0,
        current_streak: Math.max(progress?.current_streak ?? 0, legacyProgress?.current_streak ?? 0),
        longest_streak: Math.max(progress?.longest_streak ?? 0, legacyProgress?.longest_streak ?? 0),
        last_activity_at: progress?.last_activity_at ?? null,
        modules_completed: 0,
        assessments_completed: progress?.assessments_completed ?? clinics.length,
      },
      achievements: earnedResult.data ?? [],
      activity,
      profile: {
        createdAt: progress?.created_at ?? user.created_at,
        updatedAt: progress?.updated_at ?? null,
      },
    });
  } catch (error) {
    console.error("[CybaKong public progress] Read failed:", error);
    return json({ error: "Your saved progress is temporarily unavailable." }, 503);
  }
}
