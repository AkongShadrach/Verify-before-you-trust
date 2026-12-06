import { isIP } from "node:net";
import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, readPiSession } from "@/lib/pi/session";
import { analyzeUrlStructure } from "@/lib/verification/structural";
import { beginSecurityToolCheck, finishSecurityToolCheck } from "@/lib/pi/security-tool-usage";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

export const runtime = "nodejs";

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 10;
const MAX_URL_LENGTH = 2048;
const requestLog = new Map<string, number[]>();

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function isPrivateOrReservedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) return true;

  if (isIP(host) === 4) {
    const [a, b, c] = host.split(".").map(Number);
    return a === 0 || a === 10 || a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && (b === 0 || b === 168)) ||
      (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
      (a === 203 && b === 0 && c === 113) || a >= 224;
  }

  if (isIP(host) === 6) {
    const mappedIpv4 = host.match(/(?:^|:)ffff:(\d+\.\d+\.\d+\.\d+)$/)?.[1];
    if (mappedIpv4) return isPrivateOrReservedHost(mappedIpv4);
    const first = Number.parseInt(host.split(":")[0] || "0", 16);
    return host === "::" || host === "::1" ||
      (first >= 0xfc00 && first <= 0xfdff) ||
      (first >= 0xfe80 && first <= 0xfebf) ||
      (first >= 0xff00 && first <= 0xffff) ||
      host.startsWith("2001:db8:");
  }

  return false;
}

function isRateLimited(uid: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(uid) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    requestLog.set(uid, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(uid, recent);
  if (requestLog.size > 5000) {
    for (const [key, times] of requestLog) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) requestLog.delete(key);
    }
  }
  return false;
}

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
      console.error("[CybaKong public Premium] URL tool entitlement check failed:", cause);
      return json({ error: "Your Premium access could not be verified. Please try again." }, 503);
    }
  }
  if (!publicPremium && !session) return json({ error: "Please sign in to use the URL & Link Checker." }, 401);
  const identity = publicPremium && user ? user.id : session!.uid;
  if (isRateLimited(identity)) {
    return NextResponse.json(
      { error: "You've reached the current link-check limit. Please wait a minute and try again." },
      { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": "60" } },
    );
  }

  try {
    const body = await request.json();
    const input = typeof body?.url === "string" ? body.url.trim() : "";
    if (!input) return json({ error: "Enter a website address or link to check." }, 400);
    if (input.length > MAX_URL_LENGTH) return json({ error: "The link is too long to check. Please keep it under 2,048 characters." }, 413);

    const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(input);
    if (hasScheme && !/^https?:\/\//i.test(input)) {
      return json({ error: "Only HTTP and HTTPS website links can be checked." }, 400);
    }

    const normalized = /^https?:\/\//i.test(input) ? input : "https://" + input;
    const parsed = new URL(normalized);
    if (!parsed.hostname || isPrivateOrReservedHost(parsed.hostname)) {
      return json({ error: "Private, local, loopback or reserved network addresses cannot be checked." }, 400);
    }

    const usageCheck = publicPremium ? null : await beginSecurityToolCheck(session!.uid, "url_link_checker");
    if (usageCheck && !usageCheck.reservation.allowed) {
      const exhausted = usageCheck.reservation.reason === "allowance_exhausted";
      return json({
        error: exhausted ? "You have used your three free security tool checks for this month. Upgrade to Premium to continue using the security tools." : "A security check is already being prepared. Please wait and try again.",
        code: exhausted ? "PREMIUM_REQUIRED" : "USAGE_IN_PROGRESS",
        used: usageCheck.reservation.used,
        limit: usageCheck.reservation.limit,
        feature: "security_tool_checks",
      }, exhausted ? 402 : 409);
    }
    try {
      const result = await analyzeUrlStructure(input);
      if (usageCheck) await finishSecurityToolCheck(usageCheck, "consume");
      return json(result);
    } catch (cause) {
      if (usageCheck) await finishSecurityToolCheck(usageCheck, "release");
      throw cause;
    }
  } catch {
    return json({ error: "We could not interpret that value as a valid website link. Check it and try again." }, 400);
  }
}
