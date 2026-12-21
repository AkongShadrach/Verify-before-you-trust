import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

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

  try {
    const supabase = await createSupabaseServerClient();

    // The CybaKong custom email hook generates Supabase verify links with
    // token_hash + type. Verify those directly instead of requiring a PKCE code.
    if (tokenHash && type) {
      const allowedTypes = [
        "signup",
        "email",
        "email_change",
        "recovery",
        "invite",
        "magiclink",
        "reauthentication",
      ] as const;

      if (!allowedTypes.includes(type as (typeof allowedTypes)[number])) {
        throw new Error("Unsupported Supabase email verification type");
      }

      const { error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: type as (typeof allowedTypes)[number],
      });
      if (error) throw error;
    } else if (code) {
      // Preserve support for Supabase flows that return a PKCE authorization code.
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) throw error;
    } else {
      throw new Error("Missing Supabase confirmation token");
    }

    const success = new URL("/login", request.url);
    success.searchParams.set("app", "cybakong");
    success.searchParams.set("confirmation", "success");
    return NextResponse.redirect(success);
  } catch (error) {
    console.error("[CybaKong email confirmation] Verification failed:", error);
    const failed = new URL("/login", request.url);
    failed.searchParams.set("app", "cybakong");
    failed.searchParams.set("confirmation", "invalid");
    return NextResponse.redirect(failed);
  }
}
