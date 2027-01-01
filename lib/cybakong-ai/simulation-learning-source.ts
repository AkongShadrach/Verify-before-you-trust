import type { CoachLearningSource } from "./learning-context-provider";

type QueryResult = { data: unknown; error: unknown };
type SimulationAttemptQuery = PromiseLike<QueryResult> & {
  eq(column: string, value: string): SimulationAttemptQuery;
  limit(count: number): SimulationAttemptQuery;
};

export type SimulationProgressClient = {
  from(table: string): {
    select(columns: string): SimulationAttemptQuery;
  };
};

/**
 * Counts completed public Simulation Lab attempts for the verified UID.
 * Only the minimal completion fields required to establish completion are selected.
 * Scenario answers, selected choices, scoring details and scenario content
 * are never read by this adapter.
 *
 * The adapter is intentionally not wired into the public Coach route pending
 * the separate data-access and release approval gates.
 */
export function createSimulationLearningSource(
  client: SimulationProgressClient,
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
        .from("cybakong_public_simulation_attempts")
        .select("id,status,completed_at")
        .eq("user_id", authenticatedUserId)
        .eq("status", "completed")
        .limit(1001);

      if (result.error) throw new Error("Simulation progress is unavailable");
      if (!Array.isArray(result.data)) throw new Error("Invalid simulation progress response");
      if (result.data.length > 1000) throw new Error("Simulation progress exceeds the supported summary limit");

      for (const value of result.data) {
        if (
          !value ||
          typeof value !== "object" ||
          Array.isArray(value) ||
          (value as Record<string, unknown>).status !== "completed" ||
          typeof (value as Record<string, unknown>).id !== "string" ||
          typeof (value as Record<string, unknown>).completed_at !== "string" ||
          !Number.isFinite(Date.parse((value as Record<string, unknown>).completed_at as string))
        ) {
          throw new Error("Invalid completed simulation record");
        }
      }

      return { simulationCompletedCount: result.data.length };
    },
  };
}
