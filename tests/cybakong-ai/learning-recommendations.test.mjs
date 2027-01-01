import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/learning-recommendations.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const module = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const { buildCoachLearningRecommendations } = module;

const available = (signals) => ({
  version: "learning-summary-v1",
  status: "available",
  signals: { source: "server-owned-summary", ...signals },
});

test("recommends targeted learning from high or critical historical clinic risk", () => {
  const result = buildCoachLearningRecommendations("personal", available({ personalClinicRiskBand: "high" }));
  assert.equal(result.length, 1);
  assert.equal(result[0].destination, "/cybakong/security-clinic/personal");
  assert.match(result[0].reason, /historical result is not a diagnosis/i);
});

test("developing assessment and incomplete learning suggest foundational Academy work", () => {
  const result = buildCoachLearningRecommendations("learn", available({
    assessmentScoreBand: "developing",
    learningCompletedCount: 5,
  }));
  assert.ok(result.some((item) => item.title === "Strengthen the fundamentals"));
  assert.ok(result.some((item) => item.destination === "/cybakong/academy"));
});

test("limited simulation experience suggests practical scenario practice", () => {
  const result = buildCoachLearningRecommendations("ask", available({ simulationCompletedCount: 0 }));
  assert.equal(result[0].destination, "/cybakong/simulations");
});

test("recommendations are bounded to three and unavailable context yields none", () => {
  const result = buildCoachLearningRecommendations("personal", available({
    personalClinicRiskBand: "critical",
    assessmentScoreBand: "developing",
    learningCompletedCount: 0,
    simulationCompletedCount: 0,
  }));
  assert.equal(result.length, 3);
  assert.deepEqual(buildCoachLearningRecommendations("personal", {
    version: "learning-summary-v1", status: "unavailable", signals: null,
  }), []);
});

test("incident, threat and language capabilities never receive learning recommendations", () => {
  const context = available({ assessmentScoreBand: "developing", simulationCompletedCount: 0 });
  for (const capability of ["incident", "threat", "language"]) {
    assert.deepEqual(buildCoachLearningRecommendations(capability, context), []);
  }
});

test("recommendations contain only fixed educational destinations and no user-supplied content", () => {
  const result = buildCoachLearningRecommendations("personal", available({ learningCompletedCount: 1 }));
  assert.ok(result.every((item) => item.destination.startsWith("/cybakong/")));
  assert.ok(result.every((item) => !("userId" in item) && !("message" in item)));
});
