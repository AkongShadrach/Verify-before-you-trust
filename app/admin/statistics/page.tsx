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
          <span>
            VERIFY BEFORE YOU TRUST
          </span>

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