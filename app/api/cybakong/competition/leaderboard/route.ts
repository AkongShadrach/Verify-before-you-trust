import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PublicCompatProgress = {
  pi_uid: string;
  total_xp: number | null;
  current_level: number | null;
  current_streak: number | null;
  profile: { pi_username: string } | { pi_username: string }[] | null;
};

function isPublicCybaKongHost(request: NextRequest) {
  const host = request.nextUrl.hostname.toLowerCase();
  const configured = (process.env.CYBAKONG_PUBLIC_HOST || process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST || "")
    .trim().toLowerCase().split(":")[0];
  const piHost = host === "pi.verifybeforeyoutrust.com" ||
    host === (process.env.PI_APP_HOST || "").trim().toLowerCase();
  return !piHost && (host === "cybakong.verifybeforeyoutrust.com" || host.endsWith(".vercel.app") || Boolean(configured && host === configured));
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

function profileName(profile: PublicCompatProgress["profile"]) {
  const row = Array.isArray(profile) ? profile[0] : profile;
  return row?.pi_username?.trim() || "CybaKong Member";
}

export async function GET(request: NextRequest) {
  if (!isPublicCybaKongHost(request)) {
    return noStore({ error: "The public CybaKong leaderboard is not available on this host." }, 404);
  }

  try {
    // The live project has not yet received the dedicated public progress
    // migrations. Public email accounts currently have a namespaced
    // compatibility UID (public:<Supabase Auth UUID>) in the legacy progress
    // table. Restrict every query to that namespace so Pioneer UIDs never enter
    // the public leaderboard. This route is read-only.
    const authClient = await createSupabaseServerClient();
    const { data: { user }, error: authError } = await authClient.auth.getUser();
    if (authError || !user) return noStore({ error: "Sign in with your email account to view the leaderboard." }, 401);

    const publicUid = "public:" + user.id;
    const db = adminClient();
    const { data: ownProfile, error: ownProfileError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", publicUid).maybeSingle();
    if (ownProfileError) throw ownProfileError;
    if (!ownProfile) return noStore({ error: "Your public CybaKong profile could not be verified." }, 403);

    const { data, error } = await db.from("cybertrust_pi_progress")
      .select("pi_uid,total_xp,current_level,current_streak,profile:cybertrust_pi_profiles!inner(pi_username)")
      .like("pi_uid", "public:%")
      .order("updated_at", { ascending: true })
      .limit(500);
    if (error) throw error;

    const compatRows = (data || []) as unknown as PublicCompatProgress[];
    const publicUserIds = compatRows.map((row) => row.pi_uid.slice("public:".length));
    const { data: dedicatedRows, error: dedicatedError } = publicUserIds.length
      ? await db.from("cybakong_public_progress")
          .select("user_id,total_xp,current_level,current_streak")
          .in("user_id", publicUserIds)
      : { data: [], error: null };
    if (dedicatedError) throw dedicatedError;

    const dedicatedByUserId = new Map((dedicatedRows || []).map((row) => [row.user_id, row]));
    const mergedRows = compatRows.map((row) => {
      const userId = row.pi_uid.slice("public:".length);
      const dedicated = dedicatedByUserId.get(userId);
      return {
        ...row,
        total_xp: Number(row.total_xp || 0) + Number(dedicated?.total_xp || 0),
        current_level: Math.max(Number(row.current_level || 1), Number(dedicated?.current_level || 1)),
        current_streak: Math.max(Number(row.current_streak || 0), Number(dedicated?.current_streak || 0)),
      };
    });
    const rows = mergedRows
      .filter((row) => row.total_xp > 0)
      .sort((a, b) => b.total_xp - a.total_xp);
    const leaderboardUserIds = rows.map((row) => row.pi_uid.slice("public:".length));
    const { data: publicProfiles, error: publicProfilesError } = leaderboardUserIds.length
      ? await db.from("profiles").select("id,username,avatar_url").in("id", leaderboardUserIds)
      : { data: [], error: null };
    if (publicProfilesError) throw publicProfilesError;
    const profileByUserId = new Map((publicProfiles || []).map((profile) => [profile.id, profile]));

    const toPlayer = (row: (typeof mergedRows)[number], rank: number | null) => {
      const userId = row.pi_uid.slice("public:".length);
      const profile = profileByUserId.get(userId);
      const username = profile?.username?.trim() || profileName(row.profile);
      return {
        user_id: userId,
        rank,
        username,
        avatar_url: profile?.avatar_url || null,
        total_xp: Number(row.total_xp || 0),
        current_level: Number(row.current_level || 1),
        current_streak: Number(row.current_streak || 0),
        is_current_user: row.pi_uid === publicUid,
      };
    };

    const leaders = rows.map((row, index) => toPlayer(row, index + 1));
    let currentPlayer = leaders.find((player) => player.is_current_user) || null;
    if (!currentPlayer) {
      const ownProgress = mergedRows.find((row) => row.pi_uid === publicUid);
      if (ownProgress) currentPlayer = toPlayer(ownProgress, null);
    }

    return noStore({
      leaders,
      currentPlayer,
      progress: currentPlayer ? {
        total_xp: currentPlayer.total_xp,
        current_level: currentPlayer.current_level,
        current_streak: currentPlayer.current_streak,
      } : null,
      totalPlayers: leaders.length,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[CybaKong public competition] Leaderboard failed:", error);
    return noStore({ error: "The public CybaKong leaderboard is temporarily unavailable." }, 503);
  }
}
