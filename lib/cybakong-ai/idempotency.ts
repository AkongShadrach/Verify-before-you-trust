export type CoachIdempotencyRelease = () => void;

/**
 * Process-local protection against overlapping identical Coach submissions.
 * Saturation fails closed rather than evicting an active request fingerprint.
 * Stores only a caller-scoped fingerprint, never the learner's message.
 */
export function createCoachIdempotencyGuard(options: { maximumEntries?: number } = {}) {
  const maximumEntries = options.maximumEntries ?? 2_000;
  if (!Number.isSafeInteger(maximumEntries) || maximumEntries < 1) {
    throw new Error("CYBAKONG_AI_IDEMPOTENCY_INVALID_CONFIG");
  }

  const active = new Set<string>();

  return {
    acquire(verifiedUserId: string, fingerprint: string): CoachIdempotencyRelease | null {
      if (typeof verifiedUserId !== "string" || !/^[0-9a-f-]{36}$/i.test(verifiedUserId)) {
        throw new Error("CYBAKONG_AI_IDEMPOTENCY_INVALID_USER");
      }
      if (typeof fingerprint !== "string" || !/^[0-9a-f]{64}$/i.test(fingerprint)) {
        throw new Error("CYBAKONG_AI_IDEMPOTENCY_INVALID_FINGERPRINT");
      }

      const key = `${verifiedUserId}:${fingerprint}`;
      if (active.has(key)) return null;
      if (active.size >= maximumEntries) return null;

      active.add(key);
      let released = false;
      return () => {
        if (released) return;
        released = true;
        active.delete(key);
      };
    },
    snapshot() {
      return { active: active.size };
    },
  };
}
