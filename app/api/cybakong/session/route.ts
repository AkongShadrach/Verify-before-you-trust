import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE } from "@/lib/pi/session";
import { CYBAKONG_PUBLIC_SESSION_COOKIE, CYBAKONG_PUBLIC_SIGNED_OUT_COOKIE, CYBAKONG_PUBLIC_SESSION_SECONDS, createCybaKongPublicSession, readCybaKongPublicSession } from "@/lib/cybakong-public/session";

export const runtime = "nodejs";

function isPublicCybaKongHost(request: NextRequest) {
  const host = request.nextUrl.hostname.toLowerCase();
  const configured = (process.env.CYBAKONG_PUBLIC_HOST || process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST)?.trim().toLowerCase();
  const isPiHost = host === "pi.verifybeforeyoutrust.com" ||
    host === "verify-before-you-trust-pi.vercel.app" ||
    host === process.env.PI_APP_HOST?.trim().toLowerCase() ||
    host === process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
  return !isPiHost && ((host === "verifybeforeyoutrust.com" || host === "www.verifybeforeyoutrust.com" || host.endsWith(".vercel.app")) || Boolean(configured && host === configured));
}

function createCompatibleSession(uid: string, username: string) {
  const secret = process.env.PI_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("PI_SESSION_SECRET_NOT_CONFIGURED");
  const payload = { uid, username, exp: Math.floor(Date.now() / 1000) + CYBAKONG_PUBLIC_SESSION_SECONDS };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(encoded).digest("base64url");
  return encoded + "." + signature;
}

function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("PROFILE_STORAGE_NOT_CONFIGURED");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: (process.env.NODE_ENV === "production" ? "none" : "lax") as "none" | "lax",
    path: "/",
  };
}

function noStore(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest) {
  if (!isPublicCybaKongHost(request)) return noStore({ error: "This account method is not available on this host." }, 404);

  try {
    const authClient = await createSupabaseServerClient();
    const { data: { user }, error: authError } = await authClient.auth.getUser();
    if (authError || !user || !user.email) {
      return noStore({ authenticated: false }, 401);
    }

    // The canonical website profile is the source of truth for public
    // CybaKong identity. Do not derive editable profile fields from metadata
    // or from the separate Pi profile tables.
    const { data: profile, error: profileError } = await authClient
      .from("profiles")
      .select("username, display_name, avatar_url, account_status")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError) {
      console.error("[CybaKong public session] Canonical profile read failed:", profileError.message);
      return noStore({ error: "Your account profile could not be loaded." }, 503);
    }
    if (!profile || profile.account_status && profile.account_status !== "active") {
      return noStore({ error: "This account is not currently active." }, 403);
    }

    const username = profile.username || profile.display_name || user.email.split("@")[0] || "CybaKong member";
    const uid = "public:" + user.id;
    const response = noStore({
      authenticated: true,
      user: {
        uid: "public:" + user.id,
        username,
        email: user.email,
        displayName: profile.display_name || username,
        avatarUrl: profile.avatar_url || null,
      },
      profile: {
        username: profile.username || null,
        displayName: profile.display_name || "",
        avatarUrl: profile.avatar_url || null,
      },
    });
    // Existing authenticated users receive the independent public cookie on
    // their next session check, without requiring a fresh login.
    const currentPublicSession = readCybaKongPublicSession(request.cookies.get(CYBAKONG_PUBLIC_SESSION_COOKIE)?.value);
    if (!currentPublicSession || currentPublicSession.uid !== uid) {
      response.cookies.set(CYBAKONG_PUBLIC_SESSION_COOKIE, createCybaKongPublicSession(uid, username), {
        ...cookieOptions(), maxAge: CYBAKONG_PUBLIC_SESSION_SECONDS,
      });
    }
    return response;
  } catch (error) {
    console.error("[CybaKong public session] Profile read failed:", error);
    return noStore({ error: "Your account profile could not be loaded." }, 503);
  }
}

