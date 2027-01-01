import {
  createAcademyLearningSource,
  type AcademyProgressClient,
} from "./academy-learning-source";
import {
  createAssessmentLearningSource,
  type AssessmentProgressClient,
} from "./assessment-learning-source";
import {
  createSimulationLearningSource,
  type SimulationProgressClient,
} from "./simulation-learning-source";
import {
  createPersonalClinicLearningSource,
  type PersonalClinicProgressClient,
} from "./personal-clinic-learning-source";
import {
  loadCoachLearningContext,
  type CoachLearningProviderResult,
} from "./learning-context-provider";

/**
 * Explicitly assembles the four reviewed, ownership-scoped learning sources.
 * The caller must provide a server-side client and the verified UID obtained
 * from requirePublicCybaKongUser(). This factory performs no implicit
 * authentication, database connection, or route integration.
 */
export type CybaKongLearningSourceClients = {
  academy: AcademyProgressClient;
  assessment: AssessmentProgressClient;
  simulation: SimulationProgressClient;
  personalClinic: PersonalClinicProgressClient;
};

export function createCybaKongLearningContextLoader(
  clients: CybaKongLearningSourceClients,
): (verifiedUserId: string) => Promise<CoachLearningProviderResult> {
  const sources = [
    createAcademyLearningSource(clients.academy),
    createAssessmentLearningSource(clients.assessment),
    createSimulationLearningSource(clients.simulation),
    createPersonalClinicLearningSource(clients.personalClinic),
  ] as const;

  return (verifiedUserId: string) =>
    loadCoachLearningContext(verifiedUserId, sources);
}
