import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const protectedRoutes = ["/security-hub", "/assessment", "/admin"];

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const configuredPiHost = process.env.PI_APP_HOST?.trim().toLowerCase();
  const isPiHost =
    Boolean(configuredPiHost) &&
    request.nextUrl.hostname.toLowerCase() === configuredPiHost;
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
    // Use a real redirect instead of an internal rewrite. A rewrite serves
    // the /pi landing page while leaving the browser URL at "/", which can
    // make Pi Browser appear to lose the active dashboard route on refresh.
    // The /pi page then validates the Pi session and redirects to the saved
    // dashboard destination when one is available.
    const destination = request.nextUrl.clone();
    destination.pathname = "/pi";
    const response = NextResponse.redirect(destination);
    response.headers.delete("X-Frame-Options");
    return response;
  }

  if (isPiHost && (isPiAppPath || isPiLegalPath || isPiAuthApi || isPiCallback)) {
    const response = NextResponse.next();
    if (isPiAppPath) response.headers.delete("X-Frame-Options");
    return response;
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
    const destination = next && next.startsWith("/") && !next.startsWith("//") ? next : "/security-hub";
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