export async function POST(request: NextRequest) {
  if (!isPublicCybaKongHost(request)) return noStore({ error: "This sign-in method is not available on this host." }, 404);
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return noStore({ error: "Request origin was not accepted." }, 403);

  try {
    if (request.headers.get("x-cybakong-explicit-login") !== "1") {
      return noStore({ error: "Please sign in to your email account to start a CybaKong session." }, 403);
    }
    const authClient = await createSupabaseServerClient();
    const { data: { user }, error: authError } = await authClient.auth.getUser();
    if (authError || !user || !user.email) return noStore({ error: "Sign in with your email to continue." }, 401);

    const { data: canonicalProfile, error: canonicalProfileError } = await authClient
      .from("profiles")
      .select("username, display_name, avatar_url, account_status")
      .eq("id", user.id)
      .maybeSingle();
    if (canonicalProfileError || !canonicalProfile ||
        (canonicalProfile.account_status && canonicalProfile.account_status !== "active")) {
      console.error("[CybaKong public session] Canonical profile unavailable:", canonicalProfileError?.message);
      return noStore({ error: "Your shared account profile could not be loaded." }, 503);
    }

    const uid = "public:" + user.id;
    const username = canonicalProfile.username || canonicalProfile.display_name ||
      user.email.split("@")[0] || "CybaKong member";

    // Keep the legacy Pi-compatible identity bridge temporarily because the
    // advanced public Simulation Lab still calls Pi-namespaced APIs. The
    // independent public cookie and dashboard no longer depend on that bridge.
    const admin = getSupabaseAdmin();
    const now = new Date().toISOString();
    const { error: profileError } = await admin.from("cybertrust_pi_profiles").upsert({
      pi_uid: uid, pi_username: username, last_login_at: now, updated_at: now,
    }, { onConflict: "pi_uid" });
    if (profileError) throw profileError;
    const { error: progressError } = await admin.from("cybertrust_pi_progress")
      .upsert({ pi_uid: uid }, { onConflict: "pi_uid", ignoreDuplicates: true });
    if (progressError) throw progressError;

    const response = noStore({ authenticated: true, user: { uid, username } });
    // Independent public session for public dashboard and future public APIs.
    response.cookies.set(CYBAKONG_PUBLIC_SESSION_COOKIE, createCybaKongPublicSession(uid, username), {
      ...cookieOptions(), maxAge: CYBAKONG_PUBLIC_SESSION_SECONDS,
    });
    // Transitional cookie retained solely for the still-shared Simulation Lab.
    response.cookies.set(PI_SESSION_COOKIE, createCompatibleSession(uid, username), {
      ...cookieOptions(), maxAge: CYBAKONG_PUBLIC_SESSION_SECONDS,
    });
    response.cookies.set(PI_SIGNED_OUT_COOKIE, "", { ...cookieOptions(), maxAge: 0, expires: new Date(0) });
    response.cookies.set(CYBAKONG_PUBLIC_SIGNED_OUT_COOKIE, "", {
      ...cookieOptions(),
      maxAge: 0,
      expires: new Date(0),
    });
    return response;
  } catch (error) {
    console.error("[CybaKong public session] Bootstrap failed:", error);
    return noStore({ error: "Public account session could not be created. Check the CybaKong server configuration." }, 503);
  }
}

export async function DELETE(request: NextRequest) {
  if (!isPublicCybaKongHost(request)) return noStore({ error: "This sign-out method is not available on this host." }, 404);
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return noStore({ error: "Request origin was not accepted." }, 403);

  try {
    const authClient = await createSupabaseServerClient();
    await authClient.auth.signOut();
  } catch (error) {
    console.error("[CybaKong public session] Supabase sign-out failed:", error);
  }

  const response = noStore({ authenticated: false, signedOut: true });
  response.cookies.set(CYBAKONG_PUBLIC_SESSION_COOKIE, "", { ...cookieOptions(), maxAge: 0, expires: new Date(0) });
  response.cookies.set(CYBAKONG_PUBLIC_SIGNED_OUT_COOKIE, "1", { ...cookieOptions(), maxAge: 60 * 60 * 24 * 365 });
  response.cookies.set(PI_SESSION_COOKIE, "", { ...cookieOptions(), maxAge: 0, expires: new Date(0) });
  response.cookies.set(PI_SIGNED_OUT_COOKIE, "1", { ...cookieOptions(), maxAge: 60 * 60 * 24 * 365 });
  return response;
}
