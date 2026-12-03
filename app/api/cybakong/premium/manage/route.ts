import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getBillingAdminClient, paystackRequest } from "@/lib/cybakong-public-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

type ManageLinkResponse = { link: string };

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return json({ error: "Request origin was not accepted." }, 403);
  }

  const auth = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await auth.auth.getUser();
  if (authError || !user) return json({ error: "Sign in to manage your subscription." }, 401);

  try {
    const admin = getBillingAdminClient();
    const { data: subscription, error } = await admin
      .from("cybakong_public_subscriptions")
      .select("id,paystack_subscription_code,status,current_period_end")
      .eq("user_id", user.id)
      .in("status", ["active", "past_due"])
      .gt("current_period_end", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    if (!subscription?.paystack_subscription_code) {
      return json({ error: "Your Paystack subscription management link is not available yet. Please try again shortly." }, 409);
    }

    const result = await paystackRequest<ManageLinkResponse>(
      `/subscription/${encodeURIComponent(subscription.paystack_subscription_code)}/manage/link`,
    );
    if (typeof result.link !== "string" || !result.link.startsWith("https://paystack.com/manage/subscriptions/")) {
      throw new Error("PAYSTACK_MANAGE_LINK_INVALID");
    }

    return json({ url: result.link });
  } catch (cause) {
    console.error("[CybaKong public Premium] Subscription management link failed:", cause);
    return json({ error: "We could not open subscription management right now. Please try again." }, 503);
  }
}
