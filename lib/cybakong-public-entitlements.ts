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

  const { data, error } = await client.rpc("cybakong_public_user_has_premium", {
    p_user_id: userId,
    p_now: now.toISOString(),
  });

  if (error) throw error;
  if (typeof data !== "boolean") {
    throw new Error("Public CybaKong entitlement returned an invalid response.");
  }
  return data;
}
