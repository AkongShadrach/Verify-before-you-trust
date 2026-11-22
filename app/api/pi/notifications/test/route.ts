import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return reply({ error: "Request origin was not accepted." }, 403);
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") return reply({ error: "Please sign in with Pi." }, 401);

  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return reply({ error: "Please sign in with Pi." }, 401);

  const allowedUid = process.env.PI_A2U_TEST_UID;
  if (!allowedUid || session.uid !== allowedUid) {
    return reply({ error: "This notification test is restricted to the configured developer Pi account." }, 403);
  }

  const apiKey = process.env.PI_API_KEY;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SECRET_KEY;
  if (!apiKey || !supabaseUrl || !supabaseKey) {
    return reply({ error: "Pi notification server configuration is incomplete." }, 503);
  }

  const db = createClient(supabaseUrl, supabaseKey, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });

  const { data: item, error: lookupError } = await db.from("cybakong_pi_notifications")
    .select("id,pi_uid,title,body,data,platform_delivery_attempts")
    .eq("pi_uid", session.uid)
    .eq("type", "a2u_test_payment_completed")
    .eq("platform_delivery_status", "pending")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (lookupError) {
    console.error("[CybaKong Pi notification test] Queue lookup failed:", lookupError.message);
    return reply({ error: "Could not read the queued test notification." }, 503);
  }
  if (!item) return reply({ success: true, delivered: false, message: "No pending A2U test notification is queued for this Pi account." });

  const subroute = typeof item.data?.href === "string" && item.data.href.startsWith("/") && !item.data.href.startsWith("//")
    ? item.data.href.slice(0, 300)
    : "/pi/dashboard";

  try {
    const response = await fetch("https://api.minepi.com/v2/in_app_notifications/notify", {
      method: "POST",
      headers: {
        Authorization: `Key ${apiKey}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        notifications: [{ title: item.title, body: item.body, user_uid: item.pi_uid, subroute }],
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });

    const attempts = Number(item.platform_delivery_attempts ?? 0) + 1;
    const payload = await response.json().catch(() => ({})) as {
      delivered_notifications?: Array<{ id?: string; user_uid?: string; title?: string }>;
      error?: string;
    };

    if (!response.ok) {
      const message = `Pi Platform API returned ${response.status}: ${String(payload.error ?? "request rejected").slice(0, 220)}`;
      const retryable = response.status === 403 || response.status === 429 || response.status >= 500;
      await db.from("cybakong_pi_notifications").update({
        platform_delivery_attempts: attempts,
        platform_last_error: message,
        ...(retryable ? {} : { platform_delivery_status: "failed" }),
      }).eq("id", item.id).eq("platform_delivery_status", "pending");
      return reply({ success: false, httpStatus: response.status, error: message }, 502);
    }

    const delivery = (payload.delivered_notifications ?? []).find((entry) =>
      entry.user_uid === item.pi_uid && entry.title === item.title
    );

    const { error: updateError } = await db.from("cybakong_pi_notifications")
      .update(delivery ? {
        platform_delivery_status: "sent",
        platform_delivery_id: delivery.id ?? null,
        platform_sent_at: new Date().toISOString(),
        platform_delivery_attempts: attempts,
        platform_last_error: null,
      } : {
        platform_delivery_status: "not_delivered",
        platform_delivery_attempts: attempts,
        platform_last_error: "Pi accepted the request but did not return this notification in delivered_notifications. Check user consent and notification settings.",
      })
      .eq("id", item.id).eq("platform_delivery_status", "pending");

    if (updateError) {
      console.error("[CybaKong Pi notification test] Delivery ledger update failed:", updateError.message);
      return reply({ success: false, error: "Pi responded, but the delivery result could not be saved. Check the notification ledger before retrying." }, 503);
    }

    return reply({
      success: true,
      delivered: Boolean(delivery),
      message: delivery
        ? "Pi confirmed delivery of the test notification."
        : "Pi accepted the request but did not confirm delivery. The user may not have granted or enabled in-app notifications.",
    });
  } catch (error) {
    console.error("[CybaKong Pi notification test] Request failed:", error instanceof Error ? error.message : "unknown error");
    return reply({ success: false, error: "The Pi notification request could not be completed. Check server logs before retrying." }, 503);
  }
}
