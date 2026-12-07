import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  try {
    const auth = await createSupabaseServerClient();
    const { data: { user }, error } = await auth.auth.getUser();
    if (error || !user) return fail("Sign in with your public CybaKong email and password to continue.", 401);
    const { data: root, error: permissionError } = await auth.rpc("is_cybakong_public_root_admin" as never);
    if (permissionError) return fail("Root Admin permission could not be verified.", 503);
    if (root !== true) return fail("You are not authorised to access public Root Admin operations.", 403);
    if (new URL(request.url).searchParams.get("access") === "1") {
      return NextResponse.json({ access: true }, { headers: { "Cache-Control": "private, no-store" } });
    }

    const db = createSupabaseAdminClient() as unknown as SupabaseClient<any>;
    const { data: competitions, error: competitionsError } = await db.from("intercommunity_competitions")
      .select("*").order("created_at", { ascending: false }).limit(200);
    if (competitionsError) throw competitionsError;
    const rows = competitions || [];
    const communityIds = [...new Set(rows.flatMap((row: any) => [row.community_a_id, row.community_b_id]).filter(Boolean))];
    const competitionIds = rows.map((row: any) => row.id);
    const [{ data: communities, error: communityError }, { data: players, error: playersError }] = await Promise.all([
      communityIds.length ? db.from("competition_communities").select("id,name,community_type").in("id", communityIds) : Promise.resolve({ data: [], error: null }),
      competitionIds.length ? db.from("intercommunity_competition_players").select("competition_id,community_id,user_id,baseline_xp").in("competition_id", competitionIds) : Promise.resolve({ data: [], error: null }),
    ]);
    if (communityError) throw communityError;
    if (playersError) throw playersError;
    const playerRows = players || [];
    const userIds = [...new Set(playerRows.map((p: any) => p.user_id).filter(Boolean))];
    const [{ data: profiles, error: profileError }, { data: memberships, error: memberError }] = await Promise.all([
      userIds.length ? db.from("profiles").select("id,username,display_name").in("id", userIds) : Promise.resolve({ data: [], error: null }),
      communityIds.length ? db.from("competition_community_members").select("community_id,user_id,role,joined_at").in("community_id", communityIds) : Promise.resolve({ data: [], error: null }),
    ]);
    if (profileError) throw profileError;
    if (memberError) throw memberError;
    const memberRows = memberships || [];
    const candidateIds = [...new Set(memberRows.map((m: any) => m.user_id).filter((id: string) => !userIds.includes(id)))];
    const { data: candidateProfiles, error: candidateError } = candidateIds.length
      ? await db.from("profiles").select("id,username,display_name").in("id", candidateIds)
      : { data: [], error: null };
    if (candidateError) throw candidateError;
    const communityMap = new Map((communities || []).map((c: any) => [c.id, c]));
    const profileMap = new Map([...(profiles || []), ...(candidateProfiles || [])].map((p: any) => [p.id, p]));
    const now = Date.now();
    const result = rows.map((competition: any) => {
      const roster = playerRows.filter((p: any) => p.competition_id === competition.id).map((p: any) => {
        const profile: any = profileMap.get(p.user_id);
        return { user_id: p.user_id, username: profile?.display_name || profile?.username || "CybaKong user", baseline_xp: Number(p.baseline_xp || 0), joined_at: null, availability: "not_recorded", confirmation: "not_recorded", community_id: p.community_id };
      });
      const selected = new Set(roster.map((p: any) => p.user_id));
      const candidates = (communityId: string) => memberRows.filter((m: any) => m.community_id === communityId && !selected.has(m.user_id)).map((m: any) => {
        const profile: any = profileMap.get(m.user_id);
        return { user_id: m.user_id, username: profile?.display_name || profile?.username || null, role: m.role };
      });
      const start = new Date(competition.starts_at).getTime(), end = new Date(competition.ends_at).getTime();
      const lifecycle = competition.status !== "accepted" ? competition.status : now < start ? "accepted" : now <= end ? "active" : "completed";
      const communityA: any = communityMap.get(competition.community_a_id) || null;
      const communityB: any = communityMap.get(competition.community_b_id) || null;
      return {
        id: competition.id, title: competition.title, description: competition.description || "",
        starts_at: competition.starts_at, ends_at: competition.ends_at, status: competition.status, lifecycle,
        community_a: communityA, community_b: communityB,
        teams: {
          a: { participants: roster.filter((p: any) => p.community_id === competition.community_a_id), eligible_replacements: candidates(competition.community_a_id) },
          b: { participants: roster.filter((p: any) => p.community_id === competition.community_b_id), eligible_replacements: candidates(competition.community_b_id) },
        },
        roster_controls_enabled: false,
        roster_controls_note: "Availability and confirmation details are not stored in the public competition records. Roster changes remain read-only in this view.",
      };
    });
    return NextResponse.json({ competitions: result, read_only: true }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Public Root Admin Competition Operations] Failed:", error);
    return fail("Competition operations could not be loaded. Please try again.", 503);
  }
}
