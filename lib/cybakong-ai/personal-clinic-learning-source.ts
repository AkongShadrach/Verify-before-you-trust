import type { CoachLearningSource } from "./learning-context-provider";

type QueryResult = { data: unknown; error: unknown };
type ClinicAssessmentQuery = PromiseLike<QueryResult> & {
  eq(column: string, value: string): ClinicAssessmentQuery;
  order(column: string, options: { ascending: boolean }): ClinicAssessmentQuery;
  limit(count: number): ClinicAssessmentQuery;
};

export type PersonalClinicProgressClient = {
  from(table: string): {
    select(columns: string): ClinicAssessmentQuery;
  };
};

/**
 * Reads only the latest personal Security Clinic risk band for the verified
 * public CybaKong UID. Business assessments and all answer/recommendation
 * content are excluded. The returned risk value is a coarse aggregate signal.
 *
 * Intentionally not wired into the public Coach route pending separate
 * data-access and release approval.
 */
export function createPersonalClinicLearningSource(
  client: PersonalClinicProgressClient,
): CoachLearningSource {
  return {
    async getOwnedSummary(authenticatedUserId: string): Promise<unknown> {
      if (
        typeof authenticatedUserId !== "string" ||
        authenticatedUserId.trim().length < 8 ||
        authenticatedUserId.length > 128
      ) {
        throw new Error("Invalid authenticated CybaKong user");
      }

      const result = await client
        .from("cybakong_public_clinic_assessments")
        .select("assessment_type,risk_level,completed_at")
        .eq("user_id", authenticatedUserId)
        .eq("assessment_type", "personal")
        .order("completed_at", { ascending: false })
        .limit(1);

      if (result.error) throw new Error("Personal Security Clinic progress is unavailable");
      if (!Array.isArray(result.data)) throw new Error("Invalid Personal Security Clinic response");
      if (result.data.length === 0) return {};

      const row = result.data[0] as Record<string, unknown>;
      const allowedRisk = ["low", "moderate", "high", "critical"];
      if (
        !row ||
        typeof row !== "object" ||
        Array.isArray(row) ||
        row.assessment_type !== "personal" ||
        typeof row.risk_level !== "string" ||
        !allowedRisk.includes(row.risk_level) ||
        typeof row.completed_at !== "string" ||
        !Number.isFinite(Date.parse(row.completed_at))
      ) {
        throw new Error("Invalid personal Security Clinic summary");
      }

      return { personalClinicRiskLevel: row.risk_level };
    },
  };
}
