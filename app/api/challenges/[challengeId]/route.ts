import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChallengeOption = string | { label?: string; text?: string; [key: string]: unknown };

type Challenge = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  challenge_type: string;
  difficulty: string;
  security_area_id: string | null;
  security_topic_id: string | null;
  security_skill_id: string | null;
  scenario_text: string | null;
  options: ChallengeOption[] | null;
  correct_choice_index: number;
  explanation: string | null;
  base_xp: number;
  bonus_xp: number;
  active: boolean;
  mission_id: string | null;
  mission_order: number | null;
  time_limit_seconds: number | null;
};

const levelForXp = (xp: number) => {
  if (xp >= 6500) return 7;
  if (xp >= 4500) return 6;
  if (xp >= 3000) return 5;
  if (xp >= 2000) return 4;
  if (xp >= 1200) return 3;
  if (xp >= 500) return 2;
  return 1;
};

const getDayKey = (value: string | Date, timeZone = "UTC") => {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(value));
  } catch {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "UTC",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(value));
  }
};

const jsonError = (message: string, status: number) =>
  NextResponse.json({ error: message }, { status });

async function getAuthenticatedUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    return { user: null, error: jsonError("You must be signed in to play challenges.", 401) };
  }

  return { user: data.user, error: null };
}

async function getChallenge(admin: ReturnType<typeof createSupabaseAdminClient>, challengeId: string) {
  const { data, error } = await admin
    .from("challenge_definitions")
    .select(
      "id,slug,title,description,challenge_type,difficulty,security_area_id,security_topic_id,security_skill_id,scenario_text,options,correct_choice_index,explanation,base_xp,bonus_xp,active,mission_id,mission_order,time_limit_seconds"
    )
    .eq("id", challengeId)
    .eq("active", true)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data as Challenge | null;
}

async function isMissionUnlocked(
  admin: ReturnType<typeof createSupabaseAdminClient>,
  userId: string,
  missionId: string | null,
) {
  if (!missionId) return true;

  const { data: mission, error } = await admin
    .from("challenge_missions")
    .select("id,campaign_id,mission_number")
    .eq("id", missionId)
    .eq("active", true)
    .maybeSingle()
    .overrideTypes<{ id: string; campaign_id: string; mission_number: number } | null, { merge: false }>();

  if (error) throw new Error(error.message);
  if (!mission) return false;

  const { data: campaign, error: campaignError } = await admin
    .from("challenge_campaigns")
    .select("id,sort_order")
    .eq("id", mission.campaign_id)
    .eq("active", true)
    .maybeSingle();

  if (campaignError) throw new Error(campaignError.message);
  if (!campaign) return false;

  if (campaign.sort_order > 1) {
    const { data: previousCampaign, error: previousCampaignError } = await admin
      .from("challenge_campaigns")
      .select("id")
      .eq("active", true)
      .eq("sort_order", campaign.sort_order - 1)
      .maybeSingle();

    if (previousCampaignError) throw new Error(previousCampaignError.message);
    if (!previousCampaign) return false;

    const { data: previousMissions, error: previousMissionsError } = await admin
      .from("challenge_missions")
      .select("id")
      .eq("campaign_id", previousCampaign.id)
      .eq("active", true);

    if (previousMissionsError) throw new Error(previousMissionsError.message);
    const previousIds = (previousMissions ?? []).map((item) => item.id);
    if (!previousIds.length) return false;

    const { data: completedPrevious, error: completedPreviousError } = await admin
      .from("challenge_mission_progress")
      .select("mission_id")
      .eq("user_id", userId)
      .eq("status", "completed")
      .in("mission_id", previousIds);

    if (completedPreviousError) throw new Error(completedPreviousError.message);
    if ((completedPrevious ?? []).length < previousIds.length) return false;
  }

  if (mission.mission_number <= 1) return true;

  const { data: previousMission, error: previousMissionError } = await admin
    .from("challenge_missions")
    .select("id")
    .eq("campaign_id", mission.campaign_id)
    .eq("mission_number", mission.mission_number - 1)
    .eq("active", true)
    .maybeSingle();

  if (previousMissionError) throw new Error(previousMissionError.message);
  if (!previousMission) return false;

  const { data: progress, error: progressError } = await admin
    .from("challenge_mission_progress")
    .select("status")
    .eq("user_id", userId)
    .eq("mission_id", previousMission.id)
    .maybeSingle();

  if (progressError) throw new Error(progressError.message);
  return progress?.status === "completed";
}

