"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

type GateState = "checking" | "allowed" | "redirecting";

export default function PiWorkspaceAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<GateState>("checking");

  useEffect(() => {
    let active = true;

    async function verifySession() {
      try {
        const response = await fetch("/api/pi/auth", {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
          headers: { Accept: "application/json" },
        });
        const data = await response.json().catch(() => ({}));

        if (!response.ok || !data.authenticated || !data.user?.uid) {
          if (!active) return;
          setState("redirecting");
          router.replace("/");
          return;
        }

        if (!data.profile?.onboardingComplete) {
          if (!active) return;
          setState("redirecting");
          router.replace("/pi/onboarding");
          return;
        }

        if (active) setState("allowed");
      } catch {
        if (!active) return;
        setState("redirecting");
        router.replace("/");
      }
    }

    void verifySession();
    return () => { active = false; };
  }, [router]);

  if (state !== "allowed") {
    return (
      <main className="ct-dashboard-loading" role="status" aria-live="polite">
        <div className="ct-loading-mark">C</div>
        <p>{state === "checking" ? "Securing your CyberTrust session…" : "Returning to CyberTrust…"}</p>
      </main>
    );
  }

  return <>{children}</>;
}
