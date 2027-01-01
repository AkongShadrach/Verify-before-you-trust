import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const page = await readFile(new URL("../../app/cybakong/ai-coach/page.tsx", import.meta.url), "utf8");

test("AI Coach validates the complete response contract before rendering", () => {
  assert.ok(page.includes("function isCoachResult(value: unknown): value is CoachResult"));
  assert.ok(page.includes('result.mode === "offline-knowledge"'));
  assert.ok(page.includes("result.steps.length <= 8"));
  assert.ok(page.includes("result.steps.every((step) => typeof step === \"string\""));
  assert.ok(page.includes("validRisks.includes(result.risk)"));
  assert.ok(page.includes("validLanguages.includes(result.language as Language)"));
  assert.ok(page.includes("!isCoachResult(data.result)"));
});

test("invalid successful responses show a safe user-facing error instead of rendering", () => {
  assert.ok(page.includes("CybaKong returned an unexpected response. Please try again."));
  assert.ok(page.includes("setResult(data.result)"));
  assert.ok(!page.includes("setResult(data.result as CoachResult)"));
});
