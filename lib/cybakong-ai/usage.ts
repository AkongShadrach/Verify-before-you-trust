import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

const FREE_MONTHLY_LIMIT = 10;
const PREMIUM_MONTHLY_LIMIT = 100;

function createPrimaryAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CYBAKONG_AI_ENTITLEMENTS_NOT_CONFIGURED");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

function createUsageAdminClient() {
  const url = process.env.CYBAKONG_AI_USAGE_SUPABASE_URL;
  const key = process.env.CYBAKONG_AI_USAGE_SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CYBAKONG_AI_USAGE_NOT_CONFIGURED");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

export type CybaKongAiUsageSnapshot = {
  allowed: boolean;
  premium: boolean;
  used: number;
  limit: number;
  remaining: number;
  resetsAt: string;
};

export type CybaKongAiReservation = {
  id: string;
  userId: string;
  usage: CybaKongAiUsageSnapshot;
};

function parseSnapshot(value: unknown, premium: boolean): CybaKongAiUsageSnapshot {
  if (!value || typeof value !== "object") throw new Error("CYBAKONG_AI_USAGE_INVALID_RESPONSE");
  const row = value as Record<string, unknown>;
  if (
    typeof row.allowed !== "boolean" ||
    typeof row.used !== "number" ||
    typeof row.limit !== "number" ||
    typeof row.remaining !== "number" ||
    typeof row.resetsAt !== "string"
  ) throw new Error("CYBAKONG_AI_USAGE_INVALID_RESPONSE");

  return {
    allowed: row.allowed,
    premium,
    used: row.used,
    limit: row.limit,
    remaining: row.remaining,
    resetsAt: row.resetsAt,
  };
}

/**
 * Resolve entitlement on the server and reserve one monthly Coach request.
 * The RPC is service-role-only and performs the quota check transactionally.
 */
export async function reserveCybaKongAiCoachUse(userId: string): Promise<CybaKongAiReservation> {
  if (!userId.trim()) throw new Error("CYBAKONG_AUTH_REQUIRED");

  const entitlementClient = createPrimaryAdminClient();
  const usageClient = createUsageAdminClient();
  const premium = await hasPublicCybaKongPremium(entitlementClient, userId);
  const plan = premium ? "premium" : "free";
  const limit = premium ? PREMIUM_MONTHLY_LIMIT : FREE_MONTHLY_LIMIT;
  const reservationId = randomUUID();

  const { data, error } = await usageClient.rpc("reserve_cybakong_ai_coach_usage", {
    p_user_id: userId,
    p_reservation_id: reservationId,
    p_plan: plan,
    p_monthly_limit: limit,
    p_now: new Date().toISOString(),
  });

  if (error) throw new Error("CYBAKONG_AI_USAGE_RESERVATION_FAILED");

  const usage = parseSnapshot(data, premium);
  if (!usage.allowed) {
    const error = new Error("CYBAKONG_AI_MONTHLY_LIMIT_REACHED");
    Object.assign(error, { usage });
    throw error;
  }

  return { id: reservationId, userId, usage };
}

/** Finalization is idempotent; the database records actual provider token usage. */
export async function finalizeCybaKongAiCoachUse(
  reservation: CybaKongAiReservation,
  tokens: { input: number; output: number; model: string; providerRequestId: string | null },
): Promise<void> {
  const usageClient = createUsageAdminClient();
  const { error } = await usageClient.rpc("finalize_cybakong_ai_coach_usage", {
    p_reservation_id: reservation.id,
    p_input_tokens: Math.max(0, Math.floor(tokens.input)),
    p_output_tokens: Math.max(0, Math.floor(tokens.output)),
    p_model: tokens.model.slice(0, 120),
    p_provider_request_id: tokens.providerRequestId,
    p_now: new Date().toISOString(),
  });
  if (error) throw new Error("CYBAKONG_AI_USAGE_FINALIZATION_FAILED");
}


/** Persist an ambiguous or successful provider outcome for later reconciliation. */
export async function recordCybaKongAiProviderOutcome(
  reservation: CybaKongAiReservation,
  outcome: "succeeded" | "unknown",
  details: { providerRequestId: string | null; errorCode?: string | null; inputTokens?: number; outputTokens?: number; model?: string },
): Promise<void> {
  const usageClient = createUsageAdminClient();
  const { error } = await usageClient.rpc("record_cybakong_ai_coach_provider_outcome", {
    p_reservation_id: reservation.id,
    p_provider_outcome: outcome,
    p_provider_request_id: details.providerRequestId,
    p_provider_error_code: details.errorCode ?? null,
    p_now: new Date().toISOString(),
    p_input_tokens: details.inputTokens ?? null,
    p_output_tokens: details.outputTokens ?? null,
    p_model: details.model?.slice(0, 120) ?? null,
  });
  if (error) throw new Error("CYBAKONG_AI_PROVIDER_OUTCOME_RECORD_FAILED");
}

/** Release only when the caller has proved the provider was never invoked. Ambiguous outcomes stay reserved for reconciliation. */
export async function releaseCybaKongAiCoachUse(
  reservation: CybaKongAiReservation,
): Promise<void> {
  const usageClient = createUsageAdminClient();
  const { error } = await usageClient.rpc("release_cybakong_ai_coach_usage", {
    p_reservation_id: reservation.id,
    p_now: new Date().toISOString(),
  });
  if (error) throw new Error("CYBAKONG_AI_USAGE_RELEASE_FAILED");
}
