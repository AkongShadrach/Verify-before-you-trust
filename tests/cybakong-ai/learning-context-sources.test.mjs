import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const integration = await readFile(new URL("../../lib/cybakong-ai/learning-context-sources.ts", import.meta.url), "utf8");
const route = await readFile(new URL("../../app/api/cybakong/ai/coach/route.ts", import.meta.url), "utf8");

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

test("integration remains separate from the public Coach route", () => {
  assert.doesNotMatch(route, /createCybaKongLearningContextLoader|learning-context-sources/);
  assert.doesNotMatch(route, /loadCoachLearningContext/);
});
