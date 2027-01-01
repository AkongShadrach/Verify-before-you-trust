export type CoachExecutionRelease = () => void;

/**
 * Process-local concurrency guard for preview execution. This limits duplicate
 * work on one instance; it is not a substitute for distributed rate limiting.
 */
export function createCoachConcurrencyGuard(options: {
  maximumPerUser?: number;
  maximumGlobal?: number;
} = {}) {
  const maximumPerUser = options.maximumPerUser ?? 2;
  const maximumGlobal = options.maximumGlobal ?? 100;
  if (!Number.isSafeInteger(maximumPerUser) || maximumPerUser < 1 ||
      !Number.isSafeInteger(maximumGlobal) || maximumGlobal < maximumPerUser) {
    throw new Error("CYBAKONG_AI_CONCURRENCY_INVALID_CONFIG");
  }

  const activeByUser = new Map<string, number>();
  let activeGlobal = 0;

  return {
    acquire(verifiedUserId: string): CoachExecutionRelease | null {
      if (typeof verifiedUserId !== "string" || !/^[0-9a-f-]{36}$/i.test(verifiedUserId)) {
        throw new Error("CYBAKONG_AI_CONCURRENCY_INVALID_USER");
      }
      const activeForUser = activeByUser.get(verifiedUserId) ?? 0;
      if (activeForUser >= maximumPerUser || activeGlobal >= maximumGlobal) return null;

      activeByUser.set(verifiedUserId, activeForUser + 1);
      activeGlobal += 1;
      let released = false;
      return () => {
        if (released) return;
        released = true;
        const remaining = (activeByUser.get(verifiedUserId) ?? 1) - 1;
        if (remaining <= 0) activeByUser.delete(verifiedUserId);
        else activeByUser.set(verifiedUserId, remaining);
        activeGlobal = Math.max(0, activeGlobal - 1);
      };
    },
    snapshot() {
      return { activeGlobal, activeUsers: activeByUser.size };
    },
  };
}
