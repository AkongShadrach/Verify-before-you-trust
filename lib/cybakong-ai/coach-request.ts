import { resolveCoachCapability } from "./capability-router";
import type { CoachLanguage } from "./offline-coach";

const allowedLanguages: CoachLanguage[] = ["english", "pidgin", "yoruba", "igbo", "hausa"];

export type ValidatedCoachRequest = {
  capability: NonNullable<ReturnType<typeof resolveCoachCapability>>["capability"];
  language: CoachLanguage;
  message: string;
  conversationHistory: string[];
};

export type CoachRequestValidation =
  | { ok: true; value: ValidatedCoachRequest }
  | { ok: false; error: string };

export function validateCoachRequest(value: unknown): CoachRequestValidation {
  const record = value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
  const acceptedFields = new Set(["capability", "language", "message", "conversationHistory"]);
  if (Object.keys(record).some((key) => !acceptedFields.has(key))) {
    return { ok: false, error: "The request contains unsupported fields." };
  }

  const route = resolveCoachCapability(record.capability);
  if (!route) return { ok: false, error: "Choose a valid Coach capability." };

  if (typeof record.message !== "string" || record.message.trim().length < 3 || record.message.length > 3000) {
    return { ok: false, error: "Enter a question or describe what happened (3–3,000 characters)." };
  }

  if (record.conversationHistory !== undefined && (!Array.isArray(record.conversationHistory) || record.conversationHistory.length > 8 || record.conversationHistory.some((item) => typeof item !== "string" || item.length > 3000))) {\n    return { ok: false, error: "Conversation context is invalid or too long." };\n  }\n\n  if (!allowedLanguages.includes(record.language as CoachLanguage)) {
    return { ok: false, error: "Choose a supported Coach language." };
  }

  return {
    ok: true,
    value: {
      capability: route.capability,
      message: record.message.slice(0, 3000),
      language: record.language as CoachLanguage,\n      conversationHistory: Array.isArray(record.conversationHistory) ? record.conversationHistory.map((item) => item.trim()).filter(Boolean).slice(-8) : [],
    },
  };
}
