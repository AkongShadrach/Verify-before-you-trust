import { NextRequest, NextResponse } from "next/server";
import { publicSimulationAdmin, publicSimulationUser, simulationFail, rejectCrossOrigin } from "@/lib/cybakong-public/simulation-api";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export async function POST(request: NextRequest, { params }: { params: Promise<{ attemptId: string }> }) {
  if (rejectCrossOrigin(request)) return simulationFail("Request origin was not accepted.", 403);
  const userId = publicSimulationUser(request);
  if (!userId) return simulationFail("Your CybaKong session has expired. Please sign in again.", 401);
  const { attemptId } = await params;
  if (!UUID_RE.test(attemptId)) return simulationFail("The episode attempt identifier is invalid.", 400);
  let body: unknown;
  try { body = await request.json(); } catch { return simulationFail("Provide a valid challenge start request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body) || typeof (body as Record<string,unknown>).challengeId !== "string" || !UUID_RE.test(String((body as Record<string,unknown>).challengeId))) return simulationFail("The challenge identifier is invalid.", 400);
  const challengeId = String((body as Record<string,unknown>).challengeId);
  try {
    const db = publicSimulationAdmin();
    const { data: attempt, error } = await db.from("cybakong_public_adventure_attempts")
      .select("id,user_id,mission_id,status").eq("id",attemptId).eq("user_id",userId).maybeSingle();
    if (error) throw error;
    if (!attempt || attempt.status !== "in_progress") return simulationFail("This episode attempt is not active.",409);
    const { data: snapshotRow, error: snapshotError } = await db.from("cybakong_public_adventure_events")
      .select("payload").eq("attempt_id",attemptId).eq("user_id",userId).eq("event_key","episode:snapshot").maybeSingle();
    if (snapshotError) throw snapshotError;
    const root = snapshotRow?.payload && typeof snapshotRow.payload === "object" ? snapshotRow.payload as Record<string,unknown> : {};
    const snapshot = root.snapshot && typeof root.snapshot === "object" ? root.snapshot as Record<string,unknown> : null;
    if (!snapshot || root.source !== "cybakong_public_adventure" || root.mission_id !== attempt.mission_id || !Array.isArray(snapshot.challenges)) return simulationFail("The saved episode snapshot is invalid.",409);
    const challenge = (snapshot.challenges as Record<string,unknown>[]).find(item=>item.id===challengeId);
    if (!challenge) return simulationFail("This challenge is not part of the episode.",404);
    const key = `challenge-start:${challengeId}`;
    const { data: existing, error: existingError } = await db.from("cybakong_public_adventure_events").select("created_at").eq("attempt_id",attemptId).eq("user_id",userId).eq("event_key",key).maybeSingle();
    if (existingError) throw existingError;
    if (!existing) {
      const { error: saveError } = await db.rpc("record_cybakong_public_adventure_event", {
        p_user_id:userId,p_attempt_id:attemptId,p_event_key:key,p_event_type:"challenge_started",
        p_stage_id:String(challenge.slug || challengeId),p_option_id:null,
        p_payload:{source:"cybakong_public_adventure",mission_id:attempt.mission_id,challenge_id:challengeId,started_at:new Date().toISOString()}
      });
      if (saveError) throw saveError;
    }
    const { data: saved, error: savedError } = await db.from("cybakong_public_adventure_events").select("created_at")
      .eq("attempt_id",attemptId).eq("user_id",userId).eq("event_key",key).maybeSingle();
    if (savedError) throw savedError;
    if (!saved?.created_at) throw new Error("The challenge start time could not be confirmed.");
    return NextResponse.json({startedAt:saved.created_at,timeLimitSeconds:Number.isInteger(challenge.time_limit_seconds)?challenge.time_limit_seconds:null},{headers:{"Cache-Control":"private, no-store"}});
  } catch (error) {
    console.error("[CybaKong public Adventure] Challenge start failed:",error);
    return simulationFail("We could not start this challenge. Please try again.",503);
  }
}
