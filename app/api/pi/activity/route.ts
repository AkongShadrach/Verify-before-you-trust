import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const COOKIE_NAME = "cybertrust_pi_session";
type Session = { uid: string; username: string; exp: number };

function readSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature);
    const wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    if (typeof payload.uid !== "string" || typeof payload.exp !== "number" ||
        payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CyberTrust activity storage is not configured.");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return jsonError("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  const params = request.nextUrl.searchParams;
  const rawLimit = Number(params.get("limit") ?? 25);
  const rawOffset = Number(params.get("offset") ?? 0);
  const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(50, Math.floor(rawLimit))) : 25;
  const offset = Number.isFinite(rawOffset) ? Math.max(0, Math.min(100000, Math.floor(rawOffset))) : 0;

  try {
    const { data, error, count } = await admin()
      .from("cybertrust_pi_activity")
      .select("id,activity_type,title,description,xp_earned,metadata,created_at", { count: "exact" })
      .eq("pi_uid", session.uid)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    const total = count ?? 0;
    return NextResponse.json({
      activities: data ?? [],
      pagination: {
        limit,
        offset,
        total,
        hasMore: offset + (data?.length ?? 0) < total,
      },
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Pi Activity] History read failed:", cause);
    return jsonError("Your activity history is temporarily unavailable. Please try again.", 503);
  }
}
