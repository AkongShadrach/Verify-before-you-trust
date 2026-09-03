"use client";

import { useEffect, useState } from "react";

type Statistics = {
  assessments: {
    completed: number;
    unique_users: number;
    average_score: number | null;
    low: number;
    moderate: number;
    high: number;
    critical: number;
  };
  simulations: {
    attempts: number;
    unique_users: number;
    completed: number;
    average_score: number | null;
  };
  knowledge: {
    published_articles: number;
    individual_articles: number;
    business_articles: number;
  };
  scam_analyzer: {
    analyses: number;
  };
  incidents: {
    cases: number;
    open: number;
    contained: number;
    recovering: number;
    closed: number;
  };
  consultations: {
    requests: number;
    new: number;
    contacted: number;
    closed: number;
  };
  traffic: {
    visitors: number;
    pageviews: number;
    registered_members: number;
  };
};

function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail?: string;
}) {
  return (
    <article className="admin-stat-card">
      <span className="admin-stat-label">{label}</span>
      <strong className="admin-stat-value">{value}</strong>
      {detail && <span className="admin-stat-detail">{detail}</span>}
    </article>
  );
}

function Section({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section className="admin-stat-section">
      <div className="admin-section-heading">
        <span>{eyebrow}</span>
        <h2>{title}</h2>
      </div>

      <div className="admin-stat-grid">{children}</div>
    </section>
  );
}

function percentage(value: number, total: number) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

