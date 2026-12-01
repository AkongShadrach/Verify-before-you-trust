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

  const input = await request.json().catch(() => null) as {
    accessToken?: unknown;
    sdkWalletAddress?: unknown;
    sdkWalletAddressPresent?: unknown;
    sdkMigratedWalletAddresses?: unknown;
    migratedWalletLookup?: unknown;
    migratedWalletError?: unknown;
  } | null;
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
    const user = await piResponse.json() as {
      app_id?: unknown;
      uid?: unknown;
      username?: unknown;
      wallet_address?: unknown;
      credentials?: {
        scopes?: unknown;
        valid_until?: { timestamp?: unknown; iso8601?: unknown };
      };
    };
    if (user.uid !== session.uid) return fail("The Pi account returned by Pi does not match your signed-in CybaKong account.", 403);
    const isWalletAddress = (value: unknown): value is string => typeof value === "string" && /^G[A-Z2-7]{55}$/.test(value);
    const serverWalletAddress = isWalletAddress(user.wallet_address) ? user.wallet_address : null;
    const sdkWalletAddress = isWalletAddress(input.sdkWalletAddress) ? input.sdkWalletAddress : null;
    const migratedWalletAddresses = Array.isArray(input.sdkMigratedWalletAddresses)
      ? [...new Set(input.sdkMigratedWalletAddresses.filter(isWalletAddress))]
      : [];
    if (serverWalletAddress && sdkWalletAddress && serverWalletAddress !== sdkWalletAddress) {
      return fail("Pi returned different wallet addresses from its SDK and server verification. Please contact support. No payment was made.", 409);
    }
    if (serverWalletAddress && migratedWalletAddresses.length > 0 && !migratedWalletAddresses.includes(serverWalletAddress)) {
      return fail("Pi's server and Wallet module returned different public wallet addresses. No address was saved and no payment was made.", 409);
    }
    if (sdkWalletAddress && migratedWalletAddresses.length > 0 && !migratedWalletAddresses.includes(sdkWalletAddress)) {
      return fail("Pi's authentication and Wallet module returned different public wallet addresses. No address was saved and no payment was made.", 409);
    }
    // The Pioneer uses one wallet identity while switching Pi Wallet between
    // Mainnet and Testnet. If Pi returns multiple distinct migrated keys and
    // neither /me nor authenticate identifies the matching key, do not guess.
    const migratedWalletAddress = migratedWalletAddresses.length === 1 ? migratedWalletAddresses[0] : null;
    const walletAddress = serverWalletAddress || sdkWalletAddress || migratedWalletAddress;
    if (!walletAddress) {
      const sdkHadAddress = input.sdkWalletAddressPresent === true;
      const returnedFields = Object.keys(user).sort().join(", ") || "none";
      const grantedScopes = Array.isArray(user.credentials?.scopes)
        ? user.credentials.scopes.filter((scope): scope is string => typeof scope === "string")
        : [];
      console.warn("[CybaKong Wallet Verification] Wallet scope diagnostic:", {
        sdkAddressPresenceFlagReported: sdkHadAddress,
        platformWalletAddressPresent: Boolean(serverWalletAddress),
        sdkWalletAddressPresent: Boolean(sdkWalletAddress),
        migratedWalletLookup: input.migratedWalletLookup === "available" || input.migratedWalletLookup === "failed" ? input.migratedWalletLookup : "unavailable",
        migratedWalletError: typeof input.migratedWalletError === "string" ? input.migratedWalletError.slice(0, 400) : null,
        migratedWalletAddressCount: migratedWalletAddresses.length,
        platformAppId: typeof user.app_id === "string" ? user.app_id : null,
        walletAddressScopeGranted: grantedScopes.includes("wallet_address"),
        grantedScopes,
        credentialsPresent: Boolean(user.credentials),
        platformResponseFields: returnedFields,
      });
      return NextResponse.json({
        error: "Pi verified your identity, but did not return a wallet address. No payment was made.",
        diagnostic: migratedWalletAddresses.length > 1
          ? "Pi returned multiple distinct migrated public keys, and neither authentication nor /me identified which one to use. No address was selected."
          : input.migratedWalletLookup === "failed"
            ? `The Pi Wallet module lookup failed. ${typeof input.migratedWalletError === "string" && input.migratedWalletError.trim() ? input.migratedWalletError.slice(0, 400) : "Pi did not provide an error message."}`
            : input.migratedWalletLookup === "unavailable"
              ? "This Pi SDK session does not expose getUserMigratedWalletAddresses()."
              : sdkHadAddress
                ? "The Pi SDK reported a wallet address, but Pi's server verification response did not include it. We need to investigate the Pi API response."
                : "Neither the Pi SDK, migrated-wallet lookup, nor Pi's server verification response included a usable wallet address."
      }, { status: 403, headers: { "Cache-Control": "no-store" } });
    }

    const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SECRET_KEY;
    if (!supabaseUrl || !serviceKey) {
      console.error("[CybaKong Wallet Verification] Server database configuration is incomplete.");
      return fail("Pi verified your wallet, but CybaKong could not securely save the confirmation. Please try again later. No payment was made.", 503);
    }

    const db = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    });
    const now = new Date().toISOString();
    const { error: saveError } = await db.from("cybakong_pi_wallet_verifications").upsert({
      pi_uid: session.uid,
      pi_username: typeof user.username === "string" ? user.username : session.username,
      wallet_address: walletAddress,
      granted_scopes: ["username", "wallet_address"],
      verification_status: "verified",
      verified_at: now,
      last_verified_at: now,
      last_error: null,
      updated_at: now,
    }, { onConflict: "pi_uid" });

    if (saveError) {
      console.error("[CybaKong Wallet Verification] Could not persist verified wallet:", saveError.message);
      return fail("Pi verified your wallet, but CybaKong could not save the confirmation. Please try again later. No payment was made.", 503);
    }

    return NextResponse.json({
      verified: true,
      walletAddress,
      verifiedAt: now,
      message: "Pi confirmed wallet-address access and CybaKong saved the verification. No payment was made.",
    }, { headers: { "Cache-Control": "no-store" } });

  } catch (error) {
    console.error("[CybaKong Wallet Verification] Failed:", error instanceof Error ? error.message : "unknown");
    return fail("Wallet verification could not be completed. No payment was made.", 503);
  }
}
