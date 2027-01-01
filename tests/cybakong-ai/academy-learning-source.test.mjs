import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../../lib/cybakong-ai/academy-learning-source.ts", import.meta.url), "utf8");

test("Academy adapter reads only the minimum progress columns with an ownership filter", () => {
  assert.match(source, /from\("cybakong_public_lesson_progress"\)/);
  assert.match(source, /select\("lesson_id,module_slug,status"\)/);
  assert.match(source, /\.eq\("user_id", authenticatedUserId\)/);
  assert.match(source, /\.eq\("status", "completed"\)/);
  assert.match(source, /\.limit\(1001\)/);
  assert.doesNotMatch(source, /select\("\*"/);
});

test("Academy adapter returns completed module aggregate only", () => {
  assert.match(source, /return \{ learningCompletedCount: completedModules \}/);
  assert.match(source, /module\.lessons\.length === 6/);
  assert.match(source, /row\.status === "completed"/);
  assert.doesNotMatch(source, /return \{[^}]*lesson_id/);
});

test("Academy adapter rejects invalid identities, query errors and malformed rows", () => {
  assert.match(source, /authenticatedUserId\.trim\(\)\.length < 8/);
  assert.match(source, /if \(result\.error\)/);
  assert.match(source, /if \(!Array\.isArray\(result\.data\)\)/);
  assert.match(source, /Invalid Academy progress row/);
  assert.match(source, /result\.data\.length > 1000/);
});

test("Academy source remains unwired pending release approval", async () => {
  const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(route, /createAcademyLearningSource|academy-learning-source/);
});
