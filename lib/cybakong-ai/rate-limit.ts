export type CoachRateLimitDecision = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

export type CoachRateLimitStore = {
  /**
   * Must atomically add the request and count events inside the rolling window.
   * Implementations must enforce expiry server-side and must not trust client keys.
   */
  consume(input: {
    key: string;
    now: number;
    windowMs: number;
    maximum: number;
  }): Promise<{ count: number; retryAfterMs: number }>;
};

/**
 * Distributed store adapter contract. This module deliberately does not select
 * a vendor or silently fall back to process memory. Production integration
 * must provide an atomic shared store before the Coach can be enabled.
 */
export function createCoachRateLimiter(store: CoachRateLimitStore) {
  return async function check(input: {
    verifiedUserId: string;
    now?: number;
    windowMs?: number;
    maximum?: number;
  }): Promise<CoachRateLimitDecision> {
    const userId = input.verifiedUserId;
    if (typeof userId !== "string" || !/^[0-9a-f-]{36}$/i.test(userId)) {
      throw new Error("CYBAKONG_AI_RATE_LIMIT_INVALID_USER");
    }

    const now = input.now ?? Date.now();
    const windowMs = input.windowMs ?? 60_000;
    const maximum = input.maximum ?? 12;
    if (!Number.isSafeInteger(now) || !Number.isSafeInteger(windowMs) ||
        !Number.isSafeInteger(maximum) || windowMs < 1 || maximum < 1) {
      throw new Error("CYBAKONG_AI_RATE_LIMIT_INVALID_CONFIG");
    }

    const result = await store.consume({
      key: `cybakong-ai:user:${userId}`,
      now,
      windowMs,
      maximum,
    });
    if (!Number.isSafeInteger(result.count) || result.count < 0 ||
        !Number.isFinite(result.retryAfterMs) || result.retryAfterMs < 0) {
      throw new Error("CYBAKONG_AI_RATE_LIMIT_INVALID_STORE_RESULT");
    }

    const allowed = result.count <= maximum;
    return {
      allowed,
      remaining: Math.max(0, maximum - result.count),
      retryAfterSeconds: allowed ? 0 : Math.max(1, Math.ceil(result.retryAfterMs / 1000)),
    };
  };
}
