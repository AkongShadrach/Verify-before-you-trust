import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../../lib/cybakong-ai/learning-recommendations.ts", import.meta.url), "utf8");

test("learning recommendations use only aggregate context and approved destinations", () => {
  assert.match(source, /CoachLearningContextResult/);
  assert.match(source, /personalClinicRiskBand/);
  assert.match(source, /assessmentScoreBand/);
  assert.match(source, /learningCompletedCount/);
  assert.match(source, /simulationCompletedCount/);
  for (const destination of ["/cybakong/academy", "/cybakong/assessment", "/cybakong/simulations", "/cybakong/security-clinic"]) {
    assert.ok(source.includes(destination));
  }
});

test("recommendations are restricted to relevant Coach capabilities and bounded", () => {
  assert.match(source, /capability !== "personal" && capability !== "learn" && capability !== "ask"/);
  assert.match(source, /return recommendations\.slice\(0, 3\)/);
});

test("historical risk is not represented as a current security verdict", () => {
  assert.match(source, /historical result is not a diagnosis of your current security/);
  assert.match(source, /never\\s+an override for urgent deterministic incident triage/);
});

test("recommendations do not read identifiers, answers, or free-text learner records", () => {
  assert.doesNotMatch(source, /userId|email|rawAnswer|organisationName|messageHistory/);
});
