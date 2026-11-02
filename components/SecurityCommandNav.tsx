"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useId, useState } from "react";
import { Brain, ChevronDown, ChevronUp, LayoutDashboard, Target, Trophy, UserRound } from "lucide-react";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";

type ActiveView = "hub" | "profile" | "assessment" | "practical" | "missions" | "competition";

const items = [
  { key: "hub" as const, label: "Security Hub", href: "/security-hub", icon: LayoutDashboard },
  { key: "profile" as const, label: "Profile", href: "/security-hub/profile", icon: UserRound },
  { key: "assessment" as const, label: "Assessment", href: "/security-hub/assessment", icon: Brain },
  { key: "competition" as const, label: "Competition", href: "/competition", icon: Trophy },
  { key: "practical" as const, label: "Practical", href: "/security-hub/practical", icon: Target },
  { key: "missions" as const, label: "Adventure", href: "/missions", icon: Trophy },
];

export default function SecurityCommandNav({ active, utility, context = "security-hub" }: { active: ActiveView; utility?: ReactNode; context?: "security-hub" | "competition" }) {
  const [expanded, setExpanded] = useState(true);
  const linksId = useId();

  return (
    <nav
      className={`security-command-nav${context === "competition" ? " is-competition" : ""}${expanded ? " is-expanded" : " is-collapsed"}`}
      aria-label="Security command center"
    >
      <button
        type="button"
        className="security-command-nav-toggle"
        aria-label={expanded ? "Hide Security Hub navigation" : "Show Security Hub navigation"}
        aria-expanded={expanded}
        aria-controls={linksId}
        onClick={() => setExpanded((current) => !current)}
      >
        {expanded ? <ChevronUp size={21} strokeWidth={2.7} /> : <ChevronDown size={21} strokeWidth={2.7} />}
      </button>

      <div id={linksId} className="security-command-nav-inner" hidden={!expanded}>
        {items.map(({ key, label, href, icon: Icon }) => (
          <Link key={key} href={href} className={active === key ? "active" : ""} aria-current={active === key ? "page" : undefined}>
            {key === "missions" ? <span className="security-command-nav-icon security-command-nav-icon-missions security-command-nav-swords" aria-hidden="true">⚔️</span> : <Icon className={`security-command-nav-icon security-command-nav-icon-${key}`} size={22} strokeWidth={2.25} aria-hidden="true" />}
            <span>{label}</span>
          </Link>
        ))}
      </div>
      <div className="security-command-nav-utility-row">
        {utility && <div className="security-command-nav-utility-content">{utility}</div>}
        <SecurityHubAccountBar placement="inline" />
      </div>
    </nav>
  );
}
