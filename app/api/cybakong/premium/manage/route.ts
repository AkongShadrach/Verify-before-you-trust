import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getBillingAdminClient, getPaystackPlanCode, paystackRequest, type PublicPremiumCurrency, type PublicPremiumPlan } from "@/lib/cybakong-public-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

type ManageLinkResponse = { link: string };
type PaystackSubscription = {
  subscription_code?: string;
  status?: string;
  next_payment_date?: string | null;
  plan?: { plan_code?: string };
  customer?: { customer_code?: string };
};
type PaystackSubscriptionList = { data?: PaystackSubscription[] };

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
      .select("id,paystack_subscription_code,paystack_customer_code,plan_key,currency,status,current_period_end")
      .eq("user_id", user.id)
      .in("status", ["active", "past_due"])
      .gt("current_period_end", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    if (!subscription) {
      return json({ error: "No active Premium subscription was found." }, 404);
    }

    let subscriptionCode = subscription.paystack_subscription_code as string | null;
    // Recover a missing code from Paystack when the original transaction was
    // created against a recurring plan but its webhook/verification response
    // did not persist the subscription object.
    if (!subscriptionCode && subscription.paystack_customer_code) {
      const query = new URLSearchParams({ customer: subscription.paystack_customer_code, perPage: "100" });
      const list = await paystackRequest<PaystackSubscriptionList>(`/subscription?${query.toString()}`);
      const expectedPlan = getPaystackPlanCode(
        subscription.currency as PublicPremiumCurrency,
        subscription.plan_key as PublicPremiumPlan,
      );
      const match = (list.data || []).find((item) =>
        item.subscription_code &&
        item.plan?.plan_code === expectedPlan &&
        item.customer?.customer_code === subscription.paystack_customer_code &&
        ["active", "attention"].includes(String(item.status || "").toLowerCase()),
      );
      if (match?.subscription_code) {
        subscriptionCode = match.subscription_code;
        const { error: repairError } = await admin
          .from("cybakong_public_subscriptions")
          .update({
            paystack_subscription_code: subscriptionCode,
            next_payment_at: match.next_payment_date || undefined,
            updated_at: new Date().toISOString(),
          })
          .eq("id", subscription.id)
          .eq("user_id", user.id);
        if (repairError) throw repairError;
      }
    }

    if (!subscriptionCode) {
      return json({
        error: "This Premium purchase does not have an active automatic-renewal subscription to manage. Your access will remain active until its expiry date. You can use Renew / Extend Premium to add more time.",
        recurring: false,
      }, 409);
    }

    const result = await paystackRequest<ManageLinkResponse>(
      `/subscription/${encodeURIComponent(subscriptionCode)}/manage/link`,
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
