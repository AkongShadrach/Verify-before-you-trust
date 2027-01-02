export type CoachConversationAssessment = {
  id: "romance-advance-fee" | "account-takeover" | "payment-diversion" | "employment-advance-fee" | "investment-escalation" | "community-payment-impersonation";
  matchedSignals: string[];
  confidence: "developing" | "strong";
  title: string;
  summary: string;
  steps: string[];
  timeline: Array<{ signal: string; firstMessageIndex: number }>;
  needsClarification: boolean;
  contradictions: Array<{ claimType: string; earlierValue: string; laterValue: string; earlierMessageIndex: number; laterMessageIndex: number }>;
} | null;

type Pattern = {
  id: NonNullable<CoachConversationAssessment>["id"];
  signals: Array<{ id: string; terms: string[] }>;
  required: string[];
  minimum: number;
  title: string;
  summary: string;
  steps: string[];
};

const PATTERNS: Pattern[] = [
  {
    id: "romance-advance-fee",
    signals: [
      { id: "overseas-work-or-identity", terms: ["abroad", "overseas", "deployed", "offshore", "foreign country", "working outside nigeria", "working in another country", "international project"] },
      { id: "relationship-or-trust-building", terms: ["relationship", "dating", "love", "marry", "marriage", "fiance", "fiancé", "girlfriend", "boyfriend", "family", "trust", "partner"] },
      { id: "emergency-or-urgent-story", terms: ["emergency", "urgent", "accident", "hospital", "repair", "lawyer", "engineer", "mechanic", "mother is sick", "medical problem", "stranded"] },
      { id: "advance-payment-request", terms: ["send money", "transfer money", "pay", "payment", "advance", "cover the cost", "help me pay", "release fee", "deposit", "send funds"] },
      { id: "repayment-or-appreciation-promise", terms: ["pay me back", "pay you back", "repay", "refund", "reimburse", "return the money", "appreciation", "extra money", "with interest", "once i can transfer", "when my transfer works"] },
    ],
    required: ["relationship-or-trust-building", "advance-payment-request"],
    minimum: 3,
    title: "Several warning signs are emerging in this situation",
    summary: "Across the details you have shared, the story combines relationship-building with an urgent request for money and other warning signs. This pattern is consistent with romance-linked advance-fee fraud, but it does not prove the person's identity or intent.",
    steps: ["Pause all transfers, payments, loans and financial commitments.", "Verify the person's identity and claimed employment using contact details obtained independently.", "Do not accept property-management, legal, banking or other financial responsibilities without independent checks.", "Do not treat photos, voice notes, video calls, remittance screenshots or repayment promises as proof.", "If you already paid, contact your bank or payment provider immediately, preserve evidence, and reject recovery-fee demands.", "Ask a trusted person to review the sequence independently before acting."],
  },
  {
    id: "account-takeover",
    signals: [
      { id: "trusted-service-or-support-claim", terms: ["bank staff", "customer support", "security team", "whatsapp support", "microsoft support", "account team", "help desk", "administrator"] },
      { id: "authentication-secret-request", terms: ["otp", "one time password", "verification code", "login code", "pin", "password", "recovery code", "authentication code"] },
      { id: "urgency-or-threat", terms: ["right now", "immediately", "urgent", "account will be blocked", "account will close", "suspended", "security alert", "lose access"] },
      { id: "access-change-or-session-warning", terms: ["new device", "unknown device", "logged out", "password changed", "recovery email", "reset my account", "linked device", "someone logged in"] },
    ],
    required: ["authentication-secret-request"],
    minimum: 3,
    title: "The messages may be part of an account-takeover attempt",
    summary: "Across the messages, someone appears to be using a support or security story, pressure, and an authentication or account-access request. A legitimate provider should not ask you to disclose a one-time code or password in chat or on a call.",
    steps: ["Do not share any OTP, PIN, password or recovery code, even with someone claiming to be support.", "End the interaction and open the service's official app or type its known address yourself.", "Review active sessions and sign out devices you do not recognise.", "Change exposed credentials from a trusted device and enable multi-factor authentication.", "If a code or password was shared, contact the provider immediately and secure linked email and phone accounts.", "Warn contacts through a separate channel if your account may be sending messages without your permission."],
  },
  {
    id: "payment-diversion",
    signals: [
      { id: "invoice-or-existing-payment", terms: ["invoice", "supplier", "vendor", "contractor", "payment due", "outstanding balance", "purchase order", "account department"] },
      { id: "changed-payment-destination", terms: ["new account number", "different bank account", "updated bank details", "updated their bank details", "change of account", "send to this account", "new beneficiary", "replacement account", "changed payment details"] },
      { id: "pressure-or-secrecy", terms: ["keep this confidential", "do not call", "before close of business", "pay today", "urgent transfer", "don't tell", "do not tell", "avoid delay"] },
      { id: "verification-bypass", terms: ["use this email only", "reply here", "cannot take calls", "phone unavailable", "skip the usual approval", "no need to confirm"] },
    ],
    required: ["invoice-or-existing-payment", "changed-payment-destination"],
    minimum: 3,
    title: "Possible payment-redirection fraud",
    summary: "The conversation combines an existing payment or invoice with changed bank details and pressure or attempts to bypass normal verification. This can indicate business email compromise or supplier impersonation.",
    steps: ["Do not transfer funds to the newly supplied account until independently verified.", "Call the supplier or colleague using a previously known number, not one in the message.", "Confirm any bank-detail change with an authorised person using your established approval process.", "Ask your finance team to pause the payment and preserve the email headers, messages and invoice.", "If funds were sent, contact the sending bank immediately and request urgent tracing or recall; recovery is not guaranteed.", "Review mailbox rules, sign-in activity and other invoices if an email account may be compromised."],
  },
  {
    id: "employment-advance-fee",
    signals: [
      { id: "job-or-recruitment-context", terms: ["job offer", "recruiter", "recruitment", "employment", "vacancy", "interview", "hiring manager", "appointment letter", "work permit"] },
      { id: "upfront-employment-payment", terms: ["registration fee", "processing fee", "training fee", "medical fee", "uniform fee", "pay to secure the job", "pay before resumption", "placement fee", "offer fee"] },
      { id: "guarantee-or-pressure", terms: ["guaranteed job", "limited slot", "pay today", "must pay now", "offer expires", "secure your slot", "immediate resumption"] },
      { id: "unverified-channel-or-document", terms: ["personal account", "whatsapp only", "gmail address", "no interview", "send your bvn", "send your otp", "unofficial email"] },
    ],
    required: ["job-or-recruitment-context", "upfront-employment-payment"],
    minimum: 2,
    title: "Possible recruitment or employment advance-fee scam",
    summary: "A job or recruitment offer is being linked to an upfront payment or sensitive information request. Some legitimate processes have documented costs, but a payment demand alone does not establish that an offer is genuine.",
    steps: ["Do not pay or share OTPs, passwords or banking credentials to secure an offer.", "Verify the vacancy directly with the employer through its independently located official website or switchboard.", "Check whether the recruiter is authorised and whether any legitimate fee is clearly documented by the employer.", "Be cautious of personal bank accounts, guaranteed appointments and pressure to pay immediately.", "If you sent money, contact your bank promptly and preserve the advert, messages, offer letter and transaction reference.", "Report suspected impersonation to the real employer or recruitment platform."],
  },
  {
    id: "investment-escalation",
    signals: [
      { id: "investment-or-trading-context", terms: ["investment", "trading platform", "forex", "crypto platform", "portfolio", "broker", "returns", "investment account"] },
      { id: "unrealistic-return-or-pressure", terms: ["guaranteed profit", "daily returns", "double your money", "risk free", "limited opportunity", "profit guaranteed", "act now"] },
      { id: "deposit-or-escalating-payment", terms: ["deposit more", "top up", "add funds", "upgrade account", "unlock the profit", "pay more", "additional capital", "increase your investment"] },
      { id: "withdrawal-or-release-fee", terms: ["withdrawal fee", "tax to withdraw", "release fee", "unlock funds", "clearance fee", "pay tax first", "account verification fee"] },
    ],
    required: ["investment-or-trading-context"],
    minimum: 3,
    title: "Possible investment manipulation or withdrawal-fee fraud",
    summary: "The investment story combines return promises or pressure with additional deposits or fees to access supposed profits. Displayed balances and profit screenshots are not proof that funds exist or can be withdrawn.",
    steps: ["Stop adding funds or paying fees while the platform and claims remain unverified.", "Do not borrow money or recruit others to recover an apparent investment.", "Check the firm and relevant authorisation through the regulator's official channels, reached independently.", "Do not install remote-access apps or share wallet seed phrases, private keys or OTPs.", "If you already paid, contact your bank or exchange promptly, preserve wallet addresses and transaction references, and report the incident.", "Treat anyone promising guaranteed recovery for an upfront fee as a further warning sign."],
  },
  {
    id: "community-payment-impersonation",
    signals: [
      { id: "community-authority-identity", terms: ["chairman", "community leader", "pastor", "imam", "traditional ruler", "town union", "association executive", "youth president", "chief"] },
      { id: "community-collection-or-benefit", terms: ["levy", "contribution", "fundraising", "benevolence", "scholarship", "relief distribution", "community project", "security dues", "donation"] },
      { id: "private-or-unusual-payment-channel", terms: ["personal account", "send to my account", "private number", "new number", "mobile wallet", "send privately", "pay this account"] },
      { id: "urgency-or-unverified-announcement", terms: ["urgent", "today only", "before the meeting", "register now", "limited beneficiaries", "do not announce", "secret collection"] },
    ],
    required: ["community-authority-identity", "community-collection-or-benefit"],
    minimum: 3,
    title: "Verify the community request before contributing",
    summary: "The messages combine a community or religious figure's identity with a collection, benefit or levy and other warning signs. Legitimate community collections do exist; verify the request and payment destination through established official channels before contributing.",
    steps: ["Pause payment until the request is independently confirmed.", "Contact the leader or association through a previously known number or an established office.", "Confirm the purpose, amount, beneficiaries and authorised payment destination with more than one trusted representative.", "Do not rely on a familiar profile photo, voice note or forwarded announcement as proof.", "If you paid a suspicious account, contact your bank or payment provider promptly and preserve the messages and transaction reference.", "Alert the genuine organisation discreetly so it can warn other members if its identity was copied."],
  },
];

