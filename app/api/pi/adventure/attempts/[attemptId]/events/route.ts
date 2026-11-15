import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getAdventureEvidence } from "@/lib/pi-adventure/branching-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE_NAME = "cybertrust_pi_session";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const STEP_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;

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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ attemptId: string }> },
) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const { attemptId } = await params;
  if (!UUID_RE.test(attemptId)) return fail("The episode attempt identifier is invalid.", 400);
  try {
    const client = admin();
    const { data: attempt, error: attemptError } = await client.from("cybertrust_pi_simulation_attempts")
      .select("id,pi_uid,scenario_id,scenario_category,status,metadata")
      .eq("id", attemptId).eq("pi_uid", session.uid).maybeSingle();
    if (attemptError) throw attemptError;
    if (!attempt) return fail("This episode attempt was not found.", 404);
    const metadata = attempt.metadata && typeof attempt.metadata === "object"
      ? attempt.metadata as Record<string, unknown> : {};
    const missionId = metadata.mission_id;
    if (attempt.scenario_category !== "cybertrust_adventure" ||
      metadata.source !== "cybertrust_adventure" || typeof missionId !== "string" ||
      attempt.scenario_id !== `adventure:${missionId}`) {
      return fail("This is not a valid CyberTrust Adventure attempt.", 409);
    }
    const { data: events, error: eventsError } = await client.from("cybertrust_pi_simulation_events")
      .select("event_key,event_type,stage_id,option_id,payload,sequence_number,created_at")
      .eq("attempt_id", attemptId).eq("pi_uid", session.uid)
      .order("sequence_number", { ascending: true });
    if (eventsError) throw eventsError;
    return NextResponse.json({ attempt: { id: attempt.id, status: attempt.status }, events: (events ?? []).filter((event) => event.event_key !== "episode:snapshot") }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (cause) {
    console.error("[Pi Adventure] Investigation restore failed:", cause);
    return fail("We could not restore this episode's progress.", 503);
  }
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
    return fail("Provide a valid investigation event.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return fail("Provide a valid investigation event.", 400);
  }

  const input = body as Record<string, unknown>;
  const challengeId = input.challengeId;
  const action = input.action;
  const stepKey = input.stepKey;
  const selectedIndex = input.selectedIndex;

  if (typeof challengeId !== "string" || !UUID_RE.test(challengeId)) {
    return fail("The challenge identifier is invalid.", 400);
  }
  if (action !== "opened" && action !== "evidence_answer") {
    return fail("The investigation action is not supported.", 400);
  }
  if (action === "opened" && (typeof stepKey !== "string" || !STEP_RE.test(stepKey))) {
    return fail("The evidence step identifier is invalid.", 400);
  }
  if (action === "evidence_answer" &&
    (typeof selectedIndex !== "number" || !Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex > 20)) {
    return fail("The selected evidence response is invalid.", 400);
  }

  try {
    const client = admin();
    const { data: profile, error: profileError } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified. Sign in again.", 403);

    const { data: attempt, error: attemptError } = await client.from("cybertrust_pi_simulation_attempts")
      .select("id,pi_uid,scenario_id,scenario_category,status,metadata")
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
      return fail("This episode attempt is not available for investigation.", 409);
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
    const frozenChallenges = Array.isArray(snapshot.challenges)
      ? snapshot.challenges as Record<string, unknown>[] : null;
    const frozenChallenge = frozenChallenges?.find((item) => item.id === challengeId);

    let challenge: Record<string, unknown>;
    if (frozenChallenges) {
      if (!frozenChallenge) return fail("This challenge is not part of the episode snapshot.", 404);
      challenge = frozenChallenge;
    } else {
      // Legacy attempts without snapshots continue using their original live challenge row.
      const { data: legacyChallenge, error: challengeError } = await client.from("challenge_definitions")
        .select("id,slug,title,scenario_text,options,active").eq("id", challengeId)
        .eq("mission_id", missionId).eq("active", true).maybeSingle();
      if (challengeError) throw challengeError;
      if (!legacyChallenge) return fail("This challenge does not belong to the active episode.", 404);
      challenge = legacyChallenge as unknown as Record<string, unknown>;
    }

    const challengeSlug = typeof challenge.slug === "string" ? challenge.slug : "";
    const challengeTitle = typeof challenge.title === "string" ? challenge.title : "";
    const challengeScene = typeof challenge.scenario_text === "string" ? challenge.scenario_text : "";
    const challengeOptions = Array.isArray(challenge.options) ? challenge.options : [];
    const frozenBranching = challenge.branching_content && typeof challenge.branching_content === "object"
      ? challenge.branching_content as Record<string, unknown> : null;

    let eventKey: string;
    let eventType: "evidence_step" | "evidence_answer";
    let stageId = challengeSlug || String(challenge.id);
    let optionId: string | null = null;
    let payload: Record<string, unknown>;

    if (action === "opened") {
      let branchPath: "controlled" | "exposed" | null = null;
      const preDecisionEvidence = {
        "source-check": { title: "Verify the source", detail: "A familiar name, profile, logo, phone number or account handle can be copied. Treat the identity as unverified until you confirm it through a separate channel you already trust." },
        "request-check": { title: "Examine the request", detail: "Identify the exact action being requested: payment, transfer, login, approval, link visit, personal information, OTP, PIN, password or wallet secret. Never provide a secret or approve access just because someone asks." },
        "pressure-check": { title: "Look for pressure and warning signs", detail: "Threats, rushed deadlines, emotional pressure and instructions to keep the request secret can interfere with careful judgement. Pause and verify the claim independently before acting." },
      } as const;
      const isPreDecisionEvidence = typeof stepKey === "string" && Object.prototype.hasOwnProperty.call(preDecisionEvidence, stepKey);
      if (stepKey !== "scene-reviewed" && !isPreDecisionEvidence) {
        const { data: decision, error: decisionError } = await client.from("cybertrust_pi_simulation_events")
          .select("payload").eq("attempt_id", attemptId).eq("event_key", `challenge:${challengeId}`).maybeSingle();
        if (decisionError) throw decisionError;
        const decisionPayload = decision?.payload && typeof decision.payload === "object"
          ? decision.payload as Record<string, unknown> : {};
        branchPath = decisionPayload.is_correct === true ? "controlled" : decisionPayload.is_correct === false ? "exposed" : null;
        if (!branchPath || !(frozenBranching
          ? frozenBranching[branchPath] && typeof frozenBranching[branchPath] === "object"
            ? ((frozenBranching[branchPath] as Record<string, unknown>).followUpEvidence as Array<Record<string, unknown>> | undefined)
                ?.find((item) => item.key === stepKey)
            : null
          : getAdventureEvidence(challengeSlug, branchPath, stepKey as string))) {
          return fail("That evidence is not available on this decision path.", 409);
        }
      }
      eventKey = `evidence-step:${challengeId}:${stepKey}`;
      eventType = "evidence_step";
      const evidenceSnapshot = stepKey === "scene-reviewed"
        ? { title: challengeTitle || "Situation review", detail: challengeScene }
        : isPreDecisionEvidence
          ? preDecisionEvidence[stepKey as keyof typeof preDecisionEvidence]
          : (frozenBranching
          ? frozenBranching[branchPath as "controlled" | "exposed"] && typeof frozenBranching[branchPath as "controlled" | "exposed"] === "object"
            ? ((frozenBranching[branchPath as "controlled" | "exposed"] as Record<string, unknown>).followUpEvidence as Array<Record<string, unknown>> | undefined)
                ?.find((item) => item.key === stepKey)
            : null
          : getAdventureEvidence(challengeSlug, branchPath as "controlled" | "exposed", stepKey as string));
      payload = {
        source: "cybertrust_adventure",
        mission_id: missionId,
        challenge_id: challengeId,
        challenge_title_snapshot: challengeTitle,
        step_key: stepKey,
        evidence_title_snapshot: evidenceSnapshot?.title || "",
        evidence_detail_snapshot: evidenceSnapshot?.detail || "",
        scene_text_snapshot: stepKey === "scene-reviewed" ? challengeScene : "",
        investigation_phase: isPreDecisionEvidence ? "pre_decision" : stepKey === "scene-reviewed" ? "scene_review" : "branch_follow_up",
        action: "opened",
      };
    } else {
      const options = challengeOptions;
      if ((selectedIndex as number) >= options.length) return fail("The selected evidence response is out of range.", 400);
      eventKey = `evidence-answer:${challengeId}`;
      eventType = "evidence_answer";
      optionId = String(selectedIndex);
      const selectedOption = challengeOptions[selectedIndex as number];
      payload = {
        source: "cybertrust_adventure",
        mission_id: missionId,
        challenge_id: challengeId,
        challenge_title_snapshot: challengeTitle,
        selected_index: selectedIndex,
        selected_answer_snapshot: typeof selectedOption === "string" ? selectedOption
          : selectedOption && typeof selectedOption === "object" && "label" in selectedOption
            ? String((selectedOption as { label: unknown }).label) : "",
        action: "evidence_answer",
      };
    }

    const { data: recorded, error: recordError } = await client.rpc("record_cybertrust_pi_simulation_event", {
      p_pi_uid: session.uid,
      p_attempt_id: attemptId,
      p_event_key: eventKey,
      p_event_type: eventType,
      p_stage_id: stageId,
      p_option_id: optionId,
      p_payload: payload,
    });
    if (recordError) {
      const message = String(recordError.message || "");
      if (/not in progress|not found|not owned/i.test(message)) return fail("This episode attempt is no longer active.", 409);
      throw recordError;
    }

    const { data: savedEvent, error: savedError } = await client.from("cybertrust_pi_simulation_events")
      .select("event_type,event_key,option_id,payload,sequence_number,created_at")
      .eq("attempt_id", attemptId).eq("event_key", eventKey).maybeSingle();
    if (savedError) throw savedError;
    if (!savedEvent) throw new Error("The investigation event could not be confirmed.");

    return NextResponse.json({
      saved: true,
      duplicate: Boolean(recorded && typeof recorded === "object" &&
        "duplicate" in recorded && recorded.duplicate === true),
      event: {
        eventType: savedEvent.event_type,
        eventKey: savedEvent.event_key,
        optionId: savedEvent.option_id,
        payload: savedEvent.payload,
        sequenceNumber: savedEvent.sequence_number,
        createdAt: savedEvent.created_at,
      },
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (cause) {
    console.error("[Pi Adventure] Investigation event failed:", cause);
    return fail("We could not save this investigation step. Please try again.", 503);
  }
}
