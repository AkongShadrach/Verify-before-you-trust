import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") return fail("Sign in with Pi again before continuing.", 401);
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return fail("Your CybaKong session has expired. Sign in again.", 401);

  const input = await request.json().catch(() => null) as { accessToken?: unknown } | null;
  if (!input || typeof input.accessToken !== "string" || input.accessToken.length < 20 || input.accessToken.length > 4096) {
    return fail("A valid Pi access token is required.", 400);
  }

  try {
    const piResponse = await fetch("https://api.minepi.com/v2/me", {
      method: "GET",
      headers: { Authorization: `Bearer ${input.accessToken}`, Accept: "application/json" },
      cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    if (!piResponse.ok) return fail(piResponse.status === 401 ? "Pi could not verify this authorization. Please try again." : "Pi identity verification is temporarily unavailable.", piResponse.status === 401 ? 401 : 502);
    const user = await piResponse.json() as { uid?: unknown; username?: unknown; wallet_address?: unknown };
    if (user.uid !== session.uid) return fail("The Pi account returned by Pi does not match your signed-in CybaKong account.", 403);
    if (typeof user.wallet_address !== "string" || !/^G[A-Z2-7]{55}$/.test(user.wallet_address)) {
      return fail("Pi verified your identity, but did not return a wallet address. The wallet_address permission may not have been granted. No payment was made.", 403);
    }

    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) return fail("CybaKong verification storage is not configured.", 503);
    const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
    const { error } = await db.from("cybertrust_pi_profiles").update({ updated_at: new Date().toISOString() }).eq("pi_uid", session.uid);
    if (error) {
      console.error("[CybaKong Wallet Verification] Profile update failed:", error.message);
      return fail("Pi confirmed wallet access, but CybaKong could not update your verification record. Please contact support.", 503);
    }
    return NextResponse.json({
      verified: true,
      walletAddress: user.wallet_address,
      message: "Pi confirmed wallet-address access for this app. No payment was made.",
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[CybaKong Wallet Verification] Failed:", error instanceof Error ? error.message : "unknown");
    return fail("Wallet verification could not be completed. No payment was made.", 503);
  }
}
