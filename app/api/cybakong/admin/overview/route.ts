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
    if (userError || !user) return fail("Sign in with your public CybaKong account to continue.", 401);

    const { data: isRootAdmin, error: permissionError } = await auth.rpc("is_cybakong_root_admin" as never);
    if (permissionError) {
      console.error("[CybaKong Public Root Admin] Permission check failed:", permissionError.message);
      return fail("Root Admin permission could not be verified.", 503);
    }
    if (isRootAdmin !== true) return fail("This public CybaKong account is not authorised for Root Admin access.", 403);

    if (new URL(request.url).searchParams.get("access") === "1") {
      return NextResponse.json({ authorized: true }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
    }

    // The generated Database type predates these public CybaKong tables.
    // Keep the runtime Supabase client, but use its dynamic-schema interface here.
    const db = createSupabaseAdminClient() as unknown as SupabaseClient<any>;
    const [
      users, lessons, simulations, subscriptions, payments,
    ] = await Promise.all([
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
      currencyTotals.set(payment.currency, (currencyTotals.get(payment.currency) || 0) + Number(payment.amount_minor || 0));
    }
    const currencies = [...currencyTotals.keys()];
    const currency = currencies.length === 1 ? currencies[0] : currencies.length > 1 ? "MULTI" : "NGN";
    const paymentTotalMinor = currencies.length === 1 ? currencyTotals.get(currency) || 0 : 0;

    return NextResponse.json({
      generated_at: new Date().toISOString(),
      users: users.count || 0,
      lessons_completed: lessons.count || 0,
      simulation_attempts: simulations.count || 0,
      active_subscriptions: subscriptions.count || 0,
      successful_payments: payments.count || successfulPayments.length,
      payment_total_minor: paymentTotalMinor,
      currency,
    }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
  } catch (error) {
    console.error("[CybaKong Public Root Admin Overview] Failed:", error);
    return fail("The public platform overview could not be loaded. Please try again.", 503);
  }
}
