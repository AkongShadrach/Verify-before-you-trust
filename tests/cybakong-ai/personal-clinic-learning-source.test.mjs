import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../../lib/cybakong-ai/personal-clinic-learning-source.ts", import.meta.url), "utf8");

test("Clinic adapter scopes latest personal assessment to authenticated UID", () => {
  assert.match(source, /from\("cybakong_public_clinic_assessments"\)/);
  assert.match(source, /select\("assessment_type,risk_level,completed_at"\)/);
  assert.match(source, /\.eq\("user_id", authenticatedUserId\)/);
  assert.match(source, /\.eq\("assessment_type", "personal"\)/);
  assert.match(source, /\.order\("completed_at", \{ ascending: false \}\)/);
  assert.match(source, /\.limit\(1\)/);
});

test("Clinic adapter excludes business and detailed assessment information", () => {
  assert.doesNotMatch(source, /organisation_name|organisation_type|respondent_role|answers|recommendations|strengths|improvement_areas/);
  assert.match(source, /return \{ personalClinicRiskLevel: row\.risk_level \}/);
});

test("Clinic adapter validates risk, timestamp and identity", () => {
  assert.match(source, /authenticatedUserId\.trim\(\)\.length < 8/);
  assert.match(source, /allowedRisk\.includes\(row\.risk_level\)/);
  assert.match(source, /Date\.parse\(row\.completed_at\)/);
  assert.match(source, /if \(result\.error\)/);
});

test("Clinic source remains unwired pending release approval", async () => {
  const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(route, /createPersonalClinicLearningSource|personal-clinic-learning-source/);
});
