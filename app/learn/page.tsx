"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Hero } from "@/components/ui";
import LearningCenterExplore from "@/components/LearningCenterExplore";
import { LEARNING_MODULES } from "@/lib/learning-curriculum";

export default function Learn() {
  const [lastOpenedSlug, setLastOpenedSlug] = useState<string | null>(null);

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

  const currentModule = LEARNING_MODULES.find((module) => module.slug === lastOpenedSlug);
  const currentIndex = currentModule
    ? LEARNING_MODULES.findIndex((module) => module.slug === currentModule.slug)
    : -1;
  const nextModule = currentIndex >= 0 ? LEARNING_MODULES[currentIndex + 1] : LEARNING_MODULES[0];

  return (
    <main className="learn-center-page" data-learning-center="hub">
      <Hero
        eyebrow="LEARNING CENTER"
        title="Build safer digital habits."
      >
        Learn the principle. Practice the decision. Verify what matters. Assess
        your habits. Improve weak areas. Then come back and reassess.
      </Hero>

      {currentModule ? (
        <section className="section narrow">
          <div className="learn-continue-card">
            <div>
              <small className="gold-label">YOUR CURRENT PLACE</small>
              <h2>Continue with Module {currentModule.number}: {currentModule.title}</h2>
              <p>
                This is based on the last learning module you opened on this device.
                It is a navigation aid, not a completion score.
              </p>
            </div>
            <div className="learn-continue-actions">
              <Link className="button primary" href={`/learn/${currentModule.slug}`}>
                Continue learning →
              </Link>
              {nextModule && nextModule.slug !== currentModule.slug ? (
                <Link className="button secondary" href={`/learn/${nextModule.slug}`}>
                  Next module →
                </Link>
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
              <p>
                Start with the verification mindset, then build from there.
              </p>
            </div>
            <Link className="button primary" href="/learn/verify-before-you-trust">
              Start learning →
            </Link>
          </div>
        </section>
      )}

      <section className="section narrow">
        <div className="learn-center-intro">
          <small className="gold-label">WHY LEARNING IS DIFFERENT</small>
          <h2>Knowledge explains. Learning changes what you do.</h2>
          <p>
            The Knowledge Center is your reference library. The Learning Center
            is your guided practice system: it connects a practical lesson to
            practice, verification, assessment and improvement.
          </p>
          <strong>LEARN → PRACTICE → VERIFY → ASSESS → IMPROVE → REASSESS</strong>
        </div>
      </section>

      <section className="section narrow">
        <LearningCenterExplore />
      </section>

      <section className="section narrow">
        <div className="callout learn-center-closing">
          <strong>Don't stop at recognition.</strong>
          <p>
            Use the Knowledge Center for deeper reference, then return here to
            practice, verify, assess and improve.
          </p>
          <p><strong>VERIFY BEFORE YOU TRUST.</strong></p>
        </div>
      </section>
    </main>
  );
}
