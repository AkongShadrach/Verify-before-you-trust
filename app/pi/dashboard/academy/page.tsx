"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, ChevronRight, GraduationCap, Search, Sparkles } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { LEARNING_MODULES, LEARNING_PATHS } from "@/lib/learning-curriculum";

type Progress = { lessons_started: number; lessons_completed: number; total_xp: number; current_level: number };
type LessonRecord = { module_slug: string; completed_at: string | null; xp_awarded: number; last_opened_at: string };

export default function CyberTrustAcademyPage() {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [lessonRecords, setLessonRecords] = useState<LessonRecord[] | null>(null);
  const [query, setQuery] = useState("");
  const [selectedPath, setSelectedPath] = useState("all");

  useEffect(() => {
    let active = true;
    async function loadLearningData() {
      try {
        const [authResponse, lessonsResponse] = await Promise.all([
          fetch("/api/pi/auth", { method: "GET", credentials: "same-origin", cache: "no-store" }),
          fetch("/api/pi/learning/progress", { method: "GET", credentials: "same-origin", cache: "no-store" }),
        ]);
        const [authData, lessonsData] = await Promise.all([
          authResponse.json().catch(() => ({})),
          lessonsResponse.json().catch(() => ({})),
        ]);
        if (!active) return;
        if (authResponse.ok && authData.authenticated) {
          setProgress(authData.progress ?? { lessons_started: 0, lessons_completed: 0, total_xp: 0, current_level: 1 });
        }
        if (lessonsResponse.ok && Array.isArray(lessonsData.lessons)) {
          setLessonRecords(lessonsData.lessons as LessonRecord[]);
        }
      } catch {
        // Keep the learning snapshot in its loading state if the service is unavailable.
      }
    }
    void loadLearningData();
    return () => { active = false; };
  }, []);

  const completedSlugs = useMemo(
    () => new Set((lessonRecords ?? []).filter((lesson) => Boolean(lesson.completed_at)).map((lesson) => lesson.module_slug)),
    [lessonRecords],
  );
  const startedCount = lessonRecords?.length ?? 0;
  const completedCount = completedSlugs.size;
  const completion = Math.round((completedCount / Math.max(LEARNING_MODULES.length, 1)) * 100);

  const filteredModules = useMemo(() => LEARNING_MODULES.filter((module) => {
    const matchesPath = selectedPath === "all" || module.path === selectedPath;
    const search = query.trim().toLowerCase();
    const matchesQuery = !search || [module.title, module.description, module.area, module.lesson].some((value) => value.toLowerCase().includes(search));
    return matchesPath && matchesQuery;
  }), [query, selectedPath]);

  return (
    <main className="ct-dashboard-app ct-academy-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Learning Academy</strong></div>
          <div className="ct-academy-top-label"><GraduationCap size={18}/> PI LEARNING EXPERIENCE</div>
        </header>
        <div className="ct-dashboard-content ct-academy-content">
          <section className="ct-academy-hero">
            <div className="ct-academy-hero-copy">
              <span className="ct-eyebrow"><Sparkles size={14}/> CYBERTRUST LEARNING ACADEMY</span>
              <h1>Build knowledge.<br/><span>Strengthen your security.</span></h1>
              <p>Follow practical learning paths, understand real threats and build safer habits for your Pi account, digital assets and everyday online life.</p>
            </div>
            <div className="ct-academy-progress-card">
              <span>YOUR LEARNING SNAPSHOT</span>
              <div className="ct-academy-progress-number">{lessonRecords ? completedCount : "—"}<small> of {LEARNING_MODULES.length} lessons completed</small></div>
              <div className="ct-academy-progress-track"><i style={{width: completion + "%"}}/></div>
              <div className="ct-academy-progress-foot"><span>{lessonRecords ? startedCount : "—"} started</span><span>Level {progress?.current_level ?? "—"}</span></div>
              <div className="ct-academy-xp">{progress ? progress.total_xp.toLocaleString() : "—"} XP earned</div>
            </div>
          </section>

          <section className="ct-academy-section">
            <div className="ct-academy-section-heading"><div><span className="ct-eyebrow">YOUR CURRICULUM</span><h2>Choose a learning path</h2><p>Start with the foundations or focus on a specific area of security.</p></div><span className="ct-academy-count">{LEARNING_MODULES.length} MODULES</span></div>
            <div className="ct-academy-path-grid">
              <button type="button" className={selectedPath === "all" ? "ct-academy-path is-selected" : "ct-academy-path"} onClick={() => setSelectedPath("all")}>
                <span className="ct-academy-path-icon"><BookOpen size={21}/></span><strong>All learning paths</strong><small>{LEARNING_MODULES.length} modules · Full curriculum</small>
              </button>
              {LEARNING_PATHS.map((path) => {
                const count = LEARNING_MODULES.filter((module) => module.path === path.id).length;
                return <button type="button" key={path.id} className={selectedPath === path.id ? "ct-academy-path is-selected" : "ct-academy-path"} onClick={() => setSelectedPath(path.id)}>
                  <span className="ct-academy-path-icon"><GraduationCap size={21}/></span><strong>{path.title}</strong><small>{count} modules · {path.description}</small>
                </button>;
              })}
            </div>
          </section>

          <section className="ct-academy-section">
            <div className="ct-academy-section-heading"><div><span className="ct-eyebrow">GUIDED LESSONS</span><h2>{selectedPath === "all" ? "Explore the curriculum" : LEARNING_PATHS.find((path) => path.id === selectedPath)?.title}</h2><p>Each module connects a clear lesson to practical security decisions.</p></div></div>
            <label className="ct-academy-search"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search lessons, topics or security areas..." /></label>
            <div className="ct-academy-module-grid">
              {filteredModules.map((module) => {
                const isCompleted = completedSlugs.has(module.slug);
                const isStarted = (lessonRecords ?? []).some((lesson) => lesson.module_slug === module.slug);
                return <article className={"ct-academy-module-card" + (isCompleted ? " is-completed" : "")} key={module.slug}>
                  <div className="ct-academy-module-meta"><span>MODULE {module.number}</span><span>{module.area}</span></div>
                  <h3>{module.title}</h3><p>{module.description}</p>
                  <div className="ct-academy-module-outcome"><CheckCircle2 size={16}/><span>{module.outcome}</span></div>
                  <div className="ct-academy-lesson-status" aria-live="polite">
                    {isCompleted ? <><CheckCircle2 size={15}/> Completed</> : isStarted ? "In progress" : "Not started"}
                  </div>
                  <Link href={`/pi/dashboard/academy/${module.slug}`} className="ct-academy-module-link">{isCompleted ? "Review lesson" : isStarted ? "Continue lesson" : "Open lesson"} <ChevronRight size={17}/></Link>
                </article>;
              })}
              {!filteredModules.length && <div className="ct-academy-empty">No lessons match that search. Try another keyword or learning path.</div>}
            </div>
          </section>
          <p className="ct-academy-footnote">Curriculum content is shared from the established Verify Before You Trust learning library. Your CyberTrust learning experience stays within your Pi-authenticated workspace.</p>
        </div>
      </section>
    </main>
  );
}
