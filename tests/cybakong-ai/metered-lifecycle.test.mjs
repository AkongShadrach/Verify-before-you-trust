import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/metered-lifecycle.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const lifecycle = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const run = lifecycle.runMeteredProviderLifecycle;

function harness(overrides = {}) {
  const events = [];
  const dependencies = {
    reserve: async () => { events.push("reserve"); return { id: "reservation-1" }; },
    prepare: async () => { events.push("prepare"); },
    invoke: async () => { events.push("invoke"); return { value: "mock-response", usage: { input: 12, output: 8 } }; },
    finalize: async (_reservation, usage) => { events.push(["finalize", usage]); },
    recordOutcome: async (_reservation, outcome, usage) => { events.push(["record", outcome, usage]); },
    release: async () => { events.push("release"); },
    ...overrides,
  };
  return { events, dependencies };
}

test("successful mock execution reserves, invokes, and finalizes in order", async () => {
  const { events, dependencies } = harness();
  const result = await run(dependencies);
  assert.deepEqual(events.map((event) => Array.isArray(event) ? event[0] : event), [
    "reserve", "prepare", "invoke", "finalize",
  ]);
  assert.equal(result.value, "mock-response");
  assert.equal(result.reservation.id, "reservation-1");
});

test("reservation failure prevents preparation and provider invocation", async () => {
  const { events, dependencies } = harness({
    reserve: async () => { events.push("reserve"); throw new Error("quota unavailable"); },
  });
  await assert.rejects(run(dependencies), /quota unavailable/);
  assert.deepEqual(events, ["reserve"]);
});

test("pre-invocation preparation failure releases the reservation", async () => {
  const { events, dependencies } = harness({
    prepare: async () => { events.push("prepare"); throw new Error("preflight failed"); },
  });
  await assert.rejects(run(dependencies), /preflight failed/);
  assert.deepEqual(events.map((event) => Array.isArray(event) ? event[0] : event), [
    "reserve", "prepare", "release",
  ]);
});

test("provider timeout records unknown and never releases usage", async () => {
  const { events, dependencies } = harness({
    invoke: async () => { events.push("invoke"); throw new Error("network timeout"); },
  });
  await assert.rejects(run(dependencies), /network timeout/);
  assert.deepEqual(events.map((event) => Array.isArray(event) ? event[0] : event), [
    "reserve", "prepare", "invoke", "record",
  ]);
  assert.equal(events.at(-1)[1], "unknown");
});

test("finalization failure records confirmed success for reconciliation", async () => {
  const { events, dependencies } = harness({
    finalize: async () => { events.push("finalize"); throw new Error("ledger unavailable"); },
  });
  await assert.rejects(run(dependencies), /ledger unavailable/);
  assert.deepEqual(events.map((event) => Array.isArray(event) ? event[0] : event), [
    "reserve", "prepare", "invoke", "finalize", "record",
  ]);
  assert.equal(events.at(-1)[1], "succeeded");
  assert.deepEqual(events.at(-1)[2], { input: 12, output: 8 });
});

test("outcome persistence failure never triggers quota release", async () => {
  const { events, dependencies } = harness({
    invoke: async () => { events.push("invoke"); throw new Error("network timeout"); },
    recordOutcome: async () => { events.push("record"); throw new Error("ledger unavailable"); },
  });
  await assert.rejects(run(dependencies), /network timeout/);
  assert.equal(events.includes("release"), false);
});
