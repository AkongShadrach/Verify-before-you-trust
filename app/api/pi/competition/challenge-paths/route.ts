import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Session = { uid: string; username: string; exp: number };
function getSession(value?: string): Session | null {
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
export async function GET(req: NextRequest) {
  const session = getSession(req.cookies.get("cybertrust_pi_session")?.value);
  if (!session) return NextResponse.json({ error: "Your competition session has expired." }, { status: 401 });
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return NextResponse.json({ error: "Competition storage is not configured." }, { status: 503 });
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
    .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
  if (profileError) return NextResponse.json({ error: "Could not verify your competition profile." }, { status: 503 });
  if (!profile) return NextResponse.json({ error: "Your competition profile could not be found." }, { status: 403 });
  const { data, error } = await db.from("competition_challenge_paths")
    .select("id,slug,title,description,sort_order").eq("active", true).order("sort_order").order("title");
  if (error) {
    console.error("Public competition challenge paths failed:", error);
    return NextResponse.json({ error: "Could not load available challenge paths." }, { status: 503 });
  }
  return NextResponse.json({ paths: data || [] }, { headers: { "Cache-Control": "private, no-store" } });
}
