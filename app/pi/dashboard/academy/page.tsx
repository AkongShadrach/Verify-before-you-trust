"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, CheckCircle2, ChevronRight, GraduationCap, Search, Sparkles } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ACADEMY_MODULES, ACADEMY_PATHS, ACADEMY_CURRICULUM_SUMMARY } from "@/lib/academy";

type Progress = { lessons_started: number; lessons_completed: number; total_xp: number; current_level: number };
type ModuleProgressRecord = { module_slug: string; completed_at: string | null; last_opened_at?: string };
type IndividualLessonRecord = { lesson_id: string; module_slug: string; status: "started" | "in_progress" | "completed" };

export default function CyberTrustAcademyPage() {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [moduleRecords, setModuleRecords] = useState<ModuleProgressRecord[] | null>(null);
  const [individualLessons, setIndividualLessons] = useState<IndividualLessonRecord[] | null>(null);
  const [query, setQuery] = useState("");
  const [selectedPath, setSelectedPath] = useState("all");
  const previousSelectedPath = useRef("all");
  const learningRequestId = useRef(0);

  const refreshLearningData = useCallback(async () => {
    const requestId = ++learningRequestId.current;
    try {
      // Public CybaKong accounts use the Supabase-authenticated public
      // learner ledger. Pi-hosted accounts use the legacy Pi-UID ledger.
      // Select the matching source so the Academy and Command Centre agree.
      const hostname = window.location.hostname.toLowerCase();
      const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
      const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
      const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
        hostname === "verify-before-you-trust-pi.vercel.app" ||
        Boolean(configuredPiHost && hostname === configuredPiHost);
      const isPublicHost = !isPiHost && (
        hostname.endsWith(".vercel.app") ||
        Boolean(configuredPublicHost && hostname === configuredPublicHost)
      );
      const endpoint = isPublicHost
        ? "/api/cybakong/academy/lesson-progress"
        : "/api/pi/learning/lesson-progress";
      const response = await fetch(endpoint, {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      const data = await response.json().catch(() => ({}));
      if (requestId !== learningRequestId.current || !response.ok) return;
      if (Array.isArray(data.lessons)) {
        setIndividualLessons(data.lessons as IndividualLessonRecord[]);
      }
      if (Array.isArray(data.moduleProgress)) {
        setModuleRecords(data.moduleProgress as ModuleProgressRecord[]);
      }
      if (data.progress && typeof data.progress === "object") {
        setProgress(data.progress as Progress);
      }
    } catch {
      // Keep the last successfully loaded snapshot if the service is temporarily unavailable.
    }
  }, []);

  useEffect(() => {
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refreshLearningData();
    };
    void refreshLearningData();
    window.addEventListener("focus", refreshWhenVisible);
    window.addEventListener("pageshow", refreshWhenVisible);
    window.addEventListener("popstate", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      window.removeEventListener("focus", refreshWhenVisible);
      window.removeEventListener("pageshow", refreshWhenVisible);
      window.removeEventListener("popstate", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [refreshLearningData]);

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
        ? `/pi/dashboard/academy/module/${module.slug}/lessons/${nextLesson.id}`
        : `/pi/dashboard/academy/module/${module.slug}`,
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
          <div className="ct-academy-top-label"><GraduationCap size={18}/> PI LEARNING EXPERIENCE</div>
        </header>
        <div className="ct-dashboard-content ct-academy-content">
          <section className="ct-academy-hero">
            <div className="ct-academy-hero-copy">
              <span className="ct-eyebrow"><Sparkles size={14}/> CYBAKONG LEARNING ACADEMY</span>
              <h1>Build knowledge.<br/><span>Strengthen your security.</span></h1>
              <p>Follow structured learning paths, understand real threats and build safer habits for your Pi account, digital assets and everyday online life.</p>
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
                  <Link href={`/pi/dashboard/academy/module/${module.slug}`} className="ct-academy-module-link">Explore module <ChevronRight size={17}/></Link>
                </article>;
              })}
              {!filteredModules.length && <div className="ct-academy-empty">No modules match that search. Try another keyword or learning path.</div>}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
