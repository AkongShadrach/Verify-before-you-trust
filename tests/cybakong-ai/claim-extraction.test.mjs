import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/claim-extraction.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const module = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("extracts explicit first-person location statements", () => {
  const claims = module.extractExplicitClaims([
    "I currently live in Lagos, Nigeria.",
    "I'm based in Abuja.",
    "I am in Canada.",
  ]);
  assert.deepEqual(claims.map((claim) => [claim.kind, claim.normalisedValue, claim.sourceMessageIndex]), [
    ["location", "lagos nigeria", 0],
    ["location", "abuja", 1],
    ["location", "canada", 2],
  ]);
});

test("extracts explicit first-person job-role statements", () => {
  const claims = module.extractExplicitClaims([
    "I work as a registered nurse.",
    "I am an electrical engineer.",
    "My role is security analyst.",
  ]);
  assert.deepEqual(claims.map((claim) => [claim.kind, claim.normalisedValue]), [
    ["job-role", "registered nurse"],
    ["job-role", "electrical engineer"],
    ["job-role", "security analyst"],
  ]);
});

test("does not mistake a third-party location for the learner's location", () => {
  assert.deepEqual(module.extractExplicitClaims([
    "My cousin lives in Canada.",
    "My friend is based in Lagos.",
    "They said they live in Abuja.",
  ]), []);
});

test("ignores negated and hypothetical claims", () => {
  assert.deepEqual(module.extractExplicitClaims([
    "I do not live in Canada.",
    "I am not in Lagos.",
    "If I lived in France, I would need a visa.",
    "Imagine I am based in Ghana.",
  ]), []);
});

test("ignores claims presented as quotations or attributed statements", () => {
  assert.deepEqual(module.extractExplicitClaims([
    '"I live in Canada," the profile says.',
    "The message says I am based in London.",
    "Someone said I work as a doctor.",
  ]), []);
});

test("keeps claim provenance tied to its original message index", () => {
  const claims = module.extractExplicitClaims([
    "Unrelated opening message.",
    "I work as a teacher.",
    "Another unrelated message.",
    "I currently live in Enugu.",
  ]);
  assert.deepEqual(claims.map((claim) => claim.sourceMessageIndex), [1, 3]);
  assert.ok(claims.every((claim) => claim.confidence === "high"));
});

test("does not infer a claim from ambiguous or non-first-person wording", () => {
  assert.deepEqual(module.extractExplicitClaims([
    "Working in Canada would be interesting.",
    "The person is a doctor.",
    "I might be in Abuja next month.",
    "My job could be a nurse.",
  ]), []);
});


test("stops a location claim before a following sentence", () => {
  const claims = module.extractExplicitClaims([
    "I currently live in Lagos, Nigeria. I work as a teacher.",
  ]);
  assert.equal(claims[0]?.normalisedValue, "lagos nigeria");
});

test("preserves punctuation inside a place name and supports hyphenated names", () => {
  const claims = module.extractExplicitClaims([
    "I'm based in St. John's.",
    "I currently live in Port-Harcourt.",
  ]);
  assert.deepEqual(claims.map((claim) => claim.normalisedValue), [
    "st john s",
    "port harcourt",
  ]);
});

test("extracts at most one location and one job-role claim per message", () => {
  const claims = module.extractExplicitClaims([
    "I live in Lagos and I work as a nurse, but my second role is teaching.",
  ]);
  assert.deepEqual(claims.map((claim) => claim.kind), ["location", "job-role"]);
});
