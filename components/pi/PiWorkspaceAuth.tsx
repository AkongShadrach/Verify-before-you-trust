"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

type GateState = "checking" | "allowed" | "redirecting" | "error";

const RETURN_PATH_KEY = "cybertrust_pi_return_path";
const SIGNED_OUT_KEY = "cybertrust_pi_explicitly_signed_out";

export default function PiWorkspaceAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<GateState>("checking");
  const [retry, setRetry] = useState(0);
  const isPublicHost = typeof window !== "undefined" && (window.location.hostname.endsWith(".vercel.app") || window.location.hostname === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase());

  useEffect(() => {
    let active = true;

    async function verifySession() {
      if (isPublicHost) {
        try {
          const bootstrap = await fetch("/api/cybakong/session", {
            method: "POST",
            cache: "no-store",
            credentials: "same-origin",
            headers: { Accept: "application/json" },
          });
          if (!bootstrap.ok) {
            if (!active) return;
            setState("redirecting");
            const next = pathname + window.location.search;
            router.replace("/login?next=" + encodeURIComponent(next));
            return;
          }
        } catch {
          if (!active) return;
          setState("error");
          return;
        }
      }

      try {
        if (!isPublicHost && window.localStorage.getItem(SIGNED_OUT_KEY) === "1") {
          if (!active) return;
          setState("redirecting");
          router.replace(isPublicHost ? "/login?next=" + encodeURIComponent(pathname + window.location.search) : "/pi");
          return;
        }
      } catch {
        // Fall back to the server-side signed-out cookie.
      }

      try {
        const response = await fetch("/api/pi/auth", {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
          headers: { Accept: "application/json" },
        });
        const data = await response.json().catch(() => ({}));

        // A transient API/database failure is not proof that the user has
        // signed out. Keep the requested route and offer a retry instead.
        if (!response.ok) {
          if (!active) return;
          setState("error");
          return;
        }

        if (!data.authenticated || !data.user?.uid) {
          if (!active) return;
          setState("redirecting");
          router.replace(isPublicHost ? "/login?next=" + encodeURIComponent(pathname + window.location.search) : "/pi");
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
        setState("error");
      }
    }

    void verifySession();
    return () => { active = false; };
  }, [router, retry, isPublicHost, pathname]);

  // Remember the exact protected page so the Pi Browser can restore it if its
  // refresh control reopens the app at the registered entry URL.
  useEffect(() => {
    if (state !== "allowed" || !pathname.startsWith("/pi/dashboard")) return;
    const returnPath = pathname + window.location.search + window.location.hash;
    try {
      window.sessionStorage.setItem(RETURN_PATH_KEY, returnPath);
    } catch {
      // The persistent return-path cookie below remains the primary fallback.
    }
    // Pi Browser can reopen the registered app entry URL after refresh. Keep
    // the last workspace destination in a non-sensitive, same-site cookie so
    // the server can restore it before rendering the public landing page.
    const encodedReturnPath = btoa(Array.from(new TextEncoder().encode(returnPath), (byte) => String.fromCharCode(byte)).join(""))
          .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    document.cookie = `${RETURN_PATH_KEY}=${encodedReturnPath}; Path=/; Max-Age=604800; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
  }, [pathname, state]);

  if (state !== "allowed") {
    return (
      <main className="ct-dashboard-loading" role="status" aria-live="polite">
        <div className="ct-loading-mark"><Image src="/cybertrust-shield-v2.webp" alt="CybaKong" width={88} height={88} priority /></div>
        <p>
          {state === "checking"
            ? "Checking your CybaKong session…"
            : state === "error"
              ? "We could not verify your session because of a temporary connection problem. Your page has been preserved."
              : "Returning to CybaKong…"}
        </p>
        {state === "error" && (
          <button type="button" className="pi-signin-button" onClick={() => { setState("checking"); setRetry((value) => value + 1); }}>
            Try again
          </button>
        )}
      </main>
    );
  }

  return <>{children}</>;
}
