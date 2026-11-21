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
function sessionFrom(request: NextRequest): PiSession | null {
  const token = request.cookies.get(COOKIE)?.value;
  const secret = process.env.PI_SESSION_SECRET;
  if (!token || !secret || secret.length < 32) return null;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    const expected = createHmac("sha256", secret).update(payload).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const value = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PiSession;
    return value.uid && Number.isFinite(value.exp) && value.exp > Math.floor(Date.now() / 1000) ? value : null;
  } catch { return null; }
}
async function adminDb(request: NextRequest) {
  const session = sessionFrom(request);
  if (!session) return { error: fail("Your Pi session has expired. Sign in with Pi again.", 401) } as const;
  const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
  if (!rootUid) return { error: fail("Root Admin access has not been configured.", 503) } as const;
  if (session.uid !== rootUid) return { error: fail("You are not authorised to manage Pi support cases.", 403) } as const;
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return { error: fail("The Pi database connection is not configured.", 503) } as const;
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
  const { data: profile, error } = await db.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
  if (error) return { error: fail("Root Admin identity could not be verified.", 503) } as const;
  if (!profile) return { error: fail("Your Pi profile could not be verified.", 403) } as const;
  return { db, uid: session.uid } as const;
}

export async function GET(request: NextRequest) {
  const auth = await adminDb(request);
  if ("error" in auth) return auth.error;
  const params = request.nextUrl.searchParams;
  const q = (params.get("q") || "").trim().slice(0, 80).replace(/[,%()]/g, "");
  const status = params.get("status") || "all";
  const type = params.get("type") || "all";
  const page = Math.max(1, Math.min(10000, Number(params.get("page")) || 1));
  const size = 25;
  try {
    let query = auth.db.from("cybakong_pi_support_cases")
      .select("id,case_number,pi_uid,case_type,category,subject,description,status,priority,assigned_admin_pi_uid,resolution_summary,created_at,updated_at,resolved_at,closed_at,cybertrust_pi_profiles!cybakong_pi_support_cases_pi_uid_fkey(pi_username)", { count: "exact" })
      .order("created_at", { ascending: false }).range((page - 1) * size, page * size - 1);
    if (status !== "all") query = query.eq("status", status);
    if (type !== "all") query = query.eq("case_type", type);
    if (q) query = query.or(`subject.ilike.%${q}%,description.ilike.%${q}%,pi_uid.ilike.%${q}%`);
    const { data, error, count } = await query;
    if (error) throw error;
    const ids = (data || []).map((item: any) => item.id);
    const notesResult = ids.length ? await auth.db.from("cybakong_pi_support_case_notes").select("id,case_id,author_pi_uid,note,is_internal,created_at").in("case_id", ids).order("created_at", { ascending: true }) : { data: [], error: null };
    if (notesResult.error) throw notesResult.error;
    return NextResponse.json({
      cases: (data || []).map((item: any) => ({ ...item, profile: Array.isArray(item.cybertrust_pi_profiles) ? item.cybertrust_pi_profiles[0] : item.cybertrust_pi_profiles, notes: (notesResult.data || []).filter((note: any) => note.case_id === item.id) })),
      pagination: { page, page_size: size, total: count || 0, total_pages: Math.max(1, Math.ceil((count || 0) / size)) },
      generated_at: new Date().toISOString(),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Root Admin Support] Load failed:", error);
    return fail("Pi consultancy and support cases could not be loaded.", 503);
  }
}

export async function POST(request: NextRequest) {
  const auth = await adminDb(request);
  if ("error" in auth) return auth.error;
  try {
    const body = await request.json();
    const caseId = typeof body.case_id === "string" ? body.case_id : "";
    const note = typeof body.note === "string" ? body.note.trim().slice(0, 5000) : "";
    if (!caseId || !note) return fail("A case and a non-empty internal note are required.", 400);
    const { data: existing, error: lookupError } = await auth.db.from("cybakong_pi_support_cases").select("id").eq("id", caseId).maybeSingle();
    if (lookupError) throw lookupError;
    if (!existing) return fail("The selected case could not be found.", 404);
    const { data, error } = await auth.db.from("cybakong_pi_support_case_notes").insert({ case_id: caseId, author_pi_uid: auth.uid, note, is_internal: true }).select("id,case_id,author_pi_uid,note,is_internal,created_at").single();
    if (error) throw error;
    await auth.db.from("cybakong_pi_support_case_events").insert({ case_id: caseId, actor_pi_uid: auth.uid, event_type: "internal_note_added", event_data: { note_id: data.id } });
    return NextResponse.json({ note: data }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[Root Admin Support] Note creation failed:", error);
    return fail("The internal note could not be saved.", 503);
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await adminDb(request);
  if ("error" in auth) return auth.error;
  try {
    const body = await request.json();
    const id = typeof body.id === "string" ? body.id : "";
    if (!id) return fail("A case ID is required.", 400);
    const allowedStatus = ["open", "in_progress", "waiting_for_user", "resolved", "closed"];
    const allowedPriority = ["low", "normal", "high", "urgent"];
    const updates: Record<string, any> = { updated_at: new Date().toISOString() };
    if (typeof body.status === "string" && allowedStatus.includes(body.status)) {
      updates.status = body.status;
      updates.resolved_at = body.status === "resolved" ? new Date().toISOString() : null;
      updates.closed_at = body.status === "closed" ? new Date().toISOString() : null;
    }
    if (typeof body.priority === "string" && allowedPriority.includes(body.priority)) updates.priority = body.priority;
    if (typeof body.resolution_summary === "string") updates.resolution_summary = body.resolution_summary.trim().slice(0, 3000) || null;
    if (typeof body.assigned_admin_pi_uid === "string") updates.assigned_admin_pi_uid = body.assigned_admin_pi_uid.trim().slice(0, 100) || null;
    if (Object.keys(updates).length === 1) return fail("No valid case changes were supplied.", 400);
    const { data: before, error: beforeError } = await auth.db.from("cybakong_pi_support_cases").select("status,priority,assigned_admin_pi_uid,resolution_summary").eq("id", id).maybeSingle();
    if (beforeError) throw beforeError;
    if (!before) return fail("The selected case could not be found.", 404);
    const { data, error } = await auth.db.from("cybakong_pi_support_cases").update(updates).eq("id", id).select("*").single();
    if (error) throw error;
    const changes = Object.fromEntries(Object.keys(updates).filter((key) => key !== "updated_at").map((key) => [key, { from: (before as any)[key] ?? null, to: updates[key] }]));
    const { error: eventError } = await auth.db.from("cybakong_pi_support_case_events").insert({ case_id: id, actor_pi_uid: auth.uid, event_type: "case_updated", event_data: changes });
    if (eventError) console.error("[Root Admin Support] Audit event insert failed:", eventError);
    return NextResponse.json({ case: data }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[Root Admin Support] Case update failed:", error);
    return fail("The support case could not be updated.", 503);
  }
}
