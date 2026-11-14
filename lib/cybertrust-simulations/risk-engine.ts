/**
 * Shared CyberTrust simulation risk calculation.
 * Risk follows the learner's decision path; outcome-stage scores are legacy
 * authoring metadata and must never overwrite the calculated path score.
 */
export const SIMULATION_STARTING_RISK = 30;

export function clampSimulationRisk(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function applySimulationRiskDelta(currentRisk: number, riskDelta: number): number {
  return clampSimulationRisk(currentRisk + riskDelta);
}
