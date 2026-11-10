"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, Circle, GraduationCap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ACADEMY_PATHS, getAcademyModule } from "@/lib/academy";
import "../../academy-v2.css";

type ProgressRecord = { module_slug: string; completed_at: string | null };

export default function AcademyModuleOverviewPage() {
  const params = useParams<{ slug: string }>();
  const module = getAcademyModule(params.slug);
  const [records, setRecords] = useState<ProgressRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/pi/learning/progress", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (active && response.ok && Array.isArray(data.lessons)) setRecords(data.lessons);
      })
      .catch(() => undefined)
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const path = ACADEMY_PATHS.find((item) => item.id === module?.pathId);
  const hasLegacyCompletion = useMemo(() => {
    if (!module) return false;
    return records.some((record) =>
      Boolean(record.completed_at) && [module.slug, ...module.legacySlugs].includes(record.module_slug)
    );
  }, [module, records]);

  if (!module) return <main className="ct-dashboard-loading"><div className="ct-loading-mark">C</div><p>Module not found.</p><Link href="/pi/dashboard/academy">Return to the Academy</Link></main>;

  const recoveredCount = module.lessons.filter((lesson) => Boolean(lesson.title)).length;

  return (
    <main className="ct-dashboard-app ct-academy-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">Learning Academy</span><span className="ct-breadcrumb-divider">/</span><strong>Module {module.number}</strong></div><div className="ct-academy-top-label"><GraduationCap size={18}/> PI LEARNING EXPERIENCE</div></header>
        <div className="ct-dashboard-content ct-academy-content">
          <Link href="/pi/dashboard/academy" className="ct-academy-back"><ArrowLeft size={17}/> Back to Academy</Link>
          <section className="ct-academy-lesson-hero">
            <span className="ct-eyebrow">{path?.title.toUpperCase()} · MODULE {module.number}</span>
            <h1>{module.title}</h1>
            <p>{module.description}</p>
            <div className="ct-academy-lesson-tags"><span>6 required lessons</span><span>{recoveredCount} lesson titles confirmed</span></div>
          </section>

          <section className="ct-academy-module-overview-card">
            <div className="ct-academy-module-overview-heading">
              <div><span className="ct-eyebrow">MODULE LEARNING SEQUENCE</span><h2>Your six lessons</h2><p>Work through the lessons in sequence. Module completion and its 25 XP reward will be connected after lesson progress and the module assessment are implemented.</p></div>
              <div className="ct-academy-module-state">{loading ? "Checking progress…" : hasLegacyCompletion ? "Historical completion found" : "Not yet completed"}</div>
            </div>
            <div className="ct-academy-lesson-list">
              {module.lessons.map((lesson) => (
                <div className={lesson.title ? "ct-academy-lesson-row" : "ct-academy-lesson-row is-pending"} key={lesson.id}>
                  <span className="ct-academy-lesson-sequence">{String(lesson.sequence).padStart(2, "0")}</span>
                  <div className="ct-academy-lesson-row-copy">
                    <strong>{lesson.title ?? "Previously agreed lesson title — recovery required"}</strong>
                    <small>{lesson.title ? `Lesson ID: ${lesson.id} · ${lesson.contentStatus.toUpperCase()}` : `Reserved lesson ID: ${lesson.id} · Original title must be recovered without substitution`}</small>
                  </div>
                  {lesson.title ? <Link href={`/pi/dashboard/academy/module/${module.slug}/lessons/${lesson.id}`} className="ct-academy-lesson-open">Open lesson <ChevronRight size={16}/></Link> : <span className="ct-academy-lesson-pending">Pending recovery</span>}
                </div>
              ))}
            </div>
          </section>
          <div className="ct-academy-module-footer-note"><BookOpen size={18}/><p>Historical module completion is retained for compatibility. It will not automatically mark newly separated modules or lessons complete, and no new XP is awarded from this overview screen.</p></div>
        </div>
      </section>
    </main>
  );
}
