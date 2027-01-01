import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const root = new URL("../../", import.meta.url);
const scenarioSource = await readFile(new URL("lib/cybakong-ai/scenario-library.ts", root), "utf8");
const triageSource = await readFile(new URL("lib/cybakong-ai/triage.ts", root), "utf8");
const coachSource = await readFile(new URL("lib/cybakong-ai/offline-coach.ts", root), "utf8");

const compiledScenarios = ts.transpileModule(scenarioSource, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const scenarioModule = await import(`data:text/javascript;base64,${Buffer.from(compiledScenarios).toString("base64")}`);

let isolatedCoach = coachSource
  .replace('import { retrieveCoachKnowledge } from "./context";', 'const retrieveCoachKnowledge = () => ({ entries: [] });')
  .replace('import { classifyCoachIntent } from "./triage";', triageSource.replace(/^import type .*;\\s*/m, ""))
  .replace('import { matchCoachScenario } from "./scenario-library";', scenarioSource);
const compiledCoach = ts.transpileModule(isolatedCoach, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const coachModule = await import(`data:text/javascript;base64,${Buffer.from(compiledCoach).toString("base64")}`);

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

test("offline coach uses structured scenario guidance across all capabilities", () => {
  for (const capability of ["ask", "threat", "personal", "learn", "incident", "language"]) {
    const response = coachModule.runOfflineCoach({
      capability,
      message: "My friend has a new WhatsApp number and needs money urgently",
      language: "english",
    });
    const output = [response.summary, ...response.steps, response.lesson].join(" ");
    assert.equal(response.title, "Verify a friend using a new WhatsApp number", capability);
    assert.match(output, /previously saved number|separate trusted channel/i);
    assert.match(output, /Do not transfer money/i);
  }
});

test("structured supplier-payment-change scenario provides out-of-band verification and recovery", () => {
  const response = coachModule.runOfflineCoach({
    capability: "ask",
    message: "A supplier emailed new bank details for payment",
  });
  const output = [response.summary, ...response.steps].join(" ");
  assert.equal(response.title, "Verify a supplier bank-account change");
  assert.match(output, /previously known number/i);
  assert.match(output, /contact your bank immediately/i);
  assert.match(output, /dual approval/i);
  assert.equal(response.risk, "caution");
});

test("scenario matching does not claim a message is definitely fraudulent", () => {
  const response = coachModule.runOfflineCoach({
    capability: "threat",
    message: "I received a password reset email I did not request",
  });
  const output = [response.summary, ...response.steps, response.disclaimer].join(" ");
  assert.match(output, /does not by itself prove/i);
  assert.match(output, /official app/i);
});
