import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/learning-path.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const module = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const { buildCoachLearningPath } = module;

const recommendation = (destination, title = "Next step") => ({
  title,
  reason: "A bounded learning suggestion.",
  destination,
});

test("creates an ordered pathway with known activity types and fixed public destinations", () => {
  const path = buildCoachLearningPath([
    recommendation("/cybakong/security-clinic/personal", "Review safety guidance"),
    recommendation("/cybakong/academy", "Strengthen fundamentals"),
    recommendation("/cybakong/simulations", "Practise safely"),
  ]);
  assert.deepEqual(path.map((stage) => stage.order), [1, 2, 3]);
  assert.deepEqual(path.map((stage) => stage.activity), ["review", "learn", "practise"]);
  assert.ok(path.every((stage) => stage.destination.startsWith("/cybakong/")));
});

test("removes duplicate destinations while preserving the highest-priority first suggestion", () => {
  const path = buildCoachLearningPath([
    recommendation("/cybakong/academy", "Review fundamentals"),
    recommendation("/cybakong/academy", "Continue lessons"),
    recommendation("/cybakong/assessment", "Check understanding"),
  ]);
  assert.equal(path.length, 2);
  assert.equal(path[0].title, "Review fundamentals");
  assert.deepEqual(path.map((stage) => stage.order), [1, 2]);
});

test("caps pathways at three stages and returns an empty path when no recommendations exist", () => {
  const path = buildCoachLearningPath([
    recommendation("/cybakong/security-clinic"),
    recommendation("/cybakong/academy"),
    recommendation("/cybakong/assessment"),
    recommendation("/cybakong/simulations"),
  ]);
  assert.equal(path.length, 3);
  assert.deepEqual(buildCoachLearningPath([]), []);
});

test("maps assessment and simulation to distinct reinforcement activities", () => {
  const path = buildCoachLearningPath([
    recommendation("/cybakong/assessment"),
    recommendation("/cybakong/simulations"),
  ]);
  assert.deepEqual(path.map((stage) => stage.activity), ["assess", "practise"]);
});
