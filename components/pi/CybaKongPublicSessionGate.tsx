"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

function isEntryPath(pathname: string) {
  return pathname === "/" || pathname === "/pi";
}

export default function CybaKongPublicSessionGate({
  children,
  enabled,
}: {
  children: ReactNode;
  enabled: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const shouldCheck = enabled && isEntryPath(pathname);
  const [state, setState] = useState<"checking" | "ready" | "error">(
    shouldCheck ? "checking" : "ready"
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!shouldCheck) {
      setState("ready");
      return;
    }

    let active = true;
    setState("checking");

    fetch("/api/cybakong/session", {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin",
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!active) return;
        if (response.ok && data.authenticated && data.user?.uid) {
          router.replace("/cybakong/dashboard");
          return;
        }
        if (response.status === 401 || !response.ok) {
          if (response.status === 401) {
            setState("ready");
            return;
          }
          throw new Error(data.error || "Your CybaKong session could not be checked.");
        }
        setState("ready");
      })
      .catch(() => {
        if (active) setState("error");
      });

    return () => {
      active = false;
    };
  }, [shouldCheck, pathname, router, attempt]);

  if (!shouldCheck || state === "ready") return <>{children}</>;

  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Restoring your CybaKong session"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483000,
        width: "100%",
        height: "100vh",
        height: "100dvh",
        minHeight: "100svh",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 18,
        padding: 24,
        overflow: "hidden",
        background: "#061722",
        color: "#F4F8FA",
        textAlign: "center",
      }}
    >
      <style>{`@keyframes cybakong-session-progress { 0% { transform: translateX(-110%); } 100% { transform: translateX(260%); } }`}</style>
      <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.2em", color: "#D6AE55" }}>
        CYBAKONG
      </div>
      {state === "checking" ? (
        <>
          <div style={{ maxWidth: 520, fontSize: 25, lineHeight: 1.35, fontWeight: 800 }}>
            Restoring your CybaKong session
          </div>
          <div style={{ width: "min(280px, 78vw)", height: 5, borderRadius: 99, background: "#263B56", overflow: "hidden" }}>
            <div style={{ width: "38%", height: "100%", borderRadius: 99, background: "#D6AE55", animation: "cybakong-session-progress 1.35s ease-in-out infinite" }} />
          </div>
        </>
      ) : (
        <>
          <div style={{ maxWidth: 420, fontSize: 17, lineHeight: 1.6 }}>
            We could not check your session. Please try again.
          </div>
          <button
            type="button"
            onClick={() => setAttempt((value) => value + 1)}
            style={{
              border: 0,
              borderRadius: 12,
              padding: "12px 20px",
              background: "#55C7BC",
              color: "#061722",
              fontWeight: 800,
            }}
          >
            Try again
          </button>
        </>
      )}
    </main>
  );
}
