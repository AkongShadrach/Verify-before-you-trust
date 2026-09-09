"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";

const accents: Record<string, string> = {
  blue: "#0b4f71",
  gold: "#b87900",
  green: "#177245",
  purple: "#6b4aa1",
  red: "#a93535",
  orange: "#c85f00",
  indigo: "#5145a8",
  cyan: "#1686a8",
  pink: "#b63869",
};

const dashboardCards: Record<string, string> = {
  "secure-accounts": "/secure-accounts",
  knowledge: "/knowledge",
  assessment: "/assessment",
  analyzer: "/analyzer",
  simulations: "/simulations",
  emergency: "/emergency",
  assistant: "/assistant",
  consultancy: "/consultancy",
  settings: "/security-hub/settings",
};

const themes: Record<
  string,
  {
    background: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    muted: string;
    border: string;
    input: string;
    hover: string;
    shadow: string;
  }
> = {
  light: {
    background: "#f5f7fa",
    surface: "#ffffff",
    surfaceAlt: "#f8fafc",
    text: "#17212b",
    muted: "#64727d",
    border: "#d9e2e8",
    input: "#ffffff",
    hover: "#f1f6f9",
    shadow: "0 12px 30px rgba(11, 61, 92, 0.07)",
  },

  dark: {
    background: "#111a20",
    surface: "#18242c",
    surfaceAlt: "#1d2b34",
    text: "#edf2f4",
    muted: "#aebdc5",
    border: "#344650",
    input: "#18242c",
    hover: "#22343e",
    shadow: "0 12px 30px rgba(0, 0, 0, 0.28)",
  },

  midnight: {
    background: "#070d16",
    surface: "#0d1622",
    surfaceAlt: "#121e2d",
    text: "#eef5ff",
    muted: "#9eafc2",
    border: "#26384b",
    input: "#0d1622",
    hover: "#172638",
    shadow: "0 16px 40px rgba(0, 0, 0, 0.42)",
  },

  slate: {
    background: "#1b2229",
    surface: "#252e37",
    surfaceAlt: "#303b45",
    text: "#eef2f5",
    muted: "#b2bcc4",
    border: "#46535e",
    input: "#252e37",
    hover: "#35424d",
    shadow: "0 14px 35px rgba(0, 0, 0, 0.3)",
  },

  warm: {
    background: "#f5f0e7",
    surface: "#fffaf1",
    surfaceAlt: "#f8f1e4",
    text: "#302a23",
    muted: "#756b60",
    border: "#ddd1bf",
    input: "#fffdf8",
    hover: "#f1e7d7",
    shadow: "0 12px 30px rgba(86, 66, 38, 0.08)",
  },

  "high-contrast": {
    background: "#000000",
    surface: "#ffffff",
    surfaceAlt: "#eeeeee",
    text: "#000000",
    muted: "#222222",
    border: "#000000",
    input: "#ffffff",
    hover: "#e5e5e5",
    shadow: "0 0 0 2px #000000",
  },
};

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function apply(
  themeName: string,
  accent: string,
  layout: string,
  visibility: Record<string, boolean> = {}
) {
  const root = document.documentElement;

  const resolvedTheme =
    themeName === "system" ? getSystemTheme() : themeName;

  const theme = themes[resolvedTheme] ?? themes.light;
  const accentValue = accents[accent] ?? accents.blue;

  root.dataset.theme = themeName;
  root.dataset.resolvedTheme = resolvedTheme;
  root.dataset.layout = layout || "comfortable";

  root.style.setProperty("--user-accent", accentValue);
  root.style.setProperty("--blue2", accentValue);

  root.style.setProperty("--theme-background", theme.background);
  root.style.setProperty("--theme-surface", theme.surface);
  root.style.setProperty("--theme-surface-alt", theme.surfaceAlt);
  root.style.setProperty("--theme-text", theme.text);
  root.style.setProperty("--theme-muted", theme.muted);
  root.style.setProperty("--theme-border", theme.border);
  root.style.setProperty("--theme-input", theme.input);
  root.style.setProperty("--theme-hover", theme.hover);
  root.style.setProperty("--theme-shadow", theme.shadow);

  Object.entries(dashboardCards).forEach(([key, href]) => {
    document
      .querySelectorAll<HTMLAnchorElement>(
        `.security-tool-card[href="${href}"]`
      )
      .forEach((element) => {
        element.hidden = visibility[key] === false;
      });
  });

  localStorage.setItem(
    "vbt-appearance",
    JSON.stringify({
      theme: themeName,
      accent_color: accent,
      layout,
    })
  );
}

export default function SecurityHubPreferencesSync() {
  useEffect(() => {
    let mounted = true;
    const supabase = createClient();

    function applyCached() {
      const cached = localStorage.getItem("vbt-appearance");

      if (!cached) return;

      try {
        const value = JSON.parse(cached);

        apply(
          value.theme ?? "system",
          value.accent_color ?? "blue",
          value.layout ?? "comfortable"
        );
      } catch {
        // Ignore malformed cache
      }
    }

    async function load() {
      const { data } = await supabase.auth.getUser();

      if (!mounted || !data.user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("preferences")
        .eq("id", data.user.id)
        .maybeSingle();

      if (!mounted || !profile) return;

      const preferences = (profile.preferences ?? {}) as Record<
        string,
        unknown
      >;

      apply(
        typeof preferences.theme === "string"
          ? preferences.theme
          : "system",

        typeof preferences.accent_color === "string"
          ? preferences.accent_color
          : "blue",

        typeof preferences.layout === "string"
          ? preferences.layout
          : "comfortable",

        (preferences.card_visibility ?? {}) as Record<string, boolean>
      );
    }

    function handleChanged() {
      void load();
    }

    function handleSystemThemeChange() {
      const cached = localStorage.getItem("vbt-appearance");

      if (!cached) return;

      try {
        const value = JSON.parse(cached);

        if (value.theme === "system") {
          apply(
            "system",
            value.accent_color ?? "blue",
            value.layout ?? "comfortable"
          );
        }
      } catch {
        // Ignore malformed cache
      }
    }

    const media = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    applyCached();
    void load();

    media.addEventListener("change", handleSystemThemeChange);
    window.addEventListener(
      "vbt-preferences-changed",
      handleChanged
    );

    return () => {
      mounted = false;

      media.removeEventListener(
        "change",
        handleSystemThemeChange
      );

      window.removeEventListener(
        "vbt-preferences-changed",
        handleChanged
      );
    };
  }, []);

  return null;
}