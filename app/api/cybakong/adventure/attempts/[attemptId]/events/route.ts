import { NextRequest, NextResponse } from "next/server";
import { getChallengeEvidence } from "@/lib/pi-adventure/evidence-content";
import { getAdventureEvidence } from "@/lib/pi-adventure/branching-content";
import { publicSimulationAdmin, publicSimulationUser, simulationFail, rejectCrossOrigin } from "@/lib/cybakong-public/simulation-api";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const STEP_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;
type Ctx = { params: Promise<{ attemptId: string }> };

export async function GET(request: NextRequest, { params }: Ctx) {
  const userId = publicSimulationUser(request);
  if (!userId) return simulationFail("Your CybaKong session has expired. Please sign in again.", 401);
  const { attemptId } = await params;
  if (!UUID_RE.test(attemptId)) return simulationFail("The episode attempt identifier is invalid.", 400);
  try {
    const db = publicSimulationAdmin();
    const { data: attempt, error } = await db.from("cybakong_public_adventure_attempts")
      .select("id,user_id,mission_id,status").eq("id", attemptId).eq("user_id", userId).maybeSingle();
    if (error) throw error;
    if (!attempt) return simulationFail("This episode attempt was not found.", 404);
    const { data: events, error: eventsError } = await db.from("cybakong_public_adventure_events")
      .select("event_key,event_type,stage_id,option_id,payload,sequence_number,created_at")
      .eq("attempt_id", attemptId).eq("user_id", userId).order("sequence_number", { ascending: true });
    if (eventsError) throw eventsError;
    return NextResponse.json({
      attempt: { id: attempt.id, status: attempt.status },
      events: (events ?? []).filter((event) => event.event_key !== "episode:snapshot"),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong public Adventure] Event restore failed:", error);
    return simulationFail("We could not restore this episode's progress.", 503);
  }
}

export async function POST(request: NextRequest, { params }: Ctx) {
  if (rejectCrossOrigin(request)) return simulationFail("Request origin was not accepted.", 403);
  const userId = publicSimulationUser(request);
  if (!userId) return simulationFail("Your CybaKong session has expired. Please sign in again.", 401);
  const { attemptId } = await params;
  if (!UUID_RE.test(attemptId)) return simulationFail("The episode attempt identifier is invalid.", 400);
  let body: unknown;
  try { body = await request.json(); } catch { return simulationFail("Provide a valid investigation event.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return simulationFail("Provide a valid investigation event.", 400);
  const input = body as Record<string, unknown>;
  if (typeof input.challengeId !== "string" || !UUID_RE.test(input.challengeId)) return simulationFail("The challenge identifier is invalid.", 400);
  if (input.action !== "opened" && input.action !== "evidence_answer") return simulationFail("The investigation action is not supported.", 400);
  if (input.action === "opened" && (typeof input.stepKey !== "string" || !STEP_RE.test(input.stepKey))) return simulationFail("The evidence step identifier is invalid.", 400);
  if (input.action === "evidence_answer" && (!Number.isInteger(input.selectedIndex) || Number(input.selectedIndex) < 0 || Number(input.selectedIndex) > 20)) return simulationFail("The selected evidence response is invalid.", 400);
  try {
    const db = publicSimulationAdmin();
    const { data: attempt, error } = await db.from("cybakong_public_adventure_attempts")
      .select("id,user_id,mission_id,status").eq("id", attemptId).eq("user_id", userId).maybeSingle();
    if (error) throw error;
    if (!attempt || attempt.status !== "in_progress") return simulationFail("This episode attempt is not active.", 409);
    const { data: snapshotRow, error: snapshotError } = await db.from("cybakong_public_adventure_events")
      .select("payload").eq("attempt_id", attemptId).eq("user_id", userId).eq("event_key", "episode:snapshot").maybeSingle();
    if (snapshotError) throw snapshotError;
    const root = snapshotRow?.payload && typeof snapshotRow.payload === "object" ? snapshotRow.payload as Record<string, unknown> : {};
    const snapshot = root.snapshot && typeof root.snapshot === "object" ? root.snapshot as Record<string, unknown> : null;
    if (!snapshot || root.source !== "cybakong_public_adventure" || root.mission_id !== attempt.mission_id || !Array.isArray(snapshot.challenges)) {
      return simulationFail("The saved episode snapshot is invalid.", 409);
    }
    const challenge = (snapshot.challenges as Record<string, unknown>[]).find((item) => item.id === input.challengeId);
    if (!challenge) return simulationFail("This challenge is not part of the episode.", 404);
    const slug = typeof challenge.slug === "string" ? challenge.slug : "";
    const title = typeof challenge.title === "string" ? challenge.title : "";
    const scene = typeof challenge.scenario_text === "string" ? challenge.scenario_text : "";
    const options = Array.isArray(challenge.options) ? challenge.options : [];
    let eventKey: string, eventType: "evidence_step" | "evidence_answer", optionId: string | null = null;
    let payload: Record<string, unknown>;
    if (input.action === "opened") {
      const stepKey = input.stepKey as string;
      const pre = getChallengeEvidence({ title, description: typeof challenge.description === "string" ? challenge.description : null, scenario_text: scene });
      const isPre = pre.some((item) => item.key === stepKey);
      let branchPath: "controlled" | "exposed" | null = null;
      if (stepKey !== "scene-reviewed" && !isPre) {
        const { data: decision, error: decisionError } = await db.from("cybakong_public_adventure_events")
          .select("payload").eq("attempt_id", attemptId).eq("event_key", `challenge:${input.challengeId}`).maybeSingle();
        if (decisionError) throw decisionError;
        const decisionPayload = decision?.payload && typeof decision.payload === "object" ? decision.payload as Record<string, unknown> : {};
        branchPath = decisionPayload.is_correct === true ? "controlled" : decisionPayload.is_correct === false ? "exposed" : null;
        if (!branchPath) return simulationFail("Make a decision before opening follow-up evidence.", 409);
        const branch = challenge.branching_content && typeof challenge.branching_content === "object" ? (challenge.branching_content as Record<string, unknown>)[branchPath] as Record<string, unknown> | undefined : undefined;
        const allowed = Array.isArray(branch?.followUpEvidence) ? (branch!.followUpEvidence as Record<string, unknown>[]).some((item) => item.key === stepKey) : getAdventureEvidence(slug, branchPath, stepKey);
        if (!allowed) return simulationFail("That evidence is not available on this decision path.", 409);
      }
      const branch = branchPath && challenge.branching_content && typeof challenge.branching_content === "object" ? (challenge.branching_content as Record<string, unknown>)[branchPath] as Record<string, unknown> | undefined : undefined;
      const evidence = stepKey === "scene-reviewed" ? { title, detail: scene } : isPre ? pre.find((item) => item.key === stepKey) : Array.isArray(branch?.followUpEvidence) ? (branch!.followUpEvidence as Record<string, unknown>[]).find((item) => item.key === stepKey) : null;
      eventKey = `evidence-step:${input.challengeId}:${stepKey}`; eventType = "evidence_step";
      payload = { source: "cybakong_public_adventure", mission_id: attempt.mission_id, challenge_id: input.challengeId, challenge_title_snapshot: title, step_key: stepKey, evidence_title_snapshot: evidence?.title || "", evidence_detail_snapshot: evidence?.detail || "", scene_text_snapshot: stepKey === "scene-reviewed" ? scene : "", investigation_phase: isPre ? "pre_decision" : stepKey === "scene-reviewed" ? "scene_review" : "branch_follow_up", action: "opened" };
    } else {
      const index = Number(input.selectedIndex);
      if (index >= options.length) return simulationFail("The selected evidence response is out of range.", 400);
      const selected = options[index];
      eventKey = `evidence-answer:${input.challengeId}`; eventType = "evidence_answer"; optionId = String(index);
      payload = { source: "cybakong_public_adventure", mission_id: attempt.mission_id, challenge_id: input.challengeId, challenge_title_snapshot: title, selected_index: index, selected_answer_snapshot: typeof selected === "string" ? selected : selected && typeof selected === "object" && "label" in selected ? String((selected as {label:unknown}).label) : "", action: "evidence_answer" };
    }
    const { data: recorded, error: recordError } = await db.rpc("record_cybakong_public_adventure_event", {
      p_user_id: userId, p_attempt_id: attemptId, p_event_key: eventKey, p_event_type: eventType,
      p_stage_id: slug || String(challenge.id), p_option_id: optionId, p_payload: payload,
    });
    if (recordError) throw recordError;
    const { data: saved, error: savedError } = await db.from("cybakong_public_adventure_events")
      .select("event_type,event_key,option_id,payload,sequence_number,created_at")
      .eq("attempt_id", attemptId).eq("user_id", userId).eq("event_key", eventKey).maybeSingle();
    if (savedError) throw savedError;
    if (!saved) throw new Error("The investigation event could not be confirmed.");
    return NextResponse.json({ saved: true, duplicate: Boolean(recorded && typeof recorded === "object" && "duplicate" in recorded && recorded.duplicate === true), event: { eventType: saved.event_type, eventKey: saved.event_key, optionId: saved.option_id, payload: saved.payload, sequenceNumber: saved.sequence_number, createdAt: saved.created_at } }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong public Adventure] Event write failed:", error);
    return simulationFail("We could not save this investigation step. Please try again.", 503);
  }
}
