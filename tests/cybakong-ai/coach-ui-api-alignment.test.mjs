import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const page = await readFile(new URL("app/cybakong/ai-coach/page.tsx", root), "utf8");
const route = await readFile(new URL("app/api/cybakong/ai/coach/route.ts", root), "utf8");
const registry = await readFile(new URL("lib/cybakong-ai/capability-router.ts", root), "utf8");
const validator = await readFile(new URL("lib/cybakong-ai/coach-request.ts", root), "utf8");

const capabilities = ["ask", "threat", "personal", "learn", "incident", "language"];
const languages = ["english", "pidgin", "yoruba", "igbo", "hausa"];

test("all six visible Coach capabilities are registered by the server router", () => {
  for (const capability of capabilities) {
    assert.ok(page.includes(`{ id: "${capability}"`), `UI is missing ${capability}`);
    assert.ok(registry.includes(`${capability}: { adapter:`), `server registry is missing ${capability}`);
  }
  assert.ok(route.includes("validateCoachRequest(body)") && validator.includes("resolveCoachCapability(record.capability)"));
});

test("UI and server accept the same language identifiers", () => {
  for (const language of languages) {
    assert.ok(page.includes(`value: "${language}"`), `UI is missing ${language}`);
    assert.ok(validator.includes(`"${language}"`), `server route is missing ${language}`);
  }
  assert.ok(validator.includes("allowedLanguages.includes(record.language as CoachLanguage)"));
});

test("client requests only capability, language and message; it cannot choose a provider", () => {
  assert.ok(page.includes("JSON.stringify({ capability, language, message, conversationHistory })"));
  assert.ok(route.includes("validateCoachRequest(body)"));
  assert.ok(validator.includes("resolveCoachCapability(record.capability)"));
  assert.ok(route.includes("runCoachGateway("));
  assert.ok(!route.includes("record.provider"));
  assert.ok(!route.includes("record.engine"));
});
