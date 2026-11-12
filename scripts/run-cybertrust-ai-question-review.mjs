#!/usr/bin/env node
/**
 * AI-led editorial review of independent CyberTrust assessment candidates.
 *
 * Safe by default: prepares review packets only.
 * Execute AI review with:
 *   CYBERTRUST_AI_API_KEY=... CYBERTRUST_AI_MODEL=... node scripts/run-cybertrust-ai-question-review.mjs --review
 *
 * Optional:
 *   CYBERTRUST_AI_BASE_URL=https://api.openai.com/v1
 *   CYBERTRUST_AI_BATCH_SIZE=20
 *
 * This script never writes to Supabase, never changes Academy source, and
 * never approves or publishes assessment items.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const inputPath = path.join(root, "artifacts/academy-question-audit/academy-question-inventory.json");
const outputDir = path.join(root, "artifacts/cybertrust-ai-question-review");
const reviewDocsDir = path.join(root, "docs/assessment-question-reviews");
const crosswalkPath = path.join(reviewDocsDir, "GLOBAL-CANONICAL-PROVENANCE-CROSSWALK.md");
const reviewIndexPath = path.join(reviewDocsDir, "CONSOLIDATED-ASSESSMENT-REVIEW-INVENTORY.md");
const prepareOnly = !process.argv.includes("--review");
const batchSize = Number(process.env.CYBERTRUST_AI_BATCH_SIZE ?? 20);
const apiKey = process.env.CYBERTRUST_AI_API_KEY;
const model = process.env.CYBERTRUST_AI_MODEL;
const baseUrl = (process.env.CYBERTRUST_AI_BASE_URL ?? "https://api.openai.com/v1").replace(/\/$/, "");

const DOMAINS = [
  "account-security",
  "device-mobile-security",
  "scam-phishing-social-engineering",
  "financial-payment-security",
  "identity-protection",
  "privacy-personal-data",
  "network-internet-security",
  "crypto-digital-asset-security",
  "incident-response-recovery",
  "business-organization-security",
  "cross-cutting-verification-review"
];
const OUTCOMES = ["keep", "revise", "merge", "exclude", "specialist_review"];
const DIFFICULTIES = ["foundational", "intermediate", "advanced"];
const ITEM_TYPES = ["knowledge", "scenario_judgement"];
const RUBRIC_KEYS = [
  "technical_accuracy",
  "answer_key_correctness",
  "prompt_clarity",
  "distractor_quality",
  "practical_relevance",
  "assessment_suitability",
  "explanation_quality",
  "duplication_and_coverage",
  "fairness_and_accessibility"
];
const SYSTEM_PROMPT = `You are the independent editorial quality-control reviewer for the CyberTrust cybersecurity assessment bank.
You are reviewing candidate copies derived from Academy lesson knowledge checks. The source lesson is not automatically authoritative: independently test the security reasoning and answer key. Do not invent facts, standards, laws, product behaviour or current vendor instructions.

Return exactly one JSON object with this shape:
{
  "batch_id": "string supplied by caller",
  "reviews": [{
    "source_question_id": "exact supplied ID",
    "editorial_outcome": "keep|revise|merge|exclude|specialist_review",
    "confidence": 0.0,
    "primary_domain": "one allowed domain",
    "difficulty": "foundational|intermediate|advanced",
    "competency": "short observable competency",
    "item_type": "knowledge|scenario_judgement",
    "rubric": {
      "technical_accuracy": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."},
      "answer_key_correctness": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."},
      "prompt_clarity": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."},
      "distractor_quality": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."},
      "practical_relevance": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."},
      "assessment_suitability": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."},
      "explanation_quality": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."},
      "duplication_and_coverage": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."},
      "fairness_and_accessibility": {"status":"pass|minor_issue|major_issue|uncertain","note":"..."}
    },
    "answer_key_assessment": {"supplied_correct_option_id":"A","recommended_correct_option_id":"A","note":"..."},
    "revision": {
      "prompt": "complete recommended prompt, or null if unchanged",
      "options": [{"id":"A","text":"..."},{"id":"B","text":"..."}],
      "correct_option_id": "A",
      "explanation": "complete recommended explanation, or null if unchanged",
      "change_summary": "..."
    },
    "duplicate_signal": {"possible":false,"related_source_question_ids":[],"reason":"..."},
    "uncertainty_flags": [],
    "review_notes": "concise editorial reasoning"
  }]
}

Rules:
- Review every supplied candidate exactly once; preserve its exact source_question_id.
- Candidate option IDs are stable. Never reorder or rename IDs. If revising options, preserve existing IDs and use the same correct_option_id field.
- Independently verify the keyed answer. If the answer key appears wrong or multiple answers are defensible, use major_issue/uncertain and recommend specialist_review when you cannot resolve it safely.
- Use exactly one primary domain from the allowed list. Module 01 is cross-cutting only when the item truly tests general verification reasoning; otherwise classify by competency.
- Difficulty must reflect reasoning required, not length or technical vocabulary.
- A scenario/judgement item requires the learner to apply a principle to a decision or context; otherwise use knowledge.
- Existing editorial review decisions and canonical mappings are prior human-authored recommendations, not unquestionable truth. Compare your independent analysis with them explicitly.
- Context handling is mandatory: when module_review_context.context_type is module_document_only, there is no exact source-ID excerpt and no explicit human decision for that candidate. Do not imply that the prior review assessed that exact question, do not infer a Keep/Revise/Merge decision from general module prose, and state that the candidate has limited prior-review context in uncertainty_flags/review_notes. Assess the question independently from its own wording, options and lesson content. Use specialist_review only when a genuine technical or policy uncertainty requires a human specialist; lack of an exact excerpt alone is not an automatic specialist referral.
- If your recommendation disagrees with an existing Keep/Revise/Merge/Exclude/Specialist recommendation, add a clear uncertainty flag such as "disagrees_with_existing_editorial_review" and explain the disagreement.
- If an existing canonical mapping points this source to another item, evaluate whether the mapped item genuinely tests the same competency. Do not treat a mapping as proof of duplication; flag disagreement rather than silently overwriting it.
- A duplicate signal is only a lead for comparison, never proof.
- Improvement-first: rewrite a weak or overlapping item to test a distinct useful competency where defensible; recommend merge only when a distinct item cannot be justified. Never invent unsupported facts to differentiate items.
- Nigerian/African context is welcome when natural (e.g. bank transfers, POS, mobile money, supplier changes), but do not force localisation or invent institution-specific procedures.
- For crypto, wallet, incident response, legal/regulatory or fast-changing technical claims, be conservative. Flag specialist review if accuracy depends on current authoritative guidance.
- If recommending revise, provide a complete corrected prompt, complete options, correct option ID and explanation. If keep, revision fields may mirror the source or be null only where schema allows; provide a complete option set regardless.
- Never recommend approval or publication. This is an editorial recommendation only.
- Do not include prose outside the JSON object.`;

function fail(message) {
  console.error(message);
  process.exit(1);
}
function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
function chunk(items, size) {
  const result = [];
  for (let i = 0; i < items.length; i += size) result.push(items.slice(i, i + size));
  return result;
}
function toCandidate(q) {
  if (!q.sourceQuestionId || !q.prompt || !Array.isArray(q.options) || q.options.length < 2 ||
      !Number.isInteger(q.correctOptionIndex) || q.correctOptionIndex < 0 ||
      q.correctOptionIndex >= q.options.length || !q.explanation) {
    fail(`Candidate failed pre-review validation: ${q.sourceQuestionId ?? "unknown"}`);
  }
  return {
    source_question_id: q.sourceQuestionId,
    source_lesson_id: q.sourceLessonId,
    source_lesson_version: q.sourceLessonVersion,
    source_lesson_content_status: q.sourceLessonContentStatus,
    module_number: q.moduleNumber,
    provisional_module_domain: q.provisionalPrimaryDomain,
    prompt: q.prompt,
    options: q.options.map((text, i) => ({ id: String.fromCharCode(65 + i), text })),
    supplied_correct_option_id: String.fromCharCode(65 + q.correctOptionIndex),
    explanation: q.explanation,
    structural_validation: q.structuralValidation,
    structural_issues: q.structuralIssues ?? []
  };
}
function parseMarkdownCells(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim());
}
function extractQuestionContext(content, questionId) {
  const paragraphs = content.split(/\n\s*\n/);
  const matches = [];
  for (const paragraph of paragraphs) {
    if (!paragraph.includes(questionId)) continue;
    // A proposed rewrite belongs only to the exact source ID in its heading.
    const rewriteHeading = paragraph.match(/\*\*Proposed rewrite [—-] (CT-A\d+-M\d+-L\d+-Q\d+)\*\*/);
    if (rewriteHeading && rewriteHeading[1] !== questionId) continue;
    const excerpt = paragraph.trim();
    if (excerpt && !matches.includes(excerpt)) matches.push(excerpt.slice(0, 3000));
    if (matches.length >= 4) break;
  }
  return matches;
}
function loadExistingEditorialContext() {
  const decisions = new Map();
  const canonical = new Map();
  const moduleDocuments = new Map();
  const conflicts = [];
  const missingDocuments = [];
  const moduleFiles = new Map();

  if (fs.existsSync(reviewIndexPath) && fs.existsSync(reviewDocsDir)) {
    const index = fs.readFileSync(reviewIndexPath, "utf8");
    for (const line of index.split(/\r?\n/)) {
      const cells = parseMarkdownCells(line);
      if (cells.length < 4 || !/^\d{2}$/.test(cells[0])) continue;
      const link = cells[3].match(/\[Review\]\(([^)]+)\)/);
      if (link) moduleFiles.set(Number(cells[0]), link[1]);
    }

    for (const [moduleNumber, filename] of moduleFiles) {
      const fullPath = path.join(reviewDocsDir, filename);
      if (!fs.existsSync(fullPath)) {
        missingDocuments.push({ module_number: moduleNumber, source_document: filename });
        continue;
      }
      const content = fs.readFileSync(fullPath, "utf8");
      moduleDocuments.set(moduleNumber, { source_document: filename, content });

      // Some files use structured Source ID / Decision tables. Parse only
      // rows inside those tables and only IDs owned by the current module.
      let inDecisionTable = false;
      for (const line of content.split(/\r?\n/)) {
        if (!line.trim().startsWith("|")) {
          inDecisionTable = false;
          continue;
        }
        const cells = parseMarkdownCells(line);
        if (cells.length >= 3 && /^source id$/i.test(cells[0]) && /^decision$/i.test(cells[1])) {
          inDecisionTable = true;
          continue;
        }
        if (!inDecisionTable || cells.length < 3 ||
            !/^CT-A\d+-M\d+-L\d+-Q\d+$/.test(cells[0])) continue;
        const moduleToken = `-M${String(moduleNumber).padStart(2, "0")}-`;
        if (!cells[0].includes(moduleToken)) continue;
        const record = {
          module_number: moduleNumber,
          source_document: filename,
          existing_decision: cells[1],
          existing_finding: cells.slice(2).join(" | "),
          decision_source_type: "explicit_table_row"
        };
        if (decisions.has(cells[0])) {
          conflicts.push({ source_question_id: cells[0], first: decisions.get(cells[0]), duplicate: record });
          continue;
        }
        decisions.set(cells[0], record);
      }
    }
  } else {
    missingDocuments.push({ source_document: reviewIndexPath, reason: "Review index or review directory missing" });
  }

  if (fs.existsSync(crosswalkPath)) {
    const crosswalk = fs.readFileSync(crosswalkPath, "utf8");
    for (const line of crosswalk.split(/\r?\n/)) {
      if (!line.trim().startsWith("|")) continue;
      const cells = parseMarkdownCells(line);
      if (cells.length < 3 || !/^CT-A\d+-M\d+-L\d+-Q\d+$/.test(cells[0]) ||
          !/^CT-A\d+-M\d+-L\d+-Q\d+$/.test(cells[1])) continue;
      if (canonical.has(cells[0])) {
        conflicts.push({ source_question_id: cells[0], type: "duplicate_canonical_mapping" });
        continue;
      }
      canonical.set(cells[0], {
        canonical_source_question_id: cells[1],
        mapping_basis: cells.slice(2).join(" | ")
      });
    }
  }

  return { decisions, canonical, moduleDocuments, conflicts, missingDocuments, moduleFileCount: moduleFiles.size };
}
function validateReview(review, candidate) {
  const errors = [];
  if (review.source_question_id !== candidate.source_question_id) errors.push("question ID mismatch");
  if (!OUTCOMES.includes(review.editorial_outcome)) errors.push("invalid editorial outcome");
  if (!Number.isFinite(review.confidence) || review.confidence < 0 || review.confidence > 1) errors.push("confidence must be 0..1");
  if (!DOMAINS.includes(review.primary_domain)) errors.push("invalid primary domain");
  if (!DIFFICULTIES.includes(review.difficulty)) errors.push("invalid difficulty");
  if (!ITEM_TYPES.includes(review.item_type)) errors.push("invalid item type");
  if (typeof review.competency !== "string" || !review.competency.trim()) errors.push("missing competency");
  for (const key of RUBRIC_KEYS) {
    const item = review.rubric?.[key];
    if (!item || !["pass","minor_issue","major_issue","uncertain"].includes(item.status) || typeof item.note !== "string") {
      errors.push(`invalid rubric criterion: ${key}`);
    }
  }
  const suppliedId = candidate.supplied_correct_option_id;
  const answer = review.answer_key_assessment;
  if (!answer || answer.supplied_correct_option_id !== suppliedId ||
      !candidate.options.some(o => o.id === answer.recommended_correct_option_id)) {
    errors.push("invalid answer-key assessment");
  }
  const revision = review.revision;
  if (!revision || !Array.isArray(revision.options) || revision.options.length < 2 ||
      !revision.options.every(o => typeof o.id === "string" && typeof o.text === "string" && o.text.trim()) ||
      new Set(revision.options.map(o => o.id)).size !== revision.options.length ||
      !revision.options.some(o => o.id === revision.correct_option_id)) {
    errors.push("invalid revised option set or correct option ID");
  }
  const originalIds = candidate.options.map(o => o.id).sort().join(",");
  const revisedIds = revision?.options?.map(o => o.id).sort().join(",");
  if (originalIds !== revisedIds) errors.push("stable option IDs must be preserved");
  if (review.editorial_outcome === "revise" && (!revision.prompt || !revision.explanation || !revision.change_summary)) {
    errors.push("revision outcome requires complete prompt, explanation and change summary");
  }
  if (!Array.isArray(review.uncertainty_flags) || typeof review.review_notes !== "string") {
    errors.push("missing uncertainty flags or review notes");
  }
  return errors;
}
async function requestBatch(batchId, candidates, editorialContextSummary) {
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      temperature: 0.1,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: JSON.stringify({
          batch_id: batchId,
          allowed_primary_domains: DOMAINS,
          existing_editorial_context_summary: editorialContextSummary,
          candidates
        }) }
      ]
    })
  });
  const raw = await response.text();
  if (!response.ok) throw new Error(`AI provider HTTP ${response.status}: ${raw.slice(0, 1200)}`);
  let payload;
  try { payload = JSON.parse(raw); } catch { throw new Error("AI provider returned invalid JSON envelope."); }
  const content = payload.choices?.[0]?.message?.content;
  if (typeof content !== "string") throw new Error("AI provider response did not contain message content.");
  try { return JSON.parse(content); } catch { throw new Error("AI response content was not valid JSON."); }
}

