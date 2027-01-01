import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
async function source(path) {
  return readFile(new URL(path, root), "utf8");
}

test("Academy progress is scoped to the authenticated public user and derives completed modules", async () => {
  const code = await source("app/api/cybakong/academy/lesson-progress/route.ts");
  assert.match(code, /from\(TABLE\)[\s\S]*?\.select\("lesson_id,module_slug,status,knowledge_check_score,knowledge_check_total,started_at,completed_at,updated_at"\)[\s\S]*?\.eq\("user_id", user\.id\)/);
  assert.match(code, /module\.lessons\.every/);
  assert.match(code, /row\.status === "completed"/);
});

test("Assessment attempts are user-scoped and support submitted score aggregation", async () => {
  const code = await source("app/api/cybakong/assessment/route.ts");
  assert.match(code, /from\(ATTEMPTS\)[\s\S]*?\.select\("id,assessment_mode,module_number,primary_domain,status,question_count,answered_count,correct_count,score_percent,free_slot_claimed,started_at,submitted_at"\)[\s\S]*?\.eq\("user_id", user\.id\)/);
  assert.match(code, /attempt\.status === "submitted"/);
});

test("Simulation attempts are user-scoped and completed status is available", async () => {
  const code = await source("app/api/cybakong/simulations/route.ts");
  assert.match(code, /from\(ATTEMPTS\)[\s\S]*?\.select\("id,scenario_id,scenario_category,status,score,xp_awarded,started_at,completed_at"\)[\s\S]*?\.eq\("user_id", user\.id\)/);
  assert.match(code, /attempt\.status/);
});

test("Personal Clinic learning source is UID-scoped and exposes only a coarse personal risk summary", async () => {
  const code = await source("lib/cybakong-ai/personal-clinic-learning-source.ts");
  assert.match(code, /from\("cybakong_public_clinic_assessments"\)[\s\S]*?\.select\("assessment_type,risk_level,completed_at"\)[\s\S]*?\.eq\("user_id", authenticatedUserId\)/);
  assert.match(code, /\.eq\("assessment_type", "personal"\)/);
  assert.doesNotMatch(code, /\.select\([^)]*(?:business|recommendations|answers|response_payload|answer_snapshot)/i);
  assert.doesNotMatch(code, /\.eq\("assessment_type",\s*"business"\)/i);
});

test("AI source audit explicitly excludes raw answers, business records, and Pi identity", async () => {
  const doc = await source("docs/CYBAKONG_AI_LEARNING_SOURCE_AUDIT.md");
  assert.match(doc, /Never pass lesson IDs, module slugs, timestamps, XP, or knowledge-check answers/);
  assert.match(doc, /Never include question IDs, question text, answer snapshots/);
  assert.match(doc, /never reuse its response payload as Coach context/i);
  assert.match(doc, /Never accept a user ID from request JSON, browser state, profile metadata, or the Pi compatibility cookie/);
  assert.match(doc, /No Supabase query, production row access, migration, policy change, provider activation, or deployment/);
});
