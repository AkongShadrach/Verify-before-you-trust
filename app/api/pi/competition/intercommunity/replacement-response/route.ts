import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE = "cybertrust_pi_session";
type PiSession = { uid: string; username: string; exp: number };

function readPiSession(request: NextRequest): PiSession | null {
  const token = request.cookies.get(COOKIE)?.value;
  const secret = process.env.PI_SESSION_SECRET;
  if (!token || !secret || secret.length < 32) return null;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    const expected = createHmac("sha256", secret).update(payload).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PiSession;
    if (!session.uid || !Number.isFinite(session.exp) || session.exp <= Math.floor(Date.now() / 1000)) return null;
    return session;
  } catch {
    return null;
  }
}

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = readPiSession(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);

  try {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) return fail("Competition storage is not configured.", 503);
    const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
    const { data: profile, error: profileError } = await db
      .from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);

    const body = await request.json().catch(() => null) as Record<string, unknown> | null;
    const competitionId = typeof body?.competition_id === "string" ? body.competition_id : "";
    const action = body?.action;
    if (!competitionId || (action !== "confirm" && action !== "decline")) {
      return fail("Choose a valid replacement response and competition.", 400);
    }
    const { data, error } = await db.rpc("cybakong_pi_root_roster_action", {
      p_action: action === "confirm" ? "confirm_replacement" : "decline_replacement",
      p_competition_id: competitionId,
      p_community_id: null,
      p_subject_pi_uid: null,
      p_replacement_pi_uid: session.uid,
      p_actor_pi_uid: session.uid,
      p_reason: null,
    });
    if (error) {
      const status = error.code === "P0002" ? 404
        : error.code === "42501" ? 403
        : error.code === "55000" ? 409 : 503;
      return fail(error.message || "Your replacement response could not be saved.", status);
    }
    return NextResponse.json(data || { success: true }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Replacement Response] Failed:", error);
    return fail("Your replacement response could not be saved. Please try again.", 503);
  }
}