if (!fs.existsSync(inputPath)) fail("Question inventory missing. Run scripts/audit-academy-question-bank.mjs first.");
if (!Number.isInteger(batchSize) || batchSize < 1 || batchSize > 40) fail("CYBERTRUST_AI_BATCH_SIZE must be an integer from 1 to 40.");
const inventoryBytes = fs.readFileSync(inputPath);
const inventoryFingerprint = crypto.createHash("sha256").update(inventoryBytes).digest("hex");
const inventory = JSON.parse(inventoryBytes.toString("utf8"));
if (!Array.isArray(inventory.questions) || inventory.questions.length !== 960) fail("Expected exactly 960 candidate questions.");
const candidates = inventory.questions.map(toCandidate);
const existingContext = loadExistingEditorialContext();
if (existingContext.moduleFileCount !== 40) {
  fail(`Expected 40 linked module review documents, found ${existingContext.moduleFileCount}.`);
}
if (existingContext.missingDocuments.length) {
  fail(`Missing review documents: ${JSON.stringify(existingContext.missingDocuments)}`);
}
if (existingContext.conflicts.length) {
  fail(`Conflicting structured review rows or canonical mappings: ${JSON.stringify(existingContext.conflicts.slice(0, 10))}`);
}
let sourceContextCoverage = 0;
for (const candidate of candidates) {
  const moduleDoc = existingContext.moduleDocuments.get(candidate.module_number);
  if (!moduleDoc) fail(`Missing module review document for ${candidate.source_question_id}.`);
  const narrativeExcerpts = extractQuestionContext(moduleDoc.content, candidate.source_question_id);
  const explicitDecision = existingContext.decisions.get(candidate.source_question_id) ?? null;
  if (explicitDecision && explicitDecision.module_number !== candidate.module_number) {
    fail(`Wrong-module editorial decision for ${candidate.source_question_id}.`);
  }
  if (narrativeExcerpts.length || explicitDecision) sourceContextCoverage++;
  candidate.existing_editorial_review = explicitDecision;
  candidate.module_review_context = {
    source_document: moduleDoc.source_document,
    context_type: explicitDecision ? "explicit_decision_and_document_context" :
      narrativeExcerpts.length ? "narrative_context_only" : "module_document_only",
    source_id_excerpts: narrativeExcerpts
  };
  candidate.existing_canonical_mapping = existingContext.canonical.get(candidate.source_question_id) ?? null;
}
const batches = chunk(candidates, batchSize);
fs.mkdirSync(outputDir, { recursive: true });

