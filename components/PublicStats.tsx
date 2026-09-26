"use client";

import { useEffect, useRef, useState } from "react";

type PlatformStats = {
  lessons: number;
  scenarios: number;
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
  scenarios: 0,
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
    stats.scenarios > 0 ||
    incidentCount > 0 ||
    stats.assessments > 0 ||
    stats.simulations > 0 ||
    stats.consultations > 0 ||
    stats.scam_analyses > 0;

  const formatNumber = (value: number) => value.toLocaleString();
  const formatActivityNumber = (value: number) => {
    if (loading) return "Loading…";
    if (error) return "Unavailable";
    return formatNumber(value);
  };

  const impactStats = [
    {
      number: stats.lessons,
      label: "Lessons Published",
      description: "Published lessons available across the Knowledge Center.",
    },
    {
      number: stats.scenarios,
      label: "Scenarios Published",
      description: "Published interactive scenarios available for practical learning.",
    },
    {
      number: stats.simulations,
      label: "Simulations Completed",
      description: "Recorded simulation attempts completed on the platform.",
    },
    {
      number: stats.assessments,
      label: "Assessments Completed",
      description: "Recorded security assessments completed on the platform.",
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
        <span className="impact-orb impact-orb-1" />
        <span className="impact-orb impact-orb-2" />
        <span className="impact-orb impact-orb-3" />
        <span className="impact-orb impact-orb-4" />
        <span className="impact-ring impact-ring-1" />
        <span className="impact-ring impact-ring-2" />
        <span className="impact-ring impact-ring-3" />
        <span className="impact-crown impact-crown-1"><img src="/crown-real.svg" alt="" /></span>
        <span className="impact-crown impact-crown-2"><img src="/crown-real.svg" alt="" /></span>
        <span className="impact-trophy impact-trophy-small impact-trophy-1">🏆</span>
        <span className="impact-trophy impact-trophy-small impact-trophy-2">🏆</span>
        <span className="impact-trophy impact-trophy-center">🏆</span>
        {Array.from({ length: 22 }, (_, index) => (
          <span className={`impact-star impact-star-field impact-star-field-${index + 1}`} key={index}>✦</span>
        ))}
        {Array.from({ length: 34 }, (_, index) => (
          <span className="impact-confetti" key={index} />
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
        <a href="/join-our-team" className="button primary">JOIN OUR TEAM →</a>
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
          isolation: isolate;
          max-width: 900px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .public-stats-heading .eyebrow { color: var(--gold); }
        .public-stats-heading h2 {
          position: relative;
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
        .public-stats-celebration {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 1;
        }

        .impact-orb,
        .impact-ring,
        .impact-crown,
        .impact-star,
        .impact-confetti {
          position: absolute;
          display: block;
          pointer-events: none;
          user-select: none;
        }

        .impact-orb {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          background: #f4b400;
          box-shadow: 0 0 0 5px rgba(244,180,0,.08), 0 0 22px rgba(244,180,0,.55);
          opacity: .72;
          animation: impactOrb 5.5s ease-in-out infinite;
        }
        .impact-orb-1 { left: 5%; top: 18%; animation-delay: -.8s; }
        .impact-orb-2 { right: 5%; top: 19%; animation-delay: -2.2s; }
        .impact-orb-3 { left: 7%; bottom: 22%; animation-delay: -3.4s; }
        .impact-orb-4 { right: 7%; bottom: 24%; animation-delay: -1.5s; }

        .impact-ring {
          width: 28px;
          height: 28px;
          border: 2px solid rgba(244,180,0,.52);
          border-radius: 50%;
          box-shadow: 0 0 18px rgba(244,180,0,.12);
          opacity: .65;
          animation: impactRing 7s ease-in-out infinite;
        }
        .impact-ring-1 { left: 10%; top: 8%; animation-delay: -2s; }
        .impact-ring-2 { right: 8%; top: 31%; animation-delay: -4.5s; }
        .impact-ring-3 { right: 10%; bottom: 25%; width: 28px; height: 28px; animation-delay: -1s; }

        .impact-trophy {
          position: absolute;
          color: #f4b400;
          font-size: clamp(2.8rem, 9vw, 5.8rem);
          line-height: 1;
          text-shadow: 0 0 22px rgba(244,180,0,.42);
          filter: drop-shadow(0 8px 12px rgba(0,0,0,.28));
          opacity: .58;
          animation: impactFloat 7s ease-in-out infinite;
        }
        /* Small supporting trophy cups: decorative only, never competing with the hero trophy. */
        .impact-trophy-small {
          font-size: clamp(2rem, 6vw, 3.2rem);
          opacity: .68;
          z-index: 2;
        }
        .impact-trophy-1 { right: 7%; top: 8%; animation-delay: -.8s; }
        .impact-trophy-2 { left: 5%; bottom: 24%; animation-delay: -3.1s; }

        /* Exactly one large trophy: centered behind the headline. */
        .impact-trophy-center {
          left: 50%;
          top: 15%;
          transform: translateX(-50%);
          display: block;
          font-size: clamp(9rem, 30vw, 16rem);
          line-height: .78;
          opacity: .20;
          filter: blur(.2px) drop-shadow(0 14px 22px rgba(0,0,0,.38));
          z-index: 0;
          animation: impactCenterFloat 9s ease-in-out infinite;
          animation-delay: -2s;
        }

        .impact-crown {
          position: absolute;
          display: block;
          width: clamp(68px, 12vw, 112px);
          height: auto;
          line-height: 1;
          opacity: .78;
          filter: drop-shadow(0 7px 10px rgba(0,0,0,.34)) drop-shadow(0 0 14px rgba(244,180,0,.20));
          animation: impactFloat 6.5s ease-in-out infinite;
        }
        .impact-crown img {
          display: block;
          width: 100%;
          height: auto;
        }
        /* Exactly two realistic crowns, intentionally separated across the section. */
        .impact-crown-1 { left: 9%; top: 7%; animation-delay: -.6s; }
        .impact-crown-2 { right: 8%; bottom: 28%; animation-delay: -2.8s; }

        .impact-star {
          color: #f4b400;
          font-size: 1.65rem;
          line-height: 1;
          font-weight: 900;
          text-shadow: 0 0 16px rgba(244,180,0,.45);
          opacity: .62;
          animation: impactStarFall 5.8s ease-in-out infinite;
        }
        .impact-star-field-1 { left: 9%; top: 12%; animation-delay: -.8s; }
        .impact-star-field-2 { left: 24%; top: 21%; animation-delay: -3.1s; }
        .impact-star-field-3 { left: 42%; top: 8%; animation-delay: -1.7s; }
        .impact-star-field-4 { left: 63%; top: 15%; animation-delay: -4.2s; }
        .impact-star-field-5 { right: 10%; top: 11%; animation-delay: -2.4s; }
        .impact-star-field-6 { right: 21%; top: 29%; animation-delay: -.4s; }
        .impact-star-field-7 { left: 6%; top: 38%; animation-delay: -3.7s; }
        .impact-star-field-8 { left: 18%; top: 47%; animation-delay: -1.3s; }
        .impact-star-field-9 { left: 36%; top: 42%; animation-delay: -4.7s; }
        .impact-star-field-10 { left: 57%; top: 36%; animation-delay: -2.1s; }
        .impact-star-field-11 { right: 7%; top: 43%; animation-delay: -5s; }
        .impact-star-field-12 { left: 11%; top: 59%; animation-delay: -2.8s; }
        .impact-star-field-13 { left: 28%; top: 65%; animation-delay: -.9s; }
        .impact-star-field-14 { left: 48%; top: 57%; animation-delay: -3.8s; }
        .impact-star-field-15 { right: 20%; top: 62%; animation-delay: -1.8s; }
        .impact-star-field-16 { right: 8%; top: 72%; animation-delay: -4.4s; }
        .impact-star-field-17 { left: 7%; top: 79%; animation-delay: -2.6s; }
        .impact-star-field-18 { left: 25%; top: 84%; animation-delay: -.6s; }
        .impact-star-field-19 { left: 52%; top: 77%; animation-delay: -3.4s; }
        .impact-star-field-20 { right: 27%; top: 87%; animation-delay: -1.2s; }
        .impact-star-field-21 { right: 11%; top: 91%; animation-delay: -4.8s; }
        .impact-star-field-22 { left: 73%; top: 82%; animation-delay: -2.2s; }

        .impact-confetti {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #f4b400;
          box-shadow: 0 0 10px rgba(244,180,0,.45);
          opacity: .35;
          animation: impactParticle 6s linear infinite;
        }
        .impact-confetti:nth-last-child(34) { left: 3%; top: 28%; animation-delay: -1s; }
        .impact-confetti:nth-last-child(33) { left: 8%; top: 12%; animation-delay: -3s; }
        .impact-confetti:nth-last-child(32) { left: 14%; top: 5%; animation-delay: -2s; }
        .impact-confetti:nth-last-child(31) { left: 22%; top: 22%; animation-delay: -4s; }
        .impact-confetti:nth-last-child(30) { left: 30%; top: 8%; animation-delay: -1.5s; }
        .impact-confetti:nth-last-child(29) { left: 39%; top: 14%; animation-delay: -3.5s; }
        .impact-confetti:nth-last-child(28) { left: 49%; top: 5%; animation-delay: -2.5s; }
        .impact-confetti:nth-last-child(27) { left: 58%; top: 18%; animation-delay: -4.2s; }
        .impact-confetti:nth-last-child(26) { left: 69%; top: 8%; animation-delay: -2.2s; }
        .impact-confetti:nth-last-child(25) { left: 79%; top: 15%; animation-delay: -3.7s; }
        .impact-confetti:nth-last-child(24) { left: 91%; top: 27%; animation-delay: -1.8s; }
        .impact-confetti:nth-last-child(23) { left: 5%; top: 52%; animation-delay: -4.4s; }
        .impact-confetti:nth-last-child(22) { left: 13%; top: 66%; animation-delay: -2.1s; }
        .impact-confetti:nth-last-child(21) { left: 24%; top: 74%; animation-delay: -3.1s; }
        .impact-confetti:nth-last-child(20) { left: 34%; top: 60%; animation-delay: -1.2s; }
        .impact-confetti:nth-last-child(19) { left: 46%; top: 72%; animation-delay: -4s; }
        .impact-confetti:nth-last-child(18) { left: 56%; top: 82%; animation-delay: -2.7s; }
        .impact-confetti:nth-last-child(17) { left: 67%; top: 68%; animation-delay: -3.4s; }
        .impact-confetti:nth-last-child(16) { left: 78%; top: 78%; animation-delay: -1.6s; }
        .impact-confetti:nth-last-child(15) { left: 90%; top: 63%; animation-delay: -4.6s; }
        .impact-confetti:nth-last-child(14) { left: 96%; top: 86%; animation-delay: -2.8s; }
        .impact-confetti:nth-last-child(13) { left: 8%; top: 91%; animation-delay: -1.4s; }
        .impact-confetti:nth-last-child(12) { left: 20%; top: 46%; animation-delay: -3.8s; }
        .impact-confetti:nth-last-child(11) { left: 29%; top: 37%; animation-delay: -2.6s; }
        .impact-confetti:nth-last-child(10) { left: 39%; top: 49%; animation-delay: -4.1s; }
        .impact-confetti:nth-last-child(9) { left: 52%; top: 39%; animation-delay: -1.1s; }
        .impact-confetti:nth-last-child(8) { left: 64%; top: 51%; animation-delay: -3.1s; }
        .impact-confetti:nth-last-child(7) { left: 74%; top: 43%; animation-delay: -4.7s; }
        .impact-confetti:nth-last-child(6) { left: 86%; top: 49%; animation-delay: -2.1s; }
        .impact-confetti:nth-last-child(5) { left: 95%; top: 38%; animation-delay: -3.7s; }
        .impact-confetti:nth-last-child(4) { left: 33%; top: 91%; animation-delay: -2.4s; }
        .impact-confetti:nth-last-child(3) { left: 62%; top: 94%; animation-delay: -4.3s; }
        .impact-confetti:nth-last-child(2) { left: 71%; top: 93%; animation-delay: -1.6s; }
        .impact-confetti:nth-last-child(1) { left: 83%; top: 90%; animation-delay: -3.4s; }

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

        @keyframes impactCenterFloat {
          0%,100% { transform: translate3d(-50%,0,0) rotate(-2deg) scale(1); }
          50% { transform: translate3d(-50%,-10px,0) rotate(2deg) scale(1.025); }
        }
        @keyframes impactStarFall {
          0%,100% { transform: translate3d(0,-8px,0) scale(.72) rotate(-8deg); opacity:.22; }
          45% { transform: translate3d(7px,12px,0) scale(1.12) rotate(8deg); opacity:.92; }
          75% { transform: translate3d(-5px,28px,0) scale(.9) rotate(-3deg); opacity:.55; }
        }
        @keyframes impactFloat {
          0%,100% { transform: translate3d(0,0,0) rotate(-4deg) scale(1); }
          35% { transform: translate3d(8px,-18px,0) rotate(4deg) scale(1.06); }
          70% { transform: translate3d(-7px,10px,0) rotate(-2deg) scale(.98); }
        }
        @keyframes impactOrb {
          0%,100% { transform: translate3d(0,0,0) scale(.85); opacity:.35; }
          50% { transform: translate3d(8px,-18px,0) scale(1.25); opacity:.95; }
        }
        @keyframes impactRing {
          0%,100% { transform: translate3d(0,0,0) scale(.8); opacity:.25; }
          50% { transform: translate3d(-8px,-12px,0) scale(1.25); opacity:.8; }
        }
        @keyframes impactSparkle {
          0%,100% { transform: translate3d(0,0,0) scale(.65) rotate(0deg); opacity:.22; }
          50% { transform: translate3d(6px,-10px,0) scale(1.25) rotate(45deg); opacity:.95; }
        }
        @keyframes impactParticle {
          0% { transform: translate3d(0,24px,0) scale(.6); opacity:.05; }
          35% { opacity:.55; }
          70% { transform: translate3d(12px,-18px,0) scale(1); opacity:.38; }
          100% { transform: translate3d(-8px,-58px,0) scale(.35); opacity:.03; }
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

        @media (max-width: 560px) {
          .impact-trophy-center {
            left: 50%;
            top: 15%;
            margin: 0;
            font-size: 10.5rem;
            opacity: .20;
            z-index: 0;
            animation: impactCenterFloat 9s ease-in-out infinite;
            animation-delay: -2s;
          }
          .impact-trophy-small {
            font-size: 2.15rem;
            opacity: .68;
          }
          .impact-trophy-1 { right: 6%; top: 23%; }
          .impact-trophy-2 { left: 5%; bottom: 23%; }
          .impact-crown {
            width: 62px;
          }
          .impact-crown-1 { left: 7%; top: 8%; }
          .impact-crown-2 { right: 6%; bottom: 29%; }
          .impact-star { font-size: 1.45rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .impact-crown,
          .impact-star,
          .impact-trophy-center,
          .impact-orb,
          .impact-ring,
          .impact-confetti {
            animation: none !important;
          }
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
