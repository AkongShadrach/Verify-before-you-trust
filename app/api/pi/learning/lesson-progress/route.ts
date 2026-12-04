import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getAcademyLesson, getAcademyLessonContent } from "@/lib/academy";
import type { LessonKnowledgeCheckQuestion } from "@/lib/academy/lesson-content";
import { finalizeCybaKongFeatureUsage, reserveCybaKongFeature } from "@/lib/pi/entitlement-guard";

export const runtime = "nodejs";
const COOKIE_NAME = "cybertrust_pi_session";
const TABLE = "cybertrust_pi_individual_lesson_progress";

type Session = { uid: string; username: string; exp: number };

function readSession(value?: string): Session | null {
  const secret = process.env.PI_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actual = Buffer.from(signature);
    const wanted = Buffer.from(expected);
    if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    if (typeof payload.uid !== "string" || typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Pi lesson progress storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

function sessionFrom(request: NextRequest) {
  return readSession(request.cookies.get(COOKIE_NAME)?.value);
}

export async function GET(request: NextRequest) {
  const session = sessionFrom(request);
  if (!session) return error("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  try {
    const client = admin();
    // Fetch the three small, user-scoped records in parallel. The Academy
    // snapshot needs no separate auth/profile or legacy progress requests.
    const [lessonsResult, modulesResult, profileProgressResult] = await Promise.all([
      client.from(TABLE)
        .select("lesson_id,module_slug,module_number,lesson_sequence,status,started_at,last_opened_at,completed_at")
        .eq("pi_uid", session.uid)
        .order("last_opened_at", { ascending: false }),
      client.from("cybertrust_pi_lesson_progress")
        .select("module_slug,completed_at,xp_awarded,last_opened_at")
        .eq("pi_uid", session.uid),
      client.from("cybertrust_pi_progress")
        .select("total_xp,current_level")
        .eq("pi_uid", session.uid)
        .maybeSingle(),
    ]);

    if (lessonsResult.error || modulesResult.error || profileProgressResult.error) {
      throw lessonsResult.error ?? modulesResult.error ?? profileProgressResult.error;
    }

    const lessons = lessonsResult.data ?? [];
    const modules = modulesResult.data ?? [];
    const completedModules = modules.filter((row) => Boolean(row.completed_at)).length;

    return NextResponse.json({
      lessons,
      moduleProgress: modules,
      progress: {
        lessons_started: lessons.length,
        lessons_completed: lessons.filter((row) => row.status === "completed").length,
        total_xp: profileProgressResult.data?.total_xp ?? 0,
        current_level: profileProgressResult.data?.current_level ?? 1,
      },
      summary: {
        lessonsStarted: lessons.length,
        lessonsCompleted: lessons.filter((row) => row.status === "completed").length,
        modulesCompleted: completedModules,
        moduleXpAwarded: modules.reduce((total, row) => total + (row.xp_awarded ?? 0), 0),
      },
    }, { headers: { "Cache-Control": "no-store, max-age=0, must-revalidate" } });
  } catch (cause) {
    console.error("[CyberTrust Academy] Snapshot read failed:", cause);
    return error("Your lesson progress is temporarily unavailable.", 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return error("Request origin was not accepted.", 403);

  const session = sessionFrom(request);
  if (!session) return error("Your CyberTrust session has expired. Sign in with Pi again.", 401);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return error("Provide a valid lesson progress request.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return error("Provide a valid lesson progress request.", 400);

  const input = body as Record<string, unknown>;
  const lessonId = typeof input.lessonId === "string" ? input.lessonId : "";
  const action = input.action;
  if (action !== "start" && action !== "complete") return error("Unsupported lesson progress action.", 400);

  const lessonRecord = getAcademyLesson(lessonId);
  if (!lessonRecord || !lessonRecord.lesson.title) return error("That lesson is not currently available.", 404);
  const { module, lesson } = lessonRecord;
  const content = getAcademyLessonContent(lessonId);
  if (!content) {
    return error("This lesson is not yet ready for completion.", 409);
  }

  const client = admin();
  const now = new Date().toISOString();

  try {
    const { data: existing, error: readError } = await client
      .from(TABLE)
      .select("status,completed_at,knowledge_check_score,knowledge_check_total")
      .eq("pi_uid", session.uid)
      .eq("lesson_id", lessonId)
      .maybeSingle();
    if (readError) throw readError;

    if (action === "start") {
      // Historical module access is seeded into the usage ledger by the
      // accompanying migration. Only a previously consumed module is
      // grandfathered; modules first opened during Premium must not remain
      // unlocked after that subscription expires.
      const moduleAliases = [module.slug, ...module.legacySlugs];
      const [existingUsageResult, moduleProgressResult] = await Promise.all([
        client.from("cybakong_pi_feature_usage")
          .select("resource_key,usage_status")
          .eq("pi_uid", session.uid)
          .eq("feature_key", "academy_modules")
          .eq("period_key", "lifetime")
          .in("resource_key", moduleAliases)
          .in("usage_status", ["reserved", "consumed"])
          .limit(1),
        client.from(TABLE).select("lesson_id")
          .eq("pi_uid", session.uid).in("module_slug", moduleAliases).limit(1),
      ]);
      if (existingUsageResult.error || moduleProgressResult.error) {
        throw existingUsageResult.error ?? moduleProgressResult.error;
      }

      const existingUsage = existingUsageResult.data?.[0];
      const moduleHasSavedProgress = Boolean(moduleProgressResult.data?.length);
      if (existingUsage?.usage_status === "reserved") {
        if (!moduleHasSavedProgress) {
          return error("This module is already being opened. Please wait a moment and try again.", 409);
        }
        // A previous request saved lesson progress but did not finish the
        // usage-ledger write. Repair it before allowing the learner to resume.
        await finalizeCybaKongFeatureUsage(client, {
          piUid: session.uid,
          feature: "academy_modules",
          resourceKey: existingUsage.resource_key,
          periodKey: "lifetime",
          outcome: "consume",
        });
      }

      let reservation: Awaited<ReturnType<typeof reserveCybaKongFeature>> | null = null;
      if (!existingUsage) {
        reservation = await reserveCybaKongFeature(client, {
          piUid: session.uid,
          feature: "academy_modules",
          resourceKey: module.slug,
          metadata: { source: "learning_academy", moduleNumber: module.number, lessonId: lesson.id },
        });
        if (!reservation.allowed) {
          const exhausted = reservation.reason === "allowance_exhausted";
          return NextResponse.json({
            error: exhausted
              ? "You have used your free Learning Academy module. Upgrade to Premium to unlock the rest of the curriculum."
              : "This module is already being opened. Please wait a moment and try again.",
            code: exhausted ? "PREMIUM_REQUIRED" : "USAGE_IN_PROGRESS",
            used: reservation.used,
            limit: reservation.limit,
            feature: "academy_modules",
          }, { status: exhausted ? 402 : 409, headers: { "Cache-Control": "no-store" } });
        }
      }

      try {
        if (!existing) {
          const { error: insertError } = await client.from(TABLE).insert({
            pi_uid: session.uid,
            lesson_id: lesson.id,
            module_slug: module.slug,
            module_number: module.number,
            lesson_sequence: lesson.sequence,
            status: "started",
            started_at: now,
            last_opened_at: now,
          });
          if (insertError && insertError.code === "23505") {
            const { error: retryError } = await client.from(TABLE)
              .update({ last_opened_at: now, updated_at: now })
              .eq("pi_uid", session.uid)
              .eq("lesson_id", lessonId);
            if (retryError) throw retryError;
          } else if (insertError) throw insertError;
        } else {
          const { error: updateError } = await client.from(TABLE)
            .update({ last_opened_at: now, updated_at: now })
            .eq("pi_uid", session.uid)
            .eq("lesson_id", lessonId);
          if (updateError) throw updateError;
        }

        // Consume the module allowance only after the lesson start is saved.
        if (
          reservation?.allowed &&
          reservation.plan === "free" &&
          reservation.reservationRequired &&
          reservation.reservationState === "reserved"
        ) {
          await finalizeCybaKongFeatureUsage(client, {
            piUid: session.uid,
            feature: "academy_modules",
            resourceKey: module.slug,
            periodKey: "lifetime",
            outcome: "consume",
          });
        }

        const { error: streakError } = await client.rpc("record_cybertrust_pi_learning_day", {
          p_pi_uid: session.uid,
        });
        if (streakError) throw streakError;
        return NextResponse.json({ success: true, started: true, completed: existing?.status === "completed" }, { headers: { "Cache-Control": "no-store" } });
      } catch (cause) {
        if (
          reservation?.allowed &&
          reservation.plan === "free" &&
          reservation.reservationRequired &&
          reservation.reservationState === "reserved"
        ) {
          await finalizeCybaKongFeatureUsage(client, {
            piUid: session.uid,
            feature: "academy_modules",
            resourceKey: module.slug,
            periodKey: reservation.periodKey,
            outcome: "release",
          }).catch(() => undefined);
        }
        throw cause;
      }
    }

    if (!existing) return error("Open this lesson before submitting its knowledge check.", 409);

    const rawAnswers = input.answers;
    if (!rawAnswers || typeof rawAnswers !== "object" || Array.isArray(rawAnswers)) {
      return error("Submit your answers to the lesson knowledge check.", 400);
    }
    const answers = rawAnswers as Record<string, unknown>;
    const questions: LessonKnowledgeCheckQuestion[] = content.knowledgeCheck;
    if (!questions.length || questions.some((question: LessonKnowledgeCheckQuestion) =>
      !Number.isInteger(answers[question.id]) ||
      (answers[question.id] as number) < 0 ||
      (answers[question.id] as number) >= question.options.length
    )) {
      return error("Answer every knowledge-check question before completing the lesson.", 400);
    }
    const score = questions.reduce((total: number, question: LessonKnowledgeCheckQuestion) => total + (answers[question.id] === question.correctOption ? 1 : 0), 0);

    // A previous request may have saved lesson completion before the module
    // reward RPC failed. Never return early: always reconcile the module reward.
    const alreadyCompleted = existing?.status === "completed";

    const progressRow = {
      pi_uid: session.uid,
      lesson_id: lesson.id,
      module_slug: module.slug,
      module_number: module.number,
      lesson_sequence: lesson.sequence,
      status: "completed",
      last_opened_at: now,
      completed_at: now,
      knowledge_check_score: score,
      knowledge_check_total: questions.length,
      updated_at: now,
    };

    if (!alreadyCompleted) {
      const { error: writeError } = existing
        ? await client.from(TABLE).update(progressRow).eq("pi_uid", session.uid).eq("lesson_id", lessonId)
        : await client.from(TABLE).insert({ ...progressRow, started_at: now });
      if (writeError && writeError.code === "23505") {
        const { error: retryError } = await client.from(TABLE)
          .update(progressRow)
          .eq("pi_uid", session.uid)
          .eq("lesson_id", lessonId);
        if (retryError) throw retryError;
      } else if (writeError) throw writeError;
    }

    // Update the learner's daily streak and reconcile the module reward.
    const { error: streakError } = await client.rpc("record_cybertrust_pi_learning_day", {
      p_pi_uid: session.uid,
    });
    if (streakError) throw streakError;

    const { data: moduleLessons, error: moduleReadError } = await client
      .from(TABLE)
      .select("status")
      .eq("pi_uid", session.uid)
      .eq("module_slug", module.slug);
    if (moduleReadError) throw moduleReadError;

    let moduleReward = { xpAwarded: 0, completed: false, newlyCompleted: false };
    if (moduleLessons?.length === module.lessons.length &&
        moduleLessons.every((row) => row.status === "completed")) {
      const { data: rewardData, error: rewardError } = await client.rpc("record_cybertrust_pi_lesson", {
        p_pi_uid: session.uid,
        p_module_slug: module.slug,
        p_module_number: module.number,
        p_complete: true,
        p_xp_reward: 25,
      });
      if (rewardError) throw rewardError;
      const reward = (rewardData ?? {}) as Record<string, unknown>;
      moduleReward = {
        xpAwarded: Number(reward.xpAwarded ?? 0),
        completed: Boolean(reward.completed),
        newlyCompleted: Boolean(reward.newlyCompleted),
      };
    }

    // The legacy module reward RPC also maintains legacy module counters.
    // Re-sync the dashboard counters to the canonical individual lesson ledger.
    const { data: allLessonRows, error: counterReadError } = await client
      .from(TABLE)
      .select("status")
      .eq("pi_uid", session.uid);
    if (counterReadError) throw counterReadError;

    const { error: counterWriteError } = await client
      .from("cybertrust_pi_progress")
      .update({
        lessons_started: allLessonRows?.length ?? 0,
        lessons_completed: allLessonRows?.filter((row) => row.status === "completed").length ?? 0,
        updated_at: now,
      })
      .eq("pi_uid", session.uid);
    if (counterWriteError) throw counterWriteError;

    return NextResponse.json({
      success: true,
      completed: true,
      newlyCompleted: !alreadyCompleted,
      score: alreadyCompleted ? (existing?.knowledge_check_score ?? score) : score,
      total: existing?.knowledge_check_total ?? questions.length,
      xpAwarded: moduleReward.xpAwarded,
      moduleCompleted: moduleReward.completed,
      moduleXpAwarded: moduleReward.xpAwarded,
      message: moduleReward.newlyCompleted
        ? "Module completed. 25 XP awarded for completing all six lessons."
        : alreadyCompleted
          ? "This lesson was already completed. Your module reward has been checked."
          : "Lesson progress saved. Complete all six lessons in this module to earn its 25 XP reward.",
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Academy] Individual lesson progress write failed:", cause);
    return error("We could not save your lesson progress. Please try again.", 503);
  }
}
