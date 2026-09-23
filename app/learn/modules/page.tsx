"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SiteSearch from "@/components/SiteSearch";
import LearningCenterExplore from "@/components/LearningCenterExplore";
import { LEARNING_MODULES, LEARNING_PATHS } from "@/lib/learning-curriculum";

export default function LearningModulesPage() {
  const [openPath, setOpenPath] = useState("start-here");
  const [selectedArea, setSelectedArea] = useState("All areas");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const area = params.get("area");
    if (area) setSelectedArea(area);
  }, []);

  const visibleModules = useMemo(
    () =>
      LEARNING_MODULES.filter(
        (module) => selectedArea === "All areas" || module.area === selectedArea,
      ),
    [selectedArea],
  );

  const grouped = useMemo(
    () =>
      LEARNING_PATHS.map((path) => ({
        ...path,
        modules: visibleModules.filter((module) => module.path === path.id),
      })),
    [visibleModules],
  );

  return (
    <main className="learn-center-page">
      <section className="page-hero">
        <div className="eyebrow">ALL LESSONS</div>
        <h1>Explore the guided curriculum.</h1>
        <p>
          Browse all {LEARNING_MODULES.length} learning modules and open any
          module when you are ready to learn, practice and assess.
        </p>
      </section>

      <section className="section">
        <LearningCenterExplore />
      </section>

      <section className="section">
        <SiteSearch
          label="SEARCH ALL LESSONS"
          placeholder="Search modules, situations and practical guidance..."
        />

        <div className="section-heading">
          <small>GUIDED MODULES</small>
          <h2>{visibleModules.length} lessons</h2>
          <p>Choose a learning path, then open the module you need.</p>
          {selectedArea !== "All areas" ? (
            <button
              type="button"
              className="learn-directory-filter"
              onClick={() => setSelectedArea("All areas")}
            >
              Showing: {selectedArea} · Show all lessons
            </button>
          ) : null}
        </div>

        <div className="learn-module-directory">
          {grouped.map((path) => {
            const expanded = openPath === path.id;
            return (
              <section className={`learn-directory-path ${expanded ? "expanded" : ""}`} key={path.id}>
                <button
                  type="button"
                  className="learn-directory-path-header"
                  onClick={() => setOpenPath((current) => current === path.id ? "" : path.id)}
                  aria-expanded={expanded}
                >
                  <span>{expanded ? "▾" : "▸"}</span>
                  <strong>{path.title}</strong>
                  <small>{String(path.modules.length).padStart(2, "0")}</small>
                </button>

                {expanded ? (
                  <div className="learn-directory-module-list">
                    {path.modules.map((module) => (
                      <Link href={`/learn/${module.slug}`} key={module.slug}>
                        <span>Module {module.number}</span>
                        <strong>{module.title}</strong>
                        <small>{module.area}</small>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
