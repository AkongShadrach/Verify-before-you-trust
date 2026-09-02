"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import SecurityHubViewSelector from "@/components/SecurityHubViewSelector";
import DashboardCardVisibilitySettings from "@/components/DashboardCardVisibilitySettings";
import SecurityHubMfaCard from "@/components/SecurityHubMfaCard";
import SecurityHubActivityCard from "@/components/SecurityHubActivityCard";
import SecurityActivityTimeline from "@/components/SecurityActivityTimeline";
import SecurityAuthActivityTracker from "@/components/SecurityAuthActivityTracker";
import SecurityHubSettingsNav from "@/components/SecurityHubSettingsNav";

export default function SecurityHubLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isSettings = pathname === "/security-hub/settings" || pathname === "/security-hub/settings/account";

  return (
    <>
      {pathname === "/security-hub/practical" && (
        <section className="section" style={{ paddingTop: "1.25rem", paddingBottom: 0 }}>
          <SecurityHubViewSelector active="practical" />
        </section>
      )}

      {isSettings && (
        <>
          <SecurityAuthActivityTracker />
          <SecurityHubSettingsNav />
          <DashboardCardVisibilitySettings />
          <SecurityHubMfaCard />
          <SecurityHubActivityCard />
          <SecurityActivityTimeline />
        </>
      )}

      {children}
    </>
  );
}
