import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Session = { uid: string; username: string; exp: number };
function getSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    return typeof payload.uid === "string" && typeof payload.username === "string" &&
      typeof payload.exp === "number" && payload.exp > Math.floor(Date.now() / 1000) ? payload : null;
  } catch { return null; }
}
function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
export async function POST(req: NextRequest, { params }: { params: Promise<{ matchId: string }> }) {
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) return fail("Request origin not accepted.", 403);
  const session = getSession(req.cookies.get("cybertrust_pi_session")?.value);
  if (!session) return fail("Your competition session has expired.", 401);
  const body = await req.json().catch(() => null) as { challenge_path_id?: string; duration_seconds?: number } | null;
  if (!body || typeof body.challenge_path_id !== "string" ||
      !Number.isInteger(body.duration_seconds) || (body.duration_seconds as number) < 300 ||
      (body.duration_seconds as number) > 604800) return fail("Choose a challenge path and a duration between 5 minutes and 7 days.");
  try {
    const { matchId } = await params;
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) throw new Error("Competition storage is not configured.");
    const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
    const { data: match, error: matchError } = await db.from("cybertrust_pi_competition_matches")
      .select("id,player_one_pi_uid,status,player_one_ready,player_two_ready")
      .eq("id", matchId).maybeSingle();
    if (matchError) throw matchError;
    if (!match) return fail("Match not found.", 404);
    if (match.player_one_pi_uid !== session.uid) return fail("Only the inviter can configure this match.", 403);
    if (match.status !== "preparing" || match.player_one_ready || match.player_two_ready)
      return fail("Match settings can only be changed before either player is ready.", 409);
    const { data: path, error: pathError } = await db.from("competition_challenge_paths")
      .select("id").eq("id", body.challenge_path_id).eq("active", true).maybeSingle();
    if (pathError) throw pathError;
    if (!path) return fail("That challenge path is unavailable.", 404);
    const { data: updated, error: updateError } = await db.from("cybertrust_pi_competition_matches")
      .update({ challenge_path_id: path.id, duration_seconds: body.duration_seconds })
      .eq("id", match.id).eq("status", "preparing").eq("player_one_ready", false).eq("player_two_ready", false)
      .select("id,challenge_path_id,duration_seconds").maybeSingle();
    if (updateError) throw updateError;
    if (!updated) return fail("The match changed while settings were being saved. Refresh and try again.", 409);
    return NextResponse.json({ success: true, match: updated }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Public competition match configuration failed:", error);
    return fail("Could not save match settings.", 503);
  }
}
