import test from "node:test";
import assert from "node:assert/strict";
import { validateScenarioGraph } from "../../lib/cybertrust-simulations/validate-scenario-graph.mjs";

const validGraph = () => ({
  stages: [
    { id: "start", type: "decision", isEntry: true },
    { id: "safe", type: "outcome" },
    { id: "unsafe", type: "outcome" },
  ],
  options: [
    { id: "choose-safe", stageId: "start", nextStageId: "safe" },
    { id: "choose-unsafe", stageId: "start", nextStageId: "unsafe" },
  ],
});

test("accepts a complete decision graph whose branches end in outcomes", () => {
  assert.deepEqual(validateScenarioGraph(validGraph()), { valid: true, issues: [] });
});

test("requires exactly one entry stage", () => {
  const graph = validGraph();
  graph.stages[0].isEntry = false;
  assert.ok(validateScenarioGraph(graph).issues.some(issue => issue.code === "ENTRY_STAGE_COUNT"));
});

test("requires at least two options for each decision", () => {
  const graph = validGraph();
  graph.options.pop();
  assert.ok(validateScenarioGraph(graph).issues.some(issue => issue.code === "INSUFFICIENT_DECISION_OPTIONS"));
});

test("rejects unsupported stage types", () => {
  const graph = validGraph();
  graph.stages[0].type = "reflection";
  assert.ok(validateScenarioGraph(graph).issues.some(issue => issue.code === "UNSUPPORTED_STAGE_TYPE"));
});

test("rejects missing or cross-graph destinations", () => {
  const graph = validGraph();
  graph.options[0].nextStageId = "not-in-this-scenario";
  const codes = validateScenarioGraph(graph).issues.map(issue => issue.code);
  assert.ok(codes.includes("UNKNOWN_NEXT_STAGE"));
});

test("rejects outcome stages with outgoing options", () => {
  const graph = validGraph();
  graph.options.push({ id: "outcome-exit", stageId: "safe", nextStageId: "unsafe" });
  assert.ok(validateScenarioGraph(graph).issues.some(issue => issue.code === "OUTCOME_HAS_OPTIONS"));
});

test("rejects cycles", () => {
  const graph = {
    stages: [
      { id: "start", type: "decision", isEntry: true },
      { id: "loop", type: "decision" },
      { id: "done", type: "outcome" },
    ],
    options: [
      { id: "to-loop", stageId: "start", nextStageId: "loop" },
      { id: "to-done", stageId: "start", nextStageId: "done" },
      { id: "back", stageId: "loop", nextStageId: "start" },
      { id: "finish", stageId: "loop", nextStageId: "done" },
    ],
  };
  assert.ok(validateScenarioGraph(graph).issues.some(issue => issue.code === "CYCLE_DETECTED"));
});

test("rejects unreachable stages", () => {
  const graph = validGraph();
  graph.stages.push({ id: "orphan", type: "outcome" });
  assert.ok(validateScenarioGraph(graph).issues.some(issue => issue.code === "UNREACHABLE_STAGE"));
});

test("enforces a decision-depth limit only when explicitly configured", () => {
  const graph = {
    stages: [
      { id: "a", type: "decision", isEntry: true },
      { id: "b", type: "decision" },
      { id: "c", type: "outcome" },
      { id: "d", type: "outcome" },
    ],
    options: [
      { id: "a-b", stageId: "a", nextStageId: "b" },
      { id: "a-d", stageId: "a", nextStageId: "d" },
      { id: "b-c", stageId: "b", nextStageId: "c" },
      { id: "b-d", stageId: "b", nextStageId: "d" },
    ],
  };
  assert.equal(validateScenarioGraph(graph).valid, true);
  assert.ok(validateScenarioGraph(graph, { maxDecisionDepth: 1 }).issues.some(issue => issue.code === "MAX_DECISION_DEPTH_EXCEEDED"));
});
