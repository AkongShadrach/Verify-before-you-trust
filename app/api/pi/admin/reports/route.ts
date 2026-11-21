import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getExpectedPiNetwork } from "@/lib/pi/premium-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type PiSession = { uid: string; username: string; exp: number };
function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function readSession(request: NextRequest): PiSession | null {
  const token = request.cookies.get("cybertrust_pi_session")?.value;
  const secret = process.env.PI_SESSION_SECRET;
  if (!token || !secret || secret.length < 32) return null;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    const expected = createHmac("sha256", secret).update(payload).digest("base64url");
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PiSession;
    return session.uid && Number.isFinite(session.exp) && session.exp > Math.floor(Date.now() / 1000) ? session : null;
  } catch { return null; }
}
export async function GET(request: NextRequest) {
  const session = readSession(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
  if (!rootUid) return fail("Root Admin access has not been configured.", 503);
  if (session.uid !== rootUid) return fail("You are not authorised to view platform analytics.", 403);
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return fail("The Pi database connection is not configured.", 503);
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
  try {
    const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles").select("pi_uid").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);
    const now = new Date();
    const days = Math.min(90, Math.max(7, Number(request.nextUrl.searchParams.get("days")) || 30));
    const since = new Date(now.getTime() - days * 86400000).toISOString();
    const sincePrior = new Date(now.getTime() - days * 2 * 86400000).toISOString();
    const network = getExpectedPiNetwork();
    const results = await Promise.all([
      db.from("cybertrust_pi_profiles").select("pi_uid", { count: "exact", head: true }),
      db.from("cybertrust_pi_profiles").select("pi_uid", { count: "exact", head: true }).gte("created_at", since),
      db.from("cybertrust_pi_profiles").select("pi_uid", { count: "exact", head: true }).gte("last_login_at", since),
      db.from("cybertrust_pi_profiles").select("pi_uid,created_at").gte("created_at", since).order("created_at", { ascending: true }).limit(10000),
      db.from("cybertrust_pi_individual_lesson_progress").select("pi_uid,status,completed_at,updated_at").gte("updated_at", since).limit(10000),
      db.from("cybertrust_pi_simulation_attempts").select("pi_uid,status,completed_at,scenario_category,xp_awarded,started_at").gte("started_at", since).limit(10000),
      db.from("cybertrust_pi_activity").select("pi_uid,activity_type,xp_earned,created_at").gte("created_at", since).order("created_at", { ascending: true }).limit(10000),
      db.from("cybertrust_pi_competition_matches").select("id,status,created_at,completed_at").gte("created_at", since).limit(10000),
      db.from("cybakong_pi_payments").select("id,pi_payment_id,status,amount,created_at,verification_payload").eq("verification_payload->>network", network).gte("created_at", since).limit(10000),
      db.from("cybakong_pi_subscriptions").select("id,status,expires_at,payment_id,created_at").gte("created_at", since).limit(10000),
      db.from("cybakong_pi_support_cases").select("id,status,case_type,created_at").gte("created_at", since).limit(10000),
      db.from("cybertrust_pi_competition_communities").select("id", { count: "exact", head: true }),
    ]);
    const names = ["users_total","users_new","users_active","registrations","lessons","simulations","activity","matches","payments","subscriptions","support","communities"];
    results.forEach((r, i) => { if (r.error) { console.error("[Root Admin Reports] Source failed:", names[i], r.error); throw new Error("A reporting data source is temporarily unavailable."); } });
    const [usersTotal, usersNew, usersActive, registrations, lessons, simulations, activity, matches, payments, subscriptions, support, communities] = results;
    const lessonRows = lessons.data || [], simRows = simulations.data || [], activityRows = activity.data || [], paymentRows = payments.data || [];
    const networkPaymentIds = new Set(paymentRows.map((p: any) => p.pi_payment_id).filter(Boolean));
    const subscriptionRows = (subscriptions.data || []).filter((s: any) => s.payment_id && networkPaymentIds.has(s.payment_id));
    const verified = paymentRows.filter((p: any) => ["verified","completed"].includes(p.status));
    const trend = new Map<string,{date:string; registrations:number; activity:number; lessons:number; simulations:number}>();
    for(let i=days-1;i>=0;i--){const d=new Date(now.getTime()-i*86400000), k=d.toISOString().slice(0,10);trend.set(k,{date:k,registrations:0,activity:0,lessons:0,simulations:0});}
    for(const row of registrations.data||[]){const b=trend.get(new Date(row.created_at).toISOString().slice(0,10));if(b)b.registrations++;}
    for(const row of activityRows){const b=trend.get(new Date(row.created_at).toISOString().slice(0,10));if(b)b.activity++;}
    for(const row of lessonRows){const b=trend.get(new Date(row.updated_at).toISOString().slice(0,10));if(b)b.lessons++;}
    for(const row of simRows){const b=trend.get(new Date(row.started_at).toISOString().slice(0,10));if(b)b.simulations++;}
    const categoryCounts = new Map<string,number>();
    for(const row of simRows){const category=row.scenario_category||"Uncategorised";categoryCounts.set(category,(categoryCounts.get(category)||0)+1);}
    const completedLessons=lessonRows.filter((r:any)=>r.status==="completed"||r.completed_at).length;
    const completedSims=simRows.filter((r:any)=>r.status==="completed"||r.completed_at).length;
    const completedMatches=(matches.data||[]).filter((r:any)=>r.status==="completed").length;
    const totalXp=activityRows.reduce((sum:number,r:any)=>sum+Number(r.xp_earned||0),0);
    return NextResponse.json({
      generated_at:now.toISOString(),period_days:days,
      network:{name:network,scope:"Only Pi payments explicitly tagged with the deployment network are included in premium reporting."},
      users:{total:usersTotal.count||0,new_in_period:usersNew.count||0,active_in_period:usersActive.count||0,registrations_previous_period:(await db.from("cybertrust_pi_profiles").select("pi_uid",{count:"exact",head:true}).gte("created_at",sincePrior).lt("created_at",since)).count||0},
      learning:{progress_records:lessonRows.length,completed:completedLessons,completion_rate:lessonRows.length?Math.round(completedLessons/lessonRows.length*100):0,unique_learners:new Set(lessonRows.map((r:any)=>r.pi_uid)).size},
      simulations:{attempts:simRows.length,completed:completedSims,completion_rate:simRows.length?Math.round(completedSims/simRows.length*100):0,unique_learners:new Set(simRows.map((r:any)=>r.pi_uid)).size,categories:[...categoryCounts.entries()].map(([category,count])=>({category,count})).sort((a,b)=>b.count-a.count).slice(0,8)},
      engagement:{activity_events:activityRows.length,active_users:new Set(activityRows.map((r:any)=>r.pi_uid)).size,xp_awarded:totalXp,average_events_per_active_user: new Set(activityRows.map((r:any)=>r.pi_uid)).size?Math.round(activityRows.length/new Set(activityRows.map((r:any)=>r.pi_uid)).size*10)/10:0},
      competitions:{communities:communities.count||0,matches:matches.data?.length||0,completed_matches:completedMatches},
      premium:{payments:paymentRows.length,verified_payments:verified.length,verified_pi_total:verified.reduce((sum:number,p:any)=>sum+Number(p.amount||0),0),subscriptions:subscriptionRows.length,active_subscriptions:subscriptionRows.filter((s:any)=>s.status==="active"&&(!s.expires_at||new Date(s.expires_at)>now)).length},
      support:{cases:support.data?.length||0,open:(support.data||[]).filter((r:any)=>r.status==="open").length,resolved:(support.data||[]).filter((r:any)=>r.status==="resolved").length},
      trends:[...trend.values()],
      definitions:{active_users:"Profiles with a recorded Pi login during the selected reporting period.",activity:"Server-recorded activity events during the selected period.",learning:"Individual lesson progress records updated during the selected period.",simulations:"Simulation attempts started during the selected period.",premium:"Payment and linked subscription records explicitly tagged with the deployment Pi network; untagged or legacy rows are excluded."}
    },{headers:{"Cache-Control":"private, no-store"}});
  } catch(error){console.error("[Root Admin Reports] Load failed:",error);return fail("Platform analytics could not be loaded. Please try again.",503);}
}
