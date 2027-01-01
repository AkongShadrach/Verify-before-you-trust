import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");

test("Coach API accepts only the three documented request fields", () => {
  assert.ok(route.includes('new Set(["capability", "language", "message"])'));
  assert.ok(route.includes("Object.keys(record).some((key) => !acceptedFields.has(key))"));
  assert.ok(route.includes("The request contains unsupported fields."));
});

test("Coach API rejects unsupported or missing languages instead of silently defaulting", () => {
  assert.ok(route.includes("if (!allowedLanguages.includes(record.language as CoachLanguage))"));
  assert.ok(route.includes("Choose a supported Coach language."));
  assert.ok(!route.includes(': "english";'));
});

test("future context fields cannot be injected through the public request body", () => {
  assert.ok(route.includes("acceptedFields"));
  assert.ok(route.includes("Object.keys(record).some"));
  assert.ok(!route.includes("record.context"));
  assert.ok(!route.includes("record.learningHistory"));
  assert.ok(!route.includes("record.profile"));
});
