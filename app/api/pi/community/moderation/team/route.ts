import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Session = { uid: string; username: string; exp: number };
const COOKIE = "cybertrust_pi_session";

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function readSession(value?: string): Session | null {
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
function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Community storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
async function authorize(request: NextRequest) {
  const session = readSession(request.cookies.get(COOKIE)?.value);
  if (!session) return { response: fail("Your Pi session has expired. Sign in with Pi again.", 401) };
  const db = admin();
  const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
    .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
  if (profileError) throw profileError;
  if (!profile) return { response: fail("Your Pi profile could not be verified.", 403) };
  const { data: membership, error } = await db.from("cybertrust_pi_community_moderators")
    .select("pi_uid").eq("pi_uid", session.uid).eq("is_active", true).maybeSingle();
  if (error) throw error;
  if (!membership) return { response: fail("Only active moderators can manage the moderator team.", 403) };
  return { db, session };
}

export async function GET(request: NextRequest) {
  try {
    const auth = await authorize(request);
    if (auth.response) return auth.response;
    const q = (request.nextUrl.searchParams.get("q") || "").trim().replace(/[^a-zA-Z0-9_@.-]/g, "").slice(0, 60);
    const [{ data: members, error: memberError }, { data: roles, error: roleError }] = await Promise.all([
      q.length >= 2
        ? auth.db!.from("cybertrust_pi_profiles").select("pi_uid,pi_username")
            .or("pi_username.ilike.%"+q+"%,pi_uid.ilike.%"+q+"%").order("pi_username").limit(12)
        : Promise.resolve({ data: [], error: null }),
      auth.db!.from("cybertrust_pi_community_moderators")
        .select("pi_uid,granted_at,granted_by,is_active").order("granted_at", { ascending: false }).limit(100),
    ]);
    if (memberError) throw memberError;
    if (roleError) throw roleError;
    const ids = [...new Set((roles || []).flatMap(role => [role.pi_uid, role.granted_by]).filter(Boolean))];
    const { data: profiles, error: profileError } = ids.length
      ? await auth.db!.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", ids)
      : { data: [], error: null };
    if (profileError) throw profileError;
    const names = new Map((profiles || []).map(p => [p.pi_uid, p.pi_username]));
    return NextResponse.json({
      members: (members || []).map(member => ({ ...member, is_moderator: (roles || []).some(r => r.pi_uid === member.pi_uid && r.is_active) })),
      moderators: (roles || []).map(role => ({
        ...role, username: names.get(role.pi_uid) || "CyberTrust member",
        appointed_by: names.get(role.granted_by) || "System"
      }))
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Pi Community] Moderator team load failed:", error);
    return fail("The moderator team could not be loaded.", 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  try {
    const auth = await authorize(request);
    if (auth.response) return auth.response;
    let body: unknown;
    try { body = await request.json(); } catch { return fail("Provide a valid member selection.", 400); }
    const piUid = body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>).pi_uid : null;
    if (typeof piUid !== "string" || !piUid.trim() || piUid.length > 256)
      return fail("Choose a valid CyberTrust member.", 400);
    const { data: profile, error: profileError } = await auth.db!.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", piUid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("That Pi UID does not match an existing CyberTrust member.", 404);
    const { data: existing, error: existingError } = await auth.db!.from("cybertrust_pi_community_moderators")
      .select("pi_uid,is_active").eq("pi_uid", piUid).maybeSingle();
    if (existingError) throw existingError;
    if (existing?.is_active) return fail("This member is already an active moderator.", 409);
    let result;
    if (existing) {
      result = await auth.db!.from("cybertrust_pi_community_moderators")
        .update({ is_active: true, granted_by: auth.session!.uid, granted_at: new Date().toISOString() })
        .eq("pi_uid", piUid).select("pi_uid,is_active,granted_at,granted_by").single();
    } else {
      result = await auth.db!.from("cybertrust_pi_community_moderators")
        .insert({ pi_uid: piUid, granted_by: auth.session!.uid })
        .select("pi_uid,is_active,granted_at,granted_by").single();
    }
    if (result.error) throw result.error;
    const { error: auditError } = await auth.db!.from("cybertrust_pi_community_moderation_audit").insert({
      moderator_pi_uid: auth.session!.uid, target_moderator_pi_uid: piUid,
      action: existing ? "activate_moderator" : "grant_moderator",
      details: { is_active: true }
    });
    if (auditError) throw auditError;
    return NextResponse.json({ moderator: result.data }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[Pi Community] Moderator appointment failed:", error);
    return fail("The moderator appointment could not be completed.", 503);
  }
}

export async function PATCH(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  try {
    const auth = await authorize(request);
    if (auth.response) return auth.response;
    let body: unknown;
    try { body = await request.json(); } catch { return fail("Provide a valid moderator update.", 400); }
    const input = body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : {};
    const piUid = input.pi_uid;
    const active = input.is_active;
    if (typeof piUid !== "string" || !piUid.trim() || typeof active !== "boolean")
      return fail("Provide a moderator Pi UID and active status.", 400);
    const { data: target, error: targetError } = await auth.db!.from("cybertrust_pi_community_moderators")
      .select("pi_uid,is_active").eq("pi_uid", piUid).maybeSingle();
    if (targetError) throw targetError;
    if (!target) return fail("That moderator appointment could not be found.", 404);
    if (target.is_active === active) return fail("The moderator already has that status.", 409);
    if (!active) {
      const { count, error: countError } = await auth.db!.from("cybertrust_pi_community_moderators")
        .select("pi_uid", { count: "exact", head: true }).eq("is_active", true);
      if (countError) throw countError;
      if ((count || 0) <= 1) return fail("At least one active moderator must remain.", 409);
    }
    const { data, error } = await auth.db!.from("cybertrust_pi_community_moderators")
      .update({ is_active: active }).eq("pi_uid", piUid)
      .select("pi_uid,is_active,granted_at,granted_by").single();
    if (error) throw error;
    const { error: auditError } = await auth.db!.from("cybertrust_pi_community_moderation_audit").insert({
      moderator_pi_uid: auth.session!.uid, target_moderator_pi_uid: piUid,
      action: active ? "activate_moderator" : "deactivate_moderator",
      details: { previous_is_active: target.is_active, is_active: active }
    });
    if (auditError) throw auditError;
    return NextResponse.json({ moderator: data }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[Pi Community] Moderator status update failed:", error);
    return fail("The moderator status could not be updated.", 503);
  }
}
