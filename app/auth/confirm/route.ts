import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../lib/supabase-server";

function isTrustedCybaKongHost(request: NextRequest) {
  const host = request.nextUrl.hostname.toLowerCase();
  const configured = process.env.CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
  const isCybaKongVercelPreview =
    /^verify-before-you-trust-cybakong-[a-z0-9-]+\.vercel\.app$/.test(host);

  return host === "cybakong.verifybeforeyoutrust.com" ||
    host === "verify-before-you-trust-cybakong.vercel.app" ||
    isCybaKongVercelPreview ||
    Boolean(configured && host === configured);
}

export async function GET(request: NextRequest) {
  if (!isTrustedCybaKongHost(request)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");
  const code = request.nextUrl.searchParams.get("code");

  // Supabase's custom email hook creates /auth/v1/verify links using
  // token_hash + type. Verify those tokens with verifyOtp; do not expect
  // an OAuth/PKCE "code" from this email-template flow.
  if (tokenHash && type) {
    const allowedTypes = new Set([
      "signup",
      "email",
      "email_change",
      "recovery",
      "invite",
      "magiclink",
      "reauthentication",
    ]);

    if (!allowedTypes.has(type)) {
      const failed = new URL("/login", request.url);
      failed.searchParams.set("app", "cybakong");
      failed.searchParams.set("confirmation", "invalid");
      return NextResponse.redirect(failed);
    }

    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: type as "signup" | "email" | "email_change" | "recovery" | "invite" | "magiclink" | "reauthentication",
      });

      if (error) throw error;

      const success = new URL("/login", request.url);
      success.searchParams.set("app", "cybakong");
      success.searchParams.set("confirmation", "success");
      return NextResponse.redirect(success);
    } catch (error) {
      console.error("[CybaKong email confirmation] Token verification failed:", error);
      const failed = new URL("/login", request.url);
      failed.searchParams.set("app", "cybakong");
      failed.searchParams.set("confirmation", "invalid");
      return NextResponse.redirect(failed);
    }
  }

  // Retain PKCE handling for any Auth flow that legitimately returns code.
  if (code) {
    const pending = new URL("/login", request.url);
    pending.searchParams.set("app", "cybakong");
    pending.searchParams.set("confirmation", "pending");
    pending.searchParams.set("code", code);
    return NextResponse.redirect(pending);
  }

  const failed = new URL("/login", request.url);
  failed.searchParams.set("app", "cybakong");
  failed.searchParams.set("confirmation", "invalid");
  return NextResponse.redirect(failed);
}
