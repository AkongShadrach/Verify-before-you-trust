import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (message: string, status: number) => NextResponse.json({ error: message }, { status });

export async function POST(request: Request, { params }: { params: Promise<{ matchId: string }> }) {
  try {
    const auth = await createSupabaseServerClient();
    const { data: authData, error: authError } = await auth.auth.getUser();
    if (authError || !authData.user) return fail("Sign in to update this competition.", 401);

    const { matchId } = await params;
    const body = await request.json().catch(() => ({}));
    const admin = createSupabaseAdminClient() as any;
    const { data: match, error: matchError } = await admin.from("competition_matches")
      .select("id,player_one_id,player_two_id,status,player_one_ready,player_two_ready")
      .eq("id", matchId).maybeSingle();
    if (matchError) throw new Error(matchError.message);
    if (!match) return fail("Competition match not found.", 404);
    const { data: hidden } = await admin.from("admin_hidden_competitions").select("competition_id").eq("competition_type", "individual").eq("competition_id", matchId).maybeSingle();
    if (hidden) return fail("This competition is not available.", 404);

    const userId = authData.user.id;
    const isPlayerOne = match.player_one_id === userId;
    if (!isPlayerOne && match.player_two_id !== userId) return fail("You are not a participant in this competition.", 403);

    const notify = async (recipientId: string, type: string, title: string, message: string, dedupeKey: string) => {
      const { error } = await admin.from("user_notifications").insert({
        user_id: recipientId, type, title, body: message,
        data: { match_id: matchId, href: `/competition/matches/${matchId}` },
        dedupe_key: dedupeKey,
      });
      if (error && error.code !== "23505") console.error("Competition notification insert failed:", error);
    };

    if (body.action === "ready") {
      if (typeof body.ready !== "boolean") return fail("A valid readiness value is required.", 400);
      const { error } = await auth.rpc("set_competition_player_ready", { p_match_id: matchId, p_ready: body.ready });
      if (error) return fail(error.message || "Your readiness could not be updated.", 409);

      const opponentId = isPlayerOne ? match.player_two_id : match.player_one_id;
      const eventToken = `${Date.now()}:${crypto.randomUUID()}`;
      await notify(
        opponentId,
        body.ready ? "competition_opponent_ready" : "competition_opponent_unready",
        body.ready ? "Your opponent is ready" : "Your opponent changed readiness",
        body.ready ? "Your opponent has confirmed they are ready for the competition." : "Your opponent is no longer marked as ready. The countdown may have stopped.",
        `competition:${matchId}:readiness:${userId}:${eventToken}`,
      );

      const { data: latest, error: latestError } = await admin.from("competition_matches")
        .select("status").eq("id", matchId).maybeSingle();
      if (latestError) throw new Error(latestError.message);
      if (latest?.status === "countdown") {
        await Promise.all([
          notify(match.player_one_id, "competition_countdown_started", "Competition countdown started", "Both players are ready. The five-second countdown has begun.", `competition:${matchId}:countdown`),
          notify(match.player_two_id, "competition_countdown_started", "Competition countdown started", "Both players are ready. The five-second countdown has begun.", `competition:${matchId}:countdown`),
        ]);
      }
      return NextResponse.json({ success: true });
    }

    if (body.action === "launch") {
      const { error } = await auth.rpc("launch_competition_match", { p_match_id: matchId });
      if (error) return fail(error.message || "The competition could not be started.", 409);
      await Promise.all([
        notify(match.player_one_id, "competition_started", "Your competition has started", "The countdown is complete. Your head-to-head challenge is now live.", `competition:${matchId}:started`),
        notify(match.player_two_id, "competition_started", "Your competition has started", "The countdown is complete. Your head-to-head challenge is now live.", `competition:${matchId}:started`),
      ]);
      return NextResponse.json({ success: true });
    }

    return fail("Unsupported competition notification action.", 400);
  } catch (error) {
    console.error("Competition room notification action failed:", error);
    return fail("Unable to update competition notifications.", 500);
  }
}
