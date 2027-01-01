import { randomUUID } from "node:crypto";

export type CoachOperationalOutcome =
  | "completed"
  | "timed_out"
  | "cancelled"
  | "failed";

export interface CoachOperationalEvent {
  event: "cybakong_ai_coach_request";
  requestId: string;
  outcome: CoachOperationalOutcome;
  durationMs: number;
}

/**
 * Emits a minimal, allowlisted operational event. Never pass prompts, user IDs,
 * email addresses, provider responses, tokens, or request payloads here.
 */
export function createCoachRequestContext(now = Date.now()) {
  const requestId = randomUUID();
  return {
    requestId,
    startedAt: now,
    complete(outcome: CoachOperationalOutcome, finishedAt = Date.now()): CoachOperationalEvent {
      const event: CoachOperationalEvent = {
        event: "cybakong_ai_coach_request",
        requestId,
        outcome,
        durationMs: Math.max(0, Math.min(60_000, Math.floor(finishedAt - now))),
      };
      // Observability must never interrupt response delivery or resource cleanup.
      try {
        console.info(JSON.stringify(event));
      } catch {
        // Logging is best-effort; the allowlisted event remains available to callers.
      }
      return event;
    },
  };
}
