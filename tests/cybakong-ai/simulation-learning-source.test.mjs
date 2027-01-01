import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../../lib/cybakong-ai/simulation-learning-source.ts", import.meta.url), "utf8");

test("Simulation adapter scopes completed attempts to authenticated UID", () => {
  assert.match(source, /from\("cybakong_public_simulation_attempts"\)/);
  assert.match(source, /select\("id,status,completed_at"\)/);
  assert.match(source, /\.eq\("user_id", authenticatedUserId\)/);
  assert.match(source, /\.eq\("status", "completed"\)/);
  assert.match(source, /\.limit\(1001\)/);
});

test("Simulation adapter excludes answers, choices, scores and scenario content", () => {
  assert.doesNotMatch(source, /selectedChoiceIndex|choice_index|best_choice_index|scenario_text|metadata/);
  assert.match(source, /return \{ simulationCompletedCount: result\.data\.length \}/);
});

test("Simulation adapter bounds and validates completion records", () => {
  assert.match(source, /result\.data\.length > 1000/);
  assert.match(source, /Date\.parse/);
  assert.match(source, /authenticatedUserId\.trim\(\)\.length < 8/);
  assert.match(source, /if \(result\.error\)/);
});

test("Simulation source remains unwired pending release approval", async () => {
  const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(route, /createSimulationLearningSource|simulation-learning-source/);
});
