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


import { randomUUID } from "node:crypto";

const UPSTASH_RATE_LIMIT_SCRIPT = `
local now = tonumber(ARGV[1])
local windowMs = tonumber(ARGV[2])
local maximum = tonumber(ARGV[3])
local member = ARGV[4]

redis.call("ZREMRANGEBYSCORE", KEYS[1], "-inf", now - windowMs)
local count = redis.call("ZCARD", KEYS[1])

if count >= maximum then
  local oldest = redis.call("ZRANGE", KEYS[1], 0, 0, "WITHSCORES")
  local retryAfterMs = 0
  if oldest[2] then
    retryAfterMs = math.max(0, tonumber(oldest[2]) + windowMs - now)
  end
  return { count, retryAfterMs }
end

redis.call("ZADD", KEYS[1], now, member)
redis.call("PEXPIRE", KEYS[1], windowMs)
return { count + 1, 0 }
`;

export function createUpstashCoachRateLimitStore(options: {
  url: string;
  token: string;
  fetchImpl?: typeof fetch;
}): CoachRateLimitStore {
  let endpoint: URL;
  try {
    endpoint = new URL(options.url);
  } catch {
    throw new Error("CYBAKONG_AI_RATE_LIMIT_INVALID_UPSTASH_URL");
  }

  if (endpoint.protocol !== "https:" ||
      !endpoint.hostname.endsWith(".upstash.io") ||
      endpoint.pathname !== "/" || endpoint.search || endpoint.hash ||
      endpoint.username || endpoint.password ||
      typeof options.token !== "string" || options.token.trim().length < 16) {
    throw new Error("CYBAKONG_AI_RATE_LIMIT_INVALID_UPSTASH_CONFIG");
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  return {
    async consume(input) {
      const key = `cybakong-ai:rate:${input.key}`;
      const command = [
        "EVAL",
        UPSTASH_RATE_LIMIT_SCRIPT,
        "1",
        key,
        String(input.now),
        String(input.windowMs),
        String(input.maximum),
        randomUUID(),
      ];

      const response = await fetchImpl(endpoint.toString(), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${options.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(command),
        cache: "no-store",
      });
      if (!response.ok) throw new Error("CYBAKONG_AI_RATE_LIMIT_STORE_UNAVAILABLE");

      const payload: unknown = await response.json();
      if (!payload || typeof payload !== "object" || !("result" in payload) ||
          !Array.isArray(payload.result) || payload.result.length !== 2) {
        throw new Error("CYBAKONG_AI_RATE_LIMIT_INVALID_UPSTASH_RESPONSE");
      }

      const [count, retryAfterMs] = payload.result;
      if (!Number.isSafeInteger(count) || count < 0 ||
          !Number.isFinite(retryAfterMs) || retryAfterMs < 0) {
        throw new Error("CYBAKONG_AI_RATE_LIMIT_INVALID_UPSTASH_RESPONSE");
      }
      return { count, retryAfterMs };
    },
  };
}


export function createConfiguredCoachRateLimiter(
  environment: Record<string, string | undefined>,
  fetchImpl?: typeof fetch,
): ((input: { verifiedUserId: string }) => Promise<CoachRateLimitDecision>) | null {
  if (environment.CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED !== "true") return null;

  const url = environment.CYBAKONG_AI_UPSTASH_REST_URL;
  const token = environment.CYBAKONG_AI_UPSTASH_REST_TOKEN;
  if (!url || !token) {
    throw new Error("CYBAKONG_AI_RATE_LIMIT_CONFIGURATION_MISSING");
  }

  const store = createUpstashCoachRateLimitStore({ url, token, fetchImpl });
  const check = createCoachRateLimiter(store);
  return ({ verifiedUserId }) => check({ verifiedUserId, windowMs: 60_000, maximum: 12 });
}
