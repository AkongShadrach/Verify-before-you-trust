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

function safeSubroute(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return "/pi/dashboard";
  }
  return value.slice(0, 300);
}

export async function GET(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const apiKey = process.env.PI_API_KEY;
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!apiKey || !url || !key) {
    return NextResponse.json({ error: "Pi Platform notification delivery is not configured." }, { status: 503 });
  }

  const db = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  try {
    const [{ data: pending, error: pendingError }, { data: sentToday, error: sentError }] = await Promise.all([
      db.from("cybakong_pi_notifications")
        .select("id,pi_uid,title,body,data,platform_delivery_attempts")
        .eq("platform_delivery_status", "pending")
        .order("created_at", { ascending: true })
        .limit(50),
      db.from("cybakong_pi_notifications")
        .select("pi_uid")
        .eq("platform_delivery_status", "sent")
        .gte("platform_sent_at", since),
    ]);
    if (pendingError) throw pendingError;
    if (sentError) throw sentError;

    const deliveredCounts = new Map<string, number>();
    for (const item of sentToday ?? []) {
      deliveredCounts.set(item.pi_uid, (deliveredCounts.get(item.pi_uid) ?? 0) + 1);
    }

    let sent = 0;
    let notDelivered = 0;
    let deferred = 0;
    let failed = 0;

    for (const item of pending ?? []) {
      if ((deliveredCounts.get(item.pi_uid) ?? 0) >= 48) {
        deferred += 1;
        continue;
      }

      const response = await fetch("https://api.minepi.com/v2/in_app_notifications/notify", {
        method: "POST",
        headers: {
          Authorization: `Key ${apiKey}`,
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          notifications: [{
            title: item.title,
            body: item.body,
            user_uid: item.pi_uid,
            subroute: safeSubroute(item.data?.href),
          }],
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
      });

      const attempts = Number(item.platform_delivery_attempts ?? 0) + 1;
      if (response.ok) {
        const payload = await response.json().catch(() => ({})) as {
          delivered_notifications?: Array<{ id?: string; user_uid?: string; title?: string }>;
        };
        const delivery = (payload.delivered_notifications ?? []).find((entry) =>
          entry.user_uid === item.pi_uid && entry.title === item.title
        );

        const { error } = await db.from("cybakong_pi_notifications")
          .update(delivery
            ? {
                platform_delivery_status: "sent",
                platform_delivery_id: delivery.id ?? null,
                platform_sent_at: new Date().toISOString(),
                platform_delivery_attempts: attempts,
                platform_last_error: null,
              }
            : {
                platform_delivery_status: "not_delivered",
                platform_delivery_attempts: attempts,
                platform_last_error: "Pi did not deliver this notification; the user may not have granted or enabled in-app notifications.",
              })
          .eq("id", item.id).eq("platform_delivery_status", "pending");
        if (error) throw error;
        if (delivery) {
          sent += 1;
          deliveredCounts.set(item.pi_uid, (deliveredCounts.get(item.pi_uid) ?? 0) + 1);
        } else {
          notDelivered += 1;
        }
        continue;
      }

      const responseText = await response.text().catch(() => "");
      const errorMessage = `Pi Platform API returned ${response.status}: ${responseText.slice(0, 300)}`;
      if (response.status === 403 || response.status === 429 || response.status >= 500) {
        const { error } = await db.from("cybakong_pi_notifications")
          .update({ platform_delivery_attempts: attempts, platform_last_error: errorMessage })
          .eq("id", item.id).eq("platform_delivery_status", "pending");
        if (error) throw error;
        deferred += 1;
        if (response.status === 403 || response.status === 429) break;
      } else {
        const { error } = await db.from("cybakong_pi_notifications")
          .update({
            platform_delivery_status: "failed",
            platform_delivery_attempts: attempts,
            platform_last_error: errorMessage,
          })
          .eq("id", item.id).eq("platform_delivery_status", "pending");
        if (error) throw error;
        failed += 1;
      }
    }

    return NextResponse.json({
      success: true,
      checked: pending?.length ?? 0,
      sent,
      notDelivered,
      deferred,
      failed,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[CybaKong Pi Platform Notifications] Dispatch failed:", error);
    return NextResponse.json({ error: "Pi Platform notifications could not be dispatched." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
