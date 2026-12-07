import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  try {
    const auth = await createSupabaseServerClient();
    const { data: { user }, error: userError } = await auth.auth.getUser();
    if (userError || !user) return fail("Sign in with your public CybaKong email and password to continue.", 401);

    const { data: isRootAdmin, error: permissionError } = await auth.rpc("is_cybakong_public_root_admin" as never);
    if (permissionError) {
      console.error("[CybaKong Public Root Admin] Permission check failed:", permissionError.message);
      return fail("Root Admin permission could not be verified.", 503);
    }
    if (isRootAdmin !== true) return fail("This public CybaKong account is not authorised for Root Admin access.", 403);

    if (new URL(request.url).searchParams.get("access") === "1") {
      return NextResponse.json({ access: true }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
    }

    const db = createSupabaseAdminClient() as unknown as SupabaseClient<any>;
    const [users, lessons, simulations, subscriptions, payments] = await Promise.all([
      db.from("cybakong_public_progress").select("user_id", { count: "exact", head: true }),
      db.from("cybakong_public_lesson_progress").select("user_id", { count: "exact", head: true }).eq("status", "completed"),
      db.from("cybakong_public_simulation_attempts").select("id", { count: "exact", head: true }),
      db.from("cybakong_public_subscriptions").select("id", { count: "exact", head: true }).eq("status", "active").gt("current_period_end", new Date().toISOString()),
      db.from("cybakong_public_payments").select("amount_minor,currency,status", { count: "exact" }).eq("status", "success").limit(10000),
    ]);
    for (const result of [users, lessons, simulations, subscriptions, payments]) {
      if (result.error) throw result.error;
    }

    const successfulPayments = payments.data || [];
    const currencyTotals = new Map<string, number>();
    for (const payment of successfulPayments) {
      currencyTotals.set(payment.currency || "NGN", (currencyTotals.get(payment.currency || "NGN") || 0) + Number(payment.amount_minor || 0));
    }
    const currencies = [...currencyTotals.keys()];
    const currency = currencies.length === 1 ? currencies[0] : currencies.length > 1 ? "MULTI" : "NGN";
    const paymentTotalMinor = currencies.length === 1 ? currencyTotals.get(currency) || 0 : 0;
    const trends = Array.from({ length: 30 }, (_, index) => {
      const day = new Date();
      day.setDate(day.getDate() - (29 - index));
      return { date: day.toISOString().slice(0, 10), registrations: 0, activity: 0 };
    });

    return NextResponse.json({
      generated_at: new Date().toISOString(),
      network: { name: "Public CybaKong", scope: "Public email-authenticated CybaKong records only. Pi Network accounts and payment records are excluded." },
      users: { total: users.count || 0, active_30d: 0, registrations_30d: 0, onboarded: 0 },
      communities: { total: 0, memberships: 0, accepted_connections: 0 },
      learning: { lesson_progress_records: lessons.count || 0, lessons_completed: lessons.count || 0, learners: 0, personal_security_assessments: 0, business_security_assessments: 0 },
      simulations: { attempts: simulations.count || 0, completed: 0, learners: 0 },
      competitions: { intercommunity_total: 0, pending: 0, accepted: 0, individual_matches: 0, completed_matches: 0 },
      premium: { subscriptions: subscriptions.count || 0, active_subscriptions: subscriptions.count || 0, payments: payments.count || successfulPayments.length, verified_payments: payments.count || successfulPayments.length, verified_pi_total: paymentTotalMinor / 100 },
      activity: { events_30d: 0, events_7d: 0, recent: [] },
      trends,
      public_payment_currency: currency,
    }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
  } catch (error) {
    console.error("[CybaKong Public Root Admin Overview] Failed:", error);
    return fail("The public platform overview could not be loaded. Please try again.", 503);
  }
}
