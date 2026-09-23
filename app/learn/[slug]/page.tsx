"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Hero } from "@/components/ui";
import { getLearningModule, LEARNING_MODULES } from "@/lib/learning-curriculum";

export default function LearningModulePage() {
  const params = useParams<{ slug: string }>();
  const module = getLearningModule(params.slug);

  useEffect(() => {
    if (!module) return;
    try {
      window.localStorage.setItem("vbyt-learning-last-opened", module.slug);
    } catch {
      // The module remains fully usable if browser storage is unavailable.
    }
  }, [module?.slug]);

  if (!module) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <small>LEARNING CENTER</small>
            <h1>Module not found</h1>
            <p>The learning module you requested is not available.</p>
            <Link className="button primary" href="/learn">Back to Learning Center</Link>
          </div>
        </section>
      </main>
    );
  }

  const index = LEARNING_MODULES.findIndex((item) => item.slug === module.slug);
  const next = LEARNING_MODULES[index + 1];
  const practiceHref = module.scenarioSlugs?.length
    ? `/simulations?scenarios=${encodeURIComponent(module.scenarioSlugs.join(","))}&returnTo=${encodeURIComponent(`/learn/${module.slug}`)}`
    : module.practiceHref;
  const assessHref = module.assessmentArea
    ? `/assessment?area=${encodeURIComponent(module.assessmentArea)}&returnTo=${encodeURIComponent(`/learn/${module.slug}`)}`
    : module.assessHref;

  return (
    <main className="learn-module-page">
      <Hero eyebrow={`MODULE ${module.number} · ${module.area.toUpperCase()}`} title={module.title}>
        {module.description}
      </Hero>

      <section className="section narrow">
        <div className="learn-module-journey">
          <div className="learn-journey-step active">
            <span>01</span><strong>Learn</strong><small>Understand the principle</small>
          </div>
          <div className="learn-journey-step">
            <span>02</span><strong>Practice</strong><small>Try the decision</small>
          </div>
          <div className="learn-journey-step">
            <span>03</span><strong>Verify</strong><small>Check what matters</small>
          </div>
          <div className="learn-journey-step">
            <span>04</span><strong>Assess</strong><small>Check your habit</small>
          </div>
          <div className="learn-journey-step">
            <span>05</span><strong>Improve</strong><small>Fix weak areas</small>
          </div>
          <div className="learn-journey-step">
            <span>06</span><strong>Reassess</strong><small>Measure progress</small>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="learn-module-detail-grid">
          <article className="learn-module-detail-card learn-module-learn">
            <small>01 · LEARN</small>
            <h2>Understand the principle</h2>
            <p>{module.description}</p>
            <div className="learn-module-outcome">
              <strong>Learning outcome</strong>
              <span>{module.outcome}</span>
            </div>
            {module.knowledgeSlug ? (
              <Link className="button secondary" href={`/knowledge/${module.knowledgeSlug}`}>
                Read the deeper Knowledge Center lesson →
              </Link>
            ) : (
              <Link className="button secondary" href="/knowledge">
                Explore the Knowledge Center →
              </Link>
            )}
          </article>

          <article className="learn-module-detail-card">
            <small>02 · PRACTICE</small>
            <h2>Put the decision into practice</h2>
            <p>{module.practiceFocus || "Move from explanation to a realistic situation and test how you respond when the decision matters."}</p>
            {module.scenarioSlugs?.length ? (
              <Link className="button primary" href={practiceHref}>
                Practice the mapped scenario{module.scenarioSlugs.length === 1 ? "" : "s"} →
              </Link>
            ) : (
              <div className="learn-module-self-practice">
                <strong>Self-practice module</strong>
                <p>
                  This module does not currently have a dedicated simulation.
                  Use the practice prompt above, then continue to verification
                  and assessment.
                </p>
              </div>
            )}
          </article>

          <article className="learn-module-detail-card">
            <small>03 · VERIFY</small>
            <h2>Verify what matters</h2>
            <p>{module.verifyFocus || "Apply the VERIFY BEFORE YOU TRUST principle independently before taking a consequential action."}</p>
            {module.verifyMethods?.length ? (
              <div className="learn-module-verification-methods">
                <strong>Use an independent method</strong>
                <ul>
                  {module.verifyMethods.map((method) => <li key={method}>{method}</li>)}
                </ul>
              </div>
            ) : null}
            <Link className="button secondary" href={module.verifyHref || "/analyzer"}>
              Open verification guidance →
            </Link>
          </article>

          <article className="learn-module-detail-card">
            <small>04 · ASSESS</small>
            <h2>Check your current habit</h2>
            <p>
              Test the security practice associated with this module and see
              where your current habits need attention.
            </p>
            <Link className="button secondary" href={assessHref}>
              Assess this area →
            </Link>
          </article>

          <article className="learn-module-detail-card learn-module-improve">
            <small>05 · IMPROVE</small>
            <h2>Turn the result into an action</h2>
            <p>{module.improveFocus || "Use your assessment result and relevant guidance to fix the weakness instead of stopping at awareness."}</p>
            <Link className="button secondary" href={`/security-hub?from=${encodeURIComponent(module.slug)}`}>
              Open Security Hub →
            </Link>
          </article>

          <article className="learn-module-detail-card learn-module-reassess">
            <small>06 · REASSESS</small>
            <h2>Come back and measure progress</h2>
            <p>
              After improving the habit, reassess it. The goal is not one
              perfect session; it is a safer pattern that holds up over time.
            </p>
            <Link className="button secondary" href={`/assessment?returnTo=${encodeURIComponent(`/learn/${module.slug}`)}`}>
              Reassess your security →
            </Link>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Keep the loop moving.</strong>
          <p>
            Knowledge Center lessons explain the subject in depth. This module
            connects that knowledge to practice, verification and measurable
            improvement.
          </p>
          {next && (
            <Link className="button primary" href={`/learn/${next.slug}`}>
              Next module: {next.title} →
            </Link>
          )}
          <Link className="button secondary" href="/learn">
            Back to Learning Center
          </Link>
        </div>
      </section>
    </main>
  );
}
