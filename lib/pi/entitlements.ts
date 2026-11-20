import type { SupabaseClient } from "@supabase/supabase-js";

export type CybaKongPlan = "free" | "premium";
export type CybaKongFeature =
  | "academy_modules"
  | "simulation_scenarios"
  | "assessment_attempts"
  | "personal_clinic_domains"
  | "business_clinic_assessments"
  | "security_tool_checks"
  | "adventure_missions"
  | "competition_participation"
  | "community_participation"
  | "consultancy_requests"
  | "activity_history";

export type FeatureDecision = {
  plan: CybaKongPlan;
  allowed: boolean;
  limit: number | null;
  used: number;
  remaining: number | null;
  reason: "premium" | "within_free_allowance" | "free_allowance_exhausted";
};

export type CybaKongEntitlement = {
  plan: CybaKongPlan;
  subscription: {
    id: string;
    planKey: "premium_monthly" | "premium_annual";
    startsAt: string;
    expiresAt: string;
  } | null;
};

export const CYBAKONG_FREE_LIMITS: Record<CybaKongFeature, number> = {
  academy_modules: 1,
  simulation_scenarios: 2,
  assessment_attempts: 2,
  personal_clinic_domains: 2,
  business_clinic_assessments: 1,
  security_tool_checks: 3,
  adventure_missions: 1,
  competition_participation: 2,
  community_participation: 3,
  consultancy_requests: 1,
  activity_history: 10,
};

export async function getCybaKongEntitlement(
  client: SupabaseClient,
  piUid: string,
  now = new Date(),
): Promise<CybaKongEntitlement> {
  const { data, error } = await client
    .from("cybakong_pi_subscriptions")
    .select("id,plan_key,starts_at,expires_at")
    .eq("pi_uid", piUid)
    .eq("status", "active")
    .lte("starts_at", now.toISOString())
    .gt("expires_at", now.toISOString())
    .order("expires_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;

  if (!data) return { plan: "free", subscription: null };

  return {
    plan: "premium",
    subscription: {
      id: data.id,
      planKey: data.plan_key,
      startsAt: data.starts_at,
      expiresAt: data.expires_at,
    },
  };
}

export function decideFeatureAccess(
  plan: CybaKongPlan,
  feature: CybaKongFeature,
  used: number,
  alreadyConsumed = false,
): FeatureDecision {
  const safeUsed = Number.isFinite(used) ? Math.max(0, Math.floor(used)) : 0;

  if (plan === "premium") {
    return {
      plan,
      allowed: true,
      limit: null,
      used: safeUsed,
      remaining: null,
      reason: "premium",
    };
  }

  const limit = CYBAKONG_FREE_LIMITS[feature];
  const allowed = alreadyConsumed || safeUsed < limit;
  return {
    plan,
    allowed,
    limit,
    used: safeUsed,
    remaining: Math.max(0, limit - safeUsed),
    reason: allowed ? "within_free_allowance" : "free_allowance_exhausted",
  };
}
