import { validateScenarioGraph } from "./validate-scenario-graph.mjs";
import { validateScenarioContent } from "./validate-scenario-content.mjs";

/**
 * Run the complete structural publishing-readiness gate for one scenario.
 *
 * The caller must load scenario, category, stages, options and evidence prompts
 * from one consistent, scenario-scoped database snapshot. This function does
 * not publish, write to the database, authorize editors, or replace editorial
 * review. Academy lookup is injected from the current code-defined curriculum.
 *
 * @param {{scenario:Record<string,any>,category:Record<string,any>|null,stages:any[],options:any[],evidencePrompts?:any[]}} input
 * @param {{lookupAcademyLesson?:(moduleSlug:string,lessonId:string)=>any,maxDecisionDepth?:number}} [config]
 */
export function validateScenarioPublishingReadiness(input, config = {}) {
  const issues = [];
  if (!input || typeof input !== "object" || !input.scenario || !Array.isArray(input.stages) || !Array.isArray(input.options)) {
    return {
      ready: false,
      issues: [{ section: "input", code: "INVALID_PUBLISHING_INPUT", message: "Provide a scenario, stages array and options array." }],
      summary: { graphValid: false, contentValid: false, evidencePromptCount: 0 },
    };
  }

  const { scenario, category, stages, options } = input;
  const evidencePrompts = input.evidencePrompts ?? [];
  if (!Array.isArray(evidencePrompts)) {
    issues.push({ section: "evidence", code: "EVIDENCE_PROMPTS_NOT_ARRAY", message: "Evidence prompts must be supplied as an array." });
  }
  if (!category || category.is_active !== true && category.isActive !== true) {
    issues.push({ section: "scenario", code: "CATEGORY_NOT_ACTIVE", message: "The scenario must belong to an active category." });
  }

  const contentEvidence = [];
  if (Array.isArray(evidencePrompts)) {
    evidencePrompts.forEach((prompt, index) => {
      if (!prompt || typeof prompt !== "object") {
        issues.push({ section: "evidence", code: "INVALID_EVIDENCE_PROMPT", message: "Each evidence prompt must be an object.", field: `evidencePrompts[${index}]` });
        return;
      }
      const title = prompt.prompt_title ?? prompt.promptTitle;
      const instructions = prompt.instructions;
      if (typeof title !== "string" || !title.trim()) {
        issues.push({ section: "evidence", code: "EVIDENCE_PROMPT_TITLE_REQUIRED", message: "Every evidence prompt needs a title.", field: `evidencePrompts[${index}].prompt_title` });
      }
      if (typeof instructions !== "string" || !instructions.trim()) {
        issues.push({ section: "evidence", code: "EVIDENCE_PROMPT_INSTRUCTIONS_REQUIRED", message: "Every evidence prompt needs learner-facing instructions.", field: `evidencePrompts[${index}].instructions` });
      }
      const simulated = prompt.simulated_evidence ?? prompt.simulatedEvidence ?? [];
      if (!Array.isArray(simulated)) {
        issues.push({ section: "evidence", code: "EVIDENCE_NOT_ARRAY", message: "Prompt simulated_evidence must be an array.", field: `evidencePrompts[${index}].simulated_evidence` });
      } else {
        simulated.forEach((item, evidenceIndex) => contentEvidence.push({
          ...item,
          label: item?.label ?? item?.title ?? title,
          simulated: item?.simulated === true,
          description: [instructions, item?.description].filter(Boolean).join(" "),
          __sourceField: `evidencePrompts[${index}].simulated_evidence[${evidenceIndex}]`,
        }));
      }
    });
  }

  const graph = validateScenarioGraph({ stages, options }, {
    ...(Number.isInteger(config.maxDecisionDepth) ? { maxDecisionDepth: config.maxDecisionDepth } : {}),
  });
  const content = validateScenarioContent({
    ...scenario,
    simulatedEvidence: contentEvidence,
  }, {
    ...(typeof config.lookupAcademyLesson === "function" ? { lookupAcademyLesson: config.lookupAcademyLesson } : {}),
  });

  graph.issues.forEach(issue => issues.push({ section: "graph", ...issue }));
  content.issues.forEach(issue => issues.push({ section: "content", ...issue }));

  return {
    ready: issues.length === 0,
    issues,
    summary: {
      graphValid: graph.valid,
      contentValid: content.valid,
      stageCount: stages.length,
      optionCount: options.length,
      evidencePromptCount: Array.isArray(evidencePrompts) ? evidencePrompts.length : 0,
      simulatedEvidenceItemCount: contentEvidence.length,
    },
  };
}
