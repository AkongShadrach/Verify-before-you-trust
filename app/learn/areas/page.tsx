"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import LearningCenterExplore from "@/components/LearningCenterExplore";
import { SECURITY_AREA_ICONS } from "@/components/SecurityAreaCards";
import { LEARNING_MODULES, LEARNING_PATHS } from "@/lib/learning-curriculum";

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
  const [openArea, setOpenArea] = useState<string | null>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);

  const areaGroups = useMemo(
    () =>
      MASTER_SECURITY_AREAS.map((area) => {
        const modules = LEARNING_MODULES.filter((module) => module.area === area);
        const paths = LEARNING_PATHS.map((path) => ({
          ...path,
          modules: modules.filter((module) => module.path === path.id),
        })).filter((path) => path.modules.length > 0);

        return { area, modules, paths };
      }),
    [],
  );

  const toggleArea = (area: string) => {
    const willOpen = openArea !== area;
    setOpenArea((current) => (current === area ? null : area));
    setOpenPath(null);

    if (willOpen) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(`learning-security-area-${encodeURIComponent(area)}`)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      });
    }
  };

  const togglePath = (area: string, pathId: string) => {
    setOpenArea(area);
    setOpenPath((current) => (current === pathId ? null : pathId));
  };

  return (
    <main className="learn-center-page">
      <section className="page-hero">
        <div className="eyebrow">SECURITY AREAS</div>
        <h1>Choose a capability to strengthen.</h1>
        <p>
          Explore the security areas covered by the Learning Center, then open
          a guided path and its lessons.
        </p>
      </section>

      <section className="section">
        <LearningCenterExplore />
      </section>

      <section className="section">
        <div className="section-heading">
          <small>10 SECURITY AREAS</small>
          <h2>What do you want to strengthen?</h2>
          <p>Choose an area, then open the relevant learning path and modules.</p>
        </div>

        <div className="learn-security-area-directory">
          {areaGroups.map(({ area, modules, paths }) => {
            const Icon = SECURITY_AREA_ICONS[area];
            const areaOpen = openArea === area;

            return (
              <section
                id={`learning-security-area-${encodeURIComponent(area)}`}
                className={`learn-security-area-group ${areaOpen ? "expanded" : ""}`}
                key={area}
                style={{ scrollMarginTop: "110px" }}
              >
                <button
                  type="button"
                  className="learn-security-area-header"
                  onClick={() => toggleArea(area)}
                  aria-expanded={areaOpen}
                >
                  <span className="learn-security-area-icon" aria-hidden="true">
                    <Icon size={28} strokeWidth={2.1} />
                  </span>
                  <span className="learn-security-area-name">{area}</span>
                  <span className="learn-security-area-count">
                    {String(modules.length).padStart(2, "0")}
                  </span>
                  {areaOpen ? (
                    <ChevronDown className="learn-security-area-chevron" size={22} />
                  ) : (
                    <ChevronRight className="learn-security-area-chevron" size={22} />
                  )}
                </button>

                {areaOpen ? (
                  <div className="learn-security-area-content">
                    {paths.map((path) => {
                      const pathOpen = openPath === path.id;

                      return (
                        <div className={`learn-security-path-group ${pathOpen ? "expanded" : ""}`} key={path.id}>
                          <button
                            type="button"
                            className="learn-security-path-header"
                            onClick={() => togglePath(area, path.id)}
                            aria-expanded={pathOpen}
                          >
                            <span>{pathOpen ? "▾" : "▸"}</span>
                            <strong>{path.title}</strong>
                            <small>{String(path.modules.length).padStart(2, "0")}</small>
                          </button>

                          {pathOpen ? (
                            <div className="learn-security-module-list">
                              {path.modules.map((module) => (
                                <Link href={`/learn/${module.slug}`} key={module.slug}>
                                  <span>Module {module.number}</span>
                                  <strong>{module.title}</strong>
                                </Link>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
