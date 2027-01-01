import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/triage.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const triage = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("urgent credential exposure routes to incident response", () => {
  const result = triage.classifyCoachIntent("I shared my OTP with someone on the phone");
  assert.equal(result.intent, "credential-exposure");
  assert.equal(result.recommendedCapability, "incident");
  assert.equal(result.priority, "urgent");
});

test("reported financial loss prioritises immediate bank contact", () => {
  const result = triage.classifyCoachIntent("I transferred money to a fake vendor");
  assert.equal(result.intent, "financial-loss");
  assert.equal(result.priority, "urgent");
  assert.match(result.nextStep, /bank immediately/i);
});

test("payment screenshots are routed to independent account verification", () => {
  const result = triage.classifyCoachIntent("A customer sent a payment screenshot. Does this prove they paid?");
  assert.equal(result.intent, "payment-evidence");
  assert.equal(result.recommendedCapability, "ask");
  assert.match(result.nextStep, /own bank|payment-provider account/i);
});

test("suspicious links and impersonation receive different next steps", () => {
  const link = triage.classifyCoachIntent("I received an unexpected login link");
  const person = triage.classifyCoachIntent("Someone is pretending to be my brother on WhatsApp");
  assert.equal(link.intent, "suspicious-link");
  assert.equal(person.intent, "impersonation");
  assert.match(link.nextStep, /Do not open/i);
  assert.match(person.nextStep, /separate/i);
});

test("unknown descriptions receive cautious general guidance without an accusation", () => {
  const result = triage.classifyCoachIntent("Can you help me understand this situation?");
  assert.equal(result.intent, "general");
  assert.equal(result.priority, "normal");
  assert.match(result.nextStep, /verify.*independently/i);
});

test("triage source does not access databases, networks or account records", () => {
  assert.doesNotMatch(source, /fetch\s*\(|supabase|database|service_role/i);
});
