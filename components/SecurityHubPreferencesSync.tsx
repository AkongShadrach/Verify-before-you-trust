"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";

const accents: Record<string, string> = {
  blue: "#0b4f71",
  gold: "#b87900",
  green: "#177245",
  purple: "#6b4aa1",
  red: "#a93535",
};

function apply(theme: string, accent: string, layout: string) {
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = theme === "dark" || (theme === "system" && systemDark);
  root.dataset.theme = dark ? "dark" : "light";
  root.dataset.layout = layout || "comfortable";
  root.style.setProperty("--user-accent", accents[accent] ?? accents.blue);
}

export default function SecurityHubPreferencesSync() {
  useEffect(() => {
    let mounted = true;
    const supabase = createClient();

    const cached = localStorage.getItem("vbt-appearance");
    if (cached) {
      try {
        const value = JSON.parse(cached);
        apply(value.theme ?? "system", value.accent_color ?? "blue", value.layout ?? "comfortable");
      } catch {
        // Ignore malformed local preference cache.
      }
    }

    async function load() {
      const { data } = await supabase.auth.getUser();
      if (!mounted || !data.user) return;

      const { data: preferences } = await supabase
        .from("user_preferences")
        .select("theme, accent_color, layout")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (!mounted || !preferences) return;
      apply(preferences.theme, preferences.accent_color, preferences.layout);
      localStorage.setItem("vbt-appearance", JSON.stringify(preferences));
    }

    void load();
    return () => { mounted = false; };
  }, []);

  return null;
}
