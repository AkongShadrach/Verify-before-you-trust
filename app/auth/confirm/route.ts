import { NextRequest, NextResponse } from "next/server";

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

  // The signup flow uses the Supabase browser client, which stores the
  // PKCE code verifier in browser storage. Do not exchange the code here:
  // this server route cannot reliably access that verifier. Return the code
  // to the same-origin login page so the browser client can complete the
  // exchange using the verifier created during signup.
  const pending = new URL("/login", request.url);
  pending.searchParams.set("app", "cybakong");
  pending.searchParams.set("confirmation", "pending");
  pending.searchParams.set("code", code);
  return NextResponse.redirect(pending);
}
