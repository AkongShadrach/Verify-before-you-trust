import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { reserveCybaKongFeature, finalizeCybaKongFeatureUsage } from "@/lib/pi/entitlement-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };

function readSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature), wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    return typeof payload.uid === "string" && typeof payload.username === "string" &&
      typeof payload.exp === "number" && payload.exp > Math.floor(Date.now() / 1000) ? payload : null;
  } catch { return null; }
}
function db() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Consultancy access storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = readSession(request.cookies.get(COOKIE)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  try {
    const client = db();
    const { data: profile, error } = await client.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (error) throw error;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);
    const resourceKey = randomUUID();
    const reservation = await reserveCybaKongFeature(client, {
      piUid: session.uid, feature: "consultancy_requests", resourceKey,
      metadata: { source: "pi_consultancy_form" },
    });
    if (!reservation.allowed) {
      return NextResponse.json({ code: "PREMIUM_REQUIRED", error: "Your free consultancy request has been used. Upgrade to Premium to submit further requests." }, { status: 402, headers: { "Cache-Control": "no-store" } });
    }
    if (reservation.plan === "free" && reservation.reservationRequired &&
        reservation.reservationState === "reserved") {
      await finalizeCybaKongFeatureUsage(client, {
        piUid: session.uid, feature: "consultancy_requests", resourceKey,
        periodKey: reservation.periodKey, outcome: "consume",
      });
    }
    return NextResponse.json({ allowed: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[Pi Consultancy] Premium access check failed:", error);
    return fail("We could not verify your consultancy access. Please try again.", 503);
  }
}
