import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const COOKIE_NAME = "cybertrust_pi_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7;

type PiUser = { uid: string; username: string };
type SessionPayload = PiUser & { exp: number };

function getSessionSecret() {
  const secret = process.env.PI_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("PI_SESSION_SECRET must be configured with at least 32 characters.");
  }
  return secret;
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function createSession(user: PiUser) {
  const payload: SessionPayload = {
    uid: user.uid,
    username: user.username,
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return encoded + "." + sign(encoded, getSessionSecret());
}

function readSession(value?: string): SessionPayload | null {
  if (!value) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = sign(encoded, getSessionSecret());
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (
      actualBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(actualBuffer, expectedBuffer)
    ) return null;

    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    if (
      typeof payload.uid !== "string" ||
      typeof payload.username !== "string" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) return null;
    return payload;
  } catch {
    return null;
  }
}

function setSessionCookie(response: NextResponse, value: string) {
  response.cookies.set(COOKIE_NAME, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function GET(request: NextRequest) {
  try {
    const cookieValue = request.cookies.get(COOKIE_NAME)?.value;
    const session = readSession(cookieValue);
    if (!session) {
      const response = NextResponse.json({
        authenticated: false,
        diagnostic: cookieValue ? "cookie_present_but_invalid" : "cookie_not_received",
      });
      response.headers.set("Cache-Control", "no-store");
      return response;
    }
    const response = NextResponse.json({
      authenticated: true,
      user: { uid: session.uid, username: session.username, expiresAt: session.exp },
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "CyberTrust session security is not configured yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin was not accepted." }, { status: 403 });
  }

  let accessToken: unknown;
  try {
    const body = await request.json();
    accessToken = body?.accessToken;
  } catch {
    return NextResponse.json({ error: "Invalid sign-in request." }, { status: 400 });
  }

  if (typeof accessToken !== "string" || accessToken.length < 20 || accessToken.length > 4096) {
    return NextResponse.json({ error: "A valid Pi access token is required." }, { status: 400 });
  }

  try {
    const secret = getSessionSecret();
    const piResponse = await fetch("https://api.minepi.com/v2/me", {
      method: "GET",
      headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!piResponse.ok) {
      return NextResponse.json(
        { error: piResponse.status === 401 ? "Pi could not verify this sign-in. Please try again." : "Pi identity verification is temporarily unavailable." },
        { status: piResponse.status === 401 ? 401 : 502 },
      );
    }

    const piUser = await piResponse.json() as { uid?: unknown; username?: unknown };
    if (typeof piUser.uid !== "string" || typeof piUser.username !== "string") {
      return NextResponse.json({ error: "Pi returned an incomplete identity record." }, { status: 502 });
    }

    const cookieValue = createSession({ uid: piUser.uid, username: piUser.username });
    // Ensure the secret is read before issuing the authenticated cookie.
    void secret;
    const response = NextResponse.json({
      authenticated: true,
      user: { uid: piUser.uid, username: piUser.username },
    });
    response.headers.set("Cache-Control", "no-store");
    setSessionCookie(response, cookieValue);
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    const status = message.includes("PI_SESSION_SECRET") ? 503 : 502;
    return NextResponse.json(
      { error: status === 503 ? "CyberTrust session security is not configured yet." : "Pi identity verification could not be completed. Please try again." },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
    path: "/",
    maxAge: 0,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
