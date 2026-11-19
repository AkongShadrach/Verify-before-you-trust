/** Server-authoritative CybaKong Premium prices. Pi payments are one-time purchases. */
export const CYBAKONG_PREMIUM_PLANS = {
  premium_monthly: { amount: 5, durationDays: 30, label: "Monthly Premium" },
  premium_annual: { amount: 50, durationDays: 365, label: "Annual Premium" },
} as const;

export type CybaKongPremiumPlanKey = keyof typeof CYBAKONG_PREMIUM_PLANS;

export function isCybaKongPremiumPlanKey(value: unknown): value is CybaKongPremiumPlanKey {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(CYBAKONG_PREMIUM_PLANS, value);
}
