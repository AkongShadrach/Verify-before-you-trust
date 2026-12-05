import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { consumePublicCybaKongToolUsage, hasPublicCybaKongPremium, type PublicCybaKongToolKey } from "@/lib/cybakong-public-entitlements";

export async function authorizePublicCybaKongTool(request: NextRequest, featureKey: PublicCybaKongToolKey) {
  const db = await createSupabaseServerClient();
  const { data: { user }, error } = await db.auth.getUser();
  if (error || !user) return { response: NextResponse.json({ error: "Please sign in to use this CybaKong tool." }, { status: 401, headers: { "Cache-Control": "no-store" } }) };
  try {
    const usage = await consumePublicCybaKongToolUsage(db, user.id, featureKey);
    if (!usage.allowed) return { response: NextResponse.json({ error: "Your three free monthly uses for this tool have been used. Upgrade to CybaKong Premium to continue.", code: "PREMIUM_REQUIRED", used: usage.used, limit: usage.limit, feature: featureKey }, { status: 402, headers: { "Cache-Control": "no-store" } }) };
    return { user, usage };
  } catch (cause) {
    console.error("[CybaKong public tool entitlement]", cause);
    return { response: NextResponse.json({ error: "Tool access could not be checked. Please try again." }, { status: 503, headers: { "Cache-Control": "no-store" } }) };
  }
}
