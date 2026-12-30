import { createSupabaseServerClient } from "@/lib/supabase-server";

export type PublicCybaKongUser = {
  id: string;
  email: string | null;
};

/**
 * Authenticate directly with the public Supabase session.
 * This deliberately does not read PI_SESSION_COOKIE or accept a client UID.
 */
export async function requirePublicCybaKongUser(): Promise<PublicCybaKongUser> {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("CYBAKONG_AUTH_REQUIRED");
  }

  // app_origin is assigned by the trusted CybaKong session bootstrap,
  // not by editable user metadata.
  if (user.app_metadata?.app_origin !== "cybakong") {
    throw new Error("CYBAKONG_IDENTITY_REQUIRED");
  }

  return { id: user.id, email: user.email ?? null };
}
