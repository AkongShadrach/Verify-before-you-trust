import {
  getAcademyLesson,
  getAcademyLessonContent,
} from "@/lib/academy";

export type CoachLessonRecommendation = {
  title: string;
  reason: string;
  lessonId: string;
  moduleSlug: string;
  href: string;
};

type LessonMatch = {
  keys: string[];
  lessonId: string;
  reason: string;
};

// Explicit, reviewed intent-to-lesson map. IDs are checked against the real
// Academy curriculum and content registry before a URL is returned.
const LESSON_MATCHES: LessonMatch[] = [
  { keys: ["whatsapp is hijacked", "whatsapp was hijacked", "whatsapp hijacked", "whatsapp is hacked", "whatsapp was hacked", "whatsapp hacked", "whatsapp hijack", "whatsapp account taken", "whatsapp takeover", "account hijacked", "account hacked", "account takeover"], lessonId: "CT-A08-M30-L01", reason: "Explains how account access is compromised and what to check after suspected takeover." },
  { keys: ["whatsapp linked device", "linked devices", "unknown device", "someone linked", "unfamiliar session", "active session"], lessonId: "CT-A02-M06-L01", reason: "Shows how to review active sessions and identify unfamiliar access." },
  { keys: ["otp", "verification code", "six digit code", "authentication code", "pin stolen"], lessonId: "CT-A02-M04-L04", reason: "Explains how to protect OTPs, PINs and authentication secrets." },
  { keys: ["sim swap", "sim swapped", "phone number stolen", "number porting", "sim hijack"], lessonId: "CT-A06-M20-L02", reason: "Covers SIM-swap and mobile-number takeover risks." },
  { keys: ["recover account", "account recovery", "locked out", "cannot access account", "can't access account"], lessonId: "CT-A02-M05-L01", reason: "Guides you through protecting account recovery routes." },
  { keys: ["fake whatsapp support", "whatsapp support scam", "fake support", "customer support"], lessonId: "CT-A05-M15-L03", reason: "Helps recognise impersonated support representatives." },
  { keys: ["phishing", "suspicious message", "message link", "fake login", "phishing link"], lessonId: "CT-A05-M14-L01", reason: "Teaches how to recognise deceptive messages and phishing attempts." },
  { keys: ["lost phone", "stolen phone", "phone stolen"], lessonId: "CT-A06-M21-L01", reason: "Covers immediate risks and account protection after device loss." },
  { keys: ["password", "password reused", "password stolen"], lessonId: "CT-A02-M03-L01", reason: "Builds the foundations of safer password use." },
];

function normalise(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim();
}

/**
 * Resolve a question to a real lesson page inside the CybaKong application.
 * The model never supplies or constructs the destination URL.
 *
 * Note: contentStatus metadata is intentionally not used as an availability
 * gate. Learner-facing availability is controlled by the Academy itself;
 * some curriculum status labels are editorial/reconciliation metadata.
 */
export function resolveCoachLesson(message: string): CoachLessonRecommendation | null {
  const query = normalise(message);
  if (!query) return null;

  const match = LESSON_MATCHES
    .filter((item) => item.keys.some((key) => query.includes(normalise(key))))
    .sort((a, b) => Math.max(...b.keys.map((key) => normalise(key).length)) -
      Math.max(...a.keys.map((key) => normalise(key).length)))[0];

  if (!match) return null;

  const resolved = getAcademyLesson(match.lessonId);
  if (!resolved || !resolved.lesson.title) return null;

  const content = getAcademyLessonContent(match.lessonId);
  if (!content) return null;

  return {
    title: resolved.lesson.title,
    reason: match.reason,
    lessonId: resolved.lesson.id,
    moduleSlug: resolved.module.slug,
    href: `/cybakong/academy/${resolved.module.slug}/lessons/${resolved.lesson.id}`,
  };
}
