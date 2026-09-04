"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";

const ANALYZER_PATH = "/analyzer";
const ANALYSIS_BUTTON_LABEL = "Analyze message";

export default function ScamAnalysisUsageTracker() {
  useEffect(() => {
    if (window.location.pathname !== ANALYZER_PATH) return;

    const supabase = createClient();
    let lastRecordedAt = 0;

    async function recordAnalysis() {
      const textarea = document.querySelector<HTMLTextAreaElement>(
        ".analyzer-input-section textarea"
      );
      const text = textarea?.value?.trim();

      if (!text || Date.now() - lastRecordedAt < 1500) return;
      lastRecordedAt = Date.now();

      const { data } = await supabase.auth.getUser();
      const userId = data.user?.id ?? null;

      // Record only usage metadata. The submitted message itself is never
      // stored here, protecting users from accidentally persisting secrets.
      const { error } = await supabase.from("scam_analyses").insert({
        user_id: userId,
        channel: "web",
        input_type: "message",
        risk_level: "unknown",
        confidence: null,
        sanitized_text: null,
        red_flags: [],
        recommendations: [],
        normalized_indicators: [],
        recommended_actions: [],
      });

      if (error) {
        console.error("Scam analysis usage tracking error:", error);
      }
    }

    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const button = target?.closest<HTMLButtonElement>("button");
      if (!button || button.textContent?.trim() !== ANALYSIS_BUTTON_LABEL) return;
      void recordAnalysis();
    }

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  return null;
}
