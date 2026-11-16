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
async function identity(request: NextRequest) {
  const session = readSession(request.cookies.get(COOKIE)?.value);
  if (!session) return { response: fail("Your Pi session has expired. Sign in with Pi again.", 401) };
  const db = admin();
  const { data: profile, error } = await db.from("cybertrust_pi_profiles")
    .select("pi_uid,pi_username").eq("pi_uid", session.uid).maybeSingle();
  if (error) throw error;
  if (!profile) return { response: fail("Your Pi profile could not be verified.", 403) };
  const { data: role, error: roleError } = await db.from("cybertrust_pi_community_moderators")
    .select("pi_uid").eq("pi_uid", session.uid).eq("is_active", true).maybeSingle();
  if (roleError) throw roleError;
  return { db, session, isModerator: !!role };
}
const uuid = (v: unknown): v is string => typeof v === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v);

export async function GET(request: NextRequest) {
  try {
    const auth = await identity(request);
    if (auth.response) return auth.response;
    const { data, error } = await auth.db!.from("cybertrust_pi_community_announcements")
      .select("id,author_pi_uid,title,content,status,is_pinned,published_at,updated_at")
      .in("status", auth.isModerator ? ["published", "archived"] : ["published"]).order("is_pinned", { ascending: false })
      .order("published_at", { ascending: false }).limit(20);
    if (error) throw error;
    const authorIds = [...new Set((data || []).map(item => item.author_pi_uid))];
    const { data: authors, error: authorError } = authorIds.length
      ? await auth.db!.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", authorIds)
      : { data: [], error: null };
    if (authorError) throw authorError;
    const names = new Map((authors || []).map(author => [author.pi_uid, author.pi_username]));
    return NextResponse.json({
      announcements: (data || []).map(item => ({ ...item, author_username: names.get(item.author_pi_uid) || "CyberTrust moderator" })),
      isModerator: auth.isModerator
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Pi Community] Announcements load failed:", error);
    return fail("Official announcements could not be loaded.", 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  try {
    const auth = await identity(request);
    if (auth.response) return auth.response;
    if (!auth.isModerator) return fail("Only active community moderators can publish official announcements.", 403);
    let body: unknown;
    try { body = await request.json(); } catch { return fail("Provide a valid announcement.", 400); }
    const input = body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : {};
    const title = typeof input.title === "string" ? input.title.trim() : "";
    const content = typeof input.content === "string" ? input.content.trim() : "";
    if (title.length < 5 || title.length > 180) return fail("The announcement title must contain 5–180 characters.", 400);
    if (content.length < 10 || content.length > 8000) return fail("Announcement content must contain 10–8,000 characters.", 400);
    const { data, error } = await auth.db!.from("cybertrust_pi_community_announcements")
      .insert({ author_pi_uid: auth.session!.uid, title, content })
      .select("id,author_pi_uid,title,content,status,is_pinned,published_at,updated_at").single();
    if (error) throw error;
    const { error: auditError } = await auth.db!.from("cybertrust_pi_community_moderation_audit").insert({
      moderator_pi_uid: auth.session!.uid, announcement_id: data.id, action: "publish_announcement",
      details: { title }
    });
    if (auditError) throw auditError;
    return NextResponse.json({ announcement: { ...data, author_username: auth.session!.username } }, {
      status: 201, headers: { "Cache-Control": "no-store" }
    });
  } catch (error) {
    console.error("[Pi Community] Announcement publish failed:", error);
    return fail("The announcement could not be published.", 503);
  }
}

export async function PATCH(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  try {
    const auth = await identity(request);
    if (auth.response) return auth.response;
    if (!auth.isModerator) return fail("Only active community moderators can manage official announcements.", 403);
    let body: unknown;
    try { body = await request.json(); } catch { return fail("Provide a valid announcement action.", 400); }
    const input = body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : {};
    if (!uuid(input.id) || typeof input.action !== "string") return fail("Provide a valid announcement and action.", 400);
    const { data: existing, error: existingError } = await auth.db!.from("cybertrust_pi_community_announcements")
      .select("id,title,content,status,is_pinned").eq("id", input.id).maybeSingle();
    if (existingError) throw existingError;
    if (!existing) return fail("That announcement could not be found.", 404);
    let patch: Record<string, unknown>, auditAction: string;
    if (input.action === "edit") {
      const title = typeof input.title === "string" ? input.title.trim() : "";
      const content = typeof input.content === "string" ? input.content.trim() : "";
      if (title.length < 5 || title.length > 180) return fail("The announcement title must contain 5–180 characters.", 400);
      if (content.length < 10 || content.length > 8000) return fail("Announcement content must contain 10–8,000 characters.", 400);
      if (existing.status !== "published") return fail("Archived announcements cannot be edited.", 409);
      patch = { title, content, updated_at: new Date().toISOString() }; auditAction = "update_announcement";
    } else if (input.action === "archive" || input.action === "restore") {
      patch = { status: input.action === "archive" ? "archived" : "published", updated_at: new Date().toISOString() };
      auditAction = input.action === "archive" ? "archive_announcement" : "publish_announcement";
    } else if (input.action === "pin" || input.action === "unpin") {
      patch = { is_pinned: input.action === "pin", updated_at: new Date().toISOString() };
      auditAction = input.action === "pin" ? "pin_announcement" : "unpin_announcement";
    } else return fail("Choose a valid announcement action.", 400);
    const { data, error } = await auth.db!.from("cybertrust_pi_community_announcements")
      .update(patch).eq("id", input.id).select("id,author_pi_uid,title,content,status,is_pinned,published_at,updated_at").single();
    if (error) throw error;
    const { error: auditError } = await auth.db!.from("cybertrust_pi_community_moderation_audit").insert({
      moderator_pi_uid: auth.session!.uid, announcement_id: input.id, action: auditAction,
      details: { requested_action: input.action, title: data.title }
    });
    if (auditError) throw auditError;
    return NextResponse.json({ announcement: data }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[Pi Community] Announcement update failed:", error);
    return fail("The announcement could not be updated.", 503);
  }
}
