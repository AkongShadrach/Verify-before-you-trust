import { createClient } from "@supabase/supabase-js";
import {
  createCybaKongLearningContextLoader,
  type CybaKongLearningSourceClients,
} from "./learning-context-sources";
import type { CoachLearningProviderResult } from "./learning-context-provider";

const DEVELOPMENT_PROJECT_REF = "thoewxsbkefcrrczqtua";

function unavailable(): CoachLearningProviderResult {
  return {
    status: "unavailable",
    context: { version: "learning-summary-v1", status: "unavailable", signals: null },
  };
}

/**
 * Server-only, opt-in learner context loader.
 *
 * It deliberately accepts credentials only for the dedicated development
 * Supabase project. It never falls back to public or production credentials,
 * production credentials, or the signed-in browser client. Enable it only
 * after the development project's reviewed tables are present.
 */
export async function loadDevelopmentCoachLearningContext(
  verifiedUserId: string,
): Promise<CoachLearningProviderResult> {
  if (
    process.env.VERCEL_ENV === "production" ||
    process.env.CYBAKONG_AI_LEARNING_CONTEXT_ENABLED !== "true" ||
    typeof verifiedUserId !== "string" ||
    verifiedUserId.trim().length < 8 ||
    verifiedUserId.length > 128
  ) {
    return unavailable();
  }

  const url = process.env.CYBAKONG_AI_SUPABASE_URL;
  const serviceRoleKey = process.env.CYBAKONG_AI_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) return unavailable();

  try {
    const parsed = new URL(url);
    if (
      parsed.origin !== `https://${DEVELOPMENT_PROJECT_REF}.supabase.co` ||
      parsed.pathname !== "/" ||
      parsed.search !== "" ||
      parsed.hash !== "" ||
      parsed.username !== "" ||
      parsed.password !== ""
    ) {
      return unavailable();
    }

    const client = createClient(url, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    });

    const sources = createCybaKongLearningContextLoader(
      client as unknown as CybaKongLearningSourceClients,
    );
    return await sources(verifiedUserId);
  } catch {
    return unavailable();
  }
}
