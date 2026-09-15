"use client";

import { useEffect, useState } from "react";

type PlatformStats = {
  lessons: number;
  incidents: number;
  assessments: number;
  simulations: number;
  consultations: number;
  scam_analyses: number;
};

type StatisticsResponse = {
  success: boolean;
  visitors?: number;
  pageviews?: number;
  platform?: PlatformStats;
  error?: string;
};

const initialStats: PlatformStats = {
  lessons: 0,
  incidents: 0,
  assessments: 0,
  simulations: 0,
  consultations: 0,
  scam_analyses: 0,
};

// CASE 001 is published in the public Incident Library even when the
// database's recorded-incident counter has not been populated yet.
const PUBLIC_INCIDENT_CASES = 1;

export function PublicStats() {
  const [stats, setStats] = useState<PlatformStats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadStats(showLoading = false) {
      try {
        if (showLoading && mounted) setLoading(true);
        if (mounted) setError("");

        const response = await fetch(`/api/public/statistics?ts=${Date.now()}`, {
          cache: "no-store",
        });

        const data: StatisticsResponse = await response.json().catch(() => ({
          success: false,
          error: "Invalid statistics response.",
        }));

        if (!response.ok || !data.success || !data.platform) {
          throw new Error(data.error || "Live impact data is temporarily unavailable.");
        }

        if (mounted) {
          setStats(data.platform);
        }
      } catch (error) {
        console.error("Public statistics error:", error);
        if (mounted) {
          setError(
            error instanceof Error
              ? error.message
              : "Live impact data is temporarily unavailable."
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    void loadStats(true);

    const refresh = () => {
      if (document.visibilityState === "visible") {
        void loadStats();
      }
    };

    const interval = window.setInterval(refresh, 30_000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);

    return () => {
      mounted = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const incidentCount = Math.max(stats.incidents, PUBLIC_INCIDENT_CASES);
  const hasRecordedActivity =
    stats.lessons > 0 ||
    incidentCount > 0 ||
    stats.assessments > 0 ||
    stats.simulations > 0 ||
    stats.consultations > 0 ||
    stats.scam_analyses > 0;

  const formatNumber = (value: number) => value.toLocaleString();
  const formatActivityNumber = (value: number) => {
    if (loading) return "—";
    if (error) return "—";
    return formatNumber(value);
  };

  const impactStats = [
    {
      number: stats.lessons,
      label: "Security Lessons",
      description: "Practical guidance for safer digital decisions.",
    },
    {
      number: stats.assessments,
      label: "Assessments Completed",
      description: "Completed security awareness assessments.",
    },
    {
      number: stats.simulations,
      label: "Security Simulations",
      description: "Interactive scenarios that test security decisions.",
    },
    {
      number: stats.consultations,
      label: "Consultation Requests",
      description: "Requests for practical security guidance.",
    },
    {
      number: stats.scam_analyses,
      label: "Scam Analyses",
      description: "Messages and situations reviewed for warning signs.",
    },
    {
      number: incidentCount,
      label: "Incident Cases",
      description: "Published and recorded security incidents.",
    },
  ];

  return (
    <section className="public-stats section" aria-labelledby="impact-heading">
      <div className="public-stats-heading">
        <p className="eyebrow">OUR IMPACT</p>

        <h2 id="impact-heading">
          Security awareness built around real action.
        </h2>

        <p>
          VERIFY BEFORE YOU TRUST brings practical cybersecurity education,
          assessment, simulations and support together in one place.
        </p>

        {error && (
          <p
            role="status"
            style={{
              marginTop: "14px",
              color: "#8a5a00",
              fontWeight: 800,
              fontSize: ".88rem",
            }}
          >
            Live activity data is temporarily unavailable. The platform will not
            display invented impact numbers.
          </p>
        )}
      </div>

      <div className="public-stats-grid">
        {impactStats.map((item) => (
          <article className="public-stat-card" key={item.label}>
            <div className="public-stat-number">
              {item.label === "Incident Cases"
                ? formatActivityNumber(item.number)
                : formatActivityNumber(item.number)}
            </div>

            <h3>{item.label}</h3>

            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="public-stats-note">
        <span className="public-stats-note-mark">VERIFY</span>
        <span>
          {error
            ? "Impact figures are temporarily unavailable; no placeholder totals are shown."
            : hasRecordedActivity
              ? "Platform figures reflect recorded activity and published incident cases."
              : "No recorded activity yet. Figures will update automatically as the platform is used."}
        </span>
      </div>
    </section>
  );
}
