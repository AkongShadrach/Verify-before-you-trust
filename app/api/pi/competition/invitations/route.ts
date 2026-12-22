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
function getSession(request: NextRequest) {
  return readSession(request.cookies.get(COOKIE_NAME)?.value);
}

export async function GET(request: NextRequest) {
  const session = getSession(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  try {
    const db = admin();
    const { data: me, error: meError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid,pi_username").eq("pi_uid", session.uid).maybeSingle();
    if (meError) throw meError;
    if (!me) return fail("Your Pi profile could not be verified.", 403);

    const query = (request.nextUrl.searchParams.get("q") || "").trim().replace(/[,%()]/g, " ").slice(0, 60);
    if (query.length) {
      if (query.length < 2) return NextResponse.json({ players: [] }, { headers: { "Cache-Control": "no-store" } });
      const { data: players, error } = await db.from("cybertrust_pi_profiles")
        .select("pi_uid,pi_username").neq("pi_uid", session.uid)
        .ilike("pi_username", `%${query}%`).order("pi_username").limit(20);
      if (error) throw error;
      return NextResponse.json({ players: (players || []).map(p => ({ pi_uid: p.pi_uid, username: p.pi_username })) },
        { headers: { "Cache-Control": "private, no-store" } });
    }

    const { data: invitations, error } = await db.from("cybertrust_pi_competition_invitations")
      .select("id,inviter_pi_uid,invitee_pi_uid,status,created_at,responded_at")
      .or(`inviter_pi_uid.eq.${session.uid},invitee_pi_uid.eq.${session.uid}`)
      .order("created_at", { ascending: false }).limit(100);
    if (error) throw error;
    const rows = invitations || [];
    const otherIds = [...new Set(rows.map(row => row.inviter_pi_uid === session.uid ? row.invitee_pi_uid : row.inviter_pi_uid))];
    const { data: profiles, error: profilesError } = otherIds.length
      ? await db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", otherIds)
      : { data: [], error: null };
    if (profilesError) throw profilesError;
    const names = new Map((profiles || []).map(p => [p.pi_uid, p.pi_username]));
    return NextResponse.json({
      invitations: rows.map(row => {
        const incoming = row.invitee_pi_uid === session.uid;
        const otherUid = incoming ? row.inviter_pi_uid : row.invitee_pi_uid;
        return { ...row, direction: incoming ? "incoming" : "outgoing", other_pi_uid: otherUid, other_username: names.get(otherUid) || "CyberTrust Pioneer" };
      }),
      user: { uid: me.pi_uid, username: me.pi_username },
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CyberTrust Competition] Invitation list failed:", error);
    return fail("We could not load competition invitations. Please try again.", 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = getSession(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body || typeof body.action !== "string") return fail("Invalid invitation request.", 400);
  try {
    const db = admin();
    const { data: me, error: meError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (meError) throw meError;
    if (!me) return fail("Your Pi profile could not be verified.", 403);

    if (body.action === "send") {
      const invitee = typeof body.invitee_pi_uid === "string" ? body.invitee_pi_uid : "";
      if (!invitee || invitee === session.uid) return fail("Choose another pioneer to challenge.", 400);
      const { data: target, error: targetError } = await db.from("cybertrust_pi_profiles")
        .select("pi_uid").eq("pi_uid", invitee).maybeSingle();
      if (targetError) throw targetError;
      if (!target) return fail("That CyberTrust pioneer could not be found.", 404);
      const { data, error } = await db.from("cybertrust_pi_competition_invitations")
        .insert({ inviter_pi_uid: session.uid, invitee_pi_uid: invitee })
        .select("id,status,created_at").single();
      if (error?.code === "23505") return fail("There is already a pending invitation between you and this pioneer.", 409);
      if (error) throw error;
      return NextResponse.json({ success: true, invitation: data }, { status: 201, headers: { "Cache-Control": "no-store" } });
    }

    if (body.action === "respond") {
      const id = typeof body.invitation_id === "string" ? body.invitation_id : "";
      const status = body.status;
      if (!id || (status !== "accepted" && status !== "declined")) return fail("Invalid invitation response.", 400);
      const { data: existing, error: existingError } = await db.from("cybertrust_pi_competition_invitations")
        .select("id,inviter_pi_uid,invitee_pi_uid,status").eq("id", id)
        .eq("invitee_pi_uid", session.uid).maybeSingle();
      if (existingError) throw existingError;
      if (!existing) return fail("This invitation could not be found for your account.", 404);
      if (existing.status === "pending") {
        const { data: updated, error: updateError } = await db.from("cybertrust_pi_competition_invitations")
          .update({ status, responded_at: new Date().toISOString() })
          .eq("id", id).eq("invitee_pi_uid", session.uid).eq("status", "pending")
          .select("id,status,inviter_pi_uid,invitee_pi_uid").maybeSingle();
        if (updateError) throw updateError;
        if (!updated) return fail("This invitation changed before your response was saved. Refresh and try again.", 409);
        Object.assign(existing, updated);
      } else if (existing.status !== status) {
        return fail("This invitation has already received a different response.", 409);
      }
      if (status === "accepted") {
        // Keep match creation idempotent here as well as in the database trigger.
        // This repairs environments where the trigger migration was not applied.
        const { error: matchError } = await db.from("cybertrust_pi_competition_matches")
          .upsert({
            invitation_id: existing.id,
            player_one_pi_uid: existing.inviter_pi_uid,
            player_two_pi_uid: existing.invitee_pi_uid,
          }, { onConflict: "invitation_id", ignoreDuplicates: true });
        if (matchError) throw matchError;
        const { data: match, error: verifyError } = await db.from("cybertrust_pi_competition_matches")
          .select("id,status").eq("invitation_id", existing.id).maybeSingle();
        if (verifyError) throw verifyError;
        if (!match) throw new Error("Accepted invitation did not produce a preparation match.");
        return NextResponse.json({ success: true, invitation: { id: existing.id, status: existing.status }, match },
          { headers: { "Cache-Control": "no-store" } });
      }
      return NextResponse.json({ success: true, invitation: { id: existing.id, status: existing.status } },
        { headers: { "Cache-Control": "no-store" } });
    }
    return fail("Unsupported invitation action.", 400);
  } catch (error) {
    console.error("[CyberTrust Competition] Invitation action failed:", error);
    return fail("We could not process this invitation. Please try again.", 503);
  }
}
