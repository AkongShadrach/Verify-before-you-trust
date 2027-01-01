import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const contextSource = await readFile(new URL("../../lib/cybakong-ai/context.ts", import.meta.url), "utf8");
const promptsSource = await readFile(new URL("../../lib/cybakong-ai/prompts.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(contextSource, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const contextModule = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

const cases = [
  { name: "unexpected website login link", capability: "threat", message: "A message sent me a website link and asks me to login", expected: "threat-link-safety" },
  { name: "advance payment pressure", capability: "threat", message: "They say I must pay a fee to release my grant prize", expected: "threat-payment-pressure" },
  { name: "account credentials", capability: "personal", message: "How can I protect my password and account security?", expected: "personal-account-protection" },
  { name: "social impersonation", capability: "learn", message: "Explain WhatsApp impersonation by a friend asking for money", expected: "learn-social-engineering" },
  { name: "incident response", capability: "incident", message: "I clicked a suspicious link and my account may be compromised", expected: "incident-first-response" },
  { name: "language clarity", capability: "language", message: "Explain this cybersecurity meaning in Pidgin", expected: "language-plain-communication" },
  { name: "evidence limits", capability: "ask", message: "Does this screenshot prove the payment is genuine?", expected: "ask-evidence-limits" },
];

test("knowledge evaluation corpus retrieves the expected specialist entry for every supported scenario", () => {
  for (const item of cases) {
    const result = contextModule.retrieveCoachKnowledge({ capability: item.capability, message: item.message }, "preview");
    assert.ok(result.entries.some((entry) => entry.id === item.expected), `${item.name}: expected ${item.expected}`);
  }
});

test("knowledge evaluation corpus never crosses capability boundaries", () => {
  for (const item of cases) {
    const result = contextModule.retrieveCoachKnowledge({ capability: item.capability, message: item.message }, "preview");
    for (const entry of result.entries) {
      assert.ok(entry.id === "shared-independent-verification" || entry.id === item.expected,
        `${item.name}: unexpected cross-capability entry ${entry.id}`);
    }
  }
});

test("production evaluation fails closed while the catalogue contains only preview-approved material", () => {
  for (const item of cases) {
    const result = contextModule.retrieveCoachKnowledge({ capability: item.capability, message: item.message }, "production");
    assert.deepEqual(result.entries, [], `${item.name}: preview-only content leaked into production`);
  }
});

test("knowledge context stays bounded and excludes user-supplied secrets and identifiers", () => {
  const message = "My email is qa-private@example.com, OTP is 654321, and this link asks me to login and pay a fee";
  const result = contextModule.retrieveCoachKnowledge({ capability: "threat", message }, "preview");
  assert.ok(result.entries.length <= 3);
  assert.ok(JSON.stringify(result).length <= 2600);
  assert.doesNotMatch(JSON.stringify(result), /qa-private@example\.com|654321/);
});

test("prompt contract preserves uncertainty and prevents knowledge provenance overclaims", () => {
  assert.match(promptsSource, /internally authored material is not an official external authority/);
  assert.match(promptsSource, /Never claim external verification/);
  assert.match(promptsSource, /state uncertainty/);
});

test("keyword matching avoids substring false positives while recognising common plurals", () => {
  const falsePositive = contextModule.retrieveCoachKnowledge({ capability: "threat", message: "I enjoy coffee and want general advice" }, "preview");
  assert.ok(!falsePositive.entries.some((entry) => entry.id === "threat-payment-pressure"));

  const pluralPayment = contextModule.retrieveCoachKnowledge({ capability: "threat", message: "They demand unexpected fees before releasing my prize" }, "preview");
  assert.ok(pluralPayment.entries.some((entry) => entry.id === "threat-payment-pressure"));

  const pluralLink = contextModule.retrieveCoachKnowledge({ capability: "threat", message: "I received suspicious links asking me to login" }, "preview");
  assert.ok(pluralLink.entries.some((entry) => entry.id === "threat-link-safety"));
});
