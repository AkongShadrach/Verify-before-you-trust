#!/usr/bin/env node
/**
 * Non-destructive CyberTrust Academy question inventory audit.
 *
 * Run from the repository root:
 *   node scripts/audit-academy-question-bank.mjs
 *
 * Loads the real Academy TypeScript exports, validates every curriculum lesson,
 * and writes review-only JSON reports. It does not access Supabase or modify
 * Academy lesson content.
 */

import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import Module from "node:module";

const root = process.cwd();
const require = createRequire(import.meta.url);
const originalResolveFilename = Module._resolveFilename;

// Allow extensionless relative imports between Academy TypeScript modules.
Module._resolveFilename = function (request, parent, isMain, options) {
  if (
    typeof request === "string" &&
    request.startsWith(".") &&
    !path.extname(request)
  ) {
    try {
      return originalResolveFilename.call(this, `${request}.ts`, parent, isMain, options);
    } catch {
      // Fall through to Node's normal resolver.
    }
  }
  return originalResolveFilename.call(this, request, parent, isMain, options);
};

// Transpile Academy source modules in memory; no generated JS is written.
Module._extensions[".ts"] = function (module, filename) {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
      resolveJsonModule: true,
    },
    fileName: filename,
  });
  module._compile(output.outputText, filename);
};

const academyEntry = path.join(root, "lib/academy/index.ts");
if (!fs.existsSync(academyEntry)) {
  console.error("Run this script from the repository root; lib/academy/index.ts was not found.");
  process.exit(1);
}

const academy = require(academyEntry);
const modules = academy.ACADEMY_MODULES;
const getLessonContent = academy.getAcademyLessonContent;

if (!Array.isArray(modules) || typeof getLessonContent !== "function") {
  console.error("Academy exports are missing ACADEMY_MODULES or getAcademyLessonContent().");
  process.exit(1);
}

const DOMAIN_BY_MODULE = [
  { from: 1, to: 1, domain: "cross-cutting-verification-review" },
  { from: 2, to: 2, domain: "scam-phishing-social-engineering" },
  { from: 3, to: 6, domain: "account-security" },
  { from: 7, to: 10, domain: "financial-payment-security" },
  { from: 11, to: 12, domain: "identity-protection" },
  { from: 13, to: 13, domain: "privacy-personal-data" },
  { from: 14, to: 17, domain: "scam-phishing-social-engineering" },
  { from: 18, to: 21, domain: "device-mobile-security" },
  { from: 22, to: 23, domain: "network-internet-security" },
  { from: 24, to: 28, domain: "crypto-digital-asset-security" },
  { from: 29, to: 32, domain: "incident-response-recovery" },
  { from: 33, to: 40, domain: "business-organization-security" },
];

function provisionalDomain(moduleNumber) {
  return DOMAIN_BY_MODULE.find((item) => moduleNumber >= item.from && moduleNumber <= item.to)?.domain
    ?? "unclassified";
}

function nonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

// Build provenance from the actual loaded Academy TypeScript modules.
function gitBlobSha(filePath) {
  const bytes = fs.readFileSync(filePath);
  return crypto.createHash("sha1").update(Buffer.from(`blob ${bytes.length}`)).update(Buffer.from([0])).update(bytes).digest("hex");
}
const sourceByContent = new Map();
for (const cachedModule of Object.values(require.cache)) {
  if (!cachedModule?.filename?.startsWith(path.join(root, "lib/academy"))) continue;
  const exported = cachedModule.exports;
  if (!exported || typeof exported !== "object") continue;
  for (const registry of Object.values(exported)) {
    if (!registry || typeof registry !== "object" || Array.isArray(registry)) continue;
    for (const [lessonId, lessonContent] of Object.entries(registry)) {
      if (!/^CT-A\\d+-M\\d+-L\\d+$/.test(lessonId) || !lessonContent || typeof lessonContent !== "object") continue;
      sourceByContent.set(lessonContent, {
        sourceFile: path.relative(root, cachedModule.filename).split(path.sep).join("/"),
        sourceBlobSha: gitBlobSha(cachedModule.filename),
        sourceRegistryMembership: true,
      });
    }
  }
}
const sourceManifest = [];
const seenQuestionIds = new Map();
const questionInventory = [];
const lessonRows = [];
const moduleRows = [];
const globalIssues = [];

