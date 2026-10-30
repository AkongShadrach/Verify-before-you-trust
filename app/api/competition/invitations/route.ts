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
  let stage = "initialization";
  try {
    stage = "authentication";
    const user = await getUser();
    if (!user) return fail("Please sign in to manage competition invitations.", 401);

    const payload = await request.json().catch(() => null);
    if (!payload || typeof payload.action !== "string") return fail("Invalid invitation request.", 400);

    stage = "admin-client";
    const admin = createSupabaseAdminClient();
    const db = admin as any;

    if (payload.action === "send") {
      const inviteeId = typeof payload.invitee_id === "string" ? payload.invitee_id : "";
      if (!inviteeId || inviteeId === user.id) return fail("Choose another player to invite.", 400);

      stage = "validate-invitee";
      const { data: invitee, error: inviteeError } = await db.auth.admin.getUserById(inviteeId);
      if (inviteeError || !invitee?.user) return fail("That player could not be found.", 404);

      // Only a genuinely pending invitation or an unfinished match should block a new challenge.
      stage = "check-pending-invitations";
      const { data: outgoingPending, error: outgoingError } = await db
        .from("competition_invitations").select("id")
        .eq("inviter_id", user.id).eq("invitee_id", inviteeId).eq("status", "pending").limit(1);
      if (outgoingError) throw new Error(`Pending invitation lookup failed: ${outgoingError.message}`);
      const { data: incomingPending, error: incomingError } = await db
        .from("competition_invitations").select("id")
        .eq("inviter_id", inviteeId).eq("invitee_id", user.id).eq("status", "pending").limit(1);
      if (incomingError) throw new Error(`Reverse invitation lookup failed: ${incomingError.message}`);
      if (outgoingPending?.length || incomingPending?.length) {
        return fail("There is already a pending invitation between you and this player.", 409);
      }

      stage = "check-existing-match";
      const { data: unfinishedAsOrganiser, error: organiserMatchError } = await db
        .from("competition_matches").select("id,status")
        .eq("player_one_id", user.id).eq("player_two_id", inviteeId)
        .in("status", ["preparing", "countdown", "active"]).limit(1);
      if (organiserMatchError) throw new Error(`Outgoing match lookup failed: ${organiserMatchError.message}`);
      const { data: unfinishedAsInvitee, error: inviteeMatchError } = await db
        .from("competition_matches").select("id,status")
        .eq("player_one_id", inviteeId).eq("player_two_id", user.id)
        .in("status", ["preparing", "countdown", "active"]).limit(1);
      if (inviteeMatchError) throw new Error(`Incoming match lookup failed: ${inviteeMatchError.message}`);
      if (unfinishedAsOrganiser?.length || unfinishedAsInvitee?.length) {
        return fail("You already have an unfinished competition with this player. Complete or cancel it before sending another invitation.", 409);
      }

      stage = "insert-invitation";
      const { data: invitation, error: insertError } = await db
        .from("competition_invitations")
        .insert({ inviter_id: user.id, invitee_id: inviteeId })
        .select("id")
        .single();
      if (insertError) throw new Error(insertError.message);

      stage = "notify-invitee";
      await notify(
        admin, inviteeId, "competition_invitation_received",
        "New competition invitation",
        "A player has challenged you to a head-to-head competition.",
        invitation.id, "/competition/invitations",
      );
      return NextResponse.json({ success: true, invitation_id: invitation.id });
    }

    if (payload.action === "respond") {
      stage = "respond-to-invitation";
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
    console.error("Competition invitation action failed:", { stage, message: error instanceof Error ? error.message : String(error) });
    return fail(`Unable to process the invitation (${stage}). Please try again.`, 500);
  }
}
