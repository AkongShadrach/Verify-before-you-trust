import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getAdventureBranch } from "@/lib/pi-adventure/branching-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE_NAME = "cybertrust_pi_session";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("Provide a valid answer submission.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return fail("Provide a valid answer submission.", 400);
  }

  const input = body as Record<string, unknown>;
  const challengeId = input.challengeId;
  const selectedIndex = input.selectedIndex;
  if (typeof challengeId !== "string" || !UUID_RE.test(challengeId) ||
    typeof selectedIndex !== "number" || !Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex > 20) {
    return fail("The challenge or selected answer is invalid.", 400);
  }

  try {
    const client = admin();
    const { data: profile, error: profileError } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Sign in again.", 403);

    const { data: attempt, error: attemptError } = await client.from("cybertrust_pi_simulation_attempts")
      .select("id,pi_uid,scenario_id,scenario_category,status,metadata,risk_score")
      .eq("id", attemptId).eq("pi_uid", session.uid).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt) return fail("This episode attempt was not found.", 404);
    const metadata = attempt.metadata && typeof attempt.metadata === "object"
      ? attempt.metadata as Record<string, unknown>
      : {};
    const missionId = metadata.mission_id;
    if (attempt.status !== "in_progress" || attempt.scenario_category !== "cybertrust_adventure" ||
      metadata.source !== "cybertrust_adventure" || typeof missionId !== "string" ||
      attempt.scenario_id !== `adventure:${missionId}`) {
      return fail("This episode attempt is not available for answers.", 409);
    }

    const { data: snapshotEvent, error: snapshotError } = await client.from("cybertrust_pi_simulation_events")
      .select("payload").eq("attempt_id", attemptId).eq("event_key", "episode:snapshot").maybeSingle();
    if (snapshotError) throw snapshotError;
    const snapshotPayload = snapshotEvent?.payload && typeof snapshotEvent.payload === "object"
      ? snapshotEvent.payload as Record<string, unknown> : {};
    const hasSnapshot = Boolean(snapshotEvent);
    if (hasSnapshot && (snapshotPayload.source !== "cybertrust_adventure" ||
      snapshotPayload.mission_id !== missionId || !snapshotPayload.snapshot ||
      typeof snapshotPayload.snapshot !== "object")) {
      return fail("The saved episode snapshot is invalid.", 409);
    }
    const snapshot = snapshotPayload.snapshot && typeof snapshotPayload.snapshot === "object"
      ? snapshotPayload.snapshot as Record<string, unknown> : {};
    const snapshotRules = snapshot.rules && typeof snapshot.rules === "object"
      ? snapshot.rules as Record<string, unknown> : {};
    const riskRules = snapshotRules.risk && typeof snapshotRules.risk === "object"
      ? snapshotRules.risk as Record<string, unknown> : {};
    const initialRisk = Number.isInteger(riskRules.initial) ? Number(riskRules.initial) : 30;
    const correctRiskDelta = Number.isInteger(riskRules.correctDelta) ? Number(riskRules.correctDelta) : -8;
    const incorrectRiskDelta = Number.isInteger(riskRules.incorrectDelta) ? Number(riskRules.incorrectDelta) : 15;
    const minimumRisk = Number.isInteger(riskRules.minimum) ? Number(riskRules.minimum) : 0;
    const maximumRisk = Number.isInteger(riskRules.maximum) ? Number(riskRules.maximum) : 100;

    const frozenChallenges = Array.isArray(snapshot.challenges)
      ? snapshot.challenges as Record<string, unknown>[] : null;
    const frozenChallenge = frozenChallenges?.find((item) => item.id === challengeId);
    if (frozenChallenges && !frozenChallenge) {
      return fail("This challenge is not part of the episode snapshot.", 404);
    }

    let sourceChallenge: Record<string, unknown>;
    if (frozenChallenge) {
      sourceChallenge = frozenChallenge;
    } else {
      // Legacy attempts created before episode snapshots retain their original live-row behavior.
      const { data: legacyChallenge, error: challengeError } = await client.from("challenge_definitions")
        .select("id,slug,title,options,correct_choice_index,explanation,warning_signs,mission_order,active")
        .eq("id", challengeId).eq("mission_id", missionId).eq("active", true).maybeSingle();
      if (challengeError) throw challengeError;
      if (!legacyChallenge) return fail("This challenge does not belong to the active episode.", 404);
      sourceChallenge = legacyChallenge as unknown as Record<string, unknown>;
    }

    const requiredInvestigationKeys = ["challenge-scenario", "challenge-risk", "challenge-verification"];
    const { data: inspectedEvents, error: inspectedError } = await client.from("cybertrust_pi_simulation_events")
      .select("event_key").eq("attempt_id", attemptId).eq("pi_uid", session.uid)
      .eq("event_type", "evidence_step")
      .in("event_key", requiredInvestigationKeys.map((key) => `evidence-step:${challengeId}:${key}`));
    if (inspectedError) throw inspectedError;
    const inspectedKeys = new Set((inspectedEvents || []).map((event) => event.event_key));
    if (requiredInvestigationKeys.some((key) => !inspectedKeys.has(`evidence-step:${challengeId}:${key}`))) {
      return fail("Inspect and save all three scenario investigation clues before making this decision.", 409);
    }

    const challengeIdFromSnapshot = sourceChallenge.id;
    const options = Array.isArray(sourceChallenge.options) ? sourceChallenge.options : [];
    if ((selectedIndex as number) >= options.length) return fail("The selected answer is out of range.", 400);
    const correctIndex = sourceChallenge.correct_choice_index;
    if (!Number.isInteger(correctIndex) || Number(correctIndex) < 0 || Number(correctIndex) >= options.length) {
      throw new Error("Challenge answer key is not configured correctly.");
    }
    const challengeSlug = typeof sourceChallenge.slug === "string" ? sourceChallenge.slug : "";
    const challengeTitle = typeof sourceChallenge.title === "string" ? sourceChallenge.title : "";
    const challengeExplanation = typeof sourceChallenge.explanation === "string" ? sourceChallenge.explanation : "";
    const challengeWarnings = Array.isArray(sourceChallenge.warning_signs) ? sourceChallenge.warning_signs : [];
    const timeLimit = Number(sourceChallenge.time_limit_seconds);
    let timedOut = false;
    if (Number.isInteger(timeLimit) && timeLimit > 0) {
      const { data: startEvent, error: startError } = await client.from("cybertrust_pi_simulation_events")
        .select("created_at").eq("attempt_id", attemptId).eq("pi_uid", session.uid)
        .eq("event_key", `challenge-start:${challengeIdFromSnapshot}`).maybeSingle();
      if (startError) throw startError;
      if (!startEvent?.created_at) return fail("Start the timed challenge before submitting a decision.", 409);
      const startedAt = new Date(startEvent.created_at).getTime();
      if (!Number.isFinite(startedAt)) throw new Error("The saved challenge start time is invalid.");
      timedOut = Date.now() > startedAt + timeLimit * 1000;
    }

    const eventKey = `challenge:${challengeIdFromSnapshot}`;
    const isCorrect = !timedOut && (selectedIndex as number) === Number(correctIndex);
    const previousRisk = Number.isInteger(attempt.risk_score) ? attempt.risk_score : initialRisk;
    const riskDelta = isCorrect ? correctRiskDelta : incorrectRiskDelta;
    const nextRisk = Math.max(minimumRisk, Math.min(maximumRisk, previousRisk + riskDelta));
    const frozenBranching = sourceChallenge.branching_content && typeof sourceChallenge.branching_content === "object"
      ? sourceChallenge.branching_content as Record<string, unknown> : null;
    const frozenBranch = frozenBranching?.[isCorrect ? "controlled" : "exposed"];
    const branch = frozenBranch && typeof frozenBranch === "object"
      ? frozenBranch as Record<string, unknown>
      : getAdventureBranch(challengeSlug, isCorrect);
    const consequence = branch?.consequence || (isCorrect
      ? "You used a safer response. The immediate risk is reduced, and you keep control of the situation."
      : "That choice increases exposure. The situation can still be contained, but you must respond more carefully from here.");
    // Read the reward values from the immutable episode snapshot. This is a
    // display/report value only; the existing Pi completion RPC remains the
    // sole authority that credits XP and enforces first-completion/replay rules.
    const baseXp = Number.isInteger(sourceChallenge.base_xp) && Number(sourceChallenge.base_xp) > 0
      ? Number(sourceChallenge.base_xp) : 0;
    const bonusXp = Number.isInteger(sourceChallenge.bonus_xp) && Number(sourceChallenge.bonus_xp) > 0
      ? Number(sourceChallenge.bonus_xp) : 0;
    const challengeXp = isCorrect && metadata.retry_only !== true ? baseXp + bonusXp : 0;
    const { data: recorded, error: recordError } = await client.rpc("record_cybertrust_pi_simulation_event", {
      p_pi_uid: session.uid,
      p_attempt_id: attemptId,
      p_event_key: eventKey,
      p_event_type: "decision",
      p_stage_id: challengeSlug || String(challengeIdFromSnapshot),
      p_option_id: String(selectedIndex),
      p_risk_score: nextRisk,
      p_payload: {
        source: "cybertrust_adventure",
        mission_id: missionId,
        challenge_id: challengeIdFromSnapshot,
        selected_index: selectedIndex,
        timed_out: timedOut,
        // Snapshot submitted content so historical records survive later challenge edits.
        selected_answer: typeof options[selectedIndex as number] === "string"
          ? options[selectedIndex as number]
          : options[selectedIndex as number] && typeof options[selectedIndex as number] === "object" &&
            "label" in options[selectedIndex as number]
            ? String((options[selectedIndex as number] as { label: unknown }).label)
            : "",
        challenge_title: challengeTitle,
        explanation_snapshot: challengeExplanation,
        warning_signs_snapshot: challengeWarnings.filter((item: unknown): item is string => typeof item === "string"),
        is_correct: isCorrect,
        challenge_xp: challengeXp,
        base_xp: baseXp,
        bonus_xp: bonusXp,
        risk_before: previousRisk,
        risk_after: nextRisk,
        risk_delta: riskDelta,
        consequence,
        branch,
      },
    });
    if (recordError) {
      const message = String(recordError.message || "");
      if (/not in progress|not found|not owned/i.test(message)) return fail("This episode attempt is no longer active.", 409);
      throw recordError;
    }

    // Read the persisted event so retries always return the original submitted answer.
    const { data: savedEvent, error: savedEventError } = await client.from("cybertrust_pi_simulation_events")
      .select("option_id,payload").eq("attempt_id", attemptId).eq("event_key", eventKey).maybeSingle();
    if (savedEventError) throw savedEventError;
    if (!savedEvent) throw new Error("The saved answer event could not be confirmed.");

    const savedPayload = savedEvent.payload && typeof savedEvent.payload === "object"
      ? savedEvent.payload as Record<string, unknown>
      : {};
    const savedIndex = Number(savedPayload.selected_index ?? savedEvent.option_id);
    const savedIsCorrect = savedPayload.is_correct === true;
    const savedRisk = Number.isInteger(savedPayload.risk_after) ? Number(savedPayload.risk_after) : nextRisk;
    const savedConsequence = typeof savedPayload.consequence === "string" ? savedPayload.consequence : consequence;
    const savedBranch = savedPayload.branch && typeof savedPayload.branch === "object" ? savedPayload.branch : branch;
    const duplicate = Boolean(recorded && typeof recorded === "object" &&
      "duplicate" in recorded && recorded.duplicate === true);

    return NextResponse.json({
      saved: true,
      duplicate,
      answer: {
        challengeId: String(challengeIdFromSnapshot),
        selectedIndex: Number.isInteger(savedIndex) ? savedIndex : null,
        isCorrect: savedIsCorrect,
        timedOut: savedPayload.timed_out === true,
        xpEarned: Number.isInteger(savedPayload.challenge_xp) ? Number(savedPayload.challenge_xp) : challengeXp,
        baseXp: Number.isInteger(savedPayload.base_xp) ? Number(savedPayload.base_xp) : baseXp,
        bonusXp: Number.isInteger(savedPayload.bonus_xp) ? Number(savedPayload.bonus_xp) : bonusXp,
        riskScore: savedRisk,
        riskDelta: Number.isInteger(savedPayload.risk_delta) ? Number(savedPayload.risk_delta) : riskDelta,
        consequence: savedConsequence,
        branch: savedBranch,
        path: savedIsCorrect ? "controlled" : "exposed",
        explanation: typeof savedPayload.explanation_snapshot === "string"
          ? savedPayload.explanation_snapshot : challengeExplanation,
        warningSigns: Array.isArray(savedPayload.warning_signs_snapshot)
          ? savedPayload.warning_signs_snapshot.filter((item): item is string => typeof item === "string")
          : challengeWarnings,
      },
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (cause) {
    console.error("[Pi Adventure] Answer submission failed:", cause);
    return fail("We could not save this answer. Please try again.", 503);
  }
}
