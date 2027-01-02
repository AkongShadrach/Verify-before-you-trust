import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

async function loadTypeScript(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(compiled).toString("base64"));
}

const extraction = await loadTypeScript("../../lib/cybakong-ai/claim-extraction.ts");
const comparison = await loadTypeScript("../../lib/cybakong-ai/claim-comparison.ts");

test("reports insufficient evidence when fewer than two claims exist", () => {
  const claims = extraction.extractExplicitClaims(["I currently live in Lagos."]);
  const result = comparison.compareExplicitClaims(claims);
  assert.equal(result.find((item) => item.kind === "location")?.status, "insufficient-evidence");
});

test("recognises repeated matching claims as consistent", () => {
  const claims = extraction.extractExplicitClaims([
    "I currently live in Lagos.",
    "I am in Lagos.",
  ]);
  const result = comparison.compareExplicitClaims(claims);
  assert.equal(result.find((item) => item.kind === "location")?.status, "consistent");
  assert.equal(result.find((item) => item.kind === "location")?.needsClarification, false);
});

test("flags differing explicit locations for clarification, not a fraud verdict", () => {
  const messages = ["I currently live in Lagos.", "I am currently in Canada."];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  const location = result.find((item) => item.kind === "location");
  assert.equal(location?.status, "unexplained-difference");
  assert.equal(location?.needsClarification, true);
  assert.match(location?.explanation ?? "", /not evidence of deception/i);
});

test("treats an explicitly explained move as a possible change", () => {
  const messages = [
    "I currently live in Lagos.",
    "I moved to Canada last month.",
    "I am in Canada.",
  ];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  assert.equal(result.find((item) => item.kind === "location")?.status, "possible-change");
});

test("compares job roles separately from locations", () => {
  const messages = [
    "I work as a nurse.",
    "I am an electrical engineer.",
  ];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  assert.equal(result.find((item) => item.kind === "job-role")?.status, "unexplained-difference");
  assert.equal(result.find((item) => item.kind === "location")?.status, "insufficient-evidence");
});

test("recognises an explained job change without raising clarification", () => {
  const messages = [
    "I work as a nurse.",
    "I changed jobs and started working as an electrical engineer.",
    "I am an electrical engineer.",
  ];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  const role = result.find((item) => item.kind === "job-role");
  assert.equal(role?.status, "possible-change");
  assert.equal(role?.needsClarification, false);
});

test("does not infer a change merely because a later claim says currently", () => {
  const messages = ["I currently live in Lagos.", "I am currently in Canada."];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  assert.equal(result.find((item) => item.kind === "location")?.status, "unexplained-difference");
});


test("does not accept an unrelated move as an explanation", () => {
  const messages = [
    "I currently live in Lagos.",
    "My cousin moved to Canada last month.",
    "I am currently in Canada.",
  ];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  assert.equal(result.find((item) => item.kind === "location")?.status, "unexplained-difference");
});

test("does not accept a hypothetical or negated move as an explanation", () => {
  for (const explanation of [
    "If I moved to Canada, I would need a visa.",
    "I did not move to Canada.",
    "I never moved to Canada.",
  ]) {
    const messages = [
      "I currently live in Lagos.",
      explanation,
      "I am currently in Canada.",
    ];
    const claims = extraction.extractExplicitClaims(messages);
    const result = comparison.compareExplicitClaims(claims, messages);
    assert.equal(result.find((item) => item.kind === "location")?.status, "unexplained-difference", explanation);
  }
});

test("does not accept a move to a different destination as an explanation", () => {
  const messages = [
    "I currently live in Lagos.",
    "I moved to Ghana last month.",
    "I am currently in Canada.",
  ];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  assert.equal(result.find((item) => item.kind === "location")?.status, "unexplained-difference");
});

test("does not use a move mentioned after the later claim as an explanation", () => {
  const messages = [
    "I currently live in Lagos.",
    "I am currently in Canada.",
    "I moved to Canada last month.",
  ];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  assert.equal(result.find((item) => item.kind === "location")?.status, "unexplained-difference");
});

test("does not accept a negated new role as an explanation", () => {
  const messages = [
    "I work as a nurse.",
    "I changed jobs, but I did not become an electrical engineer.",
    "I am an electrical engineer.",
  ];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  assert.equal(result.find((item) => item.kind === "job-role")?.status, "unexplained-difference");
});

test("does not accept a third-party job change as an explanation", () => {
  const messages = [
    "I work as a nurse.",
    "My brother changed jobs and became an engineer.",
    "I am an electrical engineer.",
  ];
  const claims = extraction.extractExplicitClaims(messages);
  const result = comparison.compareExplicitClaims(claims, messages);
  assert.equal(result.find((item) => item.kind === "job-role")?.status, "unexplained-difference");
});
