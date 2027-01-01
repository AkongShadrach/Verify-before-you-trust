import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const gateway = await readFile(new URL("../../lib/cybakong-ai/coach-gateway.ts", import.meta.url), "utf8");
const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
const capabilityRouter = await readFile(new URL("../../lib/cybakong-ai/capability-router.ts", import.meta.url), "utf8");
const requestValidator = await readFile(new URL("../../lib/cybakong-ai/coach-request.ts", import.meta.url), "utf8");

test("shared gateway sanitises input before executing the selected adapter", () => {
  assert.ok(gateway.indexOf("prepareCoachInput(input)") < gateway.indexOf("adapter.execute(safeInput, signal)"));
});

test("paid adapters fail closed before execution", () => {
  const guard = gateway.indexOf("if (adapter.charged)");
  const execute = gateway.indexOf("adapter.execute(safeInput, signal)");
  assert.ok(guard >= 0 && guard < execute);
  assert.match(gateway, /CYBAKONG_AI_PAID_EXECUTION_NOT_APPROVED/);
});

test("gateway reports engine and billing state from the selected adapter", () => {
  assert.match(gateway, /engine: adapter.id/);
  assert.match(gateway, /charged: adapter.charged/);
});

test("all six released capabilities explicitly use the offline adapter", () => {
  for (const capability of ["ask", "threat", "personal", "learn", "incident", "language"]) {
    assert.match(capabilityRouter, new RegExp(`^  ${capability}: \\{ adapter: offlineCoachAdapter, execution: "explicit" \\}`, "m"));
  }
  assert.doesNotMatch(capabilityRouter, /image:/);
  assert.match(route, /validateCoachRequest\(body\)/);
  assert.match(requestValidator, /resolveCoachCapability\(record\.capability\)/);
});

test("public Coach route cannot invoke the live metered provider", () => {
  assert.match(route, /runCoachGateway\([\s\S]*?route\.adapter, signal\)/);
  assert.doesNotMatch(route, /executeMeteredCoachProvider|CYBAKONG_AI_LIVE_PROVIDER_ENABLED|OPENAI_API_KEY/);
  assert.match(route, /learningJourney/);
});

test("public route remains production-disabled and preview-allowlisted", () => {
  assert.match(route, /VERCEL_ENV === "production"/);
  assert.match(route, /CYBAKONG_AI_PREVIEW_USER_IDS/);
  assert.match(route, /requirePublicCybaKongUser/);
});

test("public route bounds request bodies before parsing JSON", () => {
  assert.match(route, /MAX_REQUEST_BODY_BYTES = 12_288/);
  assert.match(route, /request\.headers\.get\("content-length"\)/);
  assert.match(route, /readBoundedRequestText\(request, MAX_REQUEST_BODY_BYTES\)/);
  assert.match(route, /return json\(\{ error: "The request is too large/);
});

test("public route rejects array payloads instead of treating them as request objects", () => {
  assert.match(requestValidator, /!Array\.isArray\(value\)/);
});

test("request body is size-limited while streaming, including chunked requests", () => {
  assert.match(route, /request\.body\?\.getReader\(\)/);
  assert.match(route, /totalBytes \+= value\.byteLength/);
  assert.match(route, /if \(totalBytes > maximumBytes\)/);
  assert.match(route, /reader\.cancel\(\)/);
});


test("learner context is optional enrichment and cannot block the core Coach response", () => {
  const contextStart = route.indexOf("let learningJourney;");
  const contextEnd = route.indexOf("return json({", contextStart);
  assert.ok(contextStart >= 0 && contextEnd > contextStart);
  const contextBlock = route.slice(contextStart, contextEnd);
  assert.match(contextBlock, /try\s*\{/);
  assert.match(contextBlock, /loadDevelopmentCoachLearningContext\(user\.id\)/);
  assert.match(contextBlock, /catch\s*\{/);
  assert.match(contextBlock, /status: "unavailable" as const, stages: \[\]/);
  assert.match(route, /result:\s*\{[\s\S]*learningJourney/);
});

test("unavailable learning journey is represented as an empty, explicit state", async () => {
  const page = await readFile(new URL("../../app/cybakong/ai-coach/page.tsx", import.meta.url), "utf8");
  assert.match(route, /status: "unavailable" as const, stages: \[\]/);
  assert.match(page, /status: "available" \| "unavailable"/);
});


test("Coach execution is deadline-bounded and propagates request cancellation", async () => {
  const executionControl = await readFile(new URL("../../lib/cybakong-ai/execution-control.ts", import.meta.url), "utf8");
  assert.match(route, /withCoachExecutionDeadline\(/);
  assert.match(route, /parentSignal: request\.signal/);
  assert.match(route, /CoachExecutionTimeoutError/);
  assert.match(executionControl, /COACH_EXECUTION_TIMEOUT_MS = 15_000/);
  assert.match(executionControl, /reject\(timeoutError\)[\s\S]*?controller\.abort\(timeoutError\)/);
  assert.match(gateway, /execute\(input: CoachInput, signal\?: AbortSignal\)/);
  assert.match(gateway, /adapter\.execute\(safeInput, signal\)/);
});


test("duplicate request guard is scoped, bounded and releases idempotently", async () => {
  const source = await readFile(new URL("../../lib/cybakong-ai/idempotency.ts", import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
  const moduleUrl = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
  const { createCoachIdempotencyGuard } = await import(moduleUrl);
  const guard = createCoachIdempotencyGuard({ maximumEntries: 3 });
  const userA = "11111111-2222-4333-8444-555555555555";
  const userB = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";
  const fingerprint = "a".repeat(64);
  const release = guard.acquire(userA, fingerprint);
  assert.equal(typeof release, "function");
  assert.equal(guard.acquire(userA, fingerprint), null);
  assert.equal(typeof guard.acquire(userB, fingerprint), "function");
  assert.equal(typeof guard.acquire(userA, "b".repeat(64)), "function");
  release(); release();
  assert.equal(typeof guard.acquire(userA, fingerprint), "function");
  assert.throws(() => guard.acquire("not-a-uuid", fingerprint));
  assert.throws(() => guard.acquire(userA, "not-a-hash"));
});


test("Coach operational telemetry is allowlisted and excludes learner content", async () => {
  const source = await readFile(new URL("../../lib/cybakong-ai/operational-telemetry.ts", import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
  const moduleUrl = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
  const { createCoachRequestContext } = await import(moduleUrl);
  const originalInfo = console.info;
  const events = [];
  console.info = (value) => events.push(JSON.parse(value));
  try {
    const context = createCoachRequestContext(1000);
    const event = context.complete("completed", 1450);
    assert.match(context.requestId, /^[0-9a-f-]{36}$/i);
    assert.equal(event.durationMs, 450);
    assert.deepEqual(Object.keys(event).sort(), ["durationMs", "event", "outcome", "requestId"]);
    assert.equal(events.length, 1);
    assert.equal(events[0].outcome, "completed");
    assert.equal(JSON.stringify(event).includes("learner prompt"), false);
    assert.equal(context.complete("failed", 999).durationMs, 0);
  } finally {
    console.info = originalInfo;
  }
});
