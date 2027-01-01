import type { CoachCapability } from "./offline-coach";

export type CoachKnowledgeEntry = {
  id: string;
  capability: CoachCapability | "shared";
  title: string;
  keywords: string[];
  content: string;
  governance: {
    sourceKind: "internal-authored" | "official-publication" | "partner-verified";
    sourceReference: string;
    reviewStatus: "preview-only" | "production-approved" | "retired";
    reviewedAt: string | null;
    reviewedBy: string | null;
  };
};

export type CoachKnowledgeContext = {
  version: "curated-v2";
  entries: Array<Pick<CoachKnowledgeEntry, "id" | "title" | "content" | "governance">>;
};

const MAX_CONTEXT_CHARS = 2400;
const MAX_CONTEXT_ENTRIES = 3;

const PREVIEW_GOVERNANCE: CoachKnowledgeEntry["governance"] = {
  sourceKind: "internal-authored",
  sourceReference: "CybaKong internal curated guidance catalogue",
  reviewStatus: "preview-only",
  reviewedAt: null,
  reviewedBy: null,
};

/**
 * Curated, version-controlled safety guidance. This catalogue contains no
 * user records, account identifiers, conversation history, or live threat data.
 */
const KNOWLEDGE: CoachKnowledgeEntry[] = [
  {
    governance: PREVIEW_GOVERNANCE,
    id: "shared-independent-verification",
    capability: "shared",
    title: "Independent verification",
    keywords: ["verify", "urgent", "request", "sender", "identity", "trust"],
    content: "Verify unexpected requests through a separate channel you already trust. Do not use phone numbers, links, or contact details supplied in the suspicious message. A familiar name, logo, profile photo, or caller ID is not proof of identity.",
  },
  {
    governance: PREVIEW_GOVERNANCE,
    id: "threat-payment-pressure",
    capability: "threat",
    title: "Payment pressure and advance-fee warning signs",
    keywords: ["payment", "fee", "prize", "grant", "investment", "profit", "transfer", "money"],
    content: "Pressure to pay quickly, guaranteed returns, unexpected prizes, and fees to release money are warning signs. They are indicators, not proof by themselves. Pause, independently verify the organisation, and do not pay a recovery agent an upfront fee.",
  },
  {
    governance: PREVIEW_GOVERNANCE,
    id: "threat-link-safety",
    capability: "threat",
    title: "Unexpected link safety",
    keywords: ["link", "url", "website", "login", "click", "phishing"],
    content: "Visible link text may differ from its destination. Avoid opening unexpected links or entering credentials from message links. Visit the service through its official app or by typing an independently known address. A text-only review cannot certify that a website is safe.",
  },
  {
    governance: PREVIEW_GOVERNANCE,
    id: "personal-account-protection",
    capability: "personal",
    title: "Account protection basics",
    keywords: ["password", "account", "authentication", "otp", "pin", "security"],
    content: "Use unique passwords for important accounts, enable multi-factor authentication, keep recovery options current, and never share OTPs or PINs. If credentials may have been exposed, change them through the official service from a trusted device.",
  },
  {
    governance: PREVIEW_GOVERNANCE,
    id: "learn-social-engineering",
    capability: "learn",
    title: "Social engineering fundamentals",
    keywords: ["social", "engineering", "impersonation", "whatsapp", "relative", "friend", "urgency"],
    content: "Social engineering uses trust, urgency, fear, or curiosity to influence a person. Verify requests for money or codes through a previously known contact route. Do not rely only on a profile photo, display name, or voice note.",
  },
  {
    governance: PREVIEW_GOVERNANCE,
    id: "incident-first-response",
    capability: "incident",
    title: "Incident first response",
    keywords: ["incident", "stolen", "lost", "compromised", "clicked", "installed", "scammed", "sent"],
    content: "Stop interacting with the suspicious source. Contact the affected bank or service through an independently verified official channel if money or account access is at risk. Preserve relevant messages, screenshots, dates, and transaction references. Do not promise or assume recovery.",
  },
  {
    governance: PREVIEW_GOVERNANCE,
    id: "language-plain-communication",
    capability: "language",
    title: "Clear and respectful communication",
    keywords: ["explain", "translate", "meaning", "language", "pidgin", "yoruba", "igbo", "hausa"],
    content: "Explain digital-safety terms in plain, respectful language. Preserve the meaning of warnings and instructions when translating. If a local expression is uncertain, say so rather than inventing a translation.",
  },
  {
    governance: PREVIEW_GOVERNANCE,
    id: "ask-evidence-limits",
    capability: "ask",
    title: "Evidence and certainty limits",
    keywords: ["evidence", "proof", "real", "genuine", "safe", "confirm", "legitimate"],
    content: "Separate what the user actually supplied from possible explanations and confirmed facts. A screenshot, message, alert, or logo alone cannot prove a payment, identity, or transaction. State what remains unknown and suggest a safe independent check.",
  },
];

