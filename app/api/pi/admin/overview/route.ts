import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getExpectedPiNetwork } from "@/lib/pi/premium-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PiSession = { uid: string; username: string; exp: number };
const COOKIE = "cybertrust_pi_session";

function responseError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

function readPiSession(request: NextRequest): PiSession | null {
  const token = request.cookies.get(COOKIE)?.value;
  const secret = process.env.PI_SESSION_SECRET;
  if (!token || !secret || secret.length < 32) return null;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    const expected = createHmac("sha256", secret).update(payload).digest("base64url");
    const actualBytes = Buffer.from(signature);
    const expectedBytes = Buffer.from(expected);
    if (actualBytes.length !== expectedBytes.length || !timingSafeEqual(actualBytes, expectedBytes)) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PiSession;
    if (!session.uid || !Number.isFinite(session.exp) || session.exp <= Math.floor(Date.now() / 1000)) return null;
    return session;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = readPiSession(request);
    if (!session) return responseError("Your Pi session has expired. Sign in with Pi again.", 401);
    const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
    if (!rootUid) return responseError("Root Admin access has not been configured.", 503);
    if (session.uid !== rootUid) return responseError("You are not authorised to access the Root Admin overview.", 403);

    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) return responseError("The Pi database connection is not configured.", 503);
    const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
    const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid,pi_username").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return responseError("Your Pi profile could not be verified.", 403);

    const expectedNetwork = getExpectedPiNetwork();
    const now = new Date();
    const since30 = new Date(now.getTime() - 30 * 86400000).toISOString();
    const since7 = new Date(now.getTime() - 7 * 86400000).toISOString();

    const queries = await Promise.all([
      db.from("cybertrust_pi_profiles").select("pi_uid", { count: "exact", head: true }),
      db.from("cybertrust_pi_profiles").select("pi_uid", { count: "exact", head: true }).gte("last_login_at", since30),
      db.from("cybertrust_pi_profiles").select("pi_uid,created_at", { count: "exact" }).gte("created_at", since30).order("created_at", { ascending: true }).limit(5000),
      db.from("cybertrust_pi_profiles").select("pi_uid", { count: "exact", head: true }).not("onboarding_completed_at", "is", null),
      db.from("cybertrust_pi_competition_communities").select("id", { count: "exact", head: true }),
      db.from("cybertrust_pi_competition_community_members").select("pi_uid", { count: "exact", head: true }),
      db.from("cybertrust_pi_competition_community_connections").select("id", { count: "exact", head: true }).eq("status", "accepted"),
      db.from("cybertrust_pi_individual_lesson_progress").select("pi_uid,status,completed_at", { count: "exact" }).limit(10000),
      db.from("cybertrust_pi_personal_security_attempts").select("id,status,pi_uid", { count: "exact", head: true }),
      db.from("cybertrust_pi_business_security_attempts").select("id,completed_at,pi_uid", { count: "exact", head: true }),
      db.from("cybertrust_pi_simulation_attempts").select("id,status,pi_uid,completed_at", { count: "exact" }).limit(10000),
      db.from("cybertrust_pi_intercommunity_competitions").select("id,status", { count: "exact" }).limit(5000),
      db.from("cybertrust_pi_competition_matches").select("id,status", { count: "exact" }).limit(5000),
      db.from("cybakong_pi_subscriptions").select("id,status,expires_at,payment_id", { count: "exact" }).limit(5000),
      db.from("cybakong_pi_payments").select("id,pi_payment_id,status,amount,currency,created_at,verification_payload", { count: "exact" }).eq("verification_payload->>network", expectedNetwork).limit(5000),
      db.from("cybertrust_pi_activity").select("id,pi_uid,activity_type,title,description,xp_earned,created_at,metadata").gte("created_at", since30).order("created_at", { ascending: false }).limit(500),
      db.from("cybertrust_pi_activity").select("id", { count: "exact", head: true }).gte("created_at", since30),
      db.from("cybertrust_pi_activity").select("id", { count: "exact", head: true }).gte("created_at", since7),
    ]);

    const labels = [
      "profiles", "activeUsers", "registrations", "onboarded", "communities", "memberships", "connections",
      "lessons", "personalAssessments", "businessAssessments", "simulations", "intercommunity", "matches",
      "subscriptions", "payments", "activity", "activityCount30d", "activityCount7d",
    ];
    for (let i = 0; i < queries.length; i++) {
      if (queries[i].error) {
        console.error("[CybaKong Root Admin Overview] Query failed:", labels[i], queries[i].error);
        throw new Error("A platform overview data source is temporarily unavailable.");
      }
    }

    const [profiles, activeUsers, registrations, onboarded, communities, memberships, connections,
      lessons, personalAssessments, businessAssessments, simulations, intercommunity, matches,
      subscriptions, payments, activity, activityCount30d, activityCount7d] = queries;

    const lessonRows = lessons.data || [];
    const simulationRows = simulations.data || [];
    const intercommunityRows = intercommunity.data || [];
    const matchRows = matches.data || [];
    const paymentRows = payments.data || [];
    const networkPaymentIds = new Set(paymentRows.map((row) => row.pi_payment_id).filter(Boolean));
    const subscriptionRows = (subscriptions.data || []).filter((row) => row.payment_id && networkPaymentIds.has(row.payment_id));
    const activityRows = activity.data || [];
    const registrationRows = registrations.data || [];

    const completedLessons = lessonRows.filter((row) => row.status === "completed" || row.completed_at).length;
    const completedSimulations = simulationRows.filter((row) => row.status === "completed" || row.completed_at).length;
    const activeSubscriptions = subscriptionRows.filter((row) => row.status === "active" && (!row.expires_at || new Date(row.expires_at).getTime() > now.getTime())).length;
    const verifiedPayments = paymentRows.filter((row) => ["verified", "completed"].includes(row.status)).length;

    const dayKey = (date: Date) => date.toISOString().slice(0, 10);
    const trendMap = new Map<string, { date: string; registrations: number; activity: number }>();
    for (let offset = 29; offset >= 0; offset--) {
      const date = new Date(now.getTime() - offset * 86400000);
      const key = dayKey(date);
      trendMap.set(key, { date: key, registrations: 0, activity: 0 });
    }
    for (const row of registrationRows) {
      const key = dayKey(new Date(row.created_at));
      const bucket = trendMap.get(key);
      if (bucket) bucket.registrations++;
    }
    for (const row of activityRows) {
      const key = dayKey(new Date(row.created_at));
      const bucket = trendMap.get(key);
      if (bucket) bucket.activity++;
    }

    const recentRows = activityRows.slice(0, 12);
    const recentUids = [...new Set(recentRows.map((row) => row.pi_uid).filter(Boolean))];
    const { data: recentProfiles, error: recentProfilesError } = recentUids.length
      ? await db.from("cybertrust_pi_profiles").select("pi_uid,pi_username").in("pi_uid", recentUids)
      : { data: [], error: null };
    if (recentProfilesError) throw recentProfilesError;
    const usernameMap = new Map((recentProfiles || []).map((row) => [row.pi_uid, row.pi_username]));

    return NextResponse.json({
      generated_at: now.toISOString(),
      freshness: "live_database",
      network: { name: expectedNetwork, scope: "Pi payment ledger records tagged with this network" },
      users: {
        total: profiles.count ?? 0,
        active_30d: activeUsers.count ?? 0,
        registrations_30d: registrations.count ?? 0,
        onboarded: onboarded.count ?? 0,
      },
      communities: { total: communities.count ?? 0, memberships: memberships.count ?? 0, accepted_connections: connections.count ?? 0 },
      learning: {
        lesson_progress_records: lessons.count ?? 0,
        lessons_completed: completedLessons,
        learners: new Set(lessonRows.map((row) => row.pi_uid).filter(Boolean)).size,
        personal_security_assessments: personalAssessments.count ?? 0,
        business_security_assessments: businessAssessments.count ?? 0,
      },
      simulations: {
        attempts: simulations.count ?? 0,
        completed: completedSimulations,
        learners: new Set(simulationRows.map((row) => row.pi_uid).filter(Boolean)).size,
      },
      competitions: {
        intercommunity_total: intercommunity.count ?? 0,
        pending: intercommunityRows.filter((row) => row.status === "pending").length,
        accepted: intercommunityRows.filter((row) => row.status === "accepted").length,
        individual_matches: matches.count ?? 0,
        completed_matches: matchRows.filter((row) => row.status === "completed").length,
      },
      premium: {
        subscriptions: subscriptionRows.length,
        active_subscriptions: activeSubscriptions,
        payments: payments.count ?? 0,
        verified_payments: verifiedPayments,
        verified_pi_total: paymentRows.filter((row) => ["verified", "completed"].includes(row.status)).reduce((sum, row) => sum + Number(row.amount || 0), 0),
      },
      activity: {
        events_30d: activityCount30d.count ?? 0,
        events_7d: activityCount7d.count ?? 0,
        recent: recentRows.map((row) => ({
          id: row.id, title: row.title, description: row.description, type: row.activity_type,
          xp_earned: row.xp_earned, created_at: row.created_at,
          username: usernameMap.get(row.pi_uid) || "Pioneer",
        })),
      },
      trends: [...trendMap.values()],
      definitions: {
        active_users: "Profiles with a Pi login recorded in the last 30 days.",
        activity: "Server-recorded Pi activity events; trend covers the most recent 30 days.",
        premium_total: `Sum of ${expectedNetwork} payment ledger amounts whose status is verified or completed, denominated in Pi.`,
        premium_network: "Premium payment and subscription statistics include only ledger payments explicitly tagged with the deployment network. Older or untagged payment records are excluded from these network-specific totals.",
      },
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Root Admin Overview] Load failed:", error);
    return responseError("Platform overview could not be loaded. Please try again.", 503);
  }
}
