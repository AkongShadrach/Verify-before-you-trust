import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/coach-request.ts", import.meta.url), "utf8");
const routerStub = `export function resolveCoachCapability(value) {
  return typeof value === "string" && ["ask", "threat", "personal", "learn", "incident", "language"].includes(value)
    ? { capability: value, adapter: { id: "offline", charged: false } }
    : null;
}`;
const routerUrl = `data:text/javascript;base64,${Buffer.from(routerStub).toString("base64")}`;
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText.replace('"./capability-router"', JSON.stringify(routerUrl));
const module = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const { validateCoachRequest } = module;

test("accepts a valid Coach request and returns only validated fields", () => {
  const result = validateCoachRequest({ capability: "ask", language: "english", message: "Is this message suspicious?" });
  assert.equal(result.ok, true);
  assert.deepEqual(result.value, { capability: "ask", language: "english", message: "Is this message suspicious?", conversationHistory: [] });
});

test("rejects unsupported capabilities, languages and extra fields", () => {
  assert.equal(validateCoachRequest({ capability: "admin", language: "english", message: "Help me" }).ok, false);
  assert.equal(validateCoachRequest({ capability: "ask", language: "french", message: "Help me" }).ok, false);
  assert.equal(validateCoachRequest({ capability: "ask", language: "english", message: "Help me", provider: "live" }).ok, false);
});

test("rejects arrays, missing messages and messages outside the accepted length", () => {
  assert.equal(validateCoachRequest([]).ok, false);
  assert.equal(validateCoachRequest({ capability: "ask", language: "english" }).ok, false);
  assert.equal(validateCoachRequest({ capability: "ask", language: "english", message: "no" }).ok, false);
  assert.equal(validateCoachRequest({ capability: "ask", language: "english", message: "x".repeat(3001) }).ok, false);
});

test("preserves the accepted message and capability without trusting client engine fields", () => {
  const result = validateCoachRequest({ capability: "threat", language: "pidgin", message: "Abeg check this link", engine: "paid" });
  assert.equal(result.ok, false);
  const valid = validateCoachRequest({ capability: "threat", language: "pidgin", message: "Abeg check this link" });
  assert.equal(valid.ok, true);
  assert.equal(valid.value.capability, "threat");
  assert.equal(valid.value.language, "pidgin");
});

test("accepts a bounded learner conversation history", () => {
  const result = validateCoachRequest({
    capability: "ask", language: "english", message: "They now want an advance payment",
    conversationHistory: ["I met someone working abroad", "We have been dating", "They say there is an emergency"],
  });
  assert.equal(result.ok, true);
  assert.equal(result.value.conversationHistory.length, 3);
  assert.equal(validateCoachRequest({
    capability: "ask", language: "english", message: "Help me",
    conversationHistory: Array(9).fill("earlier message"),
  }).ok, false);
});