function normalise(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function hasTerm(transcript: string, term: string): boolean {
  const haystack = " " + transcript + " ";
  const needle = " " + normalise(term) + " ";
  return haystack.includes(needle);
}

type ExtractedClaim = { claimType: string; value: string; messageIndex: number };

const KNOWN_LOCATIONS = [
  "nigeria", "ghana", "kenya", "south africa", "uganda", "rwanda", "cameroon",
  "united kingdom", "uk", "england", "scotland", "united states", "usa", "america",
  "canada", "australia", "new zealand", "united arab emirates", "uae", "dubai",
  "qatar", "saudi arabia", "germany", "france", "italy", "spain", "netherlands",
  "ireland", "china", "india", "japan", "turkey", "turkiye",
];

function findClaimContradictions(messages: string[]) {
  const claims: Array<{ claimType: string; value: string; messageIndex: number }> = [];
  const locationPhrases = ["currently in ", "i am in ", "im in ", "based in ", "working in "];
  messages.forEach((message, messageIndex) => {
    for (const location of KNOWN_LOCATIONS) {
      if (locationPhrases.some((phrase) => message.includes(phrase + location))) {
        claims.push({ claimType: "stated-location", value: location, messageIndex });
      }
    }
  });

  const contradictions: Array<{ claimType: string; earlierValue: string; laterValue: string; earlierMessageIndex: number; laterMessageIndex: number }> = [];
  for (let index = 1; index < claims.length; index += 1) {
    const earlier = claims[index - 1];
    const later = claims[index];
    if (earlier && later && earlier.value !== later.value && earlier.messageIndex !== later.messageIndex) {
      contradictions.push({
        claimType: "stated-location",
        earlierValue: earlier.value,
        laterValue: later.value,
        earlierMessageIndex: earlier.messageIndex,
        laterMessageIndex: later.messageIndex,
      });
    }
  }
  return contradictions;
}

/** Evaluates learner-authored messages only; assistant responses never become evidence. */
export function assessCoachConversation(history: string[], currentMessage = ""): CoachConversationAssessment {
  // Keep message boundaries: flattening the transcript would lose the order
  // in which a story developed and could hide a later correction.
  const messages = [...history, currentMessage]
    .filter(Boolean)
    .slice(-8)
    .map((message) => normalise(message));
  if (messages.join(" ").length < 8) return null;
  const transcript = messages.join(" ");

  const assessments = PATTERNS.map((pattern) => {
    const evidence = pattern.signals.map((signal) => {
      const firstMessageIndex = messages.findIndex((message) =>
        signal.terms.some((term) => hasTerm(message, term)),
      );
      return { signal: signal.id, firstMessageIndex };
    }).filter((item) => item.firstMessageIndex >= 0);
    const matchedSignals = evidence.map((item) => item.signal);
    if (matchedSignals.length < pattern.minimum || !pattern.required.every((id) => matchedSignals.includes(id))) return null;
    return { pattern, matchedSignals, evidence };
  }).filter((value): value is { pattern: Pattern; matchedSignals: string[]; evidence: Array<{ signal: string; firstMessageIndex: number }> } => value !== null);

  assessments.sort((a, b) => b.matchedSignals.length - a.matchedSignals.length);
  const best = assessments[0];
  if (!best) return null;

  // Explicit corrections should lower confidence and prompt clarification,
  // never silently convert an inconsistency into a fraud verdict.
  const correctionTerms = [
    "i was mistaken", "i made a mistake", "that was incorrect", "that is incorrect",
    "they corrected the story", "the earlier message was wrong", "i misunderstood",
    "actually that is not true", "actually it is not true", "i need to correct that",
  ];
  const locationClaims = KNOWN_LOCATIONS.flatMap((location) => {
    const phrases = ["currently in " + location, "i am in " + location, "im in " + location, "based in " + location, "working in " + location];
    const messageIndex = messages.findIndex((message) => phrases.some((phrase) => message.includes(phrase)));
    return messageIndex >= 0 ? [{ value: location, messageIndex }] : [];
  }).sort((a, b) => a.messageIndex - b.messageIndex);
  const contradictions = locationClaims.slice(1).flatMap((claim, index) => {
    const earlier = locationClaims[index];
    return earlier && earlier.value !== claim.value && earlier.messageIndex !== claim.messageIndex
      ? [{ claimType: "stated-location", earlierValue: earlier.value, laterValue: claim.value, earlierMessageIndex: earlier.messageIndex, laterMessageIndex: claim.messageIndex }]
      : [];
  });
  const needsClarification = contradictions.length > 0 || messages.some((message) =>
    correctionTerms.some((term) => hasTerm(message, term)),
  );
  const timeline = best.evidence
    .sort((a, b) => a.firstMessageIndex - b.firstMessageIndex)
    .map((item) => ({ signal: item.signal, firstMessageIndex: item.firstMessageIndex }));

  const sequenceNote = timeline.length > 1
    ? " The warning signs appeared across separate messages, so the order and development of the story matter."
    : "";
  const clarificationNote = needsClarification
    ? " You also indicated that an earlier detail may need correcting. Please clarify which detail changed before treating this assessment as reliable."
    : "";

  return {
    id: best.pattern.id,
    matchedSignals: best.matchedSignals,
    confidence: needsClarification
      ? "developing"
      : best.matchedSignals.length >= best.pattern.minimum + 1 ? "strong" : "developing",
    title: needsClarification ? "Some details need clarification before assessing this situation" : best.pattern.title,
    summary: best.pattern.summary + sequenceNote + (contradictions.length
      ? " Some factual claims appear inconsistent across messages (" + contradictions.map((item) => item.earlierValue + " then " + item.laterValue).join("; ") + "). This may be a correction or misunderstanding; clarify before drawing conclusions."
      : "") + clarificationNote,
    steps: needsClarification
      ? ["Pause payments, transfers and other irreversible actions while the details are unclear.", "Clarify exactly which earlier statement was incorrect and what the corrected information is.", "Verify the identity and request independently using a previously trusted channel.", ...best.pattern.steps.slice(0, 3)]
      : best.pattern.steps,
    timeline,
    needsClarification,
    contradictions,
  };
}
