export type CoachConversationAssessment = {
  id: "romance-advance-fee";
  matchedSignals: string[];
  confidence: "developing" | "strong";
  title: string;
  summary: string;
  steps: string[];
} | null;

const SIGNALS: Array<{ id: string; terms: string[] }> = [
  { id: "overseas-work-or-identity", terms: ["abroad", "overseas", "deployed", "offshore", "foreign country", "working outside nigeria", "working in another country", "international project"] },
  { id: "relationship-or-trust-building", terms: ["relationship", "dating", "love", "marry", "marriage", "fiance", "fiancé", "girlfriend", "boyfriend", "family", "trust", "partner"] },
  { id: "emergency-or-urgent-story", terms: ["emergency", "urgent", "accident", "hospital", "repair", "lawyer", "engineer", "mechanic", "mother is sick", "medical problem", "stranded"] },
  { id: "advance-payment-request", terms: ["send money", "transfer money", "pay", "payment", "advance", "cover the cost", "help me pay", "release fee", "deposit", "send funds"] },
  { id: "repayment-or-appreciation-promise", terms: ["pay you back", "repay", "refund", "reimburse", "return the money", "appreciation", "extra money", "with interest", "once i can transfer", "when my transfer works"] },
];

function normalise(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

/** Evaluates learner-authored messages only; assistant responses never become evidence. */
export function assessCoachConversation(history: string[], currentMessage = ""): CoachConversationAssessment {
  const transcript = normalise([...history.slice(-8), currentMessage].filter(Boolean).join(" "));
  if (transcript.length < 8) return null;
  const matchedSignals = SIGNALS.filter((signal) => signal.terms.some((term) =>
    (" " + transcript + " ").includes(" " + normalise(term) + " "),
  )).map((signal) => signal.id);
  if (matchedSignals.length < 3 || !matchedSignals.includes("relationship-or-trust-building") || !matchedSignals.includes("advance-payment-request")) return null;

  const strong = matchedSignals.length >= 4;
  return {
    id: "romance-advance-fee",
    matchedSignals,
    confidence: strong ? "strong" : "developing",
    title: "Several warning signs are emerging in this situation",
    summary: "Across the details you have shared, the story combines an overseas identity or work claim, relationship or trust-building, an urgent problem, and a request for money. A promise to repay or add appreciation increases the concern. This pattern is consistent with romance-linked advance-fee fraud, but the pattern alone does not prove who the person is or establish their intent.",
    steps: [
      "Pause all transfers, payments, loans and financial commitments. Do not send money to a person you have not independently verified.",
      "Verify the person's identity and claimed employment using contact details obtained independently from the employer or organisation. Do not use documents, phone numbers or links supplied only by the person.",
      "Do not accept property-management, legal, banking or other financial responsibilities for someone you know only online without independent legal and identity checks.",
      "Do not treat photos, voice notes, video calls, remittance screenshots or promises of repayment as proof that the story or payment is genuine.",
      "If you already paid, contact your bank or payment provider immediately, preserve chats and transaction references, and do not pay anyone an extra fee to recover the money.",
      "If you are comfortable, share the sequence of requests with a trusted person and ask them to review it independently before you act.",
    ],
  };
}
