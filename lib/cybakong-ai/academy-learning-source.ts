import type { CoachLearningSource } from "./learning-context-provider";
import { ACADEMY_MODULES } from "@/lib/academy";

type AcademyLessonRow = {
  lesson_id: string;
  module_slug: string;
  status: string;
};

type AcademyProgressQueryResult = {
  data: unknown;
  error: unknown;
};

type AcademyProgressQuery = PromiseLike<AcademyProgressQueryResult> & {
  eq(column: string, value: string): AcademyProgressQuery;
  limit(count: number): AcademyProgressQuery;
};

export type AcademyProgressClient = {
  from(table: string): {
    select(columns: string): AcademyProgressQuery;
  };
};

/**
 * Creates the Academy-only source adapter.
 *
 * The caller must supply a server-side Supabase client. The query is scoped
 * by the verified public CybaKong UID before rows are returned. This adapter
 * returns only the number of fully completed modules; it never forwards
 * lesson IDs, slugs, scores, answers, timestamps, or raw rows to the Coach.
 *
 * It is intentionally not wired into the public Coach route until the
 * separate data-access and release approval gates are satisfied.
 */
export function createAcademyLearningSource(
  client: AcademyProgressClient,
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
        .from("cybakong_public_lesson_progress")
        .select("lesson_id,module_slug,status")
        .eq("user_id", authenticatedUserId)
        .eq("status", "completed")
        .limit(1001);

      if (result.error) throw new Error("Academy progress is unavailable");
      if (!Array.isArray(result.data)) throw new Error("Invalid Academy progress response");
      if (result.data.length > 1000) throw new Error("Academy progress exceeds the supported summary limit");

      const rows = result.data as unknown[];
      const completed = new Set<string>();
      for (const value of rows) {
        if (!value || typeof value !== "object" || Array.isArray(value)) {
          throw new Error("Invalid Academy progress row");
        }
        const row = value as Record<string, unknown>;
        if (
          typeof row.lesson_id !== "string" ||
          typeof row.module_slug !== "string" ||
          typeof row.status !== "string"
        ) {
          throw new Error("Invalid Academy progress row");
        }
        if (row.status === "completed") {
          completed.add(row.module_slug + "::" + row.lesson_id);
        }
      }

      let completedModules = 0;
      for (const module of ACADEMY_MODULES) {
        const aliases = [module.slug, ...module.legacySlugs];
        const allLessonsComplete = module.lessons.length === 6 &&
          module.lessons.every((lesson) =>
            aliases.some((slug) => completed.has(slug + "::" + lesson.id)),
          );
        if (allLessonsComplete) completedModules += 1;
      }

      return { learningCompletedCount: completedModules };
    },
  };
}