function publicChallenge(challenge: Challenge) {
  return {
    id: challenge.id,
    slug: challenge.slug,
    title: challenge.title,
    description: challenge.description,
    challenge_type: challenge.challenge_type,
    difficulty: challenge.difficulty,
    security_area_id: challenge.security_area_id,
    security_topic_id: challenge.security_topic_id,
    security_skill_id: challenge.security_skill_id,
    scenario_text: challenge.scenario_text,
    options: challenge.options,
    base_xp: challenge.base_xp,
    bonus_xp: challenge.bonus_xp,
    mission_id: challenge.mission_id,
    mission_order: challenge.mission_order,
    time_limit_seconds: challenge.time_limit_seconds,
  };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ challengeId: string }> }
) {
  try {
    const { user, error: authError } = await getAuthenticatedUser();
    if (authError || !user) return authError!;

    const { challengeId } = await params;
    const admin = createSupabaseAdminClient();
    const challenge = await getChallenge(admin, challengeId);

    if (!challenge) return jsonError("Challenge not found.", 404);

    return NextResponse.json(
      { challenge: publicChallenge(challenge) },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    console.error("Challenge GET failed:", error);
    return jsonError("Unable to load this challenge.", 500);
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ challengeId: string }> }
) {
  try {
    const { user, error: authError } = await getAuthenticatedUser();
    if (authError || !user) return authError!;

    const { challengeId } = await params;
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return jsonError("Invalid request body.", 400);
    }

    const admin = createSupabaseAdminClient();
    const challenge = await getChallenge(admin, challengeId);

    if (!challenge) return jsonError("Challenge not found.", 404);

    if (body.action === "start") {
      const missionUnlocked = await isMissionUnlocked(admin, user.id, challenge.mission_id);
      if (!missionUnlocked) {
        return jsonError("Complete the previous mission before starting this one.", 403);
      }

      const { data: existing, error: existingError } = await admin
        .from("challenge_attempts")
        .select("id,status,started_at,completed_at")
        .eq("user_id", user.id)
        .eq("challenge_id", challenge.id)
        .eq("status", "started")
        .order("started_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (existingError) throw new Error(existingError.message);

      if (existing) {
        const startedAt = new Date(existing.started_at).getTime();
        const limit = challenge.time_limit_seconds;
        const expired = limit !== null && Date.now() > startedAt + limit * 1000;

        if (!expired) {
          return NextResponse.json({
            action: "started",
            attempt_id: existing.id,
            challenge: publicChallenge(challenge),
            started_at: existing.started_at,
            resumed: true,
          });
        }

        const { error: abandonError } = await admin
          .from("challenge_attempts")
          .update({ status: "abandoned", completed_at: new Date().toISOString() })
          .eq("id", existing.id)
          .eq("user_id", user.id)
          .eq("status", "started");

        if (abandonError) throw new Error(abandonError.message);
      }

      const { data: attempt, error } = await admin
        .from("challenge_attempts")
        .insert({
          user_id: user.id,
          challenge_id: challenge.id,
          status: "started",
          started_at: new Date().toISOString(),
        })
        .select("id,started_at")
        .single();

      if (error || !attempt) {
        console.error("Challenge start failed:", error);
        return jsonError("Unable to start this challenge.", 500);
      }

      return NextResponse.json({
        action: "started",
        attempt_id: attempt.id,
        challenge: publicChallenge(challenge),
        started_at: attempt.started_at,
        resumed: false,
      });
    }

    if (body.action !== "submit") {
      return jsonError("Unsupported challenge action.", 400);
    }

    const attemptId = typeof body.attempt_id === "string" ? body.attempt_id : "";
    const selectedChoiceIndex =
      Number.isInteger(body.selected_choice_index) ? body.selected_choice_index : null;

    if (!attemptId || selectedChoiceIndex === null) {
      return jsonError("A valid attempt and answer are required.", 400);
    }

    const { data: attempt, error: attemptError } = await admin
      .from("challenge_attempts")
      .select("id,user_id,challenge_id,status,started_at,completed_at")
      .eq("id", attemptId)
      .eq("user_id", user.id)
      .eq("challenge_id", challenge.id)
      .maybeSingle();

    if (attemptError) throw new Error(attemptError.message);
    if (!attempt) return jsonError("Challenge attempt not found.", 404);

    if (attempt.status !== "started") {
      return jsonError("This challenge attempt has already been submitted.", 409);
    }

    const options = Array.isArray(challenge.options) ? challenge.options : [];
    if (selectedChoiceIndex < 0 || selectedChoiceIndex >= options.length) {
      return jsonError("Invalid answer choice.", 400);
    }

    const startedAt = new Date(attempt.started_at).getTime();
    const timeLimitMs = challenge.time_limit_seconds
      ? challenge.time_limit_seconds * 1000
      : null;
    const timedOut = timeLimitMs !== null && Date.now() > startedAt + timeLimitMs;

    const isCorrect = !timedOut && selectedChoiceIndex === challenge.correct_choice_index;

    const { data: previousCompleted, error: previousCompletedError } = await admin
      .from("challenge_attempts")
      .select("id")
      .eq("user_id", user.id)
      .eq("challenge_id", challenge.id)
      .eq("status", "completed")
      .eq("is_correct", true)
      .limit(1);

    if (previousCompletedError) throw new Error(previousCompletedError.message);
    const alreadyEarnedXp = (previousCompleted?.length ?? 0) > 0;

    let xpEarned = 0;
    let streakBonus = 0;
    let firstChallengeBonus = 0;

    const { data: stats, error: statsReadError } = await admin
      .from("challenge_user_stats")
      .select("total_xp,total_attempts,correct_attempts,current_streak,best_streak,last_challenge_at")
      .eq("user_id", user.id)
      .maybeSingle();

    if (statsReadError) throw new Error(statsReadError.message);

    const now = new Date();
    const requestedTimeZone = typeof body.client_timezone === "string" ? body.client_timezone : "UTC";
    const timeZone = (() => {
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: requestedTimeZone }).format(now);
        return requestedTimeZone;
      } catch {
        return "UTC";
      }
    })();
    const today = getDayKey(now, timeZone);

    const streakWindowStart = new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString();
    const { data: recentCompletedAttempts, error: recentCompletedAttemptsError } = await admin
      .from("challenge_attempts")
      .select("completed_at,is_correct")
      .eq("user_id", user.id)
      .eq("status", "completed")
      .not("completed_at", "is", null)
      .gte("completed_at", streakWindowStart);

    if (recentCompletedAttemptsError) throw new Error(recentCompletedAttemptsError.message);

    const activeDays = new Set(
      (recentCompletedAttempts ?? [])
        .filter((item) => item.completed_at)
        .map((item) => getDayKey(item.completed_at as string, timeZone)),
    );
    // The daily XP bonus belongs to the first correct challenge of the day.
    // An earlier wrong answer should count toward activity/streaks, but must not
    // consume eligibility for the first-correct-answer bonus.
    const hadCorrectActivityToday = (recentCompletedAttempts ?? []).some(
      (item) => item.is_correct === true && item.completed_at && getDayKey(item.completed_at as string, timeZone) === today,
    );

    if (isCorrect && !alreadyEarnedXp) {
      xpEarned = challenge.base_xp + challenge.bonus_xp;

      const { data: recentAttempts, error: recentAttemptsError } = await admin
        .from("challenge_attempts")
        .select("is_correct,completed_at")
        .eq("user_id", user.id)
        .eq("status", "completed")
        .order("completed_at", { ascending: false })
        .limit(4);

      if (recentAttemptsError) throw new Error(recentAttemptsError.message);
      const priorCorrectCount = (recentAttempts ?? []).filter((item) => item.is_correct === true).length;
      if (priorCorrectCount >= 4) {
        streakBonus = 100;
        xpEarned += streakBonus;
      }

      // The daily bonus is claimed only after this attempt wins the
      // conditional finalization below, so a losing concurrent submission
      // cannot consume the user's daily claim.
    }

    const completedAt = now.toISOString();

    // The conditional UPDATE is the single-winner guard for concurrent submissions.
    // RETURNING yields a row only for the request that changed "started" to "completed".
    const { data: finalizedAttempt, error: updateError } = await admin
      .from("challenge_attempts")
      .update({
        status: "completed",
        selected_choice_index: selectedChoiceIndex,
        is_correct: isCorrect,
        score_percent: isCorrect ? 100 : 0,
        xp_earned: xpEarned,
        completed_at: completedAt,
      })
      .eq("id", attempt.id)
      .eq("user_id", user.id)
      .eq("status", "started")
      .select("id,status")
      .maybeSingle();

    if (updateError) {
      console.error("Challenge attempt finalization failed:", updateError);
      throw new Error(updateError.message);
    }

    if (!finalizedAttempt || finalizedAttempt.status !== "completed") {
      return jsonError("This challenge attempt has already been submitted.", 409);
    }

    if (isCorrect && !alreadyEarnedXp && !hadCorrectActivityToday) {
      // Claim only after the attempt is finalized. This prevents a concurrent
      // request that loses the attempt-finalization race from consuming the
      // daily bonus without awarding it to a completed attempt.
      const { data: dailyBonusClaimed, error: dailyBonusError } = await admin.rpc(
        "claim_and_apply_challenge_daily_bonus",
        {
          p_user_id: user.id,
          p_activity_date: today,
          p_attempt_id: attempt.id,
          p_bonus_xp: 50,
          p_updated_at: completedAt,
        },
      );

      if (dailyBonusError) throw new Error(dailyBonusError.message);
      if (dailyBonusClaimed === true) {
        firstChallengeBonus = 50;
        xpEarned += firstChallengeBonus;
      }
    }

    const { error: answerError } = await admin
      .from("challenge_answers")
      .insert({
        attempt_id: attempt.id,
        user_id: user.id,
        selected_choice_index: selectedChoiceIndex,
        answered_at: completedAt,
        is_correct: isCorrect,
        xp_earned: xpEarned,
      });

    if (answerError) throw new Error(answerError.message);

    activeDays.add(today);
    let nextStreak = 0;

    // Count consecutive calendar days in the player's selected timezone.
    // Shift the YYYY-MM-DD calendar date in UTC rather than subtracting 24 hours
    // from a timestamp, which can cross the wrong local date around DST/timezone
    // boundaries.
    const [todayYear, todayMonth, todayDate] = today.split("-").map(Number);
    for (let offset = 0; offset < 8; offset += 1) {
      const calendarDate = new Date(Date.UTC(todayYear, todayMonth - 1, todayDate - offset));
      const dayKey = [
        calendarDate.getUTCFullYear(),
        String(calendarDate.getUTCMonth() + 1).padStart(2, "0"),
        String(calendarDate.getUTCDate()).padStart(2, "0"),
      ].join("-");

      if (!activeDays.has(dayKey)) break;
      nextStreak = offset + 1;
    }

    // Every completed attempt contributes activity today, so a streak is at
    // least one after this submission even if historical activity is empty.
    nextStreak = Math.max(1, nextStreak);

    // Apply XP and attempt counters with one atomic database operation so concurrent
    // submissions for different challenges cannot overwrite each other's totals.
    const { data: updatedStatsRows, error: statsError } = await admin.rpc(
      "apply_challenge_stats_delta",
      {
        p_user_id: user.id,
        // The daily bonus RPC already applied its XP atomically with the
        // claim; add only the remaining challenge/streak XP here.
        p_xp_delta: xpEarned - firstChallengeBonus,
        p_is_correct: isCorrect,
        p_current_streak: nextStreak,
        p_completed_at: completedAt,
      },
    );

    if (statsError) throw new Error(statsError.message);

    const updatedStats = Array.isArray(updatedStatsRows) ? updatedStatsRows[0] : updatedStatsRows;
    if (!updatedStats) throw new Error("Challenge statistics could not be updated.");

    const correctAttempts = Number(updatedStats.correct_attempts ?? 0);
    const totalAttempts = Number(updatedStats.total_attempts ?? 0);
    const totalXp = Number(updatedStats.total_xp ?? 0);
    const bestStreak = Number(updatedStats.best_streak ?? nextStreak);

    let missionCompleted = false;
    let missionCompletionXp = 0;
    let missionScore = 0;
    let missionTotal = 0;
    let missionXpEarned = 0;
    const badgesAwarded: string[] = [];

    const awardBadgeOnce = async (slug: string) => {
      const { data: badge, error: badgeLookupError } = await admin
        .from("challenge_badges")
        .select("id,name")
        .eq("slug", slug)
        .eq("active", true)
        .maybeSingle();

      if (badgeLookupError) throw new Error(badgeLookupError.message);
      if (!badge) return;

      const { data: insertedBadge, error: badgeAwardError } = await admin
        .from("challenge_user_badges")
        .upsert(
          { user_id: user.id, badge_id: badge.id, earned_at: completedAt },
          { onConflict: "user_id,badge_id", ignoreDuplicates: true },
        )
        .select("badge_id")
        .maybeSingle();

      if (badgeAwardError) throw new Error(badgeAwardError.message);
      // Only report a badge when this request actually inserted it.
      if (insertedBadge) badgesAwarded.push(badge.name);
    };

    // Keep the first-verification badge recoverable if an earlier award attempt
    // failed after the first attempt was recorded. The unique key prevents repeats.
    if (totalAttempts >= 1) await awardBadgeOnce("first-verification");
    if (nextStreak >= 7) await awardBadgeOnce("seven-day-defender");

    if (challenge.mission_id) {
      const { data: mission, error: missionError } = await admin
        .from("challenge_missions")
        .select("id,campaign_id,challenge_count,completion_xp,completion_badge_id")
        .eq("id", challenge.mission_id)
        .eq("active", true)
        .maybeSingle();

      if (missionError) throw new Error(missionError.message);

      if (mission) {
        const { data: missionChallenges, error: missionChallengesError } = await admin
          .from("challenge_definitions")
          .select("id")
          .eq("mission_id", mission.id)
          .eq("active", true);

        if (missionChallengesError) throw new Error(missionChallengesError.message);

        const missionChallengeIds = (missionChallenges ?? []).map((item) => item.id);

        const { data: completedMissionAttempts, error: completedMissionAttemptsError } = await admin
          .from("challenge_attempts")
          .select("challenge_id,is_correct,xp_earned")
          .eq("user_id", user.id)
          .eq("status", "completed")
          .in(
            "challenge_id",
            missionChallengeIds.length
              ? missionChallengeIds
              : ["00000000-0000-0000-0000-000000000000"]
          );

        if (completedMissionAttemptsError) throw new Error(completedMissionAttemptsError.message);

        // Episode progression tracks whether every active challenge was attempted.
        // Accuracy and XP remain separate: only correct answers earn challenge XP.
        const completedUnique = new Set(
          (completedMissionAttempts ?? []).map((item) => item.challenge_id)
        );
        const completedChallenges = completedUnique.size;
        // Prefer the live active challenge count so a stale challenge_count cannot
        // block progression or misreport the episode total.
        const totalChallenges = missionChallengeIds.length || mission.challenge_count;
        const missionXp = (completedMissionAttempts ?? [])
          .filter((item) => item.is_correct === true)
          .reduce((sum, item) => sum + Number(item.xp_earned ?? 0), 0);
        const boundedMissionXp = Math.min(
          Number(mission.completion_xp ?? 0),
          Math.max(0, missionXp),
        );
        missionScore = Math.min(totalChallenges, completedChallenges);
        missionTotal = totalChallenges;
        missionXpEarned = boundedMissionXp;
        const missionIsComplete = completedChallenges >= totalChallenges;

        const { data: existingProgress, error: existingProgressError } = await admin
          .from("challenge_mission_progress")
          .select("status,started_at")
          .eq("user_id", user.id)
          .eq("mission_id", mission.id)
          .maybeSingle();

        if (existingProgressError) throw new Error(existingProgressError.message);

        if (missionIsComplete && existingProgress?.status !== "completed") {
          // Ensure a progress row exists before claiming completion. Without this
          // insert, a player whose first recorded attempt completes the mission
          // could finish all challenges but never transition progress or receive
          // the completion reward. The composite primary key makes concurrent
          // initial inserts safe; the conditional update below remains the winner guard.
          if (!existingProgress) {
            const { error: progressInsertError } = await admin
              .from("challenge_mission_progress")
              .upsert(
                {
                  user_id: user.id,
                  mission_id: mission.id,
                  status: "in_progress",
                  completed_challenges: completedChallenges,
                  total_challenges: totalChallenges,
                  xp_earned: boundedMissionXp,
                  started_at: completedAt,
                  updated_at: completedAt,
                },
                { onConflict: "user_id,mission_id", ignoreDuplicates: true },
              );

            if (progressInsertError) throw new Error(progressInsertError.message);
          }

          // Claim the completion transition atomically. Only one request can change
          // an existing in-progress row to completed and award the completion bonus.
          const { data: completionUpdate, error: completionUpdateError } = await admin
            .from("challenge_mission_progress")
            .update({
              status: "completed",
              completed_challenges: completedChallenges,
              total_challenges: totalChallenges,
              xp_earned: boundedMissionXp,
              started_at: existingProgress?.started_at ?? completedAt,
              completed_at: completedAt,
              updated_at: completedAt,
            })
            .eq("user_id", user.id)
            .eq("mission_id", mission.id)
            .neq("status", "completed")
            .select("mission_id,status")
            .maybeSingle();

          if (completionUpdateError) {
            throw new Error(completionUpdateError.message);
          }

          if (completionUpdate?.status === "completed") {
            missionCompleted = true;
            // The completion bonus is awarded only on the transition into
            // completed status (the surrounding condition prevents repeat awards).
            missionCompletionXp = Math.max(0, Number(mission.completion_xp ?? 0));

            // Claiming the reward and applying its XP happen in one database
            // transaction. A unique (user, mission) claim prevents repeat awards.
            const { data: rewardClaimed, error: rewardError } = await admin.rpc(
              "claim_mission_completion_reward",
              {
                p_user_id: user.id,
                p_mission_id: mission.id,
                p_xp_delta: missionCompletionXp,
                p_updated_at: completedAt,
              },
            );

            if (rewardError) throw new Error(rewardError.message);
            if (rewardClaimed !== true) missionCompletionXp = 0;

            // Award badges through the shared idempotent recovery path below.
          }
        } else if (missionIsComplete && existingProgress?.status === "completed") {
          // Recovery path: if a prior request marked the mission complete but
          // failed before claiming its reward, a later submission can safely retry.
          const completionReward = Math.max(0, Number(mission.completion_xp ?? 0));
          const { data: rewardClaimed, error: rewardError } = await admin.rpc(
            "claim_mission_completion_reward",
            {
              p_user_id: user.id,
              p_mission_id: mission.id,
              p_xp_delta: completionReward,
              p_updated_at: completedAt,
            },
          );

          if (rewardError) throw new Error(rewardError.message);
          if (rewardClaimed === true) missionCompletionXp = completionReward;
        }

        // Badge awards are retried for any fully completed mission, including
        // retries after a previous request failed between completion and award.
        // The unique (user_id, badge_id) constraint makes each insert idempotent.
        if (missionIsComplete) {
          const awardBadgeOnce = async (badgeId: string) => {
            const { data: badge, error: badgeLookupError } = await admin
              .from("challenge_badges")
              .select("id,name")
              .eq("id", badgeId)
              .eq("active", true)
              .maybeSingle();
            if (badgeLookupError) throw new Error(badgeLookupError.message);
            if (!badge) return;

            const { data: inserted, error: badgeError } = await admin
              .from("challenge_user_badges")
              .upsert(
                { user_id: user.id, badge_id: badge.id, earned_at: completedAt },
                { onConflict: "user_id,badge_id", ignoreDuplicates: true },
              )
              .select("badge_id")
              .maybeSingle();
            if (badgeError) throw new Error(badgeError.message);
            if (inserted) badgesAwarded.push(badge.name);
          };

          if (mission.completion_badge_id) {
            await awardBadgeOnce(mission.completion_badge_id);
          }

          const { data: allMissions, error: allMissionsError } = await admin
            .from("challenge_missions")
            .select("id")
            .eq("campaign_id", mission.campaign_id)
            .eq("active", true);
          if (allMissionsError) throw new Error(allMissionsError.message);

          const allMissionIds = (allMissions ?? []).map((item) => item.id);
          if (allMissionIds.length) {
            const { data: completedProgress, error: completedProgressError } = await admin
              .from("challenge_mission_progress")
              .select("mission_id")
              .eq("user_id", user.id)
              .eq("status", "completed")
              .in("mission_id", allMissionIds);
            if (completedProgressError) throw new Error(completedProgressError.message);

            const completedIds = new Set((completedProgress ?? []).map((item) => item.mission_id));
            if (allMissionIds.every((id) => completedIds.has(id))) {
              const { data: campaign, error: campaignError } = await admin
                .from("challenge_campaigns")
                .select("completion_badge_id")
                .eq("id", mission.campaign_id)
                .eq("active", true)
                .maybeSingle();
              if (campaignError) throw new Error(campaignError.message);
              if (campaign?.completion_badge_id) {
                await awardBadgeOnce(campaign.completion_badge_id);
              }
            }
          }
        }

        if (!missionIsComplete && existingProgress?.status !== "completed") {
          // Do not downgrade an already completed episode when a player retries
          // a challenge after finishing it.
          const { error: progressUpdateError } = await admin
            .from("challenge_mission_progress")
            .upsert({
              user_id: user.id,
              mission_id: mission.id,
              status: "in_progress",
              completed_challenges: completedChallenges,
              total_challenges: totalChallenges,
              xp_earned: boundedMissionXp,
              started_at: existingProgress?.started_at ?? completedAt,
              updated_at: completedAt,
            });

          if (progressUpdateError) throw new Error(progressUpdateError.message);
        }
      }
    }

    return NextResponse.json(
      {
        action: "submitted",
        correct: isCorrect,
        timed_out: timedOut,
        score_percent: isCorrect ? 100 : 0,
        xp_earned: xpEarned,
        xp_breakdown: {
          base: isCorrect && !alreadyEarnedXp ? challenge.base_xp + challenge.bonus_xp : 0,
          first_challenge_bonus: firstChallengeBonus,
          correct_streak_bonus: streakBonus,
          mission_completion_bonus: missionCompletionXp,
        },
        already_earned_xp: alreadyEarnedXp,
        explanation: challenge.explanation,
        current_level: levelForXp(totalXp + missionCompletionXp),
        current_streak: nextStreak,
        mission_completed: missionCompleted,
        mission_completion_xp: missionCompletionXp,
        badges_awarded: [...new Set(badgesAwarded)],
      },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    console.error("Challenge POST failed:", error);
    const message = error instanceof Error ? error.message : "Unknown challenge processing error.";
    return jsonError(message, 500);
  }
}
