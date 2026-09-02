"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";

const accents: Record<string, string> = { blue: "#0b4f71", gold: "#b87900", green: "#177245", purple: "#6b4aa1", red: "#a93535" };
const dashboardCards: Record<string, string> = { "secure-accounts": "/secure-accounts", knowledge: "/knowledge", assessment: "/assessment", analyzer: "/analyzer", simulations: "/simulations", emergency: "/emergency", assistant: "/assistant", consultancy: "/consultancy", settings: "/security-hub/settings" };

function apply(theme: string, accent: string, layout: string, visibility: Record<string, boolean> = {}) {
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = theme === "dark" || (theme === "system" && systemDark);
  root.dataset.theme = dark ? "dark" : "light";
  root.dataset.layout = layout || "comfortable";
  const value = accents[accent] ?? accents.blue;
  root.style.setProperty("--user-accent", value);
  root.style.setProperty("--blue2", value);
  Object.entries(dashboardCards).forEach(([key, href]) => {
    document.querySelectorAll<HTMLAnchorElement>(`.security-tool-card[href="${href}"]`).forEach((element) => { element.hidden = visibility[key] === false; });
  });
  localStorage.setItem("vbt-appearance", JSON.stringify({ theme, accent_color: accent, layout }));
}

export default function SecurityHubPreferencesSync() {
  useEffect(() => {
    let mounted = true;
    const supabase = createClient();

    function applyCached() {
      const cached = localStorage.getItem("vbt-appearance");
      if (!cached) return;
      try { const value = JSON.parse(cached); apply(value.theme ?? "system", value.accent_color ?? "blue", value.layout ?? "comfortable"); } catch { /* ignore malformed cache */ }
    }

    async function load() {
      const { data } = await supabase.auth.getUser();
      if (!mounted || !data.user) return;
      const { data: profile } = await supabase.from("profiles").select("preferences").eq("id", data.user.id).maybeSingle();
      if (!mounted || !profile) return;
      const preferences = (profile.preferences ?? {}) as Record<string, unknown>;
      apply(typeof preferences.theme === "string" ? preferences.theme : "system", typeof preferences.accent_color === "string" ? preferences.accent_color : "blue", typeof preferences.layout === "string" ? preferences.layout : "comfortable", (preferences.card_visibility ?? {}) as Record<string, boolean>);
    }

    function handleChanged() { void load(); }
    applyCached();
    void load();
    window.addEventListener("vbt-preferences-changed", handleChanged);
    return () => { mounted = false; window.removeEventListener("vbt-preferences-changed", handleChanged); };
  }, []);

  return <style>{`
    [data-theme="dark"] body { background:#111a20; color:#edf2f4; }
    [data-theme="dark"] .header { background:rgba(17,26,32,.96); border-color:#30424c; }
    [data-theme="dark"] .card { background:#18242c; color:#edf2f4; border-color:#30424c; }
    [data-theme="dark"] .button:not(.primary) { background:#18242c; color:#edf2f4; border-color:#40545f; }
    [data-theme="dark"] .security-explore-menu { background:#18242c; border-color:#30424c; }
    [data-theme="dark"] .security-explore-link { background:#1b2a32; color:#edf2f4; border-color:#30424c; }
    [data-theme="dark"] small { color:#aebdc5; }
    [data-layout="compact"] .card { padding:1rem; }
    [data-layout="compact"] .section { padding-top:1.25rem; padding-bottom:1.25rem; }
  `}</style>;
}
