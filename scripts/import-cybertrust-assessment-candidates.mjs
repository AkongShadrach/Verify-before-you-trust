#!/usr/bin/env node
/**
 * Controlled, idempotent import of Academy knowledge checks into the independent
 * CyberTrust assessment bank. Publication requires an explicit --publish flag.
 *
 * Dry run (default):
 *   node scripts/import-cybertrust-assessment-candidates.mjs
 * Execute:
 *   node scripts/import-cybertrust-assessment-candidates.mjs --execute
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const root = process.cwd();
const reportDir = path.join(root, "artifacts/academy-question-audit");
const inventoryPath = path.join(reportDir, "academy-question-inventory.json");
const manifestPath = path.join(reportDir, "academy-question-source-manifest.json");
const execute = process.argv.includes("--execute");
const publish = process.argv.includes("--publish");
if (publish && !execute) fail("--publish requires --execute.");
const fail = (message) => { console.error(message); process.exit(1); };

if (!fs.existsSync(inventoryPath) || !fs.existsSync(manifestPath)) {
  fail("Audit reports are missing. Run scripts/audit-academy-question-bank.mjs first.");
}
const inventory = JSON.parse(fs.readFileSync(inventoryPath, "utf8"));
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const questions = inventory.questions;
const sources = manifest.sourceManifest;
if (!Array.isArray(questions) || !Array.isArray(sources)) fail("Inventory or source manifest has an invalid shape.");

const sourceById = new Map(sources.map((row) => [row.sourceQuestionId, row]));
if (questions.length !== 960 || inventory.summary?.extractedQuestionCount !== 960) {
  fail(`Expected exactly 960 candidates; found ${questions.length}. Refusing import.`);
}
if (new Set(questions.map((q) => q.sourceQuestionId)).size !== questions.length) {
  fail("Duplicate source question IDs detected. Refusing import.");
}

const rows = questions.map((q, index) => {
  const source = sourceById.get(q.sourceQuestionId);
  if (!source || source.expectedLessonId !== q.sourceLessonId ||
      source.resolvedContentLessonId !== q.sourceLessonId ||
      source.sourceRegistryMembership !== true ||
      source.questionIdMatchesExpectedLesson !== true ||
      !/^[a-f0-9]{40}$/i.test(source.sourceBlobSha ?? "") ||
      typeof source.sourceFile !== "string" || !source.sourceFile.startsWith("lib/academy/")) {
    fail(`Provenance verification failed for ${q.sourceQuestionId}.`);
  }
  if (typeof q.prompt !== "string" || !q.prompt.trim() || typeof q.explanation !== "string" || !q.explanation.trim()) fail("Prompt/explanation validation failed for " + q.sourceQuestionId + ".");
  if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 8 || !Number.isInteger(q.correctOptionIndex) || q.correctOptionIndex < 0 || q.correctOptionIndex >= q.options.length || !q.options.every((v) => typeof v === "string" && v.trim())) fail("Option/answer validation failed for " + q.sourceQuestionId + ".");
  const normalizedOptions = q.options.map((value) => value.trim().toLocaleLowerCase());
  if (new Set(normalizedOptions).size !== normalizedOptions.length) fail("Duplicate answer options detected for " + q.sourceQuestionId + ".");
  const options = q.options.map((text, i) => ({ id: String.fromCharCode(65 + i), text }));
  return {
    source_question_id: q.sourceQuestionId,
    module_id: q.moduleId,
    module_number: q.moduleNumber,
    lesson_id: q.sourceLessonId,
    lesson_version: q.sourceLessonVersion,
    source_content_status: q.sourceLessonContentStatus,
    primary_domain: q.provisionalPrimaryDomain,
    domain_classification_status: q.domainClassificationStatus,
    prompt: q.prompt,
    options,
    correct_option_id: options[q.correctOptionIndex].id,
    explanation: q.explanation,
    structural_validation: q.structuralValidation,
    structural_issues: q.structuralIssues ?? [],
    editorial_review_status: publish ? "approved" : "pending",
    publication_status: publish ? "published" : "draft",
    source_file: source.sourceFile,
    source_blob_sha: source.sourceBlobSha,
    source_manifest_verified: true,
    active: publish,
    sort_order: index + 1,
  };
});

if (rows.some((row) => publish ? row.editorial_review_status !== "approved" || row.publication_status !== "published" || !row.active : row.editorial_review_status !== "pending" || row.publication_status !== "draft" || row.active)) fail("Import target-state validation failed.");
console.log(JSON.stringify({
  mode: execute ? (publish ? "EXECUTE_AND_PUBLISH" : "EXECUTE_DRAFTS") : "DRY_RUN",
  publicationRequested: publish,
  candidateCount: rows.length,
  uniqueSourceIds: new Set(rows.map((r) => r.source_question_id)).size,
  verifiedProvenanceCount: rows.filter((r) => r.source_manifest_verified).length,
  draftCount: rows.filter((r) => r.publication_status === "draft" && !r.active).length,
  publishedActiveCount: rows.filter((r) => r.publication_status === "published" && r.active).length,
  editorialStatus: publish ? "approved by explicit source-reuse decision" : "pending for every row",
  sourceFiles: new Set(rows.map((r) => r.source_file)).size,
  note: publish ? "Direct reuse of existing Academy knowledge checks; this is not an AI editorial review." : "No candidate is approved or published by this import.",
}, null, 2));

if (!execute) {
  console.log("Dry run only. Pass --execute to write drafts, or --execute --publish to make structurally valid source questions learner-available.");
  process.exit(0);
}
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) fail("SUPABASE_URL and SUPABASE_SECRET_KEY are required for execution.");
const client = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
const batchSize = 100;
let insertedOrExisting = 0;
for (let offset = 0; offset < rows.length; offset += batchSize) {
  const batch = rows.slice(offset, offset + batchSize);
  const { data, error } = await client.from("cybertrust_assessment_questions")
    .upsert(batch, { onConflict: "source_question_id", ignoreDuplicates: true })
    .select("source_question_id");
  if (error) fail(`Import failed at batch starting ${offset}: ${error.message}`);
  insertedOrExisting += data?.length ?? 0;
  console.log(`Processed batch ${Math.floor(offset / batchSize) + 1}/${Math.ceil(rows.length / batchSize)}`);
}
const { count, error: countError } = await client.from("cybertrust_assessment_questions")
  .select("question_id", { count: "exact", head: true });
if (countError) fail(`Import verification failed: ${countError.message}`);
console.log(JSON.stringify({ processedNewRows: insertedOrExisting, totalBankRows: count, importedCandidates: rows.length }, null, 2));
if (count !== rows.length) fail("Post-import count does not match the expected 960 candidates.");
