import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (message: string, status: number) =>
  NextResponse.json({ error: message }, { status });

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
