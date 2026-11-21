import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getExpectedPiNetwork } from "@/lib/pi/premium-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Session = { uid: string; username: string; exp: number };
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function readSession(request: NextRequest): Session | null {
  const token = request.cookies.get("cybertrust_pi_session")?.value;
  const secret = process.env.PI_SESSION_SECRET;
  if (!token || !secret || secret.length < 32) return null;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    const expected = createHmac("sha256", secret).update(payload).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Session;
    return session.uid && Number.isFinite(session.exp) && session.exp > Math.floor(Date.now() / 1000) ? session : null;
  } catch { return null; }
}

export async function GET(request: NextRequest) {
  const session = readSession(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
  if (!rootUid) return fail("Root Admin access has not been configured.", 503);
  if (session.uid !== rootUid) return fail("You are not authorised to access Premium administration.", 403);
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return fail("The Pi database connection is not configured.", 503);
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
  try {
    const network = getExpectedPiNetwork();
    const { data: payments, error: paymentError, count } = await db.from("cybakong_pi_payments")
      .select("id,pi_uid,subscription_id,pi_payment_id,plan_key,amount,currency,status,verification_payload,verified_at,created_at,updated_at", { count: "exact" })
      .eq("verification_payload->>network", network)
      .order("created_at", { ascending: false }).limit(200);
    if (paymentError) throw paymentError;
    const rows = payments || [];
    const paymentRefs = rows.map(row => row.pi_payment_id).filter(Boolean);
    const paymentIds = rows.map(row => row.id);
    const userIds = [...new Set(rows.map(row => row.pi_uid).filter(Boolean))];
    const [{ data: subscriptions, error: subscriptionError }, { data: profiles, error: profileError }, { data: events, error: eventError }] = await Promise.all([
      paymentRefs.length ? db.from("cybakong_pi_subscriptions").select("id,pi_uid,plan_key,status,starts_at,expires_at,payment_id,created_at,updated_at").in("payment_id", paymentRefs).order("created_at",{ascending:false}) : Promise.resolve({data:[],error:null}),
      userIds.length ? db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid",userIds) : Promise.resolve({data:[],error:null}),
      paymentIds.length ? db.from("cybakong_pi_entitlement_events").select("id,pi_uid,event_type,subscription_id,payment_id,details,created_at").in("payment_id",paymentIds).order("created_at",{ascending:false}).limit(100) : Promise.resolve({data:[],error:null}),
    ]);
    if (subscriptionError) throw subscriptionError;
    if (profileError) throw profileError;
    if (eventError) throw eventError;
    const names = new Map((profiles || []).map(p => [p.pi_uid,p.pi_username]));
    const subscriptionRows = subscriptions || [];
    const now = Date.now();
    const active = subscriptionRows.filter(s => s.status === "active" && (!s.expires_at || new Date(s.expires_at).getTime() > now));
    const verified = rows.filter(p => p.status === "verified" || p.status === "completed");
    const totalPi = verified.reduce((sum,p)=>sum+Number(p.amount||0),0);
    const statusCounts = Object.fromEntries(["pending","approved","completed","verified","failed","cancelled","refunded"].map(status=>[status,rows.filter(p=>p.status===status).length]));
    return NextResponse.json({
      network: { name: network }, generated_at:new Date().toISOString(), total_records:count ?? rows.length,
      summary:{payments:rows.length,verified_payments:verified.length,active_subscriptions:active.length,pi_verified_total:totalPi,status_counts:statusCounts},
      payments:rows.map(p=>({id:p.id,pi_uid:p.pi_uid,username:names.get(p.pi_uid)||"Pioneer",payment_reference:p.pi_payment_id,plan_key:p.plan_key,amount:Number(p.amount),currency:p.currency,status:p.status,network:p.verification_payload?.network||null,transaction_id:p.verification_payload?.transactionId||null,transaction_verified:p.verification_payload?.transactionVerified===true,verified_at:p.verified_at,created_at:p.created_at,subscription_id:p.subscription_id})),
      subscriptions:subscriptionRows.map(s=>({id:s.id,pi_uid:s.pi_uid,username:names.get(s.pi_uid)||"Pioneer",plan_key:s.plan_key,status:s.status,starts_at:s.starts_at,expires_at:s.expires_at,payment_reference:s.payment_id,created_at:s.created_at})),
      events:(events||[]).map(e=>({id:e.id,username:names.get(e.pi_uid)||"Pioneer",event_type:e.event_type,details:e.details,created_at:e.created_at})),
      scope:"Only payment ledger rows explicitly tagged with the deployment Pi network are included. Subscriptions are included only when linked to those payment references. Older or untagged records are excluded.",
    },{headers:{"Cache-Control":"private, no-store"}});
  } catch(error) {
    console.error("[CybaKong Root Admin Premium] Load failed:",error);
    return fail("Premium payment and subscription records could not be loaded. Please try again.",503);
  }
}
