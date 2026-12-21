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

  const code = request.nextUrl.searchParams.get("code");
  if (!code) {
    const failed = new URL("/login", request.url);
    failed.searchParams.set("app", "cybakong");
    failed.searchParams.set("confirmation", "invalid");
    return NextResponse.redirect(failed);
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) throw error;

    // Email verification is complete. Ask the user to sign in normally so
    // the existing CybaKong session-bootstrap flow remains the single
    // authority for creating the app-specific session cookie.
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