for (const moduleRecord of modules) {
  const moduleNumber = Number(moduleRecord.number);
  const domain = provisionalDomain(moduleNumber);
  let moduleLessonCount = 0;
  let moduleResolvedCount = 0;
  let moduleQuestionCount = 0;
  let moduleIssueCount = 0;

  for (const lesson of moduleRecord.lessons ?? []) {
    moduleLessonCount += 1;
    const content = getLessonContent(lesson.id);
    const issues = [];
    const provenance = content ? sourceByContent.get(content) ?? null : null;

    if (!content) {
      issues.push("missing-content");
      moduleIssueCount += 1;
      lessonRows.push({
        moduleId: moduleRecord.id,
        moduleNumber,
        lessonId: lesson.id,
        curriculumTitle: lesson.title,
        curriculumStatus: lesson.contentStatus,
        contentFound: false,
        questionCount: 0,
        contentStatus: null,
        sourceVersion: null,
        issues,
      });
      for (let slot = 1; slot <= 4; slot += 1) {
        sourceManifest.push({
          expectedQuestionId: `${lesson.id}-Q${String(slot).padStart(2, "0")}`,
          sourceQuestionId: null,
          expectedLessonId: lesson.id,
          resolvedContentLessonId: null,
          sourceFile: null,
          sourceBlobSha: null,
          sourceRegistryMembership: false,
          questionIdMatchesExpectedLesson: false,
        });
      }
      continue;
    }

    moduleResolvedCount += 1;
    if (content.lessonId !== lesson.id) issues.push(`resolved-lesson-id-mismatch-${content.lessonId ?? "missing"}`);
    if (!provenance) issues.push("source-provenance-not-found-in-loaded-academy-modules");
    const questions = Array.isArray(content.knowledgeCheck) ? content.knowledgeCheck : [];
    if (!Array.isArray(content.knowledgeCheck)) issues.push("knowledge-check-not-array");
    if (questions.length !== 4) issues.push(`expected-4-questions-found-${questions.length}`);
    if (!nonEmptyString(content.version)) issues.push("missing-content-version");
    if (!nonEmptyString(content.contentStatus)) issues.push("missing-content-status");

    for (const [index, question] of questions.entries()) {
      moduleQuestionCount += 1;
      const questionIssues = [];
      if (!nonEmptyString(question.id)) questionIssues.push("missing-question-id");
      if (!nonEmptyString(question.prompt)) questionIssues.push("missing-prompt");
      if (!Array.isArray(question.options) || question.options.length < 2) {
        questionIssues.push("fewer-than-two-options-or-invalid-options");
      } else {
        if (question.options.some((option) => !nonEmptyString(option))) {
          questionIssues.push("empty-or-invalid-option");
        }
        const normalisedOptions = question.options
          .filter(nonEmptyString)
          .map((option) => option.trim().toLocaleLowerCase());
        if (new Set(normalisedOptions).size !== normalisedOptions.length) {
          questionIssues.push("duplicate-option-text");
        }
      }

      const options = Array.isArray(question.options) ? question.options : [];
      if (
        !Number.isInteger(question.correctOption) ||
        question.correctOption < 0 ||
        question.correctOption >= options.length
      ) {
        questionIssues.push("invalid-correct-option-index");
      }
      if (!nonEmptyString(question.explanation)) questionIssues.push("missing-explanation");

      if (nonEmptyString(question.id)) {
        const previous = seenQuestionIds.get(question.id);
        if (previous) {
          questionIssues.push("duplicate-question-id");
          globalIssues.push({
            type: "duplicate-question-id",
            questionId: question.id,
            firstLessonId: previous.lessonId,
            duplicateLessonId: lesson.id,
          });
        } else {
          seenQuestionIds.set(question.id, { lessonId: lesson.id, moduleId: moduleRecord.id });
        }
      }

      if (questionIssues.length) {
        issues.push(...questionIssues.map((item) => `question-${index + 1}:${item}`));
      }

      sourceManifest.push({
        sourceQuestionId: question.id ?? null,
        expectedLessonId: lesson.id,
        resolvedContentLessonId: content.lessonId ?? null,
        sourceFile: provenance?.sourceFile ?? null,
        sourceBlobSha: provenance?.sourceBlobSha ?? null,
        sourceRegistryMembership: Boolean(provenance),
        questionIdMatchesExpectedLesson: nonEmptyString(question.id) && question.id.startsWith(`${lesson.id}-Q`),
      });
      if (!nonEmptyString(question.id) || !question.id.startsWith(`${lesson.id}-Q`)) {
        issues.push(`question-${index + 1}:question-id-does-not-match-expected-lesson`);
      }

      questionInventory.push({
        sourceQuestionId: question.id ?? null,
        sourceLessonId: lesson.id,
        sourceLessonVersion: content.version ?? null,
        sourceLessonContentStatus: content.contentStatus ?? null,
        moduleId: moduleRecord.id,
        moduleNumber,
        provisionalPrimaryDomain: domain,
        domainClassificationStatus: "module-provisional-requires-question-level-review",
        prompt: question.prompt ?? null,
        options,
        explanation: question.explanation ?? null,
        correctOptionIndex: Number.isInteger(question.correctOption) ? question.correctOption : null,
        correctOptionIndexValid:
          Number.isInteger(question.correctOption) &&
          question.correctOption >= 0 &&
          question.correctOption < options.length,
        structuralValidation: questionIssues.length === 0 ? "pass" : "review",
        structuralIssues: questionIssues,
      });
    }

    for (let slot = questions.length + 1; slot <= 4; slot += 1) {
      sourceManifest.push({
        expectedQuestionId: `${lesson.id}-Q${String(slot).padStart(2, "0")}`,
        sourceQuestionId: null,
        expectedLessonId: lesson.id,
        resolvedContentLessonId: content.lessonId ?? null,
        sourceFile: provenance?.sourceFile ?? null,
        sourceBlobSha: provenance?.sourceBlobSha ?? null,
        sourceRegistryMembership: Boolean(provenance),
        questionIdMatchesExpectedLesson: false,
      });
    }

    if (issues.length) moduleIssueCount += 1;
    lessonRows.push({
      moduleId: moduleRecord.id,
      moduleNumber,
      lessonId: lesson.id,
      curriculumTitle: lesson.title,
      curriculumStatus: lesson.contentStatus,
      contentFound: true,
      questionCount: questions.length,
      contentStatus: content.contentStatus ?? null,
      sourceVersion: content.version ?? null,
      issues,
    });
  }

  moduleRows.push({
    moduleId: moduleRecord.id,
    moduleNumber,
    moduleTitle: moduleRecord.title,
    provisionalDomain: domain,
    plannedLessonCount: moduleLessonCount,
    resolvedLessonCount: moduleResolvedCount,
    missingLessonCount: moduleLessonCount - moduleResolvedCount,
    extractedQuestionCount: moduleQuestionCount,
    lessonsWithIssues: moduleIssueCount,
  });
}

