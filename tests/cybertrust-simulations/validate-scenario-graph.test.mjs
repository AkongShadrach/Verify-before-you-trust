import test from "node:test";
import assert from "node:assert/strict";
import { validateScenarioGraph } from "../../lib/cybertrust-simulations/validate-scenario-graph.mjs";

const validGraph = () => ({
  stages: [
    { id: "start", type: "decision", isEntry: true, stageKey: "start", prompt: "Choose an action" },
    { id: "safe", type: "outcome", stageKey: "safe", prompt: "Safe outcome" },
    { id: "unsafe", type: "outcome", stageKey: "unsafe", prompt: "Unsafe outcome" },
  ],
  options: [
    { id: "choose-safe", stageId: "start", nextStageId: "safe", text: "Verify first", feedback: "Good choice" },
    { id: "choose-unsafe", stageId: "start", nextStageId: "unsafe", text: "Share the code", feedback: "This is unsafe" },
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
      { id: "a", type: "decision", isEntry: true, stageKey: "start", prompt: "Choose an action" },
      { id: "b", type: "decision", stageKey: "continue", prompt: "Choose the next action" },
      { id: "c", type: "outcome", stageKey: "safe", prompt: "Safe outcome" },
      { id: "d", type: "outcome", stageKey: "alternate", prompt: "Alternative outcome" },
    ],
    options: [
      { id: "a-d", stageId: "a", nextStageId: "d", text: "Take the direct route", feedback: "This is the direct outcome." },
      { id: "a-b", stageId: "a", nextStageId: "b", text: "Investigate further", feedback: "Continue to the next decision." },
      { id: "b-c", stageId: "b", nextStageId: "c", text: "Choose the safe action", feedback: "This reaches a safe outcome." },
      { id: "b-d", stageId: "b", nextStageId: "d", text: "Choose the alternative", feedback: "This reaches another outcome." },
    ],
  };
  assert.equal(validateScenarioGraph(graph).valid, true);
  assert.ok(validateScenarioGraph(graph, { maxDecisionDepth: 1 }).issues.some(issue => issue.code === "MAX_DECISION_DEPTH_EXCEEDED"));
});

test("accepts rows using the actual draft database column names", () => {
  const graph = {
    stages: [
      { id: "s1", stage_type: "decision", is_entry: true, stage_key: "start", prompt: "Choose" },
      { id: "s2", stage_type: "outcome", is_entry: false, stage_key: "finish", prompt: "Finished" },
      { id: "s3", stage_type: "outcome", is_entry: false, stage_key: "other", prompt: "Other finish" },
    ],
    options: [
      { id: "o1", stage_id: "s1", next_stage_id: "s2", option_text: "Verify", feedback: "Correct" },
      { id: "o2", stage_id: "s1", next_stage_id: "s3", option_text: "Ignore", feedback: "Risky" },
    ],
  };
  assert.equal(validateScenarioGraph(graph).valid, true);
});

test("rejects duplicate option wording after trimming and case folding", () => {
  const graph = validGraph();
  graph.options[1].text = "  VERIFY FIRST ";
  assert.ok(validateScenarioGraph(graph).issues.some(issue => issue.code === "DUPLICATE_OPTION_TEXT"));
});

test("requires stage keys, prompts, option text and feedback", () => {
  const graph = validGraph();
  delete graph.stages[1].stageKey;
  graph.stages[2].prompt = " ";
  graph.options[0].feedback = "";
  const codes = validateScenarioGraph(graph).issues.map(issue => issue.code);
  assert.ok(codes.includes("MISSING_STAGE_KEY"));
  assert.ok(codes.includes("MISSING_STAGE_PROMPT"));
  assert.ok(codes.includes("MISSING_OPTION_FEEDBACK"));
});
