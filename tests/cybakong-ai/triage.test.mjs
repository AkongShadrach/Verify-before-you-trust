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


test("Nigerian everyday-fraud scenario matrix selects proportionate next actions", () => {
  const cases = [
    {
      name: "WhatsApp OTP disclosure",
      message: "I gave my OTP to someone claiming to be WhatsApp support",
      intent: "credential-exposure",
      capability: "incident",
      priority: "urgent",
      action: /Secure the affected account.*official channel/i,
    },
    {
      name: "bank transfer to impersonator",
      message: "I transferred money to someone pretending to be my supplier",
      intent: "financial-loss",
      capability: "incident",
      priority: "urgent",
      action: /sending bank immediately/i,
    },
    {
      name: "fake bank login page",
      message: "The SMS contains an unexpected link to a fake website",
      intent: "suspicious-link",
      capability: "threat",
      priority: "high",
      action: /Do not open the link/i,
    },
    {
      name: "relative using a new number",
      message: "My brother is using a new number and asking for urgent money",
      intent: "impersonation",
      capability: "threat",
      priority: "high",
      action: /previously trusted contact channel/i,
    },
    {
      name: "customer sends transfer screenshot",
      message: "A customer sent a transfer screenshot as proof of payment",
      intent: "payment-evidence",
      capability: "ask",
      priority: "high",
      action: /own bank or payment-provider account/i,
    },
    {
      name: "grant release fee",
      message: "They demand an upfront fee before I receive the grant",
      intent: "advance-fee",
      capability: "threat",
      priority: "high",
      action: /Do not pay/i,
    },
    {
      name: "routine account hardening",
      message: "I want to secure my account with a strong password",
      intent: "account-protection",
      capability: "personal",
      priority: "normal",
      action: /unique password.*multi-factor/i,
    },
  ];

  for (const scenario of cases) {
    const result = triage.classifyCoachIntent(scenario.message);
    assert.equal(result.intent, scenario.intent, scenario.name);
    assert.equal(result.recommendedCapability, scenario.capability, scenario.name);
    assert.equal(result.priority, scenario.priority, scenario.name);
    assert.match(result.nextStep, scenario.action, scenario.name);
  }
});

test("triage actions remain bounded to approved capability and priority values", () => {
  const capabilities = new Set(["ask", "threat", "personal", "learn", "incident", "language"]);
  const priorities = new Set(["urgent", "high", "normal"]);
  for (const message of [
    "I shared my password",
    "I sent money",
    "I got a suspicious link",
    "Someone is impersonating my friend",
    "Does this payment screenshot prove they paid",
    "They want a recovery fee",
    "How do I protect my account",
    "Can you explain this message",
  ]) {
    const result = triage.classifyCoachIntent(message);
    assert.ok(capabilities.has(result.recommendedCapability));
    assert.ok(priorities.has(result.priority));
    assert.ok(result.nextStep.length > 0 && result.nextStep.length <= 240);
  }
});


test("urgent financial loss and credential exposure are both surfaced without priority conflict", () => {
  const result = triage.classifyCoachIntent(
    "I transferred money to them and also shared my OTP",
  );
  assert.equal(result.priority, "urgent");
  assert.equal(result.recommendedCapability, "incident");
  assert.match(result.nextStep, /sending bank immediately/i);
  assert.match(result.nextStep, /Secure the affected account/i);
});

test("urgent actions take precedence over high and normal signals in mixed messages", () => {
  const result = triage.classifyCoachIntent(
    "I shared my password, received a suspicious link, and want a strong password",
  );
  assert.equal(result.intent, "credential-exposure");
  assert.equal(result.priority, "urgent");
  assert.match(result.nextStep, /Secure the affected account/i);
  assert.doesNotMatch(result.nextStep, /Do not open the link|Start with a unique password/i);
});

test("multiple same-priority high-risk signals produce at most two concise actions", () => {
  const result = triage.classifyCoachIntent(
    "A customer sent a payment screenshot and is demanding an upfront fee",
  );
  assert.equal(result.priority, "high");
  assert.match(result.nextStep, /own bank or payment-provider account/i);
  assert.match(result.nextStep, /Do not pay/i);
  assert.ok(result.nextStep.length <= 500);
});

