import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase-database";

let adminClient: SupabaseClient<Database> | null = null;

export function createSupabaseAdminClient(): SupabaseClient<Database> {
  if (adminClient) return adminClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    const missingVariables = [
      !url ? "NEXT_PUBLIC_SUPABASE_URL" : null,
      !secretKey ? "SUPABASE_SECRET_KEY" : null,
    ].filter(Boolean);

    // Report variable names only. Never log or expose secret values.
    throw new Error(
      `Supabase server configuration is incomplete. Missing environment variable(s): ${missingVariables.join(", ")}.`
    );
  }

  adminClient = createClient<Database>(url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });

  return adminClient;
}
