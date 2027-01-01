import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const root = "../../lib/cybakong-ai/";
const academyMock = 'export const ACADEMY_MODULES = [{ slug: "module-one", legacySlugs: [], lessons: ["l1","l2","l3","l4","l5","l6"].map(id => ({ id })) }];';

async function loadModule(file, replacements = {}) {
  let source = await readFile(new URL(root + file, import.meta.url), "utf8");
  source = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  }).outputText;
  for (const [specifier, url] of Object.entries(replacements)) {
    source = source.replaceAll('from "' + specifier + '"', 'from "' + url + '"');
    source = source.replaceAll("from '" + specifier + "'", 'from "' + url + '"');
  }
  return import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
}

function fakeClient(table, data, error = null) {
  const calls = [];
  return {
    calls,
    from(name) {
      const call = { table: name, filters: [] };
      calls.push(call);
      const query = {
        select(columns) { call.columns = columns; return query; },
        eq(column, value) { call.filters.push([column, value]); return query; },
        limit(value) { call.limit = value; return query; },
        then(resolve, reject) { return Promise.resolve({ data, error }).then(resolve, reject); },
      };
      return query;
    },
  };
}

test("Academy runtime adapter aggregates complete modules and bounds its owned query", async () => {
  const academyUrl = "data:text/javascript;base64," + Buffer.from(academyMock).toString("base64");
  const { createAcademyLearningSource } = await loadModule("academy-learning-source.ts", { "@/lib/academy": academyUrl });
  const userId = "verified-public-user-123";
  const rows = ["l1","l2","l3","l4","l5","l6"].map(lesson_id => ({
    lesson_id, module_slug: "module-one", status: "completed",
  }));
  const client = fakeClient("cybakong_public_lesson_progress", rows);
  const summary = await createAcademyLearningSource(client).getOwnedSummary(userId);
  assert.deepEqual(summary, { learningCompletedCount: 1 });
  assert.equal(client.calls[0].limit, 1001);
  assert.deepEqual(client.calls[0].filters, [["user_id", userId], ["status", "completed"]]);
});

test("Academy runtime adapter fails closed on query errors and over-limit histories", async () => {
  const academyUrl = "data:text/javascript;base64," + Buffer.from(academyMock).toString("base64");
  const { createAcademyLearningSource } = await loadModule("academy-learning-source.ts", { "@/lib/academy": academyUrl });
  await assert.rejects(
    createAcademyLearningSource(fakeClient("", [], { message: "db unavailable" })).getOwnedSummary("verified-public-user-123"),
    /Academy progress is unavailable/,
  );
  await assert.rejects(
    createAcademyLearningSource(fakeClient("", Array.from({ length: 1001 }, (_, i) => ({
      lesson_id: "l" + i, module_slug: "module-one", status: "completed",
    })))).getOwnedSummary("verified-public-user-123"),
    /supported summary limit/,
  );
});

test("Simulation runtime adapter returns an empty aggregate and scopes the bounded query", async () => {
  const { createSimulationLearningSource } = await loadModule("simulation-learning-source.ts");
  const userId = "verified-public-user-123";
  const client = fakeClient("cybakong_public_simulation_attempts", []);
  const summary = await createSimulationLearningSource(client).getOwnedSummary(userId);
  assert.deepEqual(summary, { simulationCompletedCount: 0 });
  assert.equal(client.calls[0].limit, 1001);
  assert.deepEqual(client.calls[0].filters, [["user_id", userId], ["status", "completed"]]);
});

test("Simulation runtime adapter rejects query errors, malformed rows and over-limit histories", async () => {
  const { createSimulationLearningSource } = await loadModule("simulation-learning-source.ts");
  await assert.rejects(
    createSimulationLearningSource(fakeClient("", [], { message: "db unavailable" })).getOwnedSummary("verified-public-user-123"),
    /Simulation progress is unavailable/,
  );
  await assert.rejects(
    createSimulationLearningSource(fakeClient("", [{ id: "sim-1", status: "completed", completed_at: "not-a-date" }])).getOwnedSummary("verified-public-user-123"),
    /Invalid completed simulation record/,
  );
  await assert.rejects(
    createSimulationLearningSource(fakeClient("", Array.from({ length: 1001 }, (_, i) => ({
      id: "sim-" + i, status: "completed", completed_at: "2026-12-30T10:00:00Z",
    })))).getOwnedSummary("verified-public-user-123"),
    /supported summary limit/,
  );
});

test("both runtime adapters reject an invalid authenticated UID before querying", async () => {
  const academyUrl = "data:text/javascript;base64," + Buffer.from(academyMock).toString("base64");
  const { createAcademyLearningSource } = await loadModule("academy-learning-source.ts", { "@/lib/academy": academyUrl });
  const { createSimulationLearningSource } = await loadModule("simulation-learning-source.ts");
  for (const source of [
    createAcademyLearningSource(fakeClient("", [])),
    createSimulationLearningSource(fakeClient("", [])),
  ]) {
    await assert.rejects(source.getOwnedSummary("bad"), /Invalid authenticated CybaKong user/);
  }
});
