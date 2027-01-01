import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const root = new URL("../../", import.meta.url);
const scenarioSource = await readFile(new URL("lib/cybakong-ai/scenario-library.ts", root), "utf8");

const compiledScenarios = ts.transpileModule(scenarioSource, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const scenarioModule = await import(`data:text/javascript;base64,${Buffer.from(compiledScenarios).toString("base64")}`);


test("scenario library starts with a structured messaging, SMS and email collection", () => {
  assert.ok(scenarioModule.COACH_SCENARIOS.length >= 20);
  for (const scenario of scenarioModule.COACH_SCENARIOS) {
    assert.ok(scenario.id);
    assert.ok(scenario.title);
    assert.ok(scenario.platforms.length);
    assert.ok(scenario.phrases.length >= 3);
    assert.ok(scenario.immediateActions.length);
    assert.ok(scenario.steps.length);
    assert.ok(scenario.ifAffected.length);
    assert.ok(scenario.prevention.length);
    assert.ok(scenario.lesson);
  }
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "messaging"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "sms"));
  assert.ok(scenarioModule.COACH_SCENARIOS.some((item) => item.category === "email"));
});

test("alternative descriptions resolve to the same canonical scenario", () => {
  const first = scenarioModule.matchCoachScenario("My supplier emailed new bank details for payment");
  const second = scenarioModule.matchCoachScenario("A vendor says future invoices must go to another account");
  assert.equal(first?.id, "EMAIL-004");
  assert.equal(second?.id, "EMAIL-004");
});

