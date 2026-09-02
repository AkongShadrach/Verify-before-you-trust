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

export function PublicStats() {
  const [stats, setStats] = useState<PlatformStats>(initialStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadStats(showLoading = false) {
      try {
        if (showLoading && mounted) setLoading(true);

        const response = await fetch(`/api/public/statistics?ts=${Date.now()}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load statistics.");
        }

        const data: StatisticsResponse = await response.json();

        if (mounted && data.success && data.platform) {
          setStats(data.platform);
        }
      } catch (error) {
        console.error("Public statistics error:", error);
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
      number: stats.incidents,
      label: "Incident Cases",
      description: "Security incidents recorded through the platform.",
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
      </div>

      <div className="public-stats-grid">
        {impactStats.map((item) => (
          <article className="public-stat-card" key={item.label}>
            <div className="public-stat-number">
              {loading ? "—" : item.number.toLocaleString()}
            </div>

            <h3>{item.label}</h3>

            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="public-stats-note">
        <span className="public-stats-note-mark">VERIFY</span>
        <span>
          Platform figures reflect recorded activity and may change as the
          platform grows.
        </span>
      </div>
    </section>
  );
}