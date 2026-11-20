"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, GraduationCap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ACADEMY_MODULES, getAcademyLesson, getAcademyLessonContent } from "@/lib/academy";
import LessonContentRenderer from "@/components/pi/academy/LessonContentRenderer";
import PremiumCheckout from "@/components/pi/PremiumCheckout";
import "../../../../academy-v2.css";

type IndividualLessonProgress = { lesson_id: string; status: "started" | "completed"; completed_at: string | null };

export default function AcademyLessonPage() {
  const params = useParams<{ slug: string; lessonId: string }>();
  const record = useMemo(() => getAcademyLesson(params.lessonId), [params.lessonId]);
  const [completed, setCompleted] = useState(false);
  const [progressLoading, setProgressLoading] = useState(true);
  const [lessonAccessReady, setLessonAccessReady] = useState(false);
  const [premiumRequired, setPremiumRequired] = useState(false);
  const premiumCardRef = useRef<HTMLElement>(null);
  const [accessError, setAccessError] = useState("");

  const startLesson = useCallback(async () => {
    if (!record) return;
    setProgressLoading(true);
    setAccessError("");
    try {
      const startResponse = await fetch("/api/pi/learning/lesson-progress", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: params.lessonId, action: "start" }),
      });
      const startData = await startResponse.json().catch(() => ({}));
      if (!startResponse.ok) {
        if (startResponse.status === 402 && startData.code === "PREMIUM_REQUIRED") {
          setPremiumRequired(true);
          setLessonAccessReady(false);
          return;
        }
        throw new Error(startData.error || "This lesson could not be opened.");
      }

      setPremiumRequired(false);
      setLessonAccessReady(true);
      const response = await fetch("/api/pi/learning/lesson-progress", {
        credentials: "same-origin",
        cache: "no-store",
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && Array.isArray(data.lessons)) {
        const progress = (data.lessons as IndividualLessonProgress[]).find((item) => item.lesson_id === params.lessonId);
        setCompleted(progress?.status === "completed");
      }
    } catch (cause) {
      setAccessError(cause instanceof Error ? cause.message : "This lesson could not be opened. Please try again.");
      setLessonAccessReady(false);
    } finally {
      setProgressLoading(false);
    }
  }, [params.lessonId, record]);

  useEffect(() => {
    void startLesson();
  }, [startLesson]);

  useEffect(() => {
    if (!premiumRequired) return;
    const frame = window.requestAnimationFrame(() => {
      premiumCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [premiumRequired]);

  if (!record || record.module.slug !== params.slug || !record.lesson.title) {
    return <main className="ct-dashboard-loading"><div className="ct-loading-mark">C</div><p>Lesson not found or its original title is awaiting recovery.</p><Link href="/pi/dashboard/academy">Return to the Academy</Link></main>;
  }

  const { module, lesson } = record;
  const lessonContent = getAcademyLessonContent(lesson.id);
  const orderedLessons = ACADEMY_MODULES.flatMap((academyModule) => academyModule.lessons.map((academyLesson) => ({ module: academyModule, lesson: academyLesson })));
  const currentLessonIndex = orderedLessons.findIndex((item) => item.lesson.id === lesson.id);
  const nextLesson = currentLessonIndex >= 0 ? orderedLessons[currentLessonIndex + 1] : undefined;
  const currentModuleLessonIndex = module.lessons.findIndex((item) => item.id === lesson.id);
  const isLastLessonInModule = currentModuleLessonIndex === module.lessons.length - 1;
  const currentModuleIndex = ACADEMY_MODULES.findIndex((item) => item.slug === module.slug);
  const nextModule = isLastLessonInModule ? ACADEMY_MODULES[currentModuleIndex + 1] : undefined;
  const nextLessonHref = isLastLessonInModule
    ? nextModule ? `/pi/dashboard/academy/module/${nextModule.slug}` : "/pi/dashboard/academy"
    : nextLesson?.lesson.title ? `/pi/dashboard/academy/module/${nextLesson.module.slug}/lessons/${nextLesson.lesson.id}` : "/pi/dashboard/academy";
  const nextLessonLabel = isLastLessonInModule ? (nextModule ? "Next module" : "Back to Academy") : (nextLesson ? "Next lesson" : "Back to Academy");

  return (
    <main className="ct-dashboard-app ct-academy-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">Learning Academy</span><span className="ct-breadcrumb-divider">/</span><strong>Lesson {lesson.sequence}</strong></div><div className="ct-academy-top-label"><GraduationCap size={18}/> PI LEARNING EXPERIENCE</div></header>
        <div className="ct-dashboard-content ct-academy-content">
          <Link href={`/pi/dashboard/academy/module/${module.slug}`} className="ct-academy-back"><ArrowLeft size={17}/> Back to Module {module.number}</Link>
          <section className="ct-academy-lesson-hero">
            <span className="ct-eyebrow">MODULE {module.number} · LESSON {String(lesson.sequence).padStart(2, "0")}</span>
            <h1>{lesson.title}</h1>
            <p>{module.description}</p>
            <div className="ct-academy-lesson-tags"><span>{lesson.id}</span><span>{lessonContent?.estimatedMinutes ?? 10} minute lesson</span><span>{progressLoading ? "Checking progress…" : completed ? "Completed" : "In progress"}</span></div>
          </section>
          {premiumRequired ? (
            <article ref={premiumCardRef} style={{ scrollMarginTop: "100px" }} className="ct-academy-module-overview-card ct-academy-content-production">
              <span className="ct-eyebrow">CYBAKONG PREMIUM</span>
              <h2>Unlock the full Learning Academy.</h2>
              <p>Your free Learning Academy module has been used. Upgrade to Premium to continue through the remaining modules while keeping all your saved learning progress.</p>
              <PremiumCheckout
                onClose={() => { setPremiumRequired(false); setAccessError("Premium is required to open this lesson. You can return to the module overview at any time."); }}
                onSuccess={() => { void startLesson(); }}
              />
              {accessError && <p role="status">{accessError}</p>}
            </article>
          ) : !lessonAccessReady ? (
            <article className="ct-academy-module-overview-card ct-academy-content-production">
              <span className="ct-eyebrow">LEARNING ACCESS</span>
              <h2>{progressLoading ? "Preparing your lesson…" : "We couldn't open this lesson."}</h2>
              <p>{accessError || "Your access and saved progress are being checked."}</p>
              {!progressLoading && <button type="button" className="ct-lesson-complete-button" onClick={() => void startLesson()}>Try again</button>}
            </article>
          ) : lessonContent
            ? <LessonContentRenderer content={lessonContent} lessonId={lesson.id} completed={completed} onCompleted={() => setCompleted(true)} nextLessonHref={nextLessonHref} nextLessonLabel={nextLessonLabel} />
            : <article className="ct-academy-module-overview-card ct-academy-content-production">
                <span className="ct-eyebrow">LESSON CONTENT PRODUCTION</span>
                <h2>This lesson is registered in the Academy curriculum.</h2>
                <p>The complete teaching content, local scenarios, practical activity, professional insight and knowledge check are being produced against the agreed lesson standard. You can return to this lesson as content is published.</p>
              </article>}
        </div>
      </section>
    </main>
  );
}
