import type { CoachCapability } from "./offline-coach";

export type CoachIntent =
  | "credential-request"
  | "credential-exposure"
  | "financial-loss"
  | "suspicious-link"
  | "impersonation"
  | "account-compromise"
  | "payment-evidence"
  | "transaction-uncertain"
  | "advance-fee"
  | "account-protection"
  | "general";

export type CoachTriage = {
  intent: CoachIntent;
  recommendedCapability: CoachCapability;
  priority: "urgent" | "high" | "normal";
  rationale: string;
  nextStep: string;
};

const RULES: Array<{
  intent: CoachIntent;
  capability: CoachCapability;
  priority: CoachTriage["priority"];
  terms: string[];
  rationale: string;
  nextStep: string;
}> = [
  {
    intent: "credential-request",
    rationale: "The description suggests someone is asking for a one-time password or verification code. A legitimate support contact should not ask the learner to disclose a sign-in code in chat or over a call.",
    capability: "threat",
    priority: "high",
    terms: ["asking for my otp", "asked for my otp", "asking me for my otp", "asked me for my otp", "wants my otp", "requesting my otp", "asking for my verification code", "asked for my verification code", "asking me to send the code", "asked me to share my code", "asked for my whatsapp code"],
    nextStep: "Do not share the code. Stop engaging with the sender and verify any claimed support request through the service's official app or website.",
  },
  {
    intent: "credential-exposure",
    rationale: "The description suggests a password, PIN or verification code may have been disclosed. Such details can enable account access or authorise actions, so account protection takes priority.",
    capability: "incident",
    priority: "urgent",
    terms: ["shared my otp", "gave my otp", "sent my password", "shared my password", "revealed my pin", "entered my password", "gave them my code"],
    nextStep: "Secure the affected account and contact the service provider through its official channel.",
  },
  {
    intent: "financial-loss",
    rationale: "The description suggests money may already have left an account. Contacting the sending bank promptly is time-sensitive, although a reversal cannot be guaranteed.",
    capability: "incident",
    priority: "urgent",
    terms: ["sent money", "transferred money", "money is gone", "paid the scammer", "debit alert", "unauthorised transaction", "unauthorized transaction"],
    nextStep: "Contact the sending bank immediately through its official channel and preserve transaction details.",
  },
  {
    intent: "suspicious-link",
    rationale: "The description includes an unexpected or login-related link. Checking through the organisation's independently reached official channel avoids relying on the message itself.",
    capability: "threat",
    priority: "high",
    terms: ["unexpected link", "login link", "suspicious link", "click this link", "verify my account link", "fake website"],
    nextStep: "Do not open the link; reach the organisation through its official app or independently typed address.",
  },
  {
    intent: "account-compromise",
    rationale: "The description suggests the user may have lost control of their own account or an unauthorised person may have gained access. Recovery and containment take priority over impersonation checks.",
    capability: "incident",
    priority: "urgent",
    terms: ["my whatsapp was hijacked", "my whatsapp account was hijacked", "whatsapp account hijacked", "my whatsapp was hacked", "my whatsapp account was hacked", "whatsapp account hacked", "my account was taken over", "my whatsapp was taken over", "someone took over my whatsapp", "someone has taken over my account", "my whatsapp was stolen", "i was logged out of whatsapp", "logged out of my whatsapp", "cannot access my whatsapp", "can't access my whatsapp", "lost access to my whatsapp", "someone else is using my whatsapp"],
    nextStep: "Treat this as a possible account takeover: re-register your own phone number in the official WhatsApp app, never share the SMS registration code, and warn your contacts through another channel.",
  },
  {
    intent: "impersonation",
    rationale: "The description suggests someone may be using an unfamiliar number or identity. A separate, previously trusted contact route is a stronger check than the incoming message.",
    capability: "threat",
    priority: "high",
    terms: ["pretending to be", "new number", "impersonating", "fake account", "whatsapp friend", "claiming to be my"],
    nextStep: "Verify the person's request through a separate, previously trusted contact channel.",
  },
  {
    intent: "payment-evidence",
    rationale: "The description relies on a screenshot or forwarded payment claim. Only the receiving account or payment provider can confirm that funds have arrived.",
    capability: "ask",
    priority: "high",
    terms: ["payment screenshot", "transfer screenshot", "proof of payment", "does this prove they paid", "showing a bank transfer", "payment alert screenshot"],
    nextStep: "Check your own bank or payment-provider account; a screenshot or forwarded alert is not proof that funds arrived.",
  },
  {
    intent: "advance-fee",
    rationale: "The description includes a request for payment before a promised benefit or recovery. Upfront-fee pressure warrants pausing and independently verifying the request.",
    capability: "threat",
    priority: "high",
    terms: ["upfront fee", "release fee", "pay to receive", "registration fee", "guaranteed profit", "recovery fee"],
    nextStep: "Do not pay to unlock a prize, return or recovery; independently verify the organisation and request.",
  },
  {
    intent: "account-protection",
    rationale: "The request is about strengthening account security rather than responding to a reported loss. Basic account controls are an appropriate starting point.",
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

  const credentialExposure = matches.find((rule) => rule.intent === "credential-exposure");

  if (!credentialExposure) {
    const transactionUncertain = /\b(not sure|unsure|unclear|pending|may have|might have|cannot tell|can.t tell)\b/.test(text)
      && /\b(payment|transfer|transaction|money|debit)\b/.test(text);
    if (transactionUncertain) {
      return {
        intent: "transaction-uncertain",
        recommendedCapability: "ask",
        priority: "high",
        rationale: "The description says the transaction status is uncertain. A pending message or sender's claim does not establish whether funds left or arrived, so check the account and transaction record directly.",
        nextStep: "Open your bank or payment-provider app independently and check the transaction status and balance. If your account was debited, the status remains unclear, or you did not authorise it, contact the provider through its official channel.",
      };
    }

    const linkWasOpened = /\b(clicked|opened|visited|tapped)\b/.test(text)
      && /\b(link|url|website|page)\b/.test(text);
    if (linkWasOpened) {
      return {
        intent: "suspicious-link",
        recommendedCapability: "threat",
        priority: "high",
        rationale: "Opening a link alone does not prove that a device or account was compromised. The important distinction is whether credentials, payment details or files were involved.",
        nextStep: "Close the page and do not download anything or approve prompts. If you entered a password or payment details, secure the affected account through its official service from a trusted route; contact your bank promptly if payment details may be exposed.",
      };
    }
  }

  const describesWhatsAppTakeover = text.includes("whatsapp")
    && (/\b(hijack(?:ed|ing)?|hack(?:ed|ing)?|take(?:n)? over|stolen|compromis(?:ed|e))\b/.test(text)
      || /\b(lost access|cannot access|can t access|no longer access|logged out)\b/.test(text));
  if (!credentialExposure && describesWhatsAppTakeover) {
    return {
      intent: "account-compromise",
      recommendedCapability: "incident",
      priority: "urgent",
      rationale: "The description suggests the learner may have lost control of their own WhatsApp account. This is an account-recovery and containment situation, not merely someone impersonating them.",
      nextStep: "Treat this as a possible account takeover: re-register your own phone number in the official WhatsApp app, never share the SMS registration code, and warn your contacts through another channel.",
    };
  }

  const match = matches[0];

  if (!match) {
    return {
      intent: "general",
      recommendedCapability: "ask",
      priority: "normal",
      rationale: "There is not enough detail to identify a specific risk pattern. A cautious pause and independent verification are sensible until more is known.",
      nextStep: "Pause, avoid sharing sensitive information, and verify the request independently.",
    };
  }

  return {
    intent: match.intent,
    recommendedCapability: match.capability,
    priority: match.priority,
    rationale: matches
      .filter((rule) => rule.priority === match.priority)
      .slice(0, 2)
      .map((rule) => rule.rationale)
      .join(" "),
    // Include up to one additional action at the same priority. Lower-priority
    // matches must never displace or dilute an urgent recommendation.
    nextStep: matches
      .filter((rule) => rule.priority === match.priority)
      .slice(0, 2)
      .map((rule) => rule.nextStep)
      .join(" "),
  };
}
