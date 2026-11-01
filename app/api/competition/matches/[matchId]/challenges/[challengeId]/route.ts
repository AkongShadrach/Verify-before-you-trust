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

export async function POST(
  request: Request,
  { params }: { params: Promise<{ matchId: string; challengeId: string }> },
) {
  try {
    const authClient = await createSupabaseServerClient();
    const { data: authData, error: authError } = await authClient.auth.getUser();
    if (authError || !authData.user) {
      return jsonError("You must be signed in to submit a competition answer.", 401);
    }

    const { matchId, challengeId } = await params;
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || !Number.isInteger(body.selected_choice_index)) {
      return jsonError("A valid answer choice is required.", 400);
    }

    const admin = createSupabaseAdminClient();
    // Competition-specific tables are added by pending migrations; generated Database types predate them.
    const competitionDb = admin as any;
    const { data: matchData, error: matchError } = await competitionDb
      .from("competition_matches")
      .select("id,player_one_id,player_two_id,status,challenge_path_id,starts_at,ends_at")
      .eq("id", matchId)
      .maybeSingle();

    if (matchError) throw new Error(matchError.message);
    if (!matchData) return jsonError("Competition match not found.", 404);
    const { data: hidden } = await competitionDb.from("admin_hidden_competitions").select("competition_id").eq("competition_type", "individual").eq("competition_id", matchId).maybeSingle();
    if (hidden) return jsonError("This competition is not available.", 404);

    const match = matchData as unknown as Match;
    const userId = authData.user.id;
    if (match.player_one_id !== userId && match.player_two_id !== userId) {
      return jsonError("You are not a participant in this match.", 403);
    }

    const now = Date.now();
    if (match.status !== "active" || now < new Date(match.starts_at).getTime() || now >= new Date(match.ends_at).getTime()) {
      return jsonError("This competition is not currently accepting answers.", 409);
    }
    if (!match.challenge_path_id) return jsonError("This match has no challenge path configured.", 409);

    const selectedChoiceIndex = body.selected_choice_index as number;
    const { data: challenge, error: challengeError } = await admin
      .from("challenge_definitions")
      .select("id,mission_id,options,correct_choice_index,explanation,base_xp,bonus_xp,active")
      .eq("id", challengeId)
      .eq("active", true)
      .maybeSingle();

    if (challengeError) throw new Error(challengeError.message);
    if (!challenge || !challenge.mission_id) return jsonError("Challenge not found.", 404);

    const { data: pathEntry, error: pathEntryError } = await competitionDb
      .from("competition_challenge_path_missions")
      .select("mission_id")
      .eq("path_id", match.challenge_path_id)
      .eq("mission_id", challenge.mission_id)
      .maybeSingle();

    if (pathEntryError) throw new Error(pathEntryError.message);
    if (!pathEntry) return jsonError("This challenge is not part of the selected competition path.", 403);

    const options = Array.isArray(challenge.options) ? challenge.options : [];
    if (selectedChoiceIndex < 0 || selectedChoiceIndex >= options.length) {
      return jsonError("Invalid answer choice.", 400);
    }

    const isCorrect = selectedChoiceIndex === challenge.correct_choice_index;
    const points = isCorrect
      ? Math.max(0, Number(challenge.base_xp ?? 0)) + Math.max(0, Number(challenge.bonus_xp ?? 0))
      : 0;
    const answeredAt = new Date().toISOString();

    const { error: insertError } = await competitionDb
      .from("competition_challenge_attempts")
      .insert({
        match_id: match.id,
        user_id: userId,
        challenge_id: challenge.id,
        selected_choice_index: selectedChoiceIndex,
        is_correct: isCorrect,
        points,
        answered_at: answeredAt,
      });

    if (insertError) {
      if (insertError.code === "23505") {
        return jsonError("You have already submitted an answer for this challenge.", 409);
      }
      console.error("Competition answer insert failed:", insertError);
      throw new Error("Unable to record this competition answer.");
    }

    const { data: answerRows, error: scoresError } = await competitionDb
      .from("competition_challenge_attempts")
      .select("user_id,points,is_correct")
      .eq("match_id", match.id);

    if (scoresError) throw new Error(scoresError.message);

    const scores = {
      [match.player_one_id]: { points: 0, correct: 0, answered: 0 },
      [match.player_two_id]: { points: 0, correct: 0, answered: 0 },
    };
    const typedAnswerRows = (answerRows ?? []) as Array<{ user_id: string; points: number | null; is_correct: boolean }>;
    for (const row of typedAnswerRows) {
      const playerScore = scores[row.user_id as keyof typeof scores];
      if (!playerScore) continue;
      playerScore.points += Number(row.points ?? 0);
      playerScore.correct += row.is_correct ? 1 : 0;
      playerScore.answered += 1;
    }

    return NextResponse.json({
      action: "submitted",
      challenge_id: challenge.id,
      correct: isCorrect,
      points_earned: points,
      explanation: challenge.explanation,
      answered_at: answeredAt,
      scores,
      ends_at: match.ends_at,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("Competition answer submission failed:", error);
    return jsonError("Unable to submit this competition answer.", 500);
  }
}
