import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE_NAME = "cybertrust_pi_session";
type PiSession = { uid: string; username: string; exp: number };

function readSession(value?: string): PiSession | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature);
    const wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as PiSession;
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

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Pi Adventure progress storage is not configured.");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

function fail(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET(request: NextRequest) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);

  try {
    const client = admin();
    const [{ data: profile, error: profileError }, { data: progress, error: progressError }, { data: activity, error: activityError }] =
      await Promise.all([
        client.from("cybertrust_pi_profiles")
          .select("pi_uid,pi_username")
          .eq("pi_uid", session.uid)
          .maybeSingle(),
        client.from("cybertrust_pi_progress")
          .select("total_xp,current_level,lessons_started,lessons_completed,challenges_attempted,challenges_completed,correct_challenges,flags_found,current_streak,longest_streak,last_activity_at,updated_at")
          .eq("pi_uid", session.uid)
          .maybeSingle(),
        client.from("cybertrust_pi_activity")
          .select("id,activity_type,title,description,xp_earned,metadata,created_at")
          .eq("pi_uid", session.uid)
          .order("created_at", { ascending: false })
          .limit(8),
      ]);

    if (profileError) throw profileError;
    if (progressError) throw progressError;
    if (activityError) throw activityError;
    if (!profile) return fail("Your Pi profile could not be verified. Sign in again.", 403);

    return NextResponse.json({
      pioneer: { uid: profile.pi_uid, username: profile.pi_username || session.username },
      progress: progress ?? {
        total_xp: 0,
        current_level: 1,
        lessons_started: 0,
        lessons_completed: 0,
        challenges_attempted: 0,
        challenges_completed: 0,
        correct_challenges: 0,
        flags_found: 0,
        current_streak: 0,
        longest_streak: 0,
        last_activity_at: null,
        updated_at: null,
      },
      recentActivity: activity ?? [],
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (cause) {
    console.error("[Pi Adventure] Progress load failed:", cause);
    return fail("We could not load your Pioneer progress. Please try again.", 503);
  }
}
