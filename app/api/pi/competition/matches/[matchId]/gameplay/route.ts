import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Session = { uid: string; username: string; exp: number };
function getSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    return typeof payload.uid === "string" && typeof payload.username === "string" &&
      typeof payload.exp === "number" && payload.exp > Math.floor(Date.now() / 1000) ? payload : null;
  } catch { return null; }
}
function db() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Supabase server configuration missing");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
async function loadContext(req: NextRequest, matchId: string) {
  const session = getSession(req.cookies.get("cybertrust_pi_session")?.value);
  if (!session) return { error: fail("Sign in with Pi to access this competition.", 401) } as const;
  const client = db();
  const { data: match, error } = await client.from("cybertrust_pi_competition_matches")
    .select("id,player_one_pi_uid,player_two_pi_uid,status,challenge_path_id,starts_at,ends_at,player_one_score,player_two_score,winner_pi_uid,completed_reason")
    .eq("id", matchId).maybeSingle();
  if (error) throw error;
  if (!match) return { error: fail("Competition match not found.", 404) } as const;
  if (match.player_one_pi_uid !== session.uid && match.player_two_pi_uid !== session.uid)
    return { error: fail("You are not a participant in this match.", 403) } as const;
  return { session, client, match } as const;
}
export async function GET(req: NextRequest, { params }: { params: Promise<{ matchId: string }> }) {
  try {
    const { matchId } = await params;
    const context = await loadContext(req, matchId);
    if ("error" in context) return context.error;
    const { match, session, client } = context;
    if (match.status === "active" && match.ends_at && Date.now() >= new Date(match.ends_at).getTime()) {
      const { error: finishError } = await client.from("cybertrust_pi_competition_matches")
        .update({ status: "completed", completed_at: new Date().toISOString() })
        .eq("id", match.id).eq("status", "active");
      if (finishError) throw finishError;
      match.status = "completed";
    }
    if (match.status !== "active" && match.status !== "completed")
      return fail("The match is not active yet. Both players must be ready first.", 409);
    if (!match.challenge_path_id) return fail("No challenge path is assigned to this match.", 409);

    const { data: pathMissions, error: pathError } = await client.from("competition_challenge_path_missions")
      .select("mission_id,sort_order").eq("path_id", match.challenge_path_id).order("sort_order");
    if (pathError) throw pathError;
    const challenges: Array<Record<string, unknown>> = [];
    for (const item of pathMissions || []) {
      const { data: mission, error: missionError } = await client.from("challenge_missions")
        .select("id,title,mission_number").eq("id", item.mission_id).eq("active", true).maybeSingle();
      if (missionError) throw missionError;
      if (!mission) continue;
      const { data: rows, error: challengeError } = await client.from("challenge_definitions")
        .select("id,slug,title,description,challenge_type,difficulty,scenario_text,options,base_xp,bonus_xp,mission_order,time_limit_seconds")
        .eq("mission_id", mission.id).eq("active", true).order("mission_order");
      if (challengeError) throw challengeError;
      for (const row of rows || []) challenges.push({ ...row, mission_id: mission.id, mission_title: mission.title, mission_number: mission.mission_number, path_order: item.sort_order });
    }
    const { data: attempts, error: attemptError } = await client.from("cybertrust_pi_competition_attempts")
      .select("player_pi_uid,challenge_id,points,is_correct,answered_at").eq("match_id", match.id);
    if (attemptError) throw attemptError;
    const totals: Record<string, { points: number; correct: number; answered: number }> = {
      [match.player_one_pi_uid]: { points: 0, correct: 0, answered: 0 },
      [match.player_two_pi_uid]: { points: 0, correct: 0, answered: 0 },
    };
    for (const attempt of attempts || []) {
      const total = totals[attempt.player_pi_uid];
      if (!total) continue;
      total.points += Number(attempt.points || 0);
      total.correct += attempt.is_correct ? 1 : 0;
      total.answered += 1;
    }
    if (match.status === "completed" && match.completed_reason !== "cancelled") {
      const firstScore = totals[match.player_one_pi_uid]?.points ?? 0;
      const secondScore = totals[match.player_two_pi_uid]?.points ?? 0;
      const winner = firstScore === secondScore ? null : firstScore > secondScore ? match.player_one_pi_uid : match.player_two_pi_uid;
      const { error: resultError } = await client.from("cybertrust_pi_competition_matches").update({
        player_one_score: firstScore,
        player_two_score: secondScore,
        winner_pi_uid: winner,
        completed_reason: match.completed_reason || "time_expired",
      }).eq("id", match.id).eq("status", "completed");
      if (resultError) throw resultError;
      match.player_one_score = firstScore;
      match.player_two_score = secondScore;
      match.winner_pi_uid = winner;
      match.completed_reason = match.completed_reason || "time_expired";
    }
    const opponentUid = session.uid === match.player_one_pi_uid ? match.player_two_pi_uid : match.player_one_pi_uid;
    const { data: opponent } = await client.from("cybertrust_pi_profiles").select("pi_username").eq("pi_uid", opponentUid).maybeSingle();
    return NextResponse.json({
      match: { id: match.id, status: match.status, starts_at: match.starts_at, ends_at: match.ends_at, server_time: new Date().toISOString(), winner_pi_uid: match.winner_pi_uid, player_one_score: match.player_one_score, player_two_score: match.player_two_score, completed_reason: match.completed_reason },
      opponent_username: opponent?.pi_username || "CyberTrust Pioneer",
      current_pi_uid: session.uid,
      challenges,
      scores: totals,
      answered_challenge_ids: (attempts || []).filter(x => x.player_pi_uid === session.uid).map(x => x.challenge_id),
      answered_challenge_ids_by_player: {
        [match.player_one_pi_uid]: (attempts || []).filter(x => x.player_pi_uid === match.player_one_pi_uid).map(x => x.challenge_id),
        [match.player_two_pi_uid]: (attempts || []).filter(x => x.player_pi_uid === match.player_two_pi_uid).map(x => x.challenge_id),
      },
      player_pi_uids: [match.player_one_pi_uid, match.player_two_pi_uid],
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("CyberTrust match gameplay GET failed:", error);
    return fail("Unable to load match challenges.", 503);
  }
}
export async function POST(req: NextRequest, { params }: { params: Promise<{ matchId: string }> }) {
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) return fail("Request origin not accepted.", 403);
  try {
    const { matchId } = await params;
    const context = await loadContext(req, matchId);
    if ("error" in context) return context.error;
    const { match, session, client } = context;
    if (match.status !== "active" || !match.starts_at || !match.ends_at ||
      Date.now() < new Date(match.starts_at).getTime() || Date.now() >= new Date(match.ends_at).getTime())
      return fail("This match is not accepting answers right now.", 409);
    const body = await req.json().catch(() => null) as { challenge_id?: string; selected_choice_index?: number } | null;
    if (!body || typeof body.challenge_id !== "string" || !Number.isInteger(body.selected_choice_index) || (body.selected_choice_index as number) < 0)
      return fail("Choose one of the available answers.");
    const { data: pathMissionRows, error: pathError } = await client.from("competition_challenge_path_missions")
      .select("mission_id").eq("path_id", match.challenge_path_id);
    if (pathError) throw pathError;
    const missionIds = (pathMissionRows || []).map(x => x.mission_id);
    const { data: challenge, error: challengeError } = await client.from("challenge_definitions")
      .select("id,options,correct_choice_index,base_xp,bonus_xp,active,mission_id")
      .eq("id", body.challenge_id).eq("active", true).maybeSingle();
    if (challengeError) throw challengeError;
    if (!challenge || !missionIds.includes(challenge.mission_id)) return fail("This challenge does not belong to this match.", 404);
    const options = Array.isArray(challenge.options) ? challenge.options : [];
    if ((body.selected_choice_index as number) >= options.length) return fail("Selected answer is not a valid option.");
    const correct = body.selected_choice_index === challenge.correct_choice_index;
    const points = correct ? Math.max(0, Number(challenge.base_xp || 0) + Number(challenge.bonus_xp || 0)) : 0;
    const { data: inserted, error: insertError } = await client.from("cybertrust_pi_competition_attempts").insert({
      match_id: match.id, player_pi_uid: session.uid, challenge_id: challenge.id,
      selected_choice_index: body.selected_choice_index, is_correct: correct, points,
    }).select("id,challenge_id,is_correct,points,answered_at").single();
    if (insertError?.code === "23505") return fail("You have already answered this challenge.", 409);
    if (insertError) throw insertError;

    // Finish immediately when both players have answered every active question
    // in the assigned challenge path; the scheduled end remains a hard timeout.
    const { data: allChallenges, error: allChallengesError } = await client.from("challenge_definitions")
      .select("id").eq("active", true).in("mission_id", missionIds);
    if (allChallengesError) throw allChallengesError;
    const challengeIds = (allChallenges || []).map(row => row.id);
    let matchCompleted = false;
    if (challengeIds.length > 0) {
      const { data: allAttempts, error: allAttemptsError } = await client.from("cybertrust_pi_competition_attempts")
        .select("player_pi_uid,challenge_id,points").eq("match_id", match.id);
      if (allAttemptsError) throw allAttemptsError;
      const answeredByPlayer = (playerUid: string) => new Set((allAttempts || [])
        .filter(row => row.player_pi_uid === playerUid).map(row => row.challenge_id));
      const firstAnswered = answeredByPlayer(match.player_one_pi_uid);
      const secondAnswered = answeredByPlayer(match.player_two_pi_uid);
      const bothFinished = challengeIds.every(id => firstAnswered.has(id) && secondAnswered.has(id));
      if (bothFinished) {
        const firstScore = (allAttempts || []).filter(row => row.player_pi_uid === match.player_one_pi_uid).reduce((sum,row)=>sum+Number(row.points||0),0);
        const secondScore = (allAttempts || []).filter(row => row.player_pi_uid === match.player_two_pi_uid).reduce((sum,row)=>sum+Number(row.points||0),0);
        const winner = firstScore === secondScore ? null : firstScore > secondScore ? match.player_one_pi_uid : match.player_two_pi_uid;
        const { data: finished, error: finishError } = await client.from("cybertrust_pi_competition_matches")
          .update({ status:"completed", completed_at:new Date().toISOString(), player_one_score:firstScore, player_two_score:secondScore, winner_pi_uid:winner, completed_reason:"all_questions_answered" })
          .eq("id",match.id).eq("status","active").select("id").maybeSingle();
        if (finishError) throw finishError;
        matchCompleted = Boolean(finished);
      }
    }
    return NextResponse.json({
      success: true, match_completed: matchCompleted, attempt: inserted, feedback: { is_correct: correct, points, explanation: correct ? "Correct decision. Points have been added to your match score." : "That is not the safest decision. Review the scenario and continue to the next challenge." },
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("CyberTrust match answer submission failed:", error);
    return fail("Unable to submit this answer.", 503);
  }
}
