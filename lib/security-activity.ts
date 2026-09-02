import type { SupabaseClient } from "@supabase/supabase-js";

export async function recordSecurityActivity(
  supabase: SupabaseClient,
  userId: string,
  eventType: string,
  eventLabel: string,
  metadata: Record<string, unknown> = {},
) {
  const { error } = await supabase.from("security_activity").insert({
    user_id: userId,
    event_type: eventType,
    event_label: eventLabel,
    metadata,
  });

  return error;
}
