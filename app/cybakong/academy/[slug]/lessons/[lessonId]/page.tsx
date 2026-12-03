"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, GraduationCap, ShieldCheck } from "lucide-react";
import { ACADEMY_MODULES, getAcademyLesson, getAcademyLessonContent } from "@/lib/academy";
import LessonContentRenderer from "@/components/pi/academy/LessonContentRenderer";\nimport PublicPremiumGate from "@/components/cybakong/PublicPremiumGate";

type SavedLesson = { lesson_id: string; status: "in_progress" | "completed" };

export default function PublicAcademyLessonPage() {
  const params = useParams<{ slug: string; lessonId: string }>();
  const record = useMemo(() => getAcademyLesson(params.lessonId), [params.lessonId]);
  const content = useMemo(() => getAcademyLessonContent(params.lessonId), [params.lessonId]);
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [premiumRequired, setPremiumRequired] = useState(false);\n  const [premiumGateOpen, setPremiumGateOpen] = useState(false);
  const [message, setMessage] = useState("");

  const startLesson = useCallback(async () => {
    if (!record) return;
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/cybakong/academy/lesson-progress", {
        method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: params.lessonId, action: "start" }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 402 && data.code === "PREMIUM_REQUIRED") {
          setPremiumRequired(true);
          setReady(false);
          setMessage(data.error || "This module requires Premium access.");
          return;
        }
        throw new Error(data.error || "This lesson could not be opened.");
      }
      setPremiumRequired(false);
      setReady(true);
      const progressResponse = await fetch("/api/cybakong/academy/lesson-progress", { credentials: "same-origin", cache: "no-store" });
      const progressData = await progressResponse.json().catch(() => ({}));
      if (progressResponse.ok && Array.isArray(progressData.lessons)) {
        const saved = (progressData.lessons as SavedLesson[]).find((item) => item.lesson_id === params.lessonId);
        setCompleted(saved?.status === "completed");
      }
    } catch (error) {
      setReady(false);
      setMessage(error instanceof Error ? error.message : "We could not open this lesson. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [params.lessonId, record]);

  useEffect(() => { void startLesson(); }, [startLesson]);

  if (!record || record.module.slug !== params.slug || !record.lesson.title) {
    return <main className="cybakong-academy-page"><p>Lesson not found or its content is being prepared.</p><Link href="/cybakong/academy">Return to Academy</Link></main>;
  }

  const { module, lesson } = record;
  const flatLessons = ACADEMY_MODULES.flatMap((item) => item.lessons.map((entry) => ({ module: item, lesson: entry })));
  const index = flatLessons.findIndex((item) => item.lesson.id === lesson.id);
  const next = flatLessons[index + 1];
  const nextHref = next?.lesson.title
    ? `/cybakong/academy/${next.module.slug}/lessons/${next.lesson.id}`
    : `/cybakong/academy/${module.slug}`;

  return (
    <main className="cybakong-academy-page">\n      <PublicPremiumGate open={premiumGateOpen} onClose={() => setPremiumGateOpen(false)} returnTo={`/cybakong/academy/${module.slug}/lessons/${lesson.id}`} message={message || "Your free Academy access has been used. Upgrade to continue learning."}/>
      <Link href={`/cybakong/academy/${module.slug}`} className="cybakong-academy-back"><ArrowLeft size={16}/> Back to Module {module.number}</Link>
      <header className="cybakong-academy-heading">
        <div className="eyebrow"><GraduationCap size={15} style={{display:"inline",verticalAlign:"middle"}}/> MODULE {module.number} · LESSON {String(lesson.sequence).padStart(2,"0")}</div>
        <h1>{lesson.title}</h1>
        <p>{module.description}</p>
        <div className="cybakong-academy-progress"><span>{lesson.id}</span><span>{content?.estimatedMinutes ?? 10} minute lesson</span><span>{loading ? "Checking progress…" : completed ? "Completed" : "In progress"}</span></div>
      </header>
      {premiumRequired ? <aside className="cybakong-academy-premium"><strong>Unlock more of the Academy</strong><p>{message}</p><button type="button" onClick={() => setPremiumGateOpen(true)}>View Premium plans</button></aside>
        : !ready ? <section className="cybakong-academy-premium"><strong>{loading ? "Preparing your lesson…" : "We couldn't open this lesson."}</strong><p>{message || "Your access and saved progress are being checked."}</p>{!loading && <button type="button" onClick={() => void startLesson()}>Try again</button>}</section>
        : content ? <LessonContentRenderer
            content={content}
            lessonId={lesson.id}
            completed={completed}
            onCompleted={() => setCompleted(true)}
            nextLessonHref={nextHref}
            nextLessonLabel={next ? "Next lesson" : "Back to module"}
            apiEndpoint="/api/cybakong/academy/lesson-progress"
          />
        : <section className="cybakong-academy-premium"><strong>Lesson content is being prepared.</strong><p>This lesson is registered in the curriculum, but its full teaching content is not available yet.</p></section>}
    </main>
  );
}
