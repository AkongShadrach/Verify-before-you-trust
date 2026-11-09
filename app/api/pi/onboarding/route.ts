import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const COOKIE_NAME = "cybertrust_pi_session";
type SessionPayload = { uid: string; username: string; exp: number };

function readSession(value?: string): SessionPayload | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    if (typeof payload.uid !== "string" || typeof payload.username !== "string" ||
        typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return jsonError("Request origin was not accepted.", 403);

  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return jsonError("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  let body: unknown;
  try { body = await request.json(); } catch { return jsonError("Please provide valid onboarding details.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return jsonError("Please provide valid onboarding details.", 400);
  const input = body as Record<string, unknown>;
  const countryCode = typeof input.countryCode === "string" ? input.countryCode.trim().toUpperCase() : "";
  const countryName = typeof input.countryName === "string" ? input.countryName.trim() : "";
  const region = typeof input.region === "string" ? input.region.trim() : "";
  const preferredLanguage = typeof input.preferredLanguage === "string" ? input.preferredLanguage.trim() : "en";

  if (!/^[A-Z]{2}$/.test(countryCode) || countryName.length < 2 || countryName.length > 100) {
    return jsonError("Select a valid country to continue.", 400);
  }
  if (region.length > 100) return jsonError("Region must be 100 characters or fewer.", 400);
  if (preferredLanguage !== "en") return jsonError("This language is not available yet.", 400);

  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return jsonError("Regional profile storage is temporarily unavailable.", 503);

  try {
    const supabase = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    });
    const { data, error } = await supabase
      .from("cybertrust_pi_profiles")
      .update({
        country_code: countryCode,
        country_name: countryName,
        region: region || null,
        preferred_language: preferredLanguage,
        onboarding_completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("pi_uid", session.uid)
      .select("country_code,country_name,region,preferred_language,onboarding_completed_at")
      .single();

    if (error || !data) {
      console.error("[CyberTrust onboarding] Regional profile update failed:", error?.message);
      return jsonError("We could not save your regional preferences. Please try again.", 503);
    }
    return NextResponse.json({
      saved: true,
      preferences: {
        countryCode: data.country_code,
        countryName: data.country_name,
        region: data.region,
        preferredLanguage: data.preferred_language,
        onboardingCompletedAt: data.onboarding_completed_at,
      },
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return jsonError("Regional profile setup is temporarily unavailable.", 503);
  }
}
