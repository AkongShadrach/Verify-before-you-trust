import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (message: string, status: number) => NextResponse.json({ error: message }, { status });

async function getUser() {
  const authClient = await createSupabaseServerClient();
  const { data, error } = await authClient.auth.getUser();
  if (error || !data.user) return null;
  return data.user;
}

async function notify(
  admin: ReturnType<typeof createSupabaseAdminClient>,
  userId: string,
  type: string,
  title: string,
  body: string,
  invitationId: string,
  href: string,
) {
  const db = admin as any;
  const { error } = await db.from("user_notifications").insert({
    user_id: userId,
    type,
    title,
    body,
    data: { invitation_id: invitationId, href },
    dedupe_key: `competition_invitation:${type}:${invitationId}`,
  });
  if (error && error.code !== "23505") {
    // The invitation action remains valid if notification delivery needs retry.
    console.error("Competition invitation notification insert failed:", error.message);
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUser();
    if (!user) return fail("Please sign in to manage competition invitations.", 401);

    const payload = await request.json().catch(() => null);
    if (!payload || typeof payload.action !== "string") return fail("Invalid invitation request.", 400);

    const admin = createSupabaseAdminClient();
    const db = admin as any;

    if (payload.action === "send") {
      const inviteeId = typeof payload.invitee_id === "string" ? payload.invitee_id : "";
      if (!inviteeId || inviteeId === user.id) return fail("Choose another player to invite.", 400);

      const { data: invitee, error: inviteeError } = await db.auth.admin.getUserById(inviteeId);
      if (inviteeError || !invitee?.user) return fail("That player could not be found.", 404);

      const { data: existing, error: existingError } = await db
        .from("competition_invitations")
        .select("id")
        .eq("status", "pending")
        .or(`and(inviter_id.eq.${user.id},invitee_id.eq.${inviteeId}),and(inviter_id.eq.${inviteeId},invitee_id.eq.${user.id})`)
        .limit(1);
      if (existingError) throw new Error(existingError.message);
      if (existing?.length) return fail("There is already a pending invitation between you and this player.", 409);

      const { data: invitation, error: insertError } = await db
        .from("competition_invitations")
        .insert({ inviter_id: user.id, invitee_id: inviteeId })
        .select("id")
        .single();
      if (insertError) throw new Error(insertError.message);

      await notify(
        admin, inviteeId, "competition_invitation_received",
        "New competition invitation",
        "A player has challenged you to a head-to-head competition.",
        invitation.id, "/competition/invitations",
      );
      return NextResponse.json({ success: true, invitation_id: invitation.id });
    }

    if (payload.action === "respond") {
      const invitationId = typeof payload.invitation_id === "string" ? payload.invitation_id : "";
      const status = payload.status;
      if (!invitationId || (status !== "accepted" && status !== "declined")) {
        return fail("Invalid invitation response.", 400);
      }

      const { data: invitation, error: updateError } = await db
        .from("competition_invitations")
        .update({ status, responded_at: new Date().toISOString() })
        .eq("id", invitationId)
        .eq("invitee_id", user.id)
        .eq("status", "pending")
        .select("id,inviter_id")
        .maybeSingle();
      if (updateError) throw new Error(updateError.message);
      if (!invitation) return fail("This invitation is no longer pending or cannot be updated.", 409);

      await notify(
        admin,
        invitation.inviter_id,
        status === "accepted" ? "competition_invitation_accepted" : "competition_invitation_declined",
        status === "accepted" ? "Competition invitation accepted" : "Competition invitation declined",
        status === "accepted"
          ? "Your challenge was accepted. You can now prepare for your competition."
          : "The player declined your competition invitation.",
        invitation.id,
        "/competition/invitations",
      );
      return NextResponse.json({ success: true, status });
    }

    return fail("Unsupported invitation action.", 400);
  } catch (error) {
    console.error("Competition invitation action failed:", error);
    return fail("Unable to process the invitation. Please try again.", 500);
  }
}
