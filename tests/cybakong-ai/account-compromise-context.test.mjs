import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const root = new URL("../../", import.meta.url);
const triageSource = await readFile(new URL("lib/cybakong-ai/triage.ts", root), "utf8");
const coachSource = await readFile(new URL("lib/cybakong-ai/offline-coach.ts", root), "utf8");
const scenarioSource = await readFile(new URL("lib/cybakong-ai/scenario-library.ts", root), "utf8");

const compiledTriage = ts.transpileModule(triageSource, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const triageModule = await import(`data:text/javascript;base64,${Buffer.from(compiledTriage).toString("base64")}`);

const isolatedCoach = coachSource
  .replace('import { assessCoachConversation } from "./conversation-context";', "const assessCoachConversation = () => null;")
  .replace('import { assessExplicitClaimContext } from "./claim-context";', "const assessExplicitClaimContext = () => null;")
  .replace('import { retrieveCoachKnowledge } from "./context";', 'const retrieveCoachKnowledge = () => ({ entries: [] });')
  .replace('import { classifyCoachIntent } from "./triage";', triageSource.replace(/^import type .*;\\s*/m, ""))
  .replace('import { matchCoachScenario } from "./scenario-library";', scenarioSource.replaceAll("normalise(", "normaliseScenario("));
const compiledCoach = ts.transpileModule(isolatedCoach, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const coachModule = await import(`data:text/javascript;base64,${Buffer.from(compiledCoach).toString("base64")}`);

test("WhatsApp account hijacking is classified as account compromise, not impersonation", () => {
  const result = triageModule.classifyCoachIntent("My WhatsApp account has been hijacked. What should I do?");
  assert.equal(result.intent, "account-compromise");
  assert.equal(result.recommendedCapability, "incident");
  assert.equal(result.priority, "urgent");
  assert.match(result.nextStep, /re-register your own phone number/i);
});

test("WhatsApp hijacking returns account-recovery steps rather than impersonation advice", () => {
  const response = coachModule.runOfflineCoach({
    capability: "ask",
    message: "Someone hijacked my WhatsApp account and I cannot access it anymore.",
  });
  const output = [response.title, response.summary, ...response.steps].join(" ");
  assert.equal(response.title, "Recover a hijacked WhatsApp account");
  assert.match(output, /register your own phone number again/i);
  assert.match(output, /six-digit registration code/i);
  assert.match(output, /Linked devices/i);
  assert.match(output, /two-step verification/i);
  assert.match(output, /warn friends, family and work contacts/i);
  assert.doesNotMatch(output, /pretending to be someone you know|profile photo does not prove/i);
  assert.equal(response.risk, "high");
});

test("WhatsApp impersonation remains a separate scenario", () => {
  const result = triageModule.classifyCoachIntent("Someone is pretending to be my brother on WhatsApp using a new number.");
  assert.equal(result.intent, "impersonation");
  assert.equal(result.recommendedCapability, "threat");
  assert.match(result.nextStep, /separate, previously trusted contact channel/i);

  const response = coachModule.runOfflineCoach({
    capability: "ask",
    message: "Someone is pretending to be my brother on WhatsApp using a new number.",
  });
  assert.equal(response.title, "Check for WhatsApp impersonation");
  assert.match(response.summary, /familiar name or profile photo does not prove/i);
});

test("WhatsApp account takeover language variants map to recovery guidance", () => {
  const messages = [
    "My WhatsApp was hacked",
    "Someone has taken over my WhatsApp",
    "I lost access to my WhatsApp account",
    "Someone else is using my WhatsApp",
  ];
  for (const message of messages) {
    const result = triageModule.classifyCoachIntent(message);
    assert.equal(result.intent, "account-compromise", message);
  }
});

test("WhatsApp account recovery guidance never asks the learner to disclose a registration code or PIN", () => {
  const response = coachModule.runOfflineCoach({
    capability: "ask",
    message: "My WhatsApp account was hijacked",
  });
  const output = [response.summary, ...response.steps].join(" ").toLowerCase();
  assert.match(output, /never share it with anyone/i);
  assert.match(output, /do not use phone numbers or links/i);
});


test("OTP requests are distinguished from codes already disclosed", () => {
  const result = triageModule.classifyCoachIntent("Someone sent me a WhatsApp message asking for my OTP");
  assert.equal(result.intent, "credential-request");
  assert.equal(result.recommendedCapability, "threat");
  assert.equal(result.priority, "high");
  assert.match(result.nextStep, /Do not share the code/i);
});

test("specialist OTP guidance is returned across every selected Coach capability", () => {
  for (const capability of ["ask", "threat", "personal", "learn", "incident", "language"]) {
    const response = coachModule.runOfflineCoach({
      capability,
      message: "Someone sent me a WhatsApp message asking for my OTP",
      language: "english",
    });
    assert.equal(response.title, "Protect your verification code", capability);
    assert.match([response.summary, ...response.steps].join(" "), /Do not share the code|Do not share the code with anyone/i, capability);
    assert.equal(response.risk, "caution", capability);
  }
});
