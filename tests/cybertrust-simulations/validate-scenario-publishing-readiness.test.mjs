import test from "node:test";
import assert from "node:assert/strict";
import { validateScenarioPublishingReadiness } from "../../lib/cybertrust-simulations/validate-scenario-publishing-readiness.mjs";

const input = () => ({
  scenario: {
    title: "Suspicious WhatsApp job offer",
    summary: "Verify a job offer before paying a fee.",
    scenario_brief: "A recruiter sends a message asking for an interview processing fee.",
    difficulty: "beginner",
    estimated_minutes: 8,
    learning_objectives: ["Verify the recruiter independently"],
  },
  category: { is_active: true },
  stages: [
    { id: "start", stage_type: "decision", is_entry: true, stage_key: "start", prompt: "What should you do?" },
    { id: "safe", stage_type: "outcome", is_entry: false, stage_key: "safe", prompt: "You verified the recruiter." },
    { id: "unsafe", stage_type: "outcome", is_entry: false, stage_key: "unsafe", prompt: "You paid without verification." },
  ],
  options: [
    { id: "one", stage_id: "start", next_stage_id: "safe", option_text: "Verify independently", feedback: "Good decision." },
    { id: "two", stage_id: "start", next_stage_id: "unsafe", option_text: "Pay immediately", feedback: "This exposes you to fraud." },
  ],
  evidencePrompts: [
    {
      prompt_title: "SIMULATED message",
      instructions: "Review this fictional message.",
      simulated_evidence: [{ label: "SIMULATED WhatsApp text", simulated: true, content: "Pay a fee now." }],
    },
  ],
});

test("marks complete scenario, graph and evidence content ready", () => {
  const result = validateScenarioPublishingReadiness(input());
  assert.equal(result.ready, true);
  assert.equal(result.summary.graphValid, true);
  assert.equal(result.summary.contentValid, true);
});

test("blocks inactive or missing categories", () => {
  const data = input();
  data.category.is_active = false;
  const result = validateScenarioPublishingReadiness(data);
  assert.equal(result.ready, false);
  assert.ok(result.issues.some(issue => issue.code === "CATEGORY_NOT_ACTIVE"));
});

test("aggregates graph and content errors in one result", () => {
  const data = input();
  data.options.pop();
  data.scenario.title = "";
  const result = validateScenarioPublishingReadiness(data);
  assert.equal(result.ready, false);
  assert.ok(result.issues.some(issue => issue.section === "graph"));
  assert.ok(result.issues.some(issue => issue.section === "content"));
});

test("blocks missing or unsafe evidence prompt content", () => {
  const data = input();
  data.evidencePrompts[0].simulated_evidence[0].simulated = false;
  data.evidencePrompts[0].instructions = "";
  const result = validateScenarioPublishingReadiness(data);
  assert.ok(result.issues.some(issue => issue.code === "EVIDENCE_PROMPT_INSTRUCTIONS_REQUIRED"));
  assert.ok(result.issues.some(issue => issue.code === "EVIDENCE_NOT_MARKED_SIMULATED"));
});

test("validates Academy links using the injected current-curriculum lookup", () => {
  const data = input();
  data.scenario.module_slug = "recognise-fake-opportunities";
  data.scenario.lesson_id = "CT-A05-M16-L02";
  const lookupAcademyLesson = () => ({
    module: { slug: "recognise-fake-opportunities" },
    lesson: { id: "CT-A05-M16-L02" },
    available: true,
  });
  assert.equal(validateScenarioPublishingReadiness(data, { lookupAcademyLesson }).ready, true);
});
