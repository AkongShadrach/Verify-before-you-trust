import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { CYBAKONG_PUBLIC_SESSION_COOKIE, readCybaKongPublicSession } from "@/lib/cybakong-public/session";

export function publicSimulationUser(request: NextRequest): string | null {
  const host = request.nextUrl.hostname.toLowerCase();
  const configured = (process.env.CYBAKONG_PUBLIC_HOST || process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST || "").trim().toLowerCase();
  const piHost = host === "pi.verifybeforeyoutrust.com" ||
    host === "verify-before-you-trust-pi.vercel.app" ||
    host === (process.env.PI_APP_HOST || "").trim().toLowerCase() ||
    host === (process.env.NEXT_PUBLIC_PI_APP_HOST || "").trim().toLowerCase();
  if (piHost || !(host.endsWith(".vercel.app") || (configured && host === configured))) return null;
  const session = readCybaKongPublicSession(request.cookies.get(CYBAKONG_PUBLIC_SESSION_COOKIE)?.value);
  if (!session) return null;
  const userId = session.uid.startsWith("public:") ? session.uid.slice(7) : "";
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(userId) ? userId : null;
}

export function publicSimulationAdmin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Public simulation storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

export function simulationFail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export function validSimulationUuid(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function validSimulationText(value: unknown, max: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

export function rejectCrossOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  return origin && origin !== request.nextUrl.origin;
}
