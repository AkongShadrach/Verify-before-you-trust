import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const runtime = "nodejs";

type VerifiedPiUser = { uid: string; username: string };

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function getAdminClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) throw new Error("PUBLIC_IDENTITY_STORAGE_NOT_CONFIGURED");

  return createClient(url, secret, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}

async function getPublicUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return data.user;
}

async function verifyPiAccessToken(accessToken: string): Promise<VerifiedPiUser> {
  const response = await fetch("https://api.minepi.com/v2/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    if (response.status === 401) throw new Error("PI_TOKEN_INVALID");
    throw new Error("PI_IDENTITY_UNAVAILABLE");
  }

  const payload = await response.json() as { uid?: unknown; username?: unknown };
  if (typeof payload.uid !== "string" || !payload.uid.trim() ||
      typeof payload.username !== "string" || !payload.username.trim()) {
    throw new Error("PI_IDENTITY_INCOMPLETE");
  }

  return { uid: payload.uid, username: payload.username };
}

async function ensurePiProfile(
  admin: ReturnType<typeof getAdminClient>,
  piUser: VerifiedPiUser,
) {
  const now = new Date().toISOString();
  const { error: profileError } = await admin
    .from("cybertrust_pi_profiles")
    .upsert(
      {
        pi_uid: piUser.uid,
        pi_username: piUser.username,
        last_login_at: now,
        updated_at: now,
      },
      { onConflict: "pi_uid" },
    );

  if (profileError) throw profileError;

  const { error: progressError } = await admin
    .from("cybertrust_pi_progress")
    .upsert(
      { pi_uid: piUser.uid },
      { onConflict: "pi_uid", ignoreDuplicates: true },
    );

  if (progressError) throw progressError;
}

export async function GET() {
  const user = await getPublicUser();
  if (!user) return json({ error: "Sign in to your CybaKong account first." }, 401);

  try {
    const admin = getAdminClient();
    const { data, error } = await admin
      .from("cybakong_identity_links")
      .select("pi_uid,pi_username,linked_at")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) throw error;

    return json({
      linked: Boolean(data),
      identity: data
        ? { piUid: data.pi_uid, username: data.pi_username, linkedAt: data.linked_at }
        : null,
    });
  } catch (error) {
    console.error("[CybaKong identity] Link lookup failed:", error);
    return json({ error: "Your linked identity could not be loaded right now." }, 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return json({ error: "Request origin was not accepted." }, 403);
  }

  const user = await getPublicUser();
  if (!user) return json({ error: "Sign in to your CybaKong account first." }, 401);

  const body: unknown = await request.json().catch(() => null);
  const accessToken = body && typeof body === "object" && !Array.isArray(body)
    ? (body as { accessToken?: unknown }).accessToken
    : undefined;

  if (typeof accessToken !== "string" || accessToken.length < 20 || accessToken.length > 4096) {
    return json({ error: "A valid Pi access token is required to link the account." }, 400);
  }

  try {
    // The submitted token is never stored. Pi's own API is the authority for
    // the UID and username; values supplied by the browser are not trusted.
    const piUser = await verifyPiAccessToken(accessToken);
    const admin = getAdminClient();

    const { data: existingPiLink, error: piLinkError } = await admin
      .from("cybakong_identity_links")
      .select("user_id,pi_uid,pi_username,linked_at")
      .eq("pi_uid", piUser.uid)
      .maybeSingle();

    if (piLinkError) throw piLinkError;
    if (existingPiLink && existingPiLink.user_id !== user.id) {
      return json({ error: "This Pi identity is already linked to another CybaKong account." }, 409);
    }

    const { data: existingUserLink, error: userLinkError } = await admin
      .from("cybakong_identity_links")
      .select("user_id,pi_uid,pi_username,linked_at")
      .eq("user_id", user.id)
      .maybeSingle();

    if (userLinkError) throw userLinkError;
    if (existingUserLink) {
      if (existingUserLink.pi_uid !== piUser.uid) {
        return json({ error: "Your CybaKong account already has a different Pi identity linked." }, 409);
      }

      return json({
        linked: true,
        alreadyLinked: true,
        identity: {
          piUid: existingUserLink.pi_uid,
          username: existingUserLink.pi_username,
          linkedAt: existingUserLink.linked_at,
        },
      });
    }

    await ensurePiProfile(admin, piUser);

    const { data: created, error: insertError } = await admin
      .from("cybakong_identity_links")
      .insert({
        user_id: user.id,
        pi_uid: piUser.uid,
        pi_username: piUser.username,
      })
      .select("pi_uid,pi_username,linked_at")
      .single();

    if (insertError) {
      // Unique constraints also protect against two concurrent link attempts.
      if (insertError.code === "23505") {
        return json({ error: "This Pi identity or CybaKong account is already linked. Refresh and check your account settings." }, 409);
      }
      throw insertError;
    }

    return json({
      linked: true,
      alreadyLinked: false,
      identity: {
        piUid: created.pi_uid,
        username: created.pi_username,
        linkedAt: created.linked_at,
      },
    });
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    if (code === "PI_TOKEN_INVALID") {
      return json({ error: "Pi could not verify that identity. Reopen Pi sign-in and try again." }, 401);
    }
    if (code === "PI_IDENTITY_UNAVAILABLE" || code === "PI_IDENTITY_INCOMPLETE") {
      return json({ error: "Pi identity verification is temporarily unavailable. Please try again." }, 502);
    }

    console.error("[CybaKong identity] Link operation failed:", error);
    return json({ error: "Your Pi identity could not be linked right now. No existing progress was changed." }, 503);
  }
}
