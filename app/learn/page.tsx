"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Hero } from "@/components/ui";
import SiteSearch from "@/components/SiteSearch";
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

  const areaCounts = useMemo(
    () =>
      MASTER_SECURITY_AREAS.reduce<Record<string, number>>((counts, area) => {
        counts[area] = LEARNING_MODULES.filter((module) => module.area === area).length;
        return counts;
      }, {}),
    [],
  );

  const visibleModules = useMemo(
    () =>
      LEARNING_MODULES.filter(
        (module) =>
          (selectedArea === "All areas" || module.area === selectedArea) &&
          (selectedPath === "all" || module.path === selectedPath),
      ),
    [selectedArea, selectedPath],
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
                onClick={() => setSelectedPath(path.id)}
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

        <div className="learn-area-filter" aria-label="Learning security area filter">
          <button
            type="button"
            className={`learn-area-card learn-area-card-all ${selectedArea === "All areas" ? "selected" : ""}`}
            onClick={() => setSelectedArea("All areas")}
          >
            <span>All areas</span>
            <span className="learn-area-count">{LEARNING_MODULES.length}</span>
          </button>

          {MASTER_SECURITY_AREAS.map((area) => (
            <button
              type="button"
              key={area}
              className={`learn-area-card ${selectedArea === area ? "selected" : ""}`}
              onClick={() => setSelectedArea(area)}
            >
              <span>{area}</span>
              <span className="learn-area-count">{areaCounts[area]}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section">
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

        <div className="learn-module-grid">
          {visibleModules.map((module) => (
            <article className="learn-module-card" key={module.slug}>
              <div className="learn-module-top">
                <span>{module.number}</span>
                <small>{module.area}</small>
              </div>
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
