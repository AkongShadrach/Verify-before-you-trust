import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const protectedRoutes = ["/security-hub", "/assessment", "/admin"];

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const configuredPiHost = process.env.PI_APP_HOST?.trim().toLowerCase();
  // Keep the production Pi hostname explicit as a safe fallback. This avoids
  // serving the general homepage if PI_APP_HOST is missing in a Vercel
  // environment, while still allowing the configured host to be overridden.
  const requestHost = request.nextUrl.hostname.toLowerCase();
  const isPiHost =
    requestHost === "pi.verifybeforeyoutrust.com" ||
    (Boolean(configuredPiHost) && requestHost === configuredPiHost);
  const isPiLegalPath = pathname === "/terms" || pathname === "/privacy";
  const isPiAppPath = pathname === "/" || pathname === "/pi" || pathname.startsWith("/pi/");
  const isPiAuthApi = pathname.startsWith("/api/pi/auth");
  const isPiCallback = pathname === "/signin/callback";

  if (isPiHost && isPiLegalPath) {
    const destination = request.nextUrl.clone();
    destination.pathname = `/pi${pathname}`;
    const response = NextResponse.rewrite(destination);
    response.headers.delete("X-Frame-Options");
    return response;
  }

  if (isPiHost && pathname === "/") {
    // Serve the CybaKong landing page at the clean Pi subdomain root.
    // This is an internal rewrite: visitors stay on pi.verifybeforeyoutrust.com
    // while Next.js renders the existing /pi page. The general domain's root
    // remains mapped to app/page.tsx.
    const destination = request.nextUrl.clone();
    destination.pathname = "/pi";
    const response = NextResponse.rewrite(destination);
    response.headers.delete("X-Frame-Options");
    return response;
  }

  if (isPiHost && (isPiAppPath || isPiLegalPath || isPiAuthApi || isPiCallback)) {
    const response = NextResponse.next();
    if (isPiAppPath) response.headers.delete("X-Frame-Options");
    return response;
  }
  const configuredPublicHost = process.env.CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
  // Match only the configured public hostname, the canonical CybaKong
  // project hostname, or this exact Vercel deployment hostname. Do not treat
  // every *.vercel.app preview as CybaKong: the same repository also serves
  // the general VBYT site and the Pi application.
  const vercelDeploymentHost = process.env.VERCEL_URL?.trim().toLowerCase();
  const isCybaKongPublicHost =
    !isPiHost &&
    (requestHost === "verify-before-you-trust-cybakong.vercel.app" ||
      (Boolean(configuredPublicHost) && requestHost === configuredPublicHost) ||
      (Boolean(vercelDeploymentHost) && requestHost === vercelDeploymentHost));

  if (isCybaKongPublicHost && pathname === "/") {
    // Serve the dedicated public CybaKong landing page on this deployment.
    // The main verifybeforeyoutrust.com homepage remains untouched.
    const destination = request.nextUrl.clone();
    destination.pathname = "/cybakong";
    return NextResponse.rewrite(destination);
  }

  // Public CybaKong keeps the existing Pi workspace implementation but exposes
  // its dashboard under the public /cybakong/dashboard URL namespace. These
  // host-scoped rules do not affect Pi Mainnet or any /api/* endpoint.
  if (isCybaKongPublicHost && (pathname === "/pi/dashboard" || pathname.startsWith("/pi/dashboard/"))) {
    const destination = request.nextUrl.clone();
    destination.pathname = pathname.replace(/^\/pi\/dashboard(?=\/|$)/, "/cybakong/dashboard");
    return NextResponse.redirect(destination);
  }

  if (isCybaKongPublicHost && (pathname === "/cybakong/dashboard" || pathname.startsWith("/cybakong/dashboard/"))) {
    const destination = request.nextUrl.clone();
    destination.pathname = pathname.replace(/^\/cybakong\/dashboard(?=\/|$)/, "/pi/dashboard");
    return NextResponse.rewrite(destination);
  }

  // The public CybaKong workspace uses its own email-auth session bootstrap
  // and dashboard gate. Do not run the main-site protected-route middleware
  // on this host: it would initialize a second Supabase client for every
  // request (including /login) and can turn a missing project env setting
  // into a platform-level 500 before the sign-in page can render.
  if (isCybaKongPublicHost) {
    return NextResponse.next();
  }

  const requiresAuthentication = protectedRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
  const requiresRootAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  const { data: { user }, error } = await supabase.auth.getUser();

  if (pathname === "/login" && !error && user) {
    const next = request.nextUrl.searchParams.get("next");
    const destination = next && next.startsWith("/") && !next.startsWith("//")
      ? next
      : isCybaKongPublicHost ? "/pi/dashboard" : "/security-hub";
    return NextResponse.redirect(new URL(destination, request.url));
  }

  if (requiresAuthentication && (error || !user)) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", `${request.nextUrl.pathname}${request.nextUrl.search}`);
    return NextResponse.redirect(loginUrl);
  }

  // If the signed-in user has a verified MFA factor but this session is still
  // AAL1, require the second factor before protected content is served.
  if (requiresAuthentication && user && pathname !== "/mfa") {
    const [{ data: assurance }, { data: factors }] = await Promise.all([
      supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
      supabase.auth.mfa.listFactors(),
    ]);
    const hasVerifiedFactor = (factors?.totp ?? []).some((factor) => factor.status === "verified") || (factors?.phone ?? []).some((factor) => factor.status === "verified");
    if (hasVerifiedFactor && assurance?.currentLevel !== "aal2") {
      const mfaUrl = new URL("/mfa", request.url);
      mfaUrl.searchParams.set("next", `${request.nextUrl.pathname}${request.nextUrl.search}`);
      return NextResponse.redirect(mfaUrl);
    }
  }

  // Root Admin is a separate authorization boundary from ordinary sign-in.
  // The check runs before any /admin route is served, so knowing the URL is
  // never enough to enter the admin control centre.
  if (requiresRootAdmin && user) {
    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) {
      return NextResponse.redirect(new URL("/security-hub", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
