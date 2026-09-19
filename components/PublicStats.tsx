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
        <span className="impact-float impact-trophy">🏆</span>
        <span className="impact-float impact-trophy-2">🏆</span>
        <span className="impact-float impact-trophy-3">🏆</span>
        <span className="impact-float impact-crown">♛</span>
        <span className="impact-float impact-crown-2">♛</span>
        <span className="impact-float impact-crown-3">♛</span>
        <span className="impact-float impact-crown-4">♛</span>
        <span className="impact-float impact-star">✦</span>
        <span className="impact-float impact-star-2">✦</span>
        <span className="impact-float impact-star-3">✦</span>
        <span className="impact-float impact-award">★</span>
        <span className="impact-float impact-shield">◈</span>
        <span className="impact-float impact-shield-2">◈</span>
        <span className="impact-float impact-spark">✦</span>
        <span className="impact-float impact-spark-2">✦</span>
        {Array.from({ length: 26 }, (_, index) => (
          <span className="impact-confetti" key={index}>
            {index % 3 === 0 ? "✦" : index % 3 === 1 ? "◆" : "•"}
          </span>
        ))}
      </div>

      <div className="public-stats-heading">
        <p className="eyebrow">OUR IMPACT</p>

        <h2 id="impact-heading">
          Creating real change in the <span className="impact-highlight">digital world.</span>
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
        .public-stats {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          max-width: 1200px;
          margin: 72px auto;
          padding: 86px 38px 48px;
          border: 1px solid rgba(244,180,0,.78);
          border-radius: 38px;
          background:
            radial-gradient(circle at 18% 12%, rgba(244,180,0,.10), transparent 22%),
            radial-gradient(circle at 82% 24%, rgba(18,97,141,.30), transparent 28%),
            linear-gradient(145deg, #10261f 0%, #123d4d 58%, #0b3144 100%);
          box-shadow: 0 28px 80px rgba(7,30,28,.18), inset 0 0 0 1px rgba(244,180,0,.18);
        }

        .public-stats::before {
          content: "";
          position: absolute;
          inset: 12px;
          border: 1px solid rgba(244,180,0,.28);
          border-radius: 30px;
          pointer-events: none;
          z-index: -1;
        }

        .public-stats::after {
          content: "";
          position: absolute;
          width: 280px;
          height: 280px;
          right: -120px;
          top: 18%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(244,180,0,.12), transparent 68%);
          filter: blur(6px);
          animation: impactGlow 5s ease-in-out infinite alternate;
          z-index: -1;
        }

        .public-stats-heading {
          position: relative;
          z-index: 3;
          max-width: 900px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .public-stats-heading .eyebrow { color: var(--gold); }
        .public-stats-heading h2 {
          color: #fff;
          font-size: clamp(2.65rem, 6vw, 5.6rem);
          line-height: .96;
          letter-spacing: -.065em;
          margin: 0;
        }
        .public-stats-heading .impact-highlight { color: var(--gold); }
        .public-stats-heading h2::after {
          content: "";
          display: block;
          width: 110px;
          height: 6px;
          margin: 26px auto 0;
          border-radius: 999px;
          background: var(--gold);
          box-shadow: 0 0 18px rgba(244,180,0,.34);
        }
        .public-stats-heading > p:not(.eyebrow) {
          max-width: 820px;
          margin: 28px auto 0;
          color: #e8f0f2;
          font-size: clamp(1rem, 2.2vw, 1.3rem);
          line-height: 1.8;
        }

        .public-stats-celebration {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 1;
        }
        .impact-float,
        .impact-confetti {
          position: absolute;
          display: grid;
          place-items: center;
          color: rgba(244,180,0,.60);
          text-shadow: 0 0 18px rgba(244,180,0,.28);
          pointer-events: none;
          user-select: none;
        }
        .impact-float {
          font-size: clamp(2rem, 5vw, 4.3rem);
          opacity: .34;
          filter: drop-shadow(0 0 10px rgba(244,180,0,.18));
          animation: impactFloat 7s ease-in-out infinite;
        }
        .impact-trophy { left: 6%; top: 6%; animation-duration: 6s; }
        .impact-trophy-2 { right: 5%; top: 31%; animation-duration: 7.5s; animation-delay: -2s; }
        .impact-trophy-3 { left: 42%; top: 43%; font-size: 4rem; opacity: .10; animation-duration: 8.5s; animation-delay: -4s; }
        .impact-crown { right: 7%; top: 8%; animation-duration: 6.8s; animation-delay: -1s; }
        .impact-crown-2 { left: 4%; top: 49%; animation-duration: 7.8s; animation-delay: -3s; }
        .impact-crown-3 { right: 9%; bottom: 20%; animation-duration: 6.4s; animation-delay: -5s; }
        .impact-crown-4 { left: 47%; bottom: 5%; font-size: 2.4rem; opacity: .16; animation-duration: 9s; }
        .impact-star { left: 22%; top: 12%; font-size: 2rem; animation-duration: 4.8s; }
        .impact-star-2 { right: 22%; top: 48%; font-size: 2.2rem; animation-duration: 5.6s; animation-delay: -2s; }
        .impact-star-3 { left: 12%; bottom: 16%; font-size: 1.8rem; animation-duration: 5.2s; animation-delay: -1s; }
        .impact-award { right: 27%; bottom: 9%; font-size: 2rem; animation-duration: 6.2s; }
        .impact-shield { left: 35%; top: 24%; font-size: 1.7rem; animation-duration: 7s; }
        .impact-shield-2 { right: 36%; bottom: 26%; font-size: 1.6rem; animation-duration: 6.6s; }
        .impact-spark { left: 8%; top: 34%; font-size: 1.2rem; animation-duration: 4.4s; }
        .impact-spark-2 { right: 11%; bottom: 39%; font-size: 1.2rem; animation-duration: 4.9s; }
        .impact-confetti {
          width: 18px;
          height: 18px;
          font-size: 1rem;
          opacity: .35;
          animation: impactParticle 5.5s linear infinite;
        }
        .impact-confetti:nth-last-child(26) { left: 3%; top: 22%; animation-delay: -1s; }
        .impact-confetti:nth-last-child(25) { left: 15%; top: 7%; animation-delay: -3s; }
        .impact-confetti:nth-last-child(24) { left: 29%; top: 5%; animation-delay: -2s; }
        .impact-confetti:nth-last-child(23) { left: 42%; top: 16%; animation-delay: -4s; }
        .impact-confetti:nth-last-child(22) { left: 57%; top: 8%; animation-delay: -1.5s; }
        .impact-confetti:nth-last-child(21) { left: 73%; top: 14%; animation-delay: -3.5s; }
        .impact-confetti:nth-last-child(20) { left: 88%; top: 21%; animation-delay: -2.5s; }
        .impact-confetti:nth-last-child(19) { left: 9%; top: 64%; animation-delay: -4.5s; }
        .impact-confetti:nth-last-child(18) { left: 25%; top: 77%; animation-delay: -2.2s; }
        .impact-confetti:nth-last-child(17) { left: 41%; top: 70%; animation-delay: -3.2s; }
        .impact-confetti:nth-last-child(16) { left: 59%; top: 82%; animation-delay: -1.2s; }
        .impact-confetti:nth-last-child(15) { left: 78%; top: 70%; animation-delay: -4s; }
        .impact-confetti:nth-last-child(14) { left: 92%; top: 61%; animation-delay: -2.8s; }
        .impact-confetti:nth-last-child(13) { left: 5%; top: 88%; animation-delay: -1.8s; }
        .impact-confetti:nth-last-child(12) { left: 18%; top: 43%; animation-delay: -3.8s; }
        .impact-confetti:nth-last-child(11) { left: 31%; top: 57%; animation-delay: -2.6s; }
        .impact-confetti:nth-last-child(10) { left: 68%; top: 55%; animation-delay: -4.1s; }
        .impact-confetti:nth-last-child(9) { left: 84%; top: 46%; animation-delay: -1.1s; }
        .impact-confetti:nth-last-child(8) { left: 96%; top: 80%; animation-delay: -3.1s; }
        .impact-confetti:nth-last-child(7) { left: 52%; top: 93%; animation-delay: -4.7s; }
        .impact-confetti:nth-last-child(6) { left: 37%; top: 91%; animation-delay: -2.1s; }
        .impact-confetti:nth-last-child(5) { left: 64%; top: 34%; animation-delay: -3.7s; }
        .impact-confetti:nth-last-child(4) { left: 79%; top: 38%; animation-delay: -2.4s; }
        .impact-confetti:nth-last-child(3) { left: 47%; top: 29%; animation-delay: -4.3s; }
        .impact-confetti:nth-last-child(2) { left: 14%; top: 31%; animation-delay: -1.6s; }
        .impact-confetti:nth-last-child(1) { left: 90%; top: 92%; animation-delay: -3.4s; }

        .public-stats-grid {
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .public-stat-card {
          background: rgba(20,49,58,.78);
          border: 1px solid rgba(244,180,0,.58);
          border-radius: 22px;
          padding: 30px 24px;
          text-align: center;
          box-shadow: inset 0 0 30px rgba(255,255,255,.025), 0 16px 34px rgba(0,0,0,.10);
          backdrop-filter: blur(5px);
        }
        .public-stat-card h3 { color: #fff; margin: 4px 0 6px; }
        .public-stat-card p { color: #cbdde2; margin: 0; }
        .public-stat-number { color: var(--gold); font-size: clamp(2.8rem, 6vw, 4.2rem); font-weight: 900; line-height: 1; }
        .public-stats-note,
        .public-stats-join {
          position: relative;
          z-index: 3;
          text-align: center;
        }
        .public-stats-note {
          margin: 22px auto 0;
          padding: 12px 18px;
          max-width: 720px;
          color: #d9e6e9;
          background: rgba(244,180,0,.07);
          border: 1px solid rgba(244,180,0,.24);
          border-radius: 12px;
        }
        .public-stats-note-mark { display:block; color: var(--gold); font-weight: 900; letter-spacing: .1em; font-size: .76rem; margin-bottom: 3px; }
        .public-stats-join { display:grid; justify-items:center; gap: 10px; margin-top: 24px; }
        .public-stats-join .button.primary { background: #c98700; border-color: #c98700; color:#fff; min-width: 250px; }
        .public-stats-join .button.primary:hover { background:#d99a00; border-color:#d99a00; }
        .public-stats-join span { color:#cbdde2; font-weight:700; }

        @keyframes impactFloat {
          0%,100% { transform: translate3d(0,0,0) rotate(-3deg) scale(1); }
          35% { transform: translate3d(8px,-18px,0) rotate(3deg) scale(1.04); }
          70% { transform: translate3d(-7px,10px,0) rotate(-2deg) scale(.98); }
        }
        @keyframes impactParticle {
          0% { transform: translate3d(0,25px,0) rotate(0deg); opacity:.08; }
          35% { opacity:.42; }
          70% { transform: translate3d(14px,-22px,0) rotate(120deg); opacity:.32; }
          100% { transform: translate3d(-10px,-55px,0) rotate(240deg); opacity:.04; }
        }
        @keyframes impactGlow {
          from { transform: translate3d(0,0,0) scale(.9); opacity:.5; }
          to { transform: translate3d(-30px,20px,0) scale(1.15); opacity:1; }
        }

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
