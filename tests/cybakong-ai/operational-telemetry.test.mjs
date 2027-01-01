import test from "node:test";
import assert from "node:assert/strict";
import { createCoachRequestContext } from "../../lib/cybakong-ai/operational-telemetry.ts";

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
