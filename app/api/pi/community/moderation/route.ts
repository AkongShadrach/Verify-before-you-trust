import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Session = { uid: string; username: string; exp: number };
const COOKIE = "cybertrust_pi_session";
const STATUSES = ["reviewing", "resolved", "dismissed"] as const;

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
async function moderator(request: NextRequest) {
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
  if (!membership) return { response: fail("You are not authorized to access community moderation.", 403) };
  return { db, session };
}

export async function GET(request: NextRequest) {
  try {
    const auth = await moderator(request);
    if (auth.response) return auth.response;
    if (request.nextUrl.searchParams.get("access") === "1") {
      return NextResponse.json({ authorized: true }, { headers: { "Cache-Control": "private, no-store" } });
    }
    if (request.nextUrl.searchParams.get("history") === "1") {
      const { data: events, error: historyError } = await auth.db!.from("cybertrust_pi_community_moderation_audit")
        .select("id,moderator_pi_uid,action,topic_id,reply_id,report_id,target_moderator_pi_uid,announcement_id,details,created_at")
        .order("created_at", { ascending: false }).limit(100);
      if (historyError) throw historyError;
      const moderatorIds = [...new Set((events || []).map(event => event.moderator_pi_uid))];
      const { data: profiles, error: profilesError } = moderatorIds.length
        ? await auth.db!.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", moderatorIds)
        : { data: [], error: null };
      if (profilesError) throw profilesError;
      const profileMap = new Map((profiles || []).map(profile => [profile.pi_uid, profile.pi_username]));
      return NextResponse.json({
        events: (events || []).map(event => ({
          ...event, moderator_username: profileMap.get(event.moderator_pi_uid) || "CyberTrust moderator"
        }))
      }, { headers: { "Cache-Control": "private, no-store" } });
    }
    const status = request.nextUrl.searchParams.get("status") || "open";
    if (!["open", "reviewing", "resolved", "dismissed", "all"].includes(status))
      return fail("Choose a valid report status.", 400);
    let query = auth.db!.from("cybertrust_pi_community_reports")
      .select("id,reporter_pi_uid,topic_id,reply_id,reason,details,status,created_at")
      .order("created_at", { ascending: false }).limit(100);
    if (status !== "all") query = query.eq("status", status);
    const { data: reports, error } = await query;
    if (error) throw error;
    const topicIds = [...new Set((reports || []).map(r => r.topic_id).filter(Boolean))] as string[];
    const replyIds = [...new Set((reports || []).map(r => r.reply_id).filter(Boolean))] as string[];
    const [{ data: topics, error: topicError }, { data: replies, error: replyError }] = await Promise.all([
      topicIds.length ? auth.db!.from("cybertrust_pi_community_topics")
        .select("id,pi_uid,pi_username,title,content,status,is_pinned").in("id", topicIds) : Promise.resolve({ data: [], error: null }),
      replyIds.length ? auth.db!.from("cybertrust_pi_community_replies")
        .select("id,topic_id,pi_uid,pi_username,content,status").in("id", replyIds) : Promise.resolve({ data: [], error: null }),
    ]);
    if (topicError) throw topicError;
    if (replyError) throw replyError;
    const topicMap = new Map((topics || []).map(item => [item.id, item]));
    const replyMap = new Map((replies || []).map(item => [item.id, item]));
    return NextResponse.json({
      reports: (reports || []).map(report => ({
        ...report,
        target: report.topic_id ? { type: "topic", content: topicMap.get(report.topic_id) || null }
          : { type: "reply", content: replyMap.get(report.reply_id) || null },
      })),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Pi Community] Moderation queue failed:", error);
    return fail("The moderation queue could not be loaded.", 503);
  }
}

export async function PATCH(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  try {
    const auth = await moderator(request);
    if (auth.response) return auth.response;
    let body: unknown;
    try { body = await request.json(); } catch { return fail("Provide a valid moderation action.", 400); }
    if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide a valid moderation action.", 400);
    const input = body as Record<string, unknown>;
    const id = typeof input.reportId === "string" ? input.reportId : "";
    const status = typeof input.status === "string" ? input.status : "";
    const action = typeof input.action === "string" ? input.action : "";
    const topicId = typeof input.topicId === "string" ? input.topicId : "";
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (action === "pin_topic" || action === "unpin_topic") {
      if (!uuidPattern.test(topicId)) return fail("The discussion identifier is invalid.", 400);
      const { data: topic, error: topicError } = await auth.db!.from("cybertrust_pi_community_topics")
        .select("id,status,is_pinned").eq("id", topicId).maybeSingle();
      if (topicError) throw topicError;
      if (!topic || !["published", "locked"].includes(topic.status))
        return fail("That discussion is unavailable.", 404);
      const pinned = action === "pin_topic";
      const { data: updated, error: updateError } = await auth.db!.from("cybertrust_pi_community_topics")
        .update({ is_pinned: pinned, updated_at: new Date().toISOString() })
        .eq("id", topicId).select("id,is_pinned").maybeSingle();
      if (updateError) throw updateError;
      if (!updated) return fail("The discussion could not be updated.", 409);
      const { error: auditError } = await auth.db!.from("cybertrust_pi_community_moderation_audit").insert({
        moderator_pi_uid: auth.session!.uid, action, topic_id: topicId,
        details: { previous_is_pinned: topic.is_pinned, is_pinned: pinned }
      });
      if (auditError) throw auditError;
      return NextResponse.json({ topic: updated, action }, { headers: { "Cache-Control": "no-store" } });
    }
    if (!uuidPattern.test(id)) return fail("The report identifier is invalid.", 400);
    if (action) {
      if (!["remove_content", "lock_topic", "unlock_topic"].includes(action))
        return fail("Choose a valid content moderation action.", 400);
      const { data: report, error: reportError } = await auth.db!.from("cybertrust_pi_community_reports")
        .select("id,topic_id,reply_id").eq("id", id).maybeSingle();
      if (reportError) throw reportError;
      if (!report) return fail("That report could not be found.", 404);
      if (action === "remove_content") {
        if (report.topic_id) {
          const { data, error } = await auth.db!.from("cybertrust_pi_community_topics")
            .update({ status: "removed", updated_at: new Date().toISOString() })
            .eq("id", report.topic_id).in("status", ["published", "locked"]).select("id").maybeSingle();
          if (error) throw error;
          if (!data) return fail("The reported discussion is already unavailable.", 409);
        } else {
          const { data, error } = await auth.db!.from("cybertrust_pi_community_replies")
            .update({ status: "removed", updated_at: new Date().toISOString() })
            .eq("id", report.reply_id).eq("status", "published").select("id").maybeSingle();
          if (error) throw error;
          if (!data) return fail("The reported reply is already unavailable.", 409);
        }
      } else {
        if (!report.topic_id) return fail("Only a discussion can be locked or unlocked.", 400);
        const nextStatus = action === "lock_topic" ? "locked" : "published";
        const { data, error } = await auth.db!.from("cybertrust_pi_community_topics")
          .update({ status: nextStatus, updated_at: new Date().toISOString() })
          .eq("id", report.topic_id).in("status", ["published", "locked"]).select("id").maybeSingle();
        if (error) throw error;
        if (!data) return fail("The reported discussion is no longer available.", 409);
      }
      const { data: updatedReport, error: updateError } = await auth.db!.from("cybertrust_pi_community_reports")
        .update({ status: "resolved" }).eq("id", id).select("id,status").maybeSingle();
      if (updateError) throw updateError;
      const { error: auditError } = await auth.db!.from("cybertrust_pi_community_moderation_audit").insert({
        moderator_pi_uid: auth.session!.uid, action,
        topic_id: report.topic_id, reply_id: report.reply_id, report_id: id,
        details: { report_status: updatedReport?.status ?? "unknown" }
      });
      if (auditError) throw auditError;
      return NextResponse.json({ report: updatedReport, action }, { headers: { "Cache-Control": "no-store" } });
    }
    if (!(STATUSES as readonly string[]).includes(status)) return fail("Choose reviewing, resolved, or dismissed.", 400);
    const { data, error } = await auth.db!.from("cybertrust_pi_community_reports")
      .update({ status }).eq("id", id).select("id,status").maybeSingle();
    if (error) throw error;
    if (!data) return fail("That report could not be found.", 404);
    const { data: reportTarget, error: targetError } = await auth.db!.from("cybertrust_pi_community_reports")
      .select("topic_id,reply_id").eq("id", id).maybeSingle();
    if (targetError) throw targetError;
    const { error: auditError } = await auth.db!.from("cybertrust_pi_community_moderation_audit").insert({
      moderator_pi_uid: auth.session!.uid, action: "update_report_status",
      topic_id: reportTarget?.topic_id, reply_id: reportTarget?.reply_id, report_id: id,
      details: { status }
    });
    if (auditError) throw auditError;
    return NextResponse.json({ report: data }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[Pi Community] Moderation update failed:", error);
    return fail("The moderation action could not be completed.", 503);
  }
}
