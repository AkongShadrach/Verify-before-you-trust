"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Hero } from "@/components/ui";
import SiteSearch from "@/components/SiteSearch";
import SecurityAreaCards from "@/components/SecurityAreaCards";
import { LEARNING_MODULES, LEARNING_PATHS } from "@/lib/learning-curriculum";

const MASTER_SECURITY_AREAS = [
  "Account Security",
  "Device & Mobile Security",
  "Scam, Phishing & Social Engineering",
  "Financial & Payment Security",
  "Privacy & Personal Data",
  "Network & Internet Security",
  "Crypto & Digital Asset Security",
  "Identity Protection",
  "Incident Response & Recovery",
  "Business & Organization Security",
] as const;

export default function Learn() {
  const [selectedArea, setSelectedArea] = useState("All areas");
  const [selectedPath, setSelectedPath] = useState("all");
  const [lastOpenedSlug, setLastOpenedSlug] = useState<string | null>(null);
  const [showAllModules, setShowAllModules] = useState(false);
  const [expandedMobilePath, setExpandedMobilePath] = useState("start-here");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("vbyt-learning-last-opened");
      if (saved && LEARNING_MODULES.some((module) => module.slug === saved)) {
        setLastOpenedSlug(saved);
      }
    } catch {
      // Learning navigation should remain usable if storage is unavailable.
    }
  }, []);

  const areaCounts = useMemo(
    () =>
      MASTER_SECURITY_AREAS.reduce<Record<string, number>>((counts, area) => {
        counts[area] = LEARNING_MODULES.filter((module) => module.area === area).length;
        return counts;
      }, {}),
    [],
  );

  const currentModule = useMemo(() => LEARNING_MODULES.find((module) => module.slug === lastOpenedSlug), [lastOpenedSlug]);
  const currentIndex = currentModule ? LEARNING_MODULES.findIndex((module) => module.slug === currentModule.slug) : -1;
  const nextModule = currentIndex >= 0 ? LEARNING_MODULES[currentIndex + 1] : LEARNING_MODULES[0];

  const visibleModules = useMemo(
    () =>
      LEARNING_MODULES.filter(
        (module) =>
          (selectedArea === "All areas" || module.area === selectedArea) &&
          (selectedPath === "all" || module.path === selectedPath),
      ),
    [selectedArea, selectedPath],
  );

  const mobilePathGroups = useMemo(
    () =>
      LEARNING_PATHS.map((path) => ({
        ...path,
        modules: visibleModules.filter((module) => module.path === path.id),
      })).filter((path) => path.modules.length > 0),
    [visibleModules],
  );

  return (
    <main className="learn-center-page">
      <Hero
        eyebrow="LEARNING CENTER"
        title="Build safer digital habits."
      >
        Learn the principle. Practice the decision. Verify what matters. Assess
        your habits. Improve weak areas. Then come back and reassess.
      </Hero>

      <section className="section narrow">
        <div className="learn-center-intro">
          <small className="gold-label">WHY LEARNING IS DIFFERENT</small>
          <h2>Knowledge explains. Learning changes what you do.</h2>
          <p>
            The Knowledge Center is your reference library. The Learning Center
            is your guided practice system: it connects a practical lesson to
            a scenario, a verification action, an assessment and an improvement
            step.
          </p>
          <strong>LEARN → PRACTICE → VERIFY → ASSESS → IMPROVE → REASSESS</strong>
        </div>
      </section>

      {currentModule ? (
        <section className="section narrow">
          <div className="learn-continue-card">
            <div>
              <small className="gold-label">YOUR CURRENT PLACE</small>
              <h2>Continue with Module {currentModule.number}: {currentModule.title}</h2>
              <p>
                This is based on the last learning module you opened on this device. It is a navigation aid, not a completion score.
              </p>
            </div>
            <div className="learn-continue-actions">
              <Link className="button primary" href={`/learn/${currentModule.slug}`}>Continue learning →</Link>
              {nextModule && nextModule.slug !== currentModule.slug ? (
                <Link className="button secondary" href={`/learn/${nextModule.slug}`}>Next module →</Link>
              ) : null}
            </div>
          </div>
        </section>
      ) : (
        <section className="section narrow">
          <div className="learn-continue-card learn-continue-card-start">
            <div>
              <small className="gold-label">BEGIN HERE</small>
              <h2>Start with Module 01</h2>
              <p>Follow the curriculum in order, or choose the path that matches the capability you want to build.</p>
            </div>
            <Link className="button primary" href="/learn/verify-before-you-trust">Start learning →</Link>
          </div>
        </section>
      )}

      <section className="section narrow learn-mobile-module-toggle">
        <button
          type="button"
          className="button secondary"
          onClick={() => setShowAllModules((current) => !current)}
          aria-expanded={showAllModules}
          aria-controls="guided-learning-modules"
        >
          {showAllModules ? "Hide all modules ↑" : "Show all modules ↓"}
        </button>
      </section>

      <SiteSearch
        label="SEARCH THE LEARNING CENTER"
        placeholder="Search modules, situations and practical guidance..."
      />

      <section className="section">
        <div className="section-heading">
          <small>START YOUR LEARNING PATH</small>
          <h2>Where do you want to start?</h2>
          <p>
            Choose a real-life capability, then work through the modules instead
            of collecting disconnected definitions.
          </p>
        </div>

        <div className="learn-path-grid">
          {LEARNING_PATHS.map((path) => {
            const count = LEARNING_MODULES.filter((module) => module.path === path.id).length;
            return (
              <button
                type="button"
                key={path.id}
                className={`learn-path-card ${selectedPath === path.id ? "selected" : ""}`}
                onClick={() => {
                  setSelectedPath(path.id);
                  setExpandedMobilePath(path.id);
                  setShowAllModules(true);
                }}
              >
                <span className="learn-path-number">{String(count).padStart(2, "0")}</span>
                <span className="learn-path-content">
                  <strong>{path.title}</strong>
                  <span>{path.description}</span>
                </span>
                <span className="learn-path-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="learn-curriculum-note">
          <strong>24 guided modules</strong>
          <span>Each module connects learning to practice, verification and assessment.</span>
          {selectedPath !== "all" && (
            <button type="button" onClick={() => setSelectedPath("all")}>
              Show all modules
            </button>
          )}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>SECURITY AREAS</small>
          <h2>Choose a security area</h2>
          <p>
            These counts are generated from the actual Learning Center
            curriculum, so they stay accurate as modules are added or removed.
          </p>
        </div>

        <SecurityAreaCards
          items={MASTER_SECURITY_AREAS.map((area) => ({
            name: area,
            count: areaCounts[area],
          }))}
          allCount={LEARNING_MODULES.length}
          selected={selectedArea}
          onSelect={(area) => {
            setSelectedArea(area);
            const firstMatchingPath = LEARNING_PATHS.find((path) =>
              LEARNING_MODULES.some(
                (module) =>
                  module.path === path.id &&
                  (area === "All areas" || module.area === area),
              ),
            );
            if (firstMatchingPath) setExpandedMobilePath(firstMatchingPath.id);
            setShowAllModules(true);
          }}
          className="learn-security-area-cards"
        />
      </section>

      <section
        id="guided-learning-modules"
        className={`section learn-guided-modules ${showAllModules ? "is-expanded" : "is-collapsed"}`}
      >
        <div className="section-heading">
          <small>GUIDED MODULES</small>
          <h2>
            {selectedPath === "all"
              ? selectedArea === "All areas"
                ? "Your learning modules"
                : selectedArea
              : LEARNING_PATHS.find((path) => path.id === selectedPath)?.title}
          </h2>
          <p>
            {visibleModules.length} module{visibleModules.length === 1 ? "" : "s"} in this view.
          </p>
        </div>

        <div className="learn-mobile-path-groups">
          {mobilePathGroups.map((path) => {
            const expanded = expandedMobilePath === path.id;
            return (
              <div className={`learn-mobile-path-group ${expanded ? "expanded" : ""}`} key={path.id}>
                <button
                  type="button"
                  className="learn-mobile-path-header"
                  onClick={() =>
                    setExpandedMobilePath((current) => (current === path.id ? "" : path.id))
                  }
                  aria-expanded={expanded}
                >
                  <span className="learn-mobile-path-chevron" aria-hidden="true">
                    {expanded ? "▾" : "▸"}
                  </span>
                  <strong>{path.title}</strong>
                  <span className="learn-mobile-path-count">
                    {String(path.modules.length).padStart(2, "0")}
                  </span>
                </button>

                {expanded ? (
                  <div className="learn-mobile-path-modules">
                    {path.modules.map((module) => (
                      <Link
                        className={`learn-mobile-module-link ${lastOpenedSlug === module.slug ? "current" : ""}`}
                        href={`/learn/${module.slug}`}
                        key={module.slug}
                      >
                        <span>Module {module.number}</span>
                        <strong>{module.title}</strong>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="learn-module-grid learn-desktop-module-grid">
          {visibleModules.map((module) => (
            <article className="learn-module-card" key={module.slug}>
              <div className="learn-module-top">
                <span>{module.number}</span>
                <small>{module.area}</small>
              </div>
              {lastOpenedSlug === module.slug ? <div className="learn-module-status current">Current module</div> : null}
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <div className="learn-module-outcome">
                <strong>By the end</strong>
                <span>{module.outcome}</span>
              </div>
              <Link className="learn-module-action" href={`/learn/${module.slug}`}>
                Open module →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout learn-center-closing">
          <strong>Don't stop at recognition.</strong>
          <p>
            A safer habit is built when understanding becomes a decision you can
            practice and repeat. Use the Knowledge Center for deeper reference,
            then return here to practice, verify, assess and improve.
          </p>
          <p><strong>VERIFY BEFORE YOU TRUST.</strong></p>
        </div>
      </section>
    </main>
  );
}
