import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const runtime = "nodejs";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function getAdminClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("PROFILE_STORAGE_NOT_CONFIGURED");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

export async function PATCH(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);

  const authClient = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await authClient.auth.getUser();
  if (authError || !user) return json({ error: "Sign in to your CybaKong account first." }, 401);

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Please provide valid profile details." }, 400);
  const input = body as Record<string, unknown>;
  const updates: Record<string, string | null> = {};

  if (Object.prototype.hasOwnProperty.call(input, "username")) {
    if (typeof input.username !== "string") return json({ error: "Enter a valid username." }, 400);
    const username = input.username.trim();
    if (username.length < 3 || username.length > 24 || !/^[A-Za-z0-9_]+$/.test(username)) {
      return json({ error: "Username must be 3–24 characters and contain only letters, numbers or underscores." }, 400);
    }
    updates.username = username;
  }

  if (Object.prototype.hasOwnProperty.call(input, "displayName")) {
    if (typeof input.displayName !== "string") return json({ error: "Enter a valid display name." }, 400);
    const displayName = input.displayName.trim();
    if (displayName.length > 80) return json({ error: "Display name must be 80 characters or fewer." }, 400);
    updates.display_name = displayName || null;
  }

  if (Object.prototype.hasOwnProperty.call(input, "avatarUrl")) {
    const avatarUrl = input.avatarUrl;
    if (avatarUrl !== null && typeof avatarUrl !== "string") return json({ error: "Choose a valid profile picture." }, 400);
    if (typeof avatarUrl === "string") {
      const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
      if (!projectUrl || !avatarUrl.startsWith(`${projectUrl.replace(/\/$/, "")}/storage/v1/object/public/avatars/${user.id}/`)) {
        return json({ error: "Profile pictures must be uploaded to your secure account avatar storage." }, 400);
      }
      updates.avatar_url = avatarUrl;
    } else {
      updates.avatar_url = null;
    }
  }

  if (Object.keys(updates).length === 0) return json({ error: "No profile changes were provided." }, 400);

  try {
    const admin = getAdminClient();
    if (updates.username) {
      const { data: existing, error: lookupError } = await admin
        .from("profiles").select("id").eq("username", updates.username).neq("id", user.id).maybeSingle();
      if (lookupError) throw lookupError;
      if (existing) return json({ error: "That username is already in use. Please choose another one." }, 409);
    }

    const { data, error } = await admin
      .from("profiles")
      .update(updates)
      .eq("id", user.id)
      .select("username,display_name,avatar_url")
      .single();
    if (error || !data) {
      console.error("[CybaKong profile] Update failed:", error?.message);
      return json({ error: "Your profile could not be saved. Please try again." }, 503);
    }

    return json({
      saved: true,
      profile: {
        username: data.username || "",
        displayName: data.display_name || "",
        avatarUrl: data.avatar_url || null,
      },
    });
  } catch (error) {
    console.error("[CybaKong profile] Update failed:", error);
    return json({ error: "Account profile updates are temporarily unavailable." }, 503);
  }
}
