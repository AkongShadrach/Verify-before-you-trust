import test from "node:test";
import assert from "node:assert/strict";
import { validateScenarioContent } from "../../lib/cybertrust-simulations/validate-scenario-content.mjs";

const validScenario = () => ({
  title: "The suspicious WhatsApp job offer",
  summary: "Decide how to verify an unexpected recruitment message.",
  scenario_brief: "A message promises a job but asks for a processing fee before an interview.",
  difficulty: "beginner",
  estimated_minutes: 8,
  learning_objectives: ["Verify a recruiter independently", "Recognise pressure to pay a fee"],
  simulated_evidence: [
    { label: "SIMULATED WhatsApp message", simulated: true, content: "Pay a fee to secure your interview." },
  ],
});

test("accepts complete everyday scenario content without an Academy link", () => {
  assert.deepEqual(validateScenarioContent(validScenario()), { valid: true, issues: [] });
});

test("accepts database-shaped Academy links only when the lesson belongs to the module and is available", () => {
  const scenario = { ...validScenario(), module_slug: "recognise-fake-opportunities", lesson_id: "CT-A05-M16-L02" };
  const lookupAcademyLesson = () => ({
    module: { slug: "recognise-fake-opportunities" },
    lesson: { id: "CT-A05-M16-L02" },
    available: true,
  });
  assert.equal(validateScenarioContent(scenario, { lookupAcademyLesson }).valid, true);
});

test("rejects partial, unknown and unavailable Academy links", () => {
  const partial = { ...validScenario(), module_slug: "recognise-fake-opportunities" };
  assert.ok(validateScenarioContent(partial).issues.some(issue => issue.code === "ACADEMY_LINK_PAIR_REQUIRED"));
  const linked = { ...validScenario(), module_slug: "unknown", lesson_id: "CT-X-L01" };
  assert.ok(validateScenarioContent(linked, { lookupAcademyLesson: () => null }).issues.some(issue => issue.code === "ACADEMY_LESSON_NOT_FOUND"));
  assert.ok(validateScenarioContent(linked, { lookupAcademyLesson: () => ({ module: { slug: "unknown" }, lesson: { id: "CT-X-L01" }, available: false }) }).issues.some(issue => issue.code === "ACADEMY_LESSON_NOT_AVAILABLE"));
});

test("rejects missing objectives, invalid difficulty and invalid duration", () => {
  const scenario = { ...validScenario(), learning_objectives: [], difficulty: "expert", estimated_minutes: 0 };
  const codes = validateScenarioContent(scenario).issues.map(issue => issue.code);
  assert.ok(codes.includes("OBJECTIVES_REQUIRED"));
  assert.ok(codes.includes("INVALID_DIFFICULTY"));
  assert.ok(codes.includes("INVALID_ESTIMATED_MINUTES"));
});

test("requires simulated evidence to be explicitly marked and blocks executable downloads", () => {
  const scenario = { ...validScenario(), simulated_evidence: [{ label: "App", simulated: false, filename: "update.apk" }] };
  const codes = validateScenarioContent(scenario).issues.map(issue => issue.code);
  assert.ok(codes.includes("EVIDENCE_NOT_MARKED_SIMULATED"));
  assert.ok(codes.includes("EXECUTABLE_EVIDENCE_BLOCKED"));
});

test("blocks real destinations in evidence while allowing reserved example domains", () => {
  const scenario = { ...validScenario(), simulated_evidence: [{ label: "SIMULATED link", simulated: true, url: "https://example.com/verify" }] };
  assert.equal(validateScenarioContent(scenario).valid, true);
  scenario.simulated_evidence[0].url = "https://bank-login.example";
  assert.ok(validateScenarioContent(scenario).issues.some(issue => issue.code === "UNSAFE_EVIDENCE_URL"));
});

test("rejects oversized fields and malformed evidence", () => {
  const scenario = { ...validScenario(), title: "x".repeat(121), simulated_evidence: "not-an-array" };
  const codes = validateScenarioContent(scenario).issues.map(issue => issue.code);
  assert.ok(codes.includes("TITLE_TOO_LONG"));
  assert.ok(codes.includes("EVIDENCE_NOT_ARRAY"));
});
