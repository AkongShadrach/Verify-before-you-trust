import type { CoachCapability } from "./offline-coach";

export type CoachIntent =
  | "credential-exposure"
  | "financial-loss"
  | "suspicious-link"
  | "impersonation"
  | "payment-evidence"
  | "advance-fee"
  | "account-protection"
  | "general";

export type CoachTriage = {
  intent: CoachIntent;
  recommendedCapability: CoachCapability;
  priority: "urgent" | "high" | "normal";
  nextStep: string;
};

const RULES: Array<{
  intent: CoachIntent;
  capability: CoachCapability;
  priority: CoachTriage["priority"];
  terms: string[];
  nextStep: string;
}> = [
  {
    intent: "credential-exposure",
    capability: "incident",
    priority: "urgent",
    terms: ["shared my otp", "gave my otp", "sent my password", "shared my password", "revealed my pin", "entered my password", "gave them my code"],
    nextStep: "Secure the affected account and contact the service provider through its official channel.",
  },
  {
    intent: "financial-loss",
    capability: "incident",
    priority: "urgent",
    terms: ["sent money", "transferred money", "money is gone", "paid the scammer", "debit alert", "unauthorised transaction", "unauthorized transaction"],
    nextStep: "Contact the sending bank immediately through its official channel and preserve transaction details.",
  },
  {
    intent: "suspicious-link",
    capability: "threat",
    priority: "high",
    terms: ["unexpected link", "login link", "suspicious link", "click this link", "verify my account link", "fake website"],
    nextStep: "Do not open the link; reach the organisation through its official app or independently typed address.",
  },
  {
    intent: "impersonation",
    capability: "threat",
    priority: "high",
    terms: ["pretending to be", "new number", "impersonating", "fake account", "whatsapp friend", "claiming to be my"],
    nextStep: "Verify the person's request through a separate, previously trusted contact channel.",
  },
  {
    intent: "payment-evidence",
    capability: "ask",
    priority: "high",
    terms: ["payment screenshot", "transfer screenshot", "proof of payment", "does this prove they paid", "showing a bank transfer", "payment alert screenshot"],
    nextStep: "Check your own bank or payment-provider account; a screenshot or forwarded alert is not proof that funds arrived.",
  },
  {
    intent: "advance-fee",
    capability: "threat",
    priority: "high",
    terms: ["upfront fee", "release fee", "pay to receive", "registration fee", "guaranteed profit", "recovery fee"],
    nextStep: "Do not pay to unlock a prize, return or recovery; independently verify the organisation and request.",
  },
  {
    intent: "account-protection",
    capability: "personal",
    priority: "normal",
    terms: ["protect my account", "secure my account", "strong password", "account security", "enable two-factor"],
    nextStep: "Start with a unique password, multi-factor authentication and a review of account recovery settings.",
  },
];

function normalise(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/**
 * Deterministic triage for selecting the safest next workflow.
 * This classifies the user's description only; it does not verify an event,
 * inspect an account, or assert that a person or message is fraudulent.
 */
export function classifyCoachIntent(message: string): CoachTriage {
  const text = normalise(message);
  const priorityRank: Record<CoachTriage["priority"], number> = {
    urgent: 3,
    high: 2,
    normal: 1,
  };
  const matches = RULES.filter((rule) =>
    rule.terms.some((term) => {
      const needle = normalise(term);
      return (" " + text + " ").includes(" " + needle + " ");
    }),
  ).sort((left, right) => priorityRank[right.priority] - priorityRank[left.priority]);

  const match = matches[0];

  if (!match) {
    return {
      intent: "general",
      recommendedCapability: "ask",
      priority: "normal",
      nextStep: "Pause, avoid sharing sensitive information, and verify the request independently.",
    };
  }

  return {
    intent: match.intent,
    recommendedCapability: match.capability,
    priority: match.priority,
    // Include up to one additional action at the same priority. Lower-priority
    // matches must never displace or dilute an urgent recommendation.
    nextStep: matches
      .filter((rule) => rule.priority === match.priority)
      .slice(0, 2)
      .map((rule) => rule.nextStep)
      .join(" "),
  };
}
