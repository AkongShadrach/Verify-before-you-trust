import {
  normaliseCoachLearningContext,
  type CoachLearningContextResult,
} from "./user-context";

export type CoachLearningSource = {
  /**
   * Implementations MUST apply .eq("user_id", authenticatedUserId) in the
   * source query itself. Do not fetch a shared table and filter afterwards.
   * Return only aggregate values, never raw attempts or answers.
   */
  getOwnedSummary(authenticatedUserId: string): Promise<unknown>;
};

export type CoachLearningProviderResult = {
  status: "available" | "unavailable";
  context: CoachLearningContextResult;
};

/**
 * Server-only orchestration boundary. The caller must pass the UID returned
 * by requirePublicCybaKongUser(); never accept a UID from request JSON.
 *
 * No default database client is created here. Source implementations are
 * injected only after their table ownership filters and access model have
 * been reviewed. This keeps production data access opt-in and auditable.
 */
export async function loadCoachLearningContext(
  authenticatedUserId: string,
  sources: readonly CoachLearningSource[],
): Promise<CoachLearningProviderResult> {
  if (
    typeof authenticatedUserId !== "string" ||
    authenticatedUserId.trim().length < 8 ||
    authenticatedUserId.length > 128 ||
    !Array.isArray(sources) ||
    sources.length === 0 ||
    sources.length > 4 ||
    sources.some((source) => !source || typeof source.getOwnedSummary !== "function")
  ) {
    return {
      status: "unavailable",
      context: { version: "learning-summary-v1", status: "unavailable", signals: null },
    };
  }

  try {
    // Every source receives the verified session UID. Fail closed if any
    // configured source fails; never construct a partial, misleading profile.
    const summaries = await Promise.all(
      sources.map((source) => source.getOwnedSummary(authenticatedUserId)),
    );
    const merged: Record<string, unknown> = {};
    for (const summary of summaries) {
      if (!summary || typeof summary !== "object" || Array.isArray(summary)) {
        throw new Error("Invalid learning source summary");
      }
      const record = summary as Record<string, unknown>;
      for (const [key, value] of Object.entries(record)) {
        if (Object.prototype.hasOwnProperty.call(merged, key)) {
          throw new Error("Conflicting learning source signal");
        }
        merged[key] = value;
      }
    }

    const context = normaliseCoachLearningContext(merged);
    return { status: context.status, context };
  } catch {
    return {
      status: "unavailable",
      context: { version: "learning-summary-v1", status: "unavailable", signals: null },
    };
  }
}
