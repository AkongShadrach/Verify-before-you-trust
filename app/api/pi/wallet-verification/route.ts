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

  const input = await request.json().catch(() => null) as { accessToken?: unknown; sdkWalletAddressPresent?: unknown } | null;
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
      const sdkHadAddress = input.sdkWalletAddressPresent === true;
      const returnedFields = Object.keys(user).sort().join(", ") || "none";
      console.warn("[CybaKong Wallet Verification] Wallet scope diagnostic:", {
        sdkWalletAddressPresent: sdkHadAddress,
        platformWalletAddressPresent: typeof user.wallet_address === "string",
        platformResponseFields: returnedFields,
      });
      return NextResponse.json({
        error: "Pi verified your identity, but did not return a wallet address. No payment was made.",
        diagnostic: sdkHadAddress
          ? "The Pi SDK reported a wallet address, but Pi's server verification response did not include it. We need to investigate the Pi API response."
          : "Neither the Pi SDK nor Pi's server verification response included a wallet address. The wallet_address permission may not be active for this app authorization.",
      }, { status: 403, headers: { "Cache-Control": "no-store" } });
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
