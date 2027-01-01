import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/rate-limit.ts", import.meta.url), "utf8");
const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const url = `data:text/javascript;base64,${Buffer.from(js).toString("base64")}`;
const { createCoachRateLimiter, createUpstashCoachRateLimitStore } = await import(url);
const uid = "8fefaa42-d83a-4fdf-801c-170e86ff3f3a";

test("rate limiter uses a shared store and verified-user namespace", async () => {
  let received;
  const check = createCoachRateLimiter({ async consume(input) { received = input; return { count: 3, retryAfterMs: 0 }; } });
  const result = await check({ verifiedUserId: uid, now: 1000 });
  assert.equal(received.key, `cybakong-ai:user:${uid}`);
  assert.equal(received.maximum, 12);
  assert.equal(result.allowed, true);
  assert.equal(result.remaining, 9);
});

test("rate limiter rejects requests over the atomic store threshold", async () => {
  const check = createCoachRateLimiter({ async consume() { return { count: 13, retryAfterMs: 1501 }; } });
  assert.deepEqual(await check({ verifiedUserId: uid, now: 1000 }), { allowed:false, remaining:0, retryAfterSeconds:2 });
});

test("rate limiter rejects invalid identities and configuration", async () => {
  const check = createCoachRateLimiter({ async consume() { return { count:1, retryAfterMs:0 }; } });
  await assert.rejects(() => check({ verifiedUserId:"not-a-uuid" }), /INVALID_USER/);
  await assert.rejects(() => check({ verifiedUserId:uid, maximum:0 }), /INVALID_CONFIG/);
});

test("rate limiter fails closed when the shared store fails or returns invalid data", async () => {
  const unavailable = createCoachRateLimiter({ async consume() { throw new Error("store unavailable"); } });
  await assert.rejects(() => unavailable({ verifiedUserId:uid }));
  const malformed = createCoachRateLimiter({ async consume() { return { count:NaN, retryAfterMs:0 }; } });
  await assert.rejects(() => malformed({ verifiedUserId:uid }), /INVALID_STORE_RESULT/);
});

test("concurrent requests rely on atomic shared-store decisions", async () => {
  const buckets = new Map();
  let tail = Promise.resolve();
  const store = {
    async consume(input) {
      let release;
      const previous = tail;
      tail = new Promise(resolve => { release = resolve; });
      await previous;
      try {
        const current = buckets.get(input.key) ?? [];
        const active = current.filter(timestamp => input.now - timestamp < input.windowMs);
        active.push(input.now);
        buckets.set(input.key, active);
        return { count: active.length, retryAfterMs: input.windowMs };
      } finally {
        release();
      }
    }
  };
  const check = createCoachRateLimiter(store);
  const decisions = await Promise.all(Array.from({ length: 20 }, () =>
    check({ verifiedUserId:uid, now:1000, maximum:12 })
  ));
  assert.equal(decisions.filter(item => item.allowed).length, 12);
  assert.equal(decisions.filter(item => !item.allowed).length, 8);
});


test("Upstash adapter sends one atomic Lua command with server-side credentials", async () => {
  let request;
  const store = createUpstashCoachRateLimitStore({
    url:"https://example-123.upstash.io",
    token:"server-side-test-token-123456",
    fetchImpl: async (url, init) => {
      request = { url, init };
      return new Response(JSON.stringify({ result:[4,0] }), { status:200 });
    },
  });
  const result = await store.consume({ key:`cybakong-ai:user:${uid}`, now:5000, windowMs:60000, maximum:12 });
  assert.deepEqual(result, { count:4, retryAfterMs:0 });
  assert.equal(request.url, "https://example-123.upstash.io/");
  assert.equal(request.init.headers.Authorization, "Bearer server-side-test-token-123456");
  const command = JSON.parse(request.init.body);
  assert.equal(command[0], "EVAL");
  assert.equal(command[2], "1");
  assert.match(command[3], new RegExp(uid));
  assert.match(command[1], /ZREMRANGEBYSCORE/);
  assert.match(command[1], /ZADD/);
  assert.match(command[1], /PEXPIRE/);
});

test("Upstash adapter rejects unsafe endpoints and malformed responses", async () => {
  assert.throws(() => createUpstashCoachRateLimitStore({ url:"http://evil.example", token:"server-side-test-token-123456" }));
  assert.throws(() => createUpstashCoachRateLimitStore({ url:"https://example.upstash.io/path", token:"server-side-test-token-123456" }));
  const failed = createUpstashCoachRateLimitStore({
    url:"https://example-123.upstash.io",
    token:"server-side-test-token-123456",
    fetchImpl: async () => new Response("unavailable", { status:503 }),
  });
  await assert.rejects(() => failed.consume({ key:"safe-key", now:1, windowMs:60000, maximum:12 }), /STORE_UNAVAILABLE/);
  const malformed = createUpstashCoachRateLimitStore({
    url:"https://example-123.upstash.io",
    token:"server-side-test-token-123456",
    fetchImpl: async () => new Response(JSON.stringify({ result:["bad",0] }), { status:200 }),
  });
  await assert.rejects(() => malformed.consume({ key:"safe-key", now:1, windowMs:60000, maximum:12 }), /INVALID_UPSTASH_RESPONSE/);
});


test("configured limiter stays disabled unless the explicit flag is true", async () => {
  const { createConfiguredCoachRateLimiter } = await import(url);
  assert.equal(createConfiguredCoachRateLimiter({}), null);
  assert.equal(createConfiguredCoachRateLimiter({
    CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED:"false",
  }), null);
});

test("configured limiter requires dedicated server credentials and uses the verified identity", async () => {
  const { createConfiguredCoachRateLimiter } = await import(url);
  assert.throws(() => createConfiguredCoachRateLimiter({
    CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED:"true",
  }), /CONFIGURATION_MISSING/);

  let request;
  const check = createConfiguredCoachRateLimiter({
    CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED:"true",
    CYBAKONG_AI_UPSTASH_REST_URL:"https://example-123.upstash.io",
    CYBAKONG_AI_UPSTASH_REST_TOKEN:"server-side-test-token-123456",
  }, async (url, init) => {
    request = { url, init };
    return new Response(JSON.stringify({ result:[1,0] }), { status:200 });
  });
  assert.ok(check);
  const decision = await check({ verifiedUserId:uid });
  assert.equal(decision.allowed, true);
  assert.equal(JSON.parse(request.init.body)[3], `cybakong-ai:rate:cybakong-ai:user:${uid}`);
});
