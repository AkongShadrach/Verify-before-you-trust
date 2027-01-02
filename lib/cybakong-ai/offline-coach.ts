import { retrieveCoachKnowledge } from "./context";
import { classifyCoachIntent } from "./triage";
import { matchCoachScenario } from "./scenario-library";
import { assessCoachConversation } from "./conversation-context";
import { assessExplicitClaimContext } from "./claim-context";

export type CoachCapability =
  | "ask"
  | "threat"
  | "personal"
  | "learn"
  | "incident"
  | "language";

export type CoachLanguage = "english" | "pidgin" | "yoruba" | "igbo" | "hausa";

export type CoachInput = {
  capability: CoachCapability;
  message: string;
  language?: CoachLanguage;
  conversationHistory?: string[];
};

export type CoachResponse = {
  title: string;
  summary: string;
  steps: string[];
  lesson: string;
  risk: "low" | "caution" | "high" | "unknown";
  mode: "offline-knowledge" | "live-ai";
  language: CoachLanguage;
  disclaimer: string;
};

const SAFETY = "CybaKong provides educational guidance. It cannot confirm a sender's identity, inspect a live account, or guarantee that a link or transaction is safe.";

const TOPICS = [
  { keys: ["payment screenshot", "transfer screenshot", "proof of payment", "payment alert screenshot", "does this prove they paid"], title: "Verify payment in your own account", risk: "caution" as const, summary: "A screenshot or forwarded payment alert can be altered or misleading. It does not prove that funds have reached your account.", steps: ["Open your bank or payment-provider app independently and check the available balance and transaction history.", "Confirm the amount and transaction status in the receiving account before releasing goods or services.", "If the payment is missing or unclear, contact the provider through its official channel; do not rely on a sender-provided link or receipt."] },
  { keys: ["otp", "one time password", "verification code", "bank code"], title: "Protect your verification code", risk: "high" as const, summary: "A request for an OTP or verification code is a serious warning sign. These codes can authorise account access or transactions.", steps: ["Do not share the code with anyone, including someone claiming to be bank staff or support.", "Stop the conversation and do not click links they sent.", "Contact your bank or service through its official app, card number or independently typed website.", "If you already shared the code, contact the provider immediately and secure the affected account."] },
  { keys: ["transfer", "sent money", "paid", "payment", "bank transfer", "alert"], title: "Act quickly on a suspicious payment", risk: "high" as const, summary: "If money has been sent in a suspicious transaction, contact the sending bank immediately. A reversal is not guaranteed, but quick reporting matters.", steps: ["Call your bank using the number on your card or official app; ask them to report and trace the transaction.", "Keep the transaction reference, amount, time and recipient details.", "Do not send more money to anyone promising to recover the funds for an upfront fee.", "Report the incident to the appropriate local authorities or official fraud-reporting channel."] },
  { keys: ["my whatsapp was hijacked", "my whatsapp account was hijacked", "whatsapp account hijacked", "my whatsapp was hacked", "my whatsapp account was hacked", "whatsapp account hacked", "my whatsapp was taken over", "someone took over my whatsapp", "lost access to my whatsapp", "cannot access my whatsapp", "can't access my whatsapp", "someone else is using my whatsapp"], title: "Recover a hijacked WhatsApp account", risk: "high" as const, summary: "This sounds like a possible takeover of your own WhatsApp account, not simply someone impersonating you. Focus first on regaining control of your number, protecting the registration code, and limiting harm to your contacts.", steps: ["Open the official WhatsApp app and register your own phone number again. Enter the six-digit registration code sent to your number yourself; never share it with anyone. Registering the number again should sign out the other person using that account.", "If WhatsApp asks for a two-step verification PIN you did not set, follow the official in-app recovery process. Do not use phone numbers or links sent by someone claiming they can recover the account.", "Once you regain access, open WhatsApp Settings → Linked devices and log out any device you do not recognise.", "Turn on two-step verification and add a recovery email address that you control. Keep the PIN and email account secure.", "Warn friends, family and work contacts through calls, SMS or another trusted channel that messages sent from the hijacked account may not be from you. Ask them not to send money or share codes.", "If your SIM or phone number has stopped working unexpectedly, contact your mobile network operator immediately through its official channel to check for a SIM-swap or number takeover."] },
  { keys: ["whatsapp", "impersonat", "friend", "relative", "family", "urgent", "new number"], title: "Check for WhatsApp impersonation", risk: "caution" as const, summary: "A familiar name or profile photo does not prove that the account belongs to the person you know. Urgency and requests for money or codes are common warning signs.", steps: ["Verify through a separate channel or call the person's previously known number.", "Ask a question only the real person is likely to know, but do not rely on that alone.", "Never send money or verification codes based only on the chat.", "Report and block the account if impersonation is suspected."] },
  { keys: ["link", "url", "website", "click", "login", "password reset"], title: "Treat unexpected links with caution", risk: "caution" as const, summary: "A link in an unexpected message may lead to a fake sign-in page or harmful download. The visible text may not match its real destination.", steps: ["Do not open the link or enter credentials on the page.", "Open the organisation's official app or type its known address yourself.", "Check the sender and request through a separate trusted channel.", "If you entered a password, change it through the official service and enable multi-factor authentication."] },
  { keys: ["prize", "cash", "giveaway", "grant", "investment", "profit", "fee", "double"], title: "Check the offer before paying", risk: "caution" as const, summary: "Guaranteed returns, unexpected prizes and requests to pay a release or registration fee are common scam patterns.", steps: ["Do not pay an upfront fee to unlock a prize, grant or guaranteed return.", "Verify the offer with the organisation using contact details found independently.", "Be wary of pressure, secrecy, testimonials and requests to recruit others.", "Do not share identity documents or banking details until the organisation is independently verified."] },
  { keys: ["clicked", "downloaded", "installed", "attachment", "app"], title: "If you opened a suspicious link or file", risk: "caution" as const, summary: "Opening a suspicious link does not always mean your device is compromised. What matters is whether you entered details, downloaded something or approved a prompt.", steps: ["Close the page and do not approve further prompts or downloads.", "If you entered a password, change it from a trusted device using the official service.", "If you installed an app, disconnect it from sensitive permissions and seek help removing it; do not enter banking details into it.", "Watch for unusual account activity and contact your bank immediately if financial details may be exposed."] },
];

