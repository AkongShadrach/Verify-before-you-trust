"use client";

import Link from "next/link";
import { Brain, LayoutDashboard, Target, Trophy, UserRound } from "lucide-react";
import NotificationBell from "@/components/NotificationBell";

type ActiveView = "hub" | "profile" | "assessment" | "practical" | "missions" | "competition";

const items = [
  { key: "hub" as const, label: "Security Hub", href: "/security-hub", icon: LayoutDashboard },
  { key: "profile" as const, label: "Profile", href: "/security-hub/profile", icon: UserRound },
  { key: "assessment" as const, label: "Assessment", href: "/security-hub/assessment", icon: Brain },
  { key: "competition" as const, label: "Competition", href: "/competition", icon: Trophy },
  { key: "practical" as const, label: "Practical", href: "/security-hub/practical", icon: Target },
  { key: "missions" as const, label: "Adventure", href: "/missions", icon: Trophy },
];

export default function SecurityCommandNav({ active }: { active: ActiveView }) {
  return (
    <nav className="security-command-nav" aria-label="Security command center">
      <div className="security-command-nav-inner">
        {items.map(({ key, label, href, icon: Icon }) => (
          <Link key={key} href={href} className={active === key ? "active" : ""} aria-current={active === key ? "page" : undefined}>
            {key === "missions" ? <span className="security-command-nav-icon security-command-nav-icon-missions security-command-nav-swords" aria-hidden="true">⚔️</span> : <Icon className={`security-command-nav-icon security-command-nav-icon-${key}`} size={22} strokeWidth={2.25} aria-hidden="true" />}
            <span>{label}</span>
          </Link>
        ))}
        <NotificationBell />
      </div>
    </nav>
  );
}
