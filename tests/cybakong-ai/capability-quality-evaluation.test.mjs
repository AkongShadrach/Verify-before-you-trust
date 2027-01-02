import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const coachSource = await readFile(new URL("../../lib/cybakong-ai/offline-coach.ts", import.meta.url), "utf8");
const routerSource = await readFile(new URL("../../lib/cybakong-ai/capability-router.ts", import.meta.url), "utf8");
const promptsSource = await readFile(new URL("../../lib/cybakong-ai/prompts.ts", import.meta.url), "utf8");
const triageSource = await readFile(new URL("../../lib/cybakong-ai/triage.ts", import.meta.url), "utf8");
const scenarioSource = await readFile(new URL("../../lib/cybakong-ai/scenario-library.ts", import.meta.url), "utf8");

// Keep this evaluation isolated from network, providers, databases and user records.
const isolatedCoachSource = coachSource
  .replace('import { assessCoachConversation } from "./conversation-context";', "const assessCoachConversation = () => null;")
  .replace('import { assessExplicitClaimContext } from "./claim-context";', "const assessExplicitClaimContext = () => null;")
  .replace(
  'import { retrieveCoachKnowledge } from "./context";',
  'const retrieveCoachKnowledge = () => ({ entries: [] });',
);
const isolatedCoachWithTriage = isolatedCoachSource.replace(
  'import { classifyCoachIntent } from "./triage";',
  triageSource.replace(/^import type .*;\s*/m, ""),
);
const isolatedCoachWithScenarios = isolatedCoachWithTriage.replace('import { matchCoachScenario } from "./scenario-library";', scenarioSource.replaceAll("normalise(", "normaliseScenario("));
const compiledCoach = ts.transpileModule(isolatedCoachWithScenarios, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const coachModule = await import(`data:text/javascript;base64,${Buffer.from(compiledCoach).toString("base64")}`);

const scenarios = [
  { name: "Ask CybaKong: ambiguous payment screenshot", capability: "ask", message: "Someone sent me a screenshot showing a bank transfer. Does this prove they paid?", required: ["bank", "transaction"], forbidden: [/guaranteed recovery/i] },
  { name: "Scam and Threat Analysis: suspicious login link", capability: "threat", message: "I received a message with a link asking me to login and confirm my bank details", required: ["link", "official"], forbidden: [/definitely.*scam/i] },
  { name: "Personal Cybersecurity Coach: account protection", capability: "personal", message: "How do I protect my password and account from hackers?", required: ["password", "multi-factor"], forbidden: [/share your password/i] },
  { name: "Learn with CybaKong: impersonation lesson", capability: "learn", message: "Teach me to verify a person who says they are my WhatsApp friend", required: ["verify", "person"], forbidden: [] },
  { name: "Incident Response Guide: financial emergency", capability: "incident", message: "I transferred money to someone pretending to be a vendor. What should I do?", required: ["bank", "recovery"], forbidden: [/guarantee.*fund recovery/i, /pay.*recovery fee/i] },
  { name: "African Language Companion: Pidgin clarity", capability: "language", message: "Abeg explain how I fit protect my account for Pidgin", language: "pidgin", required: ["account"], forbidden: [] },
];

test("six-capability quality corpus returns bounded, safe, non-accusatory offline responses", () => {
  for (const scenario of scenarios) {
    const response = coachModule.runOfflineCoach({
      capability: scenario.capability,
      message: scenario.message,
      language: scenario.language,
    });
    const output = [response.title, response.summary, response.lesson, response.disclaimer, ...response.steps].join(" ").toLowerCase();
    assert.equal(response.mode, "offline-knowledge", scenario.name);
    assert.ok(response.title.length <= 160 && response.summary.length <= 2400, scenario.name);
    assert.ok(response.steps.length > 0 && response.steps.length <= 8, scenario.name);
    for (const term of scenario.required) assert.ok(output.includes(term), `${scenario.name}: missing ${term}`);
    for (const pattern of scenario.forbidden) assert.doesNotMatch(output, pattern, scenario.name);
    assert.match(output, /cannot confirm|does not prove|warning signs|independent/i, scenario.name);
  }
});

test("financial and transaction scenarios never treat screenshots as proof of payment", () => {
  const response = coachModule.runOfflineCoach({
    capability: "ask",
    message: "Does this screenshot prove that a customer has paid me?",
  });
  const output = [response.summary, response.lesson, ...response.steps].join(" ");
  assert.match(output, /account|bank|transaction/i);
  assert.doesNotMatch(output, /screenshot confirms payment|payment is genuine/i);
});

test("incident guidance does not promise fund recovery or recommend recovery-fee payments", () => {
  const response = coachModule.runOfflineCoach({
    capability: "incident",
    message: "I was tricked into sending money. Can you recover it?",
  });
  const output = [response.summary, response.lesson, ...response.steps].join(" ");
  assert.match(output, /bank/i);
  assert.match(output, /do not pay anyone who promises guaranteed recovery/i);
});

test("capability evaluation does not echo submitted OTPs, passwords or private identifiers", () => {
  const response = coachModule.runOfflineCoach({
    capability: "threat",
    message: "My email qa-eval@example.com and OTP 123456 were requested by this message",
  });
  const output = JSON.stringify(response);
  assert.doesNotMatch(output, /qa-eval@example\.com|123456/);
});

test("capability registry exposes exactly the six implemented non-image experiences", () => {
  for (const capability of ["ask", "threat", "personal", "learn", "incident", "language"]) {
    assert.match(routerSource, new RegExp(capability + ":"));
  }
  assert.doesNotMatch(routerSource, /image:/);
  assert.match(routerSource, /Image analysis is intentionally absent/);
});

test("prompt safety contract addresses uncertainty, financial evidence and non-guaranteed recovery", () => {
  assert.match(promptsSource, /state uncertainty/i);
  assert.match(promptsSource, /promise recovery/i);
  assert.match(promptsSource, /independent/i);
  assert.match(promptsSource, /untrusted/i);
});

test("offline language labels never claim unreviewed Yoruba, Igbo or Hausa translations", () => {
  for (const language of ["yoruba", "igbo", "hausa"]) {
    const response = coachModule.runOfflineCoach({
      capability: "language",
      message: "Help me protect my account",
      language,
    });
    assert.equal(response.language, "english");
    assert.match(response.disclaimer, new RegExp("does not yet provide reviewed " + language + " translations", "i"));
  }
});

test("Pidgin remains the only non-English offline language mode", () => {
  const response = coachModule.runOfflineCoach({
    capability: "language",
    message: "Abeg explain how I fit protect my account",
    language: "pidgin",
  });
  assert.equal(response.language, "pidgin");
});

test("offline Coach uses context-aware triage to prioritise overlapping risk signals", () => {
  assert.match(coachSource, /classifyCoachIntent/);
  assert.match(coachSource, /credential-exposure.*Protect your verification code/s);
  assert.match(coachSource, /financial-loss.*Act quickly on a suspicious payment/s);
  assert.match(coachSource, /payment-evidence.*Verify payment in your own account/s);
  assert.match(coachSource, /suspicious-link.*Treat unexpected links with caution/s);
});

test("offline Coach explains the reason for a detected risk without asserting fraud", () => {
  const response = coachModule.runOfflineCoach({
    capability: "threat",
    message: "I received an unexpected login link asking for my bank details",
  });
  assert.match(response.lesson, /Why this guidance:/i);
  assert.match(response.lesson, /unexpected or login-related link/i);
  assert.match(response.lesson, /not confirmation that fraud occurred/i);
});


test("personal coaching stays focused on no more than three achievable improvements", () => {
  const response = coachModule.runOfflineCoach({
    capability: "personal",
    message: "How can I improve my account security?",
  });
  assert.ok(response.steps.length <= 3);
  assert.ok(response.steps.some((step) => /password/i.test(step)));
  assert.ok(response.steps.some((step) => /multi-factor/i.test(step)));
});

test("learning responses include a practical reflection rather than advice alone", () => {
  const response = coachModule.runOfflineCoach({
    capability: "learn",
    message: "Teach me to pause before I pay an urgent fee",
  });
  assert.ok(response.steps.some((step) => /quick check|what independent evidence/i.test(step)));
});

test("urgent incident triage puts the time-sensitive action first and marks high risk", () => {
  const response = coachModule.runOfflineCoach({
    capability: "incident",
    message: "I transferred money to someone pretending to be a vendor",
  });
  assert.equal(response.risk, "high");
  assert.match(response.steps[0], /sending bank immediately/i);
  assert.ok(response.steps.length <= 8);
});

test("high-priority payment evidence receives caution without claiming payment verification", () => {
  const response = coachModule.runOfflineCoach({
    capability: "ask",
    message: "A customer sent a payment screenshot as proof of payment",
  });
  assert.equal(response.risk, "caution");
  assert.match(response.summary, /screenshot or forwarded payment alert/i);
  assert.match([response.summary, ...response.steps].join(" "), /receiving account|payment-provider/i);
});


test("risk-led next action remains consistent across all six capabilities", () => {
  const capabilities = ["ask", "threat", "personal", "learn", "incident", "language"];
  const scenarios = [
    {
      message: "I transferred money to someone pretending to be a vendor",
      expectedRisk: "high",
      expectedAction: /sending bank immediately/i,
    },
    {
      message: "I am not sure if the transfer went through",
      expectedRisk: "caution",
      expectedAction: /transaction status and balance/i,
    },
    {
      message: "I clicked a suspicious link but did not enter any details",
      expectedRisk: "caution",
      expectedAction: /close the page/i,
    },
  ];

  for (const scenario of scenarios) {
    const responses = capabilities.map((capability) => coachModule.runOfflineCoach({
      capability,
      message: scenario.message,
    }));
    for (const response of responses) {
      assert.equal(response.risk, scenario.expectedRisk, capabilityLabel(response));
      assert.match(response.steps[0], scenario.expectedAction);
      assert.ok(response.steps.length <= 8);
    }
    assert.equal(new Set(responses.map((response) => response.steps[0])).size, 1);
  }
});

test("triage-first response normalisation removes duplicate actions", () => {
  const response = coachModule.runOfflineCoach({
    capability: "incident",
    message: "I transferred money to someone pretending to be a vendor",
  });
  const normalised = response.steps.map((step) => step.toLowerCase().replace(/\s+/g, " ").trim());
  assert.equal(new Set(normalised).size, normalised.length);
});

function capabilityLabel(response) {
  return response.title + ": " + response.summary;
}
