import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PiSession = { uid: string; username: string; exp: number };
const COOKIE = "cybertrust_pi_session";

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

function readPiSession(request: NextRequest): PiSession | null {
  const token = request.cookies.get(COOKIE)?.value;
  const secret = process.env.PI_SESSION_SECRET;
  if (!token || !secret || secret.length < 32) return null;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    const expected = createHmac("sha256", secret).update(payload).digest("base64url");
    const actualBytes = Buffer.from(signature);
    const expectedBytes = Buffer.from(expected);
    if (actualBytes.length !== expectedBytes.length || !timingSafeEqual(actualBytes, expectedBytes)) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PiSession;
    if (!session.uid || !Number.isFinite(session.exp) || session.exp <= Math.floor(Date.now() / 1000)) return null;
    return session;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const session = readPiSession(request);
  if (!session) return errorResponse("Your Pi session has expired. Sign in with Pi again.", 401);
  const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
  if (!rootUid) return errorResponse("Root Admin access has not been configured.", 503);
  if (session.uid !== rootUid) return errorResponse("You are not authorised to manage platform users.", 403);

  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return errorResponse("The Pi database connection is not configured.", 503);

  const params = request.nextUrl.searchParams;
  const search = (params.get("q") || "").trim().slice(0, 80);
  const page = Math.max(1, Math.min(10000, Number(params.get("page")) || 1));
  const pageSize = 25;
  const from = (page - 1) * pageSize;
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });

  try {
    let query = db.from("cybertrust_pi_profiles")
      .select("pi_uid,pi_username,created_at,last_login_at,onboarding_completed_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, from + pageSize - 1);
    if (search) {
      const safe = search.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 80);
      if (safe) query = query.or(`pi_username.ilike.%${safe}%,pi_uid.ilike.%${safe}%`);
    }
    const { data, error, count } = await query;
    if (error) throw error;
    return NextResponse.json({
      users: (data || []).map((profile) => ({
        pi_uid: profile.pi_uid,
        pi_username: profile.pi_username || "Unnamed Pioneer",
        created_at: profile.created_at,
        last_login_at: profile.last_login_at,
        onboarding_completed: Boolean(profile.onboarding_completed_at),
      })),
      pagination: { page, page_size: pageSize, total: count || 0, total_pages: Math.max(1, Math.ceil((count || 0) / pageSize)) },
      generated_at: new Date().toISOString(),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Root Admin Users] Directory load failed:", error);
    return errorResponse("The user directory could not be loaded. Please try again.", 503);
  }
}
