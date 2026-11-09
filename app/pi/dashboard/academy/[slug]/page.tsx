"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, GraduationCap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { getLearningModule, LEARNING_MODULES, LEARNING_PATHS } from "@/lib/learning-curriculum";

type LessonRecord = { module_slug: string; completed_at: string | null };

export default function CyberTrustAcademyLessonPage() {
  const params = useParams<{ slug: string }>();
  const module = getLearningModule(params.slug);
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [progressMessage, setProgressMessage] = useState("");

  useEffect(() => {
    if (!module) return;
    let active = true;
    fetch("/api/pi/learning/progress", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (active && response.ok) setCompleted((data.lessons ?? []).some((item: LessonRecord) => item.module_slug === module.slug && Boolean(item.completed_at)));
      }).catch(() => undefined);
    fetch("/api/pi/learning/progress", {
      method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: module.slug, action: "start" }),
    }).catch(() => undefined);
    return () => { active = false; };
  }, [module?.slug]);

  async function markLessonComplete() {
    if (!module || completed || saving) return;
    setSaving(true);
    setProgressMessage("");
    try {
      const response = await fetch("/api/pi/learning/progress", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: module.slug, action: "complete" }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Progress could not be saved.");
      setCompleted(Boolean(data.completed));
      setProgressMessage(data.newlyCompleted
        ? "Lesson completed — 25 XP added to your CyberTrust profile."
        : "This lesson was already completed. Your XP has not been added again.");
    } catch (error) {
      setProgressMessage(error instanceof Error ? error.message : "Progress could not be saved. Please try again.");
    } finally { setSaving(false); }
  }

  if (!module) return <main className="ct-dashboard-loading"><div className="ct-loading-mark">C</div><p>Lesson not found.</p><Link href="/pi/dashboard/academy">Return to the Academy</Link></main>;
  const index = LEARNING_MODULES.findIndex((item) => item.slug === module.slug);
  const next = LEARNING_MODULES[index + 1];
  const path = LEARNING_PATHS.find((item) => item.id === module.path);

  return <main className="ct-dashboard-app ct-academy-app">
    <CyberTrustNavigation/>
    <section className="ct-main-area">
      <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">Learning Academy</span><span className="ct-breadcrumb-divider">/</span><strong>Module {module.number}</strong></div><div className="ct-academy-top-label"><GraduationCap size={18}/> PI LEARNING EXPERIENCE</div></header>
      <div className="ct-dashboard-content ct-academy-content">
        <Link href="/pi/dashboard/academy" className="ct-academy-back"><ArrowLeft size={17}/> Back to Academy</Link>
        <section className="ct-academy-lesson-hero"><span className="ct-eyebrow">MODULE {module.number} · {module.area.toUpperCase()}</span><h1>{module.title}</h1><p>{module.description}</p><div className="ct-academy-lesson-tags"><span>{path?.title ?? "Guided learning"}</span><span>{index + 1} of {LEARNING_MODULES.length}</span></div></section>
        <div className="ct-academy-lesson-layout">
          <article className="ct-academy-lesson-main">
            <section className="ct-academy-lesson-card"><span className="ct-eyebrow"><BookOpen size={14}/> THE LESSON</span><h2>Understand the principle</h2><p>{module.lesson}</p></section>
            <section className="ct-academy-lesson-card"><span className="ct-eyebrow">YOUR LEARNING OUTCOME</span><h2>What you should be able to do</h2><div className="ct-academy-outcome"><CheckCircle2 size={19}/><p>{module.outcome}</p></div></section>
            <section className="ct-academy-lesson-card"><span className="ct-eyebrow">PUT IT INTO PRACTICE</span><h2>Practice focus</h2><p>{module.practiceFocus || "Apply this principle to a realistic decision before moving on."}</p></section>
            <section className="ct-academy-lesson-card"><span className="ct-eyebrow">VERIFY INDEPENDENTLY</span><h2>Verification focus</h2><p>{module.verifyFocus || "Use a trusted source independent of the original request."}</p>{module.verifyMethods?.length ? <ul>{module.verifyMethods.map((method) => <li key={method}>{method}</li>)}</ul> : null}</section>
            <section className="ct-academy-lesson-card"><span className="ct-eyebrow">IMPROVE YOUR HABIT</span><h2>Take one practical action</h2><p>{module.improveFocus || "Choose one security habit to strengthen and apply it consistently."}</p></section>
            <section className="ct-academy-lesson-card ct-academy-completion-card"><span className="ct-eyebrow">LESSON PROGRESS</span><h2>{completed ? "Lesson completed" : "Ready to record your progress?"}</h2><p>{completed ? "This lesson is recorded in your CyberTrust learning history." : "After reviewing the lesson and its practical guidance, mark it complete to record your progress and earn XP."}</p><button type="button" className="ct-academy-complete-button" onClick={markLessonComplete} disabled={completed || saving}>{saving ? "Saving progress…" : completed ? "✓ Completed" : "Mark lesson as complete · +25 XP"}</button>{progressMessage ? <p className="ct-academy-progress-message" role="status">{progressMessage}</p> : null}</section>
          </article>
          <aside className="ct-academy-lesson-aside"><span className="ct-eyebrow">YOUR NEXT STEPS</span><h3>Continue your learning journey</h3><p>This lesson is part of a guided curriculum. Practice the principle, verify what matters and assess your habits.</p><Link href="/pi/dashboard/academy" className="ct-academy-aside-link">Browse all lessons <ChevronRight size={16}/></Link>{next ? <Link href={`/pi/dashboard/academy/${next.slug}`} className="ct-academy-next-link"><small>NEXT MODULE · {next.number}</small><strong>{next.title}</strong><span>Continue <ChevronRight size={15}/></span></Link> : <div className="ct-academy-next-link"><small>CURRICULUM COMPLETE</small><strong>You've reached the final module.</strong></div>}<p className="ct-academy-note">Lesson starts, completions and XP awards are saved to your Pi-authenticated CyberTrust profile.</p></aside>
        </div>
      </div>
    </section>
  </main>;
}
