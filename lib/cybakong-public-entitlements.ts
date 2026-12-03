import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Resolve Premium access for a public CybaKong learner.
 *
 * The database function is the single source of truth shared by application
 * routes and database-enforced free-tier limits. It is intentionally separate
 * from the Pi UID-based cybakong_pi_subscriptions system.
 */
export async function hasPublicCybaKongPremium(
  client: SupabaseClient,
  userId: string,
  now = new Date(),
): Promise<boolean> {
  if (!userId.trim()) throw new Error("A public CybaKong user ID is required.");

  const nowIso = now.toISOString();
  const { data: expired, error: expiryError } = await client
    .from("cybakong_public_subscriptions")
    .update({ status: "expired", ended_at: nowIso, updated_at: nowIso })
    .eq("user_id", userId)
    .in("status", ["active", "past_due"])
    .lte("current_period_end", nowIso)
    .select("id");

  if (expiryError) throw expiryError;

  if (expired?.length) {
    const { error: eventError } = await client
      .from("cybakong_public_entitlement_events")
      .insert(expired.map((subscription: { id: string }) => ({
        user_id: userId,
        subscription_id: subscription.id,
        event_type: "subscription_expired",
        source: "system",
        details: { expired_at: nowIso },
      })));
    if (eventError) throw eventError;
  }

  const { data, error } = await client.rpc("cybakong_public_user_has_premium", {
    p_user_id: userId,
    p_now: nowIso,
  });

  if (error) throw error;
  if (typeof data !== "boolean") {
    throw new Error("Public CybaKong entitlement returned an invalid response.");
  }
  return data;
}

export type PublicCybaKongToolKey =
  | "scam_analyzer"
  | "url_link_checker"
  | "message_email_analyzer"
  | "crypto_safety_checker"
  | "personal_security_checker";

export type PublicCybaKongToolUsage = {
  allowed: boolean;
  premium: boolean;
  used: number;
  limit: number | null;
  remaining: number | null;
  resetsAt: string;
};

/**
 * Atomically consumes one monthly free use for a public CybaKong tool.
 * Each tool has an independent allowance of three uses per calendar month.
 * Call only after validating the request and immediately before running the
 * analysis, so invalid requests do not consume a learner's allowance.
 */
export async function consumePublicCybaKongToolUsage(
  client: SupabaseClient,
  userId: string,
  featureKey: PublicCybaKongToolKey,
  now = new Date(),
): Promise<PublicCybaKongToolUsage> {
  if (!userId.trim()) throw new Error("A public CybaKong user ID is required.");
  const { data, error } = await client.rpc("consume_cybakong_public_tool_usage", {
    p_user_id: userId,
    p_feature_key: featureKey,
    p_limit: 3,
    p_now: now.toISOString(),
  });
  if (error) throw error;
  if (!data || typeof data !== "object" || typeof data.allowed !== "boolean") {
    throw new Error("Public CybaKong tool usage returned an invalid response.");
  }
  return data as PublicCybaKongToolUsage;
}
