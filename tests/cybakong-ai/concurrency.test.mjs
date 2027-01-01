import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/concurrency.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const url = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
const { createCoachConcurrencyGuard } = await import(url);
const userA = "11111111-2222-4333-8444-555555555555";
const userB = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";

test("limits simultaneous Coach executions per verified user", () => {
  const guard = createCoachConcurrencyGuard({ maximumPerUser: 2, maximumGlobal: 4 });
  const release1 = guard.acquire(userA);
  const release2 = guard.acquire(userA);
  assert.equal(typeof release1, "function");
  assert.equal(typeof release2, "function");
  assert.equal(guard.acquire(userA), null);
  assert.deepEqual(guard.snapshot(), { activeGlobal: 2, activeUsers: 1 });
  release1();
  assert.equal(typeof guard.acquire(userA), "function");
  release2();
});

test("isolates users and enforces the global execution ceiling", () => {
  const guard = createCoachConcurrencyGuard({ maximumPerUser: 2, maximumGlobal: 2 });
  const releaseA = guard.acquire(userA);
  const releaseB = guard.acquire(userB);
  assert.equal(guard.acquire(userA), null);
  assert.equal(guard.acquire(userB), null);
  releaseA();
  assert.equal(typeof guard.acquire(userB), "function");
  releaseB();
});

test("release is idempotent and invalid identities/configuration fail closed", () => {
  const guard = createCoachConcurrencyGuard();
  const release = guard.acquire(userA);
  assert.ok(release);
  release();
  release();
  assert.deepEqual(guard.snapshot(), { activeGlobal: 0, activeUsers: 0 });
  assert.throws(() => guard.acquire("client-controlled"), /INVALID_USER/);
  assert.throws(() => createCoachConcurrencyGuard({ maximumPerUser: 0 }), /INVALID_CONFIG/);
});
