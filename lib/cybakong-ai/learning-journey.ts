import type { CoachCapability } from "./offline-coach";
import type { CoachLearningContextResult } from "./user-context";
import { buildCoachLearningRecommendations } from "./learning-recommendations";
import { buildCoachLearningPath, type CoachLearningPathStage } from "./learning-path";

/**
 * Pure orchestration for a personalised learning journey.
 * The caller supplies an already validated context; this module never fetches
 * learner records or accepts identity from user-controlled input.
 */
export type CoachLearningJourney = {
  status: "available" | "unavailable";
  stages: CoachLearningPathStage[];
};

export function buildCoachLearningJourney(
  capability: CoachCapability,
  context: CoachLearningContextResult,
): CoachLearningJourney {
  if (context.status !== "available" || !context.signals) {
    return { status: "unavailable", stages: [] };
  }

  const recommendations = buildCoachLearningRecommendations(capability, context);
  return {
    status: recommendations.length > 0 ? "available" : "unavailable",
    stages: buildCoachLearningPath(recommendations),
  };
}
