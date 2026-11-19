import type { SupabaseClient } from "@supabase/supabase-js";
import {
  CYBAKONG_FREE_LIMITS,
  getCybaKongEntitlement,
  type CybaKongFeature,
} from "@/lib/pi/entitlements";

export type CybaKongReservationInput = {
  piUid: string;
  feature: Exclude<CybaKongFeature, "activity_history">;
  resourceKey: string;
  metadata?: Record<string, unknown>;
  now?: Date;
};

export type CybaKongReservation =
  | { allowed: true; plan: "premium"; reservationRequired: false }
  | {
      allowed: true;
      plan: "free";
      reservationRequired: true;
      reservationState: "reserved" | "already_consumed";
      alreadyRecorded: boolean;
      used: number;
      limit: number;
      feature: Exclude<CybaKongFeature, "activity_history">;
      resourceKey: string;
      periodKey: string;
    }
  | {
      allowed: false;
      plan: "free";
      reason: "allowance_exhausted" | "reservation_in_progress";
      used: number;
      limit: number;
    };

type ReservationRpcResult = {
  allowed?: unknown;
  already_recorded?: unknown;
  usage_status?: unknown;
  used?: unknown;
  limit?: unknown;
};

function assertNonEmpty(value: string, label: string): void {
  if (!value.trim()) throw new Error(`CybaKong ${label} is required.`);
}

function periodFor(feature: Exclude<CybaKongFeature, "activity_history">, now: Date): string {
  return feature === "security_tool_checks" ? now.toISOString().slice(0, 7) : "lifetime";
}

/**
 * Checks the current entitlement and atomically reserves a Free allowance.
 * Historical completions must be backfilled before these guards are enabled.
 * A live reservation is reported as in-progress rather than silently treated
 * as a fresh successful reservation, preventing duplicate concurrent actions.
 */
export async function reserveCybaKongFeature(
  client: SupabaseClient,
  input: CybaKongReservationInput,
): Promise<CybaKongReservation> {
  assertNonEmpty(input.piUid, "Pi UID");
  assertNonEmpty(input.resourceKey, "resource key");

  const now = input.now ?? new Date();
  const entitlement = await getCybaKongEntitlement(client, input.piUid, now);
  if (entitlement.plan === "premium") {
    return { allowed: true, plan: "premium", reservationRequired: false };
  }

  const limit = CYBAKONG_FREE_LIMITS[input.feature];
  const periodKey = periodFor(input.feature, now);
  const { data, error } = await client.rpc("cybakong_reserve_feature_usage", {
    p_pi_uid: input.piUid,
    p_feature_key: input.feature,
    p_resource_key: input.resourceKey,
    p_period_key: periodKey,
    p_usage_limit: limit,
    p_metadata: input.metadata ?? {},
  });
  if (error) throw error;

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("CybaKong usage reservation returned an invalid response.");
  }
  const result = data as ReservationRpcResult;
  const used = typeof result.used === "number" && Number.isFinite(result.used)
    ? Math.max(0, Math.floor(result.used))
    : 0;
  const returnedLimit = typeof result.limit === "number" ? result.limit : limit;

  if (result.allowed !== true) {
    return {
      allowed: false,
      plan: "free",
      reason: "allowance_exhausted",
      used,
      limit: returnedLimit,
    };
  }

  if (result.usage_status === "consumed") {
    return {
      allowed: true,
      plan: "free",
      reservationRequired: true,
      reservationState: "already_consumed",
      alreadyRecorded: true,
      used,
      limit: returnedLimit,
      feature: input.feature,
      resourceKey: input.resourceKey,
      periodKey,
    };
  }

  if (result.usage_status !== "reserved") {
    throw new Error("CybaKong usage reservation returned an unknown state.");
  }

  if (result.already_recorded === true) {
    return {
      allowed: false,
      plan: "free",
      reason: "reservation_in_progress",
      used,
      limit: returnedLimit,
    };
  }

  return {
    allowed: true,
    plan: "free",
    reservationRequired: true,
    reservationState: "reserved",
    alreadyRecorded: false,
    used,
    limit: returnedLimit,
    feature: input.feature,
    resourceKey: input.resourceKey,
    periodKey,
  };
}

export async function finalizeCybaKongFeatureUsage(
  client: SupabaseClient,
  input: {
    piUid: string;
    feature: Exclude<CybaKongFeature, "activity_history">;
    resourceKey: string;
    periodKey?: string;
    outcome: "consume" | "release";
  },
): Promise<{ updated: boolean; usageStatus: string | null }> {
  assertNonEmpty(input.piUid, "Pi UID");
  assertNonEmpty(input.resourceKey, "resource key");

  const periodKey = input.periodKey ?? (
    input.feature === "security_tool_checks"
      ? new Date().toISOString().slice(0, 7)
      : "lifetime"
  );

  const { data, error } = await client.rpc("cybakong_finalize_feature_usage", {
    p_pi_uid: input.piUid,
    p_feature_key: input.feature,
    p_resource_key: input.resourceKey,
    p_period_key: periodKey,
    p_outcome: input.outcome,
  });
  if (error) throw error;
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("CybaKong usage finalization returned an invalid response.");
  }

  const result = data as { updated?: unknown; usage_status?: unknown };
  if (result.updated !== true && input.outcome === "consume") {
    // Grandfather an attempt that was already in progress before enforcement
    // was enabled. Completion is authoritative, so its usage must still enter
    // the ledger even when no reservation existed at start time.
    const { error: reconcileError } = await client
      .from("cybakong_pi_feature_usage")
      .upsert({
        pi_uid: input.piUid,
        feature_key: input.feature,
        resource_key: input.resourceKey,
        period_key: periodKey,
        usage_status: "consumed",
        reservation_expires_at: null,
        metadata: { source: "completion_reconciliation", grandfathered_in_progress: true },
        updated_at: new Date().toISOString(),
      }, { onConflict: "pi_uid,feature_key,resource_key,period_key" });
    if (reconcileError) throw reconcileError;
    return { updated: true, usageStatus: "consumed" };
  }

  return {
    updated: result.updated === true,
    usageStatus: typeof result.usage_status === "string" ? result.usage_status : null,
  };
}
