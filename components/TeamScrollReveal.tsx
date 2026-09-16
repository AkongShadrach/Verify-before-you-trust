"use client";

import { ReactNode, useEffect, useRef } from "react";

export default function TeamScrollReveal({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>(".team-reveal-card"));
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 14% 0px" }
    );

    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="team-grid-reveal">
      {children}
      <style jsx>{`
        .team-grid-reveal {
          display:grid;
          grid-template-columns:repeat(3, 1fr);
          gap:16px;
        }

        .team-grid-reveal :global(.team-reveal-card) {
          opacity:0;
          transform:translateY(70px);
          transition:opacity 1.25s ease, transform 1.25s cubic-bezier(.2,.7,.2,1);
          will-change:opacity, transform;
        }

        .team-grid-reveal :global(.team-reveal-card.is-visible) {
          opacity:1;
          transform:translateY(0);
        }

        .team-grid-reveal :global(.team-reveal-card:nth-child(2)) { transition-delay:.08s; }
        .team-grid-reveal :global(.team-reveal-card:nth-child(3)) { transition-delay:.16s; }
        .team-grid-reveal :global(.team-reveal-card:nth-child(4)) { transition-delay:.24s; }
        .team-grid-reveal :global(.team-reveal-card:nth-child(5)) { transition-delay:.32s; }

        @media(max-width:900px){
          .team-grid-reveal { grid-template-columns:repeat(2,1fr); }
        }

        @media(max-width:620px){
          .team-grid-reveal { grid-template-columns:1fr; }
        }

        @media(prefers-reduced-motion:reduce){
          .team-grid-reveal :global(.team-reveal-card){
            opacity:1;
            transform:none;
            transition:none;
          }
        }
      `}</style>
    </div>
  );
}
