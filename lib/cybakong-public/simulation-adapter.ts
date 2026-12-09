import { createHmac } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { CYBAKONG_PUBLIC_SESSION_COOKIE, readCybaKongPublicSession } from "@/lib/cybakong-public/session";

export type SimulationHandler = (request: NextRequest, context?: any) => Promise<Response>;

export async function forwardPublicSimulationRequest(
  request: NextRequest,
  handler: SimulationHandler,
  context?: unknown,
) {
  const host = request.nextUrl.hostname.toLowerCase();
  const configuredHost = (process.env.CYBAKONG_PUBLIC_HOST || process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST || "").trim().toLowerCase();
  const isPiHost = host === "pi.verifybeforeyoutrust.com" || host === "verify-before-you-trust-pi.vercel.app" || host === (process.env.PI_APP_HOST || "").trim().toLowerCase() || host === (process.env.NEXT_PUBLIC_PI_APP_HOST || "").trim().toLowerCase();
  if (isPiHost || !(host.endsWith(".vercel.app") || (configuredHost && host === configuredHost))) {
    return NextResponse.json({ error: "This public simulation endpoint is not available on this host." }, { status: 404 });
  }

  const publicSession = readCybaKongPublicSession(request.cookies.get(CYBAKONG_PUBLIC_SESSION_COOKIE)?.value);
  if (!publicSession) {
    return NextResponse.json({ error: "Your CybaKong session has expired. Please sign in again." }, { status: 401 });
  }
  const secret = process.env.PI_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    return NextResponse.json({ error: "Simulation session service is not configured." }, { status: 503 });
  }

  // The existing advanced simulation engine still uses its legacy Pi-namespaced
  // handler and storage schema. This server-side adapter verifies the public
  // cookie first, then creates a short-lived internal compatibility assertion.
  const payload = {
    uid: publicSession.uid,
    username: publicSession.username,
    exp: Math.min(publicSession.exp, Math.floor(Date.now() / 1000) + 60 * 60),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(encoded).digest("base64url");

  const headers = new Headers(request.headers);
  const existingCookie = (headers.get("cookie") || "")
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith("cybertrust_pi_session="))
    .join("; ");
  headers.set("cookie", [existingCookie, "cybertrust_pi_session=" + encoded + "." + signature].filter(Boolean).join("; "));
  const method = request.method.toUpperCase();
  const body = method === "GET" || method === "HEAD" ? undefined : await request.text();
  const forwarded = new NextRequest(request.url, { method, headers, body });
  return handler(forwarded, context);
}
