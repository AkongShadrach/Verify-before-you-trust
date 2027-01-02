import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

function compileTypeScript(source) {
  return ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  }).outputText;
}

async function compiledDataUrl(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  return "data:text/javascript;base64," + Buffer.from(compileTypeScript(source)).toString("base64");
}

const extractionUrl = await compiledDataUrl("../../lib/cybakong-ai/claim-extraction.ts");
const comparisonUrl = await compiledDataUrl("../../lib/cybakong-ai/claim-comparison.ts");
const contextSource = await readFile(new URL("../../lib/cybakong-ai/claim-context.ts", import.meta.url), "utf8");
const contextModule = compileTypeScript(
  contextSource
    .replace('"./claim-extraction"', JSON.stringify(extractionUrl))
    .replace('"./claim-comparison"', JSON.stringify(comparisonUrl)),
);
const context = await import("data:text/javascript;base64," + Buffer.from(contextModule).toString("base64"));

test("returns a clarification prompt for differing explicit locations", () => {
  const result = context.assessExplicitClaimContext([
    "I currently live in Lagos.",
    "I am currently in Canada.",
  ]);
  assert.equal(result?.kind, "location");
  assert.match(result?.prompt ?? "", /clarify/i);
  assert.match(result?.summary ?? "", /not evidence of deception/i);
});

test("does not classify a clearly explained move as unexplained", () => {
  const result = context.assessExplicitClaimContext([
    "I currently live in Lagos.",
    "I moved to Canada last month.",
    "I am in Canada.",
  ]);
  assert.equal(result, null);
});

test("does not produce a prompt for consistent claims", () => {
  const result = context.assessExplicitClaimContext([
    "I work as a nurse.",
    "I am a nurse.",
  ]);
  assert.equal(result, null);
});

test("limits comparison to the latest eight learner messages", () => {
  const result = context.assessExplicitClaimContext([
    "I currently live in Lagos.",
    "irrelevant message one",
    "irrelevant message two",
    "irrelevant message three",
    "irrelevant message four",
    "irrelevant message five",
    "irrelevant message six",
    "I am currently in Canada.",
    "I live in Canada.",
  ]);
  assert.equal(result, null);
});

test("does not produce a clarification from third-party claims", () => {
  const result = context.assessExplicitClaimContext([
    "My brother lives in Lagos.",
    "My friend is in Canada.",
  ]);
  assert.equal(result, null);
});
