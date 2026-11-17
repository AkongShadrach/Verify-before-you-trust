import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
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
    const actual = Buffer.from(signature), wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as PiSession;
    return typeof payload.uid === "string" && typeof payload.username === "string" &&
      typeof payload.exp === "number" && payload.exp > Math.floor(Date.now() / 1000) ? payload : null;
  } catch { return null; }
}
function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CyberTrust community competition storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function sessionFor(request: NextRequest) {
  return readSession(request.cookies.get(COOKIE_NAME)?.value);
}
async function verified(db: ReturnType<typeof admin>, uid: string) {
  const { data, error } = await db.from("cybertrust_pi_profiles")
    .select("pi_uid,pi_username").eq("pi_uid", uid).maybeSingle();
  if (error) throw error;
  return data;
}
function joinCode() { return randomBytes(6).toString("hex").toUpperCase(); }

export async function GET(request: NextRequest) {
  const session = sessionFor(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  try {
    const db = admin();
    const profile = await verified(db, session.uid);
    if (!profile) return fail("Your Pi profile could not be verified.", 403);
    const q = (request.nextUrl.searchParams.get("q") || "").trim().replace(/[,%()]/g, " ").slice(0, 60);
    const discover = request.nextUrl.searchParams.get("discover") === "true";

    const { data: memberships, error: membershipError } = await db.from("cybertrust_pi_competition_community_members")
      .select("community_id,role,joined_at").eq("pi_uid", session.uid).order("joined_at", { ascending: false });
    if (membershipError) throw membershipError;
    const memberRows = memberships || [];
    const memberIds = memberRows.map(row => row.community_id);
    const { data: ownCommunities, error: ownError } = memberIds.length
      ? await db.from("cybertrust_pi_competition_communities").select("id,name,description,community_type,join_code,created_by_pi_uid,created_at,discovery_visibility,competition_requests_enabled").in("id", memberIds)
      : { data: [], error: null };
    if (ownError) throw ownError;
    const { data: counts, error: countError } = memberIds.length
      ? await db.from("cybertrust_pi_competition_community_members").select("community_id").in("community_id", memberIds)
      : { data: [], error: null };
    if (countError) throw countError;
    const countMap = new Map<string, number>();
    (counts || []).forEach(row => countMap.set(row.community_id, (countMap.get(row.community_id) || 0) + 1));
    const membershipMap = new Map(memberRows.map(row => [row.community_id, row]));
    const communities = (ownCommunities || []).map(row => ({
      ...row, role: membershipMap.get(row.id)?.role || "member",
      joined_at: membershipMap.get(row.id)?.joined_at, member_count: countMap.get(row.id) || 0,
    }));

    let discoverable: unknown[] = [];
    if (discover && q.length >= 2) {
      const { data, error } = await db.from("cybertrust_pi_competition_communities")
        .select("id,name,description,community_type,created_at,competition_requests_enabled")
        .eq("discovery_visibility", "discoverable").ilike("name", `%${q}%`).not("id", "in", memberIds.length ? `(${memberIds.join(",")})` : "(00000000-0000-0000-0000-000000000000)")
        .order("name").limit(20);
      if (error) throw error;
      const rows = data || [];
      const ids = rows.map(row => row.id);
      const { data: discoverCounts, error: discoverCountError } = ids.length
        ? await db.from("cybertrust_pi_competition_community_members").select("community_id").in("community_id", ids)
        : { data: [], error: null };
      if (discoverCountError) throw discoverCountError;
      const map = new Map<string, number>();
      (discoverCounts || []).forEach(row => map.set(row.community_id, (map.get(row.community_id) || 0) + 1));
      discoverable = rows.map(row => ({ ...row, member_count: map.get(row.id) || 0 }));
    }

    return NextResponse.json({ user: { pi_uid: profile.pi_uid, username: profile.pi_username }, communities, discoverable },
      { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CyberTrust Team Competition] Community list failed:", error);
    return fail("We could not load your communities right now.", 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = sessionFor(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body || typeof body.action !== "string") return fail("Provide a valid community action.");
  try {
    const db = admin();
    const profile = await verified(db, session.uid);
    if (!profile) return fail("Your Pi profile could not be verified.", 403);

    if (body.action === "create") {
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const description = typeof body.description === "string" ? body.description.trim() : "";
      const type = body.community_type;
      if (name.length < 3 || name.length > 80) return fail("Community name must be 3 to 80 characters.");
      if (description.length > 500) return fail("Description must be 500 characters or fewer.");
      if (type !== "school" && type !== "organization" && type !== "group") return fail("Choose a valid community type.");
      const { data: duplicate, error: duplicateError } = await db.from("cybertrust_pi_competition_communities")
        .select("id").ilike("name", name).limit(1);
      if (duplicateError) throw duplicateError;
      if (duplicate?.length) return fail("A community with that name already exists. Choose another name.", 409);
      let created: any = null;
      for (let attempt = 0; attempt < 3 && !created; attempt++) {
        const code = joinCode();
        const result = await db.from("cybertrust_pi_competition_communities")
          .insert({ name, description, community_type: type, created_by_pi_uid: session.uid, join_code: code })
          .select("id,name,description,community_type,join_code,created_at").single();
        if (!result.error) created = result.data;
        else if (result.error.code === "23505" && /join_code/i.test(result.error.message || "")) continue;
        else if (result.error.code === "23505") return fail("A community with that name already exists.", 409);
        else throw result.error;
      }
      if (!created) return fail("A unique join code could not be generated. Try again.", 503);
      const { error: memberError } = await db.from("cybertrust_pi_competition_community_members")
        .insert({ community_id: created.id, pi_uid: session.uid, role: "owner" });
      if (memberError) {
        await db.from("cybertrust_pi_competition_communities").delete().eq("id", created.id);
        throw memberError;
      }
      return NextResponse.json({ success: true, community: { ...created, role: "owner", member_count: 1 } },
        { status: 201, headers: { "Cache-Control": "no-store" } });
    }

    if (body.action === "update_preferences") {
      const id = typeof body.community_id === "string" ? body.community_id : "";
      const visibility = body.discovery_visibility;
      const requestsEnabled = body.competition_requests_enabled;
      if (!id || (visibility !== "private" && visibility !== "discoverable") || typeof requestsEnabled !== "boolean") return fail("Choose valid community discovery preferences.");
      const { data: member, error: memberError } = await db.from("cybertrust_pi_competition_community_members").select("role").eq("community_id", id).eq("pi_uid", session.uid).maybeSingle();
      if (memberError) throw memberError;
      if (!member || (member.role !== "owner" && member.role !== "admin")) return fail("Only community owners and admins can change these preferences.", 403);
      const { data, error } = await db.from("cybertrust_pi_competition_communities").update({ discovery_visibility: visibility, competition_requests_enabled: requestsEnabled }).eq("id", id).select("id,discovery_visibility,competition_requests_enabled").single();
      if (error) throw error;
      return NextResponse.json({ success: true, community: data }, { headers: { "Cache-Control": "no-store" } });
    }

    if (body.action === "join") {
      const code = typeof body.join_code === "string" ? body.join_code.trim().toUpperCase() : "";
      if (!/^[A-F0-9]{12}$/.test(code)) return fail("Enter a valid 12-character community join code.");
      const { data: community, error } = await db.from("cybertrust_pi_competition_communities")
        .select("id,name,description,community_type,created_at").eq("join_code", code).maybeSingle();
      if (error) throw error;
      if (!community) return fail("That community join code was not found.", 404);
      const { error: memberError } = await db.from("cybertrust_pi_competition_community_members")
        .insert({ community_id: community.id, pi_uid: session.uid, role: "member" });
      if (memberError?.code === "23505") return fail("You are already a member of this community.", 409);
      if (memberError) throw memberError;
      return NextResponse.json({ success: true, community }, { status: 201, headers: { "Cache-Control": "no-store" } });
    }

    if (body.action === "leave") {
      const id = typeof body.community_id === "string" ? body.community_id : "";
      if (!id) return fail("Choose a community to leave.");
      const { data: member, error } = await db.from("cybertrust_pi_competition_community_members")
        .select("role").eq("community_id", id).eq("pi_uid", session.uid).maybeSingle();
      if (error) throw error;
      if (!member) return fail("You are not a member of this community.", 404);
      if (member.role === "owner") return fail("The community owner must transfer ownership or delete the community before leaving.", 409);
      const { error: deleteError } = await db.from("cybertrust_pi_competition_community_members")
        .delete().eq("community_id", id).eq("pi_uid", session.uid);
      if (deleteError) throw deleteError;
      return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
    }

    if (body.action === "rotate_code") {
      const id = typeof body.community_id === "string" ? body.community_id : "";
      if (!id) return fail("Choose a community.");
      const { data: member, error } = await db.from("cybertrust_pi_competition_community_members")
        .select("role").eq("community_id", id).eq("pi_uid", session.uid).maybeSingle();
      if (error) throw error;
      if (!member || (member.role !== "owner" && member.role !== "admin")) return fail("Only community owners and admins can reset the join code.", 403);
      const { data, error: updateError } = await db.from("cybertrust_pi_competition_communities")
        .update({ join_code: joinCode() }).eq("id", id).select("id,join_code").single();
      if (updateError) throw updateError;
      return NextResponse.json({ success: true, community: data }, { headers: { "Cache-Control": "no-store" } });
    }

    return fail("Unsupported community action.");
  } catch (error) {
    console.error("[CyberTrust Team Competition] Community action failed:", error);
    return fail("We could not complete that community action. Please try again.", 503);
  }
}
