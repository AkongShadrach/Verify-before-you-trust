import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getAdventureBranch } from "@/lib/pi-adventure/branching-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE_NAME = "cybertrust_pi_session";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type PiSession = { uid: string; username: string; exp: number };
type ReportChallenge = { id: string; slug: string; title: string; options: unknown; explanation?: string | null; warning_signs?: unknown; mission_order: number };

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
    if (typeof payload.uid !== "string" || typeof payload.username !== "string" ||
      typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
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
  return NextResponse.json({ error: message }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ attemptId: string }> },
) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);

  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);

  const { attemptId } = await params;
  if (!UUID_RE.test(attemptId)) return fail("The episode attempt identifier is invalid.", 400);

  try {
    const client = admin();
    const { data: profile, error: profileError } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Sign in again.", 403);

    const { data: attempt, error: attemptError } = await client.from("cybertrust_pi_simulation_attempts")
      .select("id,pi_uid,scenario_id,scenario_slug,scenario_title,scenario_category,status,metadata,xp_awarded")
      .eq("id", attemptId).eq("pi_uid", session.uid).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt) return fail("This episode attempt was not found.", 404);

    const metadata = attempt.metadata && typeof attempt.metadata === "object"
      ? attempt.metadata as Record<string, unknown>
      : {};
    const missionId = metadata.mission_id;
    if (attempt.scenario_category !== "cybertrust_adventure" ||
      metadata.source !== "cybertrust_adventure" || typeof missionId !== "string" ||
      !UUID_RE.test(missionId) || attempt.scenario_id !== `adventure:${missionId}`) {
      return fail("This is not a valid CyberTrust Adventure attempt.", 409);
    }

    const { data: mission, error: missionError } = await client.from("challenge_missions")
      .select("id,slug,title,campaign_id,challenge_count,completion_xp,active")
      .eq("id", missionId).maybeSingle();
    if (missionError) throw missionError;
    const { data: episodeSnapshotEvent, error: episodeSnapshotError } = await client.from("cybertrust_pi_simulation_events")
      .select("payload").eq("attempt_id", attemptId).eq("event_key", "episode:snapshot").maybeSingle();
    if (episodeSnapshotError) throw episodeSnapshotError;
    const episodeSnapshotPayload = episodeSnapshotEvent?.payload && typeof episodeSnapshotEvent.payload === "object"
      ? episodeSnapshotEvent.payload as Record<string, unknown> : {};
    const hasEpisodeSnapshot = Boolean(episodeSnapshotEvent);
    if (hasEpisodeSnapshot && (episodeSnapshotPayload.source !== "cybertrust_adventure" ||
      episodeSnapshotPayload.mission_id !== missionId || !episodeSnapshotPayload.snapshot ||
      typeof episodeSnapshotPayload.snapshot !== "object")) {
      return fail("The saved episode snapshot is invalid.", 409);
    }
    const episodeSnapshot = episodeSnapshotPayload.snapshot && typeof episodeSnapshotPayload.snapshot === "object"
      ? episodeSnapshotPayload.snapshot as Record<string, unknown> : null;
    const snapshotMission = episodeSnapshot?.mission && typeof episodeSnapshot.mission === "object"
      ? episodeSnapshot.mission as Record<string, unknown> : null;
    const reportMission = (snapshotMission && snapshotMission.id === missionId
      ? { ...(mission || {}), ...snapshotMission } : mission) as NonNullable<typeof mission> | null;
    if (!reportMission) return fail("The episode definition could not be found.", 404);

    // A frozen episode remains completable and readable even if its live definitions are edited or retired.
    if (attempt.status !== "completed" && (attempt.status !== "in_progress" ||
      (!hasEpisodeSnapshot && mission?.active !== true))) {
      return fail("This episode is no longer available for completion.", 409);
    }

    let reportChallenges: ReportChallenge[];
    if (Array.isArray(episodeSnapshot?.challenges)) {
      reportChallenges = episodeSnapshot.challenges as ReportChallenge[];
    } else {
      const { data: challenges, error: challengesError } = await client.from("challenge_definitions")
        .select("id,slug,title,options,explanation,warning_signs,mission_order")
        .eq("mission_id", missionId).eq("active", true).order("mission_order", { ascending: true });
      if (challengesError) throw challengesError;
      reportChallenges = (challenges || []) as ReportChallenge[];
    }
    if (!reportChallenges.length) return fail("This episode has no challenges to complete.", 409);
    const snapshotRules = episodeSnapshot?.rules && typeof episodeSnapshot.rules === "object"
      ? episodeSnapshot.rules as Record<string, unknown> : {};
    const scoreRules = snapshotRules.investigationScore && typeof snapshotRules.investigationScore === "object"
      ? snapshotRules.investigationScore as Record<string, unknown> : {};
    const weights = scoreRules.weights && typeof scoreRules.weights === "object"
      ? scoreRules.weights as Record<string, unknown> : {};
    const gradeThresholds = scoreRules.gradeThresholds && typeof scoreRules.gradeThresholds === "object"
      ? scoreRules.gradeThresholds as Record<string, unknown> : {};
    const excellentRules = scoreRules.excellent && typeof scoreRules.excellent === "object"
      ? scoreRules.excellent as Record<string, unknown> : {};
    const decisionWeight = Number.isInteger(weights.decisionQuality) ? Number(weights.decisionQuality) : 50;
    const evidenceWeight = Number.isInteger(weights.evidenceCollection) ? Number(weights.evidenceCollection) : 30;
    const inspectionWeight = Number.isInteger(weights.investigationDiscipline) ? Number(weights.investigationDiscipline) : 10;
    const containmentWeight = Number.isInteger(weights.riskContainment) ? Number(weights.riskContainment) : 10;
    const strongThreshold = Number.isInteger(gradeThresholds.strong) ? Number(gradeThresholds.strong) : 70;
    const developingThreshold = Number.isInteger(gradeThresholds.developing) ? Number(gradeThresholds.developing) : 45;
    const excellentEvidenceRatio = typeof excellentRules.evidenceCollectionRatio === "number"
      ? excellentRules.evidenceCollectionRatio : 0.75;
    const excellentMaximumRisk = Number.isInteger(excellentRules.maximumFinalRisk)
      ? Number(excellentRules.maximumFinalRisk) : 30;

    const expectedChallengeCount = Number.isInteger(reportMission.challenge_count) && Number(reportMission.challenge_count) > 0
      ? Number(reportMission.challenge_count)
      : reportChallenges.length;
    if (reportChallenges.length !== expectedChallengeCount) {
      return fail("This episode's saved challenge snapshot is incomplete. Completion is temporarily unavailable.", 409);
    }

    const eventKeys = reportChallenges.map((challenge) => `challenge:${challenge.id}`);
    const { data: answerEvents, error: eventsError } = await client.from("cybertrust_pi_simulation_events")
      .select("event_key,event_type,payload,sequence_number")
      .eq("attempt_id", attemptId)
      .eq("pi_uid", session.uid)
      .eq("event_type", "decision")
      .in("event_key", eventKeys)
      .order("sequence_number", { ascending: true });
    if (eventsError) throw eventsError;

    const answered = new Set<string>();
    for (const event of answerEvents ?? []) {
      const payload = event.payload && typeof event.payload === "object"
        ? event.payload as Record<string, unknown>
        : {};
      const challengeId = payload.challenge_id;
      if (payload.source === "cybertrust_adventure" && payload.mission_id === reportMission.id &&
        typeof challengeId === "string" && event.event_key === `challenge:${challengeId}`) {
        answered.add(challengeId);
      }
    }

    const { data: investigationEvents, error: investigationError } = await client.from("cybertrust_pi_simulation_events")
      .select("event_type,event_key,payload").eq("attempt_id", attemptId).eq("pi_uid", session.uid)
      .in("event_type", ["decision", "evidence_step"]);
    if (investigationError) throw investigationError;

    const decisionRows = (answerEvents ?? []).filter((event) => {
      const payload = event.payload && typeof event.payload === "object" ? event.payload as Record<string, unknown> : {};
      return payload.source === "cybertrust_adventure" && payload.mission_id === reportMission.id &&
        typeof payload.challenge_id === "string" && event.event_key === `challenge:${payload.challenge_id}`;
    });
    const correctDecisions = decisionRows.filter((event) => {
      const payload = event.payload && typeof event.payload === "object" ? event.payload as Record<string, unknown> : {};
      return payload.is_correct === true;
    }).length;
    const evidenceRows = (investigationEvents ?? []).filter((event) => {
      const payload = event.payload && typeof event.payload === "object" ? event.payload as Record<string, unknown> : {};
      return event.event_type === "evidence_step" && payload.source === "cybertrust_adventure" &&
        payload.mission_id === reportMission.id && typeof payload.challenge_id === "string";
    });
    const preDecisionKeys = ["challenge-scenario", "challenge-risk", "challenge-verification"];
    const preDecisionByChallenge = new Map<string, Set<string>>();
    for (const event of evidenceRows) {
      const payload = event.payload as Record<string, unknown>;
      if (typeof payload.challenge_id !== "string" || typeof payload.step_key !== "string") continue;
      if (preDecisionKeys.includes(payload.step_key)) {
        const keys = preDecisionByChallenge.get(payload.challenge_id) || new Set<string>();
        keys.add(payload.step_key);
        preDecisionByChallenge.set(payload.challenge_id, keys);
      }
    }
    const fullyInspectedChallenges = new Set([...preDecisionByChallenge.entries()]
      .filter(([, keys]) => preDecisionKeys.every((key) => keys.has(key)))
      .map(([challengeId]) => challengeId));
    const legacySceneReviews = new Set(evidenceRows.map((event) => {
      const payload = event.payload as Record<string, unknown>;
      return payload.step_key === "scene-reviewed" ? payload.challenge_id as string : "";
    }).filter(Boolean));
    const sceneReviews = new Set([...legacySceneReviews, ...fullyInspectedChallenges]).size;
    const branchEvidence = new Set(evidenceRows.map((event) => {
      const payload = event.payload as Record<string, unknown>;
      return typeof payload.challenge_id === "string" && typeof payload.step_key === "string" &&
        !["scene-reviewed", ...preDecisionKeys, "source-check", "request-check", "pressure-check"].includes(payload.step_key)
        ? `${payload.challenge_id}:${payload.step_key}` : "";
    }).filter(Boolean)).size;
    const evidenceCapacity = Number.isInteger(scoreRules.evidenceCapacity)
      ? Number(scoreRules.evidenceCapacity)
      : reportChallenges.reduce((total, challenge) => {
          const controlled = getAdventureBranch(challenge.slug || "", true);
          const exposed = getAdventureBranch(challenge.slug || "", false);
          return total + Math.max(controlled?.followUpEvidence.length || 0, exposed?.followUpEvidence.length || 0);
        }, 0);
    const decisionPoints = Math.round((correctDecisions / reportChallenges.length) * decisionWeight);
    const evidencePoints = evidenceCapacity > 0 ? Math.round((branchEvidence / evidenceCapacity) * evidenceWeight) : 0;
    const inspectionPoints = Math.round((sceneReviews / reportChallenges.length) * inspectionWeight);
    const lastDecision = [...decisionRows].reverse().find((event) => {
      const payload = event.payload && typeof event.payload === "object" ? event.payload as Record<string, unknown> : {};
      return Number.isInteger(payload.risk_after);
    });
    const finalRisk = lastDecision?.payload && typeof lastDecision.payload === "object"
      ? Number((lastDecision.payload as Record<string, unknown>).risk_after) : 30;
    const containmentPoints = Math.round((Math.max(0, Math.min(100, 100 - finalRisk)) / 100) * containmentWeight);
    const scoreTotal = decisionPoints + evidencePoints + inspectionPoints + containmentPoints;
    const investigationScore = {
      total: Math.max(0, Math.min(100, scoreTotal)),
      grade: correctDecisions === reportChallenges.length &&
        branchEvidence >= evidenceCapacity * excellentEvidenceRatio && finalRisk <= excellentMaximumRisk
        ? "Excellent" : scoreTotal >= strongThreshold ? "Strong"
        : scoreTotal >= developingThreshold ? "Developing" : "Needs practice",
      breakdown: {
        decisionQuality: { score: decisionPoints, max: 50, correct: correctDecisions, total: reportChallenges.length },
        evidenceCollection: { score: evidencePoints, max: 30, collected: branchEvidence, available: evidenceCapacity },
        investigationDiscipline: { score: inspectionPoints, max: 10, inspected: sceneReviews, total: reportChallenges.length },
        riskContainment: { score: containmentPoints, max: 10, finalRisk },
      },
    };

    const incidentTimeline = reportChallenges.map((challenge) => {
      const event = decisionRows.find((row) => {
        const payload = row.payload && typeof row.payload === "object" ? row.payload as Record<string, unknown> : {};
        return payload.challenge_id === challenge.id;
      });
      const payload = event?.payload && typeof event.payload === "object" ? event.payload as Record<string, unknown> : {};
      const selectedIndex = Number(payload.selected_index);
      const options = Array.isArray(challenge.options) ? challenge.options : [];
      const selectedOption = Number.isInteger(selectedIndex) ? options[selectedIndex] : null;
      const evidenceForStage = evidenceRows.filter((row) => {
        const item = row.payload && typeof row.payload === "object" ? row.payload as Record<string, unknown> : {};
        return item.challenge_id === challenge.id && typeof item.step_key === "string" && item.step_key !== "scene-reviewed";
      }).map((row) => {
        const item = row.payload as Record<string, unknown>;
        const branch = getAdventureBranch(challenge.slug || "", payload.is_correct === true);
        const evidenceItem = branch?.followUpEvidence.find((candidate) => candidate.key === item.step_key);
        const savedTitle = typeof item.evidence_title_snapshot === "string" ? item.evidence_title_snapshot : "";
        const savedDetail = typeof item.evidence_detail_snapshot === "string" ? item.evidence_detail_snapshot : "";
        return savedTitle || savedDetail
          ? { title: savedTitle || evidenceItem?.title || "Evidence item", detail: savedDetail || evidenceItem?.detail || "" }
          : evidenceItem ? { title: evidenceItem.title, detail: evidenceItem.detail } : null;
      }).filter((item): item is { title: string; detail: string } => Boolean(item));
      const warnings = Array.isArray(payload.warning_signs_snapshot)
        ? payload.warning_signs_snapshot.filter((item): item is string => typeof item === "string")
        : Array.isArray(challenge.warning_signs)
          ? challenge.warning_signs.filter((item): item is string => typeof item === "string") : [];
      const evidenceTitleEvent = evidenceRows.find((row) => {
        const item = row.payload && typeof row.payload === "object" ? row.payload as Record<string, unknown> : {};
        return item.challenge_id === challenge.id && typeof item.challenge_title_snapshot === "string";
      });
      const evidenceTitlePayload = evidenceTitleEvent?.payload && typeof evidenceTitleEvent.payload === "object"
        ? evidenceTitleEvent.payload as Record<string, unknown> : {};
      return {
        order: challenge.mission_order,
        title: typeof payload.challenge_title === "string" && payload.challenge_title
          ? payload.challenge_title
          : typeof evidenceTitlePayload.challenge_title_snapshot === "string"
            ? evidenceTitlePayload.challenge_title_snapshot : challenge.title,
        answered: Boolean(event),
        isCorrect: payload.is_correct === true,
        selectedAnswer: typeof payload.selected_answer === "string" && payload.selected_answer
          ? payload.selected_answer
          : typeof selectedOption === "string" ? selectedOption
          : selectedOption && typeof selectedOption === "object" && "label" in selectedOption
            ? String((selectedOption as { label: unknown }).label) : "No answer recorded",
        explanation: typeof payload.explanation_snapshot === "string"
          ? payload.explanation_snapshot : challenge.explanation || "",
        branchTitle: payload.branch && typeof payload.branch === "object" &&
          typeof (payload.branch as Record<string, unknown>).title === "string"
            ? String((payload.branch as Record<string, unknown>).title) : "",
        consequence: typeof payload.consequence === "string" ? payload.consequence : "",
        riskBefore: Number.isInteger(payload.risk_before) ? Number(payload.risk_before) : null,
        riskAfter: Number.isInteger(payload.risk_after) ? Number(payload.risk_after) : null,
        warningSigns: warnings,
        evidence: evidenceForStage,
      };
    });
    const missedWarningSigns = incidentTimeline.filter((item) => !item.isCorrect)
      .flatMap((item) => item.warningSigns.map((warning) => ({ stage: item.title, warning })));
    const incidentReview = {
      summary: missedWarningSigns.length
        ? "The incident was completed, but some decisions left warning signs insufficiently addressed. Review the timeline to see where exposure increased and how it could have been contained."
        : "The recorded decisions followed the safer response options. Review the timeline and evidence trail to reinforce the investigation process.",
      timeline: incidentTimeline,
      missedWarningSigns,
      evidenceCount: branchEvidence,
      inspectedScenes: sceneReviews,
      finalRisk,
    };

    const missingCount = reportChallenges.filter((challenge) => !answered.has(challenge.id)).length;
    if (missingCount > 0) {
      return NextResponse.json({
        error: "Complete every challenge before finishing this episode.",
        remainingChallenges: missingCount,
        completedChallenges: answered.size,
        totalChallenges: reportChallenges.length,
      }, {
        status: 409,
        headers: { "Cache-Control": "no-store" },
      });
    }

    const reward = Number.isInteger(snapshotRules.completionXp)
      ? Number(snapshotRules.completionXp) : reportMission.completion_xp;
    if (!Number.isInteger(reward) || reward < 0 || reward > 500) {
      throw new Error("Episode completion reward is outside the supported range.");
    }

    if (attempt.status === "completed") {
      const { data: completion, error: completionError } = await client.rpc("complete_cybertrust_pi_simulation_attempt", {
        p_pi_uid: session.uid,
        p_attempt_id: attemptId,
        p_xp_reward: reward,
        p_metadata: {
          source: "cybertrust_adventure",
          mission_id: reportMission.id,
          mission_slug: reportMission.slug,
          campaign_id: reportMission.campaign_id,
          answered_challenges: answered.size,
          total_challenges: reportChallenges.length,
        },
      });
      if (completionError) throw completionError;
      return NextResponse.json({
        completed: true,
        alreadyCompleted: true,
        mission: { id: reportMission.id, slug: reportMission.slug, title: reportMission.title },
        completion,
        investigationScore,
        incidentReview,
      }, { headers: { "Cache-Control": "private, no-store" } });
    }

    const { data: completion, error: completionError } = await client.rpc("complete_cybertrust_pi_simulation_attempt", {
      p_pi_uid: session.uid,
      p_attempt_id: attemptId,
      p_xp_reward: reward,
      p_metadata: {
        source: "cybertrust_adventure",
        mission_id: reportMission.id,
        mission_slug: reportMission.slug,
        campaign_id: reportMission.campaign_id,
        answered_challenges: answered.size,
        total_challenges: reportChallenges.length,
      },
    });
    if (completionError) throw completionError;

    return NextResponse.json({
      completed: true,
      alreadyCompleted: false,
      mission: { id: reportMission.id, slug: reportMission.slug, title: reportMission.title },
      completion,
      investigationScore,
      incidentReview,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (cause) {
    console.error("[Pi Adventure] Episode completion failed:", cause);
    return fail("We could not complete this episode. Please try again.", 503);
  }
}
