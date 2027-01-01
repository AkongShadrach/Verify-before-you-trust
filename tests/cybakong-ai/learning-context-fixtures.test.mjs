import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const root = "../../lib/cybakong-ai/";
const academyMock = 'export const ACADEMY_MODULES = [{ slug: "module-one", legacySlugs: [], lessons: ["l1","l2","l3","l4","l5","l6"].map(id => ({ id })) }];';

async function moduleUrl(path, replacements = {}) {
  let source = await readFile(new URL(path, import.meta.url), "utf8");
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  }).outputText;
  for (const [specifier, url] of Object.entries(replacements)) {
    source = source.replaceAll('from "' + specifier + '"', 'from "' + url + '"');
    source = source.replaceAll("from '" + specifier + "'", 'from "' + url + '"');
  }
  return 'data:text/javascript;base64,' + Buffer.from(source).toString("base64");
}

function fakeClient(tableRows, errors = {}) {
  const calls = [];
  return {
    calls,
    from(table) {
      calls.push({ table });
      const query = {
        select(columns) { calls.at(-1).columns = columns; return query; },
        eq(column, value) { (calls.at(-1).filters ??= []).push([column, value]); return query; },
        order(column, options) { calls.at(-1).order = [column, options]; return query; },
        limit(value) { calls.at(-1).limit = value; return query; },
        then(resolve, reject) { return Promise.resolve({ data: tableRows[table] ?? [], error: errors[table] ?? null }).then(resolve, reject); },
      };
      return query;
    },
  };
}

test("synthetic learner fixtures traverse all four scoped sources into a safe learning journey", async () => {
  const academyUrl = 'data:text/javascript;base64,' + Buffer.from(academyMock).toString("base64");
  const assessmentUrl = await moduleUrl(root + "assessment-learning-source.ts");
  const simulationUrl = await moduleUrl(root + "simulation-learning-source.ts");
  const clinicUrl = await moduleUrl(root + "personal-clinic-learning-source.ts");
  const providerUrl = await moduleUrl(root + "learning-context-provider.ts", {
    "./user-context": await moduleUrl(root + "user-context.ts"),
  });
  const academySourceUrl = await moduleUrl(root + "academy-learning-source.ts", {
    "@/lib/academy": academyUrl,
  });
  const loaderUrl = await moduleUrl(root + "learning-context-sources.ts", {
    "./academy-learning-source": academySourceUrl,
    "./assessment-learning-source": assessmentUrl,
    "./simulation-learning-source": simulationUrl,
    "./personal-clinic-learning-source": clinicUrl,
    "./learning-context-provider": providerUrl,
  });
  const recommendationsUrl = await moduleUrl(root + "learning-recommendations.ts");
  const pathUrl = await moduleUrl(root + "learning-path.ts");
  const journeyUrl = await moduleUrl(root + "learning-journey.ts", {
    "./learning-recommendations": recommendationsUrl,
    "./learning-path": pathUrl,
  });

  const userId = "verified-public-user-123";
  const academy = fakeClient({
    cybakong_public_lesson_progress: ["l1","l2","l3","l4","l5","l6"].map(lesson_id => ({
      lesson_id, module_slug: "module-one", status: "completed",
    })),
  });
  const assessment = fakeClient({
    cybakong_public_assessment_attempts: [{ status: "submitted", score_percent: 42, submitted_at: "2026-12-30T10:00:00Z" }],
  });
  const simulation = fakeClient({
    cybakong_public_simulation_attempts: [
      { id: "sim-1", status: "completed", completed_at: "2026-12-29T10:00:00Z" },
      { id: "sim-2", status: "completed", completed_at: "2026-12-30T10:00:00Z" },
    ],
  });
  const clinic = fakeClient({
    cybakong_public_clinic_assessments: [{ assessment_type: "personal", risk_level: "high", completed_at: "2026-12-31T10:00:00Z" }],
  });

  const { createCybaKongLearningContextLoader } = await import(loaderUrl);
  const loadContext = createCybaKongLearningContextLoader({
    academy, assessment, simulation, personalClinic: clinic,
  });
  const loaded = await loadContext(userId);
  assert.equal(loaded.status, "available");
  assert.deepEqual(loaded.context.signals, {
    source: "server-owned-summary",
    learningCompletedCount: 1,
    assessmentScoreBand: "developing",
    simulationCompletedCount: 2,
    personalClinicRiskBand: "high",
  });

  for (const client of [academy, assessment, simulation, clinic]) {
    assert.ok(client.calls.length === 1);
    assert.ok(client.calls[0].filters.some(([column, value]) => column === "user_id" && value === userId));
  }
  assert.equal(clinic.calls[0].filters.find(([column]) => column === "assessment_type")[1], "personal");
  assert.equal(assessment.calls[0].limit, 1);
  assert.equal(clinic.calls[0].limit, 1);

  const { buildCoachLearningJourney } = await import(journeyUrl);
  const journey = buildCoachLearningJourney("personal", loaded.context);
  assert.equal(journey.status, "available");
  assert.ok(journey.stages.length > 0 && journey.stages.length <= 3);
  assert.ok(journey.stages.every(stage => [
    "/cybakong/security-clinic/personal",
    "/cybakong/academy",
    "/cybakong/assessment",
    "/cybakong/simulations",
  ].includes(stage.destination)));
});

test("synthetic fixtures fail closed when one source returns an error", async () => {
  const providerUrl = await moduleUrl(root + "learning-context-provider.ts", {
    "./user-context": await moduleUrl(root + "user-context.ts"),
  });
  const { loadCoachLearningContext } = await import(providerUrl);
  const result = await loadCoachLearningContext("verified-public-user-123", [
    { async getOwnedSummary() { return { learningCompletedCount: 3 }; } },
    { async getOwnedSummary() { throw new Error("synthetic source failure"); } },
  ]);
  assert.equal(result.status, "unavailable");
  assert.equal(result.context.signals, null);
});


test("four-source loader fails closed when any concrete source query fails", async () => {
  const academyUrl = 'data:text/javascript;base64,' + Buffer.from(academyMock).toString("base64");
  const assessmentUrl = await moduleUrl(root + "assessment-learning-source.ts");
  const simulationUrl = await moduleUrl(root + "simulation-learning-source.ts");
  const clinicUrl = await moduleUrl(root + "personal-clinic-learning-source.ts");
  const providerUrl = await moduleUrl(root + "learning-context-provider.ts", {
    "./user-context": await moduleUrl(root + "user-context.ts"),
  });
  const academySourceUrl = await moduleUrl(root + "academy-learning-source.ts", {
    "@/lib/academy": academyUrl,
  });
  const loaderUrl = await moduleUrl(root + "learning-context-sources.ts", {
    "./academy-learning-source": academySourceUrl,
    "./assessment-learning-source": assessmentUrl,
    "./simulation-learning-source": simulationUrl,
    "./personal-clinic-learning-source": clinicUrl,
    "./learning-context-provider": providerUrl,
  });
  const clients = {
    academy: fakeClient({}),
    assessment: fakeClient({}, { cybakong_public_assessment_attempts: { message: "synthetic failure" } }),
    simulation: fakeClient({}),
    personalClinic: fakeClient({}),
  };
  const { createCybaKongLearningContextLoader } = await import(loaderUrl);
  const result = await createCybaKongLearningContextLoader(clients)("verified-public-user-123");
  assert.equal(result.status, "unavailable");
  assert.equal(result.context.signals, null);
  assert.ok(Object.values(clients).every(client => client.calls.length === 1));
});
