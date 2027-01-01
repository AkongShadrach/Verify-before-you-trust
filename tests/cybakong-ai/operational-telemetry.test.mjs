import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/operational-telemetry.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const url = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
const { createCoachRequestContext } = await import(url);

test("telemetry completion remains safe when the logger throws", () => {
  const originalInfo = console.info;
  console.info = () => { throw new Error("logger unavailable"); };
  try {
    const context = createCoachRequestContext(1_000);
    const event = context.complete("failed", 1_250);
    assert.equal(event.requestId, context.requestId);
    assert.equal(event.outcome, "failed");
    assert.equal(event.durationMs, 250);
  } finally {
    console.info = originalInfo;
  }
});

test("telemetry duration is bounded and never negative", () => {
  const context = createCoachRequestContext(2_000);
  assert.equal(context.complete("completed", 1_000).durationMs, 0);
  assert.equal(context.complete("completed", 100_000).durationMs, 60_000);
});
