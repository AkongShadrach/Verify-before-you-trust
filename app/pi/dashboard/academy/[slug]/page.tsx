"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, GraduationCap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { getLearningModule, LEARNING_MODULES, LEARNING_PATHS } from "@/lib/learning-curriculum";

export default function CyberTrustAcademyLessonPage() {
  const params = useParams<{ slug: string }>();
  const module = getLearningModule(params.slug);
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
          </article>
          <aside className="ct-academy-lesson-aside"><span className="ct-eyebrow">YOUR NEXT STEPS</span><h3>Continue your learning journey</h3><p>This lesson is part of a guided curriculum. Practice the principle, verify what matters and assess your habits.</p><Link href="/pi/dashboard/academy" className="ct-academy-aside-link">Browse all lessons <ChevronRight size={16}/></Link>{next ? <Link href={`/pi/dashboard/academy/${next.slug}`} className="ct-academy-next-link"><small>NEXT MODULE · {next.number}</small><strong>{next.title}</strong><span>Continue <ChevronRight size={15}/></span></Link> : <div className="ct-academy-next-link"><small>CURRICULUM COMPLETE</small><strong>You've reached the final module.</strong></div>}<p className="ct-academy-note">Your lesson is available in CyberTrust. Progress recording and XP awards will be connected to your Pi profile in the next integration stage.</p></aside>
        </div>
      </div>
    </section>
  </main>;
}
