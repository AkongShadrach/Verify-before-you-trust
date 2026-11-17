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
async function context(request: NextRequest, communityId: string) {
  const session = sessionFor(request);
  if (!session) return { response: fail("Your Pi session has expired. Sign in with Pi again.", 401) };
  const db = admin();
  const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
    .select("pi_uid,pi_username").eq("pi_uid", session.uid).maybeSingle();
  if (profileError) throw profileError;
  if (!profile) return { response: fail("Your Pi profile could not be verified.", 403) };
  const { data: actor, error: actorError } = await db.from("cybertrust_pi_competition_community_members")
    .select("role").eq("community_id", communityId).eq("pi_uid", session.uid).maybeSingle();
  if (actorError) throw actorError;
  if (!actor) return { response: fail("You are not a member of this community.", 403) };
  return { db, uid: session.uid, role: actor.role as "owner" | "admin" | "member" };
}

type RouteContext = { params: Promise<{ communityId: string }> };

export async function GET(request: NextRequest, route: RouteContext) {
  try {
    const { communityId } = await route.params;
    const ctx = await context(request, communityId);
    if ("response" in ctx) return ctx.response;
    const { data: community, error: communityError } = await ctx.db.from("cybertrust_pi_competition_communities")
      .select("id,name,community_type,join_code,created_by_pi_uid,discovery_visibility,competition_requests_enabled").eq("id", communityId).maybeSingle();
    if (communityError) throw communityError;
    if (!community) return fail("Community not found.", 404);

    const { data: rows, error } = await ctx.db.from("cybertrust_pi_competition_community_members")
      .select("pi_uid,role,joined_at").eq("community_id", communityId)
      .order("role", { ascending: true }).order("joined_at", { ascending: true });
    if (error) throw error;
    const uids = (rows || []).map(row => row.pi_uid);
    const [{ data: profiles, error: profileError }, { data: progress, error: progressError }] = await Promise.all([
      uids.length ? ctx.db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", uids) : Promise.resolve({ data: [], error: null }),
      uids.length ? ctx.db.from("cybertrust_pi_progress").select("pi_uid,total_xp,current_level,current_streak,lessons_completed,challenges_completed").in("pi_uid", uids) : Promise.resolve({ data: [], error: null }),
    ]);
    if (profileError) throw profileError;
    if (progressError) throw progressError;
    const profileMap = new Map((profiles || []).map(row => [row.pi_uid, row]));
    const progressMap = new Map((progress || []).map(row => [row.pi_uid, row]));
    const members = (rows || []).map(row => ({
      pi_uid: row.pi_uid,
      username: profileMap.get(row.pi_uid)?.pi_username || "Pioneer",
      role: row.role,
      joined_at: row.joined_at,
      total_xp: progressMap.get(row.pi_uid)?.total_xp || 0,
      current_level: progressMap.get(row.pi_uid)?.current_level || 1,
      current_streak: progressMap.get(row.pi_uid)?.current_streak || 0,
      lessons_completed: progressMap.get(row.pi_uid)?.lessons_completed || 0,
      challenges_completed: progressMap.get(row.pi_uid)?.challenges_completed || 0,
      is_current_user: row.pi_uid === ctx.uid,
    }));
    members.sort((a, b) => b.total_xp - a.total_xp || a.joined_at.localeCompare(b.joined_at));
    return NextResponse.json({ community: { ...community, join_code: ctx.role === "owner" || ctx.role === "admin" ? community.join_code : null }, actor_role: ctx.role, members: members.map((m, i) => ({ ...m, rank: i + 1 })) },
      { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CyberTrust Team Competition] Member list failed:", error);
    return fail("We could not load community members right now.", 503);
  }
}

export async function PATCH(request: NextRequest, route: RouteContext) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  try {
    const { communityId } = await route.params;
    const ctx = await context(request, communityId);
    if ("response" in ctx) return ctx.response;
    const body = await request.json().catch(() => null) as Record<string, unknown> | null;
    const targetUid = typeof body?.pi_uid === "string" ? body.pi_uid : "";
    const role = body?.role;
    if (!targetUid || (role !== "admin" && role !== "member")) return fail("Choose a member and a valid role.");
    if (ctx.role !== "owner") return fail("Only the community owner can change administrator roles.", 403);
    if (targetUid === ctx.uid) return fail("The community owner cannot change their own role.", 409);
    const { data: target, error: targetError } = await ctx.db.from("cybertrust_pi_competition_community_members")
      .select("role").eq("community_id", communityId).eq("pi_uid", targetUid).maybeSingle();
    if (targetError) throw targetError;
    if (!target) return fail("That pioneer is not a member of this community.", 404);
    if (target.role === "owner") return fail("The owner role cannot be changed here.", 409);
    const { error } = await ctx.db.from("cybertrust_pi_competition_community_members")
      .update({ role }).eq("community_id", communityId).eq("pi_uid", targetUid);
    if (error) throw error;
    return NextResponse.json({ success: true, pi_uid: targetUid, role }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[CyberTrust Team Competition] Member role update failed:", error);
    return fail("We could not update that member's role. Please try again.", 503);
  }
}

export async function DELETE(request: NextRequest, route: RouteContext) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  try {
    const { communityId } = await route.params;
    const ctx = await context(request, communityId);
    if ("response" in ctx) return ctx.response;
    const targetUid = request.nextUrl.searchParams.get("pi_uid") || "";
    if (!targetUid) return fail("Choose a member to remove.");
    if (targetUid === ctx.uid) return fail("Use the leave community option to remove yourself.", 409);
    const { data: target, error: targetError } = await ctx.db.from("cybertrust_pi_competition_community_members")
      .select("role").eq("community_id", communityId).eq("pi_uid", targetUid).maybeSingle();
    if (targetError) throw targetError;
    if (!target) return fail("That pioneer is not a member of this community.", 404);
    if (target.role === "owner") return fail("The community owner cannot be removed.", 409);
    if (ctx.role === "admin" && target.role !== "member") return fail("Admins can only remove regular members.", 403);
    if (ctx.role !== "owner" && ctx.role !== "admin") return fail("You do not have permission to remove members.", 403);
    const { error } = await ctx.db.from("cybertrust_pi_competition_community_members")
      .delete().eq("community_id", communityId).eq("pi_uid", targetUid);
    if (error) throw error;
    return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[CyberTrust Team Competition] Member removal failed:", error);
    return fail("We could not remove that member. Please try again.", 503);
  }
}
