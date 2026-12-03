import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PublicProgressRow = {
  user_id: string;
  total_xp: number | null;
  current_level: number | null;
  current_streak: number | null;
  last_activity_at: string | null;
};

type PublicProfileRow = {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
};

function isPublicCybaKongHost(request: NextRequest) {
  const host = request.nextUrl.hostname.toLowerCase();
  const configured = (process.env.CYBAKONG_PUBLIC_HOST || process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST || "")
    .trim().toLowerCase().split(":")[0];
  const piHost = host === "pi.verifybeforeyoutrust.com" ||
    host === (process.env.PI_APP_HOST || "").trim().toLowerCase();
  return !piHost && (host.endsWith(".vercel.app") || Boolean(configured && host === configured));
}

function noStore(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

function adminClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("PUBLIC_LEADERBOARD_STORAGE_NOT_CONFIGURED");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

export async function GET(request: NextRequest) {
  if (!isPublicCybaKongHost(request)) {
    return noStore({ error: "The public CybaKong leaderboard is not available on this host." }, 404);
  }

  try {
    const authClient = await createSupabaseServerClient();
    const { data: { user }, error: authError } = await authClient.auth.getUser();
    if (authError || !user) return noStore({ error: "Sign in with your email account to view the leaderboard." }, 401);

    const db = adminClient();
    const [{ data: activeRows, error: leaderboardError }, { data: ownProgress, error: ownProgressError }] = await Promise.all([
      db.from("cybakong_public_progress")
        .select("user_id,total_xp,current_level,current_streak,last_activity_at")
        .not("last_activity_at", "is", null)
        .order("total_xp", { ascending: false })
        .order("updated_at", { ascending: true })
        .limit(500),
      db.from("cybakong_public_progress")
        .select("user_id,total_xp,current_level,current_streak,last_activity_at")
        .eq("user_id", user.id)
        .maybeSingle(),
    ]);
    if (leaderboardError) throw leaderboardError;
    if (ownProgressError) throw ownProgressError;

    const rows = (activeRows || []) as PublicProgressRow[];
    const own = (ownProgress || null) as PublicProgressRow | null;
    const ids = [...new Set([...rows.map((row) => row.user_id), ...(own ? [own.user_id] : [])])];
    const { data: profiles, error: profilesError } = ids.length
      ? await db.from("profiles").select("id,username,display_name,avatar_url").in("id", ids)
      : { data: [], error: null };
    if (profilesError) throw profilesError;

    const profileById = new Map(((profiles || []) as PublicProfileRow[]).map((profile) => [profile.id, profile]));
    const toPlayer = (row: PublicProgressRow, rank: number | null) => {
      const profile = profileById.get(row.user_id);
      const displayName = profile?.display_name?.trim();
      const username = profile?.username?.trim();
      return {
        user_id: row.user_id,
        rank,
        username: username || displayName || "CybaKong Member",
        avatar_url: profile?.avatar_url || null,
        total_xp: Number(row.total_xp || 0),
        current_level: Number(row.current_level || 1),
        current_streak: Number(row.current_streak || 0),
        is_current_user: row.user_id === user.id,
      };
    };

    const leaders = rows.map((row, index) => toPlayer(row, index + 1));
    const currentPlayer = leaders.find((player) => player.user_id === user.id) ||
      (own ? toPlayer(own, null) : null);

    return noStore({
      leaders,
      currentPlayer,
      progress: own ? {
        total_xp: Number(own.total_xp || 0),
        current_level: Number(own.current_level || 1),
        current_streak: Number(own.current_streak || 0),
      } : null,
      totalPlayers: leaders.length,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[CybaKong public competition] Leaderboard failed:", error);
    return noStore({ error: "The public CybaKong leaderboard is temporarily unavailable." }, 503);
  }
}
