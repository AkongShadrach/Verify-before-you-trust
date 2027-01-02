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
