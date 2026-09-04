"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";
import { recordSecurityActivity } from "@/lib/security-activity";

export default function SecurityAuthActivityTracker() {
  useEffect(() => {
    const supabase = createClient();
    let active = true;

    async function logSignIn(userId: string) {
      if (!active) return;
      const key = `vbt-last-security-signin-${userId}`;
      const last = Number(sessionStorage.getItem(key) ?? "0");
      if (Date.now() - last < 60_000) return;
      sessionStorage.setItem(key, String(Date.now()));
      await recordSecurityActivity(supabase, userId, "login", "Signed in", {});
    }

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session?.user) return;
      if (event === "SIGNED_IN") {
        void logSignIn(session.user.id);
      } else if (event === "USER_UPDATED") {
        void recordSecurityActivity(
          supabase,
          session.user.id,
          "account_auth_updated",
          "Account authentication details updated",
          {},
        );
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  return null;
}
