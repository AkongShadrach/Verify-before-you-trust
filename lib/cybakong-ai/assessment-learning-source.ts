import type { CoachLearningSource } from "./learning-context-provider";

type AssessmentAttempt = {
  status: string;
  score_percent: number | null;
  submitted_at: string | null;
};

type QueryResult = { data: unknown; error: unknown };
type AttemptQuery = PromiseLike<QueryResult> & {
  eq(column: string, value: string): AttemptQuery;
  order(column: string, options: { ascending: boolean }): AttemptQuery;
  limit(count: number): AttemptQuery;
};

export type AssessmentProgressClient = {
  from(table: string): {
    select(columns: string): AttemptQuery;
  };
};

/**
 * Returns only the latest submitted assessment percentage for the verified
 * public CybaKong UID. It never reads the answer-detail table or returns
 * question-level data. The context normaliser converts the percentage into
 * a coarse performance band before it can enter a Coach prompt.
 *
 * Keep this adapter unwired until the separate data-access/release gate is
 * approved.
 */
export function createAssessmentLearningSource(
  client: AssessmentProgressClient,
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
        .from("cybakong_public_assessment_attempts")
        .select("status,score_percent,submitted_at")
        .eq("user_id", authenticatedUserId)
        .eq("status", "submitted")
        .order("submitted_at", { ascending: false })
        .limit(1);

      if (result.error) throw new Error("Assessment progress is unavailable");
      if (!Array.isArray(result.data)) throw new Error("Invalid assessment progress response");
      if (result.data.length === 0) return {};

      const row = result.data[0] as Record<string, unknown>;
      if (
        !row ||
        typeof row !== "object" ||
        Array.isArray(row) ||
        row.status !== "submitted" ||
        typeof row.score_percent !== "number" ||
        !Number.isFinite(row.score_percent) ||
        row.score_percent < 0 ||
        row.score_percent > 100 ||
        typeof row.submitted_at !== "string" ||
        !Number.isFinite(Date.parse(row.submitted_at))
      ) {
        throw new Error("Invalid submitted assessment summary");
      }

      return { assessmentScorePercent: row.score_percent };
    },
  };
}
