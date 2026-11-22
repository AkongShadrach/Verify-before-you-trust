import { createHmac } from "node:crypto";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";
import { createClient } from "@supabase/supabase-js";
import { CYBERTRUST_STARTER_SCENARIOS } from "@/lib/cybertrust-simulations/starter-scenarios";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const SESSION_SECONDS = 60 * 60 * 24 * 7;

type PiUser = { uid: string; username: string };
type SessionPayload = PiUser & { exp: number };

function getSessionSecret() {
  const secret = process.env.PI_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("PI_SESSION_SECRET must be configured with at least 32 characters.");
  }
  return secret;
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function createSession(user: PiUser) {
  const payload: SessionPayload = {
    uid: user.uid,
    username: user.username,
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return encoded + "." + sign(encoded, getSessionSecret());
}


function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    console.error("[CyberTrust Pi Auth] Supabase configuration check:", {
      supabaseUrlPresent: Boolean(url),
      supabaseSecretKeyPresent: Boolean(secretKey),
      piSessionSecretPresent: Boolean(process.env.PI_SESSION_SECRET),
    });
    throw new Error("SUPABASE_PROFILE_STORAGE_NOT_CONFIGURED");
  }

  return createClient(url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}

async function upsertPiProfile(user: PiUser) {
  const supabase = getSupabaseAdmin();
  const now = new Date().toISOString();

  const { data, error } = await supabase
    .from("cybertrust_pi_profiles")
    .upsert(
      {
        pi_uid: user.uid,
        pi_username: user.username,
        last_login_at: now,
        updated_at: now,
      },
      { onConflict: "pi_uid" },
    )
    .select("pi_uid, pi_username, created_at, last_login_at, updated_at")
    .single();

  if (error) {
    console.error("CyberTrust Pi profile upsert failed:", error.message);
    throw new Error("SUPABASE_PROFILE_UPSERT_FAILED");
  }

  const { error: progressError } = await supabase
    .from("cybertrust_pi_progress")
    .upsert({ pi_uid: user.uid }, { onConflict: "pi_uid", ignoreDuplicates: true });

  if (progressError) {
    console.error("CyberTrust progress initialization failed:", progressError.message);
    throw new Error("SUPABASE_PROGRESS_INITIALIZATION_FAILED");
  }

  return data;
}