function keywordMatches(message: string, keyword: string): boolean {
  // Catalogue keywords are controlled, plain-text terms. Match whole words and
  // common English plurals without treating substrings as evidence.
  return new RegExp("(^|[^a-z0-9])" + keyword + "(s|es)?($|[^a-z0-9])", "i").test(message);
}

function scoreEntry(entry: CoachKnowledgeEntry, capability: CoachCapability, message: string): number {
  if (entry.capability !== "shared" && entry.capability !== capability) return 0;
  const matches = entry.keywords.reduce((score, keyword) => {
    return score + (keywordMatches(message, keyword) ? 1 : 0);
  }, 0);
  return matches + (entry.capability === capability ? 1 : 0);
}");
  // Match whole words and common English plurals; avoid substring false positives
  // such as "fee" inside "coffee" or "link" inside "blink".
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:s|es)?(?:$|[^a-z0-9])`, "i").test(message);
}

function scoreEntry(entry: CoachKnowledgeEntry, capability: CoachCapability, message: string): number {
  if (entry.capability !== "shared" && entry.capability !== capability) return 0;
  const matches = entry.keywords.reduce((score, keyword) => {
    return score + (keywordMatches(message, keyword) ? 1 : 0);
  }, 0);
  return matches + (entry.capability === capability ? 1 : 0);
}

export type CoachKnowledgeReleaseTarget = "preview" | "production";

/** Production is the default release boundary in a production runtime. */
export function getCoachKnowledgeReleaseTarget(): CoachKnowledgeReleaseTarget {
  const environment: Record<string, string | undefined> = typeof process !== "undefined" ? process.env : {};
  if (environment.VERCEL_ENV) return environment.VERCEL_ENV === "production" ? "production" : "preview";
  return environment.NODE_ENV === "production" ? "production" : "preview";
}

function isProductionApproved(entry: CoachKnowledgeEntry): boolean {
  return entry.governance.reviewStatus === "production-approved"
    && typeof entry.governance.reviewedAt === "string"
    && Number.isFinite(Date.parse(entry.governance.reviewedAt))
    && typeof entry.governance.reviewedBy === "string"
    && entry.governance.reviewedBy.trim().length > 0
    && typeof entry.governance.sourceReference === "string"
    && entry.governance.sourceReference.trim().length > 0;
}

function isAvailableForTarget(entry: CoachKnowledgeEntry, target: CoachKnowledgeReleaseTarget): boolean {
  if (entry.governance.reviewStatus === "retired") return false;
  if (target === "production") return isProductionApproved(entry);
  return entry.governance.reviewStatus === "preview-only" || isProductionApproved(entry);
}

/** Selects a small, capability-scoped set from the curated local catalogue. */
export function retrieveCoachKnowledge(
  input: { capability: CoachCapability; message: string; releaseTarget?: CoachKnowledgeReleaseTarget },
  releaseTarget: CoachKnowledgeReleaseTarget = input.releaseTarget ?? getCoachKnowledgeReleaseTarget(),
): CoachKnowledgeContext {
  const eligible = KNOWLEDGE.filter((entry) => isAvailableForTarget(entry, releaseTarget));
  const message = input.message.toLowerCase();
  const shared = eligible.find((entry) => entry.id === "shared-independent-verification");
  if (!shared) return { version: "curated-v2", entries: [] };
  const ranked = eligible
    .filter((entry) => entry.id !== shared.id)
    .map((entry) => ({ entry, score: scoreEntry(entry, input.capability, message) }))
    .filter(({ score }) => score > 1)
    .sort((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id));

  const selected = [shared, ...ranked.slice(0, MAX_CONTEXT_ENTRIES - 1).map(({ entry }) => entry)];
  const entries: CoachKnowledgeContext["entries"] = [];
  let used = 0;

  for (const entry of selected) {
    const candidate = { id: entry.id, title: entry.title, content: entry.content, governance: entry.governance };
    const size = JSON.stringify(candidate).length;
    if (used + size > MAX_CONTEXT_CHARS) continue;
    entries.push(candidate);
    used += size;
  }

  return { version: "curated-v2", entries };
}
