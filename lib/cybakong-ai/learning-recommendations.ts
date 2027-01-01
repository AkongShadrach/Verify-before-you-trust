import type { CoachCapability } from "./offline-coach";
import type { CoachLearningContextResult } from "./user-context";

export type CoachLearningRecommendation = {
  title: string;
  reason: string;
  destination: "/cybakong/academy" | "/cybakong/assessment" | "/cybakong/simulations" | "/cybakong/security-clinic/personal";
};

/**
 * Produces optional learning suggestions from bounded aggregate history.
 * These are educational next steps, never a live security verdict and never
 * an override for urgent deterministic incident triage.
 */
export function buildCoachLearningRecommendations(
  capability: CoachCapability,
  context: CoachLearningContextResult,
): CoachLearningRecommendation[] {
  if (
    context.status !== "available" ||
    !context.signals ||
    (capability !== "personal" && capability !== "learn" && capability !== "ask")
  ) return [];

  const signals = context.signals;
  const recommendations: CoachLearningRecommendation[] = [];

  if (signals.personalClinicRiskBand === "high" || signals.personalClinicRiskBand === "critical") {
    recommendations.push({
      title: "Review your Personal Security Clinic guidance",
      reason: "Your latest recorded personal check identified areas worth reviewing. This historical result is not a diagnosis of your current security.",
      destination: "/cybakong/security-clinic/personal",
    });
  }

  if (signals.assessmentScoreBand === "developing") {
    recommendations.push({
      title: "Strengthen the fundamentals",
      reason: "Your latest recorded assessment suggests revisiting foundational safety lessons.",
      destination: "/cybakong/academy",
    });
  }

  if (
    signals.learningCompletedCount !== undefined &&
    signals.learningCompletedCount < 40
  ) {
    recommendations.push({
      title: "Continue the Learning Academy",
      reason: "There are more learning modules available to build your digital-safety knowledge.",
      destination: "/cybakong/academy",
    });
  }

  if (
    signals.simulationCompletedCount !== undefined &&
    signals.simulationCompletedCount < 2
  ) {
    recommendations.push({
      title: "Practise with a security simulation",
      reason: "A guided scenario can help you practise recognising warning signs before facing them in real life.",
      destination: "/cybakong/simulations",
    });
  }

  if (
    signals.assessmentScoreBand === "progressing" &&
    recommendations.length < 3
  ) {
    recommendations.push({
      title: "Check your understanding",
      reason: "A short assessment can help identify which topics deserve another look.",
      destination: "/cybakong/assessment",
    });
  }

  const uniqueRecommendations = recommendations.filter((recommendation, index, all) =>
    all.findIndex((candidate) => candidate.destination === recommendation.destination) === index
  );

  return uniqueRecommendations.slice(0, 3);
}
