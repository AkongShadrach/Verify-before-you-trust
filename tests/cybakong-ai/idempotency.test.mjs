import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/idempotency.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const url = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
const { createCoachIdempotencyGuard } = await import(url);
const userA = "11111111-2222-4333-8444-555555555555";
const userB = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";
const fingerprintA = "a".repeat(64);
const fingerprintB = "b".repeat(64);

test("blocks identical active submissions and permits retry after release", () => {
  const guard = createCoachIdempotencyGuard();
  const release = guard.acquire(userA, fingerprintA);
  assert.equal(typeof release, "function");
  assert.equal(guard.acquire(userA, fingerprintA), null);
  assert.deepEqual(guard.snapshot(), { active: 1 });
  release();
  assert.deepEqual(guard.snapshot(), { active: 0 });
  assert.equal(typeof guard.acquire(userA, fingerprintA), "function");
});

test("scopes identical fingerprints to the authenticated user", () => {
  const guard = createCoachIdempotencyGuard();
  const releaseA = guard.acquire(userA, fingerprintA);
  const releaseB = guard.acquire(userB, fingerprintA);
  assert.equal(typeof releaseA, "function");
  assert.equal(typeof releaseB, "function");
  releaseA();
  releaseB();
});

test("fails closed at capacity and releases entries idempotently", () => {
  const guard = createCoachIdempotencyGuard({ maximumEntries: 1 });
  const release = guard.acquire(userA, fingerprintA);
  assert.ok(release);
  assert.equal(guard.acquire(userB, fingerprintB), null);
  release();
  release();
  assert.deepEqual(guard.snapshot(), { active: 0 });
  assert.equal(typeof guard.acquire(userB, fingerprintB), "function");
});

test("rejects invalid identity, fingerprint, and capacity configuration", () => {
  const guard = createCoachIdempotencyGuard();
  assert.throws(() => guard.acquire("not-a-uuid", fingerprintA), /INVALID_USER/);
  assert.throws(() => guard.acquire(userA, "not-a-hash"), /INVALID_FINGERPRINT/);
  assert.throws(() => createCoachIdempotencyGuard({ maximumEntries: 0 }), /INVALID_CONFIG/);
});
