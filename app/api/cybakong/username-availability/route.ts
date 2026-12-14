import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
  });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return json({ error: "Request origin was not accepted." }, 403);
  }

  const body: unknown = await request.json().catch(() => null);
  const username = body && typeof body === "object" && !Array.isArray(body)
    ? (body as { username?: unknown }).username
    : undefined;

  if (typeof username !== "string") return json({ error: "Enter a username." }, 400);
  const clean = username.trim();
  if (!/^[A-Za-z0-9_]{3,20}$/.test(clean)) {
    return json({ error: "Username must be 3–20 characters using letters, numbers or underscores." }, 400);
  }

  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) {
    console.error("[CybaKong username] Availability storage is not configured.");
    return json({ error: "Username availability could not be checked right now." }, 503);
  }

  try {
    const admin = createClient(url, secret, {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    });
    const { data, error } = await admin
      .from("profiles")
      .select("id")
      .ilike("username", clean)
      .limit(1);

    if (error) throw error;
    return json({ available: !data || data.length === 0 });
  } catch (error) {
    console.error("[CybaKong username] Availability lookup failed:", error);
    return json({ error: "Username availability could not be checked right now." }, 503);
  }
}
