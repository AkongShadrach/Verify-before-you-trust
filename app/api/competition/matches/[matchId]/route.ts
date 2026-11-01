import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const jsonError = (message: string, status: number) =>
  NextResponse.json({ error: message }, { status });

type Match = {
  id: string;
  player_one_id: string;
  player_two_id: string;
  status: string;
  challenge_path_id: string | null;
  starts_at: string;
  ends_at: string;
};

async function getParticipantMatch(matchId: string) {
  const authClient = await createSupabaseServerClient();
  const { data: authData, error: authError } = await authClient.auth.getUser();
  if (authError || !authData.user) {
    return { user: null, match: null, admin: null, response: jsonError("You must be signed in to access this match.", 401) };
  }

  const admin = createSupabaseAdminClient();
  // Competition schema additions are pending regeneration of lib/supabase-database.ts.
  const competitionDb = admin as any;
  const { data: match, error } = await competitionDb
    .from("competition_matches")
    .select("id,player_one_id,player_two_id,status,challenge_path_id,starts_at,ends_at")
    .eq("id", matchId)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!match) {
    return { user: authData.user, match: null, admin, response: jsonError("Competition match not found.", 404) };
  }
  const { data: hidden } = await competitionDb.from("admin_hidden_competitions").select("competition_id").eq("competition_type", "individual").eq("competition_id", matchId).maybeSingle();
  if (hidden) return { user: authData.user, match: null, admin, response: jsonError("This competition is not available.", 404) };

  if (match.player_one_id !== authData.user.id && match.player_two_id !== authData.user.id) {
    return { user: authData.user, match: null, admin, response: jsonError("You are not a participant in this match.", 403) };
  }

  return { user: authData.user, match: match as unknown as Match, admin, response: null };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ matchId: string }> },
) {
  try {
    const { matchId } = await params;
    const context = await getParticipantMatch(matchId);
    if (context.response || !context.match || !context.admin) return context.response!;

    const { match, admin } = context;
    // These tables are introduced by competition migrations and are not yet
    // represented in the checked-in generated Database type. Keep the escape
    // hatch local to these two queries until types are regenerated after migration.
    const competitionDb = admin as any;
    const now = Date.now();
    if (match.status !== "active" && match.status !== "completed") {
      return jsonError("This competition is not currently active.", 409);
    }
    if (match.status === "active" && (now < new Date(match.starts_at).getTime() || now >= new Date(match.ends_at).getTime())) {
      return jsonError("This competition is not currently active.", 409);
    }
    if (!match.challenge_path_id) return jsonError("This match has no challenge path configured.", 409);

    const { data: pathMissions, error: pathError } = await competitionDb
      .from("competition_challenge_path_missions")
      .select("mission_id,sort_order")
      .eq("path_id", match.challenge_path_id)
      .order("sort_order", { ascending: true });

    if (pathError) throw new Error(pathError.message);
    if (!pathMissions?.length) return jsonError("The selected challenge path has no active missions.", 409);

    const challengeList: Array<Record<string, unknown>> = [];
    for (const pathMission of pathMissions) {
      const { data: mission, error: missionError } = await admin
        .from("challenge_missions")
        .select("id,title,mission_number")
        .eq("id", pathMission.mission_id)
        .eq("active", true)
        .maybeSingle();

      if (missionError) throw new Error(missionError.message);
      if (!mission) continue;

      const { data: challenges, error: challengeError } = await admin
        .from("challenge_definitions")
        .select("id,slug,title,description,challenge_type,difficulty,scenario_text,options,base_xp,bonus_xp,mission_order,time_limit_seconds")
        .eq("mission_id", mission.id)
        .eq("active", true)
        .order("mission_order", { ascending: true });

      if (challengeError) throw new Error(challengeError.message);
      for (const challenge of challenges ?? []) {
        challengeList.push({
          ...challenge,
          mission_id: mission.id,
          mission_title: mission.title,
          mission_number: mission.mission_number,
          path_order: pathMission.sort_order,
        });
      }
    }

    if (!challengeList.length) return jsonError("No active challenges are available in this path.", 409);

    const { data: answers, error: answersError } = await competitionDb
      .from("competition_challenge_attempts")
      .select("user_id,challenge_id,points,is_correct")
      .eq("match_id", match.id);

    if (answersError) throw new Error(answersError.message);

    const scores = {
      [match.player_one_id]: { points: 0, correct: 0, answered: 0 },
      [match.player_two_id]: { points: 0, correct: 0, answered: 0 },
    };
    const typedAnswers = (answers ?? []) as Array<{ user_id: string; challenge_id: string; points: number | null; is_correct: boolean }>;
    const answeredChallengeIdsByPlayer = {
      [match.player_one_id]: typedAnswers.filter((answer) => answer.user_id === match.player_one_id).map((answer) => answer.challenge_id),
      [match.player_two_id]: typedAnswers.filter((answer) => answer.user_id === match.player_two_id).map((answer) => answer.challenge_id),
    };
    const myAnsweredChallengeIds = answeredChallengeIdsByPlayer[context.user!.id as keyof typeof answeredChallengeIdsByPlayer] ?? [];
    for (const answer of typedAnswers) {
      const playerScore = scores[answer.user_id as keyof typeof scores];
      if (!playerScore) continue;
      playerScore.points += Number(answer.points ?? 0);
      playerScore.correct += answer.is_correct ? 1 : 0;
      playerScore.answered += 1;
    }

    return NextResponse.json({
      match: { id: match.id, ends_at: match.ends_at, server_time: new Date().toISOString() },
      challenges: challengeList,
      scores,
      answered_challenge_ids: myAnsweredChallengeIds,
      answered_challenge_ids_by_player: answeredChallengeIdsByPlayer,
      status: match.status,
      player_ids: [match.player_one_id, match.player_two_id],
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("Competition challenge list failed:", error);
    return jsonError("Unable to load the competition challenges.", 500);
  }
}
