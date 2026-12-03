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
