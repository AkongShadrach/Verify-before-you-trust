import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PiSession = { uid: string; username: string; exp: number };
const COOKIE = "cybertrust_pi_session";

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

function responseError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

function database() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Pi database connection is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

async function authorizeRootAdmin(request: NextRequest) {
  const session = readPiSession(request);
  if (!session) return { error: responseError("Your Pi session has expired. Sign in with Pi again.", 401) } as const;

  const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
  if (!rootUid) return { error: responseError("Root Admin access has not been configured.", 503) } as const;
  if (session.uid !== rootUid) return { error: responseError("You are not authorised to access Root Admin operations.", 403) } as const;

  const db = database();
  const { data: profile, error } = await db
    .from("cybertrust_pi_profiles")
    .select("pi_uid,pi_username")
    .eq("pi_uid", session.uid)
    .maybeSingle();
  if (error) throw error;
  if (!profile) return { error: responseError("Your Pi profile could not be verified.", 403) } as const;
  return { db, uid: session.uid, username: profile.pi_username || session.username } as const;
}

export async function GET(request: NextRequest) {
  try {
    const auth = await authorizeRootAdmin(request);
    if ("error" in auth) return auth.error;

    if (request.nextUrl.searchParams.get("access") === "1") {
      return NextResponse.json({ access: true }, { headers: { "Cache-Control": "no-store" } });
    }

    const { data: competitions, error: competitionError } = await auth.db
      .from("cybertrust_pi_intercommunity_competitions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (competitionError) throw competitionError;

    const rows = competitions || [];
    const communityIds = [...new Set(rows.flatMap((row) => [row.community_a_id, row.community_b_id]).filter(Boolean))];
    const competitionIds = rows.map((row) => row.id);

    const [{ data: communities, error: communitiesError }, { data: players, error: playersError }] = await Promise.all([
      communityIds.length
        ? auth.db.from("cybertrust_pi_competition_communities").select("id,name,community_type").in("id", communityIds)
        : Promise.resolve({ data: [], error: null }),
      competitionIds.length
        ? auth.db.from("cybertrust_pi_intercommunity_competition_players")
            .select("competition_id,community_id,pi_uid,baseline_xp,joined_at")
            .in("competition_id", competitionIds)
        : Promise.resolve({ data: [], error: null }),
    ]);
    if (communitiesError) throw communitiesError;
    if (playersError) throw playersError;

    const playerRows = players || [];
    const participantUids = [...new Set(playerRows.map((player) => player.pi_uid).filter(Boolean))];
    const [{ data: profiles, error: profilesError }, { data: memberships, error: membershipsError }] = await Promise.all([
      participantUids.length
        ? auth.db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", participantUids)
        : Promise.resolve({ data: [], error: null }),
      communityIds.length
        ? auth.db.from("cybertrust_pi_competition_community_members")
            .select("community_id,pi_uid,role,joined_at")
            .in("community_id", communityIds)
        : Promise.resolve({ data: [], error: null }),
    ]);
    if (profilesError) throw profilesError;
    if (membershipsError) throw membershipsError;

    const candidateUids = [...new Set((memberships || []).map((member) => member.pi_uid).filter(Boolean))];
    const missingCandidateUids = candidateUids.filter((uid) => !participantUids.includes(uid));
    const { data: candidateProfiles, error: candidateProfilesError } = missingCandidateUids.length
      ? await auth.db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", missingCandidateUids)
      : { data: [], error: null };
    if (candidateProfilesError) throw candidateProfilesError;

    const communityMap = new Map((communities || []).map((community) => [community.id, community]));
    const profileMap = new Map([...(profiles || []), ...(candidateProfiles || [])].map((profile) => [profile.pi_uid, profile]));
    const membershipRows = memberships || [];
    const now = Date.now();

    const result = rows.map((competition) => {
      const roster = playerRows
        .filter((player) => player.competition_id === competition.id)
        .map((player) => ({
          ...player,
          username: profileMap.get(player.pi_uid)?.pi_username || "Pioneer",
          availability: "not_recorded",
          confirmation: "not_recorded",
        }));
      const selected = new Set(roster.map((player) => player.pi_uid));
      const candidatesFor = (communityId: string) => membershipRows
        .filter((member) => member.community_id === communityId && !selected.has(member.pi_uid))
        .map((member) => ({
          pi_uid: member.pi_uid,
          username: profileMap.get(member.pi_uid)?.pi_username || null,
          role: member.role,
          joined_at: member.joined_at,
        }));
      const start = new Date(competition.starts_at).getTime();
      const end = new Date(competition.ends_at).getTime();
      const lifecycle = competition.status !== "accepted"
        ? competition.status
        : now < start ? "accepted" : now <= end ? "active" : "completed";

      return {
        ...competition,
        lifecycle,
        community_a: communityMap.get(competition.community_a_id) || null,
        community_b: communityMap.get(competition.community_b_id) || null,
        teams: {
          a: {
            participants: roster.filter((player) => player.community_id === competition.community_a_id),
            eligible_replacements: candidatesFor(competition.community_a_id),
          },
          b: {
            participants: roster.filter((player) => player.community_id === competition.community_b_id),
            eligible_replacements: candidatesFor(competition.community_b_id),
          },
        },
        roster_controls_enabled: false,
        roster_controls_note: "Availability, confirmation and final-lineup state are not yet stored in the Pi competition schema.",
      };
    });

    return NextResponse.json({
      competitions: result,
      summary: {
        total: result.length,
        pending: result.filter((item) => item.lifecycle === "pending").length,
        accepted: result.filter((item) => item.lifecycle === "accepted").length,
        active: result.filter((item) => item.lifecycle === "active").length,
        completed: result.filter((item) => item.lifecycle === "completed").length,
      },
      root_admin: { pi_uid: auth.uid, username: auth.username },
      read_only: true,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Root Admin] Competition operations load failed:", error);
    return responseError("Competition operations could not be loaded. Please try again.", 503);
  }
}