function setSessionCookie(response: NextResponse, value: string) {
  response.cookies.set(PI_SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function GET(request: NextRequest) {
  try {
    // A deliberate logout must win over any stale session cookie retained by
    // an embedded browser. Only a fresh, explicit Pi sign-in clears this marker.
    if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") {
      const response = NextResponse.json({ authenticated: false, diagnostic: "explicitly_signed_out" });
      response.headers.set("Cache-Control", "no-store");
      return response;
    }

    const cookieValue = request.cookies.get(PI_SESSION_COOKIE)?.value;
    const session = readPiSession(cookieValue);
    if (!session) {
      const response = NextResponse.json({
        authenticated: false,
        diagnostic: cookieValue ? "cookie_present_but_invalid" : "cookie_not_received",
      });
      response.headers.set("Cache-Control", "no-store");
      return response;
    }
    const supabase = getSupabaseAdmin();
    const { data: profile, error: profileError } = await supabase
      .from("cybertrust_pi_profiles")
      .select("pi_uid, pi_username, created_at, last_login_at, updated_at, country_code, country_name, region, preferred_language, onboarding_completed_at")
      .eq("pi_uid", session.uid)
      .maybeSingle();

    if (profileError) {
      console.error("[CyberTrust Pi Auth] Profile read failed:", profileError.message);
      return NextResponse.json(
        { authenticated: false, error: "CyberTrust could not load your profile. Please try again." },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }

    const [
      { data: progress, error: progressError },
      { data: earned, error: earnedError },
      { data: activity, error: activityError },
      { data: individualLessons, error: individualLessonsError },
      { data: moduleProgress, error: moduleProgressError },
      { data: completedSimulationAttempts, error: simulationsError },
      { data: startedSimulationAttempts, error: simulationsStartedError },
      { data: completedAdventureAttempts, error: adventureEpisodesError },
    ] = await Promise.all([
      supabase
        .from("cybertrust_pi_progress")
        .select("total_xp,current_level,lessons_started,lessons_completed,challenges_attempted,challenges_completed,correct_challenges,flags_found,current_streak,longest_streak,last_activity_at,updated_at")
        .eq("pi_uid", session.uid)
        .maybeSingle(),
      supabase
        .from("cybertrust_pi_user_achievements")
        .select("earned_at,achievement:cybertrust_pi_achievements(id,title,description,category,rarity,icon,xp_reward)")
        .eq("pi_uid", session.uid)
        .order("earned_at", { ascending: false }),
      supabase
        .from("cybertrust_pi_activity")
        .select("id,activity_type,title,description,xp_earned,created_at")
        .eq("pi_uid", session.uid)
        .order("created_at", { ascending: false })
        .limit(8),
      supabase
        .from("cybertrust_pi_individual_lesson_progress")
        .select("lesson_id,module_slug,status")
        .eq("pi_uid", session.uid),
      supabase
        .from("cybertrust_pi_lesson_progress")
        .select("module_slug,completed_at,xp_awarded")
        .eq("pi_uid", session.uid),
      supabase
        .from("cybertrust_pi_simulation_attempts")
        .select("scenario_id,scenario_category")
        .eq("pi_uid", session.uid)
        .eq("status", "completed"),
      supabase
        .from("cybertrust_pi_simulation_attempts")
        .select("scenario_id,scenario_category")
        .eq("pi_uid", session.uid),
      supabase
        .from("cybertrust_pi_simulation_attempts")
        .select("scenario_id,metadata")
        .eq("pi_uid", session.uid)
        .eq("scenario_category", "cybertrust_adventure")
        .eq("status", "completed"),
    ]);

    if (progressError || earnedError || activityError || individualLessonsError || moduleProgressError || simulationsError || simulationsStartedError || adventureEpisodesError) {
      console.error("[CyberTrust Pi Auth] Profile performance data read failed:", {
        progress: progressError?.message,
        achievements: earnedError?.message,
        activity: activityError?.message,
        individualLessons: individualLessonsError?.message,
        moduleProgress: moduleProgressError?.message,
        simulations: simulationsError?.message,
        simulationsStarted: simulationsStartedError?.message,
        adventureEpisodes: adventureEpisodesError?.message,
      });
      return NextResponse.json(
        { authenticated: false, error: "CyberTrust could not load your progress. Please try again." },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }

    const response = NextResponse.json({
      authenticated: true,
      isA2UAdmin: Boolean(process.env.PI_A2U_TEST_UID && session.uid === process.env.PI_A2U_TEST_UID),
      user: { uid: session.uid, username: session.username, expiresAt: session.exp },
      profile: profile ? {
        username: profile.pi_username,
        createdAt: profile.created_at,
        lastLoginAt: profile.last_login_at,
        updatedAt: profile.updated_at,
        countryCode: profile.country_code,
        countryName: profile.country_name,
        region: profile.region,
        preferredLanguage: profile.preferred_language,
        onboardingCompletedAt: profile.onboarding_completed_at,
        onboardingComplete: Boolean(profile.onboarding_completed_at),
      } : null,
      progress: {
        ...(progress ?? {
          total_xp: 0, current_level: 1, lessons_started: 0, lessons_completed: 0,
          challenges_attempted: 0, challenges_completed: 0, correct_challenges: 0,
          flags_found: 0, current_streak: 0, longest_streak: 0, last_activity_at: null,
        }),
        lessons_started: (individualLessons ?? []).length,
        lessons_completed: (individualLessons ?? []).filter((lesson) => lesson.status === "completed").length,
        modules_completed: (moduleProgress ?? []).filter((module) => Boolean(module.completed_at)).length,
        // Count unique scenarios, not attempts, so retries never inflate learner progress.
        // Adventure episodes are tracked separately so they do not inflate Simulation Lab totals.
        simulations_completed: new Set((completedSimulationAttempts ?? []).filter((attempt) => attempt.scenario_category !== "cybertrust_adventure").map((attempt) => attempt.scenario_id)).size,
        adventure_episodes_completed: new Set((completedAdventureAttempts ?? []).filter((attempt) => {
          const metadata = attempt.metadata && typeof attempt.metadata === "object" ? attempt.metadata as Record<string, unknown> : {};
          return metadata.source === "cybertrust_adventure" && typeof metadata.mission_id === "string";
        }).map((attempt) => attempt.scenario_id)).size,
        simulations_total: CYBERTRUST_STARTER_SCENARIOS.length,
        // Count every persisted attempt, including in-progress attempts and retries.
        simulations_started: new Set((startedSimulationAttempts ?? []).filter((attempt) => attempt.scenario_category !== "cybertrust_adventure").map((attempt) => attempt.scenario_id)).size,
      },
      achievements: earned ?? [],
      activity: activity ?? [],
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "CyberTrust session security is not configured yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function POST(request: NextRequest) {
  console.info("[CyberTrust Pi Auth] Sign-in verification request received.");
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin was not accepted." }, { status: 403 });
  }

  let accessToken: unknown;
  try {
    const body = await request.json();
    accessToken = body?.accessToken;
  } catch {
    return NextResponse.json({ error: "Invalid sign-in request." }, { status: 400 });
  }

  if (typeof accessToken !== "string" || accessToken.length < 20 || accessToken.length > 4096) {
    return NextResponse.json({ error: "A valid Pi access token is required." }, { status: 400 });
  }

  try {
    const secret = getSessionSecret();
    const piResponse = await fetch("https://api.minepi.com/v2/me", {
      method: "GET",
      headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!piResponse.ok) {
      return NextResponse.json(
        { error: piResponse.status === 401 ? "Pi could not verify this sign-in. Please try again." : "Pi identity verification is temporarily unavailable." },
        { status: piResponse.status === 401 ? 401 : 502 },
      );
    }

    const piUser = await piResponse.json() as { uid?: unknown; username?: unknown };
    if (typeof piUser.uid !== "string" || typeof piUser.username !== "string") {
      return NextResponse.json({ error: "Pi returned an incomplete identity record." }, { status: 502 });
    }

    const verifiedUser = { uid: piUser.uid, username: piUser.username };
    const profile = await upsertPiProfile(verifiedUser);
    const cookieValue = createSession(verifiedUser);
    // Ensure the session secret is validated before issuing the authenticated cookie.
    void secret;
    const response = NextResponse.json({
      authenticated: true,
      user: verifiedUser,
      profile: {
        createdAt: profile.created_at,
        lastLoginAt: profile.last_login_at,
      },
    });
    response.headers.set("Cache-Control", "no-store");
    setSessionCookie(response, cookieValue);
    response.cookies.set(PI_SIGNED_OUT_COOKIE, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    console.error("[CyberTrust Pi Auth] Sign-in request failed:", {
      errorCode: message || "UNKNOWN_ERROR",
      supabaseUrlPresent: Boolean(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL),
      supabaseSecretKeyPresent: Boolean(process.env.SUPABASE_SECRET_KEY),
      piSessionSecretPresent: Boolean(process.env.PI_SESSION_SECRET),
    });
    const profileStorageError =
      message === "SUPABASE_PROFILE_STORAGE_NOT_CONFIGURED" ||
      message === "SUPABASE_PROFILE_UPSERT_FAILED" ||
      message === "SUPABASE_PROGRESS_INITIALIZATION_FAILED";
    const status = message.includes("PI_SESSION_SECRET") || profileStorageError ? 503 : 502;
    return NextResponse.json(
      {
        error: message === "SUPABASE_PROFILE_STORAGE_NOT_CONFIGURED"
          ? "CyberTrust profile storage is not configured yet."
          : message === "SUPABASE_PROFILE_UPSERT_FAILED" || message === "SUPABASE_PROGRESS_INITIALIZATION_FAILED"
            ? "Your Pi identity was verified, but CyberTrust could not prepare your profile. Please try again shortly."
            : status === 503
              ? "CyberTrust session security is not configured yet."
              : "Pi identity verification could not be completed. Please try again.",
      },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false, signedOut: true });
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: (process.env.NODE_ENV === "production" ? "none" : "lax") as "none" | "lax",
    path: "/",
  };

  // Expire the app session and set an explicit signed-out marker. This prevents
  // the landing page from restoring a stale cookie and silently signing back in.
  response.cookies.set(PI_SESSION_COOKIE, "", {
    ...cookieOptions,
    maxAge: 0,
    expires: new Date(0),
  });
  response.cookies.set(PI_SIGNED_OUT_COOKIE, "1", {
    ...cookieOptions,
    maxAge: 60 * 60 * 24 * 365,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
