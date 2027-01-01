import type { CoachLanguage, CoachResponse } from "./offline-coach";

const LANGUAGES: CoachLanguage[] = ["english", "pidgin", "yoruba", "igbo", "hausa"];
const RISKS: CoachResponse["risk"][] = ["low", "caution", "high", "unknown"];
const MODES: CoachResponse["mode"][] = ["offline-knowledge", "live-ai"];

function boundedText(value: unknown, maximum: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || text.length > maximum) return null;
  return text;
}

/** Reject model output that appears to repeat a credential or recovery secret. */
function containsSensitiveDisclosure(value: string): boolean {
  return /\\b(?:otp|one[- ]time password|verification code|security code|authentication code|pin|password|passphrase)\\s*(?:is|:|=)\\s*["']?[A-Za-z0-9!@#$%^&*_.-]{4,}/i.test(value)
    || /\\b(?:recovery phrase|seed phrase|private key|secret key)\\s*(?:is|:|=)\\s*["']?[^\\n"']{8,}/i.test(value);
}

/**
 * Validate untrusted engine output before it crosses the gateway boundary.
 * Reject malformed or overlong content rather than silently truncating it.
 */
export function validateCoachResponse(value: unknown): CoachResponse {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("CYBAKONG_AI_INVALID_ENGINE_RESPONSE");
  }

  const row = value as Record<string, unknown>;
  const title = boundedText(row.title, 160);
  const summary = boundedText(row.summary, 2400);
  const lesson = boundedText(row.lesson, 1000);
  const disclaimer = boundedText(row.disclaimer, 600);
  const responseText = [title, summary, lesson, disclaimer, ...(Array.isArray(row.steps) ? row.steps : [])]
    .filter((part): part is string => typeof part === "string")
    .join("\\n");

  if (
    containsSensitiveDisclosure(responseText) ||
    !title ||
    !summary ||
    !lesson ||
    !disclaimer ||
    !Array.isArray(row.steps) ||
    row.steps.length < 1 ||
    row.steps.length > 8 ||
    !row.steps.every((step) => boundedText(step, 500) !== null) ||
    typeof row.risk !== "string" ||
    !RISKS.includes(row.risk as CoachResponse["risk"]) ||
    typeof row.mode !== "string" ||
    !MODES.includes(row.mode as CoachResponse["mode"]) ||
    typeof row.language !== "string" ||
    !LANGUAGES.includes(row.language as CoachLanguage)
  ) {
    throw new Error("CYBAKONG_AI_INVALID_ENGINE_RESPONSE");
  }

  return {
    title,
    summary,
    steps: row.steps.map((step) => (step as string).trim()),
    lesson,
    risk: row.risk as CoachResponse["risk"],
    mode: row.mode as CoachResponse["mode"],
    language: row.language as CoachLanguage,
    disclaimer,
  };
}
