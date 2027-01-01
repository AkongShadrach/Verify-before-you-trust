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
  const labels = [
    "one-time password",
    "one time password",
    "verification code",
    "security code",
    "authentication code",
    "recovery phrase",
    "seed phrase",
    "private key",
    "secret key",
    "passphrase",
    "password",
    "otp",
    "pin",
  ];

  const text = value.toLowerCase();
  for (const label of labels) {
    let fromIndex = 0;
    while (fromIndex < text.length) {
      const index = text.indexOf(label, fromIndex);
      if (index === -1) break;
      fromIndex = index + label.length;

      const before = index === 0 ? "" : text[index - 1];
      const afterLabel = text.slice(fromIndex);
      if (/[a-z0-9]/.test(before) || /^[a-z0-9]/.test(afterLabel)) continue;

      const separator = afterLabel.match(/^\s*(?:is\b|:|=)\s*/);
      if (!separator) continue;

      // Only reject a value that looks like an actual secret token. The old
      // broad check treated ordinary teaching phrases ("An OTP is a temporary
      // key") as leaked credentials and rejected safe Coach responses.
      const valueText = afterLabel.slice(separator[0].length).trim();
      const quoted = valueText.match(/^["']([^"']{4,128})["']/);
      const token = valueText.match(/^([A-Za-z0-9!@#$%^&*_.-]{4,64})(?=\s|[.,;!?]|$)/);
      const candidate = (quoted?.[1] ?? token?.[1] ?? "").replace(/[.,;!?]+$/, "");
      const recoveryPhrase = (label === "recovery phrase" || label === "seed phrase")
        && /^[a-z]+(?:\s+[a-z]+){3,}$/i.test(valueText.replace(/[.!?]+$/, "").trim());
      const looksLikeSecret = /^\d{4,8}$/.test(candidate)
        || (candidate.length >= 8 && /[a-z]/i.test(candidate) && /\d/.test(candidate))
        || recoveryPhrase;
      if (looksLikeSecret) return true;
    }
  }
  return false;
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
    .join("\n");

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
