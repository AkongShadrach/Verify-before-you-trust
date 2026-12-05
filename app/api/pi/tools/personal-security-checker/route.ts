import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, readPiSession } from "@/lib/pi/session";
import { beginSecurityToolCheck, finishSecurityToolCheck } from "@/lib/pi/security-tool-usage";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return NextResponse.json({ error: "Please sign in with Pi to use the Personal Security Checker." }, { status: 401, headers: { "Cache-Control": "no-store" } });

  let check;
  try {
    check = await beginSecurityToolCheck(session.uid, "personal_security_checker");
    if (!check.reservation.allowed) {
      const exhausted = check.reservation.reason === "allowance_exhausted";
      return NextResponse.json({
        error: exhausted ? "You have used your three free security tool checks for this month. Upgrade to Premium to continue using the security tools." : "A security check is already being prepared. Please wait and try again.",
        code: exhausted ? "PREMIUM_REQUIRED" : "USAGE_IN_PROGRESS",
        used: check.reservation.used,
        limit: check.reservation.limit,
        feature: "security_tool_checks",
      }, { status: exhausted ? 402 : 409, headers: { "Cache-Control": "no-store" } });
    }
    await finishSecurityToolCheck(check, "consume");
    return NextResponse.json({ recorded: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    if (check) await finishSecurityToolCheck(check, "release").catch(() => undefined);
    console.error("[CybaKong Personal Security Checker] Usage recording failed:", cause);
    return NextResponse.json({ error: "Your security check could not be recorded. Please try again." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
