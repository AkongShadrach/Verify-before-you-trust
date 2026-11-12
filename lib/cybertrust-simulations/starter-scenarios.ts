import type { CyberTrustScenarioDraft } from "./scenario-draft";

export const CYBERTRUST_STARTER_SCENARIOS: CyberTrustScenarioDraft[] = [
  {
    id: "ct-whatsapp-takeover-001",
    categoryId: "account-security-and-hijacking",
    slug: "whatsapp-account-takeover",
    title: "Your WhatsApp Account Has Been Taken Over",
    summary: "A familiar contact says your WhatsApp account is sending strange messages. You can no longer receive your login code.",
    scenarioBrief: "You are a small business owner in Ugep. Customers usually contact you through WhatsApp. This afternoon, your sister calls to say that your account is asking family members for urgent money. Your WhatsApp has logged out and you are worried that someone has taken control.",
    learnerContext: "Everyday account safety • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 6,
    learningObjectives: [
      "Recognise signs of WhatsApp account takeover and social engineering.",
      "Recover an account using the official app verification process.",
      "Warn contacts through a separate trusted channel and secure voicemail and email."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [],
    stages: [
      { id: "wa-1", stageKey: "first-response", type: "decision", title: "What should you do first?", prompt: "Your sister says your WhatsApp is requesting money from relatives. You have been logged out. What is the safest immediate response?", isEntry: true, stageOrder: 1, options: [
        { id: "wa-1a", optionKey: "reverify", optionText: "Open the official WhatsApp app and begin account re-verification with your own phone number.", feedback: "Correct. Use the genuine app and your own number. Never give a verification code to another person.", consequence: "You begin the legitimate recovery process.", nextStageId: "wa-2a", sortOrder: 1, isCorrect: true },
        { id: "wa-1b", optionKey: "send-code", optionText: "Reply to the person claiming to be WhatsApp support and send them the code they request.", feedback: "A verification code gives control of your account to whoever receives it. Real support should not ask you to disclose it.", consequence: "The attacker may retain control and continue impersonating you.", nextStageId: "wa-2b", sortOrder: 2, isCorrect: false }
      ]},
      { id: "wa-2a", stageKey: "recovery-follow-up", type: "decision", title: "Protect people around you", prompt: "The app has sent a verification code to your phone. While you recover the account, what else should you do?", isEntry: false, stageOrder: 2, options: [
        { id: "wa-2a1", optionKey: "warn-contacts", optionText: "Call close contacts or use another trusted channel to warn them not to send money or share codes.", feedback: "Good. A warning through a separate channel can prevent victims while recovery is underway.", consequence: "Your contacts receive a clear warning before responding to fraudulent requests.", nextStageId: "wa-safe", sortOrder: 1, isCorrect: true },
        { id: "wa-2a2", optionKey: "wait-silently", optionText: "Do nothing until the account is recovered; people will probably notice the scam.", feedback: "Waiting leaves contacts exposed. Warn them through calls, SMS or another trusted channel.", consequence: "Some contacts may act on the fraudulent messages before they hear from you.", nextStageId: "wa-risk", sortOrder: 2, isCorrect: false }
      ]},
      { id: "wa-2b", stageKey: "attacker-code-follow-up", type: "decision", title: "A second request arrives", prompt: "The person now asks for another code and says your account will be permanently blocked if you refuse. What should you do?", isEntry: false, stageOrder: 3, options: [
        { id: "wa-2b1", optionKey: "stop-contact", optionText: "Stop replying, do not share any code, and start recovery only inside the official app.", feedback: "Correct. Pressure and threats are common social-engineering tactics. Do not continue the conversation.", consequence: "You stop giving the attacker additional access.", nextStageId: "wa-safe", sortOrder: 1, isCorrect: true },
        { id: "wa-2b2", optionKey: "send-second-code", optionText: "Send the second code because the message sounds urgent.", feedback: "Urgency does not make the request legitimate. Never disclose a login or verification code.", consequence: "The attacker may strengthen their control of the account.", nextStageId: "wa-risk", sortOrder: 2, isCorrect: false }
      ]},
      { id: "wa-safe", stageKey: "safe-outcome", type: "outcome", title: "You reduce the damage", prompt: "You use the official recovery flow, keep verification codes private, warn contacts separately and review linked devices after regaining access. Also secure the email and voicemail connected to the number.", isEntry: false, stageOrder: 4, options: [] },
      { id: "wa-risk", stageKey: "risk-outcome", type: "outcome", title: "The impersonation risk continues", prompt: "Sharing codes or staying silent gives the attacker more time. Stop sharing information, use the official recovery process, warn contacts through another channel and preserve screenshots of suspicious requests.", isEntry: false, stageOrder: 5, options: [] }
    ]
  },
  {
    id: "ct-fake-grant-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-grant-registration-fee",
    title: "The Grant That Requires a Registration Fee",
    summary: "A social media post promises a government grant and directs applicants to pay a small processing fee through a personal bank account.",
    scenarioBrief: "You see a post shared in a community WhatsApp group. It carries a government logo and promises ₦250,000 to small businesses. The administrator says the deadline is today and asks applicants to transfer ₦3,500 to a personal account to secure a slot.",
    learnerContext: "Grants and online opportunities • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 5,
    learningObjectives: [
      "Identify warning signs in fake grant and recruitment offers.",
      "Verify opportunities using independently located official channels.",
      "Avoid sending money or sensitive identity information to unverified contacts."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [],
    stages: [
      { id: "gr-1", stageKey: "fee-request", type: "decision", title: "The payment deadline", prompt: "The post looks official, but the payment is going to an individual's account and the deadline is only a few hours away. What do you do?", isEntry: true, stageOrder: 1, options: [
        { id: "gr-1a", optionKey: "verify-official", optionText: "Do not pay. Find the agency's official website or verified contact independently and confirm the programme.", feedback: "Correct. Independent verification matters more than logos, forwarded messages or urgency.", consequence: "You avoid paying until the opportunity is confirmed through an official source.", nextStageId: "gr-2a", sortOrder: 1, isCorrect: true },
        { id: "gr-1b", optionKey: "pay-small-fee", optionText: "Pay quickly because ₦3,500 is small compared with the promised grant.", feedback: "A small fee is still a loss, and scammers often use low fees to attract many victims.", consequence: "You risk losing money and exposing your payment details.", nextStageId: "gr-2b", sortOrder: 2, isCorrect: false }
      ]},
      { id: "gr-2a", stageKey: "verification-result", type: "decision", title: "You cannot confirm the programme", prompt: "You cannot find the grant on the agency's official channels. The group administrator sends you a certificate image and asks for your NIN to continue. What now?", isEntry: false, stageOrder: 2, options: [
        { id: "gr-2a1", optionKey: "decline-report", optionText: "Do not send your NIN. Save the post and report it to the platform and relevant agency.", feedback: "Correct. Unverified requests for identity data can lead to identity theft as well as financial fraud.", consequence: "You protect your personal information and help others avoid the offer.", nextStageId: "gr-safe", sortOrder: 1, isCorrect: true },
        { id: "gr-2a2", optionKey: "send-nin", optionText: "Send your NIN because the certificate image looks convincing.", feedback: "Images and certificates can be copied or fabricated. Verify through official channels before sharing sensitive data.", consequence: "Your identity information may be misused.", nextStageId: "gr-risk", sortOrder: 2, isCorrect: false }
      ]},
      { id: "gr-2b", stageKey: "after-payment", type: "decision", title: "The administrator asks for more", prompt: "After payment, the administrator asks for another ₦7,000 to release your grant. What is the safest next step?", isEntry: false, stageOrder: 3, options: [
        { id: "gr-2b1", optionKey: "stop-preserve", optionText: "Do not pay again. Preserve the transaction receipt and messages, contact your bank promptly and report the suspected fraud.", feedback: "Correct. Act quickly, keep evidence and contact your financial institution through its official channel.", consequence: "You limit further loss and preserve information useful for a report.", nextStageId: "gr-risk", sortOrder: 1, isCorrect: true },
        { id: "gr-2b2", optionKey: "pay-again", optionText: "Pay the extra amount because you have already paid the first fee.", feedback: "This is the sunk-cost trap. A previous payment is not a reason to risk another one.", consequence: "The scammer may continue inventing fees.", nextStageId: "gr-risk", sortOrder: 2, isCorrect: false }
      ]},
      { id: "gr-safe", stageKey: "safe-outcome", type: "outcome", title: "You verify before you commit", prompt: "You refuse the unverified fee and protect your identity details. A genuine opportunity should be confirmable through independently found official channels. Share a warning with the group without forwarding the suspicious payment link.", isEntry: false, stageOrder: 4, options: [] },
      { id: "gr-risk", stageKey: "risk-outcome", type: "outcome", title: "Treat the offer as suspected fraud", prompt: "Stop further payments and data sharing. Preserve the post, account details, messages and receipts. Contact your bank promptly if money was sent, then report through appropriate official channels.", isEntry: false, stageOrder: 5, options: [] }
    ]
  },
  {
    id: "ct-malicious-apk-001",
    categoryId: "phone-device-and-application-security",
    slug: "unknown-apk-delivery-scam",
    title: "The Delivery Notice That Wants You to Install an APK",
    summary: "A text message claims a parcel is waiting and asks you to install an Android app from an unfamiliar link.",
    scenarioBrief: "You receive an SMS saying a courier cannot deliver your parcel because your address is incomplete. You are not expecting a delivery, but the message includes a tracking link. The page asks you to download an APK file and enable installation from unknown sources.",
    learnerContext: "Android phone safety • Everyday life",
    difficulty: "intermediate",
    estimatedMinutes: 6,
    learningObjectives: [
      "Recognise malicious APK delivery and parcel-notification lures.",
      "Avoid installing apps from unsolicited links or unknown sources.",
      "Respond safely if an untrusted application has already been installed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [],
    stages: [
      { id: "apk-1", stageKey: "delivery-link", type: "decision", title: "A parcel you did not expect", prompt: "The message asks you to install an APK to track a parcel. What is the safest action?", isEntry: true, stageOrder: 1, options: [
        { id: "apk-1a", optionKey: "verify-courier", optionText: "Do not open or install the file. If you are expecting a parcel, check directly with the retailer or courier using contact details you find independently.", feedback: "Correct. An unsolicited APK is not a safe way to track a delivery. Verify through a known official channel.", consequence: "The suspicious file is not installed and your device remains protected.", nextStageId: "apk-2a", sortOrder: 1, isCorrect: true },
        { id: "apk-1b", optionKey: "install-apk", optionText: "Install the APK because the message says it is required to release the parcel.", feedback: "A delivery notice should not pressure you to bypass Android safeguards or install an unknown app.", consequence: "The app may steal data, display fraudulent prompts or abuse device permissions.", nextStageId: "apk-2b", sortOrder: 2, isCorrect: false }
      ]},
      { id: "apk-2a", stageKey: "follow-up-check", type: "decision", title: "The message keeps arriving", prompt: "The sender sends another message claiming your parcel will be returned in 10 minutes. What should you do?", isEntry: false, stageOrder: 2, options: [
        { id: "apk-2a1", optionKey: "block-report", optionText: "Do not interact with the link. Block and report the sender, and delete the message after preserving details if you need to report it.", feedback: "Correct. Repeated urgency is a pressure tactic. You can report the message without opening its attachment.", consequence: "You avoid the download and reduce further contact.", nextStageId: "apk-safe", sortOrder: 1, isCorrect: true },
        { id: "apk-2a2", optionKey: "open-link", optionText: "Open the link to see whether the courier logo and tracking page look genuine.", feedback: "A convincing logo does not establish authenticity. Avoid interacting with unsolicited links.", consequence: "The page may attempt to collect information or trigger a malicious download.", nextStageId: "apk-risk", sortOrder: 2, isCorrect: false }
      ]},
      { id: "apk-2b", stageKey: "installed-app-response", type: "decision", title: "You installed the app", prompt: "You installed the APK and granted it permissions. The phone is now behaving unusually. What should you do?", isEntry: false, stageOrder: 3, options: [
        { id: "apk-2b1", optionKey: "contain-device", optionText: "Stop using the app, disconnect the device from networks if compromise is suspected, and seek trusted technical help to remove it and secure important accounts from a clean device.", feedback: "Correct. Avoid entering passwords or banking details on a device you suspect is compromised. Use a separate trusted device for account recovery.", consequence: "You reduce the chance of further data exposure while arranging safe remediation.", nextStageId: "apk-risk", sortOrder: 1, isCorrect: true },
        { id: "apk-2b2", optionKey: "enter-bank-details", optionText: "Open your banking app and test whether everything still works.", feedback: "Do not use a potentially compromised device for banking or sensitive logins.", consequence: "Credentials or transaction approvals could be exposed.", nextStageId: "apk-risk", sortOrder: 2, isCorrect: false }
      ]},
      { id: "apk-safe", stageKey: "safe-outcome", type: "outcome", title: "Your device stays safer", prompt: "You avoided the unsolicited APK, verified delivery information independently and reported the message. Keep Play Protect enabled, install apps only from trusted sources and review app permissions regularly.", isEntry: false, stageOrder: 4, options: [] },
      { id: "apk-risk", stageKey: "risk-outcome", type: "outcome", title: "Treat the device as potentially exposed", prompt: "Do not enter sensitive information on a device you suspect is compromised. Use a separate trusted device to secure important accounts, contact your bank if financial details may be exposed, and get trusted technical assistance to inspect and clean the phone. Preserve the suspicious message as evidence.", isEntry: false, stageOrder: 5, options: [] }
    ]
  }
];