const LEARNING = [
  { title: "Pause before you pay", lesson: "Scammers create urgency so people act before checking. A genuine request should withstand independent verification.", steps: ["Pause and avoid acting under pressure.", "Verify the request using a separate, trusted channel.", "Quick check: what independent evidence would confirm this request is genuine?"] },
  { title: "Keep OTPs private", lesson: "An OTP is a temporary key. Sharing it can allow someone else to sign in, reset access or approve an action.", steps: ["Treat every OTP as private.", "Do not read it to callers or send it in chat.", "If shared, contact the service provider immediately."] },
  { title: "Verify the person, not the profile", lesson: "Names, photos and caller IDs can be copied or spoofed. A separate known channel is stronger evidence.", steps: ["Call a previously saved number.", "Ask the person to confirm the request outside the suspicious chat.", "Do not use contact details supplied by the suspicious sender."] },
];

function findTopic(message: string) {
  const scenario = matchCoachScenario(message);
  if (scenario) {
    return {
      title: scenario.title,
      risk: scenario.risk,
      summary: scenario.summary,
      steps: [
        ...scenario.immediateActions,
        ...scenario.steps,
        ...scenario.ifAffected.map((step) => "If this has already happened: " + step),
        ...scenario.prevention.map((step) => "Prevention: " + step),
      ],
    };
  }

  const text = message.toLowerCase();
  const intent = classifyCoachIntent(message);
  const preferredTitle: Partial<Record<typeof intent.intent, string>> = {
    "credential-request": "Protect your verification code",
    "credential-exposure": "Protect your verification code",
    "financial-loss": "Act quickly on a suspicious payment",
    "payment-evidence": "Verify payment in your own account",
    "suspicious-link": "Treat unexpected links with caution",
    impersonation: "Check for WhatsApp impersonation",
    "account-compromise": "Recover a hijacked WhatsApp account",
    "advance-fee": "Check the offer before paying",
  };
  const preferred = preferredTitle[intent.intent];
  if (preferred) {
    const topic = TOPICS.find((entry) => entry.title === preferred);
    if (topic) return topic;
  }
  return TOPICS.find((topic) => topic.keys.some((key) => text.includes(key)));
}

