import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE_NAME = "cybertrust_pi_session";
type PiSession = { uid: string; username: string; exp: number };
type LeaderboardRow = {
  pi_uid: string;
  total_xp: number | null;
  current_level: number | null;
  current_streak: number | null;
  profile: { pi_username: string } | { pi_username: string }[] | null;
};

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
    if (typeof payload.uid !== "string" || typeof payload.username !== "string" ||
      typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch { return null; }
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CyberTrust competition storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  try {
    const db = admin();
    const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);

    const { data, error } = await db.from("cybertrust_pi_progress")
      .select("pi_uid,total_xp,current_level,current_streak,profile:cybertrust_pi_profiles!inner(pi_username)")
      .order("total_xp", { ascending: false })
      .order("updated_at", { ascending: true })
      .limit(5000);
    if (error) throw error;

    const rows = (data || []) as unknown as LeaderboardRow[];
    const usernames = [...new Set(rows.map((row) => {
      const profileRow = Array.isArray(row.profile) ? row.profile[0] : row.profile;
      return profileRow?.pi_username || "";
    }).filter(Boolean))];
    // Avatar lookup is optional: a profile-view permission issue must never
    // make the core XP leaderboard unavailable.
    const { data: publicProfiles } = usernames.length
      ? await db.from("community_public_profiles").select("username,avatar_url").in("username", usernames)
      : { data: [] };
    const avatarByUsername = new Map((publicProfiles || []).map((profile) => [profile.username.toLowerCase(), profile.avatar_url]));
    const ranked = rows.map((row, index) => {
      const profileRow = Array.isArray(row.profile) ? row.profile[0] : row.profile;
      const username = profileRow?.pi_username || "CyberTrust Pioneer";
      return {
        rank: index + 1,
        pi_uid: row.pi_uid,
        username,
        avatar_url: avatarByUsername.get(username.toLowerCase()) || null,
        total_xp: Number(row.total_xp || 0),
        current_level: Number(row.current_level || 1),
        current_streak: Number(row.current_streak || 0),
        is_current_user: row.pi_uid === session.uid,
      };
    });
    let currentPlayer = ranked.find(row => row.pi_uid === session.uid) || null;
    if (!currentPlayer) {
      const { data: ownProgress, error: ownProgressError } = await db.from("cybertrust_pi_progress")
        .select("pi_uid,total_xp,current_level,current_streak,profile:cybertrust_pi_profiles!inner(pi_username)")
        .eq("pi_uid", session.uid).maybeSingle();
      if (ownProgressError) throw ownProgressError;
      if (ownProgress) {
        const ownProfile = Array.isArray(ownProgress.profile) ? ownProgress.profile[0] : ownProgress.profile;
        const username = ownProfile?.pi_username || session.username || "CyberTrust Pioneer";
        currentPlayer = {
          rank: ranked.length + 1,
          pi_uid: session.uid,
          username,
          avatar_url: avatarByUsername.get(username.toLowerCase()) || null,
          total_xp: Number(ownProgress.total_xp || 0),
          current_level: Number(ownProgress.current_level || 1),
          current_streak: Number(ownProgress.current_streak || 0),
          is_current_user: true,
        };
        ranked.push(currentPlayer);
      }
    }
    return NextResponse.json({
      leaders: ranked.slice(0, 50),
      currentPlayer,
      totalPlayers: ranked.length,
      updatedAt: new Date().toISOString(),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CyberTrust Competition] Pi leaderboard failed:", error);
    return fail("CyberTrust could not load the competition leaderboard. Please try again.", 503);
  }
}