const editorialContextSummary = {
  explicit_module_review_decisions_loaded: existingContext.decisions.size,
  candidate_source_context_coverage: sourceContextCoverage,
  narrative_context_candidates: candidates.filter(c => c.module_review_context.context_type === "narrative_context_only").length,
  exact_canonical_mappings_loaded: existingContext.canonical.size,
  linked_module_documents: existingContext.moduleFileCount,
  parser_conflicts: existingContext.conflicts.length,
  missing_review_documents: existingContext.missingDocuments.length
};

if (prepareOnly) {
  for (let i = 0; i < batches.length; i++) {
    const batchId = `batch-${String(i + 1).padStart(3, "0")}`;
    const packet = {
      batch_id: batchId,
      candidate_count: batches[i].length,
      source_inventory: "academy-question-inventory.json",
      existing_editorial_context: editorialContextSummary,
      review_policy: "AI recommendation only; no approval or publication",
      candidates: batches[i]
    };
    fs.writeFileSync(path.join(outputDir, `${batchId}.input.json`), JSON.stringify(packet, null, 2) + "\n");
  }
  fs.writeFileSync(path.join(outputDir, "review-manifest.json"), JSON.stringify({
    generated_at: new Date().toISOString(),
    inventory_sha256: inventoryFingerprint,
    candidate_count: candidates.length,
    batch_size: batchSize,
    batch_count: batches.length,
    completed_batch_count: 0,
    status: "prepared",
    output_is_non_authoritative: true,
    approval_or_publication_performed: false
  }, null, 2) + "\n");
  console.log(JSON.stringify({
    mode: "PREPARE_ONLY",
    candidate_count: candidates.length,
    batch_size: batchSize,
    batch_count: batches.length,
    output_directory: "artifacts/cybertrust-ai-question-review/",
    note: "No AI provider called; no database writes; no approval or publication."
  }, null, 2));
  process.exit(0);
}

