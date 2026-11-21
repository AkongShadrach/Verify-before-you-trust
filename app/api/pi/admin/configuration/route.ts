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
    const actual = Buffer.from(signature), wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PiSession;
    if (!session.uid || !Number.isFinite(session.exp) || session.exp <= Math.floor(Date.now() / 1000)) return null;
    return session;
  } catch { return null; }
}

export async function GET(request: NextRequest) {
  const session = readSession(request);
  if (!session) return fail("Your Pi session has expired. Sign in with Pi again.", 401);
  const rootUid = process.env.CYBAKONG_ROOT_ADMIN_PI_UID?.trim();
  if (!rootUid) return fail("Root Admin access has not been configured.", 503);
  if (session.uid !== rootUid) return fail("You are not authorised to view platform configuration.", 403);

  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return fail("The Pi database connection is not configured.", 503);

  try {
    const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
    const { data: profile, error: profileError } = await db.from("cybertrust_pi_profiles")
      .select("pi_uid,pi_username").eq("pi_uid", session.uid).maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return fail("Your Pi profile could not be verified.", 403);

    let expectedNetwork: string;
    try { expectedNetwork = getExpectedPiNetwork(); }
    catch { expectedNetwork = "Not configured"; }

    const checks = await Promise.all([
      db.from("cybertrust_pi_profiles").select("pi_uid", { count: "exact", head: true }),
      db.from("cybakong_pi_platform_announcements").select("id", { count: "exact", head: true }),
      db.from("cybertrust_pi_community_moderation_audit").select("id", { count: "exact", head: true }),
      db.from("cybertrust_pi_intercommunity_admin_audit").select("id", { count: "exact", head: true }),
    ]);

    const tableStatus = (name: string, result: typeof checks[number]) => ({
      name, status: result.error ? "unavailable" : "connected",
      records: result.error ? null : result.count ?? 0,
      note: result.error ? "The table could not be queried by the server service role." : "Database query succeeded.",
    });

    const present = (value?: string) => Boolean(value && value.trim());
    const env = [
      { key: "PI_SESSION_SECRET", label: "Signed Pi session secret", configured: present(process.env.PI_SESSION_SECRET) && (process.env.PI_SESSION_SECRET?.length || 0) >= 32, required: true, sensitive: true },
      { key: "CYBAKONG_ROOT_ADMIN_PI_UID", label: "Root Admin Pi UID", configured: present(process.env.CYBAKONG_ROOT_ADMIN_PI_UID), required: true, sensitive: true },
      { key: "SUPABASE_URL / NEXT_PUBLIC_SUPABASE_URL", label: "Supabase project URL", configured: present(url), required: true, sensitive: false },
      { key: "SUPABASE_SECRET_KEY", label: "Supabase server secret key", configured: present(key), required: true, sensitive: true },
      { key: "PI_API_KEY", label: "Pi Platform API key", configured: present(process.env.PI_API_KEY), required: true, sensitive: true },
      { key: "PI_EXPECTED_NETWORK", label: "Explicit Pi network override", configured: present(process.env.PI_EXPECTED_NETWORK), required: false, sensitive: false },
    ];
    const deployment = process.env.VERCEL_ENV || process.env.NODE_ENV || "unknown";
    const dbReady = checks[0].error === null;
    return NextResponse.json({
      generated_at: new Date().toISOString(),
      environment: deployment,
      network: expectedNetwork,
      root_admin: { pi_uid: profile.pi_uid, username: profile.pi_username || session.username, verified: true },
      environment_variables: env,
      database: {
        status: dbReady ? "connected" : "degraded",
        tables: [
          tableStatus("cybertrust_pi_profiles", checks[0]),
          tableStatus("cybakong_pi_platform_announcements", checks[1]),
          tableStatus("cybertrust_pi_community_moderation_audit", checks[2]),
          tableStatus("cybertrust_pi_intercommunity_admin_audit", checks[3]),
        ],
      },
      management_note: "Runtime secrets and Vercel deployment variables are intentionally read-only here. Change them in the hosting provider's project environment settings, then redeploy. Secret values are never returned.",
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[Root Admin Platform Configuration] Load failed:", error);
    return fail("Platform configuration could not be inspected. Please try again.", 503);
  }
}
