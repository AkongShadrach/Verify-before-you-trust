import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const protectedRoutes = [
  "/security-hub",
  "/assessment",
];

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const requiresAuthentication = protectedRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`),
  );

  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  /*
   * Keep Supabase session cookies refreshed on requests.
   */
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  /*
   * Already authenticated users should not be shown the sign-in page.
   * Preserve a safe `next` destination when one was supplied.
   */
  if (pathname === "/login" && !error && user) {
    const next = request.nextUrl.searchParams.get("next");
    const destination =
      next && next.startsWith("/") && !next.startsWith("//")
        ? next
        : "/security-hub";

    return NextResponse.redirect(new URL(destination, request.url));
  }

  /*
   * Protected routes:
   * redirect unauthenticated visitors to login.
   */
  if (requiresAuthentication && (error || !user)) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set(
      "next",
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    );

    return NextResponse.redirect(loginUrl);
  }

  /*
   * Security Hub is now a landing dashboard. Keep the public URL stable
   * while rendering the new landing view internally.
   */
  if (pathname === "/security-hub" && user && !error) {
    return NextResponse.rewrite(new URL("/security-hub/home", request.url));
  }

  /*
   * Public routes:
   * continue normally whether signed in or signed out.
   */
  if (!requiresAuthentication) {
    return response;
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
