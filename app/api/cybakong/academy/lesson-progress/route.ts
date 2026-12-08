import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { ACADEMY_MODULES, getAcademyLesson, getAcademyLessonContent } from "@/lib/academy";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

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
    const [lessonsResult, progressResult, legacyProgressResult] = await Promise.all([
      client.from(TABLE)
        .select("lesson_id,module_slug,status,knowledge_check_score,knowledge_check_total,started_at,completed_at,updated_at")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false }),
      client.from("cybakong_public_progress")
        .select("total_xp,current_level")
        .eq("user_id", user.id)
        .maybeSingle(),
      client.from("cybertrust_pi_progress")
        .select("total_xp,current_level")
        .eq("pi_uid", "public:" + user.id)
        .maybeSingle(),
    ]);
    if (lessonsResult.error || progressResult.error || legacyProgressResult.error) {
      throw lessonsResult.error ?? progressResult.error ?? legacyProgressResult.error;
    }

    const lessons = lessonsResult.data ?? [];
    const moduleProgress = ACADEMY_MODULES.flatMap((module) => {
      const aliases = [module.slug, ...module.legacySlugs];
      const moduleLessons = lessons.filter((row) => aliases.includes(row.module_slug));
      const complete = module.lessons.length === 6 &&
        module.lessons.every((lesson) => moduleLessons.some((row) =>
          row.lesson_id === lesson.id && row.status === "completed"
        ));
      if (!complete) return [];
      const completionDates = moduleLessons
        .filter((row) => row.status === "completed" && row.completed_at)
        .map((row) => row.completed_at as string)
        .sort();
      const completedAt = completionDates[completionDates.length - 1] ?? null;
      return [{ module_slug: module.slug, completed_at: completedAt, xp_awarded: 25 }];
    });

    return json({
      lessons,
      moduleProgress,
      summary: {
        lessonsStarted: lessons.length,
        lessonsCompleted: lessons.filter((row) => row.status === "completed").length,
        modulesCompleted: moduleProgress.length,
        totalLessons: ACADEMY_MODULES.reduce((total, module) => total + module.lessons.length, 0),
        totalModules: ACADEMY_MODULES.length,
      },
      progress: {
        lessons_started: lessons.length,
        lessons_completed: lessons.filter((row) => row.status === "completed").length,
        total_xp: (progressResult.data?.total_xp ?? 0) + (legacyProgressResult.data?.total_xp ?? 0),
        current_level: Math.max(progressResult.data?.current_level ?? 1, legacyProgressResult.data?.current_level ?? 1),
      },
    });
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
    const isPremium = await hasPublicCybaKongPremium(client, user.id);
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
        const canonicalModuleSlug = (slug: string) =>
          ACADEMY_MODULES.find((candidate) =>
            candidate.slug === slug || candidate.legacySlugs.includes(slug)
          )?.slug ?? slug;
        const usedModules = new Set((priorRows ?? []).map((row) => canonicalModuleSlug(row.module_slug)));
        if (!isPremium && !usedModules.has(module.slug) && usedModules.size >= 1) {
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
    const { error: updateError } = await client.from(TABLE).update({
      status: "completed", completed_at: existing.completed_at ?? now,
      knowledge_check_score: score, knowledge_check_total: questions.length,
      updated_at: now,
    }).eq("user_id", user.id).eq("lesson_id", lessonId);
    if (updateError) throw updateError;

    const { data: allRows, error: allError } = await client.from(TABLE)
      .select("lesson_id,status,module_slug").eq("user_id", user.id);
    if (allError) throw allError;
    const moduleRows = (allRows ?? []).filter((row) => row.module_slug === module.slug);
    const lessonsCompleted = (allRows ?? []).filter((row) => row.status === "completed").length;
    const lessonsStarted = (allRows ?? []).length;
    const moduleCompleted = module.lessons.every((item) =>
      moduleRows.some((row) => row.lesson_id === item.id && row.status === "completed")
    );

    const { data: activityData, error: activityError } = await client.rpc("record_cybakong_public_learning_activity", {
      p_user_id: user.id,
      p_lessons_started: lessonsStarted,
      p_lessons_completed: lessonsCompleted,
      p_completed_module_slug: moduleCompleted ? module.slug : null,
      p_module_number: moduleCompleted ? module.number : null,
      p_module_title: moduleCompleted ? module.title : null,
    });
    if (activityError) throw activityError;
    const activity = (activityData ?? {}) as Record<string, unknown>;
    const xpAwarded = Number(activity.xpAwarded ?? 0);

    return json({
      success: true, completed: true, newlyCompleted: !alreadyCompleted,
      score: alreadyCompleted ? null : score, total: questions.length,
      moduleCompleted, xpAwarded,
      message: xpAwarded ? "Module completed. 25 XP awarded." : "Lesson progress saved. Complete all six lessons in this module to earn 25 XP.",
    });
  } catch (cause) {
    const message = cause && typeof cause === "object" && "message" in cause
      ? String((cause as { message: unknown }).message)
      : cause instanceof Error ? cause.message : "";
    if (message.includes("Public Academy free allowance exhausted")) {
      return json({ error: "Your free Academy access includes one complete module. Upgrade to CybaKong Premium to unlock additional modules.", code: "PREMIUM_REQUIRED" }, 402);
    }
    console.error("[CybaKong public Academy] Progress write failed:", cause);
    return json({ error: "We could not save your lesson progress. Please try again." }, 503);
  }
}
