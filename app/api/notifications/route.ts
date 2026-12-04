import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (message: string, status: number) =>
  NextResponse.json({ error: message }, { status });


export async function GET() {
  try {
    const auth = await createSupabaseServerClient();
    const { data: authData, error: authError } = await auth.auth.getUser();
    if (authError || !authData.user) return fail("Sign in to view your notifications.", 401);

    const admin = createSupabaseAdminClient() as any;
    const userId = authData.user.id;
    const requestHeaders = await headers();
    const hostname = (requestHeaders.get("host") ?? "").split(":")[0].toLowerCase();
    const configuredPublicHost = process.env.CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const isPiHost =
      hostname === "verify-before-you-trust-pi.vercel.app" ||
      hostname === "pi.verifybeforeyoutrust.com";
    const isPublicCybaKongHost =
      !isPiHost &&
      (hostname.endsWith(".vercel.app") ||
        (Boolean(configuredPublicHost) && hostname === configuredPublicHost));

    const current = await admin.from("cybakong_public_notifications")
      .select("id,type,title,body,data,read_at,created_at")
      .eq("user_id", userId).order("created_at", { ascending: false }).limit(40);
    if (current.error) throw new Error(current.error.message);

    // The public CybaKong app uses its own event-driven notification centre.
    // Do not mix in historical Verify Before You Trust notification records.
    let notifications = (current.data ?? []).map((item: any) => ({ ...item, source: "public" }));

    if (!isPublicCybaKongHost) {
      const legacy = await admin.from("user_notifications")
        .select("id,type,title,body,data,read_at,created_at")
        .eq("user_id", userId).order("created_at", { ascending: false }).limit(40);
      if (legacy.error) throw new Error(legacy.error.message);
      notifications = [
        ...notifications,
        ...(legacy.data ?? []).map((item: any) => ({ ...item, source: "legacy" })),
      ];
    }

    notifications = notifications
      .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 40);

    return NextResponse.json({
      notifications,
      unread_count: notifications.filter((item: any) => !item.read_at).length,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("Public CybaKong notifications load failed:", error);
    return fail("Notifications could not be loaded. Please try again.", 503);
  }
}

export async function PATCH(request: Request) {
  try {
    const auth = await createSupabaseServerClient();
    const { data: authData, error: authError } = await auth.auth.getUser();
    if (authError || !authData.user) return fail("Sign in to manage your notifications.", 401);

    const body = await request.json().catch(() => ({}));
    const admin = createSupabaseAdminClient() as any;
    const userId = authData.user.id;
    const readAt = new Date().toISOString();
    const source = body.source === "public" ? "cybakong_public_notifications" : "user_notifications";

    if (body.action === "read") {
      if (typeof body.notificationId !== "string" || !body.notificationId.trim()) {
        return fail("A valid notification ID is required.", 400);
      }
      const { data, error } = await admin.from(source).update({ read_at: readAt })
        .eq("id", body.notificationId).eq("user_id", userId).is("read_at", null)
        .select("id").maybeSingle();
      if (error) throw new Error(error.message);
      return NextResponse.json({ success: true, updated: Boolean(data), read_at: readAt }, {
        headers: { "Cache-Control": "no-store" },
      });
    }

    if (body.action === "all") {
      const tables = ["cybakong_public_notifications", "user_notifications"];
      const results = await Promise.all(tables.map((table) => admin.from(table)
        .update({ read_at: readAt }).eq("user_id", userId).is("read_at", null).select("id")));
      const failed = results.find((result) => result.error);
      if (failed?.error) throw new Error(failed.error.message);
      return NextResponse.json({ success: true, updated: results.reduce((sum, result) => sum + (result.data?.length ?? 0), 0), read_at: readAt }, {
        headers: { "Cache-Control": "no-store" },
      });
    }

    return fail("Unsupported notification action.", 400);
  } catch (error) {
    console.error("Public CybaKong notification update failed:", error);
    return fail("We couldn't update your notifications. Please try again.", 500);
  }
}

export async function POST(request: Request) {
  try {
    const auth = await createSupabaseServerClient();
    const { data: authData, error: authError } = await auth.auth.getUser();
    if (authError || !authData.user) return fail("Sign in to manage your notifications.", 401);

    const body = await request.json().catch(() => ({}));
    const admin = createSupabaseAdminClient() as any;
    const userId = authData.user.id;
    const readAt = new Date().toISOString();

    if (body.action === "read") {
      if (typeof body.notificationId !== "string" || !body.notificationId.trim()) {
        return fail("A valid notification ID is required.", 400);
      }
      const { data, error } = await admin.from("user_notifications")
        .update({ read_at: readAt })
        .eq("id", body.notificationId)
        .eq("user_id", userId)
        .is("read_at", null)
        .select("id")
        .maybeSingle();
      if (error) throw new Error(error.message);
      return NextResponse.json({ success: true, updated: Boolean(data), read_at: readAt });
    }

    if (body.action === "all") {
      const { data, error } = await admin.from("user_notifications")
        .update({ read_at: readAt })
        .eq("user_id", userId)
        .is("read_at", null)
        .select("id");
      if (error) throw new Error(error.message);
      return NextResponse.json({ success: true, updated: data?.length ?? 0, read_at: readAt });
    }

    return fail("Unsupported notification action.", 400);
  } catch (error) {
    console.error("Notification update failed:", error);
    return fail("We couldn't update your notifications. Please try again.", 500);
  }
}