function toPidgin(response: CoachResponse): CoachResponse {
  return {
    ...response,
    title: response.title,
    summary: response.summary.replace("Do not", "No").replace("A request for", "If person ask for"),
    steps: response.steps.map((step) => step.replace(/^Do not /, "No ").replace(/^Stop /, "Stop ").replace(/^Contact /, "Contact ").replace(/^Keep /, "Keep ")),
    lesson: response.lesson,
  };
}

export function runOfflineCoach(input: CoachInput): CoachResponse {
  const message = input.message.trim();
  const language = input.language ?? "english";
  const triage = classifyCoachIntent(message);
  const conversationAssessment = assessCoachConversation(input.conversationHistory ?? [], message);
  const claimClarification = assessExplicitClaimContext([...(input.conversationHistory ?? []), message]);
  const topic = findTopic(message);
  let title = "Let's check this safely";
  let summary = "I don't have enough detail to identify the specific risk. CybaKong can still help you take a cautious next step.";
  let steps = ["Do not share passwords, OTPs, PINs, recovery phrases or private keys.", "Avoid clicking unexpected links or sending money while the request is unverified.", "Verify the person or organisation using a contact channel you already trust.", "Share the message wording with personal details and codes removed if you want more focused guidance."];
  let lesson = "A warning sign is not proof by itself. Combine several checks and verify independently.";

  if (conversationAssessment) {
    title = conversationAssessment.title;
    summary = conversationAssessment.summary;
    steps = conversationAssessment.steps;
    lesson = "This is a pattern-based warning, not proof of identity or intent. Verify independently and do not send money while the story remains unverified.";
  } else if (topic) {
    // Specialist incident/threat topics take precedence over the selected
    // capability. The capability shapes the experience, never blocks the
    // learner from receiving the right safety guidance.
    title = topic.title;
    summary = topic.summary;
    steps = input.capability === "learn"
      ? [...topic.steps, "Quick check: what independent evidence would help confirm this request is genuine?"]
      : topic.steps;
    lesson = "Remember: warning signs help you decide what to check; independent verification helps establish what is genuine.";
    if (triage.intent === "financial-loss") {
      lesson += " Recovery is not guaranteed; contact the sending bank promptly and reject anyone asking for advance payment to retrieve funds.";
    }
  } else if (input.capability === "learn") {
    const item = LEARNING.find((entry) => entry.title.toLowerCase().split(" ").some((word) => word.length > 4 && message.toLowerCase().includes(word))) ?? LEARNING[0];
    title = item.title;
    summary = item.lesson;
    steps = item.steps;
    lesson = "Learning checkpoint: explain why independent verification is safer than trusting an urgent message.";
  } else if (input.capability === "personal") {
    title = "Your everyday safety check";
    summary = "Build a few habits that protect your accounts, money and personal information. You do not need technical expertise to start.";
    steps = ["Use a unique password for important accounts and a password manager where possible.", "Turn on multi-factor authentication, keep recovery options current, and never share its codes.", "Keep devices updated and independently verify urgent requests for money or information."];
    lesson = "Choose one habit to improve today, then repeat it consistently.";
  } else if (input.capability === "incident") {
    title = "First response: protect, record, report";
    summary = "Focus on limiting further harm. The right action depends on what happened, so start with these safe steps.";
    steps = ["Stop interacting with the suspicious person, link or app.", "If banking details or money may be involved, contact your bank immediately through its official channel.", "Change exposed passwords from a trusted device and sign out other sessions where available.", "Preserve screenshots, messages, transaction references and relevant dates; do not alter evidence.", "Report the incident to the affected platform and appropriate authorities."];
    lesson = "Do not pay anyone who promises guaranteed recovery of stolen money.";
  } else if (input.capability === "ask" || input.capability === "threat") {
    const knowledge = retrieveCoachKnowledge(input).entries.find((entry) => entry.id !== "shared-independent-verification");
    if (knowledge) {
      title = knowledge.title;
      summary = knowledge.content;
      steps = [
        "Pause before taking action or sharing information.",
        "Check the request using a separate, independently trusted channel.",
        "Keep passwords, OTPs, PINs and recovery details private.",
      ];
      lesson = "This guidance explains a safety pattern; it does not prove that a specific person, message or website is fraudulent.";
    }
  }

  if (claimClarification) {
    // Claim differences only request clarification; they never raise risk.
    summary += " " + claimClarification.summary;
    steps = [
      claimClarification.prompt,
      ...steps.filter((step) => step !== claimClarification.prompt),
    ];
  }

  if (triage.intent !== "general") {
    // Keep the same risk-led action at the top regardless of which Coach
    // capability the user opened. Remove exact duplicates before applying
    // the response step limit.
    const normaliseStep = (value: string) => value.toLowerCase().replace(/\s+/g, " ").trim();
    const prioritisedSteps = [triage.nextStep, ...steps].filter((step, index, all) =>
      all.findIndex((candidate) => normaliseStep(candidate) === normaliseStep(step)) === index,
    );
    steps = prioritisedSteps.slice(0, input.capability === "personal" ? 3 : 8);
  }

  const supportedOfflineLanguage: CoachLanguage = language === "pidgin" ? "pidgin" : "english";
  const languageDisclaimer = ["yoruba", "igbo", "hausa"].includes(language)
    ? " This offline version does not yet provide reviewed " + language + " translations, so the guidance is returned in English."
    : "";
  if (triage.intent !== "general") {
    lesson += " Why this guidance: " + triage.rationale + " This is a cautious classification of the description, not confirmation that fraud occurred.";
  }

  const response: CoachResponse = {
    title, summary, steps, lesson,
    risk: triage.priority === "urgent"
      ? "high"
      : triage.priority === "high"
        ? "caution"
        : topic?.risk ?? (input.capability === "incident" ? "caution" : "unknown"),
    mode: "offline-knowledge",
    language: supportedOfflineLanguage,
    disclaimer: SAFETY + languageDisclaimer,
  };
  return supportedOfflineLanguage === "pidgin" ? toPidgin(response) : response;
}
/** Deterministic safe response used if normal engine validation/execution fails. */
export function buildCoachFallbackResponse(input: CoachInput): CoachResponse {
  const triage = classifyCoachIntent(input.message);
  const titleByIntent: Partial<Record<typeof triage.intent, string>> = {
    "credential-request": "Protect your verification code",
    "credential-exposure": "Secure your exposed account",
    "account-compromise": "Recover and protect your account",
    "financial-loss": "Respond to a suspicious payment",
    "suspicious-link": "Avoid the suspicious link",
    impersonation: "Verify the person's identity",
    "payment-evidence": "Verify payment independently",
    "advance-fee": "Pause before paying",
  };
  const response: CoachResponse = {
    title: titleByIntent[triage.intent] ?? "Let's check this safely",
    summary: triage.rationale,
    steps: [triage.nextStep, "Do not share passwords, OTPs, PINs or recovery details.", "Use the service's official app or independently verified contact channel."].slice(0, 8),
    lesson: "This is cautious first-step guidance based on your description, not confirmation that fraud has occurred.",
    risk: triage.priority === "urgent" ? "high" : triage.priority === "high" ? "caution" : "unknown",
    mode: "offline-knowledge",
    language: input.language === "pidgin" ? "pidgin" : "english",
    disclaimer: SAFETY,
  };
  return response.language === "pidgin" ? toPidgin(response) : response;
}
