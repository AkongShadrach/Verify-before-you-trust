/**
 * Authoring-time model for the dedicated CyberTrust Simulation Centre.
 * Field names intentionally mirror the reviewed schema draft where practical.
 * Never send answer-key fields to learner-facing preview/API payloads.
 */
export type CyberTrustScenarioDifficulty = "beginner" | "intermediate" | "advanced";
export type CyberTrustScenarioStageType = "decision" | "outcome";

export type CyberTrustScenarioDraft = {
  id?: string;
  categoryId: string;
  slug: string;
  title: string;
  summary: string;
  scenarioBrief: string;
  learnerContext?: string | null;
  difficulty: CyberTrustScenarioDifficulty;
  estimatedMinutes?: number | null;
  learningObjectives: string[];
  moduleSlug?: string | null;
  lessonId?: string | null;
  xpReward?: number | null;
  stages: CyberTrustScenarioStageDraft[];
  evidencePrompts: CyberTrustEvidencePromptDraft[];
};

export type CyberTrustScenarioStageDraft = {
  id: string;
  stageKey: string;
  type: CyberTrustScenarioStageType;
  title?: string | null;
  prompt: string;
  isEntry: boolean;
  stageOrder: number;
  options: CyberTrustScenarioOptionDraft[];
  /** Legacy authored outcome score retained for compatibility; runtime risk is calculated from the learner decision path. */
  riskOutcomeScore?: number | null;
};

export type CyberTrustScenarioOptionDraft = {
  id: string;
  optionKey: string;
  optionText: string;
  feedback: string;
  consequence?: string | null;
  nextStageId: string | null;
  sortOrder: number;
  /** Authoring-only fields. Never expose these before a learner submits. */
  isCorrect: boolean;
  /** Optional authored change to simulated threat risk after this choice. */
  riskDelta?: number;
};

export type CyberTrustEvidencePromptDraft = {
  id: string;
  promptTitle: string;
  instructions: string;
  simulatedEvidence: Array<{
    label: string;
    simulated: true;
    content?: string;
    filename?: string;
  }>;
  analysisQuestions?: Array<{
    id: string;
    question: string;
    options: Array<{ id: string; text: string }>;
    correctOptionId: string;
    explanation: string;
  }>;
};

export type CyberTrustScenarioPreviewStage = {
  id: string;
  type: CyberTrustScenarioStageType;
  title: string | null;
  prompt: string;
  options: Array<{ id: string; text: string; nextStageId: string | null; riskDelta: number }>;
  /** Legacy display metadata only; never overrides the shared decision-path risk calculation. */
  riskOutcomeScore: number | null;
};

/** Allow-listed learner-style projection: deliberately omits correctness, feedback and consequences. */
export function toScenarioPreviewStages(
  stages: CyberTrustScenarioStageDraft[],
): CyberTrustScenarioPreviewStage[] {
  return stages.map((stage) => ({
    id: stage.id,
    type: stage.type,
    title: stage.title ?? null,
    prompt: stage.prompt,
    riskOutcomeScore: stage.type === "outcome" && typeof stage.riskOutcomeScore === "number" && Number.isFinite(stage.riskOutcomeScore)
      ? Math.max(0, Math.min(100, stage.riskOutcomeScore))
      : null,
    options: stage.options
      .slice()
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((option) => ({
        id: option.id,
        text: option.optionText,
        nextStageId: option.nextStageId,
        riskDelta: option.riskDelta ?? (option.isCorrect ? -12 : 18),
      })),
  }));
}
