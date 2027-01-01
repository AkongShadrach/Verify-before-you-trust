import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../../lib/cybakong-ai/assessment-learning-source.ts", import.meta.url), "utf8");

test("Assessment adapter scopes latest submitted attempt to authenticated UID", () => {
  assert.match(source, /from\("cybakong_public_assessment_attempts"\)/);
  assert.match(source, /select\("status,score_percent,submitted_at"\)/);
  assert.match(source, /\.eq\("user_id", authenticatedUserId\)/);
  assert.match(source, /\.eq\("status", "submitted"\)/);
  assert.match(source, /\.order\("submitted_at", \{ ascending: false \}\)/);
  assert.match(source, /\.limit\(1\)/);
});

test("Assessment adapter never reads answer detail or question snapshots", () => {
  assert.doesNotMatch(source, /cybakong_public_assessment_attempt_questions/);
  assert.doesNotMatch(source, /correct_option|question_snapshot|answers/);
  assert.match(source, /return \{ assessmentScorePercent: row\.score_percent \}/);
});

test("Assessment adapter validates identity, score bounds and submission timestamp", () => {
  assert.match(source, /authenticatedUserId\.trim\(\)\.length < 8/);
  assert.match(source, /row\.score_percent < 0/);
  assert.match(source, /row\.score_percent > 100/);
  assert.match(source, /Date\.parse\(row\.submitted_at\)/);
  assert.match(source, /if \(result\.error\)/);
});

test("Assessment source remains unwired pending release approval", async () => {
  const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(route, /createAssessmentLearningSource|assessment-learning-source/);
});
