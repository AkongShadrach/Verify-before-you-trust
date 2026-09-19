"use client";

import { useEffect, useRef, useState } from "react";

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
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.index);
          setVisibleCards(current =>
            current.includes(index) ? current : [...current, index]
          );
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px 16% 0px" }
    );

    cardRefs.current.forEach(card => card && observer.observe(card));
    return () => observer.disconnect();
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
      <div className="public-stats-celebration" aria-hidden="true">
        <span className="impact-float impact-crown">♛</span>
        <span className="impact-float impact-crown-2">♛</span>
        <span className="impact-float impact-crown-3">♛</span>
        <span className="impact-float impact-crown-4">♛</span>
        <span className="impact-float impact-trophy">🏆</span>
        <span className="impact-float impact-trophy-2">🏆</span>
        <span className="impact-float impact-star">✦</span>
        <span className="impact-float impact-star-2">✦</span>
        <span className="impact-float impact-star-3">✦</span>
        <span className="impact-float impact-award">★</span>
        <span className="impact-float impact-shield">◈</span>
        <span className="impact-float impact-shield-2">◈</span>
        <span className="impact-float impact-spark">✦</span>
        <span className="impact-float impact-spark-2">✦</span>
        {Array.from({ length: 12 }, (_, index) => (
          <span className="impact-confetti" key={index}>
            {index % 3 === 0 ? "✦" : index % 3 === 1 ? "◆" : "•"}
          </span>
        ))}
      </div>

      <div className="public-stats-heading">
        <p className="eyebrow">OUR IMPACT</p>

        <h2 id="impact-heading">
          Creating real change in the digital world.
        </h2>

        <p>
          Every lesson, assessment, simulation, incident report and conversation
          helps people build safer digital habits and make better security decisions.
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
        {impactStats.map((item, index) => (
          <article
            className={`public-stat-card ${visibleCards.includes(index) ? "is-visible" : ""}`}
            data-index={index}
            key={item.label}
            ref={element => {
              cardRefs.current[index] = element;
            }}
          >
            <div className="public-stat-number">
              {formatActivityNumber(item.number)}
            </div>

            <h3>{item.label}</h3>

            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="public-stats-note">
        <span className="public-stats-note-mark">OUR PROGRESS</span>
        <span>
          {error
            ? "Impact figures are temporarily unavailable; no placeholder totals are shown."
            : hasRecordedActivity
              ? "Platform figures reflect recorded activity and published incident cases."
              : "No recorded activity yet. Figures will update automatically as the platform is used."}
        </span>
      </div>

      <div className="public-stats-join">
        <a href="/team" className="button primary">JOIN OUR TEAM →</a>
        <span>Be part of the people building a safer digital culture.</span>
      </div>

      <style jsx>{`
        .public-stat-card {
          opacity: 0;
          transform: translateY(45px);
          transition: opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1);
          will-change: opacity, transform;
        }

        .public-stat-card.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .public-stat-card:nth-child(2) { transition-delay: .08s; }
        .public-stat-card:nth-child(3) { transition-delay: .16s; }
        .public-stat-card:nth-child(4) { transition-delay: .24s; }
        .public-stat-card:nth-child(5) { transition-delay: .32s; }
        .public-stat-card:nth-child(6) { transition-delay: .40s; }

        @media (prefers-reduced-motion: reduce) {
          .public-stat-card,
          .public-stat-card.is-visible {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
