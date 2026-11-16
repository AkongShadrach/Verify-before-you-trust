import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE_NAME = "cybertrust_pi_session";
const CATEGORIES = [
  "General Security", "Scam Alerts", "Pi Network & Crypto",
  "Wallet & Account Security", "Payments & Transactions",
  "Privacy & Identity", "Business Security", "Community Updates",
] as const;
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
  if (!url || !key) throw new Error("Pi community storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function sessionFor(request: NextRequest) {
  return readSession(request.cookies.get(COOKIE_NAME)?.value);
}

export async function GET(request: NextRequest) {
  const session = sessionFor(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const params = request.nextUrl.searchParams;
  const category = params.get("category") || "All";
  const search = (params.get("q") || "").trim().slice(0, 100);
  const sort = params.get("sort") === "oldest" ? "oldest" : "latest";
  const page = Math.max(1, Math.min(1000, Number(params.get("page") || "1") || 1));
  const pageSize = 12;
  if (category !== "All" && !(CATEGORIES as readonly string[]).includes(category)) return fail("The discussion category is invalid.", 400);

  try {
    const db = admin();
    const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);

    let query = db.from("cybertrust_pi_community_topics")
      .select("id,pi_uid,pi_username,category,title,excerpt,content,status,is_pinned,view_count,created_at,updated_at", { count: "exact" })
      .in("status", ["published", "locked"]);
    if (category !== "All") query = query.eq("category", category);
    if (search) query = query.or(`title.ilike.%${search.replace(/[,%()]/g, " ")}%,excerpt.ilike.%${search.replace(/[,%()]/g, " ")}%,content.ilike.%${search.replace(/[,%()]/g, " ")}%`);
    query = query.order("is_pinned", { ascending: false }).order("created_at", { ascending: sort === "oldest" })
      .range((page - 1) * pageSize, page * pageSize - 1);
    const { data, error, count } = await query;
    if (error) throw error;
    const rows = data || [];
    const ids = rows.map(row => row.id);
    const { data: replies, error: repliesError } = ids.length
      ? await db.from("cybertrust_pi_community_replies").select("topic_id").eq("status", "published").in("topic_id", ids)
      : { data: [], error: null };
    if (repliesError) throw repliesError;
    const replyCounts = new Map<string, number>();
    (replies || []).forEach(row => replyCounts.set(row.topic_id, (replyCounts.get(row.topic_id) || 0) + 1));
    return NextResponse.json({
      topics: rows.map(row => ({ ...row, author: { pi_uid: row.pi_uid, username: row.pi_username }, replies: replyCounts.get(row.id) || 0 })),
      pagination: { page, pageSize, total: count || 0, totalPages: Math.max(1, Math.ceil((count || 0) / pageSize)) },
      categories: CATEGORIES,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Pi Community] Topic feed failed:", error);
    return fail("We could not load community discussions right now.", 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);
  const session = sessionFor(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  let body: unknown;
  try { body = await request.json(); } catch { return fail("Provide a valid discussion.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Provide a valid discussion.", 400);
  const input = body as Record<string, unknown>;
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const content = typeof input.content === "string" ? input.content.trim() : "";
  const category = typeof input.category === "string" ? input.category : "";
  if (title.length < 5 || title.length > 180) return fail("The title must contain between 5 and 180 characters.", 400);
  if (content.length < 10 || content.length > 10000) return fail("Discussion content must contain between 10 and 10,000 characters.", 400);
  if (!(CATEGORIES as readonly string[]).includes(category)) return fail("Choose a valid discussion category.", 400);
  try {
    const db = admin();
    const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid,pi_username").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);
    const { data, error } = await db.from("cybertrust_pi_community_topics").insert({
      pi_uid: session.uid, pi_username: profile.pi_username || session.username,
      category, title, excerpt: content.slice(0, 220), content,
    }).select("id,pi_uid,pi_username,category,title,excerpt,content,status,is_pinned,view_count,created_at,updated_at").single();
    if (error) throw error;
    return NextResponse.json({ topic: { ...data, author: { pi_uid: data.pi_uid, username: data.pi_username }, replies: 0 } }, {
      status: 201, headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[Pi Community] Topic creation failed:", error);
    return fail("We could not publish your discussion. Please try again.", 503);
  }
}
