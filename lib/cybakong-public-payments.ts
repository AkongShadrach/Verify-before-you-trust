import { createClient } from "@supabase/supabase-js";

export type PublicPremiumPlan = "premium_monthly" | "premium_annual";
export type PublicPremiumCurrency = "NGN" | "USD";

export const PUBLIC_PREMIUM_PLANS = {
  NGN: {
    premium_monthly: { amountMinor: 300000, interval: "monthly" as const, env: "PAYSTACK_PLAN_NGN_MONTHLY" },
    premium_annual: { amountMinor: 3000000, interval: "annually" as const, env: "PAYSTACK_PLAN_NGN_ANNUAL" },
  },
  USD: {
    premium_monthly: { amountMinor: 300, interval: "monthly" as const, env: "PAYSTACK_PLAN_USD_MONTHLY" },
    premium_annual: { amountMinor: 3000, interval: "annually" as const, env: "PAYSTACK_PLAN_USD_ANNUAL" },
  },
} as const;

export function getBillingAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) throw new Error("PUBLIC_BILLING_STORAGE_NOT_CONFIGURED");
  return createClient(url, secret, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

export function getPaystackSecret() {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) throw new Error("PAYSTACK_NOT_CONFIGURED");
  return secret;
}

export function getPaystackPlanCode(currency: PublicPremiumCurrency, plan: PublicPremiumPlan) {
  const envName = PUBLIC_PREMIUM_PLANS[currency][plan].env;
  // Keep compatibility with the existing NGN test-plan variables already
  // configured on the CybaKong preview project.
  const legacyEnvName = currency === "NGN"
    ? plan === "premium_monthly" ? "PAYSTACK_MONTHLY_PLAN_CODE" : "PAYSTACK_ANNUAL_PLAN_CODE"
    : null;
  const code = process.env[envName] || (legacyEnvName ? process.env[legacyEnvName] : undefined);
  if (!code) throw new Error(`PAYSTACK_PLAN_NOT_CONFIGURED:${envName}`);
  return code;
}

export function createPaymentReference() {
  return `CBK-${Date.now()}-${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
}

export async function paystackRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`https://api.paystack.co${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${getPaystackSecret()}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload?.status) {
    throw new Error(payload?.message || "PAYSTACK_REQUEST_FAILED");
  }
  return payload.data as T;
}

/** Calculate a calendar billing period without JavaScript month-end rollover. */
export function getPublicPremiumPeriodEnd(start: Date, plan: PublicPremiumPlan): Date {
  const end = new Date(start);
  if (plan === "premium_annual") {
    const month = end.getUTCMonth();
    const day = end.getUTCDate();
    end.setUTCDate(1);
    end.setUTCFullYear(end.getUTCFullYear() + 1);
    end.setUTCMonth(month);
    const lastDay = new Date(Date.UTC(end.getUTCFullYear(), month + 1, 0)).getUTCDate();
    end.setUTCDate(Math.min(day, lastDay));
    return end;
  }

  // Paystack bills monthly plans created on days 29–31 on the 28th
  // of subsequent months, so retain day 28 for those start dates.
  const billingDay = Math.min(end.getUTCDate(), 28);
  const nextMonth = end.getUTCMonth() + 1;
  end.setUTCDate(1);
  end.setUTCMonth(nextMonth);
  const lastDay = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 0)).getUTCDate();
  end.setUTCDate(Math.min(billingDay, lastDay));
  return end;
}
