import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/user-context.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const userContext = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const { normaliseCoachLearningContext, formatCoachLearningContext } = userContext;

test("normalises only aggregate learning signals into bounded bands", () => {
  const result = normaliseCoachLearningContext({
    learningCompletedCount: 12,
    assessmentScorePercent: 76,
    simulationCompletedCount: 4,
    personalClinicRiskLevel: "moderate",
  });
  assert.equal(result.status, "available");
  assert.deepEqual(result.signals, {
    source: "server-owned-summary",
    learningCompletedCount: 12,
    assessmentScoreBand: "progressing",
    simulationCompletedCount: 4,
    personalClinicRiskBand: "moderate",
  });
});

test("does not accept personal identifiers, raw answers, or organisation details", () => {
  for (const value of [
    { userId: "abc", learningCompletedCount: 3 },
    { email: "learner@example.com", assessmentScorePercent: 80 },
    { answers: ["raw answer"], simulationCompletedCount: 2 },
    { organisationName: "Example Ltd", personalClinicRiskLevel: "high" },
    { password: "secret", learningCompletedCount: 1 },
  ]) {
    assert.deepEqual(normaliseCoachLearningContext(value), {
      version: "learning-summary-v1",
      status: "unavailable",
      signals: null,
    });
  }
});

test("invalid, negative, fractional and excessive aggregate values are discarded", () => {
  const result = normaliseCoachLearningContext({
    learningCompletedCount: -1,
    assessmentScorePercent: 101,
    simulationCompletedCount: 2.5,
    personalClinicRiskLevel: "unknown",
  });
  assert.equal(result.status, "unavailable");
  assert.equal(result.signals, null);
});

test("formatted context is restricted to relevant capabilities and remains bounded", () => {
  const context = normaliseCoachLearningContext({
    learningCompletedCount: 20,
    assessmentScorePercent: 91,
    simulationCompletedCount: 10,
    personalClinicRiskLevel: "low",
  });
  assert.equal(formatCoachLearningContext("incident", context), null);
  const promptContext = formatCoachLearningContext("personal", context);
  assert.ok(promptContext);
  assert.ok(promptContext.length <= 700);
  assert.ok(promptContext.includes("aggregate signals only"));
  assert.ok(promptContext.includes("strong"));
});

test("missing and client-shaped values fail closed", () => {
  assert.equal(normaliseCoachLearningContext(null).status, "unavailable");
  assert.equal(normaliseCoachLearningContext(["not", "an", "object"]).status, "unavailable");
  assert.equal(normaliseCoachLearningContext({}).status, "unavailable");
});
