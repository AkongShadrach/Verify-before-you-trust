"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import SecurityHubViewSelector from "@/components/SecurityHubViewSelector";

export default function SecurityHubLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <>
      {pathname === "/security-hub/practical" && (
        <section
          className="section"
          style={{ paddingTop: "1.25rem", paddingBottom: 0 }}
        >
          <SecurityHubViewSelector active="practical" />
        </section>
      )}
      {children}
    </>
  );
}