test("single-signal triage preserves its original next-step wording", () => {
  const result = triage.classifyCoachIntent("I received an unexpected login link");
  assert.equal(
    result.nextStep,
    "Do not open the link; reach the organisation through its official app or independently typed address.",
  );
});


test("every triage outcome explains its recommendation without claiming verification", () => {
  const cases = [
    "I shared my OTP with someone",
    "I transferred money to a vendor",
    "I received an unexpected link",
    "Someone is pretending to be my brother",
    "A customer sent a payment screenshot",
    "They demand an upfront fee",
    "I want to secure my account",
    "Can you help me understand this?",
  ];
  for (const message of cases) {
    const result = triage.classifyCoachIntent(message);
    assert.ok(result.rationale.length >= 30 && result.rationale.length <= 500);
    assert.match(result.rationale, /description|request|suggests|includes|not enough detail/i);
    assert.doesNotMatch(result.rationale, /this person is a scammer|fraud is confirmed/i);
  }
});

test("mixed urgent signals explain why urgent action is prioritised", () => {
  const result = triage.classifyCoachIntent("I sent money and shared my OTP");
  assert.match(result.rationale, /money may already have left/i);
  assert.match(result.rationale, /verification code may have been disclosed/i);
  assert.match(result.rationale, /cannot be guaranteed/i);
});


test("opening a suspicious link without entering details is not treated as confirmed compromise", () => {
  const result = triage.classifyCoachIntent("I clicked a suspicious link but did not enter any details");
  assert.equal(result.intent, "suspicious-link");
  assert.equal(result.priority, "high");
  assert.match(result.rationale, /does not prove.*compromised/i);
  assert.match(result.nextStep, /Close the page/i);
  assert.match(result.nextStep, /If you entered a password/i);
});

test("credential entry after opening a link takes urgent precedence", () => {
  const result = triage.classifyCoachIntent("I clicked a link and entered my password");
  assert.equal(result.intent, "credential-exposure");
  assert.equal(result.priority, "urgent");
  assert.match(result.nextStep, /Secure the affected account/i);
});

test("uncertain transfer status is not misclassified as confirmed financial loss", () => {
  const result = triage.classifyCoachIntent("I am not sure if the transfer went through");
  assert.equal(result.intent, "transaction-uncertain");
  assert.equal(result.recommendedCapability, "ask");
  assert.equal(result.priority, "high");
  assert.match(result.nextStep, /transaction status and balance/i);
  assert.doesNotMatch(result.nextStep, /sending bank immediately.*preserve transaction details/i);
});

test("pending payment status is checked in the account rather than inferred from a message", () => {
  const result = triage.classifyCoachIntent("The payment is pending and I cannot tell if money left");
  assert.equal(result.intent, "transaction-uncertain");
  assert.match(result.nextStep, /bank or payment-provider app independently/i);
});

test("OTP disclosure is urgent even when no financial loss is known", () => {
  const result = triage.classifyCoachIntent("I shared my OTP but no money has been lost");
  assert.equal(result.intent, "credential-exposure");
  assert.equal(result.priority, "urgent");
  assert.match(result.rationale, /may have been disclosed/i);
  assert.doesNotMatch(result.rationale, /money.*left an account/i);
});

test("possible family impersonation recommends separate verification without accusation", () => {
  const result = triage.classifyCoachIntent("A person using a new number says they are my sister");
  assert.equal(result.intent, "impersonation");
  assert.equal(result.priority, "high");
  assert.match(result.nextStep, /previously trusted contact channel/i);
  assert.doesNotMatch(result.rationale, /is a scammer|fraud is confirmed/i);
});

test("urgent advance-fee pressure recommends pausing rather than paying", () => {
  const result = triage.classifyCoachIntent("They say I must pay an upfront fee today to release my grant");
  assert.equal(result.intent, "advance-fee");
  assert.equal(result.priority, "high");
  assert.match(result.nextStep, /Do not pay/i);
});

test("ambiguous requests remain general and do not invent a threat", () => {
  const result = triage.classifyCoachIntent("Something happened and I am not sure what it means");
  assert.equal(result.intent, "general");
  assert.equal(result.priority, "normal");
  assert.match(result.nextStep, /verify the request independently/i);
});
