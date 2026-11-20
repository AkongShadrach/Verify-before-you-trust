import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { finalizeCybaKongFeatureUsage, reserveCybaKongFeature, type CybaKongReservation } from "@/lib/pi/entitlement-guard";

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Security tool usage storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

export type SecurityToolCheck = {
  client: ReturnType<typeof admin>;
  resourceKey: string;
  reservation: CybaKongReservation;
};

export async function beginSecurityToolCheck(piUid: string, source: string): Promise<SecurityToolCheck> {
  const client = admin();
  const resourceKey = randomUUID();
  const reservation = await reserveCybaKongFeature(client, {
    piUid,
    feature: "security_tool_checks",
    resourceKey,
    metadata: { source },
  });
  return { client, resourceKey, reservation };
}

export async function finishSecurityToolCheck(
  check: SecurityToolCheck,
  outcome: "consume" | "release" = "consume",
) {
  if (!check.reservation.allowed || check.reservation.plan !== "free" ||
      !check.reservation.reservationRequired || check.reservation.reservationState !== "reserved") return;
  await finalizeCybaKongFeatureUsage(check.client, {
    piUid: check.reservation.feature === "security_tool_checks" ? (await check.client
      .from("cybakong_pi_feature_usage").select("pi_uid")
      .eq("feature_key", "security_tool_checks").eq("resource_key", check.resourceKey)
      .eq("period_key", check.reservation.periodKey).maybeSingle()).data?.pi_uid ?? "" : "",
    feature: "security_tool_checks",
    resourceKey: check.resourceKey,
    periodKey: check.reservation.periodKey,
    outcome,
  });
}
