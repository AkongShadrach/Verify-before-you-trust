import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const integration = await readFile(new URL("../../lib/cybakong-ai/learning-context-sources.ts", import.meta.url), "utf8");
const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");
const serverLoader = await readFile(new URL("../../lib/cybakong-ai/server-learning-context.ts", import.meta.url), "utf8");

test("learning integration assembles exactly the four reviewed sources", () => {
  assert.match(integration, /createAcademyLearningSource\(clients\.academy\)/);
  assert.match(integration, /createAssessmentLearningSource\(clients\.assessment\)/);
  assert.match(integration, /createSimulationLearningSource\(clients\.simulation\)/);
  assert.match(integration, /createPersonalClinicLearningSource\(clients\.personalClinic\)/);
  assert.match(integration, /loadCoachLearningContext\(verifiedUserId, sources\)/);
});

test("integration requires explicit server clients and a verified UID", () => {
  assert.match(integration, /CybaKongLearningSourceClients/);
  assert.match(integration, /verifiedUserId: string/);
  assert.match(integration, /no implicit[\s\S]*authentication/);
});

test("public Coach route uses the verified session UID and journey composer", () => {
  assert.match(route, /loadDevelopmentCoachLearningContext\(user\.id\)/);
  assert.match(route, /buildCoachLearningJourney\(route\.capability, learningContext\.context\)/);
  assert.doesNotMatch(route, /record\.userId|record\.uid|record\.user_id/);
});

test("learner data access is opt-in and pinned to the isolated development project", () => {
  assert.match(serverLoader, /CYBAKONG_AI_LEARNING_CONTEXT_ENABLED !== "true"/);
  assert.match(serverLoader, /thoewxsbkefcrrczqtua/);
  assert.match(serverLoader, /CYBAKONG_AI_SUPABASE_SERVICE_ROLE_KEY/);
  assert.match(serverLoader, /process\.env\.VERCEL_ENV === "production"/);
  assert.doesNotMatch(serverLoader, /NEXT_PUBLIC_SUPABASE_URL/);
  assert.doesNotMatch(serverLoader, /VERIFY_BEFORE_YOU_TRUST|uydfbmcfxwtjotxlmlqf/);
});

test("learning adapters select only schema-verified aggregate fields", async () => {
  const files = {
    academy: ["../../lib/cybakong-ai/academy-learning-source.ts", /select\("lesson_id,module_slug,status"\)/],
    assessment: ["../../lib/cybakong-ai/assessment-learning-source.ts", /select\("status,score_percent,submitted_at"\)/],
    simulations: ["../../lib/cybakong-ai/simulation-learning-source.ts", /select\("id,status,completed_at"\)/],
    clinic: ["../../lib/cybakong-ai/personal-clinic-learning-source.ts", /select\("assessment_type,risk_level,completed_at"\)/],
  };

  for (const [name, [path, selectedFields]] of Object.entries(files)) {
    const source = await readFile(new URL(path, import.meta.url), "utf8");
    assert.match(source, selectedFields, name + " selects only reviewed fields");
    assert.match(source, /\.eq\("user_id", authenticatedUserId\)/, name + " scopes by verified owner");
  }

  const clinic = await readFile(new URL(files.clinic[0], import.meta.url), "utf8");
  assert.match(clinic, /\.eq\("assessment_type", "personal"\)/);
  assert.doesNotMatch(clinic, /select\([^)]*(answers|organisation_name|recommendations)/i);

  const assessment = await readFile(new URL(files.assessment[0], import.meta.url), "utf8");
  assert.doesNotMatch(assessment, /cybakong_public_assessment_attempt_questions/);
  const simulations = await readFile(new URL(files.simulations[0], import.meta.url), "utf8");
  assert.doesNotMatch(simulations, /simulation_answers|best_choice_index|choices/);
});
