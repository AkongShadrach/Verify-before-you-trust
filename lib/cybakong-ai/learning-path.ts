import type { CoachLearningRecommendation } from "./learning-recommendations";

export type CoachLearningPathStage = {
  order: number;
  activity: "review" | "learn" | "assess" | "practise";
  title: string;
  reason: string;
  destination: CoachLearningRecommendation["destination"];
};

const ACTIVITY_BY_DESTINATION: Record<CoachLearningRecommendation["destination"], CoachLearningPathStage["activity"]> = {
  "/cybakong/security-clinic/personal": "review",
  "/cybakong/academy": "learn",
  "/cybakong/assessment": "assess",
  "/cybakong/simulations": "practise",
};

/**
 * Turns already-validated recommendations into a short ordered pathway.
 * It does not fetch learner data, invent module IDs, or override incident triage.
 */
export function buildCoachLearningPath(
  recommendations: readonly CoachLearningRecommendation[],
): CoachLearningPathStage[] {
  const stages: CoachLearningPathStage[] = [];
  const seen = new Set<CoachLearningRecommendation["destination"]>();

  for (const recommendation of recommendations) {
    if (seen.has(recommendation.destination)) continue;
    seen.add(recommendation.destination);
    stages.push({
      order: stages.length + 1,
      activity: ACTIVITY_BY_DESTINATION[recommendation.destination],
      title: recommendation.title,
      reason: recommendation.reason,
      destination: recommendation.destination,
    });
    if (stages.length === 3) break;
  }

  return stages;
}
