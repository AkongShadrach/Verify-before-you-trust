"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, ShieldCheck } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { getAcademyLesson } from "@/lib/academy";
import { getAcademyLessonContent } from "@/lib/academy/lesson-content";
import LessonContentRenderer from "@/components/pi/academy/LessonContentRenderer";
import "../../../../academy-v2.css";

export default function AcademyLessonPage() {
  const params = useParams<{ slug: string; lessonId: string }>();
  const record = getAcademyLesson(params.lessonId);

  if (!record || record.module.slug !== params.slug || !record.lesson.title) {
    return <main className="ct-dashboard-loading"><div className="ct-loading-mark">C</div><p>Lesson not found or its original title is awaiting recovery.</p><Link href="/pi/dashboard/academy">Return to the Academy</Link></main>;
  }

  const { module, lesson } = record;
  const lessonContent = getAcademyLessonContent(lesson.id);

  return (
    <main className="ct-dashboard-app ct-academy-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">Learning Academy</span><span className="ct-breadcrumb-divider">/</span><strong>Lesson {lesson.sequence}</strong></div></header>
        <div className="ct-dashboard-content ct-academy-content">
          <Link href={`/pi/dashboard/academy/module/${module.slug}`} className="ct-academy-back"><ArrowLeft size={17}/> Back to Module {module.number}</Link>
          <section className="ct-academy-lesson-hero">
            <span className="ct-eyebrow">MODULE {module.number} · LESSON {String(lesson.sequence).padStart(2, "0")}</span>
            <h1>{lesson.title}</h1>
            <p>{module.description}</p>
            <div className="ct-academy-lesson-tags"><span>{lesson.id}</span><span>{lesson.contentStatus.toUpperCase()}</span></div>
          </section>
          {lessonContent ? <LessonContentRenderer content={lessonContent} /> : <article className="ct-academy-module-overview-card ct-academy-content-production">
            <div className="ct-academy-production-icon"><ShieldCheck size={25}/></div>
            <span className="ct-eyebrow">LESSON CONTENT PRODUCTION</span>
            <h2>This lesson is now registered in the Academy curriculum.</h2>
            <p>The full teaching content, Nigerian/African examples, practical activity, professional insight and knowledge check are being produced against the approved lesson architecture. The original lesson title and permanent ID are preserved.</p>
            <div className="ct-academy-production-structure">
              <span><BookOpen size={16}/> Introduction and learning objectives</span>
              <span><BookOpen size={16}/> Core teaching and technical explanation</span>
              <span><BookOpen size={16}/> Realistic scenarios and warning signs</span>
              <span><BookOpen size={16}/> Practical protection and response</span>
              <span><BookOpen size={16}/> Key takeaways and knowledge check</span>
            </div>
          </article>}
        </div>
      </section>
    </main>
  );
}
