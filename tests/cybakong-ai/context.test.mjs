import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../lib/cybakong-ai/context.ts", import.meta.url), "utf8");
const offlineSource = await readFile(new URL("../../lib/cybakong-ai/offline-coach.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const contextModule = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);

test("retrieval always includes independent-verification guidance and matches relevant threat knowledge", () => {
  const result = contextModule.retrieveCoachKnowledge({
    capability: "threat",
    message: "Someone sent me a website link and asked me to log in",
  });
  assert.equal(result.version, "curated-v2");
  assert.ok(result.entries.some((entry) => entry.id === "shared-independent-verification"));
  assert.ok(result.entries.some((entry) => entry.id === "threat-link-safety"));
});

test("retrieval scopes specialist knowledge to the selected capability", () => {
  const result = contextModule.retrieveCoachKnowledge({
    capability: "personal",
    message: "How do I protect my password and account?",
  });
  assert.ok(result.entries.some((entry) => entry.id === "personal-account-protection"));
  assert.ok(result.entries.every((entry) => entry.id !== "threat-link-safety"));
});

test("retrieval is bounded and returns no more than three curated entries", () => {
  const result = contextModule.retrieveCoachKnowledge({
    capability: "threat",
    message: "payment fee prize grant investment transfer link website login",
  });
  assert.ok(result.entries.length <= 3);
  assert.ok(JSON.stringify(result).length <= 2600);
});

test("retrieved context contains only curated reference fields, not user identity or raw message", () => {
  const message = "My email is private@example.com and my OTP is 123456. Is this a scam?";
  const result = contextModule.retrieveCoachKnowledge({ capability: "threat", message });
  assert.deepEqual(Object.keys(result), ["version", "entries"]);
  for (const entry of result.entries) {
    assert.deepEqual(Object.keys(entry).sort(), ["content", "governance", "id", "title"]);
  }
  assert.doesNotMatch(JSON.stringify(result), /private@example\.com|123456/);
});

test("retrieval uses a version-controlled catalogue and never queries user data", () => {
  assert.match(source, /const KNOWLEDGE: CoachKnowledgeEntry\[\] = \[/);
  assert.doesNotMatch(source, /supabase|fetch\(|userId|email:/i);
});

test("offline Coach consumes curated knowledge only as a fallback for ask and threat", () => {
  assert.match(offlineSource, /import \{ retrieveCoachKnowledge \} from "\.\/context"/);
  assert.match(offlineSource, /input\.capability === "ask" \|\| input\.capability === "threat"/);
  assert.match(offlineSource, /knowledge\.content/);
  assert.match(offlineSource, /does not prove that a specific person, message or website is fraudulent/);
});


test("knowledge records honest provenance and remains preview-only until production approval", () => {
  const preview = contextModule.retrieveCoachKnowledge({ capability: "ask", message: "Is this genuine?", releaseTarget: "preview" });
  assert.ok(preview.entries.length > 0);
  for (const entry of preview.entries) {
    assert.equal(entry.governance.sourceKind, "internal-authored");
    assert.equal(entry.governance.sourceReference, "CybaKong internal curated guidance catalogue");
    assert.equal(entry.governance.reviewStatus, "preview-only");
    assert.equal(entry.governance.reviewedAt, null);
    assert.equal(entry.governance.reviewedBy, null);
  }
  const production = contextModule.retrieveCoachKnowledge({ capability: "ask", message: "Is this genuine?", releaseTarget: "production" });
  assert.deepEqual(production.entries, []);
});

test("production runtime automatically selects the production knowledge gate", () => {
  const previousVercel = process.env.VERCEL_ENV;
  const previousNode = process.env.NODE_ENV;
  process.env.VERCEL_ENV = "production";
  try {
    assert.equal(contextModule.getCoachKnowledgeReleaseTarget(), "production");
    const result = contextModule.retrieveCoachKnowledge({ capability: "ask", message: "How do I verify this?" });
    assert.deepEqual(result.entries, []);
  } finally {
    if (previousVercel === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previousVercel;
    if (previousNode === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previousNode;
  }
});

test("Vercel Preview remains a preview even when NODE_ENV is production", () => {
  const previousVercel = process.env.VERCEL_ENV;
  const previousNode = process.env.NODE_ENV;
  process.env.VERCEL_ENV = "preview";
  process.env.NODE_ENV = "production";
  try {
    assert.equal(contextModule.getCoachKnowledgeReleaseTarget(), "preview");
    const result = contextModule.retrieveCoachKnowledge({ capability: "ask", message: "How do I verify this?" });
    assert.ok(result.entries.length > 0);
  } finally {
    if (previousVercel === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previousVercel;
    if (previousNode === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previousNode;
  }
});

test("production approval requires a valid review date, reviewer, and source reference", () => {
  const sourceText = source;
  assert.match(sourceText, /Number\.isFinite\(Date\.parse\(entry\.governance\.reviewedAt\)\)/);
  assert.match(sourceText, /entry\.governance\.reviewedBy\.trim\(\)\.length > 0/);
  assert.match(sourceText, /entry\.governance\.sourceReference\.trim\(\)\.length > 0/);
});
