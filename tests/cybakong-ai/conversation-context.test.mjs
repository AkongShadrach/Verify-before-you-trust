import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/conversation-context.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const module = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("combines warning signs across separate learner messages", () => {
  const assessment = module.assessCoachConversation([
    "I met a man who says he is working overseas.",
    "We have been talking for months and he says he wants to marry me.",
    "He says his mother has an urgent medical emergency.",
    "He asked me to send money to pay the hospital.",
  ], "He promised to pay me back with extra appreciation when his transfer works.");
  assert.equal(assessment?.id, "romance-advance-fee");
  assert.equal(assessment?.confidence, "strong");
  assert.equal(assessment?.matchedSignals.length, 5);
  assert.match(assessment.summary, /does not prove/i);
  assert.ok(assessment.steps.some((step) => /contact your bank/i.test(step)));
});

test("does not escalate an isolated overseas or relationship detail", () => {
  assert.equal(module.assessCoachConversation(["I met someone who works abroad."], ""), null);
  assert.equal(module.assessCoachConversation(["We are dating and discussing marriage."], ""), null);
});

test("requires an advance-payment signal and at least three distinct warning groups", () => {
  assert.equal(module.assessCoachConversation([
    "He says he is deployed overseas.",
    "He says he loves me and wants marriage.",
    "His mother has an emergency.",
  ], ""), null);
});

test("limits context to the latest eight learner messages", () => {
  const assessment = module.assessCoachConversation([
    "old unrelated detail", "old unrelated detail", "old unrelated detail",
    "I met a man working abroad", "We are in a relationship and he wants marriage",
    "He says there is an urgent medical emergency", "He asks me to pay the hospital",
    "He promises to reimburse me",
  ], "");
  assert.equal(assessment?.confidence, "strong");
});


test("recognises account-takeover signals spread across messages", () => {
  const result = module.assessCoachConversation([
    "A caller said they are from customer support.",
    "They said my account will be suspended immediately.",
    "They asked me to read out the one time password.",
  ], "I also saw a login from a new device.");
  assert.equal(result?.id, "account-takeover");
  assert.equal(result?.confidence, "strong");
  assert.ok(result.steps.some((step) => /do not share/i.test(step)));
});

test("recognises supplier payment redirection across messages", () => {
  const result = module.assessCoachConversation([
    "Our supplier sent an invoice for the outstanding balance.",
    "A message says they have updated their bank details.",
  ], "They say pay today and do not call because the phone is unavailable.");
  assert.equal(result?.id, "payment-diversion");
  assert.ok(result.summary.includes("business email compromise"));
});

test("recognises employment advance-fee pattern without requiring exact phrases", () => {
  const result = module.assessCoachConversation([
    "A recruiter sent me an appointment letter after an interview.",
    "They say I must pay a training fee before resumption.",
  ], "They say the offer expires today.");
  assert.equal(result?.id, "employment-advance-fee");
});

test("recognises investment deposit and withdrawal-fee escalation", () => {
  const result = module.assessCoachConversation([
    "I joined an online trading platform.",
    "They say I need to add funds to unlock the profit.",
  ], "Now they want a clearance fee before I can withdraw.");
  assert.equal(result?.id, "investment-escalation");
});

test("recognises community payment impersonation while recommending verification", () => {
  const result = module.assessCoachConversation([
    "A message claims to be from our town union chairman.",
    "It asks members for security dues.",
  ], "They gave a new personal account and say the payment is urgent.");
  assert.equal(result?.id, "community-payment-impersonation");
  assert.match(result.summary, /legitimate community collections do exist/i);
});

test("does not trigger broad contextual patterns from isolated generic terms", () => {
  assert.equal(module.assessCoachConversation(["The chairman called me."], "It is urgent."), null);
  assert.equal(module.assessCoachConversation(["I am looking for a job."], "I had an interview."), null);
});
