import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const getDayKey = (value: string | Date, timeZone: string) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value));

const shiftDayKey = (dayKey: string, amount: number) => {
  const [year, month, day] = dayKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + amount));
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join("-");
};

export async function GET(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: auth, error: authError } = await supabase.auth.getUser();

    if (authError || !auth.user) {
      return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
    }

    const requestedTimeZone = new URL(request.url).searchParams.get("timeZone") || "UTC";
    let timeZone = "UTC";
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: requestedTimeZone }).format(new Date());
      timeZone = requestedTimeZone;
    } catch {
      timeZone = "UTC";
    }

    const admin = createSupabaseAdminClient();
    const activity: Array<{ completed_at: string }> = [];
    const pageSize = 1000;

    // Paginate the user's full completed-attempt history so a long-running
    // streak is never truncated by PostgREST's per-request row limit.
    for (let offset = 0; ; offset += pageSize) {
      const { data, error } = await admin
        .from("challenge_attempts")
        .select("completed_at")
        .eq("user_id", auth.user.id)
        .eq("status", "completed")
        .not("completed_at", "is", null)
        .order("completed_at", { ascending: false })
        .range(offset, offset + pageSize - 1);

      if (error) throw new Error(error.message);
      const rows = (data ?? []) as Array<{ completed_at: string }>;
      activity.push(...rows);
      if (rows.length < pageSize) break;
    }

    const activeDays = new Set(
      activity.map((item) => getDayKey(item.completed_at, timeZone)),
    );
    const today = getDayKey(new Date(), timeZone);
    // A streak remains current throughout the day after the last active day.
    // If the player has no activity today, yesterday is the latest valid anchor.
    const anchor = activeDays.has(today)
      ? today
      : activeDays.has(shiftDayKey(today, -1))
        ? shiftDayKey(today, -1)
        : null;

    let currentStreak = 0;
    if (anchor) {
      for (let offset = 0; ; offset += 1) {
        const dayKey = shiftDayKey(anchor, -offset);
        if (!activeDays.has(dayKey)) break;
        currentStreak += 1;
      }
    }

    const { data: stats, error: statsError } = await admin
      .from("challenge_user_stats")
      .select("current_streak,best_streak")
      .eq("user_id", auth.user.id)
      .maybeSingle();

    if (statsError) throw new Error(statsError.message);

    // Refresh only the live streak value. Historical best streak, XP, levels,
    // attempts, and achievement awards are deliberately left unchanged.
    if (stats && Number(stats.current_streak ?? 0) !== currentStreak) {
      const { error: updateError } = await admin
        .from("challenge_user_stats")
        .update({ current_streak: currentStreak, updated_at: new Date().toISOString() })
        .eq("user_id", auth.user.id);

      if (updateError) throw new Error(updateError.message);
    }

    return NextResponse.json({
      current_streak: currentStreak,
      best_streak: Number(stats?.best_streak ?? 0),
    });
  } catch (error) {
    console.error("Unable to refresh challenge streak:", error);
    return NextResponse.json({ error: "Unable to refresh your streak." }, { status: 500 });
  }
}
