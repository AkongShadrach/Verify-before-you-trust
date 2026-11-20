import { timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const header = request.headers.get("authorization") ?? "";
  const supplied = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!secret || secret.length < 32 || supplied.length !== secret.length) return false;
  return timingSafeEqual(Buffer.from(supplied), Buffer.from(secret));
}

export async function GET(request: NextRequest) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: "Subscription lifecycle processing is not configured." }, { status: 503 });
  }

  try {
    const supabase = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    });
    const { data, error } = await supabase.rpc("cybakong_pi_process_subscription_lifecycle");
    if (error) throw error;
    return NextResponse.json({ success: true, ...((data && typeof data === "object") ? data : { result: data }) }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[CybaKong Premium Lifecycle] Processing failed:", error);
    return NextResponse.json({ error: "Premium subscription lifecycle processing failed." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
