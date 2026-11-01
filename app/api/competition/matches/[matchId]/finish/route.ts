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
  completed_at: string | null;
};

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ matchId: string }> },
) {
  try {
    const authClient = await createSupabaseServerClient();
    const { data: authData, error: authError } = await authClient.auth.getUser();
    if (authError || !authData.user) return jsonError("Sign in to finish this competition.", 401);

    const { matchId } = await params;
    const admin = createSupabaseAdminClient();
    // Competition-specific tables are added by pending migrations; generated Database types predate them.
    const competitionDb = admin as any;
    const { data: matchData, error: matchError } = await competitionDb
      .from("competition_matches")
      .select("id,player_one_id,player_two_id,status,challenge_path_id,starts_at,ends_at,completed_at")
      .eq("id", matchId)
      .maybeSingle();

    if (matchError) throw new Error(matchError.message);
    if (!matchData) return jsonError("Competition match not found.", 404);
    const { data: hidden } = await competitionDb.from("admin_hidden_competitions").select("competition_id").eq("competition_type", "individual").eq("competition_id", matchId).maybeSingle();
    if (hidden) return jsonError("This competition is not available.", 404);

    const match = matchData as unknown as Match;
    const userId = authData.user.id;
    if (match.player_one_id !== userId && match.player_two_id !== userId) {
      return jsonError("You are not a participant in this competition.", 403);
    }

    if (match.status !== "active" && match.status !== "completed") {
      return jsonError("Only an active competition can be finalized.", 409);
    }

    if (!match.challenge_path_id) return jsonError("This match has no challenge path.", 409);

    const { data: pathRows, error: pathError } = await competitionDb
      .from("competition_challenge_path_missions")
      .select("mission_id")
      .eq("path_id", match.challenge_path_id);

    if (pathError) throw new Error(pathError.message);
    const typedPathRows = (pathRows ?? []) as Array<{ mission_id: string }>;
    const missionIds = typedPathRows.map((row) => row.mission_id);
    if (!missionIds.length) return jsonError("The selected path contains no missions.", 409);

    const { data: challengeRows, error: challengeError } = await admin
      .from("challenge_definitions")
      .select("id")
      .eq("active", true)
      .in("mission_id", missionIds);

    if (challengeError) throw new Error(challengeError.message);
    const challengeIds = (challengeRows ?? []).map((row) => row.id);
    if (!challengeIds.length) return jsonError("The selected path contains no active challenges.", 409);

    const { data: answers, error: answersError } = await competitionDb
      .from("competition_challenge_attempts")
      .select("user_id,challenge_id,points,is_correct")
      .eq("match_id", match.id);

    if (answersError) throw new Error(answersError.message);

    const typedAnswers = (answers ?? []) as Array<{ user_id: string; challenge_id: string; points: number | null; is_correct: boolean }>;
    const allAnswered = (playerId: string) => {
      const completed = new Set(typedAnswers.filter((row) => row.user_id === playerId).map((row) => row.challenge_id));
      return challengeIds.every((id) => completed.has(id));
    };
    const bothFinished = allAnswered(match.player_one_id) && allAnswered(match.player_two_id);
    const timeExpired = Date.now() >= new Date(match.ends_at).getTime();

    if (match.status === "active" && !bothFinished && !timeExpired) {
      return NextResponse.json({
        completed: false,
        reason: "waiting",
        both_players_finished: false,
        time_expires_at: match.ends_at,
      }, { status: 202, headers: { "Cache-Control": "private, no-store" } });
    }

    let completedAt = match.completed_at;
    if (match.status === "active") {
      completedAt = new Date().toISOString();
      const { data: updated, error: updateError } = await competitionDb
        .from("competition_matches")
        .update({ status: "completed", completed_at: completedAt })
        .eq("id", match.id)
        .eq("status", "active")
        .select("id,completed_at")
        .maybeSingle();

      if (updateError) throw new Error(updateError.message);
      if (updated?.completed_at) completedAt = updated.completed_at;
    }

    const scores = {
      [match.player_one_id]: { points: 0, correct: 0, answered: 0 },
      [match.player_two_id]: { points: 0, correct: 0, answered: 0 },
    };
    for (const row of typedAnswers) {
      const score = scores[row.user_id as keyof typeof scores];
      if (!score) continue;
      score.points += Number(row.points ?? 0);
      score.correct += row.is_correct ? 1 : 0;
      score.answered += 1;
    }

    const first = scores[match.player_one_id];
    const second = scores[match.player_two_id];
    const winnerId = first.points === second.points ? null : first.points > second.points ? match.player_one_id : match.player_two_id;

    return NextResponse.json({
      completed: true,
      reason: bothFinished ? "both_players_finished" : "time_expired",
      both_players_finished: bothFinished,
      completed_at: completedAt,
      scores,
      winner_id: winnerId,
      is_draw: winnerId === null,
      player_ids: [match.player_one_id, match.player_two_id],
      challenge_count: challengeIds.length,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("Competition finalization failed:", error);
    return jsonError("Unable to finalize this competition.", 500);
  }
}
