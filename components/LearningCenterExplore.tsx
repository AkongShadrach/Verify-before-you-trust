"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { LEARNING_MODULES, LEARNING_PATHS } from "@/lib/learning-curriculum";

export default function LearningCenterExplore() {
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState("start-here");

  return (
    <div className="learn-explore">
      <div className="learn-explore-intro">
        <small className="gold-label">WHY LEARNING IS DIFFERENT</small>
        <h2>Knowledge explains. Learning changes what you do.</h2>
        <p>
          The Knowledge Center is your reference library. The Learning Center
          is your guided practice system: it connects a practical lesson to
          practice, verification, assessment and improvement.
        </p>
        <strong className="learn-journey-chain">
          <span>LEARN</span> <i>&gt;</i> <span>PRACTICE</span> <i>&gt;</i>{" "}
          <span>VERIFY</span> <i>&gt;</i> <span>ASSESS</span> <i>&gt;</i>{" "}
          <span>IMPROVE</span> <i>&gt;</i> <span>REASSESS</span>
        </strong>
      </div>

      <div className="learn-explore-heading">
        <div>
          <small className="gold-label">EXPLORE LEARNING CENTER</small>
          <h2>Choose how you want to learn.</h2>
          <p>Go directly to the part of the Learning Center you need.</p>
        </div>
        <button
          type="button"
          className="button primary learn-explore-trigger"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="learn-explore-menu"
        >
          <span>{open ? "Close Explore" : "Explore Learning Center"}</span>
          {open ? (
            <ChevronUp size={20} strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <ChevronDown size={20} strokeWidth={2.2} aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <div id="learn-explore-menu" className="learn-explore-menu">
          <Link className="learn-explore-link" href="/learn">
            <span className="learn-explore-icon">⌂</span>
            <span>
              <strong>Learning Center</strong>
              <small>Return to the main learning hub.</small>
            </span>
          </Link>

          <Link className="learn-explore-link" href="/learn/modules">
            <span className="learn-explore-icon">▦</span>
            <span>
              <strong>All Lessons</strong>
              <small>Browse all {LEARNING_MODULES.length} guided modules.</small>
            </span>
          </Link>

          <Link className="learn-explore-link" href="/learn/areas">
            <span className="learn-explore-icon">◉</span>
            <span>
              <strong>Security Areas</strong>
              <small>Explore the 10 security areas.</small>
            </span>
          </Link>

          <div className="learn-explore-paths">
            <button
              type="button"
              className="learn-explore-link learn-explore-link-button"
              onClick={() => setOpenPath((current) => current ? "" : "start-here")}
              aria-expanded={Boolean(openPath)}
            >
              <span className="learn-explore-icon">🧭</span>
              <span>
                <strong>Where do you want to start?</strong>
                <small>Choose a guided learning path.</small>
              </span>
              <span className="learn-explore-chevron">{openPath ? "▾" : "▸"}</span>
            </button>

            {openPath ? (
              <div className="learn-explore-path-list">
                {LEARNING_PATHS.map((path) => {
                  const modules = LEARNING_MODULES.filter((module) => module.path === path.id);
                  const expanded = openPath === path.id;
                  return (
                    <div className="learn-explore-path" key={path.id}>
                      <button
                        type="button"
                        className="learn-explore-path-button"
                        onClick={() => setOpenPath((current) => current === path.id ? "" : path.id)}
                        aria-expanded={expanded}
                      >
                        <span>{expanded ? "▾" : "▸"}</span>
                        <strong>{path.title}</strong>
                        <small>{String(modules.length).padStart(2, "0")}</small>
                      </button>

                      {expanded ? (
                        <div className="learn-explore-module-list">
                          {modules.map((module) => (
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
          </div>
        </div>
      ) : null}
    </div>
  );
}
