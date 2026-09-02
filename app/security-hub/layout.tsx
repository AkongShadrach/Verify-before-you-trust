"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SecurityHubLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const practical = pathname === "/security-hub/practical";

  return (
    <>
      <div
        style={{
          width: "min(calc(100% - 2rem), 760px)",
          margin: "1rem auto 0",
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
          href="/security-hub"
          aria-current={!practical ? "page" : undefined}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "3rem",
            padding: "0.65rem 0.8rem",
            borderRadius: "0.6rem",
            textDecoration: "none",
            fontWeight: 800,
            color: !practical ? "#0b4f71" : "#49606b",
            background: !practical ? "#ffffff" : "transparent",
            boxShadow: !practical ? "0 2px 8px rgba(11, 79, 113, 0.08)" : "none",
          }}
        >
          🧠 Assessment
        </Link>

        <Link
          href="/security-hub/practical"
          aria-current={practical ? "page" : undefined}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "3rem",
            padding: "0.65rem 0.8rem",
            borderRadius: "0.6rem",
            textDecoration: "none",
            fontWeight: 800,
            color: practical ? "#0b4f71" : "#49606b",
            background: practical ? "#ffffff" : "transparent",
            boxShadow: practical ? "0 2px 8px rgba(11, 79, 113, 0.08)" : "none",
          }}
        >
          🎯 Practical
        </Link>
      </div>

      {children}
    </>
  );
}