const uniqueQuestionIds = seenQuestionIds.size;
const questionCount = questionInventory.length;
const structurallyValidCount = questionInventory.filter((item) => item.structuralValidation === "pass").length;
const duplicateQuestionCount = globalIssues.filter((item) => item.type === "duplicate-question-id").length;
const missingLessonCount = lessonRows.filter((item) => !item.contentFound).length;
const lessonsWithQuestionSetIssues = lessonRows.filter((item) =>
  item.issues.some((issue) => issue.startsWith("expected-4-questions-found-"))
).length;

const domainCoverage = Object.values(
  questionInventory.reduce((acc, question) => {
    const key = question.provisionalPrimaryDomain;
    acc[key] ??= {
      domain: key,
      candidateQuestionCount: 0,
      structurallyValidCount: 0,
      lessonIds: new Set(),
      requiresQuestionLevelClassification: true,
    };
    acc[key].candidateQuestionCount += 1;
    if (question.structuralValidation === "pass") acc[key].structurallyValidCount += 1;
    acc[key].lessonIds.add(question.sourceLessonId);
    return acc;
  }, {})
).map((item) => ({
  domain: item.domain,
  candidateQuestionCount: item.candidateQuestionCount,
  structurallyValidCount: item.structurallyValidCount,
  representedLessonCount: item.lessonIds.size,
  requiresQuestionLevelClassification: item.requiresQuestionLevelClassification,
}));

