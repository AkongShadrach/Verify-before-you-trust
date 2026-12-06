import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, readPiSession } from "@/lib/pi/session";
import { beginSecurityToolCheck, finishSecurityToolCheck } from "@/lib/pi/security-tool-usage";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  const auth = await createSupabaseServerClient();
  const { data: { user } } = await auth.auth.getUser();
  let publicPremium = false;
  if (user) {
    try {
      const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
      const secret = process.env.SUPABASE_SECRET_KEY;
      if (!url || !secret) throw new Error("Premium access storage is not configured.");
      const admin = (await import("@supabase/supabase-js")).createClient(url, secret, { auth: { autoRefreshToken: false, persistSession: false } });
      publicPremium = await hasPublicCybaKongPremium(admin, user.id);
    } catch (cause) {
      console.error("[CybaKong public Premium] Personal checker entitlement check failed:", cause);
      return NextResponse.json({ error: "Your Premium access could not be verified. Please try again." }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
  }
  if (!publicPremium && !session) return NextResponse.json({ error: "Please sign in to use the Personal Security Checker." }, { status: 401, headers: { "Cache-Control": "no-store" } });

  let check: Awaited<ReturnType<typeof beginSecurityToolCheck>> | null = null;
  try {
    if (!publicPremium) check = await beginSecurityToolCheck(session!.uid, "personal_security_checker");
    if (check && !check.reservation.allowed) {
      const exhausted = check.reservation.reason === "allowance_exhausted";
      return NextResponse.json({
        error: exhausted ? "You have used your three free security tool checks for this month. Upgrade to Premium to continue using the security tools." : "A security check is already being prepared. Please wait and try again.",
        code: exhausted ? "PREMIUM_REQUIRED" : "USAGE_IN_PROGRESS",
        used: check.reservation.used,
        limit: check.reservation.limit,
        feature: "security_tool_checks",
      }, { status: exhausted ? 402 : 409, headers: { "Cache-Control": "no-store" } });
    }
    if (check) await finishSecurityToolCheck(check, "consume");
    return NextResponse.json({ recorded: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    if (check) await finishSecurityToolCheck(check, "release").catch(() => undefined);
    console.error("[CybaKong Personal Security Checker] Usage recording failed:", cause);
    return NextResponse.json({ error: "Your security check could not be recorded. Please try again." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