if (!apiKey || !model) fail("Set CYBERTRUST_AI_API_KEY and CYBERTRUST_AI_MODEL before --review.");
const manifestPath = path.join(outputDir, "review-manifest.json");
if (!fs.existsSync(manifestPath)) fail("Review packets are not prepared. Run once without --review first.");
const manifest = readJson(manifestPath);
if (manifest.candidate_count !== candidates.length || manifest.batch_size !== batchSize || manifest.inventory_sha256 !== inventoryFingerprint) {
  fail("Prepared manifest does not match current inventory or batch size. Re-prepare before review.");
}
const existing = fs.existsSync(path.join(outputDir, "review-results.json"))
  ? readJson(path.join(outputDir, "review-results.json")).reviews ?? []
  : [];
const completedIds = new Set(existing.map(r => r.source_question_id));
const allReviews = [...existing];
let completedBatches = 0;

for (let i = 0; i < batches.length; i++) {
  const batchId = `batch-${String(i + 1).padStart(3, "0")}`;
  const pending = batches[i].filter(c => !completedIds.has(c.source_question_id));
  if (!pending.length) { completedBatches++; continue; }
  const result = await requestBatch(batchId, pending, editorialContextSummary);
  if (result.batch_id !== batchId || !Array.isArray(result.reviews)) fail(`Invalid response envelope for ${batchId}.`);
  const expected = new Map(pending.map(c => [c.source_question_id, c]));
  if (result.reviews.length !== pending.length) fail(`${batchId}: expected ${pending.length} reviews, received ${result.reviews.length}. Nothing from this batch saved.`);
  const batchSeen = new Set();
  for (const review of result.reviews) {
    const candidate = expected.get(review.source_question_id);
    if (!candidate || batchSeen.has(review.source_question_id)) fail(`${batchId}: unknown or duplicate question ID ${review.source_question_id}.`);
    const errors = validateReview(review, candidate);
    if (errors.length) fail(`${batchId} / ${review.source_question_id}: ${errors.join("; ")}. Batch not saved.`);
    batchSeen.add(review.source_question_id);
  }
  allReviews.push(...result.reviews.map(r => ({ ...r, ai_review_batch: batchId, ai_review_model: model, ai_reviewed_at: new Date().toISOString(), formal_approval: false, publication_authorised: false })));
  fs.writeFileSync(path.join(outputDir, "review-results.json"), JSON.stringify({
    generated_at: new Date().toISOString(),
    model,
    review_count: allReviews.length,
    reviews: allReviews
  }, null, 2) + "\n");
  completedBatches++;
  fs.writeFileSync(manifestPath, JSON.stringify({
    ...manifest,
    completed_batch_count: completedBatches,
    completed_review_count: allReviews.length,
    status: allReviews.length === candidates.length ? "ai_review_complete_pending_human_release" : "in_progress",
    output_is_non_authoritative: true,
    approval_or_publication_performed: false
  }, null, 2) + "\n");
  console.log(`Reviewed and validated ${batchId}: ${allReviews.length}/${candidates.length}`);
}
if (allReviews.length !== candidates.length) fail(`Review incomplete: ${allReviews.length}/${candidates.length}`);
console.log("AI editorial review complete. All results remain recommendations only; formal approval and publication are separate.");