const summary = {
  generatedAt: new Date().toISOString(),
  source: "lib/academy/index.ts -> getAcademyLessonContent()",
  databaseAccess: false,
  sourceContentModified: false,
  curriculumModuleCount: modules.length,
  plannedLessonCount: lessonRows.length,
  resolvedLessonCount: lessonRows.length - missingLessonCount,
  missingLessonCount,
  extractedQuestionCount: questionCount,
  uniqueQuestionIdCount: uniqueQuestionIds,
  duplicateQuestionIdCount: duplicateQuestionCount,
  structurallyValidQuestionCount: structurallyValidCount,
  questionsRequiringStructuralReview: questionCount - structurallyValidCount,
  lessonsWithNonFourQuestionSets: lessonsWithQuestionSetIssues,
  note: "Structural validation only. This report does not approve questions or establish question-level domain suitability.",
};

const outputDir = path.join(root, "artifacts/academy-question-audit");
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "academy-question-validation-report.json"), JSON.stringify({
  summary,
  modules: moduleRows,
  lessons: lessonRows,
  globalIssues,
}, null, 2) + "\n");
fs.writeFileSync(path.join(outputDir, "academy-question-inventory.json"), JSON.stringify({
  summary,
  questions: questionInventory,
}, null, 2) + "\n");
fs.writeFileSync(path.join(outputDir, "academy-question-source-manifest.json"), JSON.stringify({
  summary,
  sourceManifest,
}, null, 2) + "\\n");
fs.writeFileSync(path.join(outputDir, "academy-domain-coverage-report.json"), JSON.stringify({
  summary,
  domains: domainCoverage,
}, null, 2) + "\n");
fs.writeFileSync(path.join(outputDir, "academy-duplicate-incomplete-question-report.json"), JSON.stringify({
  summary,
  duplicateQuestionIds: globalIssues.filter((item) => item.type === "duplicate-question-id"),
  incompleteQuestions: questionInventory.filter((item) => item.structuralValidation !== "pass").map((item) => ({
    sourceQuestionId: item.sourceQuestionId,
    sourceLessonId: item.sourceLessonId,
    structuralIssues: item.structuralIssues,
  })),
  lessonsMissingContent: lessonRows.filter((item) => !item.contentFound),
  lessonsWithQuestionSetIssues: lessonRows.filter((item) => item.issues.some((issue) => issue.startsWith("expected-4-questions-found-"))),
}, null, 2) + "\n");

const provenanceMismatchCount = lessonRows.filter((row) => row.contentFound && row.issues.some((issue) => issue.startsWith("resolved-lesson-id-mismatch-") || issue === "source-provenance-not-found-in-loaded-academy-modules")).length;
const questionIdLessonMismatchCount = sourceManifest.filter((row) => !row.questionIdMatchesExpectedLesson).length;
const sourceCompletenessPassed = missingLessonCount === 0 && lessonsWithQuestionSetIssues === 0 && provenanceMismatchCount === 0 && questionIdLessonMismatchCount === 0;
console.log(JSON.stringify({
  ...summary,
  sourceManifestRowCount: sourceManifest.length,
  provenanceMismatchCount,
  questionIdLessonMismatchCount,
  sourceCompletenessPassed,
  outputDirectory: "artifacts/academy-question-audit/",
}, null, 2));
if (!sourceCompletenessPassed) process.exitCode = 1;
