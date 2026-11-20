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
    const actual = Buffer.from(signature);
    const wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as PiSession;
    if (
      typeof payload.uid !== "string" ||
      typeof payload.username !== "string" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) return null;
    return payload;
  } catch {
    return null;
  }
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("CybaKong notification storage is not configured.");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function getIdentity(request: NextRequest) {
  const session = readSession(request.cookies.get(COOKIE_NAME)?.value);
  if (!session) return { error: fail("Your CybaKong session has expired. Sign in again.", 401) } as const;

  const client = admin();
  const { data: profile, error } = await client.from("cybertrust_pi_profiles")
    .select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
  if (error) throw error;
  if (!profile) return { error: fail("Your CybaKong profile could not be verified.", 403) } as const;
  return { session, client } as const;
}

export async function GET(request: NextRequest) {
  try {
    const identity = await getIdentity(request);
    if ("error" in identity) return identity.error;

    const { data, error } = await identity.client.from("cybakong_pi_notifications")
      .select("id,type,title,body,data,read_at,created_at")
      .eq("pi_uid", identity.session.uid)
      .order("created_at", { ascending: false })
      .limit(40);
    if (error) throw error;

    const { count, error: countError } = await identity.client.from("cybakong_pi_notifications")
      .select("id", { count: "exact", head: true })
      .eq("pi_uid", identity.session.uid)
      .is("read_at", null);
    if (countError) throw countError;

    return NextResponse.json({
      notifications: data ?? [],
      unread_count: count ?? 0,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Notifications] Load failed:", error);
    return fail("Notifications could not be loaded. Please try again.", 503);
  }
}

export async function PATCH(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return fail("Request origin was not accepted.", 403);

  try {
    const identity = await getIdentity(request);
    if ("error" in identity) return identity.error;

    const body = await request.json().catch(() => null) as { action?: string; notification_id?: string } | null;
    if (!body || (body.action !== "read" && body.action !== "all")) {
      return fail("Choose a valid notification action.", 400);
    }

    const readAt = new Date().toISOString();
    if (body.action === "read") {
      if (typeof body.notification_id !== "string" ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.notification_id)) {
        return fail("A valid notification ID is required.", 400);
      }
      const { data, error } = await identity.client.from("cybakong_pi_notifications")
        .update({ read_at: readAt })
        .eq("id", body.notification_id)
        .eq("pi_uid", identity.session.uid)
        .is("read_at", null)
        .select("id")
        .maybeSingle();
      if (error) throw error;
      return NextResponse.json({ success: true, updated: Boolean(data), read_at: readAt }, {
        headers: { "Cache-Control": "no-store" },
      });
    }

    const { data, error } = await identity.client.from("cybakong_pi_notifications")
      .update({ read_at: readAt })
      .eq("pi_uid", identity.session.uid)
      .is("read_at", null)
      .select("id");
    if (error) throw error;
    return NextResponse.json({ success: true, updated: data?.length ?? 0, read_at: readAt }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[CybaKong Notifications] Update failed:", error);
    return fail("Your notification status could not be updated. Please try again.", 503);
  }
}
