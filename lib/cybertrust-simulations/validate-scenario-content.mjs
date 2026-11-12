/**
 * Content-level validation for CyberTrust Simulation Centre scenario drafts.
 *
 * Pure and dependency-injected: the caller supplies an Academy lookup so this
 * validator does not duplicate or drift from the code-defined curriculum.
 * This is a structural safety gate, not human editorial approval.
 */

const MAX_TITLE = 120;
const MAX_SUMMARY = 500;
const MAX_BRIEF = 6000;
const MAX_OBJECTIVES = 12;
const MAX_OBJECTIVE_LENGTH = 240;
const MAX_EVIDENCE_ITEMS = 30;
const MAX_EVIDENCE_TEXT = 2000;
const ALLOWED_DIFFICULTIES = new Set(["beginner", "intermediate", "advanced"]);
const RESERVED_EXAMPLE_HOSTS = new Set(["example.com", "example.org", "example.net"]);

function add(issues, code, message, field) {
  issues.push({ code, message, ...(field ? { field } : {}) });
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function textContainsUnsafeDestination(value) {
  if (typeof value !== "string") return false;
  const urls = value.match(/https?:\/\/[^\s"'<>]+/gi) ?? [];
  return urls.some(raw => {
    try {
      const host = new URL(raw).hostname.toLowerCase();
      return !RESERVED_EXAMPLE_HOSTS.has(host) && !host.endsWith(".example.com");
    } catch {
      return true;
    }
  });
}

function validateEvidence(evidence, issues) {
  if (evidence == null) return;
  if (!Array.isArray(evidence)) {
    add(issues, "EVIDENCE_NOT_ARRAY", "Simulated evidence must be an array.", "simulatedEvidence");
    return;
  }
  if (evidence.length > MAX_EVIDENCE_ITEMS) {
    add(issues, "TOO_MANY_EVIDENCE_ITEMS", `A scenario may contain at most ${MAX_EVIDENCE_ITEMS} evidence items.`, "simulatedEvidence");
  }
  evidence.forEach((item, index) => {
    const field = `simulatedEvidence[${index}]`;
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      add(issues, "INVALID_EVIDENCE_ITEM", "Each evidence item must be an object.", field);
      return;
    }
    const serialized = JSON.stringify(item);
    if (serialized.length > MAX_EVIDENCE_TEXT) {
      add(issues, "EVIDENCE_ITEM_TOO_LARGE", `Each evidence item must be at most ${MAX_EVIDENCE_TEXT} characters when serialized.`, field);
    }
    const label = item.label ?? item.title ?? "";
    if (!isNonEmptyString(label)) add(issues, "EVIDENCE_LABEL_REQUIRED", "Every simulated evidence item needs a clear label.", field);
    if (item.simulated !== true) add(issues, "EVIDENCE_NOT_MARKED_SIMULATED", "Every evidence item must explicitly set simulated: true.", field);
    const combined = [label, item.description, item.content, item.filename, item.url].filter(Boolean).join(" ");
    if (/\.(apk|exe|msi|bat|cmd|scr|jar)(?:\?|\b)/i.test(combined)) {
      add(issues, "EXECUTABLE_EVIDENCE_BLOCKED", "Executable or installable files must be represented as inert text/mockups, not downloadable files.", field);
    }
    if (item.uploadUrl || item.downloadUrl || item.fileUrl) {
      add(issues, "EVIDENCE_UPLOAD_OR_DOWNLOAD_BLOCKED", "Evidence must not provide a real upload or download destination.", field);
    }
    if (textContainsUnsafeDestination(combined)) {
      add(issues, "UNSAFE_EVIDENCE_URL", "Use inert text or a reserved example.com, example.org or example.net URL in simulated evidence.", field);
    }
  });
}

/**
 * @param {Record<string, any>} scenario
 * @param {{ lookupAcademyLesson?: (moduleSlug:string, lessonId:string) => ({module?:any, lesson?:any, available?:boolean}|null|undefined) }} [config]
 */
export function validateScenarioContent(scenario, config = {}) {
  const issues = [];
  if (!scenario || typeof scenario !== "object" || Array.isArray(scenario)) {
    return { valid: false, issues: [{ code: "INVALID_SCENARIO", message: "Scenario content must be an object." }] };
  }

  if (!isNonEmptyString(scenario.title)) add(issues, "TITLE_REQUIRED", "Scenario title is required.", "title");
  else if (scenario.title.trim().length > MAX_TITLE) add(issues, "TITLE_TOO_LONG", `Scenario title must be at most ${MAX_TITLE} characters.`, "title");

  if (!isNonEmptyString(scenario.summary)) add(issues, "SUMMARY_REQUIRED", "Scenario summary is required.", "summary");
  else if (scenario.summary.trim().length > MAX_SUMMARY) add(issues, "SUMMARY_TOO_LONG", `Scenario summary must be at most ${MAX_SUMMARY} characters.`, "summary");

  const brief = scenario.scenarioBrief ?? scenario.scenario_brief;
  if (!isNonEmptyString(brief)) add(issues, "BRIEF_REQUIRED", "A learner-facing scenario brief is required.", "scenarioBrief");
  else if (brief.trim().length > MAX_BRIEF) add(issues, "BRIEF_TOO_LONG", `Scenario brief must be at most ${MAX_BRIEF} characters.`, "scenarioBrief");

  const difficulty = scenario.difficulty;
  if (!ALLOWED_DIFFICULTIES.has(difficulty)) add(issues, "INVALID_DIFFICULTY", "Difficulty must be beginner, intermediate or advanced.", "difficulty");

  const minutes = scenario.estimatedMinutes ?? scenario.estimated_minutes;
  if (minutes != null && (!Number.isInteger(minutes) || minutes < 1 || minutes > 180)) {
    add(issues, "INVALID_ESTIMATED_MINUTES", "Estimated duration must be a whole number from 1 to 180 minutes.", "estimatedMinutes");
  }

  const objectives = scenario.learningObjectives ?? scenario.learning_objectives;
  if (!Array.isArray(objectives) || objectives.length === 0) {
    add(issues, "OBJECTIVES_REQUIRED", "At least one learning objective is required.", "learningObjectives");
  } else {
    if (objectives.length > MAX_OBJECTIVES) add(issues, "TOO_MANY_OBJECTIVES", `Use no more than ${MAX_OBJECTIVES} learning objectives.`, "learningObjectives");
    objectives.forEach((objective, index) => {
      if (!isNonEmptyString(objective)) add(issues, "INVALID_OBJECTIVE", "Each learning objective must be non-empty text.", `learningObjectives[${index}]`);
      else if (objective.trim().length > MAX_OBJECTIVE_LENGTH) add(issues, "OBJECTIVE_TOO_LONG", `Each objective must be at most ${MAX_OBJECTIVE_LENGTH} characters.`, `learningObjectives[${index}]`);
    });
  }

  const moduleSlug = scenario.moduleSlug ?? scenario.module_slug ?? null;
  const lessonId = scenario.lessonId ?? scenario.lesson_id ?? null;
  if ((moduleSlug == null) !== (lessonId == null)) {
    add(issues, "ACADEMY_LINK_PAIR_REQUIRED", "Academy module and lesson identifiers must either both be supplied or both be empty.", "academyLink");
  } else if (moduleSlug != null) {
    if (!isNonEmptyString(moduleSlug) || !isNonEmptyString(lessonId)) {
      add(issues, "INVALID_ACADEMY_LINK", "Academy module slug and lesson ID must be non-empty strings.", "academyLink");
    } else if (typeof config.lookupAcademyLesson !== "function") {
      add(issues, "ACADEMY_LOOKUP_REQUIRED", "A curriculum lookup is required to validate this Academy link.", "academyLink");
    } else {
      const match = config.lookupAcademyLesson(moduleSlug, lessonId);
      if (!match || !match.module || !match.lesson) {
        add(issues, "ACADEMY_LESSON_NOT_FOUND", "The linked lesson does not exist in the current Academy curriculum.", "academyLink");
      } else if (match.module.slug !== moduleSlug || match.lesson.id !== lessonId) {
        add(issues, "ACADEMY_LINK_MISMATCH", "The lesson does not belong to the selected Academy module.", "academyLink");
      } else if (match.available !== true) {
        add(issues, "ACADEMY_LESSON_NOT_AVAILABLE", "The linked Academy lesson is not confirmed available for learners.", "academyLink");
      }
    }
  }

  const evidence = scenario.simulatedEvidence ?? scenario.simulated_evidence;
  validateEvidence(evidence, issues);

  return { valid: issues.length === 0, issues };
}
