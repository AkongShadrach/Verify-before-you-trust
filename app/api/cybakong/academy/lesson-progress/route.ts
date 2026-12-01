import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getAcademyLesson, getAcademyLessonContent } from "@/lib/academy";

export const runtime = "nodejs";
const TABLE = "cybakong_public_lesson_progress";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Public Academy storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

async function currentUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  return error || !data.user ? null : data.user;
}

export async function GET() {
  const user = await currentUser();
  if (!user) return json({ error: "Sign in to access your learning progress." }, 401);
  try {
    const client = admin();
    const { data, error } = await client.from(TABLE)
      .select("lesson_id,module_slug,status,started_at,completed_at,updated_at")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false });
    if (error) throw error;
    return json({ lessons: data ?? [] });
  } catch (cause) {
    console.error("[CybaKong public Academy] Progress read failed:", cause);
    return json({ error: "Your Academy progress is temporarily unavailable." }, 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);
  const user = await currentUser();
  if (!user) return json({ error: "Sign in to access your learning progress." }, 401);

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Provide a valid lesson progress request." }, 400);
  const input = body as Record<string, unknown>;
  const lessonId = typeof input.lessonId === "string" ? input.lessonId : "";
  const action = input.action;
  if (action !== "start" && action !== "complete") return json({ error: "Unsupported lesson progress action." }, 400);

  const record = getAcademyLesson(lessonId);
  if (!record || !record.lesson.title) return json({ error: "That lesson is not available." }, 404);
  const { module, lesson } = record;
  const content = getAcademyLessonContent(lessonId);
  if (!content) return json({ error: "This lesson's teaching content is not ready yet." }, 409);

  try {
    const client = admin();
    const now = new Date().toISOString();
    const { data: existing, error: readError } = await client.from(TABLE)
      .select("status,started_at,completed_at")
      .eq("user_id", user.id).eq("lesson_id", lessonId).maybeSingle();
    if (readError) throw readError;

    if (action === "start") {
      if (!existing) {
        const { data: priorRows, error: priorError } = await client.from(TABLE)
          .select("module_slug").eq("user_id", user.id);
        if (priorError) throw priorError;
        const usedModules = new Set((priorRows ?? []).map((row) => row.module_slug));
        if (!usedModules.has(module.slug) && usedModules.size >= 1) {
          return json({
            error: "Your free Academy access includes one complete module. Your saved progress is safe; additional modules will be available with CybaKong Premium.",
            code: "PREMIUM_REQUIRED",
          }, 402);
        }
        const { error: insertError } = await client.from(TABLE).insert({
          user_id: user.id, lesson_id: lesson.id, module_slug: module.slug,
          status: "in_progress", started_at: now, updated_at: now,
        });
        if (insertError) throw insertError;
      } else if (existing.status !== "completed") {
        const { error: updateError } = await client.from(TABLE).update({ updated_at: now })
          .eq("user_id", user.id).eq("lesson_id", lessonId);
        if (updateError) throw updateError;
      }
      return json({ success: true, started: true, completed: existing?.status === "completed" });
    }

    if (!existing) return json({ error: "Open this lesson before submitting its knowledge check." }, 409);
    const rawAnswers = input.answers;
    if (!rawAnswers || typeof rawAnswers !== "object" || Array.isArray(rawAnswers)) {
      return json({ error: "Submit your answers to the lesson knowledge check." }, 400);
    }
    const answers = rawAnswers as Record<string, unknown>;
    const questions = content.knowledgeCheck;
    if (!questions.length || questions.some((question) =>
      !Number.isInteger(answers[question.id]) || (answers[question.id] as number) < 0 ||
      (answers[question.id] as number) >= question.options.length
    )) return json({ error: "Answer every knowledge-check question before completing the lesson." }, 400);

    const score = questions.reduce((total, question) => total + (answers[question.id] === question.correctOption ? 1 : 0), 0);
    const alreadyCompleted = existing.status === "completed";
    if (!alreadyCompleted) {
      const { error: updateError } = await client.from(TABLE).update({
        status: "completed", completed_at: now, updated_at: now,
      }).eq("user_id", user.id).eq("lesson_id", lessonId);
      if (updateError) throw updateError;
    }

    const { data: allRows, error: allError } = await client.from(TABLE)
      .select("lesson_id,status,module_slug").eq("user_id", user.id);
    if (allError) throw allError;
    const moduleRows = (allRows ?? []).filter((row) => row.module_slug === module.slug);
    const lessonsCompleted = (allRows ?? []).filter((row) => row.status === "completed").length;
    const lessonsStarted = (allRows ?? []).length;
    const moduleCompleted = module.lessons.every((item) =>
      moduleRows.some((row) => row.lesson_id === item.id && row.status === "completed")
    );

    let xpAwarded = 0;
    if (moduleCompleted) {
      const { data: event, error: xpError } = await client.from("cybakong_public_xp_events")
        .insert({
          user_id: user.id, source_type: "lesson", source_id: module.slug,
          xp_delta: 25, idempotency_key: `academy-module-complete:${user.id}:${module.slug}`,
          metadata: { moduleNumber: module.number, moduleTitle: module.title },
        }).select("id").maybeSingle();
      if (xpError && xpError.code !== "23505") throw xpError;
      if (event) {
        xpAwarded = 25;
        const { data: current, error: progressReadError } = await client.from("cybakong_public_progress")
          .select("total_xp,current_level,current_streak,longest_streak,last_activity_at")
          .eq("user_id", user.id).single();
        if (progressReadError) throw progressReadError;
        const totalXp = (current.total_xp ?? 0) + 25;
        const lastDay = current.last_activity_at ? new Date(current.last_activity_at).toISOString().slice(0, 10) : "";
        const today = now.slice(0, 10);
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        const streak = lastDay === today ? (current.current_streak ?? 0) : lastDay === yesterday ? (current.current_streak ?? 0) + 1 : 1;
        const { error: progressUpdateError } = await client.from("cybakong_public_progress").update({
          total_xp: totalXp, current_level: Math.floor(totalXp / 1000) + 1,
          lessons_started: lessonsStarted, lessons_completed: lessonsCompleted,
          current_streak: streak, longest_streak: Math.max(current.longest_streak ?? 0, streak),
          last_activity_at: now, updated_at: now,
        }).eq("user_id", user.id);
        if (progressUpdateError) throw progressUpdateError;
      }
    }

    if (!moduleCompleted || !xpAwarded) {
      const { error: progressUpdateError } = await client.from("cybakong_public_progress").update({
        lessons_started: lessonsStarted, lessons_completed: lessonsCompleted,
        last_activity_at: now, updated_at: now,
      }).eq("user_id", user.id);
      if (progressUpdateError) throw progressUpdateError;
    }

    return json({
      success: true, completed: true, newlyCompleted: !alreadyCompleted,
      score: alreadyCompleted ? null : score, total: questions.length,
      moduleCompleted, xpAwarded,
      message: xpAwarded ? "Module completed. 25 XP awarded." : "Lesson progress saved. Complete all six lessons in this module to earn 25 XP.",
    });
  } catch (cause) {
    console.error("[CybaKong public Academy] Progress write failed:", cause);
    return json({ error: "We could not save your lesson progress. Please try again." }, 503);
  }
}
