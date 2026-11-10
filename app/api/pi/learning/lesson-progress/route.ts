import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getAcademyLesson, getAcademyLessonContent } from "@/lib/academy";
import type { LessonKnowledgeCheckQuestion } from "@/lib/academy/lesson-content";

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
    const { data, error: dbError } = await admin()
      .from(TABLE)
      .select("lesson_id,module_slug,module_number,lesson_sequence,status,started_at,last_opened_at,completed_at,knowledge_check_score,knowledge_check_total")
      .eq("pi_uid", session.uid)
      .order("last_opened_at", { ascending: false });

    if (dbError) throw dbError;
    return NextResponse.json({ lessons: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Academy] Individual lesson progress read failed:", cause);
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
      return NextResponse.json({ success: true, started: true, completed: existing?.status === "completed" }, { headers: { "Cache-Control": "no-store" } });
    }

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

    if (existing?.status === "completed") {
      return NextResponse.json({
        success: true,
        completed: true,
        newlyCompleted: false,
        score: existing.knowledge_check_score ?? score,
        total: existing.knowledge_check_total ?? questions.length,
        xpAwarded: 0,
      }, { headers: { "Cache-Control": "no-store" } });
    }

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

    return NextResponse.json({
      success: true,
      completed: true,
      newlyCompleted: true,
      score,
      total: questions.length,
      xpAwarded: 0,
      message: "Lesson progress saved. Module XP is awarded only after the module completion requirements are met.",
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    console.error("[CyberTrust Academy] Individual lesson progress write failed:", cause);
    return error("We could not save your lesson progress. Please try again.", 503);
  }
}
