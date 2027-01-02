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


test("preserves the order in which a multi-message romance story develops", () => {
  const result = module.assessCoachConversation([
    "He says he works offshore abroad.",
    "We have grown close and he talks about marriage.",
    "He says there is an emergency with his mother.",
    "He asks me to pay a hospital bill.",
    "He promises to reimburse me when his transfer arrives.",
  ], "");
  assert.equal(result?.id, "romance-advance-fee");
  assert.deepEqual(result?.timeline.map((item) => item.firstMessageIndex), [0, 1, 2, 3, 4]);
  assert.match(result.summary, /order and development/i);
});

test("recognises a delayed payment demand after earlier relationship-building", () => {
  const result = module.assessCoachConversation([
    "Someone abroad has been building a relationship with me.",
    "They say they want to marry me and have introduced me to family.",
    "They later mentioned an urgent problem with a contractor.",
    "After several days they asked me to cover the payment.",
  ], "They promised to pay me back.");
  assert.equal(result?.id, "romance-advance-fee");
  assert.equal(result?.timeline.at(-1)?.signal, "repayment-or-appreciation-promise");
});

test("treats an explicit correction as a reason to clarify, not as proof of fraud", () => {
  const result = module.assessCoachConversation([
    "A recruiter sent me an appointment letter.",
    "They asked for a training fee before resumption.",
  ], "I need to correct that: I was mistaken about the fee request.");
  assert.equal(result?.id, "employment-advance-fee");
  assert.equal(result?.needsClarification, true);
  assert.equal(result?.confidence, "developing");
  assert.match(result.summary, /clarify which detail changed/i);
  assert.ok(result.steps.some((step) => /clarify exactly/i.test(step)));
});

test("drops old evidence outside the bounded message window", () => {
  const result = module.assessCoachConversation([
    "A caller claimed to be bank staff.",
    "They asked for my OTP.",
    "Unrelated update one.",
    "Unrelated update two.",
    "Unrelated update three.",
    "Unrelated update four.",
    "Unrelated update five.",
    "Unrelated update six.",
    "Unrelated update seven.",
  ], "I am now asking about a recipe.");
  assert.equal(result, null);
});


test("flags conflicting explicit location claims across messages for clarification", () => {
  const result = module.assessCoachConversation([
    "I am currently in Nigeria for an overseas engineering contract.",
    "We have been dating and discussing marriage.",
    "There is an urgent problem with my mother.",
    "Please pay the hospital bill and I will reimburse you.",
    "I am currently in Canada and cannot access my account.",
  ], "");
  assert.equal(result?.id, "romance-advance-fee");
  assert.equal(result?.needsClarification, true);
  assert.equal(result?.confidence, "developing");
  assert.equal(result?.contradictions.length, 1);
  assert.equal(result?.contradictions[0]?.claimType, "stated-location");
  assert.equal(result?.contradictions[0]?.earlierValue, "nigeria");
  assert.equal(result?.contradictions[0]?.laterValue, "canada");
  assert.match(result.summary, /factual claims appear inconsistent/i);
});

test("does not flag a single location claim or a location mentioned without a claim", () => {
  const result = module.assessCoachConversation([
    "I am currently in Nigeria.",
    "We are in a relationship and discussing marriage.",
    "There is an urgent hospital emergency.",
    "Please pay the hospital and I will reimburse you.",
    "My cousin lives in Canada.",
  ], "");
  assert.equal(result?.contradictions.length, 0);
});