function RiskBar({
  label,
  value,
  total,
}: {
  label: string;
  value: number;
  total: number;
}) {
  const percent = percentage(value, total);

  return (
    <div className="admin-risk-row">
      <div className="admin-risk-label">
        <span>{label}</span>
        <strong>
          {value} <small>({percent}%)</small>
        </strong>
      </div>

      <div
        className="admin-risk-track"
        role="progressbar"
        aria-label={`${label} assessments`}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span
          className="admin-risk-fill"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default function AdminStatisticsPage() {
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadStatistics() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/statistics", {
        method: "GET",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to load statistics.");
      }

      setStatistics(result.statistics);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load statistics."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStatistics();
  }, []);

  if (loading) {
    return (
      <main className="admin-statistics-page">
        <section className="admin-statistics-shell">
          <div className="admin-loading">
            Loading security statistics…
          </div>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="admin-statistics-page">
        <section className="admin-statistics-shell">
          <div className="admin-error">
            <span>ADMIN STATISTICS</span>
            <h1>Statistics unavailable</h1>
            <p>{error}</p>

            <button
              type="button"
              className="admin-retry-button"
              onClick={loadStatistics}
            >
              Try again
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (!statistics) {
    return null;
  }

  const averageAssessmentScore =
    statistics.assessments.average_score ?? "—";

  const averageSimulationScore =
    statistics.simulations.average_score ?? "—";

  const totalRiskAssessments =
    statistics.assessments.low +
    statistics.assessments.moderate +
    statistics.assessments.high +
    statistics.assessments.critical;

  const highRiskPercentage = percentage(
    statistics.assessments.high,
    totalRiskAssessments
  );

  const criticalRiskPercentage = percentage(
    statistics.assessments.critical,
    totalRiskAssessments
  );

  const elevatedRiskPercentage = percentage(
    statistics.assessments.high +
      statistics.assessments.critical,
    totalRiskAssessments
  );

  let securityHealth = "No assessment data yet.";
  let securityHealthDetail =
    "Complete assessments will establish the initial security picture.";

  if (totalRiskAssessments > 0) {
    if (elevatedRiskPercentage >= 50) {
      securityHealth = "Needs attention";
      securityHealthDetail =
        "A significant proportion of completed assessments are currently in the high or critical risk categories.";
    } else if (elevatedRiskPercentage >= 25) {
      securityHealth = "Mixed";
      securityHealthDetail =
        "The assessment results show a combination of lower and elevated security risks.";
    } else {
      securityHealth = "Generally healthy";
      securityHealthDetail =
        "Most completed assessments are currently outside the high and critical risk categories.";
    }
  }

  return (
    <main className="admin-statistics-page">
      <section className="admin-statistics-shell">
        <header className="admin-statistics-hero">
          <div className="admin-eyebrow">
            VERIFY BEFORE YOU TRUST
          </div>

          <h1>Security Statistics</h1>

          <p>
            A private overview of platform activity, learning
            engagement and security outcomes.
          </p>
        </header>

        <div className="admin-statistics-notice">
          <strong>ADMIN VIEW</strong>
          <span>
            Aggregate statistics only. Individual user records
            are not displayed here.
          </span>
        </div>

        {/* WEBSITE TRAFFIC */}

        <section className="admin-overview">
          <div className="admin-section-heading">
            <span>WEBSITE TRAFFIC</span>
            <h2>Visitors, users &amp; membership</h2>
          </div>

          <div className="admin-overview-grid">
            <div className="admin-overview-card">
              <span>Total website visitors</span>
              <strong>{statistics.traffic.visitors.toLocaleString()}</strong>
              <small>unique visitors recorded by Vercel Web Analytics</small>
            </div>

            <div className="admin-overview-card">
              <span>Registered users</span>
              <strong>{statistics.traffic.registered_members.toLocaleString()}</strong>
              <small>accounts currently registered on the platform</small>
            </div>

            <div className="admin-overview-card">
              <span>Total page views</span>
              <strong>{statistics.traffic.pageviews.toLocaleString()}</strong>
              <small>pages viewed across the website</small>
            </div>
          </div>

          <div className="admin-statistics-notice" style={{ marginTop: "1rem" }}>
            <strong>HOW TO READ THIS</strong>
            <span>
              Visitors are people recorded by website analytics, including people who do not have accounts. Registered users are accounts created on the platform. These are different metrics and should not be added together.
            </span>
          </div>
        </section>

        {/* PLATFORM OVERVIEW */}

        <section className="admin-overview">
          <div className="admin-section-heading">
            <span>PLATFORM OVERVIEW</span>
            <h2>At a glance</h2>
          </div>

          <div className="admin-overview-grid">
            <div className="admin-overview-card">
              <span>Assessments</span>
              <strong>{statistics.assessments.completed}</strong>
              <small>completed</small>
            </div>

            <div className="admin-overview-card">
              <span>Learning resources</span>
              <strong>
                {statistics.knowledge.published_articles}
              </strong>
              <small>published lessons</small>
            </div>

            <div className="admin-overview-card">
              <span>Simulations</span>
              <strong>{statistics.simulations.attempts}</strong>
              <small>attempts</small>
            </div>

            <div className="admin-overview-card">
              <span>Consultations</span>
              <strong>{statistics.consultations.requests}</strong>
              <small>requests received</small>
            </div>
          </div>
        </section>

        {/* SECURITY HEALTH */}

        <section className="admin-health-panel">
          <div className="admin-health-copy">
            <span className="admin-panel-eyebrow">
              SECURITY HEALTH
            </span>

            <h2>{securityHealth}</h2>

            <p>{securityHealthDetail}</p>
          </div>

          <div className="admin-health-metrics">
            <div>
              <span>Average score</span>
              <strong>
                {averageAssessmentScore === "—"
                  ? "—"
                  : `${averageAssessmentScore}%`}
              </strong>
            </div>

            <div>
              <span>Elevated risk</span>
              <strong>{elevatedRiskPercentage}%</strong>
            </div>

            <div>
              <span>Critical</span>
              <strong>{criticalRiskPercentage}%</strong>
            </div>
          </div>
        </section>

        {/* RISK DISTRIBUTION */}

        <section className="admin-risk-panel">
          <div className="admin-section-heading">
            <span>ASSESSMENT RISK DISTRIBUTION</span>
            <h2>Current security-risk picture</h2>
          </div>

          <div className="admin-risk-content">
            <div className="admin-risk-total">
              <strong>{totalRiskAssessments}</strong>
              <span>assessments classified</span>
            </div>

            <div className="admin-risk-bars">
              <RiskBar
                label="Low risk"
                value={statistics.assessments.low}
                total={totalRiskAssessments}
              />

              <RiskBar
                label="Moderate risk"
                value={statistics.assessments.moderate}
                total={totalRiskAssessments}
              />

              <RiskBar
                label="High risk"
                value={statistics.assessments.high}
                total={totalRiskAssessments}
              />

              <RiskBar
                label="Critical risk"
                value={statistics.assessments.critical}
                total={totalRiskAssessments}
              />
            </div>
          </div>

          {statistics.assessments.high > 0 && (
            <div className="admin-risk-note">
              <strong>What this means</strong>
              <p>
                High-risk assessments currently represent{" "}
                <b>{highRiskPercentage}%</b> of classified
                assessments. This should be treated as an internal
                indicator for prioritising education and follow-up,
                not as a diagnosis or measure of individual users.
              </p>
            </div>
          )}
        </section>

        <Section
          eyebrow="01 — SECURITY ASSESSMENT"
          title="Assessment Performance"
        >
          <StatCard
            label="Assessments completed"
            value={statistics.assessments.completed}
          />

          <StatCard
            label="People assessed"
            value={statistics.assessments.unique_users}
          />

          <StatCard
            label="Average score"
            value={
              averageAssessmentScore === "—"
                ? "—"
                : `${averageAssessmentScore}%`
            }
          />

          <StatCard
            label="Low risk"
            value={statistics.assessments.low}
          />

          <StatCard
            label="Moderate risk"
            value={statistics.assessments.moderate}
          />

          <StatCard
            label="High risk"
            value={statistics.assessments.high}
          />

          <StatCard
            label="Critical risk"
            value={statistics.assessments.critical}
          />
        </Section>

        <Section
          eyebrow="02 — SECURITY SIMULATIONS"
          title="Simulation Performance"
        >
          <StatCard
            label="Simulation attempts"
            value={statistics.simulations.attempts}
          />

          <StatCard
            label="Participants"
            value={statistics.simulations.unique_users}
          />

          <StatCard
            label="Completed"
            value={statistics.simulations.completed}
          />

          <StatCard
            label="Average score"
            value={
              averageSimulationScore === "—"
                ? "—"
                : `${averageSimulationScore}%`
            }
          />
        </Section>

        <Section
          eyebrow="03 — KNOWLEDGE CENTER"
          title="Learning Resources"
        >
          <StatCard
            label="Published lessons"
            value={statistics.knowledge.published_articles}
          />

          <StatCard
            label="Individual security"
            value={statistics.knowledge.individual_articles}
          />

          <StatCard
            label="Business security"
            value={statistics.knowledge.business_articles}
          />
        </Section>

        <Section
          eyebrow="04 — VERIFICATION TOOLS"
          title="Scam Analyzer"
        >
          <StatCard
            label="Analyses performed"
            value={statistics.scam_analyzer.analyses}
          />
        </Section>

        <Section
          eyebrow="05 — INCIDENT RESPONSE"
          title="Security Cases"
        >
          <StatCard
            label="Total cases"
            value={statistics.incidents.cases}
          />

          <StatCard
            label="Open"
            value={statistics.incidents.open}
          />

          <StatCard
            label="Contained"
            value={statistics.incidents.contained}
          />

          <StatCard
            label="Recovering"
            value={statistics.incidents.recovering}
          />

          <StatCard
            label="Closed"
            value={statistics.incidents.closed}
          />
        </Section>

        <Section
          eyebrow="06 — CONSULTANCY"
          title="Consultation Activity"
        >
          <StatCard
            label="Total requests"
            value={statistics.consultations.requests}
          />

          <StatCard
            label="New"
            value={statistics.consultations.new}
          />

          <StatCard
            label="Contacted"
            value={statistics.consultations.contacted}
          />

          <StatCard
            label="Closed"
            value={statistics.consultations.closed}
          />
        </Section>

        <footer className="admin-statistics-footer">
          <span>VERIFY BEFORE YOU TRUST</span>

          <button
            type="button"
            onClick={loadStatistics}
            className="admin-refresh-button"
          >
            Refresh statistics
          </button>
        </footer>
      </section>
    </main>
  );
}
