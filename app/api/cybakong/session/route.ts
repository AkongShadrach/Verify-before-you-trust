import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { CYBAKONG_PUBLIC_SESSION_COOKIE, CYBAKONG_PUBLIC_SIGNED_OUT_COOKIE, CYBAKONG_PUBLIC_SESSION_SECONDS, createCybaKongPublicSession } from "@/lib/cybakong-public/session";

export const runtime = "nodejs";

function isPublicCybaKongHost(request: NextRequest) {
  const host = request.nextUrl.hostname.toLowerCase();
  const configured = (process.env.CYBAKONG_PUBLIC_HOST || process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST)?.trim().toLowerCase();
  const isPiHost = host === "pi.verifybeforeyoutrust.com" ||
    host === process.env.PI_APP_HOST?.trim().toLowerCase();
  return !isPiHost && (host.endsWith(".vercel.app") || Boolean(configured && host === configured));
}

function sessionSecret() {
  const secret = process.env.PI_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET_NOT_CONFIGURED");
  return secret;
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
    return noStore({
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

    // Public CybaKong owns this session cookie. Sign-in no longer creates or
    // updates Pi profile/progress rows and never issues a Pi session cookie.
    const response = noStore({ authenticated: true, user: { uid, username } });
    response.cookies.set(CYBAKONG_PUBLIC_SESSION_COOKIE, createCybaKongPublicSession(uid, username), {
      ...cookieOptions(),
      maxAge: CYBAKONG_PUBLIC_SESSION_SECONDS,
    });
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
  return response;
}
