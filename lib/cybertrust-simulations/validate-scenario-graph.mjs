/**
 * Validate a CyberTrust Simulation Centre scenario graph before preview/publishing.
 *
 * Accepts either normalized objects (type, isEntry, stageId, nextStageId) or
 * rows shaped like the draft database schema (stage_type, is_entry, stage_id,
 * next_stage_id). Database rows must already be scoped to one scenario.
 *
 * This module is pure: it does not query a database, grade answers, assign XP,
 * or replace the separate editorial/evidence-safety review.
 */

/**
 * @typedef {Record<string, any>} RawRow
 * @typedef {{ maxDecisionDepth?: number }} ValidationConfig
 */

/**
 * @param {{ stages: RawRow[], options: RawRow[] }} graph
 * @param {ValidationConfig} [config]
 * @returns {{ valid: boolean, issues: Array<{code:string,message:string,stageId?:string,optionId?:string}> }}
 */
export function validateScenarioGraph(graph, config = {}) {
  const issues = [];
  const add = (code, message, extra = {}) => issues.push({ code, message, ...extra });

  if (!graph || typeof graph !== "object" || !Array.isArray(graph.stages) || !Array.isArray(graph.options)) {
    return { valid: false, issues: [{ code: "INVALID_GRAPH", message: "A graph must contain stages and options arrays." }] };
  }

  const stages = graph.stages.map(row => ({
    id: row?.id,
    type: row?.type ?? row?.stage_type,
    isEntry: row?.isEntry ?? row?.is_entry,
    key: row?.stageKey ?? row?.stage_key,
    prompt: row?.prompt,
  }));
  const options = graph.options.map(row => ({
    id: row?.id,
    stageId: row?.stageId ?? row?.stage_id,
    nextStageId: row?.nextStageId ?? row?.next_stage_id,
    text: row?.text ?? row?.optionText ?? row?.option_text,
    feedback: row?.feedback,
  }));

  if (stages.length === 0) add("NO_STAGES", "A scenario must contain at least one stage.");

  const stageById = new Map();
  const stageKeys = new Set();
  for (const stage of stages) {
    if (!stage || typeof stage.id !== "string" || !stage.id.trim()) {
      add("INVALID_STAGE_ID", "Every stage must have a non-empty string ID.");
      continue;
    }
    if (stageById.has(stage.id)) {
      add("DUPLICATE_STAGE_ID", `Stage ID "${stage.id}" is used more than once.`, { stageId: stage.id });
      continue;
    }
    stageById.set(stage.id, stage);
    if (stage.type !== "decision" && stage.type !== "outcome") {
      add("UNSUPPORTED_STAGE_TYPE", `Stage "${stage.id}" must be a decision or outcome stage.`, { stageId: stage.id });
    }
    if (typeof stage.key !== "string" || !stage.key.trim()) {
      add("MISSING_STAGE_KEY", `Stage "${stage.id}" must have a non-empty stage_key.`, { stageId: stage.id });
    } else if (stageKeys.has(stage.key)) {
      add("DUPLICATE_STAGE_KEY", `Stage key "${stage.key}" is duplicated.`, { stageId: stage.id });
    } else {
      stageKeys.add(stage.key);
    }
    if (typeof stage.prompt !== "string" || !stage.prompt.trim()) {
      add("MISSING_STAGE_PROMPT", `Stage "${stage.id}" must have a learner-facing prompt.`, { stageId: stage.id });
    }
  }

  const entries = stages.filter(stage => stage && stage.isEntry === true);
  if (entries.length !== 1) add("ENTRY_STAGE_COUNT", `A scenario must have exactly one entry stage; found ${entries.length}.`);
  const entry = entries.length === 1 ? entries[0] : null;

  const optionIds = new Set();
  const optionsByStage = new Map();
  for (const option of options) {
    if (!option || typeof option.id !== "string" || !option.id.trim()) {
      add("INVALID_OPTION_ID", "Every option must have a non-empty string ID.");
      continue;
    }
    if (optionIds.has(option.id)) {
      add("DUPLICATE_OPTION_ID", `Option ID "${option.id}" is used more than once.`, { optionId: option.id });
      continue;
    }
    optionIds.add(option.id);
    if (!stageById.has(option.stageId)) {
      add("UNKNOWN_OPTION_STAGE", `Option "${option.id}" references an unknown source stage.`, { optionId: option.id });
      continue;
    }
    const list = optionsByStage.get(option.stageId) ?? [];
    list.push(option);
    optionsByStage.set(option.stageId, list);
    if (option.nextStageId == null || option.nextStageId === "") {
      add("MISSING_NEXT_STAGE", `Option "${option.id}" must lead to another stage in V1.`, { optionId: option.id });
    } else if (!stageById.has(option.nextStageId)) {
      add("UNKNOWN_NEXT_STAGE", `Option "${option.id}" references an unknown destination stage.`, { optionId: option.id });
    }
    if (typeof option.text !== "string" || !option.text.trim()) {
      add("MISSING_OPTION_TEXT", `Option "${option.id}" must have learner-facing text.`, { optionId: option.id });
    }
    if (typeof option.feedback !== "string" || !option.feedback.trim()) {
      add("MISSING_OPTION_FEEDBACK", `Option "${option.id}" must have learner-facing feedback.`, { optionId: option.id });
    }
  }

  for (const stage of stages) {
    if (!stage || typeof stage.id !== "string" || stageById.get(stage.id) !== stage) continue;
    const outgoing = optionsByStage.get(stage.id) ?? [];
    if (stage.type === "decision") {
      if (outgoing.length < 2) add("INSUFFICIENT_DECISION_OPTIONS", `Decision stage "${stage.id}" must have at least two options.`, { stageId: stage.id });
      const normalizedTexts = new Set();
      for (const option of outgoing) {
        if (typeof option.text !== "string" || !option.text.trim()) continue;
        const normalized = option.text.trim().toLocaleLowerCase("en");
        if (normalizedTexts.has(normalized)) {
          add("DUPLICATE_OPTION_TEXT", `Decision stage "${stage.id}" contains duplicate option text.`, { stageId: stage.id, optionId: option.id });
        }
        normalizedTexts.add(normalized);
      }
    }
    if (stage.type === "outcome" && outgoing.length > 0) {
      add("OUTCOME_HAS_OPTIONS", `Outcome stage "${stage.id}" cannot have outgoing options.`, { stageId: stage.id });
    }
  }

  if (entry && stageById.has(entry.id)) {
    const visiting = new Set();
    const visited = new Set();
    const depthLimit = config.maxDecisionDepth;
    const walk = (stageId, decisionDepth) => {
      if (visiting.has(stageId)) {
        add("CYCLE_DETECTED", `A cycle reaches stage "${stageId}".`, { stageId });
        return;
      }
      // Reachability is global, but depth validation is path-specific.
      // Do not skip a stage reached by another path: that path may exceed the
      // configured decision depth even when an earlier route did not.
      const stage = stageById.get(stageId);
      if (!stage) return;
      visiting.add(stageId);
      visited.add(stageId);
      const nextDepth = decisionDepth + (stage.type === "decision" ? 1 : 0);
      if (Number.isInteger(depthLimit) && depthLimit >= 0 && nextDepth > depthLimit) {
        add("MAX_DECISION_DEPTH_EXCEEDED", `A path exceeds the configured maximum of ${depthLimit} decision stages.`, { stageId });
      }
      if (stage.type === "outcome") {
        visiting.delete(stageId);
        return;
      }
      const outgoing = optionsByStage.get(stageId) ?? [];
      if (outgoing.length === 0) add("PATH_DOES_NOT_REACH_OUTCOME", `Decision stage "${stageId}" has no path to an outcome.`, { stageId });
      for (const option of outgoing) {
        if (option.nextStageId && stageById.has(option.nextStageId)) {
          if (visiting.has(option.nextStageId)) {
            add("CYCLE_DETECTED", `Option "${option.id}" creates a cycle.`, { stageId, optionId: option.id });
          } else {
            walk(option.nextStageId, nextDepth);
          }
        }
      }
      visiting.delete(stageId);
    };
    walk(entry.id, 0);
    for (const stage of stages) {
      if (stage && typeof stage.id === "string" && stageById.has(stage.id) && !visited.has(stage.id)) {
        add("UNREACHABLE_STAGE", `Stage "${stage.id}" cannot be reached from the entry stage.`, { stageId: stage.id });
      }
    }
  }
  return { valid: issues.length === 0, issues };
}
