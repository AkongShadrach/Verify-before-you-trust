"use client";

import Link from "next/link";
import { Brain, Target } from "lucide-react";

export default function SecurityHubViewSelector({
  active,
}: {
  active: "assessment" | "practical" | "home";
}) {
  return (
    <div
      style={{
        width: "min(calc(100% - 2rem), 760px)",
        margin: "0 auto 1.25rem",
        padding: "0.3rem",
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "0.3rem",
        background: "#eef4f6",
        border: "1px solid #d9e2e7",
        borderRadius: "0.8rem",
      }}
      aria-label="Security Health views"
    >
      <Link
        href="/security-hub/assessment"
        aria-current={active === "assessment" ? "page" : undefined}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.45rem",
          minHeight: "3rem",
          padding: "0.65rem 0.8rem",
          borderRadius: "0.6rem",
          textDecoration: "none",
          fontWeight: 800,
          color: active === "assessment" ? "#0b4f71" : "#49606b",
          background: active === "assessment" ? "#ffffff" : "transparent",
          boxShadow:
            active === "assessment"
              ? "0 2px 8px rgba(11, 79, 113, 0.08)"
              : "none",
        }}
      >
        <Brain size={18} strokeWidth={2.2} aria-hidden="true" />
        Assessment
      </Link>

      <Link
        href="/security-hub/practical"
        aria-current={active === "practical" ? "page" : undefined}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.45rem",
          minHeight: "3rem",
          padding: "0.65rem 0.8rem",
          borderRadius: "0.6rem",
          textDecoration: "none",
          fontWeight: 800,
          color: active === "practical" ? "#0b4f71" : "#49606b",
          background: active === "practical" ? "#ffffff" : "transparent",
          boxShadow:
            active === "practical"
              ? "0 2px 8px rgba(11, 79, 113, 0.08)"
              : "none",
        }}
      >
        <Target size={18} strokeWidth={2.2} aria-hidden="true" />
        Practical
      </Link>
    </div>
  );
}
