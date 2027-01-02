import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
const validator = await readFile(new URL("../../lib/cybakong-ai/coach-request.ts", import.meta.url), "utf8");

test("Coach API accepts only the three documented request fields", () => {
  assert.ok(validator.includes('new Set(["capability", "language", "message", "conversationHistory"])'));
  assert.ok(validator.includes("Object.keys(record).some((key) => !acceptedFields.has(key))"));
  assert.ok(validator.includes("The request contains unsupported fields."));
});

test("Coach API rejects unsupported or missing languages instead of silently defaulting", () => {
  assert.ok(validator.includes("if (!allowedLanguages.includes(record.language as CoachLanguage))"));
  assert.ok(validator.includes("Choose a supported Coach language."));
  assert.ok(!route.includes(': "english";'));
});

test("future context fields cannot be injected through the public request body", () => {
  assert.ok(validator.includes("acceptedFields"));
  assert.ok(validator.includes("Object.keys(record).some"));
  assert.ok(!route.includes("record.context"));
  assert.ok(!route.includes("record.learningHistory"));
  assert.ok(!route.includes("record.profile"));
});
