import type { SupabaseClient } from "@supabase/supabase-js";
import {
  decideFeatureAccess,
  getCybaKongEntitlement,
  type CybaKongFeature,
  type FeatureDecision,
} from "@/lib/pi/entitlements";

export type CybaKongUsageSnapshot = {
  academyModulesCompleted: number;
  completedSimulationIds: string[];
  submittedAssessmentAttempts: number;
  personalClinicDomainIds: string[];
  hasFullPersonalAssessment: boolean;
  businessClinicAssessmentsCompleted: number;
  securityToolChecksThisMonth: number;
  completedAdventureMissionIds: string[];
  activityRecords: number;
};

export type CybaKongAccessSnapshot = {
  plan: "free" | "premium";
  subscription: Awaited<ReturnType<typeof getCybaKongEntitlement>>["subscription"];
  usage: CybaKongUsageSnapshot;
  access: Record<CybaKongFeature, FeatureDecision>;
};

function uniqueStrings(values: Array<string | null | undefined>): string[] {
  return [...new Set(values.filter((value): value is string =>
    typeof value === "string" && value.length > 0
  ))];
}

function utcMonthKey(now: Date): string {
  return now.toISOString().slice(0, 7);
}

/**
 * Reads usage from the existing learner ledgers. This function is deliberately
 * read-only: opening a feature does not consume an allowance.
 *
 * The caller must still enforce access at the action endpoint. Atomic usage
 * reservations are a separate step and must be implemented before concurrent
 * requests are allowed to consume limited resources.
 */
export async function getCybaKongUsageSnapshot(
  client: SupabaseClient,
  piUid: string,
  now = new Date(),
): Promise<CybaKongUsageSnapshot> {
  const [
    moduleResult,
    simulationResult,
    assessmentResult,
    personalClinicResult,
    businessClinicResult,
    toolUsageResult,
    adventureResult,
    activityResult,
  ] = await Promise.all([
    client.from("cybertrust_pi_lesson_progress")
      .select("module_slug,completed_at")
      .eq("pi_uid", piUid)
      .not("completed_at", "is", null),
    client.from("cybertrust_pi_simulation_attempts")
      .select("scenario_id,scenario_category,status")
      .eq("pi_uid", piUid)
      .eq("status", "completed"),
    client.from("cybertrust_assessment_attempts")
      .select("id", { count: "exact", head: true })
      .eq("pi_uid", piUid)
      .eq("status", "submitted"),
    client.from("cybertrust_pi_personal_security_attempts")
      .select("assessment_scope,domain_id")
      .eq("pi_uid", piUid),
    client.from("cybertrust_pi_business_security_attempts")
      .select("id", { count: "exact", head: true })
      .eq("pi_uid", piUid),
    client.from("cybakong_pi_feature_usage")
      .select("id", { count: "exact", head: true })
      .eq("pi_uid", piUid)
      .eq("feature_key", "security_tool_checks")
      .eq("period_key", utcMonthKey(now))
      .eq("usage_status", "consumed"),
    client.from("cybertrust_pi_simulation_attempts")
      .select("scenario_id,status")
      .eq("pi_uid", piUid)
      .eq("scenario_category", "cybertrust_adventure")
      .eq("status", "completed"),
    client.from("cybertrust_pi_activity")
      .select("id", { count: "exact", head: true })
      .eq("pi_uid", piUid),
  ]);

  const results = [
    moduleResult, simulationResult, assessmentResult, personalClinicResult,
    businessClinicResult, toolUsageResult, adventureResult, activityResult,
  ];
  const failed = results.find((result) => result.error);
  if (failed?.error) throw failed.error;

  const moduleRows = moduleResult.data ?? [];
  const simulationRows = simulationResult.data ?? [];
  const personalRows = personalClinicResult.data ?? [];
  const adventureRows = adventureResult.data ?? [];

  // A full personal clinic assessment covers every domain. Count all domains
  // represented by its saved domain_id list where available; otherwise keep
  // the full assessment identifiable without fabricating individual domains.
  const personalDomainIds = uniqueStrings(personalRows.map((row) => row.domain_id));
  const hasFullPersonalAssessment = personalRows.some((row) => row.assessment_scope === "full");
  const completedSimulationIds = uniqueStrings(
    simulationRows
      .filter((row) => row.scenario_category !== "cybertrust_adventure")
      .map((row) => row.scenario_id),
  );
  const completedAdventureMissionIds = uniqueStrings(
    adventureRows.map((row) => row.scenario_id?.replace(/^adventure:/, "")),
  );

  return {
    academyModulesCompleted: uniqueStrings(moduleRows.map((row) => row.module_slug)).length,
    completedSimulationIds,
    submittedAssessmentAttempts: assessmentResult.count ?? 0,
    personalClinicDomainIds,
    hasFullPersonalAssessment,
    businessClinicAssessmentsCompleted: businessClinicResult.count ?? 0,
    securityToolChecksThisMonth: toolUsageResult.count ?? 0,
    completedAdventureMissionIds,
    activityRecords: activityResult.count ?? 0,
  };
}

export async function getCybaKongAccessSnapshot(
  client: SupabaseClient,
  piUid: string,
  now = new Date(),
): Promise<CybaKongAccessSnapshot> {
  const [entitlement, usage] = await Promise.all([
    getCybaKongEntitlement(client, piUid, now),
    getCybaKongUsageSnapshot(client, piUid, now),
  ]);

  const checks: Array<[CybaKongFeature, number]> = [
    ["academy_modules", usage.academyModulesCompleted],
    ["simulation_scenarios", usage.completedSimulationIds.length],
    ["assessment_attempts", usage.submittedAssessmentAttempts],
    ["personal_clinic_domains", usage.hasFullPersonalAssessment ? 3 : usage.personalClinicDomainIds.length],
    ["business_clinic_assessments", usage.businessClinicAssessmentsCompleted],
    ["security_tool_checks", usage.securityToolChecksThisMonth],
    ["adventure_missions", usage.completedAdventureMissionIds.length],
    ["activity_history", usage.activityRecords],
  ];

  const access = Object.fromEntries(checks.map(([feature, used]) => [
    feature,
    decideFeatureAccess(entitlement.plan, feature, used),
  ])) as Record<CybaKongFeature, FeatureDecision>;

  return {
    plan: entitlement.plan,
    subscription: entitlement.subscription,
    usage,
    access,
  };
}
