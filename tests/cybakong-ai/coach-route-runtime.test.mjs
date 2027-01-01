import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
const stubs = {
  next: `export const NextResponse = { json(body, init = {}) { return new Response(JSON.stringify(body), { status: init.status ?? 200, headers: init.headers }); } };`,
  auth: `export let user = { id: "verified-user-123", email: "test@example.com" }; export let authError = false; export function setAuthError(value) { authError = value; } export function setUser(value) { user = value; } export async function requirePublicCybaKongUser() { if (authError) throw new Error("unauthenticated"); return user; }`,
  gateway: `export let calls = []; export let shouldFail = false; export function setShouldFail(value) { shouldFail = value; } export function resetCalls() { calls = []; shouldFail = false; } export async function runCoachGateway(input, adapter) { calls.push({ input, adapter }); if (shouldFail) throw new Error("internal validation failure"); return { engine: "cybakong-offline-knowledge", charged: false, result: { title: "Guidance", summary: "Stay cautious.", steps: ["Verify independently."], lesson: "Check the source.", risk: "caution", mode: "offline-knowledge", language: input.language, disclaimer: "Not a forensic determination." } }; }`,
  fallback: `export function buildCoachFallbackResponse(input) { return { title: "Safe fallback", summary: "Use cautious first steps.", steps: ["Do not share the code."], lesson: "Verify independently.", risk: "caution", mode: "offline-knowledge", language: input.language, disclaimer: "Educational guidance only." }; }`,
  request: `export function validateCoachRequest(value) { if (!value || Array.isArray(value) || typeof value !== "object" || Object.keys(value).some(k => !["capability","language","message"].includes(k))) return { ok:false, error:"invalid" }; if (!["ask","threat","personal","learn","incident","language"].includes(value.capability) || !["english","pidgin","yoruba","igbo","hausa"].includes(value.language) || typeof value.message !== "string" || value.message.trim().length < 3 || value.message.length > 3000) return { ok:false,error:"invalid" }; return { ok:true,value }; }`,
  capability: `export function resolveCoachCapability(capability) { return ["ask","threat","personal","learn","incident","language"].includes(capability) ? { capability, adapter: { id:"offline", charged:false } } : null; }`,
  journey: `export function buildCoachLearningJourney() { return { status:"available", stages:[] }; }`,
  lessonResolver: `export function resolveCoachLesson() { return null; }`,
  executionControl: `export class CoachExecutionTimeoutError extends Error {} export let failureMode = "none"; export function setFailureMode(value) { failureMode = value; } export async function withCoachExecutionDeadline(operation, options = {}) { if (failureMode === "timeout") throw new CoachExecutionTimeoutError(); if (failureMode === "cancel") throw new Error("CYBAKONG_AI_EXECUTION_ABORTED"); if (options.parentSignal?.aborted) throw new Error("CYBAKONG_AI_EXECUTION_ABORTED"); const controller = new AbortController(); return operation(controller.signal); }`,
  concurrency: `export let blocked = false; export let releases = 0; export function setBlocked(value) { blocked = value; } export function resetReleases() { releases = 0; } export function createCoachConcurrencyGuard() { return { acquire() { return blocked ? null : () => { releases += 1; }; } }; }`,
  idempotency: `export let duplicate = false; export let releases = 0; export function setDuplicate(value) { duplicate = value; } export function resetReleases() { releases = 0; } export function createCoachIdempotencyGuard() { return { acquire() { return duplicate ? null : () => { releases += 1; }; } }; }`,
  telemetry: `export function createCoachRequestContext() { return { requestId: "11111111-2222-4333-8444-555555555555", complete() {} }; }`,
  rateLimit: `export let mode = "allow"; export function setMode(value) { mode = value; } export function createConfiguredCoachRateLimiter(env) { if (env.CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED !== "true") return null; if (!env.CYBAKONG_AI_UPSTASH_REST_URL || !env.CYBAKONG_AI_UPSTASH_REST_TOKEN) throw new Error("missing config"); return async () => { if (mode === "fail") throw new Error("store unavailable"); return { allowed: mode !== "deny", remaining: mode === "deny" ? 0 : 11, retryAfterSeconds: 5 }; }; }`,
  learning: `export let shouldFail = false; export let receivedUid = null; export function setShouldFail(value) { shouldFail = value; } export function setReceivedUid(value) { receivedUid = value; } export async function loadDevelopmentCoachLearningContext(uid) { receivedUid = uid; if (shouldFail) throw new Error("source unavailable"); return { context: { status:"unavailable" } }; }`
};
const urls = Object.fromEntries(Object.entries(stubs).map(([key, value]) => [key, `data:text/javascript;base64,${Buffer.from(value).toString("base64")}`]));
let compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
for (const [specifier, key] of [
  ['"next/server"', "next"],
  ['"@/lib/cybakong-ai/auth"', "auth"],
  ['"@/lib/cybakong-ai/coach-gateway"', "gateway"],
  ['"@/lib/cybakong-ai/offline-coach"', "fallback"],
  ['"@/lib/cybakong-ai/coach-request"', "request"],
  ['"@/lib/cybakong-ai/capability-router"', "capability"],
  ['"@/lib/cybakong-ai/learning-journey"', "journey"],
  ['"@/lib/cybakong-ai/lesson-resolver"', "lessonResolver"],
  ['"@/lib/cybakong-ai/server-learning-context"', "learning"],
  ['"@/lib/cybakong-ai/rate-limit"', "rateLimit"],
  ['"@/lib/cybakong-ai/concurrency"', "concurrency"],
  ['"@/lib/cybakong-ai/idempotency"', "idempotency"],
  ['"@/lib/cybakong-ai/operational-telemetry"', "telemetry"],
  ['"@/lib/cybakong-ai/execution-control"', "executionControl"],
]) compiled = compiled.replaceAll(specifier, JSON.stringify(urls[key]));
const routeUrl = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
const route = await import(routeUrl);
const auth = await import(urls.auth);
const gateway = await import(urls.gateway);
const learning = await import(urls.learning);
const rateLimit = await import(urls.rateLimit);
const concurrency = await import(urls.concurrency);
const idempotency = await import(urls.idempotency);
const executionControl = await import(urls.executionControl);
const originalEnv = { ...process.env };
function makeRequest(body, headers = {}) {
  const request = new Request("https://preview.example/api/cybakong/ai/coach", {
    method: "POST",
    headers: { "content-type":"application/json", origin:"https://preview.example", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  Object.defineProperty(request, "nextUrl", { value: new URL("https://preview.example/api/cybakong/ai/coach") });
  return request;
}
function configure() {
  process.env.VERCEL_ENV = "preview";
  process.env.CYBAKONG_AI_PREVIEW_USER_IDS = "verified-user-123";
  process.env.CYBAKONG_AI_LEARNING_CONTEXT_ENABLED = "false";
  delete process.env.CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED;
  delete process.env.CYBAKONG_AI_UPSTASH_REST_URL;
  delete process.env.CYBAKONG_AI_UPSTASH_REST_TOKEN;
  rateLimit.setMode("allow");
  concurrency.setBlocked(false);
  idempotency.setDuplicate(false);
  idempotency.resetReleases();
  concurrency.resetReleases();
  executionControl.setFailureMode("none");
  auth.setAuthError(false);
  auth.setUser({ id:"verified-user-123", email:"test@example.com" });
  gateway.resetCalls();
  learning.setShouldFail(false);
  learning.setReceivedUid(null);
}
test("route rejects unauthenticated callers before running the gateway", async () => {
  configure(); auth.setAuthError(true);
  const response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me" }));
  assert.equal(response.status, 401);
  assert.equal(gateway.calls.length, 0);
});
test("route rejects an origin mismatch and unapproved authenticated users", async () => {
  configure();
  let response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me" }, { origin:"https://attacker.example" }));
  assert.equal(response.status, 403);
  configure(); auth.setUser({ id:"different-user-456", email:null });
  response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me" }));
  assert.equal(response.status, 403);
  assert.equal(gateway.calls.length, 0);
});
test("route validates JSON request fields before gateway execution", async () => {
  configure();
  const response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me", engine:"paid" }));
  assert.equal(response.status, 400);
  assert.equal(gateway.calls.length, 0);
});
test("route executes only the offline adapter and returns a safe Coach envelope", async () => {
  configure();
  const response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Is this suspicious?" }));
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("x-cybakong-request-id"), /^[0-9a-f-]{36}$/i);
  assert.equal(payload.engine, "cybakong-offline-knowledge");
  assert.equal(payload.charged, false);
  assert.equal(payload.result.learningJourney.status, "available");
  assert.equal(payload.result.lessonRecommendation, null);
  assert.equal(gateway.calls.length, 1);
  assert.equal(gateway.calls[0].adapter.id, "offline");
});
test("learner-context failure does not block the Coach response and uses verified UID", async () => {
  configure(); learning.setShouldFail(true);
  const response = await route.POST(makeRequest({ capability:"personal", language:"english", message:"Help secure my account" }));
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.equal(payload.result.learningJourney.status, "unavailable");
  assert.deepEqual(payload.result.learningJourney.stages, []);
  assert.equal(learning.receivedUid, "verified-user-123");
});
test("production remains disabled before authentication or gateway execution", async () => {
  configure(); process.env.VERCEL_ENV = "production";
  const response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me" }));
  assert.equal(response.status, 503);
  assert.equal(gateway.calls.length, 0);
});
test("oversized declared request bodies are rejected", async () => {
  configure();
  const response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me" }, { "content-length":"13000" }));
  assert.equal(response.status, 413);
  assert.equal(gateway.calls.length, 0);
});
test("restore process environment", () => {
  for (const key of Object.keys(process.env)) if (!(key in originalEnv)) delete process.env[key];
  Object.assign(process.env, originalEnv);
});

test("distributed rate limiter rejects over-limit preview requests", async () => {
  configure();
  process.env.CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED = "true";
  process.env.CYBAKONG_AI_UPSTASH_REST_URL = "https://test.upstash.io";
  process.env.CYBAKONG_AI_UPSTASH_REST_TOKEN = "test-server-token-123456";
  rateLimit.setMode("deny");
  const response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me" }));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "5");
  assert.equal(gateway.calls.length, 0);
});

test("enabled distributed limiter fails closed when store is unavailable", async () => {
  configure();
  process.env.CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED = "true";
  process.env.CYBAKONG_AI_UPSTASH_REST_URL = "https://test.upstash.io";
  process.env.CYBAKONG_AI_UPSTASH_REST_TOKEN = "test-server-token-123456";
  rateLimit.setMode("fail");
  const response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me" }));
  assert.equal(response.status, 503);
  assert.equal(gateway.calls.length, 0);
});

test("enabled distributed limiter fails closed when credentials are missing", async () => {
  configure();
  process.env.CYBAKONG_AI_DISTRIBUTED_RATE_LIMIT_ENABLED = "true";
  const response = await route.POST(makeRequest({ capability:"ask", language:"english", message:"Help me" }));
  assert.equal(response.status, 503);
  assert.equal(gateway.calls.length, 0);
});


test("preview process-local limiter also returns a Retry-After header", async () => {
  configure();
  const userId = "11111111-2222-4333-8444-555555555555";
  auth.setUser({ id: userId, email: "preview-limit@example.com" });
  process.env.CYBAKONG_AI_PREVIEW_USER_IDS = userId;
  const body = { capability: "ask", language: "english", message: "Help me" };
  let response;
  for (let attempt = 0; attempt < 13; attempt += 1) {
    response = await route.POST(makeRequest(body));
  }
  assert.equal(response.status, 429);
  assert.ok(Number(response.headers.get("retry-after")) >= 1);
  assert.equal(gateway.calls.length, 12);
});


test("route rejects excess concurrent execution before invoking the gateway", async () => {
  configure();
  concurrency.setBlocked(true);
  const response = await route.POST(makeRequest({ capability: "ask", language: "english", message: "Help me" }));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "2");
  assert.equal(gateway.calls.length, 0);
});


test("route rejects an identical request already in progress", async () => {
  configure();
  idempotency.setDuplicate(true);
  const response = await route.POST(makeRequest({ capability: "ask", language: "english", message: "Is this suspicious?" }));
  assert.equal(response.status, 409);
  assert.equal(gateway.calls.length, 0);
});


test("timeout releases both execution guards so a retry can proceed", async () => {
  configure();
  executionControl.setFailureMode("timeout");
  const body = { capability: "ask", language: "english", message: "Help me verify this" };
  const failed = await route.POST(makeRequest(body));
  assert.equal(failed.status, 504);
  assert.equal(concurrency.releases, 1);
  assert.equal(idempotency.releases, 1);

  executionControl.setFailureMode("none");
  const retried = await route.POST(makeRequest(body));
  assert.equal(retried.status, 200);
  assert.equal(concurrency.releases, 2);
  assert.equal(idempotency.releases, 2);
});

test("cancellation releases both execution guards so a retry can proceed", async () => {
  configure();
  executionControl.setFailureMode("cancel");
  const body = { capability: "ask", language: "english", message: "Help me verify this" };
  const cancelled = await route.POST(makeRequest(body));
  assert.equal(cancelled.status, 408);
  assert.equal(concurrency.releases, 1);
  assert.equal(idempotency.releases, 1);

  executionControl.setFailureMode("none");
  const retried = await route.POST(makeRequest(body));
  assert.equal(retried.status, 200);
  assert.equal(concurrency.releases, 2);
  assert.equal(idempotency.releases, 2);
});

test("unexpected offline engine failure returns safe guidance instead of a generic failure", async () => {
  configure(); gateway.setShouldFail(true);
  const response = await route.POST(makeRequest({ capability:"threat", language:"english", message:"Someone asked for my OTP" }));
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.equal(payload.engine, "cybakong-offline-safe-fallback");
  assert.equal(payload.result.title, "Safe fallback");
  assert.equal(payload.result.steps[0], "Do not share the code.");
});
