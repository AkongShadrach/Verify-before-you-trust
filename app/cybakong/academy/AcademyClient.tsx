"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, CheckCircle2, ChevronRight, GraduationCap, Search, Sparkles } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ACADEMY_MODULES, ACADEMY_PATHS, ACADEMY_CURRICULUM_SUMMARY } from "@/lib/academy";

type Progress = { lessons_started: number; lessons_completed: number; total_xp: number; current_level: number };
type ModuleProgressRecord = { module_slug: string; completed_at: string | null; last_opened_at?: string };
type IndividualLessonRecord = { lesson_id: string; module_slug: string; status: "in_progress" | "started" | "completed" };

export default function CyberTrustAcademyPage({ initialProgress }: { initialProgress: Progress }) {
  const [progress, setProgress] = useState<Progress | null>(initialProgress);
  const [moduleRecords, setModuleRecords] = useState<ModuleProgressRecord[] | null>(null);
  const [individualLessons, setIndividualLessons] = useState<IndividualLessonRecord[] | null>(null);
  const [query, setQuery] = useState("");
  const [selectedPath, setSelectedPath] = useState("all");
  const previousSelectedPath = useRef("all");

  useEffect(() => {
    let active = true;
    async function loadLearningData() {
      try {
        const lessonResponse = await fetch("/api/cybakong/academy/lesson-progress", {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
        });
        const lessonData = await lessonResponse.json().catch(() => ({}));
        if (!active) return;
        if (lessonResponse.ok && Array.isArray(lessonData.lessons)) {
          const rows = lessonData.lessons as IndividualLessonRecord[];
          setIndividualLessons(rows);
          setModuleRecords(Array.isArray(lessonData.moduleProgress) ? lessonData.moduleProgress as ModuleProgressRecord[] : []);
        }
      } catch {
        // Keep the learning snapshot in its loading state if the service is unavailable.
      }
    }
    void loadLearningData();
    return () => { active = false; };
  }, []);

  const completedModules = useMemo(() => {
    const completedSlugs = new Set((moduleRecords ?? [])
      .filter((record) => Boolean(record.completed_at))
      .map((record) => record.module_slug));
    const completedIds = new Set<string>();
    for (const module of ACADEMY_MODULES) {
      const aliases = [module.slug, ...module.legacySlugs];
      const moduleRewardRecorded = aliases.some((slug) => completedSlugs.has(slug));
      const lessonRows = (individualLessons ?? []).filter((lesson) => aliases.includes(lesson.module_slug));
      const everyLessonCompleted = module.lessons.length === 6 &&
        module.lessons.every((lesson) => lessonRows.some((row) => row.lesson_id === lesson.id && row.status === "completed"));
      if (moduleRewardRecorded || everyLessonCompleted) completedIds.add(module.id);
    }
    return completedIds;
  }, [moduleRecords, individualLessons]);

  const nextLearning = useMemo(() => {
    const module = ACADEMY_MODULES.find((item) => !completedModules.has(item.id));
    if (!module) return null;
    const aliases = [module.slug, ...module.legacySlugs];
    const moduleLessons = (individualLessons ?? []).filter((lesson) => aliases.includes(lesson.module_slug));
    const nextLesson = module.lessons.find((lesson) =>
      Boolean(lesson.title) && !moduleLessons.some((record) => record.lesson_id === lesson.id && record.status === "completed")
    );
    const completedLessons = module.lessons.filter((lesson) =>
      moduleLessons.some((record) => record.lesson_id === lesson.id && record.status === "completed")
    ).length;
    return {
      module,
      lesson: nextLesson,
      completedLessons,
      completionPercent: Math.round((completedLessons / Math.max(module.lessons.length, 1)) * 100),
      href: nextLesson
        ? `/cybakong/academy/${module.slug}/lessons/${nextLesson.id}`
        : `/cybakong/academy/${module.slug}`,
    };
  }, [completedModules, individualLessons]);

  const startedModules = useMemo(() => {
    const startedSlugs = new Set([
      ...(moduleRecords ?? []).map((record) => record.module_slug),
      ...(individualLessons ?? []).map((lesson) => lesson.module_slug),
    ]);
    return new Set(ACADEMY_MODULES
      .filter((module) => [module.slug, ...module.legacySlugs].some((slug) => startedSlugs.has(slug)))
      .map((module) => module.id));
  }, [moduleRecords, individualLessons]);

  useEffect(() => {
    if (previousSelectedPath.current === selectedPath) return;
    previousSelectedPath.current = selectedPath;
    document.getElementById("ct-academy-modules")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedPath]);

  const completedLessonCount = individualLessons?.filter((lesson) => lesson.status === "completed").length ?? 0;
  const startedLessonCount = individualLessons?.length ?? 0;
  const completion = Math.round((completedLessonCount / Math.max(ACADEMY_CURRICULUM_SUMMARY.lessons, 1)) * 100);

  const filteredModules = useMemo(() => ACADEMY_MODULES.filter((module) => {
    const matchesPath = selectedPath === "all" || module.pathId === selectedPath;
    const search = query.trim().toLowerCase();
    const path = ACADEMY_PATHS.find((item) => item.id === module.pathId);
    const matchesQuery = !search || [module.title, module.description, path?.title ?? ""]
      .some((value) => value.toLowerCase().includes(search));
    return matchesPath && matchesQuery;
  }), [query, selectedPath]);

  return (
    <main className="ct-dashboard-app ct-academy-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Learning Academy</strong></div>
          <div className="ct-academy-top-label"><GraduationCap size={18}/> CYBAKONG LEARNING EXPERIENCE</div>
        </header>
        <div className="ct-dashboard-content ct-academy-content">
          <section className="ct-academy-hero">
            <div className="ct-academy-hero-copy">
              <span className="ct-eyebrow"><Sparkles size={14}/> CYBAKONG LEARNING ACADEMY</span>
              <h1>Build knowledge.<br/><span>Strengthen your security.</span></h1>
              <p>Follow structured learning paths, understand real threats and build safer habits for your accounts, digital assets and everyday online life.</p>
            </div>
            <div className="ct-academy-progress-card">
              <span>YOUR LEARNING SNAPSHOT</span>
              <div className="ct-academy-progress-number">{individualLessons ? completedLessonCount : "—"}<small> of {ACADEMY_CURRICULUM_SUMMARY.lessons} lessons completed</small></div>
              <div className="ct-academy-progress-track"><i style={{ width: completion + "%" }}/></div>
              <div className="ct-academy-progress-foot"><span>{individualLessons ? startedLessonCount : "—"} lessons started</span><span>{moduleRecords ? completedModules.size : "—"} modules completed</span></div>
              <div className="ct-academy-progress-foot"><span>Level {progress?.current_level ?? "—"}</span><span>{progress ? progress.total_xp.toLocaleString() : "—"} XP</span></div>
              <div className="ct-academy-continue-card">
                <span className="ct-academy-continue-kicker">YOUR NEXT STEP</span>
                {individualLessons && moduleRecords ? nextLearning ? <>
                  <strong>Module {nextLearning.module.number}: {nextLearning.module.title}</strong>
                  <span className="ct-academy-continue-lesson">{nextLearning.completedLessons} of 6 lessons completed in this module</span>
                  <div className="ct-academy-continue-track" role="progressbar" aria-label="Current module lesson progress" aria-valuemin={0} aria-valuemax={6} aria-valuenow={nextLearning.completedLessons}><i style={{ width: nextLearning.completionPercent + "%" }} /></div>
                  <span className="ct-academy-continue-lesson">{nextLearning.lesson ? `Next lesson: ${nextLearning.lesson.title}` : "Your module progress is ready to review."}</span>
                  <Link href={nextLearning.href}>Continue Module {nextLearning.module.number} <ChevronRight size={17}/></Link>
                </> : <>
                  <strong>You've completed the available curriculum.</strong>
                  <span className="ct-academy-continue-lesson">Your learning journey is up to date.</span>
                  <Link href="#ct-academy-modules">Review your learning paths <ChevronRight size={17}/></Link>
                </> : <span className="ct-academy-continue-lesson">Checking your saved lesson progress…</span>}
              </div>
            </div>
          </section>

          <section className="ct-academy-section">
            <div className="ct-academy-section-heading">
              <div><span className="ct-eyebrow">YOUR CURRICULUM</span><h2>Choose a learning path</h2><p>Nine structured paths, forty modules and six lessons in every module.</p></div>
              <span className="ct-academy-count">{ACADEMY_CURRICULUM_SUMMARY.modules} MODULES · {ACADEMY_CURRICULUM_SUMMARY.lessons} LESSONS</span>
            </div>
            <div className="ct-academy-path-grid">
              <button type="button" className={selectedPath === "all" ? "ct-academy-path is-selected" : "ct-academy-path"} onClick={() => setSelectedPath("all")}>
                <span className="ct-academy-path-icon"><BookOpen size={21}/></span><strong>All learning paths</strong><small>{ACADEMY_CURRICULUM_SUMMARY.modules} modules · Full curriculum</small>
              </button>
              {ACADEMY_PATHS.map((path) => {
                const count = ACADEMY_MODULES.filter((module) => module.pathId === path.id).length;
                return <button type="button" key={path.id} className={selectedPath === path.id ? "ct-academy-path is-selected" : "ct-academy-path"} onClick={() => setSelectedPath(path.id)}>
                  <span className="ct-academy-path-icon"><GraduationCap size={21}/></span><strong>{path.title}</strong><small>{count} modules · {path.description}</small>
                </button>;
              })}
            </div>
          </section>

          <section id="ct-academy-modules" className="ct-academy-section" style={{ scrollMarginTop: "24px" }}>
            <div className="ct-academy-section-heading"><div><span className="ct-eyebrow">GUIDED CURRICULUM</span><h2>{selectedPath === "all" ? "Explore all modules" : ACADEMY_PATHS.find((path) => path.id === selectedPath)?.title}</h2><p>Open a module to explore its six required lesson slots and learning sequence.</p></div></div>
            <label className="ct-academy-search"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search modules or security topics..." /></label>
            <div className="ct-academy-module-grid">
              {filteredModules.map((module) => {
                const pathSlugs = [module.slug, ...module.legacySlugs];
                const completedIndividualLessons = (individualLessons ?? []).filter((lesson) =>
                  pathSlugs.includes(lesson.module_slug) && lesson.status === "completed"
                ).length;
                const startedIndividualLessons = (individualLessons ?? []).some((lesson) =>
                  pathSlugs.includes(lesson.module_slug)
                );
                const path = ACADEMY_PATHS.find((item) => item.id === module.pathId);
                const titledLessons = module.lessons.filter((lesson) => Boolean(lesson.title)).length;
                const isCompleted = completedModules.has(module.id) ||
                  (titledLessons > 0 && completedIndividualLessons >= titledLessons);
                const isStarted = !isCompleted && (startedModules.has(module.id) || startedIndividualLessons);
                return <article className={"ct-academy-module-card" + (isCompleted ? " is-completed" : "")} key={module.id}>
                  <div className="ct-academy-module-meta"><span>MODULE {module.number}</span><span>{path?.title ?? "Cybersecurity"}</span></div>
                  <h3>{module.title}</h3><p>{module.description}</p>
                  <div className="ct-academy-module-outcome"><CheckCircle2 size={16}/><span>{titledLessons} of 6 lesson titles available</span></div>
                  <div className="ct-academy-lesson-status" aria-live="polite">
                    {isCompleted ? <><CheckCircle2 size={15}/> Completed</> : isStarted ? "In progress" : "Not started"}
                  </div>
                  <Link href={`/cybakong/academy/${module.slug}`} className="ct-academy-module-link">Explore module <ChevronRight size={17}/></Link>
                </article>;
              })}
              {!filteredModules.length && <div className="ct-academy-empty">No modules match that search. Try another keyword or learning path.</div>}
            </div>
          </section>
        </div>
      </section>
      <style jsx global>{`
        @media (max-width: 900px) {
          .ct-dashboard-app.ct-academy-app { display:block!important; width:100%; min-width:0; overflow-x:clip; }
          .ct-academy-app .ct-sidebar.ct-shared-sidebar {
            position:fixed!important; inset:0 auto 0 0!important; z-index:220!important;
            display:flex!important; flex-direction:column!important; width:min(86vw,320px)!important;
            max-width:320px!important; height:100dvh!important; max-height:100dvh!important;
            overflow-x:hidden!important; overflow-y:auto!important; overscroll-behavior:contain;
            transform:translateX(-105%)!important; transition:transform .24s ease!important;
            visibility:hidden; box-shadow:0 18px 55px rgba(0,0,0,.35);
          }
          .ct-academy-app .ct-sidebar.ct-shared-sidebar.is-mobile-open {
            transform:translateX(0)!important; visibility:visible!important;
          }
          .ct-academy-app .ct-sidebar-heading { display:flex!important; align-items:center!important; justify-content:space-between!important; gap:10px!important; min-height:64px; padding:14px 16px!important; }
          .ct-academy-app .ct-logo { display:flex!important; align-items:center!important; gap:10px!important; min-width:0; }
          .ct-academy-app .ct-logo-word { white-space:nowrap; }
          .ct-academy-app .ct-sidebar-collapse { display:none!important; }
          .ct-academy-app .ct-mobile-nav-close { display:inline-flex!important; align-items:center; justify-content:center; flex:0 0 40px; width:40px; height:40px; }
          .ct-academy-app .ct-mobile-menu-trigger {
            position:fixed!important; top:12px!important; left:12px!important; z-index:230!important;
            display:flex!important; align-items:center!important; justify-content:center!important;
            width:42px!important; height:42px!important; border-radius:10px!important;
          }
          .ct-academy-app .ct-mobile-nav-backdrop { position:fixed!important; inset:0!important; z-index:210!important; display:block!important; background:rgba(3,12,20,.58)!important; }
          .ct-academy-app .ct-main-area { width:100%!important; min-width:0!important; margin:0!important; }
          .ct-academy-app .ct-dashboard-topbar { min-height:62px; padding:12px 16px 12px 66px!important; gap:10px; flex-wrap:wrap; }
          .ct-academy-app .ct-academy-top-label { display:none!important; }
          .ct-academy-app .ct-dashboard-content.ct-academy-content { width:100%!important; max-width:100%!important; min-width:0!important; padding:20px 16px 48px!important; box-sizing:border-box; }
          .ct-academy-app .ct-academy-hero { display:grid!important; grid-template-columns:minmax(0,1fr)!important; gap:20px!important; }
          .ct-academy-app .ct-academy-hero-copy, .ct-academy-app .ct-academy-progress-card { min-width:0!important; width:100%!important; }
          .ct-academy-app .ct-academy-hero-copy h1 { font-size:clamp(2rem,8vw,2.8rem)!important; line-height:1.12!important; overflow-wrap:anywhere; }
          .ct-academy-app .ct-academy-hero-copy p { font-size:1rem!important; line-height:1.7!important; }
          .ct-academy-app .ct-academy-progress-card { display:grid!important; gap:12px!important; padding:18px!important; box-sizing:border-box; }
          .ct-academy-app .ct-academy-progress-number { display:block!important; line-height:1.35!important; }
          .ct-academy-app .ct-academy-progress-number small { display:block!important; margin-top:4px!important; font-size:.82rem!important; }
          .ct-academy-app .ct-academy-progress-foot { display:grid!important; grid-template-columns:repeat(2,minmax(0,1fr))!important; gap:8px 12px!important; line-height:1.5!important; }
          .ct-academy-app .ct-academy-progress-foot > * { min-width:0; overflow-wrap:anywhere; }
          .ct-academy-app .ct-academy-continue-card { display:grid!important; gap:10px!important; min-width:0; padding:15px!important; }
          .ct-academy-app .ct-academy-continue-card strong,
          .ct-academy-app .ct-academy-continue-lesson { display:block!important; min-width:0; line-height:1.6!important; overflow-wrap:anywhere; }
          .ct-academy-app .ct-academy-continue-card a { display:inline-flex!important; align-items:center; justify-content:center; gap:7px; width:100%; min-height:44px; box-sizing:border-box; }
          .ct-academy-app .ct-academy-section { min-width:0; margin-top:28px!important; }
          .ct-academy-app .ct-academy-section-heading { display:grid!important; gap:12px!important; min-width:0; }
          .ct-academy-app .ct-academy-section-heading h2 { font-size:clamp(1.5rem,6vw,2rem)!important; line-height:1.2!important; }
          .ct-academy-app .ct-academy-section-heading p { line-height:1.65!important; }
          .ct-academy-app .ct-academy-count { font-size:.72rem!important; line-height:1.5!important; }
          .ct-academy-app .ct-academy-path-grid,
          .ct-academy-app .ct-academy-module-grid { display:grid!important; grid-template-columns:minmax(0,1fr)!important; gap:12px!important; width:100%!important; }
          .ct-academy-app .ct-academy-path { display:grid!important; grid-template-columns:28px minmax(0,1fr)!important; align-items:start!important; gap:8px 11px!important; width:100%!important; min-width:0!important; padding:16px!important; text-align:left!important; box-sizing:border-box; }
          .ct-academy-app .ct-academy-path-icon { grid-row:span 2; }
          .ct-academy-app .ct-academy-path strong,
          .ct-academy-app .ct-academy-path small { min-width:0; overflow-wrap:anywhere; line-height:1.55!important; }
          .ct-academy-app .ct-academy-module-card { min-width:0!important; padding:17px!important; }
          .ct-academy-app .ct-academy-module-card h3,
          .ct-academy-app .ct-academy-module-card p { overflow-wrap:anywhere; }
          .ct-academy-app .ct-academy-module-meta { display:flex; flex-wrap:wrap; gap:7px 12px!important; }
          .ct-academy-app .ct-academy-search { width:100%!important; box-sizing:border-box; }
          .ct-academy-app .ct-academy-search input { min-width:0!important; width:100%!important; }
        }
        @media (max-width: 380px) {
          .ct-academy-app .ct-dashboard-content.ct-academy-content { padding-inline:12px!important; }
          .ct-academy-app .ct-academy-progress-foot { grid-template-columns:minmax(0,1fr)!important; }
        }
      `}</style>
    </main>
  );
}
