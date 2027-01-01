import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

async function loadModule(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
}

const recommendationsSource = await readFile(new URL("../../lib/cybakong-ai/learning-recommendations.ts", import.meta.url), "utf8");
const pathsSource = await readFile(new URL("../../lib/cybakong-ai/learning-path.ts", import.meta.url), "utf8");
const recommendationsJs = ts.transpileModule(recommendationsSource, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const pathsJs = ts.transpileModule(pathsSource, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const recommendationsUrl = `data:text/javascript;base64,${Buffer.from(recommendationsJs).toString("base64")}`;
const pathsUrl = `data:text/javascript;base64,${Buffer.from(pathsJs).toString("base64")}`;
const journeySource = await readFile(new URL("../../lib/cybakong-ai/learning-journey.ts", import.meta.url), "utf8");
const compiledJourney = ts.transpileModule(journeySource, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText
  .replace(/from\s+["']\.\/learning-recommendations["']/, `from "${recommendationsUrl}"`)
  .replace(/from\s+["']\.\/learning-path["']/, `from "${pathsUrl}"`);
const journeyModule = await import(`data:text/javascript;base64,${Buffer.from(compiledJourney).toString("base64")}`);
const { buildCoachLearningJourney } = journeyModule;

// Keep personalised clinic recommendations aligned with the public personal-clinic route.
const context = (signals) => ({
  version: "learning-summary-v1",
  status: "available",
  signals: { source: "server-owned-summary", ...signals },
});

test("composes clinic, Academy and simulation signals into an ordered journey", () => {
  const journey = buildCoachLearningJourney("personal", context({
    personalClinicRiskBand: "critical",
    assessmentScoreBand: "developing",
    learningCompletedCount: 2,
    simulationCompletedCount: 0,
  }));
  assert.equal(journey.status, "available");
  assert.deepEqual(journey.stages.map((stage) => stage.order), [1, 2, 3]);
  assert.deepEqual(journey.stages.map((stage) => stage.activity), ["review", "learn", "practise"]);
  assert.deepEqual(journey.stages.map((stage) => stage.destination), [
    "/cybakong/security-clinic/personal",
    "/cybakong/academy",
    "/cybakong/simulations",
  ]);
});

test("returns unavailable rather than inventing progress when context is missing", () => {
  assert.deepEqual(buildCoachLearningJourney("personal", {
    version: "learning-summary-v1", status: "unavailable", signals: null,
  }), { status: "unavailable", stages: [] });
});

test("does not produce journeys for incident, threat or language workflows", () => {
  const learner = context({ assessmentScoreBand: "developing", simulationCompletedCount: 0 });
  for (const capability of ["incident", "threat", "language"]) {
    assert.deepEqual(buildCoachLearningJourney(capability, learner), {
      status: "unavailable", stages: [],
    });
  }
});

test("preserves assessment reinforcement and limits the journey to three stages", () => {
  const journey = buildCoachLearningJourney("ask", context({
    assessmentScoreBand: "progressing",
    learningCompletedCount: 0,
    simulationCompletedCount: 0,
  }));
  assert.ok(journey.stages.length <= 3);
  assert.ok(journey.stages.some((stage) => stage.activity === "assess"));
});
