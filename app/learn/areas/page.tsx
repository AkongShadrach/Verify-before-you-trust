"use client";

import { useMemo } from "react";
import Link from "next/link";
import LearningCenterExplore from "@/components/LearningCenterExplore";
import SecurityAreaCards from "@/components/SecurityAreaCards";
import { LEARNING_MODULES } from "@/lib/learning-curriculum";

const MASTER_SECURITY_AREAS = [
  "Account Security",
  "Device & Mobile Security",
  "Scam, Phishing & Social Engineering",
  "Financial & Payment Security",
  "Privacy & Personal Data",
  "Network & Internet Security",
  "Crypto & Digital Asset Security",
  "Identity Protection",
  "Incident Response & Recovery",
  "Business & Organization Security",
] as const;

export default function LearningSecurityAreasPage() {
  const areaCounts = useMemo(
    () =>
      MASTER_SECURITY_AREAS.reduce<Record<string, number>>((counts, area) => {
        counts[area] = LEARNING_MODULES.filter((module) => module.area === area).length;
        return counts;
      }, {}),
    [],
  );

  return (
    <main className="learn-center-page">
      <section className="page-hero">
        <div className="eyebrow">SECURITY AREAS</div>
        <h1>Choose a capability to strengthen.</h1>
        <p>
          Explore the security areas covered by the Learning Center, then open
          the lessons that build that capability.
        </p>
      </section>

      <section className="section">
        <LearningCenterExplore />
      </section>

      <section className="section">
        <div className="section-heading">
          <small>10 SECURITY AREAS</small>
          <h2>What do you want to strengthen?</h2>
          <p>Choose an area to see the related guided lessons.</p>
        </div>

        <div className="learn-area-link-grid">
          {MASTER_SECURITY_AREAS.map((area) => (
            <Link
              className="learn-area-link-card"
              href={`/learn/modules?area=${encodeURIComponent(area)}`}
              key={area}
            >
              <strong>{area}</strong>
              <span>{areaCounts[area]} guided lesson{areaCounts[area] === 1 ? "" : "s"}</span>
              <b>View lessons →</b>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
