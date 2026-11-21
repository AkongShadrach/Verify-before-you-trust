import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type PiSession = { uid: string; username: string; exp: number };
const COOKIE = "cybertrust_pi_session";

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function readSession(request: NextRequest): PiSession | null {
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
    return session.uid && Number.isFinite(session.exp) && session.exp > Math.floor(Date.now() / 1000) ? session : null;
  } catch { return null; }
}

export async function GET(request: NextRequest) {
  const session = readSession(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
  if (!rootUid) return fail("Root Admin access has not been configured.", 503);
  if (session.uid !== rootUid) return fail("You are not authorised to administer communities.", 403);
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return fail("The Pi database connection is not configured.", 503);

  const search = (request.nextUrl.searchParams.get("q") || "").trim().slice(0, 80).replace(/[^a-zA-Z0-9 _-]/g, "");
  const page = Math.max(1, Math.min(10000, Number(request.nextUrl.searchParams.get("page")) || 1));
  const pageSize = 20, from = (page - 1) * pageSize;
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });

  try {
    let query = db.from("cybertrust_pi_competition_communities")
      .select("id,name,description,community_type,created_by_pi_uid,created_at", { count: "exact" })
      .order("created_at", { ascending: false }).range(from, from + pageSize - 1);
    if (search) query = query.ilike("name", `%${search}%`);
    const { data: communities, error, count } = await query;
    if (error) throw error;

    const ids = (communities || []).map(c => c.id);
    const owners = [...new Set((communities || []).map(c => c.created_by_pi_uid))];
    const [{ data: members, error: memberError }, { data: profiles, error: profileError }] = await Promise.all([
      ids.length ? db.from("cybertrust_pi_competition_community_members")
        .select("community_id,pi_uid,role").in("community_id", ids)
        : Promise.resolve({ data: [], error: null }),
      owners.length ? db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", owners)
        : Promise.resolve({ data: [], error: null }),
    ]);
    if (memberError) throw memberError;
    if (profileError) throw profileError;
    const counts = new Map<string, { total: number; admins: number }>();
    for (const member of members || []) {
      const current = counts.get(member.community_id) || { total: 0, admins: 0 };
      current.total++;
      if (member.role === "owner" || member.role === "admin") current.admins++;
      counts.set(member.community_id, current);
    }
    const names = new Map((profiles || []).map(p => [p.pi_uid, p.pi_username]));
    return NextResponse.json({
      communities: (communities || []).map(c => ({
        id: c.id, name: c.name, description: c.description, community_type: c.community_type,
        owner_pi_uid: c.created_by_pi_uid, owner_username: names.get(c.created_by_pi_uid) || "Pi account",
        created_at: c.created_at, member_count: counts.get(c.id)?.total || 0,
        administrator_count: counts.get(c.id)?.admins || 0, status: "active",
      })),
      pagination: { page, page_size: pageSize, total: count || 0, total_pages: Math.max(1, Math.ceil((count || 0) / pageSize)) },
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Root Admin Communities] Directory failed:", error);
    return fail("The community directory could not be loaded. Please try again.", 503);
  }
}
