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
    "evidencePrompts": [
  {
    "id": "ev-wa-001",
    "promptTitle": "Inspect a suspicious WhatsApp message",
    "instructions": "Review the fictional message. Identify the pressure tactic and the secret the sender is trying to obtain.",
    "simulatedEvidence": [
      {
        "label": "Fictional chat message",
        "content": "[SIMULATED CHAT]\\nUnknown contact: Hello, I am helping WhatsApp security. Your account will be disabled in 10 minutes. Send me the 6-digit code you just received so I can protect your account.\\n\\nTraining clues: unsolicited support claim; urgent threat; request for verification code.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
  {
    "id": "wa-q1",
    "question": "Which clue most clearly shows an attempt to take over the account?",
    "options": [
      {
        "id": "a",
        "text": "A familiar greeting"
      },
      {
        "id": "b",
        "text": "The urgent threat and request for a six-digit verification code"
      },
      {
        "id": "c",
        "text": "The message is short"
      }
    ],
    "correctOptionId": "b",
    "explanation": "Legitimate support should not ask you to disclose a login code. The unsolicited support claim, countdown and code request are strong account-takeover indicators."
  }
]
  }
],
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
      { id: "wa-safe", stageKey: "safe-outcome", type: "outcome", riskOutcomeScore: 35, title: "You reduce the damage", prompt: "You use the official recovery flow, keep verification codes private, warn contacts separately and review linked devices after regaining access. Also secure the email and voicemail connected to the number.", isEntry: false, stageOrder: 4, options: [] },
      { id: "wa-risk", stageKey: "risk-outcome", type: "outcome", riskOutcomeScore: 85, title: "The impersonation risk continues", prompt: "Sharing codes or staying silent gives the attacker more time. Stop sharing information, use the official recovery process, warn contacts through another channel and preserve screenshots of suspicious requests.", isEntry: false, stageOrder: 5, options: [] }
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
    "evidencePrompts": [
  {
    "id": "ev-grant-001",
    "promptTitle": "Examine a fictional grant announcement",
    "instructions": "Look for details that require independent verification before you apply or pay.",
    "simulatedEvidence": [
      {
        "label": "Fictional social post",
        "content": "[SIMULATED NOTICE — NOT A REAL GOVERNMENT PROGRAM]\\nCOMMUNITY EMPOWERMENT GRANT: ₦250,000 FOR EVERY APPLICANT. Pay ₦3,500 registration fee to the coordinator's personal account today. Limited slots. Send your NIN and bank details on WhatsApp.\\n\\nTraining clues: guaranteed award; personal-account fee; urgency; sensitive-data request.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
  {
    "id": "grant-q1",
    "question": "Which detail is the strongest warning sign in this grant post?",
    "options": [
      {
        "id": "a",
        "text": "It describes a community grant"
      },
      {
        "id": "b",
        "text": "It asks for a fee to a personal account and sensitive identity details"
      },
      {
        "id": "c",
        "text": "It mentions a deadline"
      }
    ],
    "correctOptionId": "b",
    "explanation": "A personal-account processing fee combined with a demand for sensitive information and guaranteed funding is a strong fraud warning. Verify any programme through independently found official channels."
  }
]
  }
],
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
      { id: "gr-safe", stageKey: "safe-outcome", type: "outcome", riskOutcomeScore: 12, title: "You verify before you commit", prompt: "You refuse the unverified fee and protect your identity details. A genuine opportunity should be confirmable through independently found official channels. Share a warning with the group without forwarding the suspicious payment link.", isEntry: false, stageOrder: 4, options: [] },
      { id: "gr-risk", stageKey: "risk-outcome", type: "outcome", riskOutcomeScore: 85, title: "Treat the offer as suspected fraud", prompt: "Stop further payments and data sharing. Preserve the post, account details, messages and receipts. Contact your bank promptly if money was sent, then report through appropriate official channels.", isEntry: false, stageOrder: 5, options: [] }
    ]
  },
  {
    id: "ct-phone-permission-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-app-that-asks-for-too-much",
    title: "The App That Wants Access to Everything",
    summary: "A simple utility app asks for access to your contacts, microphone, location and messages even though those features are not needed.",
    scenarioBrief: "You want to free up storage on your Android phone, so you search for a phone-cleaner app. You find one with a polished icon and several positive-looking reviews. As soon as you open it, the app requests access to your contacts, microphone, location and SMS messages. You are not sure whether these permissions are normal.",
    learnerContext: "Everyday Android safety • App permissions",
    difficulty: "beginner",
    estimatedMinutes: 5,
    learningObjectives: [
      "Understand that app permissions should match the app's actual purpose.",
      "Recognise excessive or unrelated permission requests.",
      "Review, deny or revoke permissions and remove apps that cannot be trusted."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [],
    stages: [
      {
        id: "perm-1",
        stageKey: "unexpected-permissions",
        type: "decision",
        title: "A cleaner app asks for sensitive access",
        prompt: "The app says it needs your contacts, microphone, location and SMS messages before it can clean temporary files. What is the safest response?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "perm-1a",
            optionKey: "deny-unrelated-access",
            optionText: "Deny the unrelated permissions and check whether the app can work without them. If it cannot, do not use it.",
            feedback: "Correct. A storage-cleaning function does not normally need access to your SMS messages, microphone or contacts. Permissions should be limited to what is necessary.",
            consequence: "You avoid giving the app access to personal information it does not need.",
            nextStageId: "perm-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "perm-1b",
            optionKey: "allow-all-permissions",
            optionText: "Allow everything because the app says the permissions are required for the best performance.",
            feedback: "An app's own explanation is not proof that every permission is necessary. Granting broad access can expose private data.",
            consequence: "The app receives access to information and phone features unrelated to its advertised purpose.",
            nextStageId: "perm-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 22
          }
        ]
      },
      {
        id: "perm-2a",
        stageKey: "permission-review",
        type: "decision",
        title: "You check before trusting the app",
        prompt: "You deny the permissions, but the app refuses to continue. You still need to free up storage. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "perm-2a1",
            optionKey: "use-built-in-storage-tools",
            optionText: "Close the app, uninstall it if you do not trust it, and use Android's built-in storage settings or a well-established alternative.",
            feedback: "Good decision. Built-in storage tools can usually handle routine cleanup without handing unnecessary access to an unknown app.",
            consequence: "You avoid the questionable app and use a safer way to manage storage.",
            nextStageId: "perm-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "perm-2a2",
            optionKey: "grant-just-to-continue",
            optionText: "Grant the permissions temporarily and plan to remove them later.",
            feedback: "Temporary access can still be misused while it is active. Do not grant permissions merely to get past an app's warning.",
            consequence: "Your information remains exposed for as long as the permissions are active.",
            nextStageId: "perm-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "perm-2b",
        stageKey: "revoke-granted-permissions",
        type: "decision",
        title: "You have already allowed access",
        prompt: "You granted the permissions and now feel uncomfortable. What is the best next step?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "perm-2b1",
            optionKey: "revoke-and-uninstall",
            optionText: "Open Android Settings, review the app's permissions, revoke unnecessary access and uninstall the app if you cannot establish that it is trustworthy.",
            feedback: "Correct. You can review app permissions in Android settings. Removing an app you do not trust helps prevent further access, although it cannot undo information already collected.",
            consequence: "You limit the app's future access and can check other apps for excessive permissions.",
            nextStageId: "perm-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "perm-2b2",
            optionKey: "ignore-permissions",
            optionText: "Leave the permissions as they are because the phone has not shown any warning.",
            feedback: "A lack of visible warnings does not prove that an app is safe. Review and limit permissions rather than waiting for something to go wrong.",
            consequence: "The app keeps access to private information and phone features it may not need.",
            nextStageId: "perm-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 15
          }
        ]
      },
      {
        id: "perm-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 8,
        title: "You keep app access under control",
        prompt: "You refused unrelated permissions and chose a safer storage-management method. Continue reviewing permissions periodically. Install apps from trusted sources, check the developer and avoid granting access simply because an app insists on it.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "perm-risk",
        stageKey: "permission-exposure-outcome",
        type: "outcome",
        riskOutcomeScore: 68,
        title: "Your personal information may have been exposed",
        prompt: "The app received permissions beyond its apparent purpose. Revoke unnecessary access, uninstall it if it cannot be trusted, review other apps with sensitive permissions and watch for suspicious activity. Removing the app cannot guarantee that data already accessed has been erased.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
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
      { id: "apk-safe", stageKey: "safe-outcome", type: "outcome", riskOutcomeScore: 12, title: "Your device stays safer", prompt: "You avoided the unsolicited APK, verified delivery information independently and reported the message. Keep Play Protect enabled, install apps only from trusted sources and review app permissions regularly.", isEntry: false, stageOrder: 4, options: [] },
      { id: "apk-risk", stageKey: "risk-outcome", type: "outcome", riskOutcomeScore: 85, title: "Treat the device as potentially exposed", prompt: "Do not enter sensitive information on a device you suspect is compromised. Use a separate trusted device to secure important accounts, contact your bank if financial details may be exposed, and get trusted technical assistance to inspect and clean the phone. Preserve the suspicious message as evidence.", isEntry: false, stageOrder: 5, options: [] }
    ]
  }
,
{
  "id": "ct-facebook-impersonation-001",
  "categoryId": "social-media-privacy-and-fake-profiles",
  "slug": "facebook-fake-profile-blackmail",
  "title": "A Fake Facebook Profile Is Using Your Photos",
  "summary": "A stranger copies your photos, contacts your friends and threatens to publish private conversations unless you pay.",
  "scenarioBrief": "Friends send screenshots of a Facebook profile using your name and photos. The profile is messaging people for money. Its operator then sends you a message demanding payment and threatening to publish edited screenshots.",
  "learnerContext": "Social media safety • Everyday life",
  "difficulty": "intermediate",
  "estimatedMinutes": 7,
  "learningObjectives": [
    "Recognise impersonation, image misuse and online blackmail tactics.",
    "Preserve useful evidence without escalating contact.",
    "Report impersonation and warn friends through trusted channels."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [],
  "stages": [
    {
      "id": "facebook-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your first response",
      "prompt": "Friends send screenshots of a Facebook profile using your name and photos. The profile is messaging people for money. Its operator then sends you a message demanding payment and threatening to publish edited screenshots. A stranger copies your photos, contacts your friends and threatens to publish private conversations unless you pay.",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "facebook-1a",
          "optionKey": "report-platform",
          "optionText": "Save profile links, usernames and screenshots, report impersonation through Facebook's official tools, and warn friends through another channel.",
          "feedback": "Correct. Preserve evidence and use platform reporting and trusted contacts rather than negotiating with the impersonator.",
          "consequence": "The profile is reported and friends are alerted.",
          "nextStageId": "facebook-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "facebook-1b",
          "optionKey": "pay-demand",
          "optionText": "Pay immediately so the person promises to delete the profile.",
          "feedback": "Paying does not guarantee deletion and can lead to repeated demands. Avoid sending money or more private material.",
          "consequence": "The impersonator may demand additional payments.",
          "nextStageId": "facebook-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "facebook-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "The account threatens to publish edited screenshots and asks you to move the conversation to a private messaging app. What should you do?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "facebook-2a1",
          "optionKey": "preserve-block",
          "optionText": "Do not threaten or bargain. Preserve the messages and profile details, report the account, block it after evidence is saved, and seek trusted support if threats continue.",
          "feedback": "Correct. Avoid giving the person more information or engaging in a negotiation.",
          "consequence": "You retain evidence and reduce direct contact.",
          "nextStageId": "facebook-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "facebook-2a2",
          "optionKey": "send-more-info",
          "optionText": "Send more personal details to prove the profile is fake.",
          "feedback": "More personal information can be misused. Do not send identity documents or intimate material to an unverified account.",
          "consequence": "The impersonator receives additional material to misuse.",
          "nextStageId": "facebook-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "facebook-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "You need to decide what happens next",
      "prompt": "You have not yet verified the situation. What is the safest next action?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "facebook-2b1",
          "optionKey": "stop-and-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before sending money, information or approving access.",
          "consequence": "You reduce the opportunity for further harm.",
          "nextStageId": "facebook-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "facebook-2b2",
          "optionKey": "continue-under-pressure",
          "optionText": "Continue following the sender's instructions because they insist the matter is urgent.",
          "feedback": "Pressure is not proof. Stop and verify independently before acting.",
          "consequence": "The risk of loss or account compromise increases.",
          "nextStageId": "facebook-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "facebook-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You pause, verify through independently located official channels, protect sensitive information and preserve relevant evidence. Apply the same verification habit before taking action in a real situation.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "facebook-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "The situation may lead to financial loss, identity misuse or account compromise. Stop further interaction, preserve messages and transaction details, contact the relevant provider through official channels and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-fake-recruitment-001",
  "categoryId": "scam-detection-and-fraud-prevention",
  "slug": "fake-recruitment-processing-fee",
  "title": "The Job Offer That Requires a Processing Fee",
  "summary": "A recruiter promises immediate employment but asks you to pay for a form, medical test and guaranteed placement.",
  "scenarioBrief": "You receive a WhatsApp message claiming you have been shortlisted for a well-paid job. The sender uses a company logo and says you must pay ₦8,500 today to secure your interview slot. The email address is a free personal account.",
  "learnerContext": "Jobs and recruitment • Nigeria",
  "difficulty": "beginner",
  "estimatedMinutes": 5,
  "learningObjectives": [
    "Identify warning signs in recruitment scams.",
    "Verify vacancies and recruiters independently.",
    "Avoid paying unverified fees or sharing sensitive identity information."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [],
  "stages": [
    {
      "id": "fake-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your first response",
      "prompt": "You receive a WhatsApp message claiming you have been shortlisted for a well-paid job. The sender uses a company logo and says you must pay ₦8,500 today to secure your interview slot. The email address is a free personal account. A recruiter promises immediate employment but asks you to pay for a form, medical test and guaranteed placement.",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "fake-1a",
          "optionKey": "verify-vacancy",
          "optionText": "Find the vacancy on the employer's official careers page and contact the company using independently sourced details before sharing information.",
          "feedback": "Correct. Logos and forwarded offer letters are easy to copy. Verify the vacancy independently.",
          "consequence": "You avoid paying until the employer confirms the process.",
          "nextStageId": "fake-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "fake-1b",
          "optionKey": "pay-form",
          "optionText": "Pay the form fee because the offer letter looks official.",
          "feedback": "A fee and deadline do not prove a job is genuine. Scammers often imitate real employers.",
          "consequence": "You risk losing money and exposing personal data.",
          "nextStageId": "fake-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "fake-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "The sender says the company has no time for questions and requests your NIN and bank details for payroll before the interview. What is safest?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "fake-2a1",
          "optionKey": "decline-data",
          "optionText": "Do not send sensitive information. Contact the employer through its official website or published phone number and report the suspicious approach if unconfirmed.",
          "feedback": "Correct. Payroll details should not be collected through an unverified chat before a genuine hiring process.",
          "consequence": "Your identity and financial information remain protected.",
          "nextStageId": "fake-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "fake-2a2",
          "optionKey": "send-details",
          "optionText": "Send the information so the company can prepare your employment file.",
          "feedback": "Unverified requests for identity and banking information can enable fraud and identity misuse.",
          "consequence": "Your personal information may be misused.",
          "nextStageId": "fake-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "fake-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "You need to decide what happens next",
      "prompt": "You have not yet verified the situation. What is the safest next action?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "fake-2b1",
          "optionKey": "stop-and-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before sending money, information or approving access.",
          "consequence": "You reduce the opportunity for further harm.",
          "nextStageId": "fake-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "fake-2b2",
          "optionKey": "continue-under-pressure",
          "optionText": "Continue following the sender's instructions because they insist the matter is urgent.",
          "feedback": "Pressure is not proof. Stop and verify independently before acting.",
          "consequence": "The risk of loss or account compromise increases.",
          "nextStageId": "fake-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "fake-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You pause, verify through independently located official channels, protect sensitive information and preserve relevant evidence. Apply the same verification habit before taking action in a real situation.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "fake-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "The situation may lead to financial loss, identity misuse or account compromise. Stop further interaction, preserve messages and transaction details, contact the relevant provider through official channels and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-pos-fake-transfer-001",
  "categoryId": "banking-payments-and-pos-safety",
  "slug": "pos-fake-transfer-alert",
  "title": "The Customer Shows a Fake Transfer Alert",
  "summary": "A customer shows a transfer screenshot and pressures a shop attendant to release goods before the payment appears.",
  "scenarioBrief": "You are helping at a small shop. A customer says they have transferred ₦48,000 and shows a bank alert screenshot. Your merchant account has not received a credit, but the customer says network delays are normal and asks you to release the goods.",
  "learnerContext": "POS and small business safety • Nigeria",
  "difficulty": "beginner",
  "estimatedMinutes": 5,
  "learningObjectives": [
    "Distinguish screenshots and SMS claims from confirmed account credits.",
    "Verify payments using the merchant's own banking channel.",
    "Handle payment disputes calmly and preserve transaction details."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [],
  "stages": [
    {
      "id": "pos-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your first response",
      "prompt": "You are helping at a small shop. A customer says they have transferred ₦48,000 and shows a bank alert screenshot. Your merchant account has not received a credit, but the customer says network delays are normal and asks you to release the goods. A customer shows a transfer screenshot and pressures a shop attendant to release goods before the payment appears.",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "pos-1a",
          "optionKey": "check-own-account",
          "optionText": "Check the merchant account or official bank/POS transaction history yourself before releasing the goods.",
          "feedback": "Correct. A screenshot or customer-presented alert is not proof of settlement. Confirm the credit in your own account.",
          "consequence": "You avoid releasing goods against an unconfirmed payment.",
          "nextStageId": "pos-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "pos-1b",
          "optionKey": "trust-screenshot",
          "optionText": "Release the goods because the screenshot shows a successful transfer.",
          "feedback": "Screenshots can be edited or refer to failed, pending or reversed transfers.",
          "consequence": "The shop may lose the goods and the payment.",
          "nextStageId": "pos-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "pos-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "The customer becomes angry and says you are accusing them of fraud. What should you do?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "pos-2a1",
          "optionKey": "calm-policy",
          "optionText": "Explain calmly that every transfer must reflect in the merchant account, follow the shop's payment policy and keep the transaction reference if supplied.",
          "feedback": "Correct. A consistent payment-verification policy protects both honest customers and the business.",
          "consequence": "You avoid confrontation while maintaining payment controls.",
          "nextStageId": "pos-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "pos-2a2",
          "optionKey": "accept-pressure",
          "optionText": "Release the goods to avoid an argument and check the account later.",
          "feedback": "Pressure is not confirmation. Once goods are released, recovery may be difficult.",
          "consequence": "The business carries the loss if payment never arrives.",
          "nextStageId": "pos-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "pos-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "You need to decide what happens next",
      "prompt": "You have not yet verified the situation. What is the safest next action?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "pos-2b1",
          "optionKey": "stop-and-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before sending money, information or approving access.",
          "consequence": "You reduce the opportunity for further harm.",
          "nextStageId": "pos-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "pos-2b2",
          "optionKey": "continue-under-pressure",
          "optionText": "Continue following the sender's instructions because they insist the matter is urgent.",
          "feedback": "Pressure is not proof. Stop and verify independently before acting.",
          "consequence": "The risk of loss or account compromise increases.",
          "nextStageId": "pos-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "pos-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You pause, verify through independently located official channels, protect sensitive information and preserve relevant evidence. Apply the same verification habit before taking action in a real situation.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "pos-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "The situation may lead to financial loss, identity misuse or account compromise. Stop further interaction, preserve messages and transaction details, contact the relevant provider through official channels and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-sim-swap-001",
  "categoryId": "account-security-and-hijacking",
  "slug": "sim-swap-sudden-network-loss",
  "title": "Your Phone Suddenly Loses Network Signal",
  "summary": "Your SIM stops connecting and password-reset messages begin arriving for accounts linked to your number.",
  "scenarioBrief": "Your phone suddenly displays no service even though other people nearby have network coverage. A friend says they received a password-reset notification for one of your accounts. You suspect someone may have taken over your number through a SIM swap.",
  "learnerContext": "SIM security • Nigeria",
  "difficulty": "intermediate",
  "estimatedMinutes": 6,
  "learningObjectives": [
    "Recognise possible SIM-swap warning signs.",
    "Contact the mobile operator through official channels quickly.",
    "Secure financial and email accounts using a trusted device and stronger authentication."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [],
  "stages": [
    {
      "id": "sim-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your first response",
      "prompt": "Your phone suddenly displays no service even though other people nearby have network coverage. A friend says they received a password-reset notification for one of your accounts. You suspect someone may have taken over your number through a SIM swap. Your SIM stops connecting and password-reset messages begin arriving for accounts linked to your number.",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "sim-1a",
          "optionKey": "operator-now",
          "optionText": "Use another phone to contact your mobile operator through its official customer-care channel and request an urgent check and protection of the line.",
          "feedback": "Correct. Sudden unexplained loss of service can indicate a SIM issue. Contact the operator promptly through a verified channel.",
          "consequence": "You start the process to secure your number.",
          "nextStageId": "sim-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "sim-1b",
          "optionKey": "wait-reboot",
          "optionText": "Assume it is a temporary network issue and wait until tomorrow.",
          "feedback": "A short outage can be ordinary, but paired account-reset alerts make delay risky. Investigate promptly.",
          "consequence": "An attacker may continue receiving calls or SMS codes.",
          "nextStageId": "sim-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "sim-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "You reach your bank from a trusted phone. What additional step should you take?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "sim-2a1",
          "optionKey": "secure-bank-email",
          "optionText": "Ask the bank to check for suspicious activity and secure affected accounts. Change email passwords from a trusted device and review recovery methods and active sessions.",
          "feedback": "Correct. Protect accounts tied to the number, starting with email and financial services.",
          "consequence": "You reduce the chance of further account takeover.",
          "nextStageId": "sim-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "sim-2a2",
          "optionKey": "share-otp",
          "optionText": "Give a caller claiming to be the operator the OTP they request to restore your line.",
          "feedback": "Never disclose OTPs. Verify callers independently; a code can authorize account access or changes.",
          "consequence": "The caller may gain access to another account.",
          "nextStageId": "sim-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "sim-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "You need to decide what happens next",
      "prompt": "You have not yet verified the situation. What is the safest next action?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "sim-2b1",
          "optionKey": "stop-and-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before sending money, information or approving access.",
          "consequence": "You reduce the opportunity for further harm.",
          "nextStageId": "sim-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "sim-2b2",
          "optionKey": "continue-under-pressure",
          "optionText": "Continue following the sender's instructions because they insist the matter is urgent.",
          "feedback": "Pressure is not proof. Stop and verify independently before acting.",
          "consequence": "The risk of loss or account compromise increases.",
          "nextStageId": "sim-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "sim-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You pause, verify through independently located official channels, protect sensitive information and preserve relevant evidence. Apply the same verification habit before taking action in a real situation.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "sim-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "The situation may lead to financial loss, identity misuse or account compromise. Stop further interaction, preserve messages and transaction details, contact the relevant provider through official channels and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-pi-fake-migration-001",
  "categoryId": "crypto-wallet-and-pi-network-safety",
  "slug": "pi-fake-migration-support-message",
  "title": "A Message Promises to Speed Up Your Pi Migration",
  "summary": "An account claiming to be Pi support asks for your wallet passphrase to fix a migration delay.",
  "scenarioBrief": "You receive a direct message from an account using Pi Network branding. It says your migration is delayed and offers to fix it within minutes. The sender provides a link to a wallet page and asks you to enter your 24-word passphrase for verification.",
  "learnerContext": "Pi Network and crypto safety",
  "difficulty": "intermediate",
  "estimatedMinutes": 6,
  "learningObjectives": [
    "Recognise wallet recovery-phrase theft and fake support impersonation.",
    "Keep wallet passphrases private and enter them only in the genuine wallet app when initiating a trusted recovery action.",
    "Verify Pi Network information through official channels."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [],
  "stages": [
    {
      "id": "pi-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your first response",
      "prompt": "You receive a direct message from an account using Pi Network branding. It says your migration is delayed and offers to fix it within minutes. The sender provides a link to a wallet page and asks you to enter your 24-word passphrase for verification. An account claiming to be Pi support asks for your wallet passphrase to fix a migration delay.",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "pi-1a",
          "optionKey": "never-share",
          "optionText": "Do not open the link or enter your passphrase. Check announcements through official Pi Network channels and use the genuine Pi Wallet interface only when necessary.",
          "feedback": "Correct. Anyone with the passphrase may control the wallet. Support staff should never need you to disclose it.",
          "consequence": "Your wallet secret remains private.",
          "nextStageId": "pi-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "pi-1b",
          "optionKey": "enter-phrase",
          "optionText": "Enter the passphrase because the message says it is needed to verify your migration.",
          "feedback": "A migration-support message cannot make sharing a wallet secret safe. A fake page can steal the phrase immediately.",
          "consequence": "The attacker may gain control of the wallet.",
          "nextStageId": "pi-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "pi-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "The sender replies that your account will be permanently excluded unless you act in ten minutes. What now?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "pi-2a1",
          "optionKey": "block-report",
          "optionText": "Ignore the pressure, preserve the sender details and URL without opening it, report the account, and verify status using official Pi channels.",
          "feedback": "Correct. Urgency and threats are common tactics. Do not connect your wallet or disclose secrets.",
          "consequence": "You avoid the phishing page and can report the impersonation.",
          "nextStageId": "pi-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "pi-2a2",
          "optionKey": "connect-wallet",
          "optionText": "Connect your wallet to the page but do not enter the phrase yet.",
          "feedback": "Connecting to an unknown site can still expose you to malicious signing or approval requests. Do not interact with it.",
          "consequence": "You may be exposed to a malicious wallet request.",
          "nextStageId": "pi-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "pi-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "You need to decide what happens next",
      "prompt": "You have not yet verified the situation. What is the safest next action?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "pi-2b1",
          "optionKey": "stop-and-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before sending money, information or approving access.",
          "consequence": "You reduce the opportunity for further harm.",
          "nextStageId": "pi-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "pi-2b2",
          "optionKey": "continue-under-pressure",
          "optionText": "Continue following the sender's instructions because they insist the matter is urgent.",
          "feedback": "Pressure is not proof. Stop and verify independently before acting.",
          "consequence": "The risk of loss or account compromise increases.",
          "nextStageId": "pi-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "pi-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You pause, verify through independently located official channels, protect sensitive information and preserve relevant evidence. Apply the same verification habit before taking action in a real situation.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "pi-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "The situation may lead to financial loss, identity misuse or account compromise. Stop further interaction, preserve messages and transaction details, contact the relevant provider through official channels and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
}
,
{
  "id": "ct-romance-investment-001",
  "categoryId": "social-engineering",
  "slug": "romance-scam-investment-pressure",
  "title": "A New Online Friend Wants You to Invest",
  "summary": "A person you met online builds trust, then offers a guaranteed crypto investment and asks you to send money.",
  "scenarioBrief": "You have chatted with someone on Facebook for several weeks. They are affectionate and attentive. They show screenshots of large investment profits and say they can help you earn daily returns. They ask you to install an unfamiliar trading app and transfer money to a wallet they provide.",
  "learnerContext": "Romance and investment fraud • Everyday life",
  "difficulty": "intermediate",
  "estimatedMinutes": 7,
  "learningObjectives": [
    "Recognise romance-based grooming and investment fraud warning signs.",
    "Verify financial services independently and reject guaranteed returns.",
    "Protect money and preserve evidence when a relationship becomes coercive."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [],
  "stages": [
    {
      "id": "romance-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "The person says the investment is a way to build a future together and asks you to start with ₦20,000 today. What is the safest response?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "romance-1a",
          "optionKey": "pause-verify",
          "optionText": "Do not send money or install the app. Independently research the platform and discuss the pressure with someone you trust.",
          "feedback": "Correct. Emotional trust is not financial verification, and guaranteed returns are a warning sign.",
          "consequence": "You avoid transferring funds to an unverified platform.",
          "nextStageId": "romance-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "romance-1b",
          "optionKey": "send-starter",
          "optionText": "Send the starter amount because you trust the person and can withdraw the profit later.",
          "feedback": "A small first payment can be used to build confidence before larger demands.",
          "consequence": "You may be drawn into escalating deposits.",
          "nextStageId": "romance-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "romance-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "The person becomes angry and says you do not love or trust them unless you borrow money to invest. What should you do?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "romance-2a1",
          "optionKey": "end-pressure",
          "optionText": "Refuse to borrow or send money, stop engaging with the financial pitch, preserve messages and seek trusted support.",
          "feedback": "Correct. Emotional pressure and requests to borrow are serious warning signs.",
          "consequence": "You protect yourself from further financial and emotional coercion.",
          "nextStageId": "romance-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "romance-2a2",
          "optionKey": "borrow-send",
          "optionText": "Borrow money quickly to prove your commitment.",
          "feedback": "A genuine relationship does not require risky payments or borrowing for an unverified investment.",
          "consequence": "Your financial exposure increases.",
          "nextStageId": "romance-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "romance-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "Pause and reconsider",
      "prompt": "You are still exposed to the situation. What is the safest next step?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "romance-2b1",
          "optionKey": "stop-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before taking action.",
          "consequence": "You reduce the risk of further harm.",
          "nextStageId": "romance-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "romance-2b2",
          "optionKey": "continue-pressure",
          "optionText": "Continue because the sender insists the matter is urgent.",
          "feedback": "Urgency is not proof. Stop and verify independently.",
          "consequence": "The risk of loss or compromise increases.",
          "nextStageId": "romance-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "romance-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You paused, protected sensitive information and used a trusted independent channel. Preserve relevant evidence and review the security of any affected accounts or services.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "romance-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction. Preserve relevant messages and transaction details, contact the relevant provider through an official channel, and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-supplier-invoice-001",
  "categoryId": "business-and-workplace-security",
  "slug": "supplier-bank-account-change",
  "title": "A Supplier Sends New Bank Details",
  "summary": "An email that looks like it came from a regular supplier asks you to pay an invoice into a different account.",
  "scenarioBrief": "Your small business receives an invoice from a familiar supplier. A follow-up email says their bank account has changed and asks you to pay today. The sender address is almost identical to the supplier's usual address, with one extra character.",
  "learnerContext": "Small business protection • Nigeria",
  "difficulty": "intermediate",
  "estimatedMinutes": 6,
  "learningObjectives": [
    "Recognise business email compromise and invoice redirection.",
    "Verify changes to payment instructions using a previously known contact channel.",
    "Preserve suspicious messages and strengthen payment approval procedures."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-supplier-001",
    "promptTitle": "Inspect a supplier bank-detail change request",
    "instructions": "Compare the sender identity and payment instruction. Decide what must be verified outside this message.",
    "simulatedEvidence": [
      {
        "label": "Fictional invoice email",
        "filename": "SIMULATED_supplier_account_change.eml.txt",
        "content": "From: accounts@brightstar-suppller.example\\nSubject: URGENT — New bank account for invoice 1048\\nPlease ignore our previous account and pay today into: Example Bank / 0000000000 / Sample Recipient. Do not call the office because our lines are busy.\\n\\nTraining clues: lookalike sender spelling; changed account; urgency; discourages independent contact.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
  {
    "id": "supplier-q1",
    "question": "What should be verified before paying this invoice?",
    "options": [
      {
        "id": "a",
        "text": "The new bank details through a previously known supplier phone number"
      },
      {
        "id": "b",
        "text": "The logo in the email"
      },
      {
        "id": "c",
        "text": "The sender's urgent deadline"
      }
    ],
    "correctOptionId": "a",
    "explanation": "A changed payment destination must be confirmed through a trusted contact method already on file, not through details supplied in the suspicious email."
  }
]
  }
],
  "stages": [
    {
      "id": "supplier-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "The new account details arrive just before the payment deadline. What should you do?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "supplier-1a",
          "optionKey": "call-known-number",
          "optionText": "Pause payment and call the supplier using a phone number already on file, not the number in the new email.",
          "feedback": "Correct. Independently confirm account changes through a trusted, previously established channel.",
          "consequence": "You prevent an unverified payment redirection.",
          "nextStageId": "supplier-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "supplier-1b",
          "optionKey": "pay-new-account",
          "optionText": "Pay the new account because the invoice and supplier logo look familiar.",
          "feedback": "An attacker can copy logos and imitate email addresses. Bank-detail changes need independent confirmation.",
          "consequence": "Money could be sent to a fraudster's account.",
          "nextStageId": "supplier-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "supplier-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "Your usual contact confirms they did not send the change. What should you do next?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "supplier-2a1",
          "optionKey": "preserve-alert",
          "optionText": "Preserve the email and headers, alert the supplier through the known channel, notify your finance team and follow your bank's guidance if payment was attempted.",
          "feedback": "Correct. Evidence and prompt notification help contain business email compromise.",
          "consequence": "Your business can investigate and warn relevant parties.",
          "nextStageId": "supplier-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "supplier-2a2",
          "optionKey": "delete-only",
          "optionText": "Delete the email and carry on without telling anyone.",
          "feedback": "Deleting alone loses evidence and leaves the supplier and colleagues unaware of the impersonation.",
          "consequence": "The attacker may target another invoice or staff member.",
          "nextStageId": "supplier-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "supplier-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "Pause and reconsider",
      "prompt": "You are still exposed to the situation. What is the safest next step?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "supplier-2b1",
          "optionKey": "stop-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before taking action.",
          "consequence": "You reduce the risk of further harm.",
          "nextStageId": "supplier-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "supplier-2b2",
          "optionKey": "continue-pressure",
          "optionText": "Continue because the sender insists the matter is urgent.",
          "feedback": "Urgency is not proof. Stop and verify independently.",
          "consequence": "The risk of loss or compromise increases.",
          "nextStageId": "supplier-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "supplier-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You paused, protected sensitive information and used a trusted independent channel. Preserve relevant evidence and review the security of any affected accounts or services.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "supplier-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction. Preserve relevant messages and transaction details, contact the relevant provider through an official channel, and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-wallet-malicious-approval-001",
  "categoryId": "crypto-wallet-and-pi-network-safety",
  "slug": "unexpected-wallet-token-approval",
  "title": "A Website Asks You to Approve a Wallet Transaction",
  "summary": "A token reward page asks you to connect your wallet and approve an unfamiliar contract with broad spending permissions.",
  "scenarioBrief": "A social media post promises free tokens for community members. The page connects to your crypto wallet and displays an approval request. The contract and requested permissions are unfamiliar, and the page urges you to approve before the offer expires.",
  "learnerContext": "Crypto wallet safety",
  "difficulty": "advanced",
  "estimatedMinutes": 7,
  "learningObjectives": [
    "Understand that wallet approvals can grant permissions beyond a simple connection.",
    "Inspect transaction details and contract permissions before signing.",
    "Reject unexpected approvals and use trusted wallet security guidance."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-wallet-001",
    "promptTitle": "Inspect a fictional wallet approval request",
    "instructions": "Read the mock transaction description. Decide what should be verified before signing.",
    "simulatedEvidence": [
      {
        "label": "Fictional wallet prompt",
        "content": "[SIMULATED WALLET PROMPT]\nSite: claim-reward.example\nAction: Approve token spending\nRequested permission: Unfamiliar contract requests broad token allowance\nBanner: Sign within 60 seconds or lose your reward.\n\nTraining clues: unfamiliar contract; broad allowance; countdown; unsolicited reward.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
      {
        "id": "wallet-q1",
        "question": "What should you do with this request?",
        "options": [
          {
            "id": "a",
            "text": "Approve because the reward is free"
          },
          {
            "id": "b",
            "text": "Reject it and independently verify the project and contract"
          },
          {
            "id": "c",
            "text": "Share your recovery phrase with support"
          }
        ],
        "correctOptionId": "b",
        "explanation": "A token approval can grant spending permissions. Never sign an unfamiliar request under time pressure or share a recovery phrase."
      }
    ]
  }
],
  "stages": [
    {
      "id": "approval-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "The page says the approval is free and necessary to claim the reward. What is safest?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "approval-1a",
          "optionKey": "reject-inspect",
          "optionText": "Reject the request. Do not sign an unfamiliar transaction; verify the project and contract using independent trusted sources.",
          "feedback": "Correct. A signature or token approval can authorize actions with real financial consequences.",
          "consequence": "Your wallet is not exposed to an unverified permission request.",
          "nextStageId": "approval-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "approval-1b",
          "optionKey": "approve-fast",
          "optionText": "Approve because the page only asks to connect and claim a free reward.",
          "feedback": "Approval requests can grant spending permissions or authorize malicious actions. Free rewards can be lures.",
          "consequence": "The contract may gain dangerous permissions over your assets.",
          "nextStageId": "approval-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "approval-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "You already approved it and now suspect the site was malicious. What next?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "approval-2a1",
          "optionKey": "revoke-trusted",
          "optionText": "Use a trusted device and the wallet's official security guidance to review and revoke risky permissions where supported; move remaining assets to a secure wallet if compromise is suspected.",
          "feedback": "Correct. Treat unexpected approvals seriously and act through trusted wallet tools, never links sent by the suspicious page.",
          "consequence": "You reduce ongoing exposure and preserve transaction details.",
          "nextStageId": "approval-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "approval-2a2",
          "optionKey": "enter-phrase",
          "optionText": "Return to the reward page and enter your recovery phrase so it can reverse the approval.",
          "feedback": "A recovery phrase must never be given to a website or support agent. It cannot safely reverse an approval.",
          "consequence": "Your entire wallet could be compromised.",
          "nextStageId": "approval-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "approval-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "Pause and reconsider",
      "prompt": "You are still exposed to the situation. What is the safest next step?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "approval-2b1",
          "optionKey": "stop-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before taking action.",
          "consequence": "You reduce the risk of further harm.",
          "nextStageId": "approval-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "approval-2b2",
          "optionKey": "continue-pressure",
          "optionText": "Continue because the sender insists the matter is urgent.",
          "feedback": "Urgency is not proof. Stop and verify independently.",
          "consequence": "The risk of loss or compromise increases.",
          "nextStageId": "approval-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "approval-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You paused, protected sensitive information and used a trusted independent channel. Preserve relevant evidence and review the security of any affected accounts or services.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "approval-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction. Preserve relevant messages and transaction details, contact the relevant provider through an official channel, and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-stolen-phone-001",
  "categoryId": "phone-device-and-application-security",
  "slug": "stolen-phone-account-protection",
  "title": "Your Phone Is Stolen at a Busy Bus Stop",
  "summary": "Your phone is missing, and it contains banking apps, email and messaging accounts.",
  "scenarioBrief": "You discover your phone is missing after boarding a bus. It has a screen lock, but you are unsure whether notifications show message previews. Your SIM and banking apps are on the device.",
  "learnerContext": "Device theft and recovery • Everyday life",
  "difficulty": "intermediate",
  "estimatedMinutes": 7,
  "learningObjectives": [
    "Prioritise account and SIM protection after device theft.",
    "Use official device-location and remote-lock tools safely.",
    "Report the incident and preserve device identifiers without sharing them publicly."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-stolen-001",
    "promptTitle": "Review a fictional stolen-phone incident note",
    "instructions": "Choose which actions should be prioritised. All identifiers are placeholders.",
    "simulatedEvidence": [
      {
        "label": "Fictional incident note",
        "content": "[SIMULATED INCIDENT NOTE]\nDevice: Demo Android handset\nSIM: Active at time of theft\nApps: Email, messaging and mobile banking\nDevice identifier: DEMO-IMEI-000000\n\nTraining clues: SIM control; email access; banking sessions; device lock and remote-lock options.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
      {
        "id": "stolen-q1",
        "question": "Which response best reduces immediate risk?",
        "options": [
          {
            "id": "a",
            "text": "Post the device identifier and phone number publicly"
          },
          {
            "id": "b",
            "text": "Contact the mobile operator and bank, secure email and use official device-lock tools"
          },
          {
            "id": "c",
            "text": "Pay an unknown person who claims to track phones"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Protect the SIM and financial access, secure the email account used for password resets and use official device-lock services. Do not publish identifiers or trust unofficial trackers."
      }
    ]
  }
],
  "stages": [
    {
      "id": "stolen-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "What should you do first from a trusted device or another phone?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "stolen-1a",
          "optionKey": "secure-line",
          "optionText": "Contact your mobile operator through its official channel to block or protect the SIM, and contact your bank to secure mobile banking access.",
          "feedback": "Correct. Protecting the number and financial access quickly can reduce account takeover risk.",
          "consequence": "Your SIM and financial accounts receive urgent protection.",
          "nextStageId": "stolen-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "stolen-1b",
          "optionKey": "post-details",
          "optionText": "Post your phone number, IMEI and personal details publicly asking strangers to help track it.",
          "feedback": "Publicly sharing identifiers and personal data can create additional privacy and fraud risks.",
          "consequence": "Your information may be misused by strangers.",
          "nextStageId": "stolen-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "stolen-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "You can access your account from another trusted device. What is the next safe action?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "stolen-2a1",
          "optionKey": "remote-secure",
          "optionText": "Use the official device-finding service to lock or mark the phone lost, change critical account passwords and review active sessions.",
          "feedback": "Correct. Use official services, secure email first and sign out sessions where possible.",
          "consequence": "You reduce access to data and linked accounts.",
          "nextStageId": "stolen-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "stolen-2a2",
          "optionKey": "meet-tracker",
          "optionText": "Meet someone who claims to have tracked the phone and asks you to pay a release fee in cash.",
          "feedback": "Do not trust unofficial recovery claims or meet strangers alone. Report theft through appropriate official channels.",
          "consequence": "You may face another scam or personal safety risk.",
          "nextStageId": "stolen-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "stolen-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "Pause and reconsider",
      "prompt": "You are still exposed to the situation. What is the safest next step?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "stolen-2b1",
          "optionKey": "stop-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before taking action.",
          "consequence": "You reduce the risk of further harm.",
          "nextStageId": "stolen-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "stolen-2b2",
          "optionKey": "continue-pressure",
          "optionText": "Continue because the sender insists the matter is urgent.",
          "feedback": "Urgency is not proof. Stop and verify independently.",
          "consequence": "The risk of loss or compromise increases.",
          "nextStageId": "stolen-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "stolen-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You paused, protected sensitive information and used a trusted independent channel. Preserve relevant evidence and review the security of any affected accounts or services.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "stolen-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction. Preserve relevant messages and transaction details, contact the relevant provider through an official channel, and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-fake-bank-support-001",
  "categoryId": "banking-payments-and-pos-safety",
  "slug": "fake-bank-customer-care-call",
  "title": "A Caller Claims Your Bank Account Is Under Attack",
  "summary": "A caller claiming to be bank security asks you to read out an OTP to stop a suspicious transfer.",
  "scenarioBrief": "You receive a call from someone who knows your name and the name of your bank. They claim there is an attempted transfer and say they can block it if you read out the OTP that has just arrived by SMS.",
  "learnerContext": "Banking and impersonation • Nigeria",
  "difficulty": "beginner",
  "estimatedMinutes": 5,
  "learningObjectives": [
    "Recognise bank-support impersonation and OTP theft.",
    "End suspicious calls and independently contact the bank.",
    "Report suspected unauthorised transactions promptly."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-bankcall-001",
    "promptTitle": "Inspect a fictional bank-support call transcript",
    "instructions": "Identify the request that an incoming caller should never ask you to disclose.",
    "simulatedEvidence": [
      {
        "label": "Fictional call transcript",
        "content": "[SIMULATED CALL TRANSCRIPT]\nCaller: I am from bank security. An attacker is moving your money. Read me the OTP you just received so I can cancel it. Do not hang up.\n\nTraining clues: incoming caller; OTP request; urgency; discourages independent contact.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
      {
        "id": "bankcall-q1",
        "question": "What is the safest action?",
        "options": [
          {
            "id": "a",
            "text": "Read the OTP to stop the transfer"
          },
          {
            "id": "b",
            "text": "End the call and contact the bank through an independently verified official channel"
          },
          {
            "id": "c",
            "text": "Ask the caller to send another OTP"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Never disclose an OTP to an incoming caller. End the call and contact your bank using a trusted number or official app."
      }
    ]
  }
],
  "stages": [
    {
      "id": "bankcall-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "The caller sounds professional and says the OTP is needed to cancel the transfer. What do you do?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "bankcall-1a",
          "optionKey": "hangup-official",
          "optionText": "Do not share the OTP. End the call and contact your bank using the number on your card or its official app or website.",
          "feedback": "Correct. Never disclose an OTP to an incoming caller. Contact the bank independently.",
          "consequence": "The caller cannot use the code you kept private.",
          "nextStageId": "bankcall-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "bankcall-1b",
          "optionKey": "read-otp",
          "optionText": "Read the OTP because the caller says they are stopping fraud.",
          "feedback": "An OTP may authorise a transaction or account action. A caller's claim does not make disclosure safe.",
          "consequence": "The caller may gain access or approve an action.",
          "nextStageId": "bankcall-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "bankcall-2a",
      "stageKey": "follow-up",
      "type": "decision",
      "title": "A new development",
      "prompt": "You notice a transaction you do not recognise. What now?",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "bankcall-2a1",
          "optionKey": "report-bank",
          "optionText": "Contact the bank immediately through its official channel, request a block or investigation, and keep the transaction reference and messages.",
          "feedback": "Correct. Prompt reporting gives the bank a chance to act and creates a record.",
          "consequence": "You begin the formal response and evidence trail.",
          "nextStageId": "bankcall-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "bankcall-2a2",
          "optionKey": "call-back-number",
          "optionText": "Call the number the suspicious caller sends you to resolve the issue.",
          "feedback": "That number may belong to the same fraud operation. Find contact details independently.",
          "consequence": "You may be redirected to another impersonator.",
          "nextStageId": "bankcall-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "bankcall-2b",
      "stageKey": "alternate-follow-up",
      "type": "decision",
      "title": "Pause and reconsider",
      "prompt": "You are still exposed to the situation. What is the safest next step?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "bankcall-2b1",
          "optionKey": "stop-verify",
          "optionText": "Stop the interaction and verify independently using a trusted official channel.",
          "feedback": "Correct. Pause and verify before taking action.",
          "consequence": "You reduce the risk of further harm.",
          "nextStageId": "bankcall-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "bankcall-2b2",
          "optionKey": "continue-pressure",
          "optionText": "Continue because the sender insists the matter is urgent.",
          "feedback": "Urgency is not proof. Stop and verify independently.",
          "consequence": "The risk of loss or compromise increases.",
          "nextStageId": "bankcall-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "bankcall-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You paused, protected sensitive information and used a trusted independent channel. Preserve relevant evidence and review the security of any affected accounts or services.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "bankcall-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction. Preserve relevant messages and transaction details, contact the relevant provider through an official channel, and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-family-child-safety-001",
  "categoryId": "social-media-privacy-and-fake-profiles",
  "slug": "child-online-contact-and-grooming",
  "title": "A Stranger Keeps Messaging Your Child",
  "summary": "A new online contact asks your child to move to a private chat and keep the friendship secret.",
  "scenarioBrief": "Your child shows you messages from a gaming contact who has been asking personal questions, requesting photos and suggesting they chat on another app. The contact says parents would not understand and asks your child not to tell anyone.",
  "learnerContext": "Family and child online safety • Everyday life",
  "difficulty": "beginner",
  "estimatedMinutes": 6,
  "learningObjectives": [
    "Recognise secrecy, personal questions and off-platform contact as grooming warning signs.",
    "Respond calmly so a child feels safe reporting uncomfortable interactions.",
    "Use platform safety tools and preserve evidence without confronting the suspected offender."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-child-001",
    "promptTitle": "Review a fictional gaming chat",
    "instructions": "Identify the behaviour that should prompt a calm safeguarding response. No real images are used.",
    "simulatedEvidence": [
      {
        "label": "Fictional chat excerpt",
        "content": "[SIMULATED CHAT]\nNew contact: How old are you? Which school do you attend? Send me a private photo. Let's move to another app and don't tell your parents.\n\nTraining clues: personal location questions; request for private image; secrecy; moving to private channel.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
      {
        "id": "child-q1",
        "question": "Which combination is most concerning?",
        "options": [
          {
            "id": "a",
            "text": "Asking about a game"
          },
          {
            "id": "b",
            "text": "Requesting personal details and a private image while insisting on secrecy"
          },
          {
            "id": "c",
            "text": "Using a gaming username"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Requests for identifying details or private images, secrecy and moving conversations away from visible moderation are warning signs. Listen calmly, preserve evidence and use platform safety tools."
      }
    ]
  }
],
  "stages": [
    {
      "id": "family-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "The contact asks your child to share their school, location and a private photo. How should you respond?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "family-1a",
          "optionKey": "safe-choice",
          "optionText": "Pause and use a trusted, independently verified channel or service. Do not share secrets or pay under pressure.",
          "feedback": "Correct. A pause and independent verification protect you from manipulation.",
          "consequence": "You reduce the immediate risk.",
          "nextStageId": "family-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "family-1b",
          "optionKey": "unsafe-choice",
          "optionText": "Follow the urgent instructions without checking because the person or page looks convincing.",
          "feedback": "Appearance and urgency are not proof of legitimacy.",
          "consequence": "You may expose yourself or others to harm.",
          "nextStageId": "family-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "family-2a",
      "stageKey": "safe-follow-up",
      "type": "decision",
      "title": "Take the protective next step",
      "prompt": "You have reassured your child and the messages are still available. What should you do next? ",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "family-2a1",
          "optionKey": "protect-report",
          "optionText": "Protect affected accounts or people, report through a trusted official channel and preserve relevant evidence.",
          "feedback": "Correct. Containment, reporting and evidence preservation support recovery.",
          "consequence": "You reduce further exposure and create a useful record.",
          "nextStageId": "family-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "family-2a2",
          "optionKey": "ignore-warning",
          "optionText": "Ignore the warning and continue as normal.",
          "feedback": "Ignoring credible warning signs can allow harm to continue.",
          "consequence": "The risk remains unresolved.",
          "nextStageId": "family-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "family-2b",
      "stageKey": "unsafe-follow-up",
      "type": "decision",
      "title": "Reconsider before the situation escalates",
      "prompt": "The situation is becoming more urgent. What should you do now?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "family-2b1",
          "optionKey": "stop-check",
          "optionText": "Stop the interaction and verify independently before taking any further action.",
          "feedback": "Correct. You can still stop, verify and protect yourself.",
          "consequence": "You prevent additional exposure.",
          "nextStageId": "family-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "family-2b2",
          "optionKey": "continue-share",
          "optionText": "Continue following the unverified instructions.",
          "feedback": "Pressure is a warning sign, not a reason to comply.",
          "consequence": "The risk of harm increases.",
          "nextStageId": "family-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "family-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You stop the risky interaction, protect the people or accounts involved, report through a trusted channel and preserve relevant evidence. Never share passwords, OTPs, recovery phrases or intimate material as part of a verification or recovery process.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "family-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction now. Do not send money or sensitive information. Secure affected accounts using official services, seek trusted help, report the incident and preserve relevant evidence.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-sextortion-001",
  "categoryId": "social-media-privacy-and-fake-profiles",
  "slug": "intimate-image-blackmail-threat",
  "title": "Someone Threatens to Share a Private Image",
  "summary": "A person online threatens to publish an intimate image unless you pay or send more material.",
  "scenarioBrief": "After a private online conversation, an account threatens to share an intimate image with your contacts unless you transfer money immediately. The person says paying once will make the problem disappear.",
  "learnerContext": "Online blackmail and personal safety",
  "difficulty": "intermediate",
  "estimatedMinutes": 7,
  "learningObjectives": [
    "Recognise sextortion and avoid escalating demands.",
    "Preserve evidence and report through platform and appropriate support channels.",
    "Seek trusted help and avoid sharing additional images, money or account credentials."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-sextort-001",
    "promptTitle": "Inspect a fictional blackmail threat",
    "instructions": "This text-only example contains no intimate image.",
    "simulatedEvidence": [
      {
        "label": "Fictional threat message",
        "content": "[SIMULATED MESSAGE]\nI will send your private picture to everyone you know unless you transfer money in 30 minutes. If you pay, I may ask for more later.\n\nTraining clues: threat to distribute private material; payment demand; deadline; repeat extortion risk.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
      {
        "id": "sextort-q1",
        "question": "What is the safest immediate response?",
        "options": [
          {
            "id": "a",
            "text": "Pay quickly to make the threat disappear"
          },
          {
            "id": "b",
            "text": "Send more material to negotiate"
          },
          {
            "id": "c",
            "text": "Do not pay or send more material; preserve the threat and seek trusted reporting support"
          }
        ],
        "correctOptionId": "c",
        "explanation": "Payment does not guarantee deletion and can lead to further demands. Preserve messages and account details, report through the platform and appropriate support channels, and seek trusted help."
      }
    ]
  }
],
  "stages": [
    {
      "id": "sextort-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "The person demands money and threatens to send the image to your family. What is the safest response?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "sextort-1a",
          "optionKey": "safe-choice",
          "optionText": "Pause and use a trusted, independently verified channel or service. Do not share secrets or pay under pressure.",
          "feedback": "Correct. A pause and independent verification protect you from manipulation.",
          "consequence": "You reduce the immediate risk.",
          "nextStageId": "sextort-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "sextort-1b",
          "optionKey": "unsafe-choice",
          "optionText": "Follow the urgent instructions without checking because the person or page looks convincing.",
          "feedback": "Appearance and urgency are not proof of legitimacy.",
          "consequence": "You may expose yourself or others to harm.",
          "nextStageId": "sextort-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "sextort-2a",
      "stageKey": "safe-follow-up",
      "type": "decision",
      "title": "Take the protective next step",
      "prompt": "The account sends another threat and increases the amount demanded. What should you do? ",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "sextort-2a1",
          "optionKey": "protect-report",
          "optionText": "Protect affected accounts or people, report through a trusted official channel and preserve relevant evidence.",
          "feedback": "Correct. Containment, reporting and evidence preservation support recovery.",
          "consequence": "You reduce further exposure and create a useful record.",
          "nextStageId": "sextort-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "sextort-2a2",
          "optionKey": "ignore-warning",
          "optionText": "Ignore the warning and continue as normal.",
          "feedback": "Ignoring credible warning signs can allow harm to continue.",
          "consequence": "The risk remains unresolved.",
          "nextStageId": "sextort-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "sextort-2b",
      "stageKey": "unsafe-follow-up",
      "type": "decision",
      "title": "Reconsider before the situation escalates",
      "prompt": "The situation is becoming more urgent. What should you do now?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "sextort-2b1",
          "optionKey": "stop-check",
          "optionText": "Stop the interaction and verify independently before taking any further action.",
          "feedback": "Correct. You can still stop, verify and protect yourself.",
          "consequence": "You prevent additional exposure.",
          "nextStageId": "sextort-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "sextort-2b2",
          "optionKey": "continue-share",
          "optionText": "Continue following the unverified instructions.",
          "feedback": "Pressure is a warning sign, not a reason to comply.",
          "consequence": "The risk of harm increases.",
          "nextStageId": "sextort-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "sextort-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You stop the risky interaction, protect the people or accounts involved, report through a trusted channel and preserve relevant evidence. Never share passwords, OTPs, recovery phrases or intimate material as part of a verification or recovery process.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "sextort-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction now. Do not send money or sensitive information. Secure affected accounts using official services, seek trusted help, report the incident and preserve relevant evidence.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-fake-shop-001",
  "categoryId": "scam-detection-and-fraud-prevention",
  "slug": "fake-online-shop-payment-trap",
  "title": "The Online Shop Offers a Phone at an Unbelievable Price",
  "summary": "A social media seller pressures you to transfer full payment to a personal account before delivery.",
  "scenarioBrief": "You find a social media shop advertising a popular phone far below normal market price. The seller has copied product photos and several comments praising the shop. They insist on immediate transfer to a personal account and refuse collection or safer payment options.",
  "learnerContext": "Online shopping fraud • Nigeria",
  "difficulty": "beginner",
  "estimatedMinutes": 5,
  "learningObjectives": [
    "Identify fake-shop warning signs and manipulated social proof.",
    "Verify a seller independently and use safer payment methods.",
    "Respond quickly if a payment has already been made."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-shop-001",
    "promptTitle": "Check a suspicious online shop offer",
    "instructions": "Identify the warning signs before deciding whether to make payment.",
    "simulatedEvidence": [
      {
        "label": "Fictional shop advert",
        "content": "[SIMULATED LISTING]\\nBrand-new smartphone — ₦45,000 (usual price much higher). Pay 100% now to this personal account. No pickup, no inspection, no refund. Offer expires in 8 minutes.\\n\\nTraining clues: implausible price; advance transfer; refusal of safer options; countdown pressure.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
  {
    "id": "shop-q1",
    "question": "Which combination should make you stop before paying?",
    "options": [
      {
        "id": "a",
        "text": "Product photo and product description"
      },
      {
        "id": "b",
        "text": "Unusually low price, full advance transfer and refusal of safer options"
      },
      {
        "id": "c",
        "text": "A social media account name"
      }
    ],
    "correctOptionId": "b",
    "explanation": "The combination of an implausible price, pressure to transfer to a personal account and refusal of inspection or safer payment methods is highly suspicious."
  }
]
  }
],
  "stages": [
    {
      "id": "shop-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "The seller says the discount expires in ten minutes and requests a bank transfer. What should you do?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "shop-1a",
          "optionKey": "safe-choice",
          "optionText": "Pause and use a trusted, independently verified channel or service. Do not share secrets or pay under pressure.",
          "feedback": "Correct. A pause and independent verification protect you from manipulation.",
          "consequence": "You reduce the immediate risk.",
          "nextStageId": "shop-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "shop-1b",
          "optionKey": "unsafe-choice",
          "optionText": "Follow the urgent instructions without checking because the person or page looks convincing.",
          "feedback": "Appearance and urgency are not proof of legitimacy.",
          "consequence": "You may expose yourself or others to harm.",
          "nextStageId": "shop-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "shop-2a",
      "stageKey": "safe-follow-up",
      "type": "decision",
      "title": "Take the protective next step",
      "prompt": "You search independently and find complaints that buyers never receive their items. What next? ",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "shop-2a1",
          "optionKey": "protect-report",
          "optionText": "Protect affected accounts or people, report through a trusted official channel and preserve relevant evidence.",
          "feedback": "Correct. Containment, reporting and evidence preservation support recovery.",
          "consequence": "You reduce further exposure and create a useful record.",
          "nextStageId": "shop-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "shop-2a2",
          "optionKey": "ignore-warning",
          "optionText": "Ignore the warning and continue as normal.",
          "feedback": "Ignoring credible warning signs can allow harm to continue.",
          "consequence": "The risk remains unresolved.",
          "nextStageId": "shop-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "shop-2b",
      "stageKey": "unsafe-follow-up",
      "type": "decision",
      "title": "Reconsider before the situation escalates",
      "prompt": "The situation is becoming more urgent. What should you do now?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "shop-2b1",
          "optionKey": "stop-check",
          "optionText": "Stop the interaction and verify independently before taking any further action.",
          "feedback": "Correct. You can still stop, verify and protect yourself.",
          "consequence": "You prevent additional exposure.",
          "nextStageId": "shop-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "shop-2b2",
          "optionKey": "continue-share",
          "optionText": "Continue following the unverified instructions.",
          "feedback": "Pressure is a warning sign, not a reason to comply.",
          "consequence": "The risk of harm increases.",
          "nextStageId": "shop-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "shop-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You stop the risky interaction, protect the people or accounts involved, report through a trusted channel and preserve relevant evidence. Never share passwords, OTPs, recovery phrases or intimate material as part of a verification or recovery process.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "shop-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction now. Do not send money or sensitive information. Secure affected accounts using official services, seek trusted help, report the incident and preserve relevant evidence.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-account-recovery-fraud-001",
  "categoryId": "account-security-and-hijacking",
  "slug": "fake-account-recovery-agent",
  "title": "A Recovery Agent Promises to Restore Your Account",
  "summary": "An unofficial support account claims it can recover your hacked account if you provide an OTP or recovery phrase.",
  "scenarioBrief": "You post that your social media account was hacked. Someone claiming to be a recovery specialist contacts you, promises guaranteed recovery and asks for a fee plus the login code sent to your phone.",
  "learnerContext": "Account recovery and impersonation",
  "difficulty": "intermediate",
  "estimatedMinutes": 6,
  "learningObjectives": [
    "Distinguish official account recovery from recovery-agent scams.",
    "Keep OTPs, passwords and recovery phrases private.",
    "Use official recovery routes and secure linked email and phone accounts."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-recovery-001",
    "promptTitle": "Inspect a fake account-recovery offer",
    "instructions": "Identify what the supposed recovery agent wants to obtain.",
    "simulatedEvidence": [
      {
        "label": "Fictional direct message",
        "content": "[SIMULATED MESSAGE]\nI am an account recovery expert. Pay my recovery fee and send the six-digit code from your SMS. I can guarantee your account back in 10 minutes.\n\nTraining clues: unsolicited agent; guaranteed result; fee; OTP request.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
      {
        "id": "recovery-q1",
        "question": "Which detail makes this a dangerous recovery offer?",
        "options": [
          {
            "id": "a",
            "text": "It promises quick guaranteed recovery and requests an OTP"
          },
          {
            "id": "b",
            "text": "It uses a profile picture"
          },
          {
            "id": "c",
            "text": "It mentions account recovery"
          }
        ],
        "correctOptionId": "a",
        "explanation": "A third party asking for an OTP can take control of an account. Use the platform's official recovery process and never disclose codes or passwords."
      }
    ]
  }
],
  "stages": [
    {
      "id": "recovery-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "The agent asks you to send the OTP that just arrived so they can verify ownership. What should you do?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "recovery-1a",
          "optionKey": "safe-choice",
          "optionText": "Pause and use a trusted, independently verified channel or service. Do not share secrets or pay under pressure.",
          "feedback": "Correct. A pause and independent verification protect you from manipulation.",
          "consequence": "You reduce the immediate risk.",
          "nextStageId": "recovery-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "recovery-1b",
          "optionKey": "unsafe-choice",
          "optionText": "Follow the urgent instructions without checking because the person or page looks convincing.",
          "feedback": "Appearance and urgency are not proof of legitimacy.",
          "consequence": "You may expose yourself or others to harm.",
          "nextStageId": "recovery-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "recovery-2a",
      "stageKey": "safe-follow-up",
      "type": "decision",
      "title": "Take the protective next step",
      "prompt": "The agent says they will refund the fee if you share your recovery phrase. What now? ",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "recovery-2a1",
          "optionKey": "protect-report",
          "optionText": "Protect affected accounts or people, report through a trusted official channel and preserve relevant evidence.",
          "feedback": "Correct. Containment, reporting and evidence preservation support recovery.",
          "consequence": "You reduce further exposure and create a useful record.",
          "nextStageId": "recovery-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "recovery-2a2",
          "optionKey": "ignore-warning",
          "optionText": "Ignore the warning and continue as normal.",
          "feedback": "Ignoring credible warning signs can allow harm to continue.",
          "consequence": "The risk remains unresolved.",
          "nextStageId": "recovery-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "recovery-2b",
      "stageKey": "unsafe-follow-up",
      "type": "decision",
      "title": "Reconsider before the situation escalates",
      "prompt": "The situation is becoming more urgent. What should you do now?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "recovery-2b1",
          "optionKey": "stop-check",
          "optionText": "Stop the interaction and verify independently before taking any further action.",
          "feedback": "Correct. You can still stop, verify and protect yourself.",
          "consequence": "You prevent additional exposure.",
          "nextStageId": "recovery-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "recovery-2b2",
          "optionKey": "continue-share",
          "optionText": "Continue following the unverified instructions.",
          "feedback": "Pressure is a warning sign, not a reason to comply.",
          "consequence": "The risk of harm increases.",
          "nextStageId": "recovery-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "recovery-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You stop the risky interaction, protect the people or accounts involved, report through a trusted channel and preserve relevant evidence. Never share passwords, OTPs, recovery phrases or intimate material as part of a verification or recovery process.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "recovery-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction now. Do not send money or sensitive information. Secure affected accounts using official services, seek trusted help, report the incident and preserve relevant evidence.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
},
{
  "id": "ct-evidence-preservation-001",
  "categoryId": "evidence-preservation",
  "slug": "preserve-evidence-after-online-scam",
  "title": "You Discover an Online Scam and Need to Preserve Evidence",
  "summary": "You are preparing to report a scam and need to preserve useful evidence without exposing more personal information.",
  "scenarioBrief": "A suspicious account has taken payment for a service that was never delivered. You still have the chat, profile details, transfer notification and a link. A friend suggests deleting everything and confronting the account publicly.",
  "learnerContext": "Evidence preservation • Nigeria",
  "difficulty": "intermediate",
  "estimatedMinutes": 7,
  "learningObjectives": [
    "Preserve original messages, timestamps, transaction references and relevant account details.",
    "Avoid altering evidence or publicly exposing sensitive personal information.",
    "Report through appropriate platform, bank and official channels."
  ],
  "moduleSlug": null,
  "lessonId": null,
  "xpReward": null,
  "evidencePrompts": [
  {
    "id": "ev-preserve-001",
    "promptTitle": "Review a fictional incident evidence pack",
    "instructions": "Select the records that help establish what happened. Preserve originals securely and do not publish private data.",
    "simulatedEvidence": [
      {
        "label": "Fictional transaction notification",
        "filename": "SIMULATED_bank_alert.txt",
        "content": "[SIMULATED BANK ALERT — NO REAL ACCOUNT]\\nDate: 12 Nov 2026 | Time: 14:32 WAT\\nAmount: ₦18,500 | Reference: DEMO-REF-000184\\nRecipient: SAMPLE MERCHANT (FICTIONAL)\\nStatus: Successful (training example only).",
        "simulated": true
      },
      {
        "label": "Fictional chat excerpt",
        "filename": "SIMULATED_chat_excerpt.txt",
        "content": "[SIMULATED CHAT]\\nSeller: Payment confirmed. Your order will arrive tomorrow.\\nBuyer: Please share the dispatch reference.\\nSeller: Send another ₦2,000 to release the package.\\n\\nTraining clues: preserve timestamps, original conversation and payment reference; do not pay an unexpected extra fee.",
        "simulated": true
      }
    ],
    "analysisQuestions": [
  {
    "id": "evidence-q1",
    "question": "Which records are most useful to preserve for a report?",
    "options": [
      {
        "id": "a",
        "text": "Original chat, timestamps and transaction reference"
      },
      {
        "id": "b",
        "text": "Only a cropped screenshot with no date"
      },
      {
        "id": "c",
        "text": "A public post accusing the seller"
      }
    ],
    "correctOptionId": "a",
    "explanation": "Preserve original messages where possible, timestamps, transaction references and relevant account details securely. Avoid altering evidence or exposing private information publicly."
  }
]
  }
],
  "stages": [
    {
      "id": "evidence-1",
      "stageKey": "first-decision",
      "type": "decision",
      "title": "Choose your response",
      "prompt": "What is the best first step before reporting the incident?",
      "isEntry": true,
      "stageOrder": 1,
      "options": [
        {
          "id": "evidence-1a",
          "optionKey": "safe-choice",
          "optionText": "Pause and use a trusted, independently verified channel or service. Do not share secrets or pay under pressure.",
          "feedback": "Correct. A pause and independent verification protect you from manipulation.",
          "consequence": "You reduce the immediate risk.",
          "nextStageId": "evidence-2a",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "evidence-1b",
          "optionKey": "unsafe-choice",
          "optionText": "Follow the urgent instructions without checking because the person or page looks convincing.",
          "feedback": "Appearance and urgency are not proof of legitimacy.",
          "consequence": "You may expose yourself or others to harm.",
          "nextStageId": "evidence-2b",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "evidence-2a",
      "stageKey": "safe-follow-up",
      "type": "decision",
      "title": "Take the protective next step",
      "prompt": "You have captured the relevant records. What should you avoid doing next? ",
      "isEntry": false,
      "stageOrder": 2,
      "options": [
        {
          "id": "evidence-2a1",
          "optionKey": "protect-report",
          "optionText": "Protect affected accounts or people, report through a trusted official channel and preserve relevant evidence.",
          "feedback": "Correct. Containment, reporting and evidence preservation support recovery.",
          "consequence": "You reduce further exposure and create a useful record.",
          "nextStageId": "evidence-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "evidence-2a2",
          "optionKey": "ignore-warning",
          "optionText": "Ignore the warning and continue as normal.",
          "feedback": "Ignoring credible warning signs can allow harm to continue.",
          "consequence": "The risk remains unresolved.",
          "nextStageId": "evidence-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "evidence-2b",
      "stageKey": "unsafe-follow-up",
      "type": "decision",
      "title": "Reconsider before the situation escalates",
      "prompt": "The situation is becoming more urgent. What should you do now?",
      "isEntry": false,
      "stageOrder": 3,
      "options": [
        {
          "id": "evidence-2b1",
          "optionKey": "stop-check",
          "optionText": "Stop the interaction and verify independently before taking any further action.",
          "feedback": "Correct. You can still stop, verify and protect yourself.",
          "consequence": "You prevent additional exposure.",
          "nextStageId": "evidence-safe",
          "sortOrder": 1,
          "isCorrect": true
        },
        {
          "id": "evidence-2b2",
          "optionKey": "continue-share",
          "optionText": "Continue following the unverified instructions.",
          "feedback": "Pressure is a warning sign, not a reason to comply.",
          "consequence": "The risk of harm increases.",
          "nextStageId": "evidence-risk",
          "sortOrder": 2,
          "isCorrect": false
        }
      ]
    },
    {
      "id": "evidence-safe",
      "stageKey": "safe-outcome",
      "type": "outcome",
      "riskOutcomeScore": 12,
      "title": "You take the safer path",
      "prompt": "You stop the risky interaction, protect the people or accounts involved, report through a trusted channel and preserve relevant evidence. Never share passwords, OTPs, recovery phrases or intimate material as part of a verification or recovery process.",
      "isEntry": false,
      "stageOrder": 4,
      "options": []
    },
    {
      "id": "evidence-risk",
      "stageKey": "risk-outcome",
      "type": "outcome",
      "riskOutcomeScore": 85,
      "title": "The risk increases",
      "prompt": "Stop further interaction now. Do not send money or sensitive information. Secure affected accounts using official services, seek trusted help, report the incident and preserve relevant evidence.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
}
,

  {
    id: "ct-marketplace-fake-transfer-001",
    categoryId: "banking-payments-and-pos-safety",
    slug: "marketplace-fake-transfer-alert",
    title: "The Buyer Says They Have Paid, but Your Account Is Empty",
    summary: "A buyer sends a transfer alert and pressures you to release your item before the money appears in your account.",
    scenarioBrief: "You advertise a used phone in a local marketplace group. A buyer agrees to your price and says a dispatch rider is waiting. They send you a screenshot showing a successful transfer, but your banking app balance has not changed. The buyer insists the bank is delaying the alert and asks you to hand the phone to the rider.",
    learnerContext: "Online selling and payment safety • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Understand that a transfer screenshot is not proof that money has reached your account.",
      "Check payments using your own bank's official app or independently obtained support channel.",
      "Avoid releasing goods under pressure and know what to do if you have already handed them over."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-marketplace-payment-001",
        promptTitle: "Check the buyer's fictional payment evidence",
        instructions: "Compare the buyer's claim with what you can confirm yourself. A screenshot can be edited or reused.",
        simulatedEvidence: [
          {
            label: "Fictional transfer alert screenshot",
            filename: "SIMULATED_buyer_transfer_alert.txt",
            content: "[SIMULATED TRANSFER NOTICE — NO REAL ACCOUNT]\\nAmount: ₦85,000\\nStatus shown on screenshot: SUCCESSFUL\\nSender: SAMPLE BUYER\\nReference: DEMO-PAY-85000\\n\\nTraining clue: the seller's own bank account has not received the funds. The screenshot alone does not prove payment.",
            simulated: true
          },
          {
            label: "Fictional buyer message",
            filename: "SIMULATED_buyer_chat.txt",
            content: "[SIMULATED CHAT]\\nBuyer: I have paid. Check the screenshot.\\nBuyer: The rider is already outside. Please release the phone now.\\nBuyer: Your bank will reflect it soon. Do not delay the rider.\\n\\nTraining clues: urgency; pressure to release goods; asks you to trust a screenshot instead of your own account.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "marketplace-pay-q1",
            question: "What is the safest way to confirm this payment?",
            options: [
              { id: "a", text: "Trust the screenshot because it says successful" },
              { id: "b", text: "Check your own bank account through the official app or a trusted bank channel" },
              { id: "c", text: "Ask the rider to confirm that the buyer has paid" }
            ],
            correctOptionId: "b",
            explanation: "A screenshot or SMS shown by the buyer can be fake. Confirm the money in your own account using your bank's official service before releasing the item."
          }
        ]
      }
    ],
    stages: [
      {
        id: "market-1",
        stageKey: "payment-proof",
        type: "decision",
        title: "The buyer sends a transfer screenshot",
        prompt: "Your banking app still shows no payment. The buyer says the transfer is successful. What do you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "market-1a",
            optionKey: "check-own-account",
            optionText: "Check your own account through your bank's official app or a trusted bank channel, and keep the phone until the money arrives.",
            feedback: "Good choice. You should rely on your own account record, not an image sent by the buyer.",
            consequence: "The item stays with you while you verify the payment.",
            nextStageId: "market-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "market-1b",
            optionKey: "trust-screenshot",
            optionText: "Accept the screenshot as proof and give the phone to the waiting rider.",
            feedback: "A screenshot can be edited or reused. It does not prove that your account has received the money.",
            consequence: "You may lose the phone without receiving payment.",
            nextStageId: "market-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "market-2a",
        stageKey: "verification-safe-path",
        type: "decision",
        title: "The money is still not showing",
        prompt: "You checked your account and there is still no credit. The buyer now says you should call a number they sent to 'clear' the transfer. What next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "market-2a1",
            optionKey: "use-own-bank-contact",
            optionText: "Do not call the buyer's number. Contact your bank only through the number or support option in its official app or on your card.",
            feedback: "Correct. A buyer-provided number could belong to someone pretending to be bank staff.",
            consequence: "You keep the payment check within a channel you can trust.",
            nextStageId: "market-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "market-2a2",
            optionKey: "call-buyer-number",
            optionText: "Call the number the buyer sent because they say the person can make the transfer reflect immediately.",
            feedback: "Do not use contact details supplied by the person whose payment you are trying to verify.",
            consequence: "You may be drawn into another scam or pressured to reveal private banking information.",
            nextStageId: "market-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "market-2b",
        stageKey: "item-released-path",
        type: "decision",
        title: "You have handed over the phone",
        prompt: "The rider has collected the phone, but the money still has not arrived. The buyer stops replying. What should you do now?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "market-2b1",
            optionKey: "contact-bank-preserve",
            optionText: "Contact your bank promptly through an official channel, preserve the chat and transfer screenshot, and report the suspected fraud.",
            feedback: "Good. Quick contact with your bank and preserving the original messages may help you respond and make a report.",
            consequence: "You begin a safer recovery and reporting process.",
            nextStageId: "market-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "market-2b2",
            optionKey: "pay-recovery-agent",
            optionText: "Pay someone who messages you claiming they can trace the rider and recover the phone immediately.",
            feedback: "Be careful. Recovery scammers often target people who have just lost money or property.",
            consequence: "You risk losing more money to someone exploiting the situation.",
            nextStageId: "market-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "market-3a",
        stageKey: "safe-final-check",
        type: "decision",
        title: "The bank confirms no payment arrived",
        prompt: "Your bank confirms that no money has been received. The buyer says you are wasting their time and asks you to release the phone anyway. What do you do?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "market-3a1",
            optionKey: "hold-item",
            optionText: "Politely cancel or pause the sale. Release the phone only after the payment appears in your own account.",
            feedback: "Exactly. A genuine buyer can wait for a confirmed payment.",
            consequence: "You avoid releasing the item without payment.",
            nextStageId: "market-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "market-3a2",
            optionKey: "release-anyway",
            optionText: "Release the phone to avoid upsetting the buyer.",
            feedback: "Pressure or fear of losing a sale is not a reason to ignore an unconfirmed payment.",
            consequence: "You may lose the item and have no confirmed payment.",
            nextStageId: "market-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "market-3b",
        stageKey: "unsafe-contact-final",
        type: "decision",
        title: "The number asks for a code",
        prompt: "The person who answered claims to be bank support and asks you to read out a code sent to your phone to release the transfer. What now?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "market-3b1",
            optionKey: "refuse-code",
            optionText: "End the call. Never share the code. Contact your bank using its official app or trusted number.",
            feedback: "Correct. One-time codes can approve transactions or give access to accounts. Bank staff should not ask you to disclose them.",
            consequence: "You prevent the fake support caller from obtaining a sensitive code.",
            nextStageId: "market-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "market-3b2",
            optionKey: "share-code",
            optionText: "Read out the code because the caller says it is needed to locate the transfer.",
            feedback: "Never disclose a one-time code to a caller. A payment query does not require you to hand over account access.",
            consequence: "Your account or money could be put at further risk.",
            nextStageId: "market-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "market-3c",
        stageKey: "reporting-final",
        type: "decision",
        title: "You are preparing to report",
        prompt: "You have contacted your bank. Someone advises you to delete the chat so you can move on. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "market-3c1",
            optionKey: "preserve-report",
            optionText: "Keep the original chat, buyer profile, call details, screenshot and any dispatch information. Share them only through appropriate reporting channels.",
            feedback: "Good. Preserve useful records without posting private details publicly.",
            consequence: "You retain information that may help your bank or an appropriate authority understand what happened.",
            nextStageId: "market-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "market-3c2",
            optionKey: "delete-evidence",
            optionText: "Delete everything and publicly post the buyer's personal details.",
            feedback: "Deleting records may make reporting harder, while public exposure can create additional privacy and safety problems.",
            consequence: "Useful information may be lost and the situation could escalate.",
            nextStageId: "market-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "market-3d",
        stageKey: "recovery-scam-final",
        type: "decision",
        title: "A recovery agent demands an advance fee",
        prompt: "The stranger asks for another payment before they will 'start tracing'. What is the safer response?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "market-3d1",
            optionKey: "refuse-recovery-fee",
            optionText: "Do not pay. Stop contact and continue through your bank and appropriate official reporting channels.",
            feedback: "Correct. Be wary of anyone promising guaranteed recovery for an advance fee.",
            consequence: "You avoid a second likely loss and continue with safer reporting steps.",
            nextStageId: "market-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "market-3d2",
            optionKey: "pay-recovery-fee",
            optionText: "Pay the fee because you need the phone back urgently.",
            feedback: "Urgency and promises of guaranteed recovery are common ways to target people after a loss.",
            consequence: "You may lose more money without recovering the phone.",
            nextStageId: "market-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "market-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You protect the sale",
        prompt: "You keep the item until your own account confirms payment, refuse to share codes and use only official bank contact details. Remember: a buyer's screenshot is not the same as money received.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "market-caution",
        stageKey: "recovery-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You take steps to limit the loss",
        prompt: "The item may already be gone, but you can still act. Contact your bank promptly, preserve the original messages and dispatch details, report through appropriate channels and ignore anyone promising guaranteed recovery for an advance fee. Do not share passwords, PINs or OTPs.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "market-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The risk has increased",
        prompt: "Stop further payments and do not share any more codes or banking information. Contact your bank immediately through an official channel, secure affected accounts if needed, preserve whatever records remain and make an appropriate report. Do not pay a stranger to recover the item.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }
,

  {
    id: "ct-family-emergency-impersonation-001",
    categoryId: "social-engineering",
    slug: "family-emergency-new-number-money-request",
    title: "A Family Member Messages You from a New Number",
    summary: "Someone using a relative's name claims there is an emergency and asks you to transfer money immediately.",
    scenarioBrief: "Late in the evening, a WhatsApp message arrives from a new number using your younger brother's name and photo. The sender says their phone was damaged and they urgently need ₦45,000 for a hospital bill. They ask you not to call because they are in a noisy place. A second message says time is running out.",
    learnerContext: "Family and WhatsApp safety • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise family-impersonation messages that use urgency and emotional pressure.",
      "Verify an emergency request through a contact method you already trust.",
      "Respond safely if money has already been sent or the real relative cannot be reached."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-family-emergency-001",
        promptTitle: "Review the fictional family emergency messages",
        instructions: "Look for pressure tactics and details you can verify without relying on the new number.",
        simulatedEvidence: [
          {
            label: "Fictional WhatsApp message",
            filename: "SIMULATED_new_number_emergency.txt",
            content: "[SIMULATED CHAT — FICTIONAL FAMILY]\\nNew number: It's me. My phone spoiled, so save this number. I need ₦45,000 urgently for hospital treatment. Please transfer now.\\nNew number: Don't call this line. I can't talk. Time is running out.\\n\\nTraining clues: new number; urgent money request; discourages a voice call; emotional pressure.",
            simulated: true
          },
          {
            label: "Fictional follow-up message",
            filename: "SIMULATED_payment_follow_up.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\\nNew number: Have you sent it? Use this account name: SAMPLE RECIPIENT. I will explain everything later. Please don't tell the family yet.\\n\\nTraining clues: unfamiliar payment recipient; secrecy; pressure to act before checking.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "family-emergency-q1",
            question: "What is the strongest reason to pause before sending money?",
            options: [
              { id: "a", text: "The message uses your brother's name and photo" },
              { id: "b", text: "It comes from a new number, demands urgent money and discourages a call" },
              { id: "c", text: "It arrived late in the evening" }
            ],
            correctOptionId: "b",
            explanation: "A familiar name or photo can be copied. Verify the request through a number you already have for your relative or another trusted family member before sending money."
          }
        ]
      }
    ],
    stages: [
      {
        id: "family-1",
        stageKey: "new-number-request",
        type: "decision",
        title: "The urgent message arrives",
        prompt: "The sender says they are your brother but asks you not to call. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "family-1a",
            optionKey: "verify-known-number",
            optionText: "Pause and call your brother using the number already saved in your contacts.",
            feedback: "Good choice. Use a contact method you already trust, not the new number in the message.",
            consequence: "You begin checking whether the emergency request is genuine.",
            nextStageId: "family-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "family-1b",
            optionKey: "send-immediately",
            optionText: "Transfer the money quickly because it may be a real emergency.",
            feedback: "A real emergency deserves help, but scammers exploit fear and urgency. Verify first.",
            consequence: "Money could be sent to an impersonator.",
            nextStageId: "family-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "family-2a",
        stageKey: "verification-safe-route",
        type: "decision",
        title: "You try the number you know",
        prompt: "Your brother does not answer. The new number sends a voice note saying the hospital staff are waiting. What is the safest next step?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "family-2a1",
            optionKey: "check-family-contact",
            optionText: "Contact another trusted family member who can reach him or confirm where he is.",
            feedback: "Correct. Check the story through a separate trusted person before paying.",
            consequence: "You gather independent information without trusting the new number.",
            nextStageId: "family-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "family-2a2",
            optionKey: "trust-voice-note",
            optionText: "Trust the voice note and transfer because it sounds like someone in distress.",
            feedback: "A voice note is not enough proof. Audio can be copied, edited or generated, and distress can be acted.",
            consequence: "You may send money before confirming who is asking.",
            nextStageId: "family-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "family-2b",
        stageKey: "after-payment-route",
        type: "decision",
        title: "The sender asks for another transfer",
        prompt: "After your first transfer, the sender says the hospital needs another ₦20,000 and asks you to keep it secret. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "family-2b1",
            optionKey: "stop-and-verify",
            optionText: "Do not send more. Contact your relative and family through numbers you already trust.",
            feedback: "Good. Stop the payments and independently check the emergency.",
            consequence: "You prevent another transfer while checking what happened.",
            nextStageId: "family-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "family-2b2",
            optionKey: "send-second-transfer",
            optionText: "Send the extra money because the first payment has already been made.",
            feedback: "A previous payment does not prove the request is genuine. Scammers often invent additional costs.",
            consequence: "You may lose more money to the same impersonator.",
            nextStageId: "family-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "family-3a",
        stageKey: "independent-check",
        type: "decision",
        title: "A family member confirms the story is false",
        prompt: "Your aunt reaches your brother on his usual number. He is safe and has not changed his phone. What should you do with the new-number account?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "family-3a1",
            optionKey: "report-impersonator",
            optionText: "Do not pay. Save the messages, warn the family group and report the account on WhatsApp.",
            feedback: "Correct. Warn others through a trusted channel and report the impersonation.",
            consequence: "Your family is alerted before more people respond.",
            nextStageId: "family-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "family-3a2",
            optionKey: "argue-with-scammer",
            optionText: "Confront the sender and threaten them until they admit who they are.",
            feedback: "Confrontation may lead to more pressure or harassment. Preserve the messages, report and stop engaging.",
            consequence: "The sender may continue contacting or manipulating you.",
            nextStageId: "family-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "family-3b",
        stageKey: "voice-note-doubt",
        type: "decision",
        title: "You are still unsure",
        prompt: "The voice note sounds familiar, but nobody has independently confirmed the emergency. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "family-3b1",
            optionKey: "wait-confirm",
            optionText: "Wait to confirm through a known number or trusted family member before sending anything.",
            feedback: "Correct. It is safer to verify than to let pressure make the decision for you.",
            consequence: "You avoid acting on an unconfirmed identity.",
            nextStageId: "family-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "family-3b2",
            optionKey: "send-under-pressure",
            optionText: "Send the money because the voice sounds close enough.",
            feedback: "A familiar-sounding voice is not independent confirmation.",
            consequence: "You may send money to the wrong person.",
            nextStageId: "family-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "family-3c",
        stageKey: "after-first-transfer",
        type: "decision",
        title: "You may have sent money to an impersonator",
        prompt: "Your relative confirms they never asked for money. What should you do now?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "family-3c1",
            optionKey: "contact-bank-now",
            optionText: "Contact your bank immediately through its official app or trusted number, explain the suspected fraud and preserve the transfer receipt and messages.",
            feedback: "Good. Contacting the bank quickly may help it advise on available steps. Recovery is not guaranteed.",
            consequence: "You start a prompt, documented response.",
            nextStageId: "family-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "family-3c2",
            optionKey: "pay-recovery-person",
            optionText: "Pay a stranger who promises to recover the transfer if you send another fee.",
            feedback: "Be careful of recovery scams. Do not pay strangers who promise guaranteed recovery.",
            consequence: "You risk losing more money.",
            nextStageId: "family-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "family-3d",
        stageKey: "extra-payment-pressure",
        type: "decision",
        title: "The sender keeps asking for money",
        prompt: "The new number says the situation will become worse unless you send one more payment. What is the safer response?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "family-3d1",
            optionKey: "stop-contact-report",
            optionText: "Stop sending money, contact your bank through an official channel and report the suspicious account.",
            feedback: "Correct. Do not let threats or repeated requests trigger another payment.",
            consequence: "You limit further loss and begin reporting.",
            nextStageId: "family-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "family-3d2",
            optionKey: "keep-paying",
            optionText: "Keep paying because the sender says the emergency depends on it.",
            feedback: "Pressure is not proof. Stop and verify through someone you already trust.",
            consequence: "The impersonator may continue demanding money.",
            nextStageId: "family-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "family-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You verify before helping",
        prompt: "You checked through a known number or trusted family member, avoided an unverified transfer and warned relatives about the fake account. Remember: a familiar name, profile photo or voice note does not prove who is messaging you.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "family-caution",
        stageKey: "recovery-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You take steps to limit the damage",
        prompt: "Stop further payments. Contact your bank promptly through an official channel if you transferred money, keep the original messages and receipts, warn your family through trusted contacts and report the account. Be cautious of anyone promising guaranteed recovery for a fee.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "family-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The risk has increased",
        prompt: "Do not send more money or share any codes. Contact your bank immediately through an official channel, preserve the messages and transaction details, warn trusted family members and make an appropriate report. Do not pay a stranger to recover the money.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }
,

  {
    id: "ct-fake-giveaway-otp-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-social-media-giveaway-otp",
    title: "You Have Won a Giveaway You Never Entered",
    summary: "A social media account claims you have won a phone or cash prize and asks you to follow a link and provide a verification code.",
    scenarioBrief: "You see a Facebook post announcing a phone and cash giveaway. Later, an account using the company's logo sends you a private message saying your name was selected. To claim the prize, it asks you to fill in a short form, pay a small delivery fee and send the six-digit code that arrives by SMS. You did not enter any competition.",
    learnerContext: "Social media giveaways and account safety • Everyday life",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise fake prize messages and giveaway impersonation.",
      "Avoid sharing one-time codes or paying unexpected prize-release fees.",
      "Know how to respond if a code or payment has already been shared."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-giveaway-001",
        promptTitle: "Inspect the fictional prize notification",
        instructions: "Check what the sender is asking you to do before claiming the prize. A logo or familiar brand name does not prove the account is genuine.",
        simulatedEvidence: [
          {
            label: "Fictional giveaway message",
            filename: "SIMULATED_prize_notification.txt",
            content: "[SIMULATED SOCIAL MEDIA MESSAGE]\\nCongratulations! Your account has been selected to receive a new smartphone and ₦100,000. Click the claim form within 15 minutes. Pay ₦2,500 delivery fee and send the six-digit code sent to your phone to confirm your identity.\\n\\nTraining clues: unsolicited prize; short deadline; unexpected fee; request for a one-time code.",
            simulated: true
          },
          {
            label: "Fictional profile details",
            filename: "SIMULATED_giveaway_profile.txt",
            content: "[SIMULATED PROFILE — NOT A REAL BRAND]\\nDisplay name: Official Prize Support\\nProfile note: Newly created account. The username contains an extra character compared with the brand name.\\nContact method: Private message only.\\n\\nTraining clue: check the exact account identity and verify promotions through the organisation's independently found official page.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "giveaway-q1",
            question: "Which part of this message should make you stop immediately?",
            options: [
              { id: "a", text: "It says congratulations" },
              { id: "b", text: "It asks for a six-digit code and an unexpected fee to release a prize" },
              { id: "c", text: "It mentions a smartphone" }
            ],
            correctOptionId: "b",
            explanation: "A one-time code can give someone access to an account or approve an action. An unexpected fee and deadline are also warning signs. Never disclose a code to claim a prize."
          }
        ]
      }
    ],
    stages: [
      {
        id: "giveaway-1",
        stageKey: "unexpected-prize",
        type: "decision",
        title: "The prize message arrives",
        prompt: "You never entered the giveaway. The account says your name was selected and gives you 15 minutes to claim. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "giveaway-1a",
            optionKey: "verify-promotion",
            optionText: "Do not click yet. Find the organisation's real page independently and check whether the giveaway is announced there.",
            feedback: "Good choice. Verify the promotion using a page or contact you find yourself, not the link in the message.",
            consequence: "You avoid rushing into an unverified prize claim.",
            nextStageId: "giveaway-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "giveaway-1b",
            optionKey: "open-claim-link",
            optionText: "Open the link quickly because the 15-minute deadline may be real.",
            feedback: "A countdown is often used to stop people from checking. Do not let urgency make the decision for you.",
            consequence: "The page may collect personal details or lead you into another step of the scam.",
            nextStageId: "giveaway-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "giveaway-2a",
        stageKey: "independent-check",
        type: "decision",
        title: "You check the real page",
        prompt: "You cannot find the giveaway on the organisation's real page. The private account sends you a screenshot of a supposed winner list. What next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "giveaway-2a1",
            optionKey: "decline-and-report",
            optionText: "Treat the message as suspicious, do not pay or share details, and report the account on the platform.",
            feedback: "Correct. A screenshot can be fabricated. The promotion could not be independently confirmed.",
            consequence: "You avoid giving the account money or personal information.",
            nextStageId: "giveaway-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "giveaway-2a2",
            optionKey: "trust-winner-list",
            optionText: "Trust the winner-list screenshot because it looks official.",
            feedback: "Images and lists can be edited or copied. They are not independent proof of a real promotion.",
            consequence: "You may be drawn back into the claim process.",
            nextStageId: "giveaway-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "giveaway-2b",
        stageKey: "claim-page-opened",
        type: "decision",
        title: "The claim page asks for details",
        prompt: "The page asks for your phone number and then says it has sent a six-digit code. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "giveaway-2b1",
            optionKey: "stop-code-request",
            optionText: "Stop the process. Do not enter or send the code, close the page and verify the promotion through the real organisation.",
            feedback: "Correct. A prize claim should not require you to disclose a login or verification code.",
            consequence: "You prevent the page or account from using the code to access something linked to your number.",
            nextStageId: "giveaway-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "giveaway-2b2",
            optionKey: "share-code",
            optionText: "Send the code to the account because it says the code confirms you are the winner.",
            feedback: "Never share a one-time code with another person or an unverified page. It may be used to access an account or approve an action.",
            consequence: "Someone else may use the code before you realise what it was for.",
            nextStageId: "giveaway-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "giveaway-3a",
        stageKey: "safe-reporting",
        type: "decision",
        title: "The account sends one last message",
        prompt: "After you report the account, it contacts you from another profile and says you must pay a ₦2,500 delivery fee. What should you do?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "giveaway-3a1",
            optionKey: "block-new-account",
            optionText: "Do not pay. Save the new message, report the new profile and stop engaging.",
            feedback: "Correct. A new account does not make the offer genuine. Keep a record and report it.",
            consequence: "You avoid the fee and reduce further contact.",
            nextStageId: "giveaway-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "giveaway-3a2",
            optionKey: "pay-delivery-fee",
            optionText: "Pay the small fee so the account will stop disturbing you.",
            feedback: "A small payment can lead to more invented charges. Do not pay to claim an unverified prize.",
            consequence: "The sender may demand additional fees.",
            nextStageId: "giveaway-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "giveaway-3b",
        stageKey: "screenshot-pressure",
        type: "decision",
        title: "The sender wants your personal details",
        prompt: "The account says the winner list proves the prize is real and asks for your date of birth and home address. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "giveaway-3b1",
            optionKey: "refuse-details",
            optionText: "Do not send the details. Stop the conversation and check the promotion only through the organisation's real page.",
            feedback: "Correct. Do not hand personal information to an account whose promotion cannot be verified.",
            consequence: "You reduce the risk of identity misuse and further targeting.",
            nextStageId: "giveaway-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "giveaway-3b2",
            optionKey: "send-details",
            optionText: "Send the details because the screenshot appears convincing.",
            feedback: "A screenshot does not prove the sender is genuine. Personal information can be misused.",
            consequence: "Your details may be used in further scams or impersonation attempts.",
            nextStageId: "giveaway-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "giveaway-3c",
        stageKey: "code-not-shared",
        type: "decision",
        title: "You closed the page",
        prompt: "You closed the page without sharing the code. You are worried that entering your phone number may still lead to unwanted messages. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "giveaway-3c1",
            optionKey: "secure-and-report",
            optionText: "Ignore follow-up claim messages, report the suspicious profile and check your important accounts for unexpected login or verification alerts.",
            feedback: "Good. Do not respond to more claim messages. Pay attention to genuine security alerts from services you use.",
            consequence: "You stay alert for misuse without giving the sender more information.",
            nextStageId: "giveaway-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "giveaway-3c2",
            optionKey: "reply-for-assurance",
            optionText: "Reply with more details and ask the account to promise it will not misuse your number.",
            feedback: "The suspicious account cannot be trusted to protect your information. Stop engaging and report it.",
            consequence: "You give the sender another opportunity to pressure you.",
            nextStageId: "giveaway-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "giveaway-3d",
        stageKey: "code-shared",
        type: "decision",
        title: "You already shared the code",
        prompt: "You realise the code may have been used to access one of your accounts. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "giveaway-3d1",
            optionKey: "recover-account",
            optionText: "Use the official service to secure or recover the affected account, sign out unknown sessions if available, and contact its support through a trusted channel.",
            feedback: "Correct. Act through the real service quickly. Do not accept help from another stranger who contacts you.",
            consequence: "You begin limiting possible account misuse.",
            nextStageId: "giveaway-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "giveaway-3d2",
            optionKey: "pay-helper",
            optionText: "Pay someone who messages you and promises to reverse the code or recover the account.",
            feedback: "Be careful of recovery scams. Use the service's own recovery process and do not pay strangers for guaranteed help.",
            consequence: "You may lose more money while the account remains at risk.",
            nextStageId: "giveaway-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "giveaway-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You avoid the fake prize trap",
        prompt: "You checked the promotion independently, refused unexpected fees and kept verification codes private. Remember: you do not have to pay or reveal a code to prove you deserve an unsolicited prize.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "giveaway-caution",
        stageKey: "caution-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You take steps to protect yourself",
        prompt: "You stopped engaging and used the real service to check or secure your account. Watch for unexpected login alerts, preserve suspicious messages and report the fake profile. Never share another code with someone claiming to help.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "giveaway-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The risk has increased",
        prompt: "Do not send more money or codes. Use the affected service's official recovery and security options, contact your bank through an official channel if payment details may be involved, preserve the messages and report the profile. Ignore anyone promising guaranteed recovery for a fee.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }
,
  {
    id: "ct-electricity-disconnection-scam-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-electricity-disconnection-message",
    title: "Your Electricity Will Be Disconnected Tonight",
    summary: "A text message claims your electricity meter will be disconnected unless you pay immediately through a link or call a number.",
    scenarioBrief: "You receive an SMS saying your electricity supply will be disconnected by 8 p.m. because of an unpaid bill. You are not sure whether the message is genuine. It includes a payment link and a phone number for an agent who promises to stop the disconnection if you pay ₦5,000 immediately.",
    learnerContext: "Utility payment and SMS safety • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise fake utility disconnection messages and urgent payment demands.",
      "Check bills and payment status using the provider's official channels.",
      "Respond safely if money or personal information has already been sent."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-electricity-001",
        promptTitle: "Inspect the fictional disconnection notice",
        instructions: "Look at the sender's demand and decide how to check whether your electricity account really has a problem.",
        simulatedEvidence: [
          {
            label: "Fictional SMS notice",
            filename: "SIMULATED_disconnection_notice.txt",
            content: "[SIMULATED SMS — FICTIONAL UTILITY NOTICE]\\nFINAL WARNING: Your electricity meter will be disconnected at 8:00 p.m. due to unpaid arrears. Pay ₦5,000 now using this link: example.com/fake-payment or call our emergency agent on 0800-000-0000.\\n\\nTraining clues: urgent deadline; payment link in unsolicited SMS; unfamiliar phone number; demand for immediate payment.",
            simulated: true
          },
          {
            label: "Fictional follow-up from an agent",
            filename: "SIMULATED_utility_agent_chat.txt",
            content: "[SIMULATED CHAT — NOT A REAL UTILITY PROVIDER]\\nAgent: I can stop the disconnection for you. Send your meter number, phone number and payment screenshot here. If the payment page asks for a bank code, send that too so I can confirm.\\n\\nTraining clues: moves the conversation to a private contact; requests personal details; asks for a bank verification code.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "electricity-q1",
            question: "What is the safest first way to check this disconnection warning?",
            options: [
              { id: "a", text: "Pay through the link because the message says FINAL WARNING" },
              { id: "b", text: "Check your bill or account through the provider's official app, office or contact details you find independently" },
              { id: "c", text: "Send the agent your bank code so they can check the bill" }
            ],
            correctOptionId: "b",
            explanation: "Use a contact or payment channel you find independently. Do not trust links or phone numbers in an unexpected urgent message, and never share a bank or one-time verification code."
          }
        ]
      }
    ],
    stages: [
      {
        id: "electricity-1",
        stageKey: "urgent-disconnection",
        type: "decision",
        title: "The disconnection warning arrives",
        prompt: "The SMS says your power will be cut off tonight and gives you a payment link. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "electricity-1a",
            optionKey: "check-official-account",
            optionText: "Do not use the link. Check your bill or account using the provider's official app, office or independently found contact details.",
            feedback: "Good choice. Check the account through a channel you already trust or find independently.",
            consequence: "You can confirm whether there is really an unpaid bill before paying.",
            nextStageId: "electricity-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "electricity-1b",
            optionKey: "pay-urgent-link",
            optionText: "Pay immediately through the link because you cannot risk losing electricity.",
            feedback: "Scammers use fear of disconnection to make people pay without checking. An urgent message is not proof.",
            consequence: "You may send money to a scammer or expose your payment details.",
            nextStageId: "electricity-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "electricity-2a",
        stageKey: "official-check-path",
        type: "decision",
        title: "You check your account",
        prompt: "Your provider's official account shows no overdue bill. The SMS sender now calls and says the system has not updated. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "electricity-2a1",
            optionKey: "ignore-and-report",
            optionText: "Do not pay the caller. Contact the provider through its official channel to confirm, then report the suspicious message.",
            feedback: "Correct. Let the provider confirm the account. Do not let an unsolicited caller override the official record.",
            consequence: "You avoid an unnecessary payment and can report the attempted scam.",
            nextStageId: "electricity-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "electricity-2a2",
            optionKey: "trust-caller",
            optionText: "Trust the caller and pay because they say the official system is delayed.",
            feedback: "A caller's claim is not proof. Use the provider's official contact details rather than the incoming call.",
            consequence: "You may pay a fraudster even though your account is up to date.",
            nextStageId: "electricity-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "electricity-2b",
        stageKey: "payment-link-path",
        type: "decision",
        title: "The payment page asks for more",
        prompt: "After entering some details, the page says your payment failed and asks for your bank one-time code to complete the transaction. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "electricity-2b1",
            optionKey: "stop-code",
            optionText: "Stop. Do not enter or share the code. Close the page and contact your bank through its official app or number if you entered payment details.",
            feedback: "Correct. Never disclose a one-time code to a page or caller from an unsolicited message.",
            consequence: "You prevent the page from using the code and can check whether your payment details need protection.",
            nextStageId: "electricity-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "electricity-2b2",
            optionKey: "enter-code",
            optionText: "Enter the code because the page says it is needed to complete the electricity payment.",
            feedback: "A one-time code may approve a bank transaction or account action. Do not enter it into an unverified payment page.",
            consequence: "Your bank account or money may be put at risk.",
            nextStageId: "electricity-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "electricity-3a",
        stageKey: "report-suspicious-message",
        type: "decision",
        title: "The sender keeps insisting",
        prompt: "The sender says you must pay a ₦2,000 'inspection charge' or your meter will be blocked. What now?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "electricity-3a1",
            optionKey: "refuse-extra-fee",
            optionText: "Do not pay. Keep the message and report it through the provider's official customer-care channel.",
            feedback: "Correct. An unexpected fee from an unverified sender should not be paid.",
            consequence: "You keep a record and avoid further payment pressure.",
            nextStageId: "electricity-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "electricity-3a2",
            optionKey: "pay-inspection-fee",
            optionText: "Pay the inspection fee to stop the repeated calls.",
            feedback: "Paying to stop pressure may encourage more demands. Verify every charge through the provider.",
            consequence: "The sender may invent additional fees.",
            nextStageId: "electricity-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "electricity-3b",
        stageKey: "caller-pressure",
        type: "decision",
        title: "The caller asks for your bank details",
        prompt: "The caller says they need your card PIN or one-time code to reverse a payment. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "electricity-3b1",
            optionKey: "end-call",
            optionText: "End the call. Never share your PIN or code. Call your bank or electricity provider using official contact details.",
            feedback: "Correct. No utility agent needs your bank PIN or one-time code.",
            consequence: "You stop the caller from obtaining information that could be used against you.",
            nextStageId: "electricity-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "electricity-3b2",
            optionKey: "share-bank-code",
            optionText: "Give the code because the caller says it will reverse the payment.",
            feedback: "Never share a one-time code with a caller. It may authorise a transaction rather than reverse one.",
            consequence: "Your money or bank account may be exposed.",
            nextStageId: "electricity-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "electricity-3c",
        stageKey: "details-entered",
        type: "decision",
        title: "You entered some payment details",
        prompt: "You closed the page before entering the code, but you had already entered your card details. What should you do now?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "electricity-3c1",
            optionKey: "contact-bank",
            optionText: "Contact your bank immediately through its official app or number, explain what happened and follow its advice about protecting the card.",
            feedback: "Good. Tell the bank what information you entered so it can advise on the right protective steps.",
            consequence: "You act quickly to reduce the chance of unauthorised use.",
            nextStageId: "electricity-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "electricity-3c2",
            optionKey: "wait-and-see",
            optionText: "Do nothing unless money disappears from your account.",
            feedback: "It is safer to contact your bank promptly when card details have been entered on a suspicious page.",
            consequence: "An opportunity to protect the card may be missed.",
            nextStageId: "electricity-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "electricity-3d",
        stageKey: "code-entered",
        type: "decision",
        title: "You entered the one-time code",
        prompt: "You now see an unfamiliar transaction alert. What is the safest immediate response?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "electricity-3d1",
            optionKey: "urgent-bank-contact",
            optionText: "Contact your bank immediately using its official channel, report the transaction and ask it to secure the account or card.",
            feedback: "Correct. Act quickly and use only the bank's official contact route.",
            consequence: "You begin limiting further loss and creating a record of the incident.",
            nextStageId: "electricity-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "electricity-3d2",
            optionKey: "call-sms-agent",
            optionText: "Call the number in the SMS and ask the sender to cancel the transaction.",
            feedback: "Do not return to the suspicious contact. The sender may be the person behind the attempt.",
            consequence: "The scammer may pressure you for more information or another code.",
            nextStageId: "electricity-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "electricity-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You verify the bill safely",
        prompt: "You checked your electricity account independently, refused unexpected fees and kept your bank codes private. Remember: use the provider's official payment options and never let an SMS deadline force you into paying an unknown person.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "electricity-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You take steps to protect your money",
        prompt: "You stopped using the suspicious page and contacted your bank through an official channel. Follow the bank's advice, check for unfamiliar transactions, preserve the messages and report the fake disconnection notice to your electricity provider.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "electricity-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The risk has increased",
        prompt: "Stop interacting with the sender. Do not share any more codes or details. Contact your bank promptly through an official channel if payment information was exposed, preserve the SMS and transaction alerts, and report the message to your electricity provider.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }
,
  {
    id: "ct-fake-delivery-fee-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-parcel-delivery-fee-message",
    title: "Your Parcel Is on Hold — Pay a Small Delivery Fee",
    summary: "An unexpected text claims a parcel cannot be delivered until you pay a small fee through a link.",
    scenarioBrief: "You receive an SMS saying a parcel addressed to you is being held because the delivery address is incomplete. The message asks you to pay ₦1,500 to reschedule delivery. You recently ordered something online, but you are not sure which courier is handling it. The link looks like a delivery tracking page.",
    learnerContext: "Online shopping and delivery safety • Everyday life",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise unexpected parcel-fee messages and fake delivery links.",
      "Check an order using the retailer or courier's official app or website.",
      "Protect payment details and respond if information or money has already been exposed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-delivery-fee-001",
        promptTitle: "Inspect the fictional parcel notification",
        instructions: "Compare the message with the order information you already have. Do not rely on a link or phone number in an unexpected SMS.",
        simulatedEvidence: [
          {
            label: "Fictional parcel SMS",
            filename: "SIMULATED_parcel_hold_notice.txt",
            content: "[SIMULATED SMS — FICTIONAL COURIER]\\nDelivery attempt failed. Your parcel is on hold because your address is incomplete. Pay ₦1,500 redelivery fee within 6 hours: example.com/parcel-redelivery\\n\\nTraining clues: unexpected fee; short deadline; generic delivery details; link supplied in an unsolicited message.",
            simulated: true
          },
          {
            label: "Fictional order record",
            filename: "SIMULATED_order_status.txt",
            content: "[SIMULATED SHOPPING ORDER — NO REAL ORDER]\\nRetailer order status: Processing\\nCourier: Not yet assigned\\nDelivery fee: Already included at checkout\\nTracking number: Not issued\\n\\nTraining clue: the retailer's own order record does not match the SMS claim.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "delivery-fee-q1",
            question: "What is the clearest warning sign in this example?",
            options: [
              { id: "a", text: "The SMS mentions a parcel" },
              { id: "b", text: "The retailer's order record shows no courier, but the SMS demands an extra fee through its own link" },
              { id: "c", text: "The message arrived during the day" }
            ],
            correctOptionId: "b",
            explanation: "Check the order through the retailer or courier's official service. Do not pay an unexpected fee through a link in an unsolicited message."
          }
        ]
      }
    ],
    stages: [
      {
        id: "delivery-1",
        stageKey: "parcel-hold-message",
        type: "decision",
        title: "The parcel message arrives",
        prompt: "The SMS says your parcel is on hold and asks for ₦1,500. You are unsure whether it is genuine. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "delivery-1a",
            optionKey: "check-retailer-order",
            optionText: "Open the shopping app or website you normally use and check the order status there.",
            feedback: "Good choice. Start with the order record you already trust instead of the link in the SMS.",
            consequence: "You can compare the message with the real delivery information.",
            nextStageId: "delivery-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "delivery-1b",
            optionKey: "pay-message-link",
            optionText: "Pay the small fee through the link so the parcel is not returned.",
            feedback: "A small fee and a short deadline can be used to make a fake delivery message seem harmless.",
            consequence: "You may send money or payment details to a scammer.",
            nextStageId: "delivery-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "delivery-2a",
        stageKey: "order-check-path",
        type: "decision",
        title: "Your order does not show a courier",
        prompt: "Your shopping account says the order is still processing and no courier has been assigned. The SMS sender says the retailer's system is delayed. What next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "delivery-2a1",
            optionKey: "contact-retailer",
            optionText: "Contact the retailer through the app or website you normally use and ask them to confirm the delivery status.",
            feedback: "Correct. The retailer can confirm whether a courier has actually been assigned.",
            consequence: "You avoid relying on the unknown sender's explanation.",
            nextStageId: "delivery-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "delivery-2a2",
            optionKey: "trust-sms-agent",
            optionText: "Reply to the SMS and ask the sender to explain the fee.",
            feedback: "Replying confirms that your number is active and keeps you engaged with an unverified sender.",
            consequence: "The sender may pressure you for payment or personal information.",
            nextStageId: "delivery-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "delivery-2b",
        stageKey: "payment-page-path",
        type: "decision",
        title: "The payment page asks for card details",
        prompt: "The page asks for your card number and then requests the one-time code sent by your bank. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "delivery-2b1",
            optionKey: "stop-payment-page",
            optionText: "Stop. Do not enter or share the code. Close the page and contact your bank through its official app or trusted number if you entered card details.",
            feedback: "Correct. Never disclose a bank verification code on an unverified delivery page.",
            consequence: "You prevent the page from using the code and can protect any payment details already entered.",
            nextStageId: "delivery-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "delivery-2b2",
            optionKey: "enter-bank-code",
            optionText: "Enter the code because the page says it is needed to confirm the delivery fee.",
            feedback: "A bank code may approve a payment or account action. It is not proof of delivery.",
            consequence: "Your card or bank account may be exposed to unauthorised use.",
            nextStageId: "delivery-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "delivery-3a",
        stageKey: "retailer-confirms-fake",
        type: "decision",
        title: "The retailer confirms there is no delivery fee",
        prompt: "The retailer confirms that no courier has been assigned and no extra fee is due. What should you do with the SMS?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "delivery-3a1",
            optionKey: "report-delete-block",
            optionText: "Keep a record if needed, report the message as spam or phishing and block the sender.",
            feedback: "Correct. You have confirmed the message is not part of your order. Report it and stop engaging.",
            consequence: "You reduce further contact and may help the platform identify the scam.",
            nextStageId: "delivery-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "delivery-3a2",
            optionKey: "pay-to-end-messages",
            optionText: "Pay the fee anyway so the sender will stop messaging you.",
            feedback: "Paying an unverified sender can lead to more demands. You have already confirmed through the retailer that no fee is due.",
            consequence: "You may lose money and receive further payment requests.",
            nextStageId: "delivery-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "delivery-3b",
        stageKey: "sender-asks-details",
        type: "decision",
        title: "The sender asks for your address",
        prompt: "The sender asks you to provide your full home address, date of birth and a photo of an identity document to arrange delivery. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "delivery-3b1",
            optionKey: "refuse-personal-details",
            optionText: "Do not send the information. Stop replying and confirm delivery only through the retailer's official service.",
            feedback: "Correct. An unknown sender should not receive identity documents or unnecessary personal information.",
            consequence: "You reduce the risk of identity misuse and further targeting.",
            nextStageId: "delivery-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "delivery-3b2",
            optionKey: "send-identity",
            optionText: "Send the documents because the sender says they need them to locate the parcel.",
            feedback: "The sender has not been verified. Identity documents can be misused.",
            consequence: "Your personal information may be used in further scams or impersonation attempts.",
            nextStageId: "delivery-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "delivery-3c",
        stageKey: "card-details-entered",
        type: "decision",
        title: "You entered card details but stopped",
        prompt: "You closed the page before entering the bank code, but you had already entered your card details. What should you do now?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "delivery-3c1",
            optionKey: "bank-card-protection",
            optionText: "Contact your bank immediately through an official channel, explain what you entered and follow its advice about protecting the card.",
            feedback: "Good. Tell the bank exactly what information was entered so it can advise on the right steps.",
            consequence: "You act quickly to reduce the chance of unauthorised card use.",
            nextStageId: "delivery-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "delivery-3c2",
            optionKey: "wait-for-loss",
            optionText: "Wait to see whether money disappears before contacting the bank.",
            feedback: "It is safer to contact the bank promptly when card details have been entered on a suspicious page.",
            consequence: "An opportunity to protect the card may be missed.",
            nextStageId: "delivery-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "delivery-3d",
        stageKey: "bank-code-entered",
        type: "decision",
        title: "You entered the bank code",
        prompt: "You now receive an alert for a payment you did not intend to make. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "delivery-3d1",
            optionKey: "urgent-bank-report",
            optionText: "Contact your bank immediately through its official app or number, report the transaction and ask it to secure the card or account.",
            feedback: "Correct. Act quickly and use only the bank's genuine contact route.",
            consequence: "You begin limiting further loss and creating a record of the incident.",
            nextStageId: "delivery-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "delivery-3d2",
            optionKey: "call-sms-sender",
            optionText: "Call the number in the SMS and ask the sender to reverse the payment.",
            feedback: "Do not return to the suspicious contact. The sender may be behind the attempted fraud.",
            consequence: "The sender may pressure you for more details or another code.",
            nextStageId: "delivery-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "delivery-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You avoid the fake delivery fee",
        prompt: "You checked your order through the retailer's real service, refused the unexpected fee and kept personal information private. Remember: a genuine delivery update should match the order information you can verify independently.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "delivery-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You take steps to protect your money",
        prompt: "You stopped using the suspicious page and contacted your bank through an official channel. Follow the bank's advice, check for unfamiliar transactions, preserve the SMS and report the fake delivery message.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "delivery-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The risk has increased",
        prompt: "Stop interacting with the sender. Do not share more codes or personal details. Contact your bank promptly through an official channel if payment information was exposed, preserve the messages and report the suspicious delivery notice.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-email-account-unauthorised-001",
    categoryId: "account-security-and-hijacking",
    slug: "email-account-unfamiliar-sign-in",
    title: "You Notice an Unfamiliar Sign-In to Your Email",
    summary: "A security alert says your email account was opened from a device or location you do not recognise.",
    scenarioBrief: "You are checking your email on your Android phone when a security notification appears. It says your email account was signed in from a device you do not recognise. Your email is important because it is used to reset passwords for your social media and other accounts. You are not sure whether the alert is genuine or whether someone has accessed your account.",
    learnerContext: "Email and account safety • Everyday life",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise signs that an email account may have been accessed by someone else.",
      "Check account activity through the genuine email service rather than an alert link.",
      "Secure the account, recovery details and other accounts that depend on the email address."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-email-signin-001",
        promptTitle: "Inspect the unfamiliar sign-in alert",
        instructions: "Compare the alert with what you know about your own activity. Do not open links in the fictional message.",
        simulatedEvidence: [
          {
            label: "Fictional email security alert",
            filename: "SIMULATED_unfamiliar_sign_in_alert.txt",
            content: "[SIMULATED EMAIL ALERT — FICTIONAL]\nA sign-in to your email account was noticed.\nDevice: Android device — model not recognised\nApproximate area: A location you do not recognise\nTime: 11:42 PM\nIf this was not you, open your email provider's official app or type its known website address yourself and review recent security activity.\n\nTraining clues: unfamiliar device; unexpected time; check activity through the official service.",
            simulated: true
          },
          {
            label: "Fictional account activity record",
            filename: "SIMULATED_account_activity.txt",
            content: "[SIMULATED ACCOUNT ACTIVITY — NO REAL ACCOUNT]\nRecent activity: Sign-in completed\nDevice: Browser on an unfamiliar phone\nYour own activity: You were using your usual phone at home\nRecovery email: Still listed, but not yet checked\n\nTraining clue: the activity does not match the device you normally use. Verify inside the genuine account settings.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "email-signin-q1",
            question: "What is the safest way to check whether the sign-in alert is genuine?",
            options: [
              { id: "a", text: "Tap the link in the message and sign in quickly" },
              { id: "b", text: "Open the email provider's genuine app or enter its known website address yourself, then review account activity" },
              { id: "c", text: "Reply to the alert and ask who signed in" }
            ],
            correctOptionId: "b",
            explanation: "Use a route you already trust to check security activity. Links and reply addresses in unexpected messages may lead to fake sign-in pages or scammers."
          }
        ]
      }
    ],
    stages: [
      {
        id: "email-signin-1",
        stageKey: "unexpected-alert",
        type: "decision",
        title: "A sign-in alert appears",
        prompt: "The alert says someone signed in to your email from a device you do not recognise. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "email-signin-1a",
            optionKey: "open-official-app",
            optionText: "Open your email provider's genuine app or enter its known website address yourself. Do not use the alert's link.",
            feedback: "Good choice. You are checking the account through a route you already trust.",
            consequence: "You can inspect the real account activity without handing your password to a link in the alert.",
            nextStageId: "email-signin-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "email-signin-1b",
            optionKey: "tap-alert-link",
            optionText: "Tap the link in the alert and enter your email password to see what happened.",
            feedback: "An unexpected message can contain a fake sign-in page. Do not enter your password through an unverified link.",
            consequence: "Your password could be exposed to someone pretending to be your email provider.",
            nextStageId: "email-signin-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "email-signin-2a",
        stageKey: "official-activity-check",
        type: "decision",
        title: "The activity does not look familiar",
        prompt: "Inside your account settings, you find a sign-in from a device you do not own. What should you do next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "email-signin-2a1",
            optionKey: "secure-and-sign-out",
            optionText: "Use the provider's security settings to sign out the unfamiliar session, then change your password to a new, unique one.",
            feedback: "Correct. Remove access you do not recognise and replace the password with one that is not used elsewhere.",
            consequence: "The unfamiliar session is removed and the old password can no longer be used to sign in.",
            nextStageId: "email-signin-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "email-signin-2a2",
            optionKey: "ignore-activity",
            optionText: "Ignore it because the alert might be a mistake.",
            feedback: "A sign-in you cannot explain should be checked. Leaving it alone may allow someone to keep reading your email.",
            consequence: "The unknown person may retain access to your messages and password-reset emails.",
            nextStageId: "email-signin-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "email-signin-2b",
        stageKey: "possible-fake-login",
        type: "decision",
        title: "The page asks for your password",
        prompt: "The link opens a page that looks like your email provider. You have not entered anything yet. What is the safest move?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "email-signin-2b1",
            optionKey: "close-and-check",
            optionText: "Close the page. Open the genuine email app or known website yourself and check account activity there.",
            feedback: "Correct. A familiar-looking page is not proof that it is genuine.",
            consequence: "You avoid giving your password to a potentially fake page and can still check the alert safely.",
            nextStageId: "email-signin-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "email-signin-2b2",
            optionKey: "enter-password",
            optionText: "Enter your password because the page has your provider's logo.",
            feedback: "Logos and page designs can be copied. Never rely on appearance alone when a link asks for your password.",
            consequence: "Your password may be captured by the person who created the page.",
            nextStageId: "email-signin-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "email-signin-3a",
        stageKey: "password-changed",
        type: "decision",
        title: "Check what else may be affected",
        prompt: "You have changed your email password and removed the unfamiliar session. What else should you review?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "email-signin-3a1",
            optionKey: "review-recovery-and-forwarding",
            optionText: "Check recovery phone and email, forwarding rules and other account settings for changes you did not make. Turn on two-step verification.",
            feedback: "Good. Someone with email access may change recovery details or quietly forward messages.",
            consequence: "You close common ways an intruder could regain access or keep receiving your email.",
            nextStageId: "email-signin-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "email-signin-3a2",
            optionKey: "stop-after-password",
            optionText: "Stop after changing the password; there is no need to check anything else.",
            feedback: "A password change is important, but it may not remove changed recovery details or hidden forwarding rules.",
            consequence: "An intruder may still have a way to regain access or receive copies of messages.",
            nextStageId: "email-signin-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "email-signin-3b",
        stageKey: "ignored-unknown-session",
        type: "decision",
        title: "A friend notices strange emails",
        prompt: "A friend says they received an email from you that you did not send. You still have access to your account. What should you do now?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "email-signin-3b1",
            optionKey: "act-on-compromise",
            optionText: "Treat the account as compromised. Use the genuine provider settings to remove unknown sessions, change your password and check recovery details.",
            feedback: "Correct. Strange messages sent from your account are a strong reason to act immediately.",
            consequence: "You begin removing the intruder's access and protecting the account.",
            nextStageId: "email-signin-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "email-signin-3b2",
            optionKey: "ask-friend-to-ignore",
            optionText: "Tell your friend to ignore it and leave your account as it is.",
            feedback: "Ignoring messages sent from your account leaves your contacts at risk and does not remove the unknown access.",
            consequence: "The intruder may continue sending harmful messages or fake requests to people you know.",
            nextStageId: "email-signin-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "email-signin-3c",
        stageKey: "safe-link-avoided",
        type: "decision",
        title: "You checked through the genuine app",
        prompt: "The genuine app confirms a sign-in you do not recognise. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "email-signin-3c1",
            optionKey: "secure-account-and-notify",
            optionText: "Remove the unfamiliar session, change your password, review recovery details and warn contacts if strange messages were sent.",
            feedback: "Correct. Secure the account and check whether the intruder used it to contact other people.",
            consequence: "You reduce the chance of continued access and help protect your contacts.",
            nextStageId: "email-signin-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "email-signin-3c2",
            optionKey: "only-delete-alert",
            optionText: "Delete the alert and take no further action.",
            feedback: "Deleting the alert does not remove an unfamiliar sign-in or secure your email account.",
            consequence: "The intruder may continue accessing your messages and other accounts linked to this email.",
            nextStageId: "email-signin-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "email-signin-3d",
        stageKey: "password-entered-on-suspicious-page",
        type: "decision",
        title: "You entered your password on the page",
        prompt: "You now realise the page may have been fake. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "email-signin-3d1",
            optionKey: "change-from-genuine-service",
            optionText: "From the genuine email app or website, change the password immediately, sign out other sessions and check recovery settings. If locked out, use the provider's official recovery process.",
            feedback: "Correct. Do not return to the suspicious page. Use the real service to protect or recover the account.",
            consequence: "You act quickly to limit the use of the exposed password.",
            nextStageId: "email-signin-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "email-signin-3d2",
            optionKey: "wait-for-warning",
            optionText: "Wait to see whether another alert arrives before changing anything.",
            feedback: "Waiting gives anyone who captured the password more time to use it.",
            consequence: "The person may access your email or attempt to reset passwords on other accounts.",
            nextStageId: "email-signin-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "email-signin-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You secure your email account",
        prompt: "You checked through the genuine service, removed unfamiliar access, changed your password, reviewed recovery details and forwarding rules, and enabled two-step verification. Check other accounts that use this email for password recovery, especially if you reused the old password.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "email-signin-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You have started protecting the account",
        prompt: "You have taken useful protective steps, but review all active sessions, recovery details and forwarding settings until you are confident the account is secure. If you entered your password on a suspicious page, change it through the genuine service and change it anywhere else you reused it. Warn contacts if messages were sent without your permission.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "email-signin-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The account may still be exposed",
        prompt: "Stop using the suspicious link. Open the genuine email service or its official recovery process from a trusted device. Change exposed passwords, remove unknown sessions, check recovery details and forwarding rules, and warn contacts about unexpected messages. If you cannot regain access, follow the provider's official account-recovery guidance.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }


,
  {
    id: "ct-facebook-password-changed-001",
    categoryId: "account-security-and-hijacking",
    slug: "facebook-password-changed-without-permission",
    title: "Your Facebook Password Has Been Changed",
    summary: "You try to open Facebook but your password no longer works, and you receive an alert about a password change you did not make.",
    scenarioBrief: "You run a small food business and use Facebook to speak with customers. One morning, you try to open your account but your usual password no longer works. An email notification says the password was changed late last night. You did not make that change. You are worried because the account contains customer messages and your business page.",
    learnerContext: "Social media account safety • Everyday life",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise signs that a social media account may have been taken over.",
      "Use the platform's genuine recovery process instead of unofficial helpers.",
      "Protect linked email, warn contacts and check account activity after recovery."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-facebook-password-001",
        promptTitle: "Review the fictional password-change alert",
        instructions: "Look at the alert and account details. Use the platform's genuine app or website to verify activity; do not follow links in the fictional alert.",
        simulatedEvidence: [
          {
            label: "Fictional password-change email",
            filename: "SIMULATED_facebook_password_change.txt",
            content: "[SIMULATED EMAIL — FICTIONAL]\nA password for your social account was changed.\nTime: 1:18 AM\nDevice: Browser on an unfamiliar device\nYou do not recognise this activity.\n\nTraining clue: the password change happened while you were not using the account. Check through the platform's official recovery route.",
            simulated: true
          },
          {
            label: "Fictional account-owner notes",
            filename: "SIMULATED_account_owner_notes.txt",
            content: "[SIMULATED NOTES — NO REAL ACCOUNT]\nUsual device: Your own Android phone\nLast successful sign-in: Yesterday evening\nCurrent result: Usual password is rejected\nLinked email: You can still open it\n\nTraining clue: protect the linked email as well as the social account.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "facebook-password-q1",
            question: "What should you do before trying to recover the Facebook account?",
            options: [
              { id: "a", text: "Pay someone who promises to hack the account back" },
              { id: "b", text: "Open the platform's genuine app or type its known website address yourself, and use its official recovery process" },
              { id: "c", text: "Send your email password to the person who contacted you" }
            ],
            correctOptionId: "b",
            explanation: "Use the platform's own recovery route. Unofficial recovery helpers may be scammers, and your email password must remain private."
          }
        ]
      }
    ],
    stages: [
      {
        id: "fb-pass-1",
        stageKey: "password-no-longer-works",
        type: "decision",
        title: "Your password suddenly stops working",
        prompt: "Facebook says your password is incorrect, and you receive an alert that it was changed overnight. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "fb-pass-1a",
            optionKey: "official-recovery",
            optionText: "Open the genuine Facebook app or type its known website address yourself and follow the official account recovery steps.",
            feedback: "Correct. Start with the platform's own recovery process rather than links or people sent by strangers.",
            consequence: "You begin recovery through a route designed to verify that you own the account.",
            nextStageId: "fb-pass-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "fb-pass-1b",
            optionKey: "message-recovery-stranger",
            optionText: "Post publicly that you are locked out and accept help from the first person who says they can recover it.",
            feedback: "Be careful. People who search for public account-recovery requests may target you with more scams.",
            consequence: "A stranger may ask for money, login codes or access to your email.",
            nextStageId: "fb-pass-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "fb-pass-2a",
        stageKey: "recovery-email-check",
        type: "decision",
        title: "You can still open your linked email",
        prompt: "The official recovery process sends a message to your linked email address. You can still access that email. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "fb-pass-2a1",
            optionKey: "secure-email-first",
            optionText: "Check the recovery message inside your email account, secure that email with a new unique password and two-step verification, then continue the official recovery.",
            feedback: "Good. Your email can be used to reset your social account, so it must be protected too.",
            consequence: "You reduce the chance that the intruder can also take over the email used for recovery.",
            nextStageId: "fb-pass-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "fb-pass-2a2",
            optionKey: "share-email-code",
            optionText: "Forward the recovery code to someone who says they are helping you.",
            feedback: "Never share a recovery code. It may allow another person to take control of your account.",
            consequence: "The person may complete the recovery process as if they were you.",
            nextStageId: "fb-pass-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "fb-pass-2b",
        stageKey: "unofficial-helper-contact",
        type: "decision",
        title: "A recovery helper contacts you",
        prompt: "A person messages you privately and says they can restore your account in five minutes. They ask for the code sent to your email. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "fb-pass-2b1",
            optionKey: "refuse-code-use-official",
            optionText: "Do not share the code. Stop the conversation and return to the platform's official recovery process.",
            feedback: "Correct. A recovery code is for you to use in the genuine recovery process, not to give to another person.",
            consequence: "You avoid giving the stranger a way to take over the account or recovery process.",
            nextStageId: "fb-pass-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "fb-pass-2b2",
            optionKey: "send-code-helper",
            optionText: "Send the code because the helper promises to return the account to you.",
            feedback: "A promise does not make the person trustworthy. Sharing the code may hand over control.",
            consequence: "The stranger may use the code to access or change your account.",
            nextStageId: "fb-pass-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "fb-pass-3a",
        stageKey: "account-recovered",
        type: "decision",
        title: "You regain access",
        prompt: "The platform confirms that you have recovered the account. What should you check before returning to normal use?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "fb-pass-3a1",
            optionKey: "review-sessions-and-details",
            optionText: "Change to a new unique password, sign out devices you do not recognise, check recovery details and turn on two-step verification.",
            feedback: "Correct. Recovery should be followed by a security check so an intruder cannot easily return.",
            consequence: "You remove unfamiliar access and strengthen the account against another takeover.",
            nextStageId: "fb-pass-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "fb-pass-3a2",
            optionKey: "reuse-old-password",
            optionText: "Use your old password again because you have recovered the account.",
            feedback: "If someone discovered the old password, using it again leaves the account exposed.",
            consequence: "The intruder may be able to sign in again.",
            nextStageId: "fb-pass-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "fb-pass-3b",
        stageKey: "recovery-code-shared",
        type: "decision",
        title: "You have already shared the recovery code",
        prompt: "You realise you sent the code to the stranger. They now ask for another code. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "fb-pass-3b1",
            optionKey: "stop-and-secure-email",
            optionText: "Do not send another code. Secure your email immediately and continue account recovery only through the genuine platform.",
            feedback: "Correct. Stop the sharing and protect the email account that receives recovery messages.",
            consequence: "You reduce the chance of further takeover and begin regaining control safely.",
            nextStageId: "fb-pass-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "fb-pass-3b2",
            optionKey: "send-another-code",
            optionText: "Send the second code because the helper says the first one expired.",
            feedback: "Do not send any recovery code to another person, even if they claim the first one failed.",
            consequence: "The stranger may gain more control over your email or social account.",
            nextStageId: "fb-pass-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "fb-pass-3c",
        stageKey: "official-recovery-continues",
        type: "decision",
        title: "The official recovery process continues",
        prompt: "You have stopped speaking to the stranger. The platform asks you to confirm that you own the account. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "fb-pass-3c1",
            optionKey: "complete-platform-check",
            optionText: "Complete the ownership checks inside the genuine app or website and follow its instructions.",
            feedback: "Correct. Keep the recovery process inside the genuine service.",
            consequence: "You continue recovery without giving a stranger control of your account.",
            nextStageId: "fb-pass-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "fb-pass-3c2",
            optionKey: "pay-unofficial-agent",
            optionText: "Pay the stranger's fee so they can complete the recovery for you.",
            feedback: "An unofficial fee does not prove that someone can recover your account. The person may simply demand more money.",
            consequence: "You risk losing money while your account remains inaccessible.",
            nextStageId: "fb-pass-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "fb-pass-3d",
        stageKey: "recovery-code-given-away",
        type: "decision",
        title: "The stranger has your code",
        prompt: "After you share the code, the stranger says they need your email password too. What should you do now?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "fb-pass-3d1",
            optionKey: "refuse-password-protect",
            optionText: "Do not share your email password. Change it through the genuine email service immediately and use the platform's official account recovery.",
            feedback: "Correct. Your email password must remain private. Secure it from the real provider, not through the stranger.",
            consequence: "You limit further exposure and protect the account used for recovery.",
            nextStageId: "fb-pass-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "fb-pass-3d2",
            optionKey: "send-email-password",
            optionText: "Send the email password because the stranger says it is the final step.",
            feedback: "Never share your email password. A person who receives it may access many of your other accounts.",
            consequence: "Your email and accounts linked to it may be taken over.",
            nextStageId: "fb-pass-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "fb-pass-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You recover and secure your account",
        prompt: "You used the platform's genuine recovery process, kept recovery codes private, secured your linked email, removed unfamiliar sessions and enabled two-step verification. Let friends and customers know through a separate trusted channel if the account sent messages while it was under someone else's control.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "fb-pass-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have reduced the risk",
        prompt: "You stopped sharing information and began securing the linked email and social account. Finish the official recovery process, review unknown sessions and recovery details, change any exposed or reused passwords, and warn contacts about suspicious messages.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "fb-pass-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your accounts may still be exposed",
        prompt: "Stop communicating with the unofficial helper. Do not send more codes, passwords or money. Secure your email through its genuine provider, use the platform's official recovery process, review account activity and warn contacts through another trusted channel. If you cannot regain access, follow the platform's official hacked-account guidance.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-whatsapp-linked-device-001",
    categoryId: "account-security-and-hijacking",
    slug: "someone-reading-whatsapp-from-another-device",
    title: "Someone Is Reading Your WhatsApp from Another Device",
    summary: "You notice a computer or phone linked to your WhatsApp account that you do not recognise. Someone may be reading your chats without changing your password.",
    scenarioBrief: "You run a small provisions business in Calabar and use WhatsApp to speak with customers and family. A friend mentions that a private message you sent appears to have been seen by someone else. When you check WhatsApp settings, you notice a linked computer you do not recognise. Your phone still works normally, so you are unsure whether anyone else can see your messages.",
    learnerContext: "WhatsApp account privacy • Everyday life in Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise that an unknown linked device can expose private WhatsApp messages.",
      "Check linked devices and remove sessions you do not recognise using the genuine app.",
      "Protect the phone, strengthen account settings and warn contacts if messages were misused."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-linked-device-001",
        promptTitle: "Check the unfamiliar linked-device record",
        instructions: "This is fictional training evidence. Look at the device and activity details. Do not try to contact or sign in to the device shown.",
        simulatedEvidence: [
          {
            label: "Fictional WhatsApp linked-device list",
            filename: "SIMULATED_linked_devices.txt",
            content: "[SIMULATED ACCOUNT VIEW — NO REAL ACCOUNT]\nLinked device: Desktop browser\nDevice location shown: Unknown\nLast active: Today, 10:42 AM\nOwner's usual devices: Personal Android phone only\n\nTraining clue: the desktop session is not recognised by the account owner.",
            simulated: true
          },
          {
            label: "Fictional message from a friend",
            filename: "SIMULATED_friend_message.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nFriend: I noticed someone seemed to know about the message you sent yesterday. Did you share it with anybody else?\nAccount owner: No. I only use WhatsApp on my phone.\n\nTraining clue: private information may have been viewed through an unknown linked session.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "linked-device-q1",
            question: "What is the safest first step after finding a linked device you do not recognise?",
            options: [
              { id: "a", text: "Message the unknown device and ask who is using it" },
              { id: "b", text: "Use WhatsApp's genuine Linked Devices settings to log out the unfamiliar session" },
              { id: "c", text: "Share your WhatsApp verification code with a person who offers to investigate" }
            ],
            correctOptionId: "b",
            explanation: "Use the genuine app's own Linked Devices screen to remove access you do not recognise. Never share verification codes or engage with an unknown user."
          }
        ]
      }
    ],
    stages: [
      {
        id: "whats-linked-1",
        stageKey: "unknown-device-discovered",
        type: "decision",
        title: "You find a device you do not recognise",
        prompt: "The Linked Devices screen shows a desktop browser you have never used. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "whats-linked-1a",
            optionKey: "log-out-unknown-session",
            optionText: "Tap the unfamiliar device in the genuine WhatsApp app and log it out.",
            feedback: "Correct. Removing a session you do not recognise is the quickest way to stop that device continuing to access your WhatsApp.",
            consequence: "The unfamiliar linked session is disconnected from your account.",
            nextStageId: "whats-linked-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "whats-linked-1b",
            optionKey: "ignore-device",
            optionText: "Leave it there because your WhatsApp still works normally on your phone.",
            feedback: "An account can remain usable on your phone while another linked device can still read messages.",
            consequence: "The unknown device may continue viewing new messages.",
            nextStageId: "whats-linked-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "whats-linked-2a",
        stageKey: "session-removed",
        type: "decision",
        title: "The unknown device is logged out",
        prompt: "You have removed the unfamiliar device. What should you check next to reduce the chance of someone linking again?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "whats-linked-2a1",
            optionKey: "enable-two-step",
            optionText: "Turn on WhatsApp two-step verification and add an email address you control for recovery.",
            feedback: "Good. Two-step verification adds another layer of protection. Keep its PIN private.",
            consequence: "A person who tries to register your number faces an additional protection step.",
            nextStageId: "whats-linked-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "whats-linked-2a2",
            optionKey: "share-pin-for-help",
            optionText: "Ask a stranger online to check the account and give them any code or PIN they request.",
            feedback: "Never give another person your verification code or two-step verification PIN. An unsolicited helper may be trying to take over the account.",
            consequence: "You could hand an attacker the information needed to regain access.",
            nextStageId: "whats-linked-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "whats-linked-2b",
        stageKey: "session-left-active",
        type: "decision",
        title: "The device is still connected",
        prompt: "You decide to check again after your friend says another private message has been mentioned. What is the safest action now?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "whats-linked-2b1",
            optionKey: "remove-and-review",
            optionText: "Open Linked Devices in the genuine app, log out every device you do not recognise and review the list again.",
            feedback: "Correct. Do not wait for another privacy incident. Remove unfamiliar sessions directly in the app.",
            consequence: "You disconnect access that should not be there.",
            nextStageId: "whats-linked-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "whats-linked-2b2",
            optionKey: "confront-stranger",
            optionText: "Try to identify the person by sending a message to the unknown device.",
            feedback: "The linked-device list is not a safe way to contact or identify an unknown user. Remove the session instead.",
            consequence: "The session remains active while you try to investigate it.",
            nextStageId: "whats-linked-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "whats-linked-3a",
        stageKey: "protection-settings",
        type: "decision",
        title: "Strengthen the account",
        prompt: "Two-step verification is now enabled. What should you do about the phone itself?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "whats-linked-3a1",
            optionKey: "secure-phone",
            optionText: "Set a strong phone screen lock, do not leave the phone unlocked with others, and keep WhatsApp updated from the official app store.",
            feedback: "Correct. Someone with physical access to an unlocked phone may be able to link another device.",
            consequence: "You reduce the chance of another person linking a session while using your phone.",
            nextStageId: "whats-linked-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "whats-linked-3a2",
            optionKey: "leave-phone-unlocked",
            optionText: "Leave your phone unlocked at work because the WhatsApp PIN now protects everything.",
            feedback: "Two-step verification does not replace a phone screen lock. Protect the device as well as the account.",
            consequence: "Someone who can handle your unlocked phone may still misuse it.",
            nextStageId: "whats-linked-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "whats-linked-3b",
        stageKey: "pin-disclosure-risk",
        type: "decision",
        title: "A stranger asks for your PIN",
        prompt: "You have not shared the PIN yet. The stranger says they need it to remove the linked device for you. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "whats-linked-3b1",
            optionKey: "refuse-and-use-app",
            optionText: "Refuse to share anything, block the stranger and manage the account only inside the genuine WhatsApp app.",
            feedback: "Correct. No outside helper needs your verification code or two-step PIN to guide you to the Linked Devices screen.",
            consequence: "You avoid giving the stranger control of your account.",
            nextStageId: "whats-linked-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "whats-linked-3b2",
            optionKey: "send-pin",
            optionText: "Send the PIN because the stranger says they are an account security worker.",
            feedback: "A title or profile picture does not prove identity. Keep your PIN and verification codes private.",
            consequence: "The stranger may use the information to compromise your account.",
            nextStageId: "whats-linked-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "whats-linked-3c",
        stageKey: "privacy-check",
        type: "decision",
        title: "You have removed the unknown session",
        prompt: "You suspect someone may have read private chats. What should you do for people who may have received messages from the account?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "whats-linked-3c1",
            optionKey: "warn-contacts",
            optionText: "If anything was sent without your permission, warn affected contacts through a phone call or another trusted channel.",
            feedback: "Good. A separate channel helps people avoid acting on messages they did not genuinely receive from you.",
            consequence: "Friends and customers know to verify unusual requests before responding.",
            nextStageId: "whats-linked-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "whats-linked-3c2",
            optionKey: "say-nothing",
            optionText: "Say nothing even if contacts report strange messages.",
            feedback: "A short warning can prevent people from sending money or sharing information in response to messages sent without your permission.",
            consequence: "Contacts may continue trusting suspicious messages from the account.",
            nextStageId: "whats-linked-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "whats-linked-3d",
        stageKey: "unknown-session-investigation",
        type: "decision",
        title: "The unknown session has not been removed",
        prompt: "You still cannot identify the device. What should you do instead of trying to contact its user?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "whats-linked-3d1",
            optionKey: "log-out-and-document",
            optionText: "Log out the unfamiliar device, note the device description and last-active time for your records, then review the list again.",
            feedback: "Correct. Remove the access first and keep a simple record of what you observed.",
            consequence: "You stop the session and retain useful details in case you need to report misuse.",
            nextStageId: "whats-linked-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "whats-linked-3d2",
            optionKey: "keep-session-for-proof",
            optionText: "Leave the device connected so you can watch what it does.",
            feedback: "Keeping an unknown session active exposes more private messages. You do not need to leave it connected to record what you saw.",
            consequence: "The unknown device may continue reading conversations.",
            nextStageId: "whats-linked-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "whats-linked-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You remove the unwanted access",
        prompt: "You logged out the unfamiliar linked device, strengthened WhatsApp with two-step verification, secured your phone and warned affected contacts through another trusted channel. Check Linked Devices again from time to time and never share verification codes or your PIN.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "whats-linked-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have reduced the risk",
        prompt: "You have started removing unwanted access, but complete the checks: log out every device you do not recognise, enable two-step verification, secure your phone with a screen lock and warn contacts if messages may have been seen or sent without your permission.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "whats-linked-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your private chats may still be exposed",
        prompt: "Do not share any code or PIN. Open WhatsApp directly, remove unfamiliar linked devices, enable two-step verification and secure your phone. If messages were misused, warn affected contacts through another trusted channel and preserve screenshots or notes of the incident.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-unrequested-password-reset-codes-001",
    categoryId: "account-security-and-hijacking",
    slug: "password-reset-codes-not-requested",
    title: "You Receive Password Reset Codes You Did Not Request",
    summary: "Your phone receives several password-reset messages for an account, even though you did not try to change its password.",
    scenarioBrief: "You use the same email address for your shopping account, social media and other everyday services. One evening in Port Harcourt, your phone starts receiving password-reset codes for an account you have not opened. A few minutes later, someone calls and claims they are trying to stop a hacker. They say you must read the code to them so they can cancel the request. You are unsure what is happening.",
    learnerContext: "Everyday account safety • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise unexpected password-reset messages as a warning that someone may be testing access to an account.",
      "Keep reset codes private and verify account activity through the genuine service.",
      "Secure the account, check recovery details and respond safely if a code was shared."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-reset-code-001",
        promptTitle: "Examine the unexpected reset messages",
        instructions: "Review these fictional messages. The codes are invented examples and cannot be used to access any account.",
        simulatedEvidence: [
          {
            label: "Fictional password-reset notifications",
            filename: "SIMULATED_reset_notifications.txt",
            content: "[SIMULATED MESSAGES — FICTIONAL CODES]\n7:14 PM — Your account password reset was requested. If this was not you, do not share this code.\n7:16 PM — Another password reset request was received.\n7:18 PM — A further reset code was sent.\n\nTraining clue: repeated requests you did not make may mean someone is trying to access or reset the account. The codes are not proof that the person has succeeded.",
            simulated: true
          },
          {
            label: "Fictional caller message",
            filename: "SIMULATED_caller_message.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nCaller: I am from account security. We noticed someone trying to enter your account. Read the code you just received so I can cancel the request.\n\nTraining clue: the caller is asking you to disclose a private reset code. Do not rely on the caller's claim of identity.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "reset-code-q1",
            question: "What should you do when someone calls and asks you to read out a password-reset code?",
            options: [
              { id: "a", text: "Read it out so the caller can cancel the request" },
              { id: "b", text: "Keep it private, end the call and check the account through the genuine service" },
              { id: "c", text: "Send the code in a private message instead" }
            ],
            correctOptionId: "b",
            explanation: "A reset code can allow someone to continue changing a password. Keep it private and use the service's genuine app or website to check what happened."
          }
        ]
      }
    ],
    stages: [
      {
        id: "reset-code-1",
        stageKey: "unexpected-codes-arrive",
        type: "decision",
        title: "Reset codes arrive without warning",
        prompt: "You receive password-reset codes you did not request. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "reset-code-1a",
            optionKey: "keep-codes-private",
            optionText: "Do not share or enter the codes anywhere unexpected. Open the genuine service yourself and check the account's security activity.",
            feedback: "Correct. An unexpected code does not mean someone has gained access, but it is a reason to check safely. Keep every code private.",
            consequence: "You avoid handing over a reset code and begin checking through a trusted route.",
            nextStageId: "reset-code-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "reset-code-1b",
            optionKey: "read-code-to-caller",
            optionText: "Read the latest code to the caller who says they are from account security.",
            feedback: "Never disclose a password-reset or sign-in code to a caller. The person may use it to continue a password change.",
            consequence: "The caller may be able to proceed with an account reset.",
            nextStageId: "reset-code-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "reset-code-2a",
        stageKey: "genuine-account-check",
        type: "decision",
        title: "You check the genuine account",
        prompt: "You open the service using its app already installed on your phone. You see reset requests you do not recognise, but no sign that the password has changed. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "reset-code-2a1",
            optionKey: "secure-account-now",
            optionText: "Change the password from the genuine service to a new, unique one, then review recent sign-ins and recovery details.",
            feedback: "Good. A new unique password and a review of account activity help protect the account if someone knows or has guessed the old password.",
            consequence: "You strengthen the account and check whether any settings were changed.",
            nextStageId: "reset-code-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "reset-code-2a2",
            optionKey: "ignore-repeated-alerts",
            optionText: "Ignore the alerts because the password still works.",
            feedback: "The password still working does not explain repeated reset attempts. Check the account and protect it rather than dismissing the warning.",
            consequence: "Someone may continue trying to reset or access the account.",
            nextStageId: "reset-code-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "reset-code-2b",
        stageKey: "code-shared-with-caller",
        type: "decision",
        title: "You have already shared a code",
        prompt: "After you read out the code, the caller says the reset is complete and asks you to confirm your current password too. What should you do now?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "reset-code-2b1",
            optionKey: "stop-and-secure",
            optionText: "End the call. Do not share your password or another code. Open the genuine service directly and secure or recover the account immediately.",
            feedback: "Correct. Stop giving the caller information and use the real service to check whether the password or recovery settings have changed.",
            consequence: "You prevent further disclosure and begin responding to a possible account compromise.",
            nextStageId: "reset-code-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "reset-code-2b2",
            optionKey: "give-password",
            optionText: "Give the caller your current password because they already have the reset code.",
            feedback: "Do not give your password to anyone. A caller who has a code may still be trying to take over the account.",
            consequence: "The caller may gain enough information to access the account.",
            nextStageId: "reset-code-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "reset-code-3a",
        stageKey: "account-strengthening",
        type: "decision",
        title: "The password has been changed safely",
        prompt: "You have set a new password. What extra protection should you add?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "reset-code-3a1",
            optionKey: "enable-extra-verification",
            optionText: "Turn on two-step verification or the service's strongest available sign-in protection, and make sure the recovery email and phone number are yours.",
            feedback: "Correct. Extra sign-in protection and accurate recovery details make it harder for someone else to take control.",
            consequence: "The account has stronger protection and recovery options you control.",
            nextStageId: "reset-code-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "reset-code-3a2",
            optionKey: "reuse-password",
            optionText: "Use the same password you use on other websites so it is easier to remember.",
            feedback: "Reusing passwords means a password exposed on one service may put other accounts at risk. Use a unique password.",
            consequence: "A password exposed elsewhere could still be used against this account.",
            nextStageId: "reset-code-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "reset-code-3b",
        stageKey: "alerts-ignored",
        type: "decision",
        title: "Another reset alert arrives",
        prompt: "You ignored the first alerts, but another reset message arrives. What is the better response?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "reset-code-3b1",
            optionKey: "check-and-protect",
            optionText: "Stop ignoring the alerts. Open the genuine service, change to a unique password and check recent account activity.",
            feedback: "Correct. Repeated unexpected requests deserve attention even if you can still sign in.",
            consequence: "You take steps to prevent further attempts from becoming a successful takeover.",
            nextStageId: "reset-code-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "reset-code-3b2",
            optionKey: "click-message-link",
            optionText: "Tap the link in the latest text message and enter your password to make the alerts stop.",
            feedback: "A link in an unexpected message may lead to a fake sign-in page. Go to the service independently instead.",
            consequence: "You may expose your password to a fake page.",
            nextStageId: "reset-code-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "reset-code-3c",
        stageKey: "code-disclosed-response",
        type: "decision",
        title: "You shared a code but stopped the call",
        prompt: "You open the genuine service and discover that your password still works. What should you do next?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "reset-code-3c1",
            optionKey: "change-and-review",
            optionText: "Change the password to a unique one, sign out sessions you do not recognise and review recovery details. If locked out, use official recovery.",
            feedback: "Good. Treat a disclosed reset code seriously, even if you can still sign in.",
            consequence: "You reduce the chance that the disclosed code or any resulting session can be used again.",
            nextStageId: "reset-code-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "reset-code-3c2",
            optionKey: "assume-no-harm",
            optionText: "Do nothing because the caller has not changed your password yet.",
            feedback: "A code may have been used to begin a reset or access process. Check activity and strengthen the account now.",
            consequence: "Unwanted access or recovery changes may go unnoticed.",
            nextStageId: "reset-code-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "reset-code-3d",
        stageKey: "password-disclosure-response",
        type: "decision",
        title: "The caller has your password",
        prompt: "You have given the caller your password. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "reset-code-3d1",
            optionKey: "change-from-trusted-device",
            optionText: "From a trusted device, open the genuine service, change the exposed password, sign out other sessions and secure any other account where you reused it.",
            feedback: "Correct. Act quickly and change the password anywhere else you used it. Do not return to links supplied by the caller.",
            consequence: "You limit the use of the exposed password across your accounts.",
            nextStageId: "reset-code-risk",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "reset-code-3d2",
            optionKey: "wait-for-caller",
            optionText: "Wait for the caller to confirm that everything is safe.",
            feedback: "Do not rely on the person who requested your password. Secure the account yourself through the genuine service.",
            consequence: "The caller has more time to use the password or change account settings.",
            nextStageId: "reset-code-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "reset-code-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You protect the account before access is lost",
        prompt: "You kept reset codes private, checked the account through the genuine service, changed to a unique password, reviewed recovery details and enabled stronger sign-in protection. Unexpected reset messages do not automatically mean a takeover succeeded, but they should never be ignored.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "reset-code-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have started reducing the risk",
        prompt: "You have taken useful steps, but complete the security review. Use a unique password, check recent sign-ins and recovery details, sign out sessions you do not recognise and turn on stronger sign-in protection. Keep every future reset code private.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "reset-code-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your account may be exposed",
        prompt: "Do not share more codes or passwords and do not use links supplied by the caller. From a trusted device, use the genuine service to change the exposed password, end unfamiliar sessions and check recovery details. Change the password anywhere else you reused it. If you cannot sign in, follow the provider's official recovery process.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-password-reuse-001",
    categoryId: "account-security-and-hijacking",
    slug: "same-password-used-on-several-websites",
    title: "Your Password Is Being Used on Several Websites",
    summary: "You hear that a website you use has exposed customer passwords. You realise you used that same password on your email and other accounts.",
    scenarioBrief: "You run a small online clothing business and use several websites to manage orders, social media and email. One evening, you see a notice that a shopping website you once used has suffered a data leak. You remember using the same password there as on your email and social media accounts. You have not noticed anything unusual yet, but you are worried someone may try that password elsewhere.",
    learnerContext: "Everyday password safety • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Understand why reusing one password across different websites can put several accounts at risk.",
      "Prioritise changing exposed passwords, especially on email and important accounts.",
      "Use unique passwords and stronger sign-in protection to reduce the impact of future data leaks."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-password-reuse-001",
        promptTitle: "Review the fictional data-leak notice",
        instructions: "This is a fictional training notice. It does not identify a real company or contain real account information.",
        simulatedEvidence: [
          {
            label: "Fictional website security notice",
            filename: "SIMULATED_data_notice.txt",
            content: "[SIMULATED NOTICE — FICTIONAL WEBSITE]\nA website you previously used has reported that some customer login details may have been exposed. Users are advised to change passwords used on this website.\n\nTraining clue: if you reused the same password on other services, those accounts may also be at risk.",
            simulated: true
          },
          {
            label: "Fictional password-use reminder",
            filename: "SIMULATED_password_reminder.txt",
            content: "[SIMULATED PERSONAL NOTE — NO REAL PASSWORDS]\nEmail account: same password as shopping website\nSocial media account: same password as shopping website\nBusiness account: same password as shopping website\n\nTraining clue: one exposed password may put every account using it at risk. No actual password is shown or requested.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "password-reuse-q1",
            question: "Why is using the same password on several websites risky?",
            options: [
              { id: "a", text: "A password exposed on one website may be tried on your other accounts" },
              { id: "b", text: "It makes your phone battery finish faster" },
              { id: "c", text: "It prevents websites from sending notifications" }
            ],
            correctOptionId: "a",
            explanation: "Criminals may try leaked passwords on other services. Unique passwords help stop one website's data leak from opening the door to your other accounts."
          }
        ]
      }
    ],
    stages: [
      {
        id: "password-reuse-1",
        stageKey: "shared-password-discovered",
        type: "decision",
        title: "One password was used everywhere",
        prompt: "You learn that a website may have exposed customer passwords. You used the same password for your email and social media. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "password-reuse-1a",
            optionKey: "secure-email-first",
            optionText: "From the genuine email service, change the reused password to a new, unique one. Then secure other important accounts that used it.",
            feedback: "Correct. Email is especially important because it is often used to reset passwords on other accounts.",
            consequence: "You protect a key recovery account and begin closing other doors opened by the reused password.",
            nextStageId: "password-reuse-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "password-reuse-1b",
            optionKey: "keep-same-password",
            optionText: "Keep using the password because you have not noticed anyone entering your accounts.",
            feedback: "A lack of visible activity does not mean the password is safe. Someone may try the exposed password later.",
            consequence: "Your email and other accounts remain vulnerable to attempts using the leaked password.",
            nextStageId: "password-reuse-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "password-reuse-2a",
        stageKey: "email-password-changed",
        type: "decision",
        title: "Your email now has a new password",
        prompt: "You have changed your email password. What should you do about the other accounts where you used the old password?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "password-reuse-2a1",
            optionKey: "change-each-reused-password",
            optionText: "Change each affected account to a different, unique password using that service's genuine app or website.",
            feedback: "Correct. Do not simply change all accounts to the same new password. Each account needs its own password.",
            consequence: "A password exposed on one service will be less useful against your other accounts.",
            nextStageId: "password-reuse-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "password-reuse-2a2",
            optionKey: "change-only-email",
            optionText: "Change only your email password because the other accounts are less important.",
            feedback: "Any account using the exposed password may be targeted. Prioritise important accounts, but change the password everywhere it was reused.",
            consequence: "Other accounts may still be accessed with the old password.",
            nextStageId: "password-reuse-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "password-reuse-2b",
        stageKey: "password-left-unchanged",
        type: "decision",
        title: "You have not changed the password",
        prompt: "A friend tells you that criminals sometimes try leaked passwords on email and social media. What is the safest next step?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "password-reuse-2b1",
            optionKey: "change-reused-passwords",
            optionText: "Use the genuine services to change the password on every account where you reused it, starting with email and financial or business accounts.",
            feedback: "Correct. Act before you see signs of misuse. Prioritise accounts that could expose other accounts or cause financial harm.",
            consequence: "You reduce the chance that the leaked password can be used to enter your accounts.",
            nextStageId: "password-reuse-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "password-reuse-2b2",
            optionKey: "send-password-to-friend",
            optionText: "Send your password to your friend so they can check whether it has been leaked.",
            feedback: "Never send your password to another person. You can check account security through the genuine service without disclosing the password.",
            consequence: "You create another opportunity for your password to be exposed.",
            nextStageId: "password-reuse-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "password-reuse-3a",
        stageKey: "unique-passwords-created",
        type: "decision",
        title: "Your accounts now have different passwords",
        prompt: "You have changed the reused passwords. What extra step will help protect the accounts going forward?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "password-reuse-3a1",
            optionKey: "enable-mfa-and-password-manager",
            optionText: "Turn on two-step verification where available and use a reputable password manager to create and store unique passwords.",
            feedback: "Correct. A password manager can help you avoid reusing passwords, while two-step verification adds another layer of protection.",
            consequence: "Your accounts become easier to protect without having to remember one shared password.",
            nextStageId: "password-reuse-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "password-reuse-3a2",
            optionKey: "write-passwords-publicly",
            optionText: "Write all the new passwords in a note on a shared phone or public computer.",
            feedback: "Do not store passwords where other people can easily see or access them. Use a secure password manager or another safe private method.",
            consequence: "Someone with access to the shared note could obtain several account passwords.",
            nextStageId: "password-reuse-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "password-reuse-3b",
        stageKey: "some-passwords-unchanged",
        type: "decision",
        title: "Some accounts still use the old password",
        prompt: "You have changed only your email password. You receive an unexpected sign-in alert for your social media account. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "password-reuse-3b1",
            optionKey: "secure-social-account",
            optionText: "Open the genuine social media service, change its password to a unique one, sign out unfamiliar sessions and review recovery details.",
            feedback: "Correct. Treat an unexpected sign-in alert seriously and secure the account through its genuine service.",
            consequence: "You reduce the chance of further access and check whether anyone changed account settings.",
            nextStageId: "password-reuse-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "password-reuse-3b2",
            optionKey: "ignore-social-alert",
            optionText: "Ignore the alert because you already changed your email password.",
            feedback: "Changing your email password does not change the password on your social media account.",
            consequence: "The social media account may remain accessible with the old password.",
            nextStageId: "password-reuse-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "password-reuse-3c",
        stageKey: "passwords-being-updated",
        type: "decision",
        title: "You are updating the affected accounts",
        prompt: "A message arrives offering to check all your passwords for free if you send them to the person. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "password-reuse-3c1",
            optionKey: "refuse-password-checker",
            optionText: "Do not send any passwords. Continue changing them through each genuine service and use a trusted password manager if helpful.",
            feedback: "Correct. A legitimate security check should not require you to send your passwords to a stranger.",
            consequence: "You avoid exposing the new passwords while completing the account checks.",
            nextStageId: "password-reuse-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "password-reuse-3c2",
            optionKey: "send-all-passwords",
            optionText: "Send the passwords because the person says they will check them and delete the message afterwards.",
            feedback: "A promise to delete a message does not make sharing passwords safe. Keep credentials private.",
            consequence: "The stranger could access several accounts using the passwords you disclose.",
            nextStageId: "password-reuse-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "password-reuse-3d",
        stageKey: "password-shared-for-checking",
        type: "decision",
        title: "You have sent your password to someone",
        prompt: "You realise that sending the password was unsafe. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "password-reuse-3d1",
            optionKey: "replace-disclosed-passwords",
            optionText: "Change every password you disclosed, using unique passwords on the genuine services, and review recent account activity.",
            feedback: "Correct. Treat every disclosed password as exposed and replace it promptly.",
            consequence: "You limit how long the disclosed passwords can be used.",
            nextStageId: "password-reuse-risk",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "password-reuse-3d2",
            optionKey: "trust-the-helper",
            optionText: "Wait for the person to finish checking before changing anything.",
            feedback: "Do not wait for someone who has received your passwords. Secure the accounts yourself through their genuine services.",
            consequence: "The person has more time to use the passwords or access your accounts.",
            nextStageId: "password-reuse-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "password-reuse-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "One leak no longer puts every account at risk",
        prompt: "You changed every reused password to a different, unique one, protected important accounts with two-step verification and adopted a safer way to manage passwords. Keep recovery details current and review account alerts. Never send passwords to anyone offering to check them.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "password-reuse-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have reduced some of the risk",
        prompt: "You have started protecting your accounts, but make sure every account that used the old password now has its own unique password. Check sign-in activity, recovery details and unfamiliar sessions, then enable two-step verification where available.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "password-reuse-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Some accounts may still be exposed",
        prompt: "Treat any password you shared or reused as exposed. From a trusted device, change it on every affected account through the genuine service, starting with email and important financial or business accounts. Sign out unfamiliar sessions, review recovery details and turn on stronger sign-in protection. Never send passwords to a stranger.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-account-recovery-details-changed-001",
    categoryId: "account-security-and-hijacking",
    slug: "account-recovery-details-changed-without-permission",
    title: "Someone Has Changed Your Account Recovery Details",
    summary: "You receive an alert that the recovery email address or phone number on your account has been changed, but you did not make the change.",
    scenarioBrief: "You use an email account to manage your small business orders and to reset passwords for other services. One afternoon, you receive a security notification saying the recovery phone number on your account has been changed. When you check the genuine account settings, you also notice an unfamiliar recovery email address. You can still sign in, but you worry that someone may be trying to make it harder for you to recover your account.",
    learnerContext: "Everyday account safety • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise unauthorised changes to account recovery details as a serious warning sign.",
      "Use the genuine service to restore recovery details and secure the account.",
      "Review active sessions, protect linked accounts and respond if access has already been lost."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-recovery-details-001",
        promptTitle: "Review the fictional recovery-change alert",
        instructions: "This training evidence is entirely fictional. Check what changed and compare it with the account owner's known details. Do not contact the unfamiliar address or number.",
        simulatedEvidence: [
          {
            label: "Fictional account security notification",
            filename: "SIMULATED_recovery_change_alert.txt",
            content: "[SIMULATED SECURITY ALERT — FICTIONAL]\nAccount: example email account\nChange detected: Recovery phone number updated\nTime: 2:06 PM\nDevice: Browser on an unfamiliar device\nAccount owner: Did not request this change\n\nTraining clue: a recovery method you do not recognise may allow another person to reset your password or block your recovery.",
            simulated: true
          },
          {
            label: "Fictional recovery settings snapshot",
            filename: "SIMULATED_recovery_settings.txt",
            content: "[SIMULATED SETTINGS — NO REAL ACCOUNT]\nRecovery email: unfamiliar-address@example.com\nRecovery phone: unfamiliar number ending 0184\nOwner's expected recovery email: personal address they control\nOwner's expected phone: their own current number\n\nTraining clue: the displayed recovery details do not belong to the account owner. The example address and number are fictional.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "recovery-details-q1",
            question: "Why is an unfamiliar recovery email or phone number especially concerning?",
            options: [
              { id: "a", text: "It may allow another person to reset the password or interfere with account recovery" },
              { id: "b", text: "It only changes the colour of the account page" },
              { id: "c", text: "It means the account has automatically been deleted" }
            ],
            correctOptionId: "a",
            explanation: "Recovery details can be used to regain access to an account. If someone replaces yours with their own, they may be able to control future password resets or make it harder for you to recover the account."
          }
        ]
      }
    ],
    stages: [
      {
        id: "recovery-details-1",
        stageKey: "unfamiliar-recovery-change",
        type: "decision",
        title: "Your recovery details have changed",
        prompt: "You are still signed in, but the genuine account settings show an unfamiliar recovery phone number and email address. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "recovery-details-1a",
            optionKey: "secure-account-through-provider",
            optionText: "Use the genuine service's security settings to remove the unfamiliar recovery details and restore details you control. If the service blocks the change, follow its official account-security or recovery process.",
            feedback: "Correct. Act through the genuine provider while you still have access. Do not use contact details supplied by the person who changed the account.",
            consequence: "You begin restoring control over the ways the account can be recovered.",
            nextStageId: "recovery-details-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "recovery-details-1b",
            optionKey: "contact-new-recovery-address",
            optionText: "Send a message to the unfamiliar recovery email address and ask its owner to remove it.",
            feedback: "That address may belong to the person interfering with your account. Do not rely on or contact an unknown recovery method.",
            consequence: "You alert the person that you noticed the change while leaving the account settings exposed.",
            nextStageId: "recovery-details-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "recovery-details-2a",
        stageKey: "recovery-details-restored",
        type: "decision",
        title: "You restore your own recovery details",
        prompt: "The service accepts your changes. What should you do next to make sure the other person cannot simply return?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "recovery-details-2a1",
            optionKey: "change-password-review-sessions",
            optionText: "Change the password to a new, unique one, sign out devices you do not recognise and turn on two-step verification.",
            feedback: "Good. Restoring recovery details is important, but you should also remove unfamiliar access and strengthen sign-in protection.",
            consequence: "You reduce the chance that the person can sign in again and change the details back.",
            nextStageId: "recovery-details-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "recovery-details-2a2",
            optionKey: "stop-after-email-fix",
            optionText: "Stop checking because your own recovery phone number is back.",
            feedback: "The account may still have unfamiliar sessions or a password known to someone else. Complete the wider security review.",
            consequence: "An intruder may remain signed in and change the recovery details again.",
            nextStageId: "recovery-details-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "recovery-details-2b",
        stageKey: "unknown-address-contacted",
        type: "decision",
        title: "You contacted the unfamiliar address",
        prompt: "No one replies, and you notice another alert saying an account setting has changed. What should you do now?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "recovery-details-2b1",
            optionKey: "use-official-recovery",
            optionText: "Stop contacting the unfamiliar address. Open the genuine service directly and use its security or account-recovery process to regain control of your details.",
            feedback: "Correct. The provider's genuine recovery process is the safe route. Do not negotiate with an unknown recovery contact.",
            consequence: "You return to a trusted process and address the unauthorised changes.",
            nextStageId: "recovery-details-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "recovery-details-2b2",
            optionKey: "share-more-information",
            optionText: "Send the person your password and a sign-in code so they can prove the account belongs to you.",
            feedback: "Never send your password or sign-in code to an unknown person. Those details can give them more control.",
            consequence: "The person may gain access or make recovery more difficult.",
            nextStageId: "recovery-details-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "recovery-details-3a",
        stageKey: "account-protection-review",
        type: "decision",
        title: "You have strengthened sign-in protection",
        prompt: "You changed your password and removed unfamiliar sessions. What else should you check because this email account is used to recover other accounts?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "recovery-details-3a1",
            optionKey: "check-linked-accounts",
            optionText: "Review important accounts that use this email for password resets, and check their recovery details and recent activity too.",
            feedback: "Correct. If someone accessed your email, they may also have tried to reach other accounts connected to it.",
            consequence: "You identify and protect other accounts that may have been affected.",
            nextStageId: "recovery-details-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "recovery-details-3a2",
            optionKey: "assume-other-accounts-safe",
            optionText: "Assume every other account is safe because you changed this email password.",
            feedback: "Changing one password does not undo changes someone may already have made on other services. Check important linked accounts.",
            consequence: "An affected social, shopping or business account may remain exposed.",
            nextStageId: "recovery-details-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "recovery-details-3b",
        stageKey: "recovery-details-not-fully-reviewed",
        type: "decision",
        title: "You have not checked who is signed in",
        prompt: "A new sign-in alert arrives from a device you do not recognise. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "recovery-details-3b1",
            optionKey: "remove-unknown-access",
            optionText: "Use the genuine service to review active devices, sign out unfamiliar sessions and change the password if you have not already done so.",
            feedback: "Correct. Remove access you do not recognise and complete the account security checks.",
            consequence: "You reduce the chance of continued access by the unfamiliar device.",
            nextStageId: "recovery-details-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "recovery-details-3b2",
            optionKey: "ignore-sign-in",
            optionText: "Ignore the alert because the recovery phone number has already been corrected.",
            feedback: "Correcting recovery details does not automatically sign out an intruder. Review and remove unfamiliar sessions.",
            consequence: "The unknown device may remain signed in.",
            nextStageId: "recovery-details-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "recovery-details-3c",
        stageKey: "official-recovery-underway",
        type: "decision",
        title: "The provider asks you to confirm ownership",
        prompt: "The genuine service asks you to complete an account ownership check. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "recovery-details-3c1",
            optionKey: "complete-official-check",
            optionText: "Complete the ownership check only inside the genuine service or its official recovery page that you opened yourself.",
            feedback: "Correct. Follow the provider's own instructions and keep passwords and one-time codes private from other people.",
            consequence: "You continue recovery without giving a stranger control of the process.",
            nextStageId: "recovery-details-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "recovery-details-3c2",
            optionKey: "use-stranger-recovery-link",
            optionText: "Use a recovery link sent by the person whose unfamiliar email address appeared in your settings.",
            feedback: "Do not trust a recovery link from an unknown contact. Return to the service through its known app or website.",
            consequence: "The link may lead to a fake page that collects your sign-in details.",
            nextStageId: "recovery-details-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "recovery-details-3d",
        stageKey: "password-or-code-disclosed",
        type: "decision",
        title: "You nearly gave away account access",
        prompt: "You realise the person may be trying to take over the account. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "recovery-details-3d1",
            optionKey: "stop-disclosure-secure",
            optionText: "Do not send anything else. From a trusted device, change the exposed password, use the genuine recovery process and review all account access and recovery details.",
            feedback: "Correct. Treat any password or code you disclosed as exposed and secure the account through the real provider.",
            consequence: "You limit further disclosure and begin restoring account control.",
            nextStageId: "recovery-details-risk",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "recovery-details-3d2",
            optionKey: "send-requested-details",
            optionText: "Send the remaining details because the person says they need them to reverse the change.",
            feedback: "Do not provide more credentials. The person who asks for them may be the one changing your account.",
            consequence: "The account may be taken over more completely.",
            nextStageId: "recovery-details-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "recovery-details-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You restore control of your recovery settings",
        prompt: "You restored recovery details you control, changed the password, removed unfamiliar sessions, enabled two-step verification and checked other accounts that rely on this email. Keep recovery details current and never share passwords or sign-in codes with anyone who contacts you.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "recovery-details-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You have started securing the account",
        prompt: "You have begun restoring your recovery details and checking account access. Finish by changing any exposed password, removing unfamiliar sessions, enabling stronger sign-in protection and reviewing other accounts that use this email for recovery.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "recovery-details-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Someone may still control account recovery",
        prompt: "Do not share more passwords or codes and do not use links sent by unknown contacts. Use the provider's genuine recovery process from a trusted device. If you can still sign in, restore recovery details you control, change the password and remove unfamiliar sessions. If you are locked out, follow the provider's official account recovery steps and check other accounts that depend on this email.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-whatsapp-registration-attempt-001",
    categoryId: "account-security-and-hijacking",
    slug: "stranger-trying-to-register-your-whatsapp-number",
    title: "A Stranger Is Trying to Register Your Number on WhatsApp",
    summary: "You receive a WhatsApp registration code you did not request, followed by a message from someone asking you to read it out.",
    scenarioBrief: "You are arranging deliveries for your small business in Ugep when an unexpected WhatsApp registration code arrives by SMS. A few minutes later, a person messages you and says they entered your number by mistake. They ask you to forward the code so they can finish setting up their own account. Your WhatsApp still works, but you are unsure whether the request is harmless.",
    learnerContext: "WhatsApp account safety • Everyday life in Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise unexpected WhatsApp registration codes as a possible account-takeover attempt.",
      "Keep registration and verification codes private, even when someone claims the request was accidental.",
      "Strengthen WhatsApp settings and respond safely if a code has already been shared."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-whatsapp-registration-001",
        promptTitle: "Inspect the unexpected registration request",
        instructions: "Review the fictional messages. The displayed code is deliberately replaced with a placeholder and cannot be used to register an account.",
        simulatedEvidence: [
          {
            label: "Fictional WhatsApp registration notification",
            filename: "SIMULATED_whatsapp_registration.txt",
            content: "[SIMULATED SMS — FICTIONAL]\nWhatsApp registration code requested for this phone number. Do not share this code with anyone.\nTime: 4:32 PM\nAccount owner: Did not request a new registration.\n\nTraining clue: an unexpected code may mean someone is trying to register your number on another device.",
            simulated: true
          },
          {
            label: "Fictional message from an unknown person",
            filename: "SIMULATED_wrong_number_request.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nUnknown contact: Sorry, I typed my number wrongly. A WhatsApp code has gone to your phone. Please send it to me so I can complete my registration.\n\nTraining clue: the explanation may sound reasonable, but sharing the code could allow someone to register your number.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "whatsapp-registration-q1",
            question: "Someone says a WhatsApp code reached you by mistake and asks you to forward it. What should you do?",
            options: [
              { id: "a", text: "Forward it because the person says they entered the wrong number" },
              { id: "b", text: "Keep the code private, stop the conversation and secure your WhatsApp settings" },
              { id: "c", text: "Post the code in a group so others can explain it" }
            ],
            correctOptionId: "b",
            explanation: "A WhatsApp registration code is used to verify control of a phone number. Anyone who receives it may be able to register the account. Never forward it, whatever explanation the sender gives."
          }
        ]
      }
    ],
    stages: [
      {
        id: "wa-register-1",
        stageKey: "unexpected-registration-code",
        type: "decision",
        title: "A WhatsApp code arrives unexpectedly",
        prompt: "You did not try to register WhatsApp, but a registration code arrives on your phone. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "wa-register-1a",
            optionKey: "keep-code-private",
            optionText: "Keep the code private. Do not forward it or enter it on a page or device you did not open yourself.",
            feedback: "Correct. The code is proof that you control the number. It should only be used by you in a registration process you started.",
            consequence: "You do not give another person the information needed to register your number.",
            nextStageId: "wa-register-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "wa-register-1b",
            optionKey: "forward-code",
            optionText: "Send the code to the person who says they entered the wrong number.",
            feedback: "Do not forward a registration code. The person's story does not change what the code can allow them to do.",
            consequence: "The other person may be able to register your WhatsApp number on their device.",
            nextStageId: "wa-register-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "wa-register-2a",
        stageKey: "code-kept-private",
        type: "decision",
        title: "The sender asks again",
        prompt: "The unknown person says they urgently need the code and promises not to access your chats. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "wa-register-2a1",
            optionKey: "stop-contact-check-app",
            optionText: "Do not reply with any code. Stop engaging and check that your WhatsApp is still working normally.",
            feedback: "Good. You do not need to negotiate. Check your own account through the genuine app.",
            consequence: "You keep the registration code private and check for signs of an actual account change.",
            nextStageId: "wa-register-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "wa-register-2a2",
            optionKey: "send-partial-code",
            optionText: "Send only part of the code to prove that you are willing to help.",
            feedback: "Do not share any part of a verification code. Keep the entire code private.",
            consequence: "You may encourage further pressure and expose information that should remain secret.",
            nextStageId: "wa-register-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "wa-register-2b",
        stageKey: "registration-code-shared",
        type: "decision",
        title: "You have forwarded the code",
        prompt: "You sent the code. WhatsApp then logs out on your phone, and the person asks for another code. What should you do immediately?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "wa-register-2b1",
            optionKey: "recover-officially",
            optionText: "Do not send another code. Open the genuine WhatsApp app and follow its phone-number re-verification process. Warn close contacts through another channel.",
            feedback: "Correct. Stop sharing codes and use the official app to try to regain control. A separate warning can protect your contacts.",
            consequence: "You begin legitimate recovery and reduce the chance that contacts will trust fraudulent messages.",
            nextStageId: "wa-register-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "wa-register-2b2",
            optionKey: "send-another-code",
            optionText: "Send the new code because the person says the first one did not work.",
            feedback: "Never send another code. Each code may allow the other person to continue the takeover.",
            consequence: "The other person may retain or strengthen control of your account.",
            nextStageId: "wa-register-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "wa-register-3a",
        stageKey: "account-still-working",
        type: "decision",
        title: "Your WhatsApp still works",
        prompt: "You can still use WhatsApp. What extra protection should you enable so that registering your number requires another security step?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "wa-register-3a1",
            optionKey: "enable-two-step-verification",
            optionText: "Turn on WhatsApp two-step verification and add a recovery email address that you control.",
            feedback: "Correct. Two-step verification adds a PIN that is separate from the SMS registration code. Keep both private.",
            consequence: "Your account gains an extra layer of protection against unauthorised registration.",
            nextStageId: "wa-register-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "wa-register-3a2",
            optionKey: "share-pin-for-protection",
            optionText: "Tell a trusted contact your new WhatsApp PIN so they can help if another code arrives.",
            feedback: "Keep your two-step verification PIN private too. A trusted person does not need to know it.",
            consequence: "Sharing the PIN creates another way for someone else to interfere with your account.",
            nextStageId: "wa-register-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "wa-register-3b",
        stageKey: "partial-code-pressure",
        type: "decision",
        title: "The sender keeps pressuring you",
        prompt: "The person now threatens to report your number unless you send the complete code. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "wa-register-3b1",
            optionKey: "block-and-protect",
            optionText: "Do not send the code. Block or report the contact if appropriate, and enable two-step verification in WhatsApp settings.",
            feedback: "Correct. Threats do not make a code request legitimate. Use the app's own security settings.",
            consequence: "You avoid giving away the code and add protection to your account.",
            nextStageId: "wa-register-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "wa-register-3b2",
            optionKey: "send-complete-code",
            optionText: "Send the complete code to stop the threats.",
            feedback: "Sending the code may hand over the account. Do not let threats pressure you into sharing it.",
            consequence: "The other person may register your number and impersonate you.",
            nextStageId: "wa-register-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "wa-register-3c",
        stageKey: "official-recovery-underway",
        type: "decision",
        title: "You are trying to recover WhatsApp",
        prompt: "You are back in the genuine app and it asks you to verify your phone number. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "wa-register-3c1",
            optionKey: "verify-own-number",
            optionText: "Enter the code delivered to your own phone only inside the genuine WhatsApp app, and follow its official recovery instructions.",
            feedback: "Correct. Use the code yourself in the app. Never read it to a caller or send it to a contact.",
            consequence: "You continue account recovery without handing the code to another person.",
            nextStageId: "wa-register-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "wa-register-3c2",
            optionKey: "use-unofficial-recovery-helper",
            optionText: "Ask the person who requested the code to complete the recovery for you.",
            feedback: "Do not rely on the person who asked for your code. Use the genuine app and its own instructions.",
            consequence: "The person may continue controlling the account or demand more information.",
            nextStageId: "wa-register-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "wa-register-3d",
        stageKey: "second-code-disclosure",
        type: "decision",
        title: "The person has asked for another code",
        prompt: "You have not sent the second code yet. What is the safest action now?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "wa-register-3d1",
            optionKey: "stop-and-warn",
            optionText: "Stop replying, do not send another code, start recovery through the genuine app and warn contacts using another channel.",
            feedback: "Correct. Stop the disclosure and take control of recovery yourself.",
            consequence: "You reduce further exposure and help contacts recognise possible impersonation.",
            nextStageId: "wa-register-risk",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "wa-register-3d2",
            optionKey: "keep-cooperating",
            optionText: "Continue following the person's instructions because they already received the first code.",
            feedback: "The first disclosure is not a reason to disclose more. Stop immediately and secure the account.",
            consequence: "Further codes may make it easier for the other person to keep control.",
            nextStageId: "wa-register-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "wa-register-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You keep control of your WhatsApp number",
        prompt: "You kept the unexpected code private, ignored the pressure, checked the genuine app and enabled two-step verification with a recovery email you control. Keep your PIN private, review Linked Devices and warn contacts if you ever notice messages sent without your permission.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "wa-register-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You have started protecting or recovering the account",
        prompt: "You stopped sharing codes and returned to the genuine WhatsApp app. Complete the phone-number verification or recovery steps, enable two-step verification, check Linked Devices and warn contacts through another channel if your account may have been accessed.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "wa-register-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your WhatsApp account may be under someone else's control",
        prompt: "Do not send any more codes or PINs. Use the genuine WhatsApp app and its official phone-number re-verification or recovery process. Warn friends, family and customers through calls or another trusted channel not to send money or share codes in response to messages from your account. Preserve relevant messages and screenshots.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-account-locked-login-attempts-001",
    categoryId: "account-security-and-hijacking",
    slug: "account-locked-after-repeated-login-attempts",
    title: "Your Account Is Locked After Several Login Attempts",
    summary: "You try to sign in to an account, but it says access has been temporarily locked after too many attempts you did not make.",
    scenarioBrief: "You are trying to open the email account you use for family messages and your small business. The service says there have been too many failed sign-in attempts and temporarily blocks access. You only tried your password once. You begin to worry that someone else may have been guessing your password, or that the lock message could be fake.",
    learnerContext: "Everyday account safety • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise repeated failed sign-in attempts as a possible warning that someone is trying to access an account.",
      "Avoid fake unlock links and use the genuine provider's recovery or unlock process.",
      "Secure the account after access is restored and check whether other accounts may be affected."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-account-lock-001",
        promptTitle: "Inspect the fictional account-lock notice",
        instructions: "Review the simulated notice and the owner's notes. The example contains no real account details or working links.",
        simulatedEvidence: [
          {
            label: "Fictional sign-in lock notification",
            filename: "SIMULATED_account_lock_notice.txt",
            content: "[SIMULATED ACCOUNT NOTICE — FICTIONAL]\nSign-in temporarily blocked after several unsuccessful attempts.\nTime: 8:41 PM\nAccount owner: Reports making only one sign-in attempt.\nAction suggested: Wait briefly or use the provider's official account recovery process.\n\nTraining clue: repeated failed attempts may come from someone guessing a password, but confirm the notice through the genuine service.",
            simulated: true
          },
          {
            label: "Fictional message offering to unlock the account",
            filename: "SIMULATED_unlock_offer.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nUnknown contact: I can unlock your email immediately. Click my private unlock link and enter your password and the code sent to your phone.\n\nTraining clue: an unsolicited helper asking for a password or sign-in code may be trying to steal access.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "account-lock-q1",
            question: "Your account is locked after attempts you did not make. Which response is safest?",
            options: [
              { id: "a", text: "Use an unlock link sent by a stranger and provide your password" },
              { id: "b", text: "Open the provider's genuine app or website yourself and follow its official recovery instructions" },
              { id: "c", text: "Send your sign-in code to someone who promises to unlock it" }
            ],
            correctOptionId: "b",
            explanation: "Use the provider's genuine recovery route. Do not give passwords or one-time codes to an unknown person or enter them on a link they send."
          }
        ]
      }
    ],
    stages: [
      {
        id: "account-lock-1",
        stageKey: "unexpected-account-lock",
        type: "decision",
        title: "You are locked out unexpectedly",
        prompt: "The service says your account is temporarily locked after several failed attempts, but you only tried once. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "account-lock-1a",
            optionKey: "open-genuine-provider",
            optionText: "Open the provider's genuine app or type its known website address yourself and check the account status there.",
            feedback: "Correct. Confirm the lock through a trusted route before following any instructions in messages.",
            consequence: "You avoid relying on a possibly fake lock notification and begin with the real service.",
            nextStageId: "account-lock-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "account-lock-1b",
            optionKey: "use-unlock-link",
            optionText: "Tap the unlock link in the unexpected message and enter your password.",
            feedback: "A link in an unexpected message may lead to a fake sign-in page. Open the service independently instead.",
            consequence: "You may expose your password to someone pretending to help.",
            nextStageId: "account-lock-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "account-lock-2a",
        stageKey: "lock-confirmed",
        type: "decision",
        title: "The genuine service confirms the lock",
        prompt: "You check through the real service and confirm that access is temporarily blocked. What should you do next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "account-lock-2a1",
            optionKey: "follow-official-recovery",
            optionText: "Follow the provider's own unlock or account-recovery instructions, and complete any ownership checks only inside its genuine service.",
            feedback: "Good. The provider's official process is the safest way to restore access and confirm that you own the account.",
            consequence: "You begin recovery without handing account details to an outsider.",
            nextStageId: "account-lock-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "account-lock-2a2",
            optionKey: "pay-unofficial-unlocker",
            optionText: "Pay the person who says they can bypass the lock for you.",
            feedback: "An outsider cannot be trusted to bypass a provider's security checks. They may take your money or credentials.",
            consequence: "You risk losing money and exposing more account information.",
            nextStageId: "account-lock-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "account-lock-2b",
        stageKey: "unlock-link-opened",
        type: "decision",
        title: "The message asks for your password",
        prompt: "The page asks for your password and the code sent to your phone. You have not entered either one yet. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "account-lock-2b1",
            optionKey: "close-fake-page",
            optionText: "Close the page without entering anything. Open the genuine provider separately and use its official recovery process.",
            feedback: "Correct. Do not enter account details on a page reached through an unexpected unlock link.",
            consequence: "You avoid disclosing credentials and return to the trusted recovery route.",
            nextStageId: "account-lock-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "account-lock-2b2",
            optionKey: "enter-password-and-code",
            optionText: "Enter both details because the page says they are required to remove the lock.",
            feedback: "A fake page may collect both details and use them to take over the account. Do not proceed.",
            consequence: "Your password and sign-in code may be exposed.",
            nextStageId: "account-lock-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "account-lock-3a",
        stageKey: "access-restored",
        type: "decision",
        title: "You regain access",
        prompt: "The provider restores your access. What should you do before returning to normal use?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "account-lock-3a1",
            optionKey: "change-password-review-security",
            optionText: "Set a new unique password, review recent sign-ins and recovery details, sign out unfamiliar sessions and enable two-step verification.",
            feedback: "Correct. A lock may have prevented access, but you should still check whether anyone succeeded or changed account settings.",
            consequence: "You strengthen the account and remove access you do not recognise.",
            nextStageId: "account-lock-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "account-lock-3a2",
            optionKey: "return-with-old-password",
            optionText: "Continue using the old password without checking account activity.",
            feedback: "If someone has guessed or discovered the old password, continuing to use it may leave the account exposed.",
            consequence: "The same person may try again, and unfamiliar account changes may go unnoticed.",
            nextStageId: "account-lock-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "account-lock-3b",
        stageKey: "unofficial-unlocker-contacted",
        type: "decision",
        title: "The unofficial helper asks for a code",
        prompt: "The person says they need the code sent to your phone to complete the unlock. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "account-lock-3b1",
            optionKey: "refuse-code-use-provider",
            optionText: "Do not share the code. Stop the conversation and continue only through the provider's genuine recovery process.",
            feedback: "Correct. A sign-in or recovery code is for you to use in the genuine service, not to give to a stranger.",
            consequence: "You avoid giving the helper a way to enter or reset your account.",
            nextStageId: "account-lock-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "account-lock-3b2",
            optionKey: "send-code-to-helper",
            optionText: "Send the code because the helper says it is the final step.",
            feedback: "Never share a one-time code. A person who receives it may be able to access or reset your account.",
            consequence: "The helper may gain control of the account or its recovery process.",
            nextStageId: "account-lock-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "account-lock-3c",
        stageKey: "fake-page-avoided",
        type: "decision",
        title: "You avoided entering your details",
        prompt: "You have closed the suspicious page. What should you do with the message that contained the unlock link?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "account-lock-3c1",
            optionKey: "preserve-and-report",
            optionText: "Keep a screenshot or note of the suspicious message if needed, then report and block the sender. Continue recovery through the genuine provider.",
            feedback: "Correct. Preserve useful details safely and report the message without reopening its link.",
            consequence: "You retain information that may help a report and avoid further contact.",
            nextStageId: "account-lock-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "account-lock-3c2",
            optionKey: "forward-link-to-friends",
            optionText: "Forward the unlock link to friends and ask them to test whether it works.",
            feedback: "Do not spread a suspicious link. Friends could accidentally enter their own details on the fake page.",
            consequence: "More people may be exposed to the same credential-stealing attempt.",
            nextStageId: "account-lock-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "account-lock-3d",
        stageKey: "credentials-entered-on-fake-page",
        type: "decision",
        title: "You entered your details on the page",
        prompt: "You now suspect the unlock page was fake. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "account-lock-3d1",
            optionKey: "secure-from-genuine-service",
            optionText: "From a trusted device, open the genuine provider, change the exposed password, end unfamiliar sessions and use official recovery if you cannot sign in.",
            feedback: "Correct. Treat the password and code as exposed. Do not return to the suspicious page.",
            consequence: "You act quickly to limit the use of the disclosed details.",
            nextStageId: "account-lock-risk",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "account-lock-3d2",
            optionKey: "wait-for-unlocker",
            optionText: "Wait for the person who sent the link to confirm that your account is safe.",
            feedback: "Do not rely on the person who requested your credentials. Secure the account yourself through the real provider.",
            consequence: "The person may have more time to use the exposed details.",
            nextStageId: "account-lock-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "account-lock-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You restore and strengthen the account",
        prompt: "You used the provider's genuine recovery process, changed to a unique password, reviewed sign-ins and recovery details, removed unfamiliar sessions and enabled two-step verification. Keep an eye on future security alerts and never share one-time codes with anyone.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "account-lock-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You have taken useful protective steps",
        prompt: "You avoided or stopped the unofficial unlock attempt and began using the provider's genuine recovery route. Finish by changing any exposed password, checking recent sign-ins and recovery details, removing unfamiliar sessions and enabling stronger sign-in protection.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "account-lock-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your account may still be exposed",
        prompt: "Do not share more codes or passwords and do not revisit the suspicious link. From a trusted device, use the provider's genuine recovery process, change exposed passwords, end unfamiliar sessions and check recovery details. If you cannot regain access, follow the provider's official account recovery steps.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-google-unknown-device-001",
    categoryId: "account-security-and-hijacking",
    slug: "unknown-device-in-google-account",
    title: "You Discover an Unknown Device in Your Google Account",
    summary: "Your Google Account shows a phone, tablet or computer you do not recognise as having signed in.",
    scenarioBrief: "You use your Google Account for Gmail, photos, contacts and to recover other accounts. While checking your account settings on your Android phone, you open the security section and see a device you do not recognise. It appears to have accessed your account recently. You are not sure whether it is an old device name, a device you once borrowed, or someone else using your account.",
    learnerContext: "Google Account safety • Everyday life in Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise why an unfamiliar device in account security activity needs checking.",
      "Review device details and sign out access you cannot identify using Google's genuine account settings.",
      "Secure the account and check recovery methods and other services that depend on it."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-google-device-001",
        promptTitle: "Review the fictional device activity",
        instructions: "This is simulated training evidence, not a real Google Account record. Compare the device details with the devices you actually use or previously owned.",
        simulatedEvidence: [
          {
            label: "Fictional Google Account device list",
            filename: "SIMULATED_google_device_list.txt",
            content: "[SIMULATED ACCOUNT VIEW — FICTIONAL]\nDevice: Android phone — model not recognised\nLast activity: Today, 9:27 AM\nLocation shown: A place the account owner does not recognise\nOwner's known devices: Personal Android phone and home laptop\n\nTraining clue: device names and locations can sometimes be imprecise. Check the activity details and whether you recognise the device before deciding what to do.",
            simulated: true
          },
          {
            label: "Fictional account-owner activity notes",
            filename: "SIMULATED_google_owner_notes.txt",
            content: "[SIMULATED NOTES — NO REAL ACCOUNT]\nOwner was using their own phone at the reported time.\nThe unfamiliar device is not an old phone or a shared family computer.\nNo one else has permission to use this account.\n\nTraining clue: the owner has checked the context and still cannot identify this device.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "google-device-q1",
            question: "You check the details and still cannot identify a device in your Google Account. What is the safest response?",
            options: [
              { id: "a", text: "Ignore it because device names and locations are always wrong" },
              { id: "b", text: "Use Google's genuine account security settings to sign out the unfamiliar device, then secure the account" },
              { id: "c", text: "Give your password to someone online so they can inspect the device" }
            ],
            correctOptionId: "b",
            explanation: "Device and location details can be approximate, so check the context first. If you still do not recognise the device, sign it out through the genuine account settings and strengthen your account security."
          }
        ]
      }
    ],
    stages: [
      {
        id: "google-device-1",
        stageKey: "unfamiliar-device-found",
        type: "decision",
        title: "A device you do not recognise appears",
        prompt: "Your Google Account lists a device you do not recognise. What should you do before deciding it is an intruder?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "google-device-1a",
            optionKey: "inspect-device-details",
            optionText: "Open the genuine Google Account security settings and check the device type, recent activity and details to see whether it could be an old or shared device you used.",
            feedback: "Correct. Device names and location estimates are not always exact. Check the details and your own recent device use first.",
            consequence: "You make a more informed decision instead of assuming every unfamiliar label is an attack.",
            nextStageId: "google-device-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "google-device-1b",
            optionKey: "ignore-device-name",
            optionText: "Ignore it immediately because Google sometimes gives devices strange names.",
            feedback: "Device labels can be confusing, but an unfamiliar device should still be checked. Ignoring it without reviewing activity may leave unwanted access in place.",
            consequence: "A person using your account may continue accessing your information.",
            nextStageId: "google-device-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "google-device-2a",
        stageKey: "device-not-recognised",
        type: "decision",
        title: "You still cannot identify the device",
        prompt: "You have checked your old devices and recent activity. This device does not belong to you and nobody has permission to use your account. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "google-device-2a1",
            optionKey: "sign-out-unknown-device",
            optionText: "Select the unfamiliar device in Google's genuine account settings and sign it out. Then change your password to a new, unique one.",
            feedback: "Correct. Remove access you do not recognise and change the password in case someone else knows it.",
            consequence: "The unfamiliar device is signed out and the account password is replaced.",
            nextStageId: "google-device-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "google-device-2a2",
            optionKey: "message-device-owner",
            optionText: "Try to contact the person using the device and ask them to sign out voluntarily.",
            feedback: "You do not need to contact an unknown user. Use the account's own security controls to remove access.",
            consequence: "The device may remain connected while you try to identify its user.",
            nextStageId: "google-device-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "google-device-2b",
        stageKey: "device-not-investigated",
        type: "decision",
        title: "You have not checked the device",
        prompt: "Later, you see an alert that your account was used to open a service you do not remember using. What should you do now?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "google-device-2b1",
            optionKey: "review-and-remove",
            optionText: "Review the device and recent security activity through your Google Account. If you still do not recognise it, sign it out and change your password.",
            feedback: "Correct. Check the details and remove access you cannot identify.",
            consequence: "You take action against possible unauthorised access instead of dismissing the warning.",
            nextStageId: "google-device-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "google-device-2b2",
            optionKey: "share-login-for-check",
            optionText: "Give a friend your Google password so they can check the device list for you.",
            feedback: "Do not share your password. You can inspect devices yourself in the genuine account settings, or ask a trusted person to guide you without seeing your credentials.",
            consequence: "Your account details are exposed to another person.",
            nextStageId: "google-device-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "google-device-3a",
        stageKey: "unknown-device-removed",
        type: "decision",
        title: "The unfamiliar device is signed out",
        prompt: "You have removed the device and changed your password. What else should you review?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "google-device-3a1",
            optionKey: "review-recovery-and-two-step",
            optionText: "Check recovery phone numbers and email addresses, review other security activity and turn on two-step verification.",
            feedback: "Correct. Make sure recovery details belong to you and add another layer of protection to sign-in.",
            consequence: "You reduce the chance that someone can regain access through changed recovery details.",
            nextStageId: "google-device-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "google-device-3a2",
            optionKey: "skip-recovery-review",
            optionText: "Skip the recovery check because the unknown device has already been signed out.",
            feedback: "An intruder may have changed recovery details before being signed out. Check that only your own recovery methods are listed.",
            consequence: "An unfamiliar recovery method may remain and could be used to regain access.",
            nextStageId: "google-device-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "google-device-3b",
        stageKey: "device-left-connected",
        type: "decision",
        title: "The device is still connected",
        prompt: "You cannot identify the person using the device, and you receive another security alert. What is the safest action?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "google-device-3b1",
            optionKey: "remove-and-secure",
            optionText: "Stop trying to contact the user. Sign out the unfamiliar device through Google Account settings, change your password and review recovery details.",
            feedback: "Correct. Use the provider's security controls rather than negotiating with an unknown user.",
            consequence: "You remove unwanted access and begin securing the account.",
            nextStageId: "google-device-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "google-device-3b2",
            optionKey: "leave-device-for-observation",
            optionText: "Leave the device connected so you can watch whether it accesses more information.",
            feedback: "Leaving an unknown device connected can expose more of your personal information. You can record the details you saw and sign it out.",
            consequence: "The device may continue accessing Gmail, photos or other account information.",
            nextStageId: "google-device-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "google-device-3c",
        stageKey: "security-activity-reviewed",
        type: "decision",
        title: "You find activity you did not make",
        prompt: "The security activity includes an action you did not perform. What should you do about other accounts connected to this Google Account?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "google-device-3c1",
            optionKey: "check-linked-services",
            optionText: "Check important services that use this Google Account or its email address for sign-in or password recovery, and review their activity too.",
            feedback: "Correct. Access to one account can put other accounts at risk, especially when it is used for recovery.",
            consequence: "You can identify and secure other accounts that may have been affected.",
            nextStageId: "google-device-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "google-device-3c2",
            optionKey: "assume-only-google-affected",
            optionText: "Assume only Google services could be affected and do not check anything else.",
            feedback: "Other services may use this email address for sign-in or password resets. Check important linked accounts rather than assuming they are safe.",
            consequence: "An account outside Google may remain exposed.",
            nextStageId: "google-device-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "google-device-3d",
        stageKey: "password-disclosed",
        type: "decision",
        title: "You have shared your password",
        prompt: "You gave your password to your friend, but now realise this was unsafe. What should you do?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "google-device-3d1",
            optionKey: "change-shared-password",
            optionText: "Change the password through the genuine Google Account settings, sign out unfamiliar devices and check recovery details.",
            feedback: "Correct. Treat a password shared with another person as exposed and replace it promptly.",
            consequence: "You limit further use of the disclosed password and remove sessions you do not recognise.",
            nextStageId: "google-device-risk",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "google-device-3d2",
            optionKey: "leave-password-unchanged",
            optionText: "Leave the password unchanged because your friend promised not to share it.",
            feedback: "A promise does not remove the risk of a disclosed password. Change it and review account activity.",
            consequence: "Anyone who knows the password may be able to access the account.",
            nextStageId: "google-device-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "google-device-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You remove access and secure your Google Account",
        prompt: "You checked the device details, signed out the one you could not identify, changed to a unique password, reviewed recovery details and enabled two-step verification. You also checked important accounts that rely on this email. Continue reviewing security activity and keep your recovery information current.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "google-device-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You have started securing your account",
        prompt: "You have begun reviewing and removing unfamiliar access. Finish by changing any exposed password, checking recovery phone numbers and email addresses, enabling two-step verification and reviewing important services that use this Google Account for sign-in or recovery.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "google-device-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your Google Account may still be exposed",
        prompt: "Do not share your password with anyone. From a trusted device, open Google Account settings yourself, change any exposed password, sign out devices you do not recognise, review recovery details and turn on two-step verification. Check other important accounts that use this email address for recovery.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }

,
  {
    id: "ct-account-used-to-impersonate-owner-001",
    categoryId: "account-security-and-hijacking",
    slug: "someone-using-your-account-to-impersonate-you",
    title: "Someone Is Pretending to Be You Using Your Account",
    summary: "Friends and customers receive strange requests from your real social account, even though you did not send them.",
    scenarioBrief: "You run a small home-based business and use your social media account to speak with customers. One afternoon, a friend calls to ask why you are requesting urgent money. A customer also says your account sent a message asking them to pay into a different bank account. You did not send either message. You can still open your account, but you suspect someone else may also have access to it.",
    learnerContext: "Account safety • Everyday social media and small-business life",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise signs that someone may be using your real account to impersonate you.",
      "Warn contacts through a trusted channel and stop people acting on suspicious messages.",
      "Secure account access, review connected sessions and report the misuse."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-impersonation-001",
        promptTitle: "Messages sent in your name",
        instructions: "Review these fictional training messages. They are not real messages or evidence from an actual account.",
        simulatedEvidence: [
          {
            label: "Fictional message reported by a customer",
            filename: "SIMULATED_customer_message.txt",
            content: "[SIMULATED MESSAGE — FICTIONAL]\nCustomer: Please confirm. Your account just sent me a message saying I should pay today's order into a new bank account.\nCustomer: It also says I must not call you because you are busy.\n\nTraining clue: you did not send this message, and the request changes the normal payment process.",
            simulated: true
          },
          {
            label: "Fictional message reported by a friend",
            filename: "SIMULATED_friend_message.txt",
            content: "[SIMULATED MESSAGE — FICTIONAL]\nFriend: Your account asked me to send money urgently and said you would explain later.\nFriend: I have not sent anything. I called you to check.\n\nTraining clue: more than one contact reports unusual messages from your real account.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "impersonation-q1",
            question: "People report suspicious requests sent from your real account. What should you do first?",
            options: [
              { id: "a", text: "Warn contacts through another trusted channel not to act on the messages, then secure your account" },
              { id: "b", text: "Delete the messages and say nothing so customers do not worry" },
              { id: "c", text: "Ask everyone to send money to prove whether the requests are genuine" }
            ],
            correctOptionId: "a",
            explanation: "A warning can prevent people losing money while you investigate. Use a phone call or another trusted channel, not the possibly affected account."
          }
        ]
      }
    ],
    stages: [
      {
        id: "owner-impersonation-1",
        stageKey: "reports-arrive",
        type: "decision",
        title: "People say your account is asking them for money",
        prompt: "You did not send the messages. What should you do first to protect your friends and customers?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "owner-impersonation-1a",
            optionKey: "warn-contacts-elsewhere",
            optionText: "Call or text affected people using a trusted number or another account. Tell them not to send money, share codes or follow payment instructions from the suspicious messages.",
            feedback: "Correct. Warn people through a channel you trust, because the account in question may not be safe to use.",
            consequence: "Contacts are alerted before they act on fraudulent requests.",
            nextStageId: "owner-impersonation-2a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "owner-impersonation-1b",
            optionKey: "reply-from-affected-account",
            optionText: "Reply to everyone from the same account and tell them to ignore the messages.",
            feedback: "That account may be under someone else's control. A person with access could see or interfere with your replies.",
            consequence: "Some contacts may not know which messages really came from you.",
            nextStageId: "owner-impersonation-2b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "owner-impersonation-2a",
        stageKey: "contacts-warned",
        type: "decision",
        title: "You have warned people",
        prompt: "A customer says they have not paid yet but wants to know which account to use. What should you tell them?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "owner-impersonation-2a1",
            optionKey: "pause-payment-and-confirm",
            optionText: "Ask them to pause payment. Confirm any payment details through your established, trusted process, such as a direct call to a known number.",
            feedback: "Correct. Never rely on changed payment details sent in a suspicious message. Confirm independently using a contact method you already trust.",
            consequence: "The customer avoids sending money to an account chosen by an impersonator.",
            nextStageId: "owner-impersonation-3a",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "owner-impersonation-2a2",
            optionKey: "send-new-account-details-in-chat",
            optionText: "Quickly send a different bank account number in the same social media chat.",
            feedback: "A chat on a possibly compromised account is not a safe way to confirm payment details. Use an independent trusted channel.",
            consequence: "The customer may still receive misleading instructions from the person accessing your account.",
            nextStageId: "owner-impersonation-3b",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "owner-impersonation-2b",
        stageKey: "warning-not-confirmed",
        type: "decision",
        title: "Your warning may not reach everyone",
        prompt: "You realise someone else may be reading or sending messages from your account. How can you warn people more safely?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "owner-impersonation-2b1",
            optionKey: "use-known-contact-channel",
            optionText: "Use known phone numbers, a trusted family member or business contact, or another account you control to warn people.",
            feedback: "Correct. Choose a communication route that does not depend on the account you suspect is compromised.",
            consequence: "Your warning can reach people without relying on the affected account.",
            nextStageId: "owner-impersonation-3c",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "owner-impersonation-2b2",
            optionKey: "post-private-details-publicly",
            optionText: "Post your private phone number, identity documents and account details publicly to prove it is you.",
            feedback: "Do not publish private information. You can warn people without exposing identity documents or sensitive account details.",
            consequence: "You create additional opportunities for identity theft and harassment.",
            nextStageId: "owner-impersonation-3d",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "owner-impersonation-3a",
        stageKey: "payment-paused",
        type: "decision",
        title: "The customer has paused payment",
        prompt: "Now that people are warned, what should you do to stop the person using your account?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "owner-impersonation-3a1",
            optionKey: "secure-account-sessions",
            optionText: "Open the platform's genuine security settings, review logged-in devices or sessions, sign out anything you do not recognise, change your password and enable two-step verification.",
            feedback: "Correct. Remove unfamiliar access and strengthen sign-in security using the platform's official settings.",
            consequence: "You reduce the chance that the unauthorised user can continue sending messages.",
            nextStageId: "owner-impersonation-safe",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "owner-impersonation-3a2",
            optionKey: "argue-with-intruder",
            optionText: "Send a message to the person you think is responsible and threaten them until they stop.",
            feedback: "Do not confront an unknown person. Secure the account and report the misuse through the platform.",
            consequence: "The person may continue using the account while you argue, or escalate the situation.",
            nextStageId: "owner-impersonation-caution",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "owner-impersonation-3b",
        stageKey: "payment-details-not-verified",
        type: "decision",
        title: "The payment details are still uncertain",
        prompt: "The customer asks again whether the new account details are correct. What is the safest next step?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "owner-impersonation-3b1",
            optionKey: "verify-by-known-number",
            optionText: "Call the customer or have them call a number they already know for your business. Confirm the usual payment process and ask them to wait until the account is secure.",
            feedback: "Correct. Confirm payment instructions independently and keep the customer from rushing.",
            consequence: "The customer has a reliable way to check the payment request.",
            nextStageId: "owner-impersonation-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "owner-impersonation-3b2",
            optionKey: "accept-payment-proof",
            optionText: "Accept a screenshot of a transfer receipt as proof that the new account is yours.",
            feedback: "A screenshot does not prove that payment details are genuine or that money has reached your account. Verify through your own bank and trusted business process.",
            consequence: "You may be drawn into a fake payment or account-change scam.",
            nextStageId: "owner-impersonation-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "owner-impersonation-3c",
        stageKey: "trusted-warning-sent",
        type: "decision",
        title: "You have reached people through a trusted channel",
        prompt: "You have warned contacts. What else should you do after securing access to the account?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "owner-impersonation-3c1",
            optionKey: "report-and-preserve",
            optionText: "Keep screenshots and times of the suspicious requests, report the account misuse through the platform's official reporting process and tell affected contacts when it is safe to communicate with you again.",
            feedback: "Correct. Preserve useful evidence, report the abuse and give contacts a clear way to recognise genuine updates.",
            consequence: "You have a record for follow-up and a safer way to restore trust with contacts.",
            nextStageId: "owner-impersonation-caution",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "owner-impersonation-3c2",
            optionKey: "delete-all-evidence",
            optionText: "Delete all suspicious messages and screenshots immediately so nobody can see them.",
            feedback: "Do not rush to erase useful records. Preserve relevant messages and details safely before reporting them.",
            consequence: "You may lose information that could help the platform or affected people understand what happened.",
            nextStageId: "owner-impersonation-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "owner-impersonation-3d",
        stageKey: "private-information-exposed",
        type: "decision",
        title: "You nearly exposed private information",
        prompt: "You decide not to publish your documents. What should you do instead?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "owner-impersonation-3d1",
            optionKey: "secure-and-report",
            optionText: "Warn contacts privately through known channels, secure your account by removing unfamiliar sessions and changing the password, then report the misuse.",
            feedback: "Correct. You can protect contacts and secure your account without exposing personal documents.",
            consequence: "You reduce account risk while keeping private information private.",
            nextStageId: "owner-impersonation-risk",
            sortOrder: 1,
            isCorrect: true
          },
          {
            id: "owner-impersonation-3d2",
            optionKey: "send-documents-to-strangers",
            optionText: "Send your identity documents to people who message you claiming they can verify your account.",
            feedback: "Do not send identity documents to strangers or unofficial helpers. Use the platform's genuine recovery and reporting process.",
            consequence: "Your identity information could be misused in another scam.",
            nextStageId: "owner-impersonation-risk",
            sortOrder: 2,
            isCorrect: false
          }
        ]
      },
      {
        id: "owner-impersonation-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You protect your contacts and regain control",
        prompt: "You warned people outside the affected account, paused unverified payments, removed unfamiliar sessions, changed your password and enabled two-step verification. You preserved relevant evidence and reported the misuse. Continue monitoring the account and use a known contact channel for important payment changes.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "owner-impersonation-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have reduced the immediate risk",
        prompt: "You have warned contacts or begun securing the account. Complete the remaining steps: remove unfamiliar sessions, change any exposed password, enable two-step verification, preserve useful evidence and report the misuse through the platform's official process. Confirm payment changes only through a trusted, independent channel.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "owner-impersonation-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your account and contacts may still be at risk",
        prompt: "Stop sharing private details and do not rely on the affected account for warnings. Use a trusted phone number or another account to alert contacts, pause uncertain payments, then secure the account through the platform's genuine settings. Preserve evidence and report the misuse. If money has been sent, contact the bank or payment provider promptly through an official channel.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  }
,
  {
    id: "ct-fake-loan-activation-fee-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-loan-app-upfront-activation-fee",
    title: "The Loan App That Demands an Upfront Activation Fee",
    summary: "An instant-loan application promises quick disbursement but demands an upfront fee and excessive access to personal information.",
    scenarioBrief: "You are a young Nigerian entrepreneur who needs ₦80,000 to restock a small provisions business. You see a social media advert for an instant loan with approval in ten minutes and no collateral. After entering basic details, the application displays an approval notice but demands a ₦4,500 activation fee paid to a personal bank account. An agent contacts you on WhatsApp, pressures you to pay immediately and asks for access to your contacts. You are unsure whether the offer is genuine.",
    learnerContext: "Digital lending and advance-fee fraud • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 8,
    learningObjectives: [
      "Recognise warning signs of advance-fee loan fraud and verify a lender independently.",
      "Assess app permissions and avoid exposing contacts, messages or financial information unnecessarily.",
      "Respond safely to upfront payment demands, repeated fees and intimidation.",
      "Take practical steps if money or personal information has already been disclosed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-fake-loan-001",
        promptTitle: "Inspect the fictional loan offer",
        instructions: "Review the simulated loan notice, payment instruction and agent conversation. These are fictional training materials, not a real lender or payment request.",
        simulatedEvidence: [
          {
            label: "Fictional loan approval notice",
            filename: "SIMULATED_loan_approval_notice.txt",
            content: "[SIMULATED LOAN NOTICE — FICTIONAL]\nLOAN APPROVAL: ₦80,000\nDisbursement: Within 10 minutes\nRequired action: Pay ₦4,500 activation fee before funds can be released.\nDeadline: 10 minutes.\n\nTraining clues: the notice claims guaranteed approval, creates urgency and demands an upfront payment.",
            simulated: true
          },
          {
            label: "Fictional payment instruction",
            filename: "SIMULATED_loan_payment_instruction.txt",
            content: "[SIMULATED PAYMENT DETAILS — FICTIONAL]\nPayment description: Loan activation fee\nAmount: ₦4,500\nBeneficiary: Individual personal bank account supplied by an agent\nNo clearly identified lending company or independently verifiable fee schedule is shown.\n\nTraining clue: independently establish who operates the service and whether the fee and payment route are legitimate before paying.",
            simulated: true
          },
          {
            label: "Fictional agent conversation",
            filename: "SIMULATED_loan_agent_chat.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nAgent: Your ₦80,000 loan is approved. Pay ₦4,500 now so we can release it.\nAgent: Give the app access to your contacts so we can complete verification.\nAgent: If you delay, your application will be cancelled.\n\nTraining clue: urgency, an unexplained upfront fee, a personal-account payment request and excessive data access require independent scrutiny.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "fake-loan-q1",
            question: "Which combination is the strongest warning sign in this offer?",
            options: [
              { id: "a", text: "The borrower needs money for a small business" },
              { id: "b", text: "An unexplained upfront fee to a personal account, urgent pressure and a request for excessive app permissions" },
              { id: "c", text: "The application displays a loan amount" }
            ],
            correctOptionId: "b",
            explanation: "No single detail proves fraud in every case, but the combination of an unclear lender identity, an urgent upfront payment to an individual and excessive data access is a serious warning. Verify the lender, terms and payment process independently before proceeding."
          }
        ]
      }
    ],
    stages: [
      {
        id: "loan-1",
        stageKey: "instant-loan-advert",
        type: "decision",
        title: "An instant loan advert catches your attention",
        prompt: "The advert promises ₦80,000 within ten minutes. What should you do before applying?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "loan-1a",
            optionKey: "verify-lender-first",
            optionText: "Independently identify the company operating the service and verify its regulatory status, contact details and loan terms before submitting information.",
            feedback: "Correct. Verify who is offering the loan through independently located reliable sources. An advert, logo or app-store listing alone is not proof that a lender or offer is legitimate.",
            consequence: "You avoid committing personal information before establishing who is behind the offer.",
            nextStageId: "loan-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "loan-1b",
            optionKey: "download-without-checking",
            optionText: "Download the application immediately because the advert promises fast approval and no collateral.",
            feedback: "A quick-approval advert does not establish that the lender is genuine or that its terms are safe.",
            consequence: "You may expose personal information to an unverified service.",
            nextStageId: "loan-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "loan-2a",
        stageKey: "lender-identity-unclear",
        type: "decision",
        title: "You cannot verify who operates the service",
        prompt: "The advert does not clearly identify the lending company, and the agent says registration details are unnecessary. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "loan-2a1",
            optionKey: "stop-unverified-application",
            optionText: "Stop the application until you can independently verify the lender, its terms and its authorised payment process.",
            feedback: "Correct. Do not proceed when you cannot establish who is offering the loan. A genuine lender should be identifiable and its terms should be clear.",
            consequence: "You avoid sending money or sensitive information to an unverified provider.",
            nextStageId: "loan-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "loan-2a2",
            optionKey: "trust-agent-assurance",
            optionText: "Trust the agent's assurance and continue because the loan amount would help your business.",
            feedback: "An agent's assurance does not verify the company or protect your information.",
            consequence: "You continue dealing with a service whose identity and terms remain unclear.",
            nextStageId: "loan-3a",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "loan-2b",
        stageKey: "app-requests-permissions",
        type: "decision",
        title: "The application requests access to your phone",
        prompt: "The app requests access to your contacts, SMS and call logs. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "loan-2b1",
            optionKey: "review-and-refuse-excessive-access",
            optionText: "Review the permissions, refuse access that is not necessary and do not continue if the app makes excessive access a condition of applying.",
            feedback: "Correct. Consider whether each permission is necessary for the service. Do not grant broad access simply because an app demands it.",
            consequence: "You limit the personal and third-party information the application can collect.",
            nextStageId: "loan-3b",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "loan-2b2",
            optionKey: "grant-all-permissions",
            optionText: "Grant every permission because the application says it is compulsory for loan approval.",
            feedback: "An app's demand does not make broad access appropriate. Contacts and message data can expose other people as well as you.",
            consequence: "The app may collect sensitive information unrelated to a legitimate lending need.",
            nextStageId: "loan-3c",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 35
          }
        ]
      },
      {
        id: "loan-3a",
        stageKey: "activation-fee-demanded",
        type: "decision",
        title: "The agent demands an activation fee",
        prompt: "The agent says your ₦80,000 loan is approved but requires ₦4,500 sent to a personal bank account before disbursement. What should you do?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "loan-3a1",
            optionKey: "refuse-unverified-fee",
            optionText: "Do not pay. Independently verify the lender, the written fee schedule and the authorised payment channel before taking any further step.",
            feedback: "Correct. An upfront fee paid to an individual under time pressure is a serious warning. Verify the complete arrangement independently.",
            consequence: "You avoid sending money while the lender and payment demand remain unverified.",
            nextStageId: "loan-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "loan-3a2",
            optionKey: "pay-personal-account",
            optionText: "Transfer ₦4,500 to the personal bank account because the agent says the loan is already approved.",
            feedback: "A displayed approval notice does not guarantee disbursement. The agent may keep inventing fees after receiving your money.",
            consequence: "You risk losing the activation fee and being targeted for further payments.",
            nextStageId: "loan-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 35
          }
        ]
      },
      {
        id: "loan-3b",
        stageKey: "permissions-reviewed",
        type: "decision",
        title: "You have refused unnecessary permissions",
        prompt: "The app will not continue unless it can access your contacts and messages. What is the safest next step?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "loan-3b1",
            optionKey: "leave-excessive-permission-app",
            optionText: "Stop using the app, uninstall it if you cannot verify the provider and review any permissions or information already granted.",
            feedback: "Correct. You do not have to accept intrusive permissions to pursue an unverified loan. Check your device settings for any access already allowed.",
            consequence: "You limit further collection and can review whether the app retained access to your information.",
            nextStageId: "loan-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -25
          },
          {
            id: "loan-3b2",
            optionKey: "accept-permissions-to-proceed",
            optionText: "Allow the permissions just this once so the loan can be processed.",
            feedback: "Granting access may expose your contacts and messages, and you still have not established that the lender is trustworthy.",
            consequence: "More personal and third-party information may be collected.",
            nextStageId: "loan-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "loan-3c",
        stageKey: "permissions-granted",
        type: "decision",
        title: "You have already granted access",
        prompt: "You realise the application may be suspicious and has accessed your contacts. What should you do now?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "loan-3c1",
            optionKey: "revoke-access-and-uninstall",
            optionText: "Revoke unnecessary permissions in your phone settings, stop using the app, uninstall it if untrusted and review device and account security.",
            feedback: "Correct. Remove permissions and the app's access where possible. If you entered passwords or financial details, secure the affected accounts through their genuine services.",
            consequence: "You limit further access, although information already collected may not be recoverable.",
            nextStageId: "loan-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -25
          },
          {
            id: "loan-3c2",
            optionKey: "leave-app-installed",
            optionText: "Leave the application installed and keep its permissions because you have not received the loan yet.",
            feedback: "The app may continue accessing information even when no loan is disbursed. Review and remove unnecessary access.",
            consequence: "Your contacts and other personal information may remain exposed.",
            nextStageId: "loan-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "loan-3d",
        stageKey: "repeated-fee-and-intimidation",
        type: "decision",
        title: "The agent demands another payment",
        prompt: "After receiving ₦4,500, the agent demands another ₦7,000 for insurance and threatens to contact your relatives if you refuse. What should you do?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "loan-3d1",
            optionKey: "stop-payments-preserve-and-report",
            optionText: "Stop all further payments, preserve the messages and transaction receipt, contact your bank through an official channel and report the threats.",
            feedback: "Correct. Do not pay to stop intimidation. Act promptly, preserve evidence and ask your bank what steps may be available for the transfer.",
            consequence: "You limit additional financial loss and preserve evidence, although the first payment may not be recoverable.",
            nextStageId: "loan-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -25
          },
          {
            id: "loan-3d2",
            optionKey: "pay-another-fee",
            optionText: "Borrow money and pay the additional ₦7,000 to avoid embarrassment and secure the promised loan.",
            feedback: "Further payment may lead to another demand. Threats and urgency are not reasons to send more money.",
            consequence: "You risk a larger financial loss and continued harassment.",
            nextStageId: "loan-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 40
          }
        ]
      },
      {
        id: "loan-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You avoid the suspicious loan offer",
        prompt: "You stopped before paying or exposing unnecessary information. You checked the lender independently, refused unexplained fees and protected your personal details. Remember that not every digital loan is fraudulent: verify the provider, written terms and authorised payment process before proceeding with any loan.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "loan-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have limited further information exposure",
        prompt: "You stopped using the unverified app and reviewed its permissions. Revoke any unnecessary access, uninstall it if appropriate, monitor your accounts and watch for suspicious messages or contact from the agent. If you submitted passwords or financial details, secure the affected accounts through their genuine providers. Information already collected may still be exposed.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "loan-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your money or personal information may be exposed",
        prompt: "Stop further payments and do not share more information. Preserve the application name, agent profile, messages, payment details and receipts. If money was sent, contact your bank or payment provider promptly through an official channel and report the suspected fraud. Revoke unnecessary app permissions, uninstall the app if untrusted, secure any exposed accounts and seek help through appropriate official reporting channels. Recovery of money already sent is not guaranteed.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-accessibility-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-phone-that-starts-acting-on-its-own",
    title: "Your Phone Starts Acting on Its Own",
    summary: "After installing a supposed battery optimiser, your phone displays unexpected overlays and requests Accessibility access.",
    scenarioBrief: "You install a battery optimiser from a link shared in a phone-users group. It asks you to enable Accessibility access so it can improve performance. Soon, your phone begins opening screens unexpectedly, and a banking app briefly displays an unfamiliar overlay. You have not confirmed whether the optimiser is responsible, but you suspect the device may be compromised.",
    learnerContext: "Android threat response • Advanced device security",
    difficulty: "advanced",
    estimatedMinutes: 8,
    learningObjectives: [
      "Recognise how abusive Accessibility access and overlays can expose sensitive activity.",
      "Contain a potentially compromised Android device without entering more secrets on it.",
      "Secure financial and primary accounts from a separate trusted device and preserve useful evidence."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-accessibility-001",
        promptTitle: "Review the simulated device warning",
        instructions: "The following fictional diagnostic notes are training material, not a real device report. Identify why the permissions and behaviour are concerning.",
        simulatedEvidence: [
          {
            label: "Fictional Android security notes",
            filename: "SIMULATED_device_observations.txt",
            content: "[SIMULATED DEVICE OBSERVATIONS]\nRecently installed: QuickCharge Optimiser (installed from an external link)\n\nRequested access: Accessibility service; notification access; display over other apps\n\nObserved behaviour: unexpected screen navigation; unfamiliar overlay displayed over a banking app; repeated prompts to keep the optimiser running\n\nTraining note: these observations do not prove malware, but they warrant treating the device as potentially compromised until checked.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "accessibility-q1",
            question: "Which combination most strongly justifies treating the phone as potentially compromised?",
            options: [
              { id: "a", text: "The phone battery drains faster after normal use" },
              { id: "b", text: "An externally installed app has powerful Accessibility and overlay access, alongside unexpected screen behaviour" },
              { id: "c", text: "The app has a colourful icon and a short name" }
            ],
            correctOptionId: "b",
            explanation: "Accessibility and overlay permissions can provide powerful control or visibility over device interactions. Combined with unexpected behaviour and an untrusted installation source, they warrant immediate caution and investigation."
          }
        ]
      }
    ],
    stages: [
      {
        id: "acc-1",
        stageKey: "suspected-device-compromise",
        type: "decision",
        title: "An unfamiliar overlay appears",
        prompt: "Your banking app displays an unfamiliar screen after the optimiser was installed. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "acc-1a",
            optionKey: "stop-sensitive-use",
            optionText: "Stop using the phone for banking or sensitive logins. Do not enter passwords, PINs or OTPs while you assess the device.",
            feedback: "Correct. Avoid entering secrets on a device that may be under another app's control.",
            consequence: "You stop exposing additional credentials and transaction information.",
            nextStageId: "acc-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "acc-1b",
            optionKey: "test-banking-login",
            optionText: "Open the banking app again and perform a small transfer to test whether it is still safe.",
            feedback: "Do not test a suspected compromise with a real account or transaction. The overlay may be designed to capture sensitive input.",
            consequence: "You risk exposing credentials or authorising an unwanted transaction.",
            nextStageId: "acc-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "acc-2a",
        stageKey: "containment-choice",
        type: "decision",
        title: "Limit further device activity",
        prompt: "You have stopped using sensitive apps. The phone continues opening screens unexpectedly. What is the safest containment step?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "acc-2a1",
            optionKey: "disconnect-and-seek-help",
            optionText: "Disconnect the phone from Wi-Fi and mobile data if compromise is suspected, keep it powered off if safe to do so, and arrange trusted technical inspection.",
            feedback: "Good. Isolating a suspected device can reduce further communication while you arrange a controlled response. Do not experiment with suspicious prompts.",
            consequence: "You reduce the opportunity for the suspicious app to communicate while the device is assessed.",
            nextStageId: "acc-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "acc-2a2",
            optionKey: "follow-app-cleanup-prompt",
            optionText: "Tap the optimiser's own security-cleanup prompt and follow its instructions to restore the phone.",
            feedback: "Do not trust the same unverified app to diagnose or repair the problem it may have caused.",
            consequence: "You may grant more access or follow attacker-controlled instructions.",
            nextStageId: "acc-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "acc-2b",
        stageKey: "financial-exposure",
        type: "decision",
        title: "You nearly used the banking app",
        prompt: "You have not completed a transfer, but you may have exposed a password or banking details. What should you do next?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "acc-2b1",
            optionKey: "secure-from-clean-device",
            optionText: "Use a separate trusted device to contact your bank through its official channel, explain the suspected compromise and follow its advice on securing access.",
            feedback: "Correct. A separate trusted device is safer for account recovery and contacting the bank.",
            consequence: "You address possible financial exposure without relying on the suspect phone.",
            nextStageId: "acc-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "acc-2b2",
            optionKey: "change-password-on-suspect-phone",
            optionText: "Change your banking password on the same phone because changing it quickly is the most important step.",
            feedback: "If the device is compromised, new credentials entered on it may also be exposed. Use a separate trusted device.",
            consequence: "Your replacement password may be captured as well.",
            nextStageId: "acc-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 22
          }
        ]
      },
      {
        id: "acc-3a",
        stageKey: "trusted-device-recovery",
        type: "decision",
        title: "Secure accounts away from the suspect phone",
        prompt: "You have access to a separate trusted device. Which response best protects your accounts while the phone is investigated?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "acc-3a1",
            optionKey: "review-sessions-and-alert-bank",
            optionText: "Contact your bank through its official channel, secure your primary email and important accounts, review active sessions and revoke unfamiliar access.",
            feedback: "Correct. Prioritise accounts that can reset other accounts, especially your primary email, and notify the bank if financial details may have been exposed.",
            consequence: "You reduce the chance that access to one account can be used to compromise others.",
            nextStageId: "acc-4a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "acc-3a2",
            optionKey: "reuse-old-password",
            optionText: "Use the same password you already know across your important accounts so you can secure them quickly.",
            feedback: "Reusing a password creates a single point of failure. Use unique passwords and enable strong multi-factor authentication where available.",
            consequence: "A compromised or reused password could expose several accounts.",
            nextStageId: "acc-4b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "acc-3b",
        stageKey: "continued-exposure",
        type: "decision",
        title: "The phone remains untrusted",
        prompt: "You are still unsure what the optimiser has accessed. What should you do before using the phone again?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "acc-3b1",
            optionKey: "professional-inspection",
            optionText: "Keep sensitive activity off the phone and have it checked by a trusted technician or the device manufacturer's authorised support.",
            feedback: "Correct. A controlled inspection is safer than trusting an unknown cleanup app or making assumptions about what it accessed.",
            consequence: "You avoid returning a potentially compromised device to sensitive use prematurely.",
            nextStageId: "acc-4a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "acc-3b2",
            optionKey: "ignore-warning",
            optionText: "Keep using the phone normally because the screen behaviour may be a harmless software bug.",
            feedback: "It may be a software issue, but the combination of untrusted installation, powerful permissions and overlays needs checking before normal use resumes.",
            consequence: "Potentially malicious activity may continue without investigation.",
            nextStageId: "acc-4b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "acc-4a",
        stageKey: "evidence-and-remediation",
        type: "decision",
        title: "Preserve useful information",
        prompt: "A trusted technician is ready to inspect the phone. What should you do with the suspicious app details and messages?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "acc-4a1",
            optionKey: "preserve-observations",
            optionText: "Record the app name, installation source, permission prompts, approximate times and unusual behaviour. Share them privately with the trusted technician and follow a safe remediation plan.",
            feedback: "Correct. Useful observations help investigation. Avoid interacting with the app to collect more evidence.",
            consequence: "You support a safer investigation and remediation process.",
            nextStageId: "acc-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "acc-4a2",
            optionKey: "publicly-upload-private-details",
            optionText: "Post screenshots of your banking screens and personal notifications in a public group to ask for help.",
            feedback: "Public screenshots can expose account details, names, balances or private messages. Share only necessary information through trusted private channels.",
            consequence: "You may create a second privacy incident while seeking help.",
            nextStageId: "acc-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "acc-4b",
        stageKey: "credential-and-privacy-risk",
        type: "decision",
        title: "Reduce the remaining exposure",
        prompt: "You realise the phone may have been used for sensitive activity. What is the safest next move?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "acc-4b1",
            optionKey: "notify-providers",
            optionText: "Use a separate trusted device to contact affected providers, secure accounts and review recent activity before returning the phone to use.",
            feedback: "Correct. Notify providers promptly and use a clean device for account protection.",
            consequence: "You begin limiting further account and financial exposure.",
            nextStageId: "acc-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "acc-4b2",
            optionKey: "continue-sensitive-use",
            optionText: "Continue using banking and email on the phone while watching for more unusual behaviour.",
            feedback: "Waiting for another warning can expose more information. Keep sensitive activity off the suspect device until it is checked.",
            consequence: "Further credentials or personal information may be exposed.",
            nextStageId: "acc-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "acc-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 18,
        title: "You contain the suspected compromise",
        prompt: "You stopped sensitive use, limited the device's connectivity, contacted providers from a separate trusted device and preserved useful observations for a controlled inspection. Keep the phone out of sensitive use until it has been checked and safely remediated. If a reset is recommended, first confirm what evidence and data must be preserved and how to restore the device safely.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "acc-risk",
        stageKey: "exposure-outcome",
        type: "outcome",
        riskOutcomeScore: 88,
        title: "Treat the phone and affected accounts as exposed",
        prompt: "The device may have exposed credentials, notifications or financial activity. Stop sensitive use, contact your bank and affected providers through official channels using a separate trusted device, review transactions and account sessions, preserve relevant details and arrange trusted technical inspection. Do not assume uninstalling the app alone removes every risk.",
        isEntry: false,
        stageOrder: 9,
        options: []
      }
    ]
  },

  {
    id: "ct-phone-lockscreen-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-lock-screen-that-shares-too-much",
    title: "Your Lock Screen Is Sharing More Than You Think",
    summary: "A lost phone exposes message previews and one-time codes because sensitive notifications are visible before the device is unlocked.",
    scenarioBrief: "You are waiting in a crowded bus park when you notice someone glancing at your phone as notifications appear. A message preview displays a private conversation, and another notification shows part of a verification code. You usually keep your phone locked with a PIN, so you assumed your information was protected.",
    learnerContext: "Everyday phone safety • Lock-screen privacy",
    difficulty: "beginner",
    estimatedMinutes: 5,
    learningObjectives: [
      "Understand that a locked phone can still reveal information through notification previews.",
      "Configure lock-screen notifications to hide sensitive content.",
      "Protect verification codes and review basic device-lock settings."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [],
    stages: [
      {
        id: "lockscreen-1",
        stageKey: "visible-notification",
        type: "decision",
        title: "A private message appears on your locked phone",
        prompt: "Your phone is locked, but message previews and part of a one-time verification code are visible on the screen. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "lockscreen-1a",
            optionKey: "hide-sensitive-previews",
            optionText: "Change lock-screen notification settings to hide sensitive content until the phone is unlocked, and never share verification codes.",
            feedback: "Correct. A screen lock does not automatically hide notification content. Restrict previews so someone nearby cannot read private messages or codes.",
            consequence: "Sensitive notification details are no longer openly displayed on the lock screen.",
            nextStageId: "lockscreen-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "lockscreen-1b",
            optionKey: "leave-previews-visible",
            optionText: "Leave the settings unchanged because only someone who unlocks the phone can see your information.",
            feedback: "Incorrect. Depending on your settings, notifications can reveal information even while the phone remains locked.",
            consequence: "People nearby may continue to see private message previews or verification codes.",
            nextStageId: "lockscreen-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "lockscreen-2a",
        stageKey: "review-notification-access",
        type: "decision",
        title: "Make the privacy setting consistent",
        prompt: "You have hidden sensitive previews. What else is a sensible step to protect access to the phone?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "lockscreen-2a1",
            optionKey: "strong-screen-lock",
            optionText: "Use a strong PIN or password, keep biometric unlock protected by that credential, and check which apps are allowed to show sensitive notifications.",
            feedback: "Good decision. A strong device lock and careful notification settings work together to reduce casual exposure.",
            consequence: "Your device has stronger protection against both unauthorised access and lock-screen information leaks.",
            nextStageId: "lockscreen-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "lockscreen-2a2",
            optionKey: "share-code-for-convenience",
            optionText: "Tell a trusted friend your verification codes so they can help if you are busy.",
            feedback: "Never share one-time codes. They may authorise sign-ins, password resets or transactions.",
            consequence: "Someone else could use a code to access or approve activity on an account.",
            nextStageId: "lockscreen-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "lockscreen-2b",
        stageKey: "correct-the-exposure",
        type: "decision",
        title: "Reconsider the exposure",
        prompt: "You learn that notification previews can be read without unlocking the phone. What should you do now?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "lockscreen-2b1",
            optionKey: "change-preview-settings",
            optionText: "Open the phone's notification and lock-screen settings, hide sensitive content, and review the setting again after major system updates.",
            feedback: "Correct. Review the actual lock-screen behaviour rather than assuming the default setting protects private information.",
            consequence: "You reduce the information visible to people who can see your locked screen.",
            nextStageId: "lockscreen-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "lockscreen-2b2",
            optionKey: "dismiss-only",
            optionText: "Dismiss notifications whenever you remember, without changing the settings.",
            feedback: "Dismissing notifications is temporary. New messages and codes may appear again, so change the underlying privacy setting.",
            consequence: "The same exposure can recur whenever a new notification arrives.",
            nextStageId: "lockscreen-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 15
          }
        ]
      },
      {
        id: "lockscreen-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 8,
        title: "Your lock screen reveals less",
        prompt: "You have hidden sensitive notification content and strengthened your device-lock habits. Keep verification codes private and periodically check what appears on your lock screen.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "lockscreen-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 78,
        title: "Private information remains exposed",
        prompt: "Your lock screen may continue to reveal private messages or account-verification information. Change the notification settings, never share one-time codes, and review the security of any account whose code may have been exposed.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-sim-swap-001",
    categoryId: "phone-device-and-application-security",
    slug: "your-phone-suddenly-loses-mobile-service",
    title: "Your Phone Suddenly Loses Mobile Service",
    summary: "Your SIM stops connecting unexpectedly while account-reset messages and unusual activity begin appearing.",
    scenarioBrief: "You are in Ugep when your phone suddenly shows No Service even though people around you have network coverage. You restart the phone and try the SIM in another handset, but it still cannot connect. A friend tells you that someone claiming to be you has contacted them. Soon, you receive an email alert about an attempted password reset on an account linked to your phone number. You did not request it.",
    learnerContext: "Mobile phone security • SIM-swap and number takeover",
    difficulty: "intermediate",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise warning signs of a possible SIM-swap or unauthorised number transfer.",
      "Contact a mobile network operator through independently verified official channels.",
      "Protect accounts that rely on SMS recovery and preserve relevant incident evidence."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-simswap-001",
        promptTitle: "Review the simulated warning signs",
        instructions: "Review this fictional incident note. A loss of signal can have ordinary causes, so assess the combined indicators rather than assuming a SIM swap from one symptom alone.",
        simulatedEvidence: [
          {
            label: "Fictional network and account alerts",
            filename: "SIMULATED_mobile_service_alerts.txt",
            content: "[SIMULATED INCIDENT NOTES]\n10:05 — Phone displays No Service in an area where coverage is normally available.\n10:18 — Restarting the phone does not restore service.\n10:26 — A friend reports receiving a message from someone pretending to be you.\n10:34 — Email provider sends a password-reset attempt notification.\n10:40 — You did not request a number transfer, SIM replacement or password reset.\n\nAssessment: possible SIM or number takeover, but network faults and other causes must also be considered. Verify with the mobile operator using an independently located official contact channel.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "simswap-q1",
            question: "Which action should take priority when the loss of service is accompanied by suspicious account activity?",
            options: [
              { id: "a", text: "Contact the mobile operator through its official channel from another phone or trusted connection, ask it to check for an unauthorised SIM replacement or number transfer, and secure affected accounts" },
              { id: "b", text: "Wait several days because all loss of signal is caused by temporary network problems" },
              { id: "c", text: "Share account passwords and verification codes with anyone claiming to be network support" }
            ],
            correctOptionId: "a",
            explanation: "A sudden loss of service combined with unexpected account activity warrants urgent independent verification. Never disclose passwords or one-time codes to callers or messages claiming to be support."
          }
        ]
      }
    ],
    stages: [
      {
        id: "simswap-1",
        stageKey: "sudden-service-loss",
        type: "decision",
        title: "Your SIM suddenly stops working",
        prompt: "Your phone displays No Service, restarting does not help, and you are in an area where coverage is normally available. What is the safest first response?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "simswap-1a",
            optionKey: "verify-with-network",
            optionText: "Use another phone or trusted connection to contact your mobile operator through an independently verified official channel and ask it to check for an unauthorised SIM replacement or number transfer.",
            feedback: "Correct. A sudden unexplained loss of service can have several causes. The operator can help establish whether a SIM change or number transfer occurred.",
            consequence: "You begin verifying the mobile-number status without trusting an unexpected caller or message.",
            nextStageId: "simswap-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "simswap-1b",
            optionKey: "trust-incoming-support",
            optionText: "Reply to a message offering to restore your network if you send your phone number, account password and SMS verification code.",
            feedback: "Incorrect. Passwords and one-time codes should never be shared. An unsolicited recovery offer may be part of the attack.",
            consequence: "An impostor may gain information or codes needed to access your accounts.",
            nextStageId: "simswap-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "simswap-2a",
        stageKey: "possible-number-takeover",
        type: "decision",
        title: "The operator confirms an unexpected SIM change",
        prompt: "The operator says a SIM replacement request was processed recently, but you did not make it. What should you do next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "simswap-2a1",
            optionKey: "secure-number-and-accounts",
            optionText: "Ask the operator to secure or restore your number using its identity-verification process, request a review of the unauthorised change, and contact your email and financial providers through official channels to secure affected accounts.",
            feedback: "Correct. Recover control of the number through the operator and protect accounts that may use the number for recovery or verification.",
            consequence: "The number takeover is investigated while you reduce the risk to linked accounts.",
            nextStageId: "simswap-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "simswap-2a2",
            optionKey: "wait-for-sms",
            optionText: "Wait for a password-reset SMS to arrive on the disconnected SIM before doing anything.",
            feedback: "Unsafe. If someone else controls the number, waiting for SMS messages may give an attacker more time.",
            consequence: "Accounts that rely on the number may remain exposed while you delay action.",
            nextStageId: "simswap-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "simswap-2b",
        stageKey: "protect-credentials",
        type: "decision",
        title: "A stranger asks for your verification code",
        prompt: "You have not verified the sender, and your phone still has no service. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "simswap-2b1",
            optionKey: "stop-and-contact-official",
            optionText: "Stop responding, do not share any code or password, preserve the message, and contact your operator and affected account providers using official contact details you find independently.",
            feedback: "Correct. Independent contact and evidence preservation help you respond without giving an unverified person control of your accounts.",
            consequence: "You avoid disclosing credentials and begin a verifiable recovery process.",
            nextStageId: "simswap-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "simswap-2b2",
            optionKey: "send-code-to-restore",
            optionText: "Send the code because the person says it is needed to reconnect your SIM.",
            feedback: "Incorrect. A one-time code can authorise access or account changes. A legitimate support process should not require you to disclose your private authentication code to an agent.",
            consequence: "The code may allow an attacker to access or change an account.",
            nextStageId: "simswap-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "simswap-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You respond before the number can be misused further",
        prompt: "You verified the situation independently, avoided sharing authentication codes, contacted the mobile operator and began securing linked accounts. Preserve operator reference numbers, alerts and suspicious messages. Review account recovery settings and consider an authenticator app or passkey where supported instead of relying only on SMS.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "simswap-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 88,
        title: "Your number or linked accounts may be exposed",
        prompt: "Sharing codes or delaying action can allow an attacker to exploit control of a phone number. Stop communicating with unverified contacts. Contact your operator and affected financial or online providers through official channels, secure your email and accounts from a trusted device, and preserve relevant alerts and transaction records. Report suspicious financial activity promptly. Recovery of money already lost is not guaranteed.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-phone-usb-debug-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-repair-cable-that-asks-you-to-trust-a-computer",
    title: "The Phone Repair That Wants You to Trust an Unknown Computer",
    summary: "A repair technician asks you to unlock your phone and approve a computer connection, enable USB debugging and leave the device unattended.",
    scenarioBrief: "Your Android phone has been restarting unexpectedly, so you take it to a repair shop. The technician connects it to a laptop and asks you to unlock the phone, approve a USB debugging authorisation and leave it on the workbench. You notice the laptop is unfamiliar and the technician says these steps are required for every repair. Your phone contains banking apps, private conversations, work files and saved account sessions. You are not sure what access the computer could receive.",
    learnerContext: "Advanced Android security • USB debugging and device servicing",
    difficulty: "advanced",
    estimatedMinutes: 8,
    learningObjectives: [
      "Understand the security implications of enabling USB debugging and authorising an unfamiliar computer.",
      "Apply data-minimisation and device-protection steps before handing a phone over for repair.",
      "Revoke unneeded debugging authorisations and review device security after servicing."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-usb-debug-001",
        promptTitle: "Assess the repair request",
        instructions: "Review this fictional repair note. USB debugging can provide powerful development access when authorised, so do not approve an unknown computer merely because a technician requests it.",
        simulatedEvidence: [
          {
            label: "Fictional service-desk note",
            filename: "SIMULATED_phone_repair_access_request.txt",
            content: "[SIMULATED REPAIR INTAKE]\nDevice: Android smartphone\nReported fault: Random restarts\nTechnician request: Unlock device, enable Developer options, enable USB debugging, approve the connected laptop's RSA authorisation prompt and leave the phone unattended.\nComputer identity: Not provided to customer.\nRepair explanation: 'This is required for all phone repairs.'\n\nSecurity assessment: The request grants a level of access that may be unnecessary for basic diagnosis. Ask what specific diagnostic task requires it, whether a safer method is available and how access will be controlled.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "usb-debug-q1",
            question: "Which response best protects the phone while allowing a legitimate repair to proceed?",
            options: [
              { id: "a", text: "Ask for the exact diagnostic reason, decline to authorise an unfamiliar computer unless the need is justified and controlled, back up essential data, and use a reputable service provider with clear handling procedures" },
              { id: "b", text: "Approve the prompt and leave the unlocked phone because USB debugging is a normal requirement for every repair" },
              { id: "c", text: "Share your screen-lock PIN and account passwords so the technician can test every app" }
            ],
            correctOptionId: "a",
            explanation: "USB debugging can grant substantial access to an authorised computer. A repair provider should explain why it is needed and use the least access necessary. Never disclose account passwords or casually authorise an unknown computer."
          }
        ]
      }
    ],
    stages: [
      {
        id: "usbdebug-1",
        stageKey: "unknown-computer-request",
        type: "decision",
        title: "A laptop asks for USB debugging authorisation",
        prompt: "The technician asks you to enable USB debugging and approve an RSA fingerprint prompt on an unfamiliar laptop. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "usbdebug-1a",
            optionKey: "question-and-limit-access",
            optionText: "Pause the process, ask what specific diagnostic task requires debugging, verify the service provider and decline to authorise the computer unless the need and safeguards are clear.",
            feedback: "Correct. USB debugging is a powerful developer feature, not a routine permission to grant blindly. The computer identity and purpose should be understood before authorisation.",
            consequence: "You prevent an unknown computer from receiving debugging access without a justified need.",
            nextStageId: "usbdebug-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "usbdebug-1b",
            optionKey: "approve-and-leave",
            optionText: "Approve the prompt and leave the unlocked phone with the technician because the repair shop says it is standard practice.",
            feedback: "Incorrect. Authorising an unfamiliar computer can expose device data and functions. A generic assurance is not a substitute for understanding the access being granted.",
            consequence: "The computer may retain debugging authorisation and the unattended phone may expose sensitive data.",
            nextStageId: "usbdebug-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 28
          }
        ]
      },
      {
        id: "usbdebug-2a",
        stageKey: "prepare-device-for-service",
        type: "decision",
        title: "Prepare the phone before any necessary service",
        prompt: "The provider explains that a specific diagnostic procedure may require temporary access. What is the safest preparation?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "usbdebug-2a1",
            optionKey: "backup-and-minimise",
            optionText: "Back up important data, remove or protect sensitive information where practical, keep the device in your possession where possible, and agree on the exact access and supervision required.",
            feedback: "Good decision. Backups and data minimisation reduce the impact of service access. Agree on the scope and duration rather than granting open-ended access.",
            consequence: "The repair can proceed with clearer limits and reduced exposure of personal information.",
            nextStageId: "usbdebug-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "usbdebug-2a2",
            optionKey: "share-unlock-credentials",
            optionText: "Give the technician your screen-lock PIN, Google password and banking credentials to avoid delays.",
            feedback: "Never disclose account passwords or banking credentials. If a device needs to be unlocked for a specific test, use a safer supervised method and do not expose unrelated accounts.",
            consequence: "Credentials could be copied or used to access accounts beyond the repair task.",
            nextStageId: "usbdebug-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "usbdebug-2b",
        stageKey: "review-authorised-computers",
        type: "decision",
        title: "You already approved the unfamiliar computer",
        prompt: "You realise you authorised the laptop and left the phone unattended. What should you do after regaining control of the device?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "usbdebug-2b1",
            optionKey: "revoke-and-review",
            optionText: "Disconnect the phone, turn off USB debugging and Developer options if no longer needed, revoke debugging authorisations in Developer options, then review account activity and update important credentials from a trusted device if exposure is suspected.",
            feedback: "Correct. Revoking authorisations removes trusted debugging computers from the device's approved list. Also assess whether any data or accounts may have been accessed.",
            consequence: "You remove the unnecessary debugging trust and begin checking for possible exposure.",
            nextStageId: "usbdebug-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "usbdebug-2b2",
            optionKey: "leave-authorisation",
            optionText: "Leave USB debugging enabled and keep the computer authorised because the repair is complete.",
            feedback: "Incorrect. Debugging access should not remain enabled or trusted when it is no longer required.",
            consequence: "The computer remains on the authorised list and the debugging interface stays available.",
            nextStageId: "usbdebug-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "usbdebug-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 10,
        title: "You keep repair access under control",
        prompt: "You questioned the request, limited access and prepared your data before service. Keep Developer options and USB debugging disabled unless you have a specific need. If you temporarily authorise a computer, revoke its authorisation when the task is complete and review account activity if anything seems unusual.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "usbdebug-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 90,
        title: "Your device may have exposed sensitive access",
        prompt: "An unfamiliar computer was authorised or sensitive credentials were disclosed. Disable USB debugging, revoke all debugging authorisations, and assess the device for unusual activity. From a separate trusted device, secure your primary email and important accounts, review active sessions and financial activity, and contact providers if you detect unauthorised access. If compromise is suspected, seek help from a reputable device-security professional before using the phone for sensitive activity.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-phone-public-charging-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-public-charger-prompts-you-to-trust-a-device",
    title: "The Public Charger Wants You to Trust a Device",
    summary: "A public charging point triggers an unexpected data-access prompt while your phone battery is almost empty.",
    scenarioBrief: "Your phone battery is nearly flat while you wait at a busy transport terminal. You connect it to a public USB charging point. Instead of simply charging, your phone displays a prompt asking whether you trust the connected device or allow data access. You do not recognise the connected equipment and only need enough battery to make a call.",
    learnerContext: "Everyday phone safety • Public charging and USB data",
    difficulty: "beginner",
    estimatedMinutes: 5,
    learningObjectives: [
      "Recognise the difference between charging and USB data access.",
      "Avoid approving unexpected data-transfer or device-trust prompts on public charging equipment.",
      "Choose safer charging options when away from home."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [],
    stages: [
      {
        id: "publiccharge-1",
        stageKey: "unexpected-usb-prompt",
        type: "decision",
        title: "The charging point asks for data access",
        prompt: "You only wanted to charge your phone, but an unfamiliar USB connection asks you to trust the connected device or allow data access. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "publiccharge-1a",
            optionKey: "deny-data-and-disconnect",
            optionText: "Do not approve the prompt. Disconnect the cable and use your own wall charger, power bank or a trusted charging source.",
            feedback: "Correct. A public charging point should not need access to your phone's data just to provide power. Do not approve unexpected trust or file-transfer prompts.",
            consequence: "You avoid granting an unfamiliar device access to your phone.",
            nextStageId: "publiccharge-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "publiccharge-1b",
            optionKey: "approve-to-charge",
            optionText: "Approve the connection because the phone needs power and the prompt probably comes from the charger.",
            feedback: "Incorrect. You cannot assume an unfamiliar USB device is only supplying power. Approving data access may expose information or allow unwanted interaction.",
            consequence: "You may have granted an unknown connected device access beyond charging.",
            nextStageId: "publiccharge-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 22
          }
        ]
      },
      {
        id: "publiccharge-2a",
        stageKey: "choose-safer-charging",
        type: "decision",
        title: "Find a safer way to recharge",
        prompt: "You disconnect from the public USB point. Which option is the safer routine when you need to charge away from home?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "publiccharge-2a1",
            optionKey: "use-own-power-source",
            optionText: "Use your own power bank or wall adapter and a trusted cable connected to a power outlet.",
            feedback: "Good choice. Using your own charging equipment reduces the need to trust an unknown USB data connection.",
            consequence: "You can recharge without approving an unfamiliar device.",
            nextStageId: "publiccharge-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -8
          },
          {
            id: "publiccharge-2a2",
            optionKey: "reuse-unknown-port",
            optionText: "Reconnect to the same public USB port and approve the prompt because you already dismissed it once.",
            feedback: "Dismissing a prompt does not make the connected device trustworthy. Use a safer power source instead.",
            consequence: "The unknown connection remains a potential exposure.",
            nextStageId: "publiccharge-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 15
          }
        ]
      },
      {
        id: "publiccharge-2b",
        stageKey: "respond-after-approval",
        type: "decision",
        title: "You already approved the connection",
        prompt: "You realise you approved data access on the public charging point. What should you do now?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "publiccharge-2b1",
            optionKey: "disconnect-review",
            optionText: "Disconnect immediately, check whether file transfer or other USB access was enabled, and review the phone for unexpected prompts or activity. If you suspect exposure, secure important accounts from a trusted device.",
            feedback: "Correct. Disconnecting stops the current connection. Review what was authorised and respond to any signs of unusual activity.",
            consequence: "You end the unknown connection and check for possible exposure.",
            nextStageId: "publiccharge-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "publiccharge-2b2",
            optionKey: "leave-connected",
            optionText: "Leave the phone connected and continue using it because nothing unusual has happened yet.",
            feedback: "Incorrect. Do not leave an unfamiliar device connected after granting data access. Disconnect and review the settings and activity.",
            consequence: "The unknown connection remains active for longer than necessary.",
            nextStageId: "publiccharge-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "publiccharge-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 8,
        title: "You charge without trusting an unknown device",
        prompt: "You refused unexpected data access and used your own charging equipment. When charging in public, prefer a wall outlet with your own adapter or a power bank. If a USB connection unexpectedly asks for trust, file transfer or debugging access, decline and disconnect.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "publiccharge-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 72,
        title: "The public USB connection needs review",
        prompt: "You connected to an unfamiliar USB device and may have approved data access. Disconnect, review the phone's USB settings and check for unexpected activity. If sensitive information or account access may have been exposed, use a separate trusted device to secure important accounts and contact relevant providers through official channels.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-phone-fake-update-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-app-update-that-arrived-as-an-apk",
    title: "The App Update That Arrived as an APK",
    summary: "A message claims an important app update is overdue and directs you to download an APK outside the official app store.",
    scenarioBrief: "You receive a WhatsApp message displaying the logo of a popular mobile banking app. It warns that your current version will stop working tonight unless you install an urgent security update. A download button opens a website and downloads an APK file. The message says the update is not yet available in the Play Store and asks you to enable installation from unknown sources. You use the banking app regularly and are concerned about losing access.",
    learnerContext: "Android app safety • Fake updates and malicious APKs",
    difficulty: "intermediate",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise fake app-update prompts that distribute APK files outside trusted update channels.",
      "Verify app updates independently through the official app store or the provider's known website and support channels.",
      "Respond safely if an untrusted APK has been downloaded or installed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-fake-update-001",
        promptTitle: "Inspect the simulated update message",
        instructions: "Review the fictional message and identify the indicators that require independent verification before installing anything.",
        simulatedEvidence: [
          {
            label: "Fictional app update alert",
            filename: "SIMULATED_urgent_app_update_message.txt",
            content: "[SIMULATED MESSAGE — NOT A REAL BANK NOTICE]\nYour Mobile Banking App will be disabled at 11:59 PM. Install the mandatory security update now: https://mobile-secure-update.example/download\nThe update is not available in Play Store yet. Download the APK and enable Install unknown apps when prompted. Do not contact customer support because this is an automated security upgrade.\n\nTraining indicators: urgency, an external download link, an APK sideload request, a claim that the official store is unavailable, and discouragement from independently contacting support.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "fake-update-q1",
            question: "What is the most reliable way to verify whether this update is genuine?",
            options: [
              { id: "a", text: "Ignore the message link and check for updates through the official app store or contact the bank using a known official channel" },
              { id: "b", text: "Install the APK because the message uses the bank's logo and says the update is urgent" },
              { id: "c", text: "Ask the sender to confirm the link by replying to the same WhatsApp message" }
            ],
            correctOptionId: "a",
            explanation: "Logos and urgent wording can be copied. Verify updates independently through the official app store or a contact channel you already know is genuine. Do not use contact details or links supplied in the suspicious message."
          }
        ]
      }
    ],
    stages: [
      {
        id: "fakeupdate-1",
        stageKey: "urgent-update-prompt",
        type: "decision",
        title: "A message demands an immediate app update",
        prompt: "The message says your banking app will stop working tonight and provides an APK download because the update is supposedly unavailable in the Play Store. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "fakeupdate-1a",
            optionKey: "verify-official-update",
            optionText: "Do not open the link or install the APK. Open the Play Store independently to check for an update, and contact the bank through a known official channel if the warning remains unclear.",
            feedback: "Correct. An app update should be verified independently. A message cannot make an APK trustworthy by calling it an urgent security update.",
            consequence: "You avoid sideloading an unverified app and verify the update through trusted channels.",
            nextStageId: "fakeupdate-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "fakeupdate-1b",
            optionKey: "install-urgent-apk",
            optionText: "Download the APK, enable installation from unknown sources and install it before the stated deadline.",
            feedback: "Incorrect. The urgency and request to sideload an APK are warning signs. A malicious package could imitate the banking app or introduce harmful code.",
            consequence: "You may install a counterfeit or malicious application that can expose credentials and personal information.",
            nextStageId: "fakeupdate-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 28
          }
        ]
      },
      {
        id: "fakeupdate-2a",
        stageKey: "official-store-check",
        type: "decision",
        title: "The official store shows no update",
        prompt: "You check the Play Store directly and find no update. The message sender then insists that you must use its APK because the store is delayed. What is the safest response?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "fakeupdate-2a1",
            optionKey: "contact-provider-independently",
            optionText: "Do not install the APK. Contact the bank using the number on your card or its independently located official website, and report the suspicious message.",
            feedback: "Correct. The provider can confirm whether an update is required. Use contact details obtained independently, not those in the message.",
            consequence: "You confirm the update status without trusting the sender or the download site.",
            nextStageId: "fakeupdate-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "fakeupdate-2a2",
            optionKey: "trust-sender-reassurance",
            optionText: "Install the APK because the sender says the Play Store has not received the update yet.",
            feedback: "A sender's reassurance is not independent verification. The claim that an update is unavailable through the official store should increase caution, not reduce it.",
            consequence: "You may install software that has not been verified by the app provider.",
            nextStageId: "fakeupdate-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "fakeupdate-2b",
        stageKey: "apk-already-installed",
        type: "decision",
        title: "You have already installed the downloaded APK",
        prompt: "After installing the APK, you realise the message may have been fake. What should you do first?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "fakeupdate-2b1",
            optionKey: "isolate-remove-and-secure",
            optionText: "Stop using the suspicious app, disconnect the device from networks if you suspect active malicious activity, uninstall the app if possible, run a reputable security check, and contact the bank through its official channel from another trusted device to secure your account.",
            feedback: "Correct. Treat the installation as a potential compromise. Protect financial accounts from a separate trusted device and seek reputable technical help if the app cannot be removed or suspicious behaviour continues.",
            consequence: "You limit further interaction with the suspicious app and begin securing accounts that may have been exposed.",
            nextStageId: "fakeupdate-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "fakeupdate-2b2",
            optionKey: "enter-banking-details",
            optionText: "Open the newly installed app and enter your banking username, password and transaction PIN to test whether it works.",
            feedback: "Never test an unverified banking app with real credentials or PINs. Doing so could hand account access directly to an attacker.",
            consequence: "Your banking credentials and financial account may be exposed.",
            nextStageId: "fakeupdate-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "fakeupdate-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 8,
        title: "You verify the update before installing",
        prompt: "You ignored the external APK link and checked with the provider through an independently verified channel. Continue installing apps and updates through trusted sources, keep Android security protections enabled, and never grant installation permission simply because a message creates urgency.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "fakeupdate-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 90,
        title: "A malicious app may have gained access",
        prompt: "An unverified APK may expose personal information, credentials or financial activity. Do not enter more information into it. Secure financial and email accounts from a separate trusted device, contact the bank through official channels, review transactions and account sessions, and seek reputable technical assistance if the app persists or the device behaves unusually. Change exposed credentials and report unauthorised transactions promptly.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-phone-device-admin-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-unknown-device-admin-app",
    title: "An Unknown App Has Taken Control of Device Settings",
    summary: "A suspicious app has been granted device-administrator privileges and resists normal removal while unusual security settings appear.",
    scenarioBrief: "After installing an unofficial app recommended in a messaging group, your Android phone begins showing unfamiliar security notifications. You try to uninstall the app, but Android says it is an active device administrator and must be deactivated first. You also notice that a screen-lock setting has changed. The app's name is generic, its developer is unknown, and the person who shared it is no longer responding. Your phone contains work email, personal messages and financial apps.",
    learnerContext: "Advanced Android security • Device administrator abuse and incident response",
    difficulty: "advanced",
    estimatedMinutes: 9,
    learningObjectives: [
      "Recognise how malicious apps can abuse Android device-administrator privileges to resist removal or control security settings.",
      "Use Android settings and reputable support channels to investigate suspicious device-management privileges safely.",
      "Contain suspected compromise and protect accounts without destroying useful evidence."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-device-admin-001",
        promptTitle: "Inspect the simulated device-security observations",
        instructions: "Review the fictional observations. They are indicators for investigation, not proof by themselves that a specific person or app is responsible.",
        simulatedEvidence: [
          {
            label: "Fictional Android security observations",
            filename: "SIMULATED_device_admin_observations.txt",
            content: "[SIMULATED DEVICE OBSERVATIONS]\nApp recently installed: 'System Service Helper' from an unofficial download link.\nApp source: Not listed in the phone's official app store history.\nUninstall attempt: Android reports that the app is an active device administrator.\nDevice settings: Screen-lock configuration appears different from the user's last review.\nOther observations: Repeated security notifications and unusual battery use.\n\nAssessment: The app's administrator privilege and unexpected settings changes require investigation. These observations do not independently establish the app's behaviour or identify its operator.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "device-admin-q1",
            question: "Which response best balances containment, account protection and evidence preservation?",
            options: [
              { id: "a", text: "Use a separate trusted device to secure critical accounts, document the app name and alerts, seek reputable technical assistance to review and revoke the administrator privilege, and consider a safe reset if compromise cannot be resolved" },
              { id: "b", text: "Keep using the phone for banking while repeatedly trying random settings until the app disappears" },
              { id: "c", text: "Install another unknown cleaner app that promises to remove administrator privileges automatically" }
            ],
            correctOptionId: "a",
            explanation: "An app with device-administrator privileges may resist ordinary removal or affect security settings. Protect important accounts from a separate trusted device, preserve observations and use reputable support to remove the unwanted privilege safely."
          }
        ]
      }
    ],
    stages: [
      {
        id: "deviceadmin-1",
        stageKey: "administrator-privilege-warning",
        type: "decision",
        title: "Android will not let you uninstall the app",
        prompt: "You discover that an unfamiliar app is an active device administrator. Android says you must deactivate its administrator privilege before uninstalling it. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "deviceadmin-1a",
            optionKey: "investigate-and-contain",
            optionText: "Stop using the suspicious app, document its name and the warning, avoid entering sensitive information, and use a separate trusted device to protect important accounts while arranging a safe review of the administrator privilege.",
            feedback: "Correct. Treat unexpected administrator access as a serious warning. Preserve useful observations and protect accounts without continuing to use a potentially compromised device for sensitive activity.",
            consequence: "You limit further exposure and begin a controlled investigation.",
            nextStageId: "deviceadmin-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "deviceadmin-1b",
            optionKey: "keep-using-device",
            optionText: "Ignore the warning and continue using the phone for banking and email because Android still allows the apps to open.",
            feedback: "Incorrect. The ability to open other apps does not establish that the device is trustworthy. An unknown administrator app may affect device security.",
            consequence: "Sensitive accounts remain in use on a device with unresolved suspicious privileges.",
            nextStageId: "deviceadmin-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "deviceadmin-2a",
        stageKey: "review-device-admin",
        type: "decision",
        title: "Choose a safe removal approach",
        prompt: "You have documented the app details and secured access to critical accounts from another trusted device. What is the best next step?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "deviceadmin-2a1",
            optionKey: "trusted-review-revoke",
            optionText: "Have a reputable technician or trusted security professional review the device. If safe to do so, deactivate the unknown app under Android's device-admin settings, uninstall it, and verify that security settings have been restored.",
            feedback: "Correct. Use a controlled, trusted process to revoke the privilege and remove the app. If the device remains compromised or the privilege cannot be removed safely, seek further assistance before using it for sensitive tasks.",
            consequence: "The suspicious administrator access is addressed through a controlled process.",
            nextStageId: "deviceadmin-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "deviceadmin-2a2",
            optionKey: "install-unknown-remover",
            optionText: "Download a second unknown APK that promises to remove administrator restrictions automatically.",
            feedback: "Incorrect. Installing another unverified app can deepen the compromise and introduce additional malicious code.",
            consequence: "The device may gain another untrusted app with access to sensitive functions.",
            nextStageId: "deviceadmin-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 22
          }
        ]
      },
      {
        id: "deviceadmin-2b",
        stageKey: "respond-to-possible-exposure",
        type: "decision",
        title: "You have continued using the phone",
        prompt: "You now notice an unfamiliar sign-in alert for your primary email account. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "deviceadmin-2b1",
            optionKey: "secure-from-trusted-device",
            optionText: "Stop using the affected phone for account access. From a separate trusted device, change the primary email password, review active sessions and recovery details, enable strong multifactor authentication, and contact providers if financial activity is suspicious.",
            feedback: "Correct. The primary email account can be used to reset many other accounts. Secure it from a trusted device and review for unauthorised access.",
            consequence: "You reduce the chance that an attacker can use the email account to take over other services.",
            nextStageId: "deviceadmin-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "deviceadmin-2b2",
            optionKey: "approve-unfamiliar-signin",
            optionText: "Approve the sign-in notification because it may be the technician checking whether the phone is working.",
            feedback: "Never approve an unfamiliar sign-in. Verify the activity independently and deny requests you did not initiate.",
            consequence: "An unauthorised person may gain access to your primary email account.",
            nextStageId: "deviceadmin-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "deviceadmin-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "The administrator privilege is safely addressed",
        prompt: "You treated the unfamiliar administrator privilege as a serious warning, protected important accounts from another trusted device and used reputable support to remove the unwanted access. Verify that device-admin settings, screen-lock controls and installed apps are back to expected settings. If confidence in the device cannot be restored, consider a factory reset after preserving necessary evidence and ensuring important data is safely backed up.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "deviceadmin-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 92,
        title: "Device and account compromise may be ongoing",
        prompt: "An unknown app with administrator privileges and suspicious account activity may indicate a serious compromise. Stop using the phone for sensitive activity. Secure email, financial and other critical accounts from a separate trusted device, review active sessions and recovery methods, contact providers about suspicious activity, and obtain reputable technical assistance. Preserve relevant alerts and details before any reset. Do not install additional unknown removal tools.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-phone-bluetooth-pairing-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-bluetooth-pairing-request-you-did-not-start",
    title: "A Stranger's Phone Wants to Pair With Yours",
    summary: "An unexpected Bluetooth pairing request appears while you are in a public place, asking you to confirm a connection you did not initiate.",
    scenarioBrief: "You are sitting in a crowded waiting area when your Android phone displays a Bluetooth pairing request from an unfamiliar device named 'Android Phone'. You are not connecting headphones, a car system or any other accessory. A person nearby says they are trying to share a picture and asks you to accept the request. You do not know the person or the device.",
    learnerContext: "Everyday phone safety • Bluetooth pairing",
    difficulty: "beginner",
    estimatedMinutes: 5,
    learningObjectives: [
      "Recognise unexpected Bluetooth pairing requests as a reason to pause and verify.",
      "Avoid accepting connections or file transfers from unknown devices.",
      "Review paired devices and turn off Bluetooth when it is not needed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [],
    stages: [
      {
        id: "btpair-1",
        stageKey: "unexpected-pairing-request",
        type: "decision",
        title: "An unfamiliar device requests pairing",
        prompt: "Your phone displays a Bluetooth pairing request that you did not initiate. Someone nearby asks you to accept it so they can share a picture. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "btpair-1a",
            optionKey: "decline-unknown-pairing",
            optionText: "Decline the request. Only pair with a device you recognise and are intentionally connecting to.",
            feedback: "Correct. An unexpected pairing request should not be accepted just because someone nearby asks. Pair only with devices you can identify and trust.",
            consequence: "You avoid establishing an unrequested connection with an unknown device.",
            nextStageId: "btpair-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "btpair-1b",
            optionKey: "accept-unknown-pairing",
            optionText: "Accept the request because the person says they only want to send a picture.",
            feedback: "Incorrect. You have not verified who controls the device or what connection is being established. Do not accept unexpected pairing requests.",
            consequence: "Your phone may become paired with a device you do not recognise.",
            nextStageId: "btpair-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "btpair-2a",
        stageKey: "review-bluetooth-settings",
        type: "decision",
        title: "Keep your Bluetooth connections tidy",
        prompt: "You declined the request. What is a sensible everyday Bluetooth safety habit?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "btpair-2a1",
            optionKey: "review-and-disable-unused",
            optionText: "Review the list of paired devices, remove ones you no longer recognise or use, and turn Bluetooth off when you do not need it.",
            feedback: "Good decision. Reviewing paired devices helps you spot connections you no longer need. Turning Bluetooth off when unused reduces unnecessary exposure.",
            consequence: "You keep the list of trusted connections under control.",
            nextStageId: "btpair-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -8
          },
          {
            id: "btpair-2a2",
            optionKey: "leave-everything-paired",
            optionText: "Leave every device paired permanently because Bluetooth connections are always safe once accepted.",
            feedback: "Incorrect. A previous pairing is not a reason to keep every connection indefinitely. Remove devices you no longer use or recognise.",
            consequence: "Unneeded trusted connections remain on your phone.",
            nextStageId: "btpair-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 12
          }
        ]
      },
      {
        id: "btpair-2b",
        stageKey: "remove-unwanted-pairing",
        type: "decision",
        title: "You already accepted the pairing request",
        prompt: "You accepted the request, but now realise you do not know the device. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "btpair-2b1",
            optionKey: "unpair-unknown-device",
            optionText: "Open Bluetooth settings, disconnect and forget the unfamiliar device, then review whether any file-transfer prompt or unexpected activity occurred.",
            feedback: "Correct. Remove the unrecognised pairing and check whether you also approved a separate file-transfer or access request.",
            consequence: "You remove the unwanted pairing and review for any additional action.",
            nextStageId: "btpair-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "btpair-2b2",
            optionKey: "keep-unknown-pairing",
            optionText: "Keep the device paired because accepting the request means it is now trusted.",
            feedback: "Incorrect. Pairing does not prove that the device or its owner is trustworthy. Remove connections you cannot identify.",
            consequence: "An unknown device remains on your paired-device list.",
            nextStageId: "btpair-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 16
          }
        ]
      },
      {
        id: "btpair-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 8,
        title: "You control which devices can connect",
        prompt: "You declined an unexpected pairing request and reviewed your existing Bluetooth connections. Pair only with devices you recognise, confirm the device name on both sides when possible, and remove pairings you no longer need.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "btpair-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 68,
        title: "An unfamiliar Bluetooth connection needs review",
        prompt: "You accepted or retained a pairing with a device you cannot identify. Disconnect and forget it in Bluetooth settings. Review any file-transfer prompts or files received, and do not open unexpected attachments. If you notice suspicious activity, update your device and seek trusted technical assistance.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-phone-notification-access-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-loan-app-that-wants-to-read-your-notifications",
    title: "The Loan App Wants to Read All Your Notifications",
    summary: "A quick-loan app asks for notification access and claims it needs to read every alert to approve your application.",
    scenarioBrief: "You need a short-term loan and install a lending app after seeing an advert on social media. The app requests your name and phone number, then asks you to enable Notification Access in Android settings. It claims this is required to verify your identity and repayment ability. You notice that the permission could allow the app to read notifications from other apps, including messages and some one-time verification codes. The loan advert promises approval within minutes.",
    learnerContext: "Android app safety • Notification access and financial privacy",
    difficulty: "intermediate",
    estimatedMinutes: 7,
    learningObjectives: [
      "Understand the sensitivity of Android Notification Access and the information it may expose.",
      "Assess whether an app permission is proportionate to the service being offered.",
      "Revoke unnecessary notification access and respond safely if sensitive notifications may have been exposed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-notification-access-001",
        promptTitle: "Inspect the simulated permission request",
        instructions: "Review this fictional lending-app prompt. Consider what notification content could reveal and whether the requested access is necessary for the advertised service.",
        simulatedEvidence: [
          {
            label: "Fictional loan app permission notice",
            filename: "SIMULATED_loan_app_notification_access.txt",
            content: "[SIMULATED APP NOTICE]\nQuickCash Express — Complete your loan profile\nRequired step: Enable Notification Access to continue.\nReason shown: 'We need to read notifications to verify your identity and confirm your repayment activity.'\nPermission description in Android settings: This app may read all notifications, including contact names, message content and alerts from other applications.\n\nTraining assessment: Notification Access is highly sensitive. The app's explanation does not establish that broad access is necessary or that the provider is trustworthy.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "notification-access-q1",
            question: "What is the safest response to this permission request?",
            options: [
              { id: "a", text: "Do not grant Notification Access. Verify the lender and its privacy practices independently, and use a service that does not demand disproportionate access to private notifications" },
              { id: "b", text: "Grant the permission because every legitimate lending app needs to read all phone notifications" },
              { id: "c", text: "Grant it temporarily and assume the app cannot read notifications after the loan application closes" }
            ],
            correctOptionId: "a",
            explanation: "Notification Access can expose sensitive information from multiple apps. Do not grant broad access just because a service claims it is required. Independently verify the provider and whether the permission is necessary and proportionate."
          }
        ]
      }
    ],
    stages: [
      {
        id: "notifyaccess-1",
        stageKey: "sensitive-permission-request",
        type: "decision",
        title: "The loan app requests Notification Access",
        prompt: "The lending app will not continue unless you enable Notification Access. Android warns that the app may read notifications from other apps. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "notifyaccess-1a",
            optionKey: "refuse-broad-access",
            optionText: "Do not grant the permission. Check the lender's identity and privacy policy independently, and avoid using the app if it requires access that is not clearly necessary.",
            feedback: "Correct. Notification Access can expose private messages and security alerts. A fast loan offer does not justify granting broad access without a clear, proportionate need.",
            consequence: "You avoid exposing notifications from other apps to an unverified lending service.",
            nextStageId: "notifyaccess-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "notifyaccess-1b",
            optionKey: "grant-to-continue",
            optionText: "Enable Notification Access because the app says it cannot approve the loan without it.",
            feedback: "Incorrect. A permission request is not proof of legitimacy or necessity. Broad notification access may expose private conversations and authentication alerts.",
            consequence: "The app may be able to read sensitive notifications from other services.",
            nextStageId: "notifyaccess-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 24
          }
        ]
      },
      {
        id: "notifyaccess-2a",
        stageKey: "verify-lender",
        type: "decision",
        title: "The lender insists the permission is mandatory",
        prompt: "You refuse the permission, and the app says your application will be cancelled unless you enable it. What is the safest next step?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "notifyaccess-2a1",
            optionKey: "exit-and-verify-provider",
            optionText: "Exit the app, research the lender through independent sources and relevant official channels, and consider a reputable alternative that requests only necessary information.",
            feedback: "Correct. Pressure to grant a sensitive permission is a reason to stop and verify, not a reason to comply. Do not rely only on adverts or claims inside the app.",
            consequence: "You avoid a pressured decision and can assess the provider before sharing personal information.",
            nextStageId: "notifyaccess-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "notifyaccess-2a2",
            optionKey: "trust-advert-and-proceed",
            optionText: "Continue because the app was advertised by a popular social media account and has a professional-looking logo.",
            feedback: "Incorrect. Adverts, logos and polished screens do not establish that an app is trustworthy or that its permissions are appropriate.",
            consequence: "You may share sensitive data with a provider whose identity and practices have not been verified.",
            nextStageId: "notifyaccess-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "notifyaccess-2b",
        stageKey: "permission-already-granted",
        type: "decision",
        title: "You already enabled Notification Access",
        prompt: "You granted the permission and then became concerned about what the app can read. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "notifyaccess-2b1",
            optionKey: "revoke-and-review",
            optionText: "Open Android Settings, find Notification Access or Special App Access, revoke the app's access, and review account activity if sensitive codes or messages may have been exposed.",
            feedback: "Correct. Revoke the unnecessary permission promptly. If authentication alerts may have been exposed, review important accounts from a trusted device and change credentials where there is evidence or a credible risk of exposure.",
            consequence: "You stop future notification access and begin checking for possible account exposure.",
            nextStageId: "notifyaccess-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -16
          },
          {
            id: "notifyaccess-2b2",
            optionKey: "assume-temporary",
            optionText: "Leave the permission enabled because the app will automatically stop reading notifications after the loan application.",
            feedback: "Incorrect. Do not assume access expires automatically. Review and revoke permissions yourself when they are no longer justified.",
            consequence: "The app may retain notification access beyond the application process.",
            nextStageId: "notifyaccess-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "notifyaccess-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 8,
        title: "You keep private notifications private",
        prompt: "You refused disproportionate access and chose to verify the lender independently. Continue reviewing sensitive app permissions, avoid sharing one-time codes and private messages, and remove apps you cannot establish as trustworthy.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "notifyaccess-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 82,
        title: "Your notification privacy may be exposed",
        prompt: "The app may have had access to private notifications, including security alerts. Revoke Notification Access in Android settings. From a separate trusted device, review important account sessions and recovery activity, secure accounts if you find suspicious access, and contact relevant providers through official channels. Uninstall the app if it remains untrusted, and remember that revoking access does not erase information it may already have collected.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-phone-cloud-backup-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-backup-account-that-someone-else-can-access",
    title: "Your Phone Backup Is Syncing to an Account You Don't Control",
    summary: "A suspicious app and unfamiliar sign-in activity raise concerns that private phone backups and synced data may be exposed through a compromised cloud account.",
    scenarioBrief: "After installing an unofficial phone-transfer utility, you notice that your Android device is backing up photos, contacts and app data to a cloud account you do not recognise. You also receive a security alert showing a sign-in from an unfamiliar device. The utility's support contact says the account is part of its backup service and asks you to provide your Google password to disconnect it. Your phone contains personal photos, work documents and recovery information for other accounts. You need to determine whether the backup is legitimate and contain possible account exposure without accidentally deleting your only copy of important data.",
    learnerContext: "Advanced Android security • Cloud backup, account compromise and data recovery",
    difficulty: "advanced",
    estimatedMinutes: 9,
    learningObjectives: [
      "Investigate unfamiliar backup destinations and suspicious cloud-account sign-in activity.",
      "Secure a potentially compromised primary account and review active sessions, recovery methods and connected apps.",
      "Preserve important data and avoid destructive backup changes before verifying ownership and recovery options."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-cloud-backup-001",
        promptTitle: "Review the simulated backup and sign-in evidence",
        instructions: "Review the fictional observations. An unfamiliar destination or location can have benign explanations, but the combination of an unrecognised account, an unexpected sign-in and a password request requires careful verification.",
        simulatedEvidence: [
          {
            label: "Fictional backup and security activity",
            filename: "SIMULATED_cloud_backup_alerts.txt",
            content: "[SIMULATED DEVICE AND ACCOUNT OBSERVATIONS]\nPhone utility installed: 'Quick Transfer Pro' from an unofficial download page.\nBackup destination shown: Cloud account not recognised by the device owner.\nSync status: Photos and contacts appear to be included.\nSecurity alert: New sign-in to the primary cloud account from an unfamiliar device.\nMessage from utility support: Requests the user's cloud password to 'disconnect and migrate' the backup.\n\nAssessment: Possible unauthorised account access or misleading backup configuration. Verify account ownership and sign-in activity through the provider's official security page. Never give a password to the utility or its support contact.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "cloud-backup-q1",
            question: "Which response best protects the account while preserving the user's data?",
            options: [
              { id: "a", text: "Use a separate trusted device to access the cloud provider directly, secure the account and review sessions and connected apps, preserve a safe copy of important data, and verify the backup destination before changing or deleting backups" },
              { id: "b", text: "Send the cloud password to the utility's support contact so they can disconnect the backup" },
              { id: "c", text: "Immediately delete every cloud backup and reset the phone without checking whether another safe copy exists" }
            ],
            correctOptionId: "a",
            explanation: "Secure the primary account through the provider's official channel, review unauthorised sessions and connected apps, and preserve important data before making destructive changes. Never disclose passwords to an app or support contact."
          }
        ]
      }
    ],
    stages: [
      {
        id: "cloudbackup-1",
        stageKey: "unfamiliar-backup-account",
        type: "decision",
        title: "Your phone is syncing to an unfamiliar account",
        prompt: "You discover that photos and contacts may be backing up to an account you do not recognise. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "cloudbackup-1a",
            optionKey: "verify-and-secure-cloud-account",
            optionText: "Stop interacting with the utility, use a separate trusted device to visit the cloud provider's official security page, verify the account and review sign-ins, connected devices and third-party app access.",
            feedback: "Correct. Verify the backup and account activity directly with the provider. Do not rely on the utility's explanation or links when the account destination is unfamiliar.",
            consequence: "You begin investigating the backup destination and possible account access through a trusted channel.",
            nextStageId: "cloudbackup-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "cloudbackup-1b",
            optionKey: "share-cloud-password",
            optionText: "Give the utility's support contact your cloud password so they can identify and disconnect the backup account.",
            feedback: "Incorrect. Never disclose your cloud password to an app operator or support contact. This could hand over access to your photos, contacts, backups and other linked services.",
            consequence: "Your primary cloud account and synced data may be exposed to an unverified person.",
            nextStageId: "cloudbackup-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "cloudbackup-2a",
        stageKey: "secure-primary-account",
        type: "decision",
        title: "The provider shows an unfamiliar active session",
        prompt: "The official account security page confirms a sign-in you do not recognise. What should you do next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "cloudbackup-2a1",
            optionKey: "revoke-session-and-strengthen-account",
            optionText: "Follow the provider's account-compromise process, change the password from the trusted device, revoke unfamiliar sessions and connected app access, verify recovery details, and enable a strong second factor.",
            feedback: "Correct. Secure the primary account and remove access you cannot verify. Review recovery methods because an attacker may try to regain access through them.",
            consequence: "You reduce the attacker's ability to access the cloud account and its synced data.",
            nextStageId: "cloudbackup-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "cloudbackup-2a2",
            optionKey: "delete-all-backups-first",
            optionText: "Delete every backup immediately before checking which files are safely stored elsewhere.",
            feedback: "Incorrect. Deleting backups can permanently remove your only copy of important information. Secure the account and establish a safe copy before making destructive changes.",
            consequence: "You may lose important photos, contacts or documents while the account incident remains unresolved.",
            nextStageId: "cloudbackup-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "cloudbackup-2b",
        stageKey: "password-disclosure-risk",
        type: "decision",
        title: "You have already shared the cloud password",
        prompt: "You realise you sent the password to the utility's support contact. What is the most important next action?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "cloudbackup-2b1",
            optionKey: "change-password-through-provider",
            optionText: "From a separate trusted device, access the provider directly, change the exposed password, revoke unfamiliar sessions and connected apps, and review recovery settings and account activity.",
            feedback: "Correct. Treat the password as compromised. Secure the account through the provider's official channel and check for changes that could allow continued access.",
            consequence: "You begin removing the access that may have been granted by the disclosed password.",
            nextStageId: "cloudbackup-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "cloudbackup-2b2",
            optionKey: "wait-for-support",
            optionText: "Wait for the support contact to confirm that the backup has been disconnected before changing anything.",
            feedback: "Incorrect. An unverified contact who requested your password should not control the recovery process. Act directly through the provider.",
            consequence: "The person may retain access while you wait.",
            nextStageId: "cloudbackup-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 22
          }
        ]
      },
      {
        id: "cloudbackup-3a",
        stageKey: "preserve-and-verify-data",
        type: "decision",
        title: "Protect the data before changing backup settings",
        prompt: "You have secured the cloud account. You still need to establish whether your photos and documents have a safe copy. What should you do before removing the unfamiliar backup configuration?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "cloudbackup-3a1",
            optionKey: "verify-safe-copy-first",
            optionText: "Identify the data you need, verify that a separate trusted copy is complete and accessible, preserve relevant security alerts, and only then remove unrecognised backup destinations or uninstall the utility.",
            feedback: "Correct. Verify that important data is safely preserved before changing sync or backup settings. Keep incident evidence while removing untrusted access.",
            consequence: "You protect important files while completing the account and device cleanup.",
            nextStageId: "cloudbackup-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "cloudbackup-3a2",
            optionKey: "wipe-without-check",
            optionText: "Factory-reset the phone immediately and assume the cloud provider will retain every file you need.",
            feedback: "Incorrect. A reset does not guarantee that cloud data is complete or recoverable. Verify a separate copy before destructive actions.",
            consequence: "You risk losing data while leaving the cloud-account incident insufficiently documented.",
            nextStageId: "cloudbackup-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "cloudbackup-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "Your cloud account and backups are under review",
        prompt: "You secured the account through the provider, removed unfamiliar sessions and app access, verified a safe copy of important files and preserved the incident alerts. Review backup destinations regularly, use strong multifactor authentication and install transfer utilities only from trusted sources.",
        isEntry: false,
        stageOrder: 5,
        options: []
      },
      {
        id: "cloudbackup-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 94,
        title: "Cloud data and account access may be compromised",
        prompt: "An unverified app or person may have access to your cloud account or synced data, and important files may be at risk. Secure the account from a separate trusted device through the provider's official recovery process, revoke unknown sessions and app access, verify recovery methods, and contact the provider if you cannot regain control. Preserve security alerts and confirm safe copies before deleting backups or resetting the phone.",
        isEntry: false,
        stageOrder: 6,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-lost-device-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-phone-you-left-behind",
    title: "You Cannot Find Your Phone After Leaving a Bus",
    summary: "A missing phone puts personal data, messaging accounts and payment apps at risk. The learner must use trusted recovery tools and protect linked accounts without exposing credentials.",
    scenarioBrief: "You get home after travelling on a crowded bus in Lagos and realise your Android phone is missing. It contains personal photos, WhatsApp, email, mobile banking apps and saved account sessions. A friend suggests calling a number sent in a social media comment that claims to recover lost phones, while another person says you should share your Google verification code so they can locate it. You need to act quickly, protect your accounts and determine whether the device can be safely located or locked.",
    learnerContext: "Beginner mobile security • Lost-device response and account protection",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Use the device maker's official lost-device service from a trusted device to locate, secure or erase a missing phone.",
      "Protect important accounts and contact the mobile network provider through verified channels when necessary.",
      "Avoid recovery scams, credential requests and sharing one-time verification codes."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-lost-device-001",
        promptTitle: "Review the lost-phone messages",
        instructions: "These are fictional messages received after the phone went missing. Assess whether the contacts and requests are trustworthy before acting.",
        simulatedEvidence: [
          {
            label: "Fictional recovery messages",
            filename: "SIMULATED_lost_phone_messages.txt",
            content: "[SIMULATED MESSAGES]\nSocial media comment: 'I can track any phone. Send your Google email and verification code.'\nUnknown caller: 'Pay a recovery fee first and disable your account security.'\nOfficial account security alert: 'A new device sign-in was attempted. If this was not you, review your account security.'\n\nAssessment: Treat unsolicited recovery offers and requests for passwords or one-time codes as scams. Use the device provider's official lost-device service and account security pages directly.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "lost-device-q1",
            question: "Which action is the safest first response?",
            options: [
              { id: "a", text: "Use a trusted borrowed device to open the manufacturer's or platform provider's official lost-device service, sign in securely and check available locate, secure or lock options" },
              { id: "b", text: "Send the unknown recovery contact your verification code so they can track the phone" },
              { id: "c", text: "Post your phone number, account email and device details publicly and ask strangers to help" }
            ],
            correctOptionId: "a",
            explanation: "Use official recovery tools directly from a trusted device. Never share passwords or one-time codes with strangers claiming they can recover a phone."
          }
        ]
      }
    ],
    stages: [
      {
        id: "lostphone-1",
        stageKey: "missing-phone-first-response",
        type: "decision",
        title: "Your phone is missing",
        prompt: "You have checked your bag and contacted the bus operator, but the phone has not been found. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "lostphone-1a",
            optionKey: "use-official-find-device",
            optionText: "Use a trusted borrowed device to access the official Find Hub or device manufacturer's lost-device service directly, then check whether the phone can be located and remotely secured.",
            feedback: "Correct. Official lost-device services can help locate, secure or erase a device, depending on its settings and connectivity. Access the service directly rather than following links from strangers.",
            consequence: "You begin a controlled recovery process without giving control of your accounts to an unknown person.",
            nextStageId: "lostphone-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "lostphone-1b",
            optionKey: "share-code-with-recovery-agent",
            optionText: "Send your Google verification code to someone online who promises to locate the phone.",
            feedback: "Incorrect. A verification code can allow someone to sign in to your account. A legitimate recovery process does not require you to disclose your one-time code to a stranger.",
            consequence: "Your email and cloud account may be taken over, exposing synced information and account recovery options.",
            nextStageId: "lostphone-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 28
          }
        ]
      },
      {
        id: "lostphone-2a",
        stageKey: "secure-device-and-accounts",
        type: "decision",
        title: "The official service offers security options",
        prompt: "The official service shows the phone's last known location and offers an option to secure or lock it. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "lostphone-2a1",
            optionKey: "secure-device-review-accounts",
            optionText: "Use the official secure or lock option, display only a safe return message if available, then review important account sessions and sign out the missing device where the provider allows it.",
            feedback: "Correct. Locking the device and reviewing account sessions can reduce exposure while you assess whether recovery is possible. Avoid putting sensitive personal details in a lock-screen message.",
            consequence: "The missing phone is harder to access, and you reduce the risk from accounts that remain signed in.",
            nextStageId: "lostphone-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -16
          },
          {
            id: "lostphone-2a2",
            optionKey: "wait-without-securing",
            optionText: "Do nothing until someone finds the phone because the screen lock should be enough.",
            feedback: "Incorrect. A screen lock is important but should not replace available remote security actions or account reviews, especially if notifications or account sessions may expose information.",
            consequence: "The phone and its signed-in accounts remain exposed for longer than necessary.",
            nextStageId: "lostphone-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "lostphone-3a",
        stageKey: "protect-number-and-decide-next-step",
        type: "decision",
        title: "You still cannot recover the phone",
        prompt: "The phone remains missing. It has a SIM card linked to your banking and messaging accounts. What is the best next step?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "lostphone-3a1",
            optionKey: "contact-network-and-preserve-evidence",
            optionText: "Contact your mobile network provider through its verified customer-care channel to suspend or replace the SIM, notify relevant financial providers if needed, preserve security alerts, and consider remote erasure only after weighing recovery and backup implications.",
            feedback: "Correct. Protecting the phone number can help prevent misuse of calls and SMS-based account recovery. Use verified provider channels and consider the consequences before remotely erasing the device.",
            consequence: "You reduce the chance of SIM misuse and keep a record of the incident while deciding whether the device can be recovered.",
            nextStageId: "lostphone-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -14
          },
          {
            id: "lostphone-3a2",
            optionKey: "pay-unverified-recovery-fee",
            optionText: "Pay the unknown recovery agent and give them your account details so they can contact the person holding the phone.",
            feedback: "Incorrect. An unverified recovery agent may be attempting to steal money or account access. Contact your network and service providers through official channels.",
            consequence: "You may lose money and expose additional personal information without recovering the phone.",
            nextStageId: "lostphone-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 24
          }
        ]
      },
      {
        id: "lostphone-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 14,
        title: "Your missing phone is being handled securely",
        prompt: "You used the official lost-device service, secured the phone, reviewed important account sessions and contacted your mobile network through a verified channel. Keep recovery codes private, maintain current backups and report suspected theft to the appropriate authorities. If you later recover the phone, verify its security before using it again.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "lostphone-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 92,
        title: "Your missing phone and accounts may be exposed",
        prompt: "An unknown person may have gained account access or the missing SIM may still be active. Stop communicating with unverified recovery contacts. From a trusted device, secure your primary email and other important accounts through their official providers, revoke unfamiliar sessions, contact your mobile network to suspend or replace the SIM, and alert financial providers if payment accounts may be at risk. Preserve relevant messages and alerts.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-hotspot-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-free-hotspot-that-asks-you-to-install-an-app",
    title: "The Free Wi-Fi Hotspot Wants You to Install a Security App",
    summary: "A public hotspot redirects the learner to a page demanding an unfamiliar security app and personal details before granting access. The learner must avoid malicious downloads and protect sensitive activity on public networks.",
    scenarioBrief: "You are waiting at a bus terminal in Port Harcourt and see a free Wi-Fi network advertised as TERMINAL_FREE_WIFI. After connecting, a sign-in page appears. It says your device must install a special security certificate and a small Android app before internet access can continue. The page also asks for your phone number and email address. A nearby sign claims the network is managed by the terminal, but you cannot confirm who operates it. You need internet access to check an important message, but you do not want to expose your phone or accounts.",
    learnerContext: "Intermediate mobile security • Public Wi-Fi, captive portals and unsafe downloads",
    difficulty: "intermediate",
    estimatedMinutes: 8,
    learningObjectives: [
      "Recognise suspicious public Wi-Fi sign-in pages that request app installations, certificates or excessive personal information.",
      "Verify hotspot ownership through an independent trusted channel before entering details.",
      "Choose safer connectivity options and protect sensitive accounts when using public networks."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-phone-hotspot-001",
        promptTitle: "Inspect the public Wi-Fi sign-in page",
        instructions: "Review the fictional portal details. Public Wi-Fi may use a captive portal, but a request to sideload an app or install an unknown certificate is not a routine requirement for ordinary internet access.",
        simulatedEvidence: [
          {
            label: "Fictional hotspot portal details",
            filename: "SIMULATED_public_hotspot_portal.txt",
            content: "[SIMULATED NETWORK OBSERVATIONS]\nWi-Fi SSID: TERMINAL_FREE_WIFI\nOperator: Not independently verified\nPortal address: terminal-free-access.example (fictional)\nRequest 1: Enter phone number and email address.\nRequest 2: Download 'WiFi Security Helper.apk' from the portal.\nRequest 3: Install a certificate described only as 'required for secure browsing'.\nNo official terminal notice or staff confirmation is available.\n\nAssessment: The network operator and portal are unverified. The APK and certificate request are significant warning signs. Do not install either item or enter sensitive information until the service is independently verified.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "hotspot-q1",
            question: "What is the safest response to this hotspot portal?",
            options: [
              { id: "a", text: "Disconnect, avoid installing the APK or certificate, and verify the network with terminal staff using an independent trusted channel" },
              { id: "b", text: "Install the app because the portal says it is required for security" },
              { id: "c", text: "Enter your email, phone number and banking details first, then decide whether the portal is genuine" }
            ],
            correctOptionId: "a",
            explanation: "A captive portal may request limited access information, but an unverified hotspot should not be trusted to install apps or certificates. Verify the operator independently and use a safer connection if uncertain."
          }
        ]
      }
    ],
    stages: [
      {
        id: "hotspot-1",
        stageKey: "unverified-hotspot",
        type: "decision",
        title: "The public Wi-Fi asks you to install an app",
        prompt: "The portal says you must download an Android security helper before you can browse. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "hotspot-1a",
            optionKey: "disconnect-and-verify-network",
            optionText: "Disconnect from the network, do not install the APK or certificate, and independently ask terminal staff whether this is their official Wi-Fi service.",
            feedback: "Correct. An unknown app or certificate can create serious device and privacy risks. Verify the network operator independently before proceeding.",
            consequence: "You avoid granting an unverified network software access or certificate trust on your phone.",
            nextStageId: "hotspot-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -14
          },
          {
            id: "hotspot-1b",
            optionKey: "install-required-helper",
            optionText: "Install the APK because the portal claims it is needed to secure the connection.",
            feedback: "Incorrect. A public hotspot should not be trusted to make you sideload an unknown application. The app could contain spyware or other malicious functionality.",
            consequence: "The unknown app may gain access to device data or request further permissions.",
            nextStageId: "hotspot-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 28
          }
        ]
      },
      {
        id: "hotspot-2a",
        stageKey: "verify-hotspot-operator",
        type: "decision",
        title: "The terminal staff cannot confirm the network",
        prompt: "A staff member says they do not know who operates TERMINAL_FREE_WIFI. You still need to check an important message. What is the safer choice?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "hotspot-2a1",
            optionKey: "use-mobile-data-or-verified-network",
            optionText: "Avoid the unverified hotspot and use your mobile data or another network whose operator you have independently confirmed.",
            feedback: "Correct. If the network cannot be verified, do not rely on its portal. A trusted mobile connection is a safer option for important account activity.",
            consequence: "You avoid sending account activity through a network with an unknown operator.",
            nextStageId: "hotspot-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "hotspot-2a2",
            optionKey: "trust-network-name",
            optionText: "Reconnect because the Wi-Fi name includes the terminal's name, which proves it is official.",
            feedback: "Incorrect. Network names can be copied easily. An SSID alone does not prove who operates a hotspot.",
            consequence: "You may connect to a malicious or impersonated access point.",
            nextStageId: "hotspot-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "hotspot-3a",
        stageKey: "protect-sensitive-activity",
        type: "decision",
        title: "You are now using a trusted connection",
        prompt: "You have switched to mobile data. What should you remember when checking sensitive accounts away from home?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "hotspot-3a1",
            optionKey: "use-secure-apps-and-mfa",
            optionText: "Use official apps or correctly verified HTTPS websites, keep the phone updated, use multifactor authentication, and never approve unexpected sign-in prompts.",
            feedback: "Correct. A trusted connection reduces exposure to rogue hotspots, while secure apps, HTTPS and multifactor authentication provide additional protection. HTTPS does not make a malicious website trustworthy by itself.",
            consequence: "You check the message while applying layered protection to your accounts and device.",
            nextStageId: "hotspot-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "hotspot-3a2",
            optionKey: "ignore-site-and-app-warnings",
            optionText: "Ignore browser and app warnings as long as the page loads and displays a padlock icon.",
            feedback: "Incorrect. A padlock indicates an encrypted connection to that site, not that the site or its operator is legitimate. Do not ignore warnings or trust unfamiliar links.",
            consequence: "You may disclose information to a convincing but malicious website.",
            nextStageId: "hotspot-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "hotspot-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You avoided an untrusted public hotspot",
        prompt: "You refused the unknown APK and certificate, independently checked the network operator, and used a trusted connection instead. Remember that public Wi-Fi names can be imitated. Avoid sensitive activity on networks you cannot verify, keep your phone updated and never install software just to gain access to a hotspot.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "hotspot-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 93,
        title: "Your phone or information may be exposed",
        prompt: "You may have connected to an impersonated hotspot, installed untrusted software or disclosed information through a suspicious portal. Disconnect from the network. If you installed the APK or certificate, review installed apps, certificates and granted permissions, remove untrusted items where safe, and run the device's built-in security checks. If you entered account credentials, change them through official services from a trusted connection and review account sessions.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-remote-access-video-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-video-app-that-wants-remote-access-to-your-phone",
    title: "The Video App Wants Remote Access to Your Phone",
    summary: "A video-streaming app requests VPN, location, Accessibility and screen-sharing permissions that could expose activity and allow powerful interaction with the device. The learner must identify the combined risk and contain access safely.",
    scenarioBrief: "You find a video app called StreamMax Ultra through a link shared in a social media group. It promises free access to premium films. After installation, it asks you to enable an Android VPN connection, grant continuous location access and turn on an Accessibility service described as 'Smart Viewing Assistant'. It then asks you to approve screen capture so its support team can optimise playback remotely. The app says all permissions are mandatory. You notice that the Accessibility service could read and interact with on-screen content, while the VPN and location requests appear unrelated to simply watching videos. Your phone contains banking apps, private messages and saved accounts. You need to determine what each permission could expose and prevent an untrusted app from controlling or monitoring your phone.",
    learnerContext: "Advanced Android security • VPN profiles, location tracking, Accessibility abuse and remote screen access",
    difficulty: "advanced",
    estimatedMinutes: 10,
    learningObjectives: [
      "Distinguish VPN and location permissions from Android capabilities that can expose or control the device interface.",
      "Assess the combined risk of Accessibility services, screen capture and remote-support features requested by an untrusted app.",
      "Revoke dangerous access, contain possible account exposure and remove suspicious software using trusted device settings."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-phone-remote-access-001",
        promptTitle: "Inspect the video's permission and service requests",
        instructions: "Review the fictional permission summary. A VPN connection can route device traffic through a provider's server, but it does not by itself grant remote control of the screen. Location permission can reveal device location. Android Accessibility access and screen capture are separate, highly sensitive capabilities that can expose or interact with on-screen activity.",
        simulatedEvidence: [
          {
            label: "Fictional Android permission and service summary",
            filename: "SIMULATED_streammax_permission_audit.txt",
            content: "[SIMULATED APP AUDIT]\nApp: StreamMax Ultra (installed from a social media download link)\nDeclared purpose: Video streaming\nRequested VPN: Create a VPN connection and route device traffic through the app's service.\nLocation: Allow location access while using the app; app also requests background location.\nAccessibility service: 'Smart Viewing Assistant' requests permission to observe interface content and perform actions on the user's behalf.\nScreen capture: App asks the user to approve screen sharing for remote playback support.\nSupport message: 'All permissions are compulsory. Keep Accessibility enabled so our agents can fix playback problems.'\n\nAssessment: These permissions are disproportionate to ordinary video playback. VPN access may expose traffic metadata and, depending on configuration and encryption, traffic contents; location can reveal movements; Accessibility and screen capture can expose sensitive on-screen information and may enable interaction or remote assistance. Do not approve the requests merely to watch a video.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "remote-video-q1",
            question: "Which combination of capabilities creates the clearest risk of remote observation or interaction with the phone?",
            options: [
              { id: "a", text: "The app's Accessibility service together with user-approved screen capture or remote-support functionality; the VPN and location permissions add separate privacy and monitoring risks" },
              { id: "b", text: "The VPN permission alone, because every VPN automatically gives its operator full remote control of the phone" },
              { id: "c", text: "The location permission alone, because location access automatically allows an app to read and tap every app on the screen" }
            ],
            correctOptionId: "a",
            explanation: "VPN and location access are sensitive but do not automatically grant full device control. Accessibility can allow an enabled service to observe interface content and perform actions, while screen capture can expose what is displayed. Together with remote-support features, these create a serious risk."
          }
        ]
      }
    ],
    stages: [
      {
        id: "remotevideo-1",
        stageKey: "excessive-permission-request",
        type: "decision",
        title: "A video app demands powerful permissions",
        prompt: "StreamMax Ultra says you must enable its VPN, background location, Accessibility service and screen capture before watching a film. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "remotevideo-1a",
            optionKey: "refuse-and-investigate-permissions",
            optionText: "Do not grant the permissions. Close the app and verify its developer, source and privacy information independently; ordinary video playback should not require remote-control access to your phone.",
            feedback: "Correct. The app's requests are disproportionate to its stated purpose. Do not enable powerful services simply because an app labels them mandatory.",
            consequence: "You prevent an untrusted app from gaining access to network routing, location, screen content or device interaction.",
            nextStageId: "remotevideo-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "remotevideo-1b",
            optionKey: "grant-all-permissions",
            optionText: "Approve every permission because the app promises free premium video and says the permissions are needed for smooth playback.",
            feedback: "Incorrect. The combination of VPN, background location, Accessibility and screen capture gives the app far more access than a video player normally needs.",
            consequence: "The app may route traffic, track location, observe sensitive screen content or interact with the device through its enabled services.",
            nextStageId: "remotevideo-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 32
          }
        ]
      },
      {
        id: "remotevideo-2a",
        stageKey: "distinguish-permission-capabilities",
        type: "decision",
        title: "You inspect what the permissions actually do",
        prompt: "A friend argues that the VPN permission alone means the app can remotely control every action on your phone. Which assessment is technically accurate?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "remotevideo-2a1",
            optionKey: "separate-vpn-location-accessibility",
            optionText: "Understand that VPN access can route device traffic and location access can reveal whereabouts, but Accessibility and screen capture are separate capabilities that can expose or interact with the screen.",
            feedback: "Correct. Do not confuse these permissions. A VPN does not automatically provide remote control, but the app's combined requests—especially Accessibility and screen capture—are highly concerning.",
            consequence: "You can assess the real capabilities instead of relying on misleading permission descriptions.",
            nextStageId: "remotevideo-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -8
          },
          {
            id: "remotevideo-2a2",
            optionKey: "assume-vpn-means-total-control",
            optionText: "Assume the VPN permission itself gives full control, so there is no need to inspect the other permissions or services.",
            feedback: "Incorrect. VPN access and remote interaction are different capabilities. You must inspect Accessibility, screen capture and any remote-support service separately.",
            consequence: "You overlook the specific settings that could allow the app to observe or interact with the phone's interface.",
            nextStageId: "remotevideo-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 14
          }
        ]
      },
      {
        id: "remotevideo-2b",
        stageKey: "permissions-already-granted",
        type: "decision",
        title: "You have already enabled the app's services",
        prompt: "You approved the requests. The app now shows an active VPN key icon and its Accessibility service is enabled. What should you do first?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "remotevideo-2b1",
            optionKey: "contain-active-access",
            optionText: "Use Android Settings directly to turn off the app's Accessibility service, stop its screen sharing or casting session, disconnect its VPN profile, and revoke its location access. Do not follow instructions inside the app.",
            feedback: "Correct. Remove the active capabilities through trusted system settings. The exact menu names vary by Android version and device manufacturer.",
            consequence: "You interrupt the app's ability to use the enabled services while preparing to remove the untrusted app.",
            nextStageId: "remotevideo-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -22
          },
          {
            id: "remotevideo-2b2",
            optionKey: "ask-app-agent-to-disable-access",
            optionText: "Keep the services enabled and let the app's remote support agent connect to your phone to remove them for you.",
            feedback: "Incorrect. Giving the same untrusted app or its agent continued remote access does not safely resolve the problem. Revoke access yourself through Android Settings.",
            consequence: "The app or its operator may continue observing or interacting with the device.",
            nextStageId: "remotevideo-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 26
          }
        ]
      },
      {
        id: "remotevideo-3a",
        stageKey: "remove-app-and-secure-accounts",
        type: "decision",
        title: "The app's special access has been revoked",
        prompt: "You have disabled its Accessibility service and screen sharing, disconnected the VPN and removed location access. What is the best next step?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "remotevideo-3a1",
            optionKey: "uninstall-and-review-account-security",
            optionText: "Uninstall the untrusted app, check for other unfamiliar apps or special access it may have enabled, run the device's built-in security scan, and review important account sessions from a trusted device. Change credentials if you suspect they were exposed.",
            feedback: "Correct. Removing the app and checking for persistence or other access helps complete containment. Review sensitive accounts because screen content may have been exposed while the services were active.",
            consequence: "You remove the suspicious app, check for remaining access and reduce the risk of continued account compromise.",
            nextStageId: "remotevideo-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "remotevideo-3a2",
            optionKey: "keep-app-for-video",
            optionText: "Leave the app installed because disabling one or two permissions should make it safe to use for streaming.",
            feedback: "Incorrect. The app came from an unverified source and requested disproportionate privileges. Do not keep using it simply because some permissions have been revoked.",
            consequence: "The app may request access again or retain other permissions and components you have not identified.",
            nextStageId: "remotevideo-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "remotevideo-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 10,
        title: "You have stopped the app's access to your phone",
        prompt: "You refused excessive permissions or revoked them through Android Settings, removed the untrusted app and reviewed account security. Remember: a video player does not need remote-control access to your phone. Treat requests for Accessibility, screen capture, background location or a VPN profile as high-risk unless the app has a clear, independently verified reason for each one.",
        isEntry: false,
        stageOrder: 5,
        options: []
      },
      {
        id: "remotevideo-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 96,
        title: "Your phone activity may have been exposed",
        prompt: "The untrusted app may have routed network traffic, collected location information, observed screen content or interacted with the device through Accessibility and remote-support features. From Android Settings, disable its Accessibility service, stop screen sharing, disconnect its VPN profile and revoke location access. Uninstall the app, check for unfamiliar apps and special access, and run the device's built-in security checks. From a separate trusted device, review important account sessions and change credentials if they may have been exposed. Seek trusted technical assistance if the app cannot be removed or access keeps returning.",
        isEntry: false,
        stageOrder: 6,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-adware-wallpaper-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-wallpaper-app-that-fills-your-phone-with-ads",
    title: "The Wallpaper App That Fills Your Phone With Ads",
    summary: "After installing a free wallpaper app, the learner sees intrusive pop-ups even outside the app and notices unusual battery and data use. They must identify possible adware and remove it safely.",
    scenarioBrief: "You install a free wallpaper app after seeing an attractive advert in a social media group. At first it works normally. Later, full-screen adverts begin appearing while you are using WhatsApp and browsing other apps. Your phone's battery drains faster and mobile data usage rises. A pop-up claims your phone is infected and offers a 'cleaner' download. You are unsure whether the adverts are ordinary app advertising or a sign that something unwanted is running in the background. You need to investigate without installing another suspicious app or tapping the pop-ups.",
    learnerContext: "Beginner Android security • Adware, intrusive pop-ups and safe app removal",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise signs of intrusive adware, including adverts appearing outside the app that introduced them.",
      "Use Android settings to review recently installed apps and identify unusual battery or data use.",
      "Remove suspicious apps safely and avoid fake infection warnings and cleaner-download traps."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-phone-adware-001",
        promptTitle: "Review the unusual phone behaviour",
        instructions: "Consider the timing of the pop-ups and the phone's battery and data usage. A single advert inside a free app may be normal, but persistent full-screen adverts outside the app and sudden resource use deserve investigation.",
        simulatedEvidence: [
          {
            label: "Fictional Android usage observations",
            filename: "SIMULATED_wallpaper_app_activity.txt",
            content: "[SIMULATED DEVICE OBSERVATIONS]\nRecently installed: 'HD Wallpaper Paradise' from a social media download link.\nBehaviour: Full-screen adverts appear while WhatsApp and the browser are open.\nBattery: The wallpaper app shows unusually high background battery use.\nMobile data: The app has used significantly more background data than expected.\nPop-up message: 'Your phone has 7 viruses. Install Super Cleaner now.'\n\nAssessment: The pattern may indicate intrusive advertising software or an untrusted app. Do not tap the warning or install its recommended cleaner. Review the app through Android Settings and remove it if untrusted.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "adware-q1",
            question: "Which observation most strongly suggests the app may be behaving like adware?",
            options: [
              { id: "a", text: "Full-screen adverts appear over unrelated apps after the wallpaper app was installed, alongside unusual background battery and data use" },
              { id: "b", text: "A wallpaper preview displays an advert while you are browsing wallpapers inside the app" },
              { id: "c", text: "The phone asks whether you want to change the wallpaper" }
            ],
            correctOptionId: "a",
            explanation: "Advertising inside a free app can be expected, but intrusive adverts appearing over unrelated apps and unusual background activity are warning signs. Investigate the recently installed app rather than trusting the pop-up's cleaner offer."
          }
        ]
      }
    ],
    stages: [
      {
        id: "adware-1",
        stageKey: "intrusive-advertisements",
        type: "decision",
        title: "Adverts appear even when the wallpaper app is closed",
        prompt: "You notice full-screen adverts appearing while you are using other apps. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "adware-1a",
            optionKey: "investigate-recent-install",
            optionText: "Avoid tapping the adverts, open Android Settings and review recently installed apps and their battery or data usage to identify what changed.",
            feedback: "Correct. Check the device itself rather than following links in the pop-ups. The timing and background usage can help identify the app responsible.",
            consequence: "You begin investigating the likely source without exposing yourself to another download or scam.",
            nextStageId: "adware-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "adware-1b",
            optionKey: "install-pop-up-cleaner",
            optionText: "Tap the warning and install the cleaner it recommends because it says your phone has viruses.",
            feedback: "Incorrect. Fake infection warnings commonly use fear to persuade people to install more unwanted software or disclose information.",
            consequence: "You may install another untrusted app and make the problem worse.",
            nextStageId: "adware-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 24
          }
        ]
      },
      {
        id: "adware-2a",
        stageKey: "identify-suspicious-app",
        type: "decision",
        title: "The wallpaper app is using unusual resources",
        prompt: "Android Settings shows that HD Wallpaper Paradise was installed shortly before the pop-ups began and is using substantial background data. What is the safest next step?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "adware-2a1",
            optionKey: "uninstall-suspicious-wallpaper-app",
            optionText: "Uninstall the wallpaper app through Android Settings or the official app manager, then check whether the pop-ups stop.",
            feedback: "Correct. Remove the likely source using the phone's trusted settings. Do not use links or uninstall instructions supplied by the pop-up itself.",
            consequence: "You remove the suspicious app and can observe whether normal phone behaviour returns.",
            nextStageId: "adware-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -16
          },
          {
            id: "adware-2a2",
            optionKey: "ignore-background-activity",
            optionText: "Keep the app because it is only a wallpaper app and adverts cannot affect other parts of the phone.",
            feedback: "Incorrect. An app that displays intrusive adverts outside its own interface may be abusing permissions or using unwanted background behaviour.",
            consequence: "The intrusive activity and unexpected data or battery use may continue.",
            nextStageId: "adware-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "adware-3a",
        stageKey: "check-device-and-prevent-reinstallation",
        type: "decision",
        title: "The pop-ups have stopped",
        prompt: "After uninstalling the wallpaper app, the adverts disappear. What should you do to reduce the chance of the problem returning?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "adware-3a1",
            optionKey: "run-built-in-check-and-review-source",
            optionText: "Run the phone's built-in security scan, review other recently installed apps, update Android and install future apps only from trusted official stores after checking the developer and reviews.",
            feedback: "Correct. A built-in security check and a review of recent installs help identify other unwanted apps. Official stores reduce risk but do not guarantee every app is safe, so still check the developer and requested access.",
            consequence: "You complete a basic device check and improve your app-installation habits.",
            nextStageId: "adware-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "adware-3a2",
            optionKey: "install-another-cleaner",
            optionText: "Install a different cleaner from an advert to make sure the phone is protected.",
            feedback: "Incorrect. Do not respond to scare messages by downloading another unknown app. Use built-in security features or a reputable security provider obtained through its official channel.",
            consequence: "You may introduce another unwanted application instead of resolving the cause.",
            nextStageId: "adware-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 16
          }
        ]
      },
      {
        id: "adware-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 10,
        title: "You removed the source of the intrusive adverts",
        prompt: "You checked recent app activity, identified the suspicious wallpaper app, removed it through Android Settings and ran a built-in security check. Be cautious with free apps promoted through unknown links. Review developer details, recent reviews, requested permissions and unusual battery or data use when an app behaves unexpectedly.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "adware-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 90,
        title: "Unwanted software may still be affecting your phone",
        prompt: "You may have installed additional unwanted software or allowed intrusive activity to continue. Stop tapping the pop-ups. Use Android Settings to review recently installed apps, battery and data usage, remove unfamiliar apps, and check for unusual permissions or display-over-other-apps access. Run the device's built-in security scan and update the phone. If the pop-ups continue or an app cannot be removed, seek trusted technical assistance before resetting the device.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-keyboard-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-free-keyboard-that-wants-full-access",
    title: "The Free Keyboard Wants to Read What You Type",
    summary: "A flashy third-party keyboard requests broad access and network connectivity. The learner must assess the privacy implications of typing passwords, messages and payment details through an untrusted keyboard.",
    scenarioBrief: "You see an advert for a free Android keyboard called FancyKeys Pro. It promises colourful themes, emojis and faster typing. After installing it, the app asks you to select it as your default keyboard and approve a warning that the keyboard may collect text you type, including personal data. Its setup page also asks you to enable full network access so it can download themes and sync your preferences. You regularly type email passwords, private WhatsApp messages and banking information on your phone. The app's developer is unfamiliar, and you cannot find a clear privacy policy. You need to decide whether the convenience is worth the access and how to protect information if you have already enabled it.",
    learnerContext: "Intermediate Android security • Third-party keyboards, input privacy and sensitive data",
    difficulty: "intermediate",
    estimatedMinutes: 8,
    learningObjectives: [
      "Understand why third-party keyboards can potentially process sensitive text entered through them.",
      "Assess developer trustworthiness, privacy disclosures and access requests before selecting a keyboard as the default input method.",
      "Replace an untrusted keyboard, review potential account exposure and use a trusted input method for sensitive activity."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-phone-keyboard-001",
        promptTitle: "Review the keyboard's access and privacy warning",
        instructions: "Read the fictional Android warning carefully. A keyboard necessarily processes the text you type so it can provide input. The privacy risk depends on the keyboard's design, permissions, network behaviour and trustworthiness. Do not assume every third-party keyboard is malicious, but do not ignore a warning about sensitive input.",
        simulatedEvidence: [
          {
            label: "Fictional keyboard setup notice",
            filename: "SIMULATED_fancykeys_access_notice.txt",
            content: "[SIMULATED APP DETAILS]\nApp: FancyKeys Pro\nSource: Link in an unfamiliar social media advert\nDeveloper: Not independently verified\nRequested role: Set as default keyboard / input method\nSystem warning: This input method may be able to collect all text you type, including personal data such as passwords and credit card numbers.\nNetwork request: Allow the app to communicate with its servers to download themes and sync preferences.\nPrivacy information: No clear explanation of what typed data is collected, stored or transmitted.\n\nAssessment: A keyboard can process text entered through it. An unverified developer and unclear data-handling practices make this a high privacy risk. Do not enable it until its source, developer and privacy practices are independently verified.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "keyboard-q1",
            question: "Why is selecting an untrusted keyboard as the default input method especially risky?",
            options: [
              { id: "a", text: "Because the keyboard handles text entered into apps and could expose sensitive information depending on its design and data practices" },
              { id: "b", text: "Because every keyboard automatically has permission to control the phone's camera and microphone" },
              { id: "c", text: "Because changing a keyboard always deletes the phone's saved passwords" }
            ],
            correctOptionId: "a",
            explanation: "A keyboard processes the characters you enter. A malicious or poorly designed keyboard could collect or transmit sensitive text. This does not mean every third-party keyboard is malicious; trust, source and privacy practices matter."
          }
        ]
      }
    ],
    stages: [
      {
        id: "keyboard-1",
        stageKey: "default-keyboard-request",
        type: "decision",
        title: "The new keyboard asks to become your default",
        prompt: "Android warns that the keyboard may collect text you type, including personal data. The developer is unfamiliar and the privacy policy is unclear. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "keyboard-1a",
            optionKey: "decline-and-verify-keyboard",
            optionText: "Do not select it as your default. Verify the developer and privacy practices independently, and use a trusted keyboard already available on your phone unless the new one can be properly assessed.",
            feedback: "Correct. A keyboard handles text across apps, so its developer and data practices deserve careful scrutiny before you grant it the default input role.",
            consequence: "You avoid routing private messages, passwords and other sensitive text through an unverified input method.",
            nextStageId: "keyboard-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -14
          },
          {
            id: "keyboard-1b",
            optionKey: "enable-without-checking",
            optionText: "Make it the default immediately because the warning is standard for all keyboards and the themes look attractive.",
            feedback: "Incorrect. A system warning may be standard, but it describes a real capability. You should assess the keyboard's trustworthiness before allowing it to process everything you type.",
            consequence: "The unverified keyboard may process sensitive text entered in messaging, email and financial apps.",
            nextStageId: "keyboard-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "keyboard-2a",
        stageKey: "network-access-and-privacy",
        type: "decision",
        title: "The keyboard also wants network access",
        prompt: "The app says it needs internet access to download themes and sync preferences, but it does not explain whether typed data leaves your phone. What is the best decision?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "keyboard-2a1",
            optionKey: "require-clear-data-practices",
            optionText: "Do not enable the unverified keyboard. Choose an established keyboard from a trusted source with clear privacy information, and review its settings and data practices before use.",
            feedback: "Correct. Network access can be legitimate for some keyboard features, but unclear handling of typed data is not a risk you should accept from an unknown developer.",
            consequence: "You choose an input method whose source and privacy practices can be assessed.",
            nextStageId: "keyboard-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "keyboard-2a2",
            optionKey: "assume-network-is-only-for-themes",
            optionText: "Allow network access because the developer says it is only for themes, without checking what data the keyboard sends.",
            feedback: "Incorrect. The developer's claim is not enough when its identity and privacy practices cannot be verified. Network connectivity creates a potential path for data transmission.",
            consequence: "Sensitive text processed by the keyboard could potentially be sent to an untrusted service.",
            nextStageId: "keyboard-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "keyboard-3a",
        stageKey: "already-enabled-keyboard",
        type: "decision",
        title: "You discover you already enabled the keyboard",
        prompt: "You remember selecting FancyKeys Pro as your default yesterday and using it to type messages and sign in to accounts. What should you do now?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "keyboard-3a1",
            optionKey: "switch-keyboard-and-review-accounts",
            optionText: "Use Android Settings to switch back to a trusted keyboard, then disable and uninstall FancyKeys Pro. From a trusted device or trusted input method, review important account activity and change credentials if you suspect they were exposed.",
            feedback: "Correct. Stop using the untrusted input method first, remove it through system settings and consider the accounts where sensitive information was typed while it was active.",
            consequence: "You stop routing new text through the suspicious keyboard and begin checking for possible account exposure.",
            nextStageId: "keyboard-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -18
          },
          {
            id: "keyboard-3a2",
            optionKey: "keep-keyboard-for-convenience",
            optionText: "Keep using it but avoid typing your bank password for a few days, because messages and email are not sensitive.",
            feedback: "Incorrect. Private messages, email content, recovery details and personal information are also sensitive. Continuing to use an untrusted keyboard leaves the exposure unresolved.",
            consequence: "The app may continue processing private text entered across different applications.",
            nextStageId: "keyboard-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 22
          }
        ]
      },
      {
        id: "keyboard-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "Your typing is back under a trusted input method",
        prompt: "You declined or removed the unverified keyboard, selected a trusted input method and reviewed important account activity. Use caution with keyboard apps promoted through unknown links. Check the developer, source, privacy disclosures and requested access before making any keyboard your default.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "keyboard-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 93,
        title: "Sensitive text may have been exposed",
        prompt: "An untrusted keyboard may have processed private messages, passwords or other sensitive text. Stop using it. Switch to a trusted keyboard through Android Settings, disable and uninstall the suspicious app, and review important accounts for unusual activity. Change passwords from a trusted device or input method if they may have been exposed, prioritising your primary email and financial accounts. Enable multifactor authentication and never share verification codes with anyone.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-wireless-debugging-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-unknown-computer-paired-through-wireless-debugging",
    title: "An Unknown Computer Is Still Paired With Your Phone",
    summary: "A developer previously enabled Android Wireless debugging and paired with an unfamiliar computer. The learner must investigate persistent ADB trust, revoke unknown pairings and close the exposure safely.",
    scenarioBrief: "You took your Android phone to a repair kiosk to have an app problem fixed. The technician asked you to enable Developer options and Wireless debugging, then paired the phone with a computer using a pairing code. You did not recognise the computer's name, but the technician said it was required. Days later, you notice Wireless debugging is still enabled and Android shows a previously paired workstation you do not own. You also see an unfamiliar prompt asking whether to allow a debugging connection. Your phone contains private messages, banking apps and work information. You need to determine what the pairing means, remove untrusted debugging access and check whether the device may have been exposed.",
    learnerContext: "Advanced Android security • Wireless ADB, debugging trust and device access containment",
    difficulty: "advanced",
    estimatedMinutes: 10,
    learningObjectives: [
      "Explain how Android Wireless debugging and ADB pairing can authorise a trusted computer to communicate with a device.",
      "Identify unfamiliar paired debugging devices and distinguish them from ordinary Bluetooth pairings.",
      "Revoke unknown debugging authorisations, disable unnecessary developer access and investigate possible device compromise."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-wireless-debugging-001",
        promptTitle: "Inspect the Wireless debugging status",
        instructions: "Review the fictional Android settings and connection record. A paired ADB workstation is not the same as a Bluetooth device. Wireless debugging can allow an authorised computer to communicate with the phone over a network while the feature is enabled. Pairing should only be approved for a computer you control and trust.",
        simulatedEvidence: [
          {
            label: "Fictional Android debugging status",
            filename: "SIMULATED_wireless_adb_status.txt",
            content: "[SIMULATED DEVICE SETTINGS]\nDeveloper options: Enabled\nWireless debugging: ON\nPreviously paired device: WORKSTATION-7F2A (not recognised by owner)\nPairing history: Added during visit to third-party repair kiosk\nCurrent network: Public workshop Wi-Fi\nNew prompt: 'Allow debugging connection from 192.0.2.45?'\nTechnician message: 'Leave wireless debugging on; we may need to connect again.'\n\nAssessment: The owner does not recognise the paired workstation and has no reason to leave wireless debugging enabled. Do not approve the new connection. Revoke unknown pairings and disable Wireless debugging through Android Developer options. Review the device for unexpected changes or apps.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "wireless-debug-q1",
            question: "What does the unfamiliar ADB pairing indicate?",
            options: [
              { id: "a", text: "A computer was authorised to communicate with the phone through Android Debug Bridge while the relevant debugging service is available" },
              { id: "b", text: "A nearby Bluetooth device has merely discovered the phone and cannot interact with it" },
              { id: "c", text: "The phone has automatically installed an operating-system update from the repair kiosk" }
            ],
            correctOptionId: "a",
            explanation: "ADB pairing establishes trust between the phone and a computer for debugging communication. It is distinct from Bluetooth pairing and should only be granted to a trusted computer under the owner's control."
          }
        ]
      }
    ],
    stages: [
      {
        id: "wirelessdebug-1",
        stageKey: "unknown-adb-pairing",
        type: "decision",
        title: "You find an unfamiliar paired workstation",
        prompt: "Wireless debugging is still enabled, and Android lists a workstation you do not own. A new debugging connection request appears. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "wirelessdebug-1a",
            optionKey: "deny-and-revoke-unknown-pairing",
            optionText: "Deny the new connection. In Developer options, review paired devices, revoke the unfamiliar workstation and turn off Wireless debugging.",
            feedback: "Correct. Never approve an unknown debugging connection. Revoke the pairing and disable the feature when you do not actively need it.",
            consequence: "You stop the unknown workstation from receiving a new authorised debugging session and remove its stored trust.",
            nextStageId: "wirelessdebug-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "wirelessdebug-1b",
            optionKey: "approve-unknown-debugger",
            optionText: "Approve the connection because the technician may still need to access the phone remotely.",
            feedback: "Incorrect. You do not recognise or control the workstation, and there is no verified reason to grant it continued access.",
            consequence: "The unfamiliar computer may gain an authorised ADB communication channel to your phone.",
            nextStageId: "wirelessdebug-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "wirelessdebug-2a",
        stageKey: "review-debugging-and-developer-settings",
        type: "decision",
        title: "The unfamiliar pairing has been revoked",
        prompt: "You have removed the unknown workstation. You do not develop Android apps and have no current need for debugging. What should you do next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "wirelessdebug-2a1",
            optionKey: "disable-developer-debugging",
            optionText: "Keep Wireless debugging off and disable Developer options if you do not need them. Review any USB debugging authorisations as well, and only re-enable debugging temporarily for a trusted computer you control.",
            feedback: "Correct. Remove unnecessary debugging exposure and check related authorisations. If debugging is genuinely needed later, use it only with a trusted computer and disable it afterward.",
            consequence: "You reduce the chance of an old or unknown debugging authorisation being reused.",
            nextStageId: "wirelessdebug-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "wirelessdebug-2a2",
            optionKey: "leave-developer-options-on",
            optionText: "Leave Wireless debugging enabled because the unknown pairing has been removed and the feature is harmless when idle.",
            feedback: "Incorrect. Leaving a powerful debugging feature enabled unnecessarily increases the attack surface, especially on networks you do not control.",
            consequence: "The phone remains more exposed to accidental or unauthorised debugging authorisation attempts.",
            nextStageId: "wirelessdebug-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "wirelessdebug-3a",
        stageKey: "check-for-unexpected-changes",
        type: "decision",
        title: "You need to assess what happened at the repair kiosk",
        prompt: "You do not know what the workstation did while it was paired. What is the most responsible next step?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "wirelessdebug-3a1",
            optionKey: "review-device-and-account-security",
            optionText: "Review recently installed apps, sensitive permissions and device security alerts; run a built-in security scan; preserve relevant messages or repair records; and review important account sessions from a trusted device if suspicious access is found.",
            feedback: "Correct. Pairing alone does not prove that data was stolen, but it warrants a proportionate review of device changes and account activity. Preserve evidence and escalate if you find signs of compromise.",
            consequence: "You investigate possible misuse without assuming that every paired session resulted in an attack.",
            nextStageId: "wirelessdebug-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "wirelessdebug-3a2",
            optionKey: "ignore-all-activity",
            optionText: "Assume nothing happened because the phone still works normally, and delete the repair messages.",
            feedback: "Incorrect. Normal operation does not establish that no sensitive actions occurred. Keep relevant records and review the device and account activity.",
            consequence: "Potential evidence of unauthorised access may be lost, and suspicious changes may remain undetected.",
            nextStageId: "wirelessdebug-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "wirelessdebug-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "Untrusted debugging access has been removed",
        prompt: "You denied the unknown connection, revoked the unfamiliar ADB pairing, disabled Wireless debugging and reviewed the device for unexpected changes. Debugging tools are powerful maintenance features, not ordinary phone-sharing features. Only pair with a computer you control, and turn debugging off when the task is complete.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "wirelessdebug-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 96,
        title: "Your phone may have been exposed to an untrusted computer",
        prompt: "An unknown workstation may have been authorised to communicate with your phone. Deny pending requests, revoke unfamiliar ADB pairings and disable Wireless debugging and unnecessary Developer options. Review USB debugging authorisations, installed apps, permissions and security alerts. From a separate trusted device, review important account sessions and secure accounts if you find signs of exposure. Preserve repair records and seek trusted technical assistance if you discover unfamiliar apps, persistent access or unexplained device changes.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-unknown-tracker-001",
    categoryId: "phone-device-and-application-security",
    slug: "your-phone-detects-an-unknown-tracking-device",
    title: "Your Phone Alerts You About an Unknown Tracking Device",
    summary: "An Android phone reports that an unfamiliar Bluetooth tracker may be moving with the learner. The learner must use built-in safety tools, assess the situation carefully and protect their personal safety.",
    scenarioBrief: "You return home after a day of travelling around Lagos and receive an Android alert saying an unknown Bluetooth tracker has been detected moving with you. You do not own a tracker and do not recognise the device shown in the alert. A friend tells you to ignore it because Bluetooth devices are common, while another person suggests confronting anyone you suspect. You are worried that someone may be using a small tracking device to monitor your movements. You need to understand the alert, use your phone's safety features and decide how to respond without putting yourself at risk.",
    learnerContext: "Beginner Android security • Unknown Bluetooth trackers and personal location safety",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise Android unknown-tracker alerts and understand that they require investigation rather than automatic assumptions.",
      "Use built-in tracker detection and safety guidance to identify and respond to a possible unwanted tracker.",
      "Prioritise personal safety, preserve relevant evidence and avoid confronting a suspected person."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-phone-unknown-tracker-001",
        promptTitle: "Review the unknown-tracker alert",
        instructions: "Read the fictional alert carefully. An alert may indicate that a compatible Bluetooth tracker has been detected moving with you, but it does not identify who placed it or prove their intention. Use the phone's built-in guidance and consider your immediate safety.",
        simulatedEvidence: [
          {
            label: "Fictional Android tracker alert",
            filename: "SIMULATED_unknown_tracker_alert.txt",
            content: "[SIMULATED ANDROID SAFETY ALERT]\nAlert: Unknown tracker detected moving with you.\nFirst detected: 10:42 AM\nLast detected: 4:18 PM\nDevice: Bluetooth item tracker not recognised by owner\nMap: Several locations along today's journey are shown.\nPhone guidance: Play a sound or follow the built-in instructions to help locate the tracker.\n\nAssessment: The alert warrants a careful check. It does not reveal who owns the tracker or prove why it is nearby. Follow the phone's safety guidance, consider moving to a safe public place and seek trusted assistance if you feel unsafe.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "unknown-tracker-q1",
            question: "What is the safest way to respond to the alert?",
            options: [
              { id: "a", text: "Use the phone's built-in unknown-tracker guidance to review the alert and locate the device if safe, preserve the information and seek trusted help if concerned" },
              { id: "b", text: "Ignore the alert because Bluetooth trackers are always harmless" },
              { id: "c", text: "Immediately confront the person you think placed the tracker" }
            ],
            correctOptionId: "a",
            explanation: "Investigate using the phone's built-in safety tools, but do not assume the alert identifies a person or motive. Preserve relevant information and prioritise personal safety."
          }
        ]
      }
    ],
    stages: [
      {
        id: "tracker-1",
        stageKey: "unknown-tracker-alert",
        type: "decision",
        title: "Your phone reports an unknown tracker",
        prompt: "You receive an alert that an unfamiliar tracker may be moving with you. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "tracker-1a",
            optionKey: "review-built-in-tracker-alert",
            optionText: "Open the phone's built-in unknown-tracker alert, review the detection information and follow its safety guidance rather than dismissing it.",
            feedback: "Correct. The alert is designed to help identify a possible unwanted tracker. Review the details and use the available safety features carefully.",
            consequence: "You gather information about the detection without making assumptions about who placed the device.",
            nextStageId: "tracker-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -10
          },
          {
            id: "tracker-1b",
            optionKey: "dismiss-alert",
            optionText: "Dismiss the alert because you have never owned a tracker and assume it must be a neighbour's device.",
            feedback: "Incorrect. The alert indicates that an unfamiliar tracker may have been travelling with you. It should be checked rather than dismissed without review.",
            consequence: "A possible unwanted tracking situation remains uninvestigated.",
            nextStageId: "tracker-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 18
          }
        ]
      },
      {
        id: "tracker-2a",
        stageKey: "locate-tracker-safely",
        type: "decision",
        title: "The phone offers help locating the tracker",
        prompt: "The built-in tool offers to play a sound and show detection information. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "tracker-2a1",
            optionKey: "use-detection-tools-safely",
            optionText: "Use the phone's locate or play-sound guidance when it is safe to do so, check your belongings and vehicle carefully, and move to a safe public place if you feel threatened.",
            feedback: "Correct. The built-in tools can help you locate a compatible tracker. Consider your surroundings and do not put yourself in danger while searching.",
            consequence: "You investigate the possible tracker while keeping personal safety central.",
            nextStageId: "tracker-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "tracker-2a2",
            optionKey: "confront-suspected-person",
            optionText: "Go directly to the person you suspect and demand that they explain why they are tracking you.",
            feedback: "Incorrect. The alert does not identify who owns the tracker. Confronting someone could put you in danger and may be based on a mistaken assumption.",
            consequence: "You may escalate a situation without knowing who is responsible.",
            nextStageId: "tracker-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 24
          }
        ]
      },
      {
        id: "tracker-3a",
        stageKey: "preserve-information-and-get-help",
        type: "decision",
        title: "You find a small unfamiliar tracker",
        prompt: "You locate an unfamiliar tracker in a bag pocket. You are not sure who owns it or how it got there. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "tracker-3a1",
            optionKey: "preserve-alert-and-seek-support",
            optionText: "Preserve screenshots and the alert details, avoid confronting anyone, and seek help from someone you trust or appropriate local authorities if you feel unsafe. Follow the device maker's safety instructions before disabling or handling the tracker.",
            feedback: "Correct. Preserve useful information and make decisions with your safety in mind. The safest handling steps can vary by tracker model and personal circumstances.",
            consequence: "You retain relevant information and involve trusted support rather than handling a potentially serious situation alone.",
            nextStageId: "tracker-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -14
          },
          {
            id: "tracker-3a2",
            optionKey: "throw-away-without-record",
            optionText: "Immediately destroy the tracker and delete the alert because keeping it could be dangerous.",
            feedback: "Incorrect. Destroying the device and deleting the alert may remove useful information. Follow safety guidance, preserve what you can and seek trusted help.",
            consequence: "Potential evidence is lost and you may not have a safe plan for dealing with the device.",
            nextStageId: "tracker-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 16
          }
        ]
      },
      {
        id: "tracker-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You responded to the tracker alert safely",
        prompt: "You reviewed the built-in alert, used the phone's detection guidance, preserved relevant information and sought trusted help without confronting anyone. Remember that tracker alerts are safety signals, not proof of a person's identity or intention. Keep your phone updated and know where its unknown-tracker safety features are located.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "tracker-risk",
        stageKey: "risk-outcome",
        type: "outcome",
        riskOutcomeScore: 91,
        title: "A possible unwanted tracking situation remains unresolved",
        prompt: "You may have ignored a possible unwanted tracker or escalated the situation without a safety plan. Move to a safe place if you feel threatened, use your phone's built-in unknown-tracker guidance, preserve alert details and seek help from someone you trust or appropriate local authorities. Do not confront a suspected person based only on the alert. Follow the tracker's manufacturer guidance and consider your personal safety before disabling or handling it.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-nfc-payment-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-payment-terminal-prompts-your-phone-to-enable-nfc",
    title: "The Payment Terminal Prompts Your Phone to Enable NFC",
    summary: "A merchant says a contactless payment will not work unless the learner changes phone settings and installs a helper app. The learner must distinguish legitimate NFC payment steps from unsafe requests and verify the payment independently.",
    scenarioBrief: "You are buying groceries at a busy supermarket in Lagos. The cashier says the contactless payment terminal cannot read your phone and asks you to enable NFC, change your default payment app and install a small payment helper sent through WhatsApp. You normally use your bank's official app and are unsure whether these instructions are genuine. Other customers are waiting, so you feel pressured to complete the payment quickly. You must decide what is safe to change, what needs independent verification and how to confirm whether money was actually deducted.",
    learnerContext: "Intermediate Android security • NFC, contactless payments and mobile payment verification",
    difficulty: "intermediate",
    estimatedMinutes: 8,
    learningObjectives: [
      "Understand that NFC being enabled does not by itself authorise a payment or mean that nearby strangers can freely debit a locked phone.",
      "Verify the supported payment method and default payment app through official device, bank or payment-provider settings.",
      "Reject unofficial payment helper APKs and independently confirm payment status before retrying or sharing sensitive information."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-phone-nfc-payment-001",
        promptTitle: "Inspect the contactless payment instructions",
        instructions: "Review the cashier's message and the phone settings described in the evidence. Separate normal NFC configuration from requests that introduce untrusted software or expose payment credentials. Remember that payment support and menu names vary by phone, bank and country.",
        simulatedEvidence: [
          {
            label: "Cashier's WhatsApp instructions",
            filename: "SIMULATED_contactless_payment_instructions.txt",
            content: "[SIMULATED MESSAGE FROM AN UNVERIFIED NUMBER]\nYour phone must enable NFC and change the default payment service before the terminal can read it. Download our Payment Assist APK from this link and grant all requested permissions. If the first tap fails, repeat the payment until it goes through. Send us the bank debit alert so we can confirm.\n\n[SIMULATED PHONE SETTINGS]\nNFC: Off\nDefault contactless payment service: Bank wallet (official app installed)\nScreen lock: Enabled\n\n[SIMULATED BANK APP]\nNo completed transaction is currently displayed. A pending card or account notification has not yet been confirmed.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "nfc-payment-q1",
            question: "Which response best protects the learner?",
            options: [
              { id: "a", text: "Enable NFC only if the official payment method supports it, verify the default service in trusted settings, refuse the unofficial APK and check the transaction in the bank's official channel" },
              { id: "b", text: "Install Payment Assist and grant every permission because the cashier is physically present" },
              { id: "c", text: "Tap repeatedly until the terminal accepts the payment, even if the bank app has not confirmed the first attempt" }
            ],
            correctOptionId: "a",
            explanation: "NFC may be a normal requirement for a supported contactless payment, but an unofficial APK and broad permission request are not. Check the supported payment route and verify transaction status independently before retrying."
          }
        ]
      }
    ],
    stages: [
      {
        id: "nfc-1",
        stageKey: "assess-contactless-payment-request",
        type: "decision",
        title: "The cashier asks you to change phone settings",
        prompt: "The cashier says NFC must be enabled for contactless payment. What is the safest first step?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "nfc-1a",
            optionKey: "verify-supported-payment-method",
            optionText: "Check whether your phone, bank and payment app support this contactless method, then review NFC and default payment settings directly on your phone.",
            feedback: "Correct. NFC can be a legitimate part of a supported contactless payment, but the correct setup should be confirmed through your own device and trusted payment provider.",
            consequence: "You distinguish a normal device setting from instructions supplied by an unverified person.",
            nextStageId: "nfc-2",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -8
          },
          {
            id: "nfc-1b",
            optionKey: "follow-all-cashier-instructions",
            optionText: "Accept every instruction immediately because the cashier is operating the payment terminal.",
            feedback: "Incorrect. A merchant's physical presence does not verify a WhatsApp download link or authorise broad access to your phone.",
            consequence: "You risk installing untrusted software and changing sensitive settings without verification.",
            nextStageId: "nfc-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "nfc-2",
        stageKey: "reject-unofficial-payment-helper",
        type: "decision",
        title: "A payment helper APK is offered",
        prompt: "The cashier insists that the terminal will only work after you install a Payment Assist APK sent through WhatsApp and grant all requested permissions. What do you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "nfc-2a",
            optionKey: "refuse-apk-and-use-official-channel",
            optionText: "Do not install the APK. Ask to use a supported alternative payment method and contact your bank or payment provider through its official app or published support channel if needed.",
            feedback: "Correct. A contactless payment should not require you to install an unverified APK or grant unrelated permissions. Use an independently verified payment route.",
            consequence: "Your phone remains free of the untrusted helper and you retain control over payment setup.",
            nextStageId: "nfc-3",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -14
          },
          {
            id: "nfc-2b",
            optionKey: "install-helper-apk",
            optionText: "Install the APK and grant all permissions because it is described as a payment requirement.",
            feedback: "Incorrect. The source and permissions are unverified. An APK delivered through a messaging app can introduce malicious software or expose data.",
            consequence: "You may give an untrusted application access to information or functions on your device.",
            nextStageId: "nfc-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "nfc-3",
        stageKey: "verify-payment-result",
        type: "decision",
        title: "The first tap has no confirmed result",
        prompt: "The terminal displays an error, and the cashier asks you to tap again. Your bank app does not show a completed transaction yet. What is the safest next step?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "nfc-3a",
            optionKey: "check-official-transaction-status",
            optionText: "Pause and check the transaction status in your bank's official app or through the bank's verified support channel. Retry only after establishing whether the first attempt succeeded or failed.",
            feedback: "Correct. A terminal message or an unverified notification is not enough to establish the final payment status. Confirm through the payment provider before making another attempt.",
            consequence: "You reduce the risk of duplicate payment and avoid sharing private banking alerts with the cashier.",
            nextStageId: "nfc-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "nfc-3b",
            optionKey: "tap-repeatedly-and-share-alert",
            optionText: "Tap repeatedly and send the cashier a screenshot of any bank alert, including account details, to prove what happened.",
            feedback: "Incorrect. Repeated attempts can create duplicate charges, and bank alerts may contain private financial information. Verify the status privately through your bank.",
            consequence: "You may incur duplicate transactions or disclose sensitive financial information.",
            nextStageId: "nfc-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 22
          }
        ]
      },
      {
        id: "nfc-safe",
        stageKey: "safe-contactless-payment-outcome",
        type: "outcome",
        title: "Payment settings and transaction status verified",
        prompt: "You refused the unofficial APK, checked the supported payment method through trusted settings and verified the transaction privately before deciding whether to retry or use another payment method. Your device and payment information remain under your control, and you avoid an unverified installation or accidental duplicate payment.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "nfc-risk",
        stageKey: "unsafe-contactless-payment-outcome",
        type: "outcome",
        title: "The payment process introduced avoidable risk",
        prompt: "You followed unverified instructions, installed an unofficial payment helper, shared private banking information or repeated a payment without confirming its status. Untrusted software, exposed financial information or duplicate payment attempts may create additional security and financial problems.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },
  {
    id: "ct-phone-mdm-enrollment-001",
    categoryId: "phone-device-and-application-security",
    slug: "the-work-security-app-wants-to-manage-your-phone",
    title: "The Work Security App Wants to Manage Your Phone",
    summary: "A message claiming to come from an employer asks the learner to enrol a personal phone in mobile device management through an unfamiliar link. The learner must verify the organisation, understand the scope of device management and avoid granting control to an unauthorised administrator.",
    scenarioBrief: "You receive a message that appears to come from your company's IT department. It says access to your work email will be suspended unless you install a security app and enrol your personal Android phone in the company's mobile device management (MDM) system before the end of the day. The link opens a page with a company logo, but the domain is unfamiliar. The enrolment process requests that you install a device policy app and approve management permissions. You use the same phone for personal banking, family photos and work email. You need to determine whether the request is genuine, what management may allow an organisation to control and how to protect both work and personal information.",
    learnerContext: "Advanced Android security • Mobile device management, work profiles and administrator trust",
    difficulty: "advanced",
    estimatedMinutes: 9,
    learningObjectives: [
      "Recognise that MDM enrolment can grant an organisation significant management capabilities depending on the platform and enrolment mode.",
      "Verify device-enrolment instructions through an independently known organisational IT channel before installing a management agent or approving policies.",
      "Distinguish a managed work profile from full-device management and make an informed decision about personal-device privacy and organisational requirements."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-phone-mdm-enrollment-001",
        promptTitle: "Examine the device-enrolment request",
        instructions: "Review the simulated message, URL and enrolment permissions. Do not assume that a company logo or the word security makes the request legitimate. Consider who controls the management service, how the device is enrolled and which data or settings may be visible or manageable under that mode.",
        simulatedEvidence: [
          {
            label: "Unverified IT enrolment message",
            filename: "SIMULATED_mdm_enrolment_request.txt",
            content: "[SIMULATED MESSAGE]\nFrom: IT Helpdesk - Company Support\nSubject: Immediate mobile compliance required\nYour work email will be disabled today unless you enrol your personal phone in our new security management platform. Open the link below, install SecureWork Policy and approve all administrator requests.\nEnrolment link: https://company-device-check.example/enrol\n\n[SIMULATED ENROLMENT PAGE]\nOrganisation name: Your employer\nManagement provider: Not independently verified\nRequested action: Install device policy application and grant management privileges\nEnrolment mode: Not clearly stated\nPrivacy notice: No clear explanation of personal-data access, remote actions or unenrolment process\n\n[SIMULATED PHONE CONTEXT]\nDevice: Personally owned Android phone\nWork email: Currently accessible\nExisting work profile: Not present",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "mdm-enrollment-q1",
            question: "What should you do before approving the enrolment?",
            options: [
              { id: "a", text: "Contact the IT department using a known company channel, verify the enrolment domain and provider, and ask what enrolment mode, data access and device controls will apply" },
              { id: "b", text: "Approve all permissions because the message includes the company name and says access is urgent" },
              { id: "c", text: "Install the policy app first and investigate its permissions after management has been activated" }
            ],
            correctOptionId: "a",
            explanation: "MDM can enable substantial control depending on the enrolment type and platform. Verify the request and understand the privacy and control implications before granting management access."
          }
        ]
      }
    ],
    stages: [
      {
        id: "mdm-1",
        stageKey: "verify-management-request",
        type: "decision",
        title: "An urgent message demands device enrolment",
        prompt: "The message threatens to suspend your work email unless you enrol your personal phone today. What is your first move?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "mdm-1a",
            optionKey: "verify-with-known-it-channel",
            optionText: "Contact your organisation's IT team through a previously known phone number, official employee portal or existing support channel. Ask them to confirm the request and enrolment domain.",
            feedback: "Correct. An independently known channel helps establish whether the request genuinely came from your organisation rather than from an impersonator.",
            consequence: "You verify the request without trusting the link or contact details supplied in the message.",
            nextStageId: "mdm-2",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -12
          },
          {
            id: "mdm-1b",
            optionKey: "trust-company-branding",
            optionText: "Open the link and proceed because the page displays your employer's logo and uses urgent security language.",
            feedback: "Incorrect. Logos and urgent language can be copied. The unfamiliar domain has not been verified.",
            consequence: "You may be giving an unauthorised operator a route to manage your personal phone.",
            nextStageId: "mdm-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 24
          }
        ]
      },
      {
        id: "mdm-2",
        stageKey: "understand-enrolment-scope",
        type: "decision",
        title: "IT confirms a device-management rollout",
        prompt: "Your known IT contact confirms that the company is introducing mobile management but cannot confirm that this specific link is approved. What information should you request before proceeding?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "mdm-2a",
            optionKey: "confirm-provider-mode-and-privacy",
            optionText: "Request the official enrolment instructions, approved provider and domain, the exact enrolment mode, what personal data may be visible, which remote actions are possible and how to unenrol the device.",
            feedback: "Correct. Work-profile and fully managed enrolments can have different privacy and control implications. The organisation should explain the actual configuration before you consent.",
            consequence: "You can assess the scope of management and make an informed choice about using a personal device.",
            nextStageId: "mdm-3",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -14
          },
          {
            id: "mdm-2b",
            optionKey: "accept-default-management",
            optionText: "Accept the default management mode because all MDM systems only manage work email and cannot affect personal data or device settings.",
            feedback: "Incorrect. Management capabilities vary by operating system, enrolment mode and policy. It is unsafe to assume every configuration is limited to work email.",
            consequence: "You may consent without understanding the controls that will apply to your personally owned phone.",
            nextStageId: "mdm-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 22
          }
        ]
      },
      {
        id: "mdm-3",
        stageKey: "choose-verified-enrolment-path",
        type: "decision",
        title: "You receive the official enrolment route",
        prompt: "IT provides an official company portal and confirms that personal phones should use a separate work profile. The original message still points to an unfamiliar domain. What do you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "mdm-3a",
            optionKey: "use-official-work-profile-route",
            optionText: "Ignore the original link. Navigate independently to the verified company portal, review the work-profile setup and privacy notice, and enrol only if the stated controls are acceptable to you.",
            feedback: "Correct. You use the independently verified route and review the actual work-profile policies before consenting. A work profile is designed to separate work apps and data, although the precise protections depend on the device and configuration.",
            consequence: "Work access is configured through the authorised route while you retain a clearer boundary between personal and organisational data.",
            nextStageId: "mdm-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -16
          },
          {
            id: "mdm-3b",
            optionKey: "continue-original-link",
            optionText: "Return to the original message and complete enrolment there because the IT team confirmed that MDM is being introduced.",
            feedback: "Incorrect. Confirmation that a rollout exists does not authenticate the particular link or management provider in the original message.",
            consequence: "You could enrol through an impersonation page despite the legitimate company rollout.",
            nextStageId: "mdm-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "mdm-safe",
        stageKey: "verified-personal-device-management",
        type: "outcome",
        title: "Your work profile is enrolled through the verified route",
        prompt: "You independently confirmed the rollout, checked the provider and enrolment mode, reviewed the privacy information and used the official company portal rather than the unverified message link. You reduce the risk of unauthorised device management and make an informed decision about separating work and personal activity.",
        isEntry: false,
        stageOrder: 4,
        options: []
      },
      {
        id: "mdm-risk",
        stageKey: "unsafe-device-management-outcome",
        type: "outcome",
        title: "Your personal phone may be under unauthorised management",
        prompt: "You trusted an unverified link, approved management without understanding its scope or proceeded without confirming the approved enrolment route. An unauthorised management profile or application may expose information or enable device restrictions and remote actions, depending on the privileges granted.",
        isEntry: false,
        stageOrder: 5,
        options: []
      }
    ]
  },

  {
    id: "ct-fake-emergency-fundraiser-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "unverified-emergency-fundraiser-donation-scam",
    title: "The Emergency Fundraiser That Cannot Be Verified",
    summary: "A viral message asks for urgent donations to help a child needing surgery, but the organiser and payment details cannot be independently confirmed.",
    scenarioBrief: "A message spreads through your neighbourhood WhatsApp group asking people to donate towards emergency surgery for a child. It includes a photograph, a moving story and a personal bank account number. The organiser says the hospital needs the money immediately and asks everyone to forward the message widely. You want to help, but you do not know the family or the person collecting the donations.",
    learnerContext: "Online fundraising and donation fraud • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise warning signs in urgent online fundraising appeals without assuming every fundraiser is fraudulent.",
      "Verify the beneficiary, organiser and payment route through independently obtained trusted contacts.",
      "Avoid spreading unverified appeals or exposing donors to payment and identity risks.",
      "Respond appropriately if a donation has already been sent."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-emergency-fundraiser-001",
        promptTitle: "Examine the forwarded emergency appeal",
        instructions: "Review the fictional fundraising message and follow-up chat. These materials are simulated and do not refer to a real child, hospital or bank account.",
        simulatedEvidence: [
          {
            label: "Fictional WhatsApp fundraising message",
            filename: "SIMULATED_emergency_fundraiser.txt",
            content: "[SIMULATED MESSAGE — FICTIONAL]\nURGENT HELP NEEDED. A child needs emergency surgery today. Please send any amount to the personal account below. The hospital will begin treatment once the target is reached. Share this message in every group.\n\nNo hospital contact, case reference or independently verifiable organiser details are included.\n\nTraining clue: emotional urgency and a request to forward widely are reasons to verify, not proof by themselves that the appeal is false.",
            simulated: true
          },
          {
            label: "Fictional organiser follow-up",
            filename: "SIMULATED_fundraiser_followup.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nOrganiser: Please don't delay by calling the hospital. We are too busy. Just transfer to this personal account and send your receipt.\nOrganiser: If you ask too many questions, the child may not get help in time.\n\nTraining clue: discouraging independent verification and using guilt to rush payment are serious warning signs.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "fundraiser-q1",
            question: "What is the safest response to an urgent fundraiser you cannot verify?",
            options: [
              { id: "a", text: "Donate immediately because the message contains an emotional story and photograph" },
              { id: "b", text: "Independently verify the beneficiary and organiser through a trusted contact or institution before donating or forwarding" },
              { id: "c", text: "Forward it widely and let other people decide whether it is genuine" }
            ],
            correctOptionId: "b",
            explanation: "Genuine emergencies deserve help, but emotional stories and photographs can be copied or misused. Verify the beneficiary, organiser and payment route using contact details obtained independently."
          }
        ]
      }
    ],
    stages: [
      {
        id: "fundraiser-1",
        stageKey: "urgent-donation-request",
        type: "decision",
        title: "An urgent appeal appears in your group",
        prompt: "The message asks for donations for a child's emergency surgery and urges everyone to forward it. You do not know the organiser. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "fundraiser-1a",
            optionKey: "verify-before-donating",
            optionText: "Independently verify the beneficiary, organiser and appeal using a trusted contact or institution before donating or forwarding it.",
            feedback: "Correct. Verify the people and circumstances through a contact route you find independently. A photograph or emotional message is not enough to establish authenticity.",
            consequence: "You avoid acting on an unverified appeal while leaving room to support a genuine emergency.",
            nextStageId: "fundraiser-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "fundraiser-1b",
            optionKey: "donate-and-forward-immediately",
            optionText: "Transfer money immediately and forward the message to all your groups because the situation sounds urgent.",
            feedback: "Urgency and emotional pressure can be used to bypass checks. Verify the appeal before sending money or spreading it.",
            consequence: "You may lose money and help circulate a fraudulent appeal.",
            nextStageId: "fundraiser-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "fundraiser-2a",
        stageKey: "organiser-cannot-be-confirmed",
        type: "decision",
        title: "The organiser's identity is unclear",
        prompt: "The message gives no reliable details about who is collecting the money. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "fundraiser-2a1",
            optionKey: "seek-independent-confirmation",
            optionText: "Ask a known family contact or the named institution for confirmation using contact details you obtain independently.",
            feedback: "Correct. Do not rely only on phone numbers or links supplied in the forwarded appeal.",
            consequence: "You seek confirmation from a source that is not controlled by the message sender.",
            nextStageId: "fundraiser-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "fundraiser-2a2",
            optionKey: "trust-group-admin",
            optionText: "Trust the appeal because a familiar group administrator forwarded it.",
            feedback: "A familiar person may have forwarded a message without checking it. Their involvement does not independently verify the fundraiser.",
            consequence: "The appeal remains unverified, but you may treat it as genuine.",
            nextStageId: "fundraiser-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "fundraiser-2b",
        stageKey: "appeal-forwarded-or-paid",
        type: "decision",
        title: "You have already acted on the message",
        prompt: "You forwarded the appeal and sent a donation. You now notice that the organiser discourages people from contacting the hospital. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "fundraiser-2b1",
            optionKey: "stop-spreading-and-check",
            optionText: "Stop forwarding the appeal, preserve the message and payment receipt, and try to verify the claim independently. Contact your bank promptly if you suspect fraud.",
            feedback: "Correct. Stop further circulation, preserve records and contact your bank through an official channel about the payment.",
            consequence: "You limit further spread and preserve information that may support a report, although a completed transfer may not be recoverable.",
            nextStageId: "fundraiser-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "fundraiser-2b2",
            optionKey: "forward-to-more-groups",
            optionText: "Forward it to more groups because more donations may help confirm whether the story is genuine.",
            feedback: "Forwarding does not verify the appeal and may expose more people to the same request.",
            consequence: "The unverified payment request reaches a wider audience.",
            nextStageId: "fundraiser-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "fundraiser-3a",
        stageKey: "independent-check-underway",
        type: "decision",
        title: "You try to verify the emergency",
        prompt: "You cannot confirm the story using the details in the message. The organiser sends another personal account number and asks you to pay quickly. What should you do?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "fundraiser-3a1",
            optionKey: "pause-unverified-payment",
            optionText: "Do not pay until the beneficiary, organiser and payment destination are independently confirmed. If you still cannot verify them, do not donate through this appeal.",
            feedback: "Correct. A second account number does not resolve the missing verification. You can choose a separate trusted charity or institution if you still want to help.",
            consequence: "You avoid sending money to an unverified personal account.",
            nextStageId: "fundraiser-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "fundraiser-3a2",
            optionKey: "pay-new-account",
            optionText: "Pay the new account because the organiser says the first account is having problems.",
            feedback: "Changing payment details without independent confirmation adds another warning sign. Do not pay an account supplied only by the organiser.",
            consequence: "You may send money to another account controlled by the same unverified person.",
            nextStageId: "fundraiser-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "fundraiser-3b",
        stageKey: "familiar-forwarder-trusted",
        type: "decision",
        title: "A familiar person also shared the appeal",
        prompt: "You learn that the group administrator forwarded the message from another group and has not met the family. What should you do now?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "fundraiser-3b1",
            optionKey: "verify-at-source",
            optionText: "Treat the appeal as unverified and contact the named family or institution through independently obtained details before donating or sharing it further.",
            feedback: "Correct. Forwarding chains can spread false information even when participants mean well. Verify at the source.",
            consequence: "You prevent familiarity with the sender from replacing independent checks.",
            nextStageId: "fundraiser-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "fundraiser-3b2",
            optionKey: "assume-forwarded-means-verified",
            optionText: "Assume the group administrator has verified it and send money to the account in the message.",
            feedback: "A forwarded message is not proof of verification. The administrator may simply have passed it along.",
            consequence: "You may donate to an unverified collector.",
            nextStageId: "fundraiser-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "fundraiser-3c",
        stageKey: "pressure-to-donate",
        type: "decision",
        title: "The organiser uses guilt to pressure you",
        prompt: "The organiser says that asking questions means you do not care about the child. How should you respond?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "fundraiser-3c1",
            optionKey: "decline-pressure-and-preserve",
            optionText: "Do not let guilt or urgency force a payment. Preserve the messages and report the suspicious appeal to the group administrator or platform.",
            feedback: "Correct. You can care about an emergency while refusing an unverified payment request.",
            consequence: "You avoid pressure-driven payment and help limit further circulation.",
            nextStageId: "fundraiser-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "fundraiser-3c2",
            optionKey: "pay-to-avoid-guilt",
            optionText: "Send money to prove that you care and avoid being criticised by the group.",
            feedback: "A demand for proof of compassion is emotional pressure, not verification.",
            consequence: "You may lose money to a fraudulent appeal.",
            nextStageId: "fundraiser-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "fundraiser-3d",
        stageKey: "donation-sent",
        type: "decision",
        title: "You have already donated",
        prompt: "You now suspect the fundraiser may be false. What should you do about the payment?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "fundraiser-3d1",
            optionKey: "contact-bank-and-report",
            optionText: "Contact your bank or payment provider promptly through an official channel, provide the transaction reference and preserve the appeal and chat evidence.",
            feedback: "Correct. Ask the provider what investigation or recall options may be available. Do not assume the transfer can be reversed.",
            consequence: "You take prompt steps to report the transfer and preserve useful evidence.",
            nextStageId: "fundraiser-risk",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -25
          },
          {
            id: "fundraiser-3d2",
            optionKey: "pay-recovery-agent",
            optionText: "Pay someone who messages you claiming they can recover the donation for an extra fee.",
            feedback: "An unsolicited recovery offer may be a second scam. Use your bank or payment provider directly.",
            consequence: "You risk losing additional money to a recovery scam.",
            nextStageId: "fundraiser-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 35
          }
        ]
      },
      {
        id: "fundraiser-safe",
        stageKey: "safe-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You verify before donating",
        prompt: "You did not let urgency replace verification. You checked the beneficiary, organiser and payment route through independently obtained trusted contacts before deciding whether to contribute. If the appeal cannot be verified, do not donate through it or forward it. You can still support genuine causes through a trusted institution or charity.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "fundraiser-caution",
        stageKey: "protective-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have limited further exposure",
        prompt: "You stopped spreading the unverified appeal and began checking the claim. Preserve the original message, organiser details and any payment evidence. If you donated and suspect fraud, contact your bank or payment provider promptly through an official channel and report the message to the platform or group administrator. A completed payment may not be recoverable.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "fundraiser-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your donation or other people may be at risk",
        prompt: "Do not send more money or forward the appeal. Warn people who received it that the fundraiser is unverified. Preserve messages, account details, transaction references and receipts. Contact your bank or payment provider promptly if you paid, and report the suspected fraud through appropriate channels. Do not pay an unsolicited recovery agent.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-flight-ticket-agent-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-flight-ticket-booking-agent-scam",
    title: "The Flight Ticket Agent Who Wants Payment Before Verification",
    summary: "A social-media travel agent advertises a discounted flight, sends a convincing itinerary and pressures a customer to transfer money before an airline booking can be independently confirmed.",
    scenarioBrief: "You need to travel within Nigeria and find a social-media account advertising a discounted flight from Lagos to Abuja. The agent sends an itinerary screenshot and says only two seats remain. They request a bank transfer to a personal account before issuing the ticket. You must decide how to verify the booking, handle pressure and respond if you have already paid.",
    learnerContext: "Travel booking fraud • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Identify warning signs in unsolicited or unusually discounted travel offers.",
      "Verify an airline, travel agency and booking reference through independently obtained official channels.",
      "Avoid transferring money to unverified personal accounts or sharing sensitive identity and payment information.",
      "Take prompt, evidence-preserving action if a suspected fake ticket has already been paid for."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-fake-flight-agent-001",
        promptTitle: "Review the travel agent's offer",
        instructions: "Examine these fictional booking messages and itinerary details. They are simulated training evidence and do not identify a real airline, agency, person or booking.",
        simulatedEvidence: [
          {
            label: "Fictional social-media flight offer",
            filename: "SIMULATED_discount_flight_offer.txt",
            content: "[SIMULATED OFFER — FICTIONAL]\nLAGOS TO ABUJA TODAY. Special fare far below the usual advertised price. Only two seats left. Pay now to this personal bank account and send your transfer receipt. Ticket will be issued immediately.\n\nNo verifiable agency registration, official booking portal or airline contact details are supplied.\n\nTraining clue: a low fare alone does not prove fraud, but urgency and an unverified payment destination require checks.",
            simulated: true
          },
          {
            label: "Fictional itinerary screenshot transcription",
            filename: "SIMULATED_itinerary_details.txt",
            content: "[SIMULATED ITINERARY — FICTIONAL]\nPassenger: SAMPLE CUSTOMER\nRoute: Lagos (LOS) to Abuja (ABV)\nBooking reference: SAMPLE123\nStatus: PENDING\n\nThe agent claims this is a confirmed ticket but asks the customer not to contact the airline because the booking is handled privately.\n\nTraining clue: an itinerary image or reference typed by an agent is not proof of a ticket. Confirm status directly with the airline using its official website or contact details.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "flight-agent-q1",
            question: "How should you confirm that the advertised flight booking is genuine?",
            options: [
              { id: "a", text: "Rely on the itinerary screenshot and the agent's assurance" },
              { id: "b", text: "Check the booking directly with the airline through its official website or independently obtained contact details" },
              { id: "c", text: "Transfer the money first because the agent says the fare expires soon" }
            ],
            correctOptionId: "b",
            explanation: "Screenshots and booking references can be fabricated or altered. Confirm the booking and its status directly with the airline through an official channel before relying on it."
          }
        ]
      }
    ],
    stages: [
      {
        id: "flight-1",
        stageKey: "discounted-flight-offer",
        type: "decision",
        title: "A discounted flight appears online",
        prompt: "A social-media agent advertises a fare much cheaper than the prices you have seen elsewhere and says only two seats remain. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "flight-1a",
            optionKey: "check-airline-fare-independently",
            optionText: "Compare the fare and route on the airline's official website, and independently check whether the agent is an authorised seller.",
            feedback: "Correct. Compare the offer with the airline's own information and verify the seller independently before proceeding.",
            consequence: "You establish a reliable reference point before sharing details or paying.",
            nextStageId: "flight-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "flight-1b",
            optionKey: "rush-for-discount",
            optionText: "Book immediately because the agent says the discount will disappear in minutes.",
            feedback: "Urgency is not a reason to skip checks. Fraudsters may use scarcity to rush a transfer.",
            consequence: "You move closer to paying an unverified seller.",
            nextStageId: "flight-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "flight-2a",
        stageKey: "seller-identity-check",
        type: "decision",
        title: "The seller's identity needs checking",
        prompt: "The account has travel photos and customer comments, but you cannot confirm who operates it. What is the safest next step?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "flight-2a1",
            optionKey: "verify-agency-through-independent-source",
            optionText: "Look up the agency independently and confirm its identity and authorised contact details through reliable sources.",
            feedback: "Correct. Do not treat profile photos, testimonials or contact details supplied only by the seller as independent proof.",
            consequence: "You avoid relying on a social-media profile as the sole evidence of legitimacy.",
            nextStageId: "flight-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "flight-2a2",
            optionKey: "trust-comments-and-followers",
            optionText: "Trust the account because it has many followers and positive comments.",
            feedback: "Followers and comments can be purchased, copied or manipulated. They do not establish that the seller is authorised.",
            consequence: "The seller remains unverified while you treat popularity as proof.",
            nextStageId: "flight-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "flight-2b",
        stageKey: "payment-pressure",
        type: "decision",
        title: "The agent demands an immediate transfer",
        prompt: "You are close to paying. The agent says the fare will be lost unless you transfer to a personal bank account now. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "flight-2b1",
            optionKey: "pause-and-verify-payment-destination",
            optionText: "Pause the transaction. Verify the seller and payment destination through the airline or a trusted, independently confirmed agency channel.",
            feedback: "Correct. Do not let a countdown or personal-account request replace verification.",
            consequence: "You prevent an immediate transfer while the offer remains unverified.",
            nextStageId: "flight-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "flight-2b2",
            optionKey: "transfer-to-personal-account",
            optionText: "Transfer to the personal account because the agent promises to issue the ticket straight away.",
            feedback: "A transfer receipt proves that money was sent, not that a valid ticket was issued.",
            consequence: "Your money may be difficult to recover if the seller disappears.",
            nextStageId: "flight-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "flight-3a",
        stageKey: "booking-reference-verification",
        type: "decision",
        title: "The agent sends a booking reference",
        prompt: "The agent sends a screenshot and a booking reference, claiming your seat is confirmed. How should you check it?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "flight-3a1",
            optionKey: "verify-reference-with-airline",
            optionText: "Enter the reference on the airline's official booking-management page or contact the airline using independently obtained details.",
            feedback: "Correct. Confirm the passenger, route, date and booking status directly with the airline.",
            consequence: "You rely on the airline's own records rather than an image supplied by the seller.",
            nextStageId: "flight-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "flight-3a2",
            optionKey: "accept-screenshot-as-ticket",
            optionText: "Accept the screenshot as proof because it contains your name and a booking code.",
            feedback: "A screenshot can be edited, and a reference may be invalid, cancelled or only a temporary reservation.",
            consequence: "You may arrive at the airport without a valid ticket.",
            nextStageId: "flight-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "flight-3b",
        stageKey: "social-proof-not-enough",
        type: "decision",
        title: "The profile looks popular",
        prompt: "You notice that the comments are repetitive and several reviewers have recently created accounts. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "flight-3b1",
            optionKey: "seek-independent-reviews-and-authorisation",
            optionText: "Treat the comments as unverified and seek independent information about the agency and its authorisation.",
            feedback: "Correct. Repeated or suspicious comments should not substitute for independent verification.",
            consequence: "You avoid making a payment decision based on potentially manipulated social proof.",
            nextStageId: "flight-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "flight-3b2",
            optionKey: "ignore-review-patterns",
            optionText: "Ignore the unusual comments and proceed because the offer is still attractive.",
            feedback: "An attractive fare does not remove the need to verify the seller and booking.",
            consequence: "You continue toward a transaction despite unresolved warning signs.",
            nextStageId: "flight-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "flight-3c",
        stageKey: "agent-rejects-airline-contact",
        type: "decision",
        title: "The agent tells you not to contact the airline",
        prompt: "The agent says the airline will not recognise your booking until payment is complete and insists that all communication must remain with them. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "flight-3c1",
            optionKey: "insist-on-official-confirmation",
            optionText: "Do not pay through the agent. Contact the airline independently and proceed only if the booking and seller can be verified.",
            feedback: "Correct. A seller should not prevent you from confirming a booking with the airline.",
            consequence: "You retain control of the verification process and avoid an unverified transfer.",
            nextStageId: "flight-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "flight-3c2",
            optionKey: "accept-agent-only-process",
            optionText: "Follow the agent's private process and send payment without contacting the airline.",
            feedback: "Refusing independent verification is a serious warning sign. Do not rely solely on the seller's explanation.",
            consequence: "You may pay for a booking that does not exist or is not valid.",
            nextStageId: "flight-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "flight-3d",
        stageKey: "payment-already-sent",
        type: "decision",
        title: "You have already transferred the money",
        prompt: "After paying, the agent stops responding and no valid ticket appears in the airline's system. What should you do now?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "flight-3d1",
            optionKey: "report-payment-and-preserve-evidence",
            optionText: "Contact your bank or payment provider promptly through an official channel, request guidance, and preserve the chats, account details, advert and transfer reference.",
            feedback: "Correct. Promptly report the suspected fraud and ask what investigation or recall options may be available. Recovery is not guaranteed.",
            consequence: "You preserve evidence and give the payment provider an opportunity to advise on next steps.",
            nextStageId: "flight-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "flight-3d2",
            optionKey: "pay-ticket-recovery-contact",
            optionText: "Pay another person who messages you claiming they can recover the money or issue a replacement ticket for an extra fee.",
            feedback: "An unsolicited recovery or replacement offer may be another scam. Deal directly with your bank and the airline through official channels.",
            consequence: "You risk losing more money and exposing additional personal information.",
            nextStageId: "flight-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "flight-safe",
        stageKey: "verified-booking-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You verified before booking",
        prompt: "You checked the seller and confirmed the booking directly with the airline through an official channel before relying on it. Pay only through a verified booking route, review the passenger and travel details, and keep the official confirmation. If the seller cannot be verified, walk away and book through the airline or a trusted authorised agent.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "flight-caution",
        stageKey: "exposure-limited-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have limited further exposure",
        prompt: "You paused the transaction or reported a suspicious payment. Keep the original advert, messages, phone number, account details, transfer receipt and any booking reference. Contact the airline independently to confirm whether any booking exists. If money was sent, contact your bank or payment provider promptly through an official channel. Do not assume a transfer can be reversed.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "flight-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your money or travel plans may be at risk",
        prompt: "Do not send more money or share additional identity or payment details with the seller. Contact your bank or payment provider promptly through an official channel, and contact the airline independently to check the booking. Preserve the advert, chats, account details, receipts and booking reference. Report the suspected fraud to the platform and appropriate authorities. Be wary of anyone demanding a fee to recover your money.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-rental-deposit-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-house-rental-deposit-before-viewing",
    title: "The House Listing That Demands a Deposit Before Viewing",
    summary: "A convincing online rental listing offers an attractive apartment, but the supposed landlord demands an inspection or reservation deposit before allowing a viewing or proving ownership.",
    scenarioBrief: "You are searching for a room or apartment and find a well-presented listing in a desirable area. The person claiming to be the landlord says many people are interested and asks you to transfer a deposit before viewing. The photos look genuine, but you have not confirmed who controls the property. Decide how to verify the listing and protect yourself if you have already paid.",
    learnerContext: "Rental listing and advance-fee fraud • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise warning signs in rental listings that demand money before a property can be inspected.",
      "Verify the advertiser's authority and the property's availability through independent checks.",
      "Avoid paying deposits or sharing sensitive documents before confirming the transaction and its terms.",
      "Preserve evidence and contact the bank or payment provider promptly after a suspected rental scam."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-fake-rental-deposit-001",
        promptTitle: "Inspect the rental advert and landlord messages",
        instructions: "Review these fictional property advert and chat excerpts. They are simulated training evidence and do not identify a real property, landlord, agent or bank account.",
        simulatedEvidence: [
          {
            label: "Fictional online property listing",
            filename: "SIMULATED_apartment_listing.txt",
            content: "[SIMULATED LISTING — FICTIONAL]\nAVAILABLE NOW: Modern two-bedroom apartment in a popular neighbourhood. Photos show a clean interior and security gate. Rent is unusually attractive for the area. Serious tenants should pay a reservation deposit today before inspection because many people are interested.\n\nNo verifiable agency details, property address for inspection or proof of authority is supplied.\n\nTraining clue: attractive photos and a low price do not establish that the advertiser controls the property.",
            simulated: true
          },
          {
            label: "Fictional landlord chat",
            filename: "SIMULATED_landlord_deposit_chat.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nAdvertiser: I am not in town, but my caretaker can show you after you pay a refundable inspection/reservation fee.\nAdvertiser: Send the transfer to this personal account now or I will give the apartment to the next person.\nAdvertiser: Please do not contact neighbours or the estate office; they are not involved.\n\nTraining clue: refusing independent checks, restricting inspection and pressuring an advance transfer are warning signs.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "rental-q1",
            question: "What is the safest action when a supposed landlord demands a deposit before you can inspect or verify the property?",
            options: [
              { id: "a", text: "Pay quickly because the listing has attractive photographs and may be taken by someone else" },
              { id: "b", text: "Independently verify the property and the advertiser's authority, inspect it and review clear written terms before paying" },
              { id: "c", text: "Send your identity documents and transfer receipt to prove that you are a serious tenant" }
            ],
            correctOptionId: "b",
            explanation: "Photos and urgency do not prove that a property exists or that the advertiser is authorised to rent it. Verify independently, inspect the property and understand the written terms before transferring money."
          }
        ]
      }
    ],
    stages: [
      {
        id: "rental-1",
        stageKey: "attractive-rental-listing",
        type: "decision",
        title: "You find an attractive apartment listing",
        prompt: "The rent appears lower than similar properties nearby. The advertiser says several people are interested. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "rental-1a",
            optionKey: "verify-property-and-advertiser",
            optionText: "Check the advertised location and seek independent confirmation of the property and the person or agency offering it.",
            feedback: "Correct. Start with independent checks rather than relying on the listing, photographs or claims made by the advertiser.",
            consequence: "You begin establishing whether the property and advertiser can be trusted.",
            nextStageId: "rental-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "rental-1b",
            optionKey: "rush-to-secure-property",
            optionText: "Agree immediately because the low rent and competition mean you may lose the apartment.",
            feedback: "Scarcity and an attractive price can be used to rush a decision. Verify before committing money.",
            consequence: "You move toward a transaction without confirming the property or advertiser.",
            nextStageId: "rental-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "rental-2a",
        stageKey: "advertiser-authority",
        type: "decision",
        title: "Who has authority to rent the property?",
        prompt: "The advertiser claims to be the landlord but will not provide a verifiable agency identity or arrange a direct conversation with the property owner. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "rental-2a1",
            optionKey: "confirm-authority-independently",
            optionText: "Verify the person's authority through independently obtained property-management or ownership contacts, and do not rely only on documents they send.",
            feedback: "Correct. A person can copy property photos or claim to represent an owner. Confirm their authority through a separate trusted route.",
            consequence: "You reduce the chance of dealing with someone who has no right to rent the property.",
            nextStageId: "rental-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "rental-2a2",
            optionKey: "accept-sent-document",
            optionText: "Accept a photograph of an identity card or a handwritten note as sufficient proof.",
            feedback: "Images and documents sent by an unknown advertiser can be copied, altered or unrelated to the property.",
            consequence: "The advertiser's authority remains unconfirmed.",
            nextStageId: "rental-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "rental-2b",
        stageKey: "advance-payment-demand",
        type: "decision",
        title: "A deposit is demanded before inspection",
        prompt: "The advertiser says you must transfer a refundable reservation or inspection fee before the caretaker will show you the apartment. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "rental-2b1",
            optionKey: "refuse-preinspection-transfer",
            optionText: "Do not transfer the fee. Request an inspection and independently verify the advertiser and property before considering any payment.",
            feedback: "Correct. Do not let a claimed refundable fee bypass the basic checks. A transfer may be difficult to recover.",
            consequence: "You avoid paying before confirming that the property and offer are genuine.",
            nextStageId: "rental-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "rental-2b2",
            optionKey: "pay-refundable-fee",
            optionText: "Pay the fee because the advertiser promises to refund it after the inspection.",
            feedback: "A promise to refund does not protect you if the advertiser disappears or the account is not connected to a genuine rental.",
            consequence: "You may lose money before seeing the property.",
            nextStageId: "rental-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "rental-3a",
        stageKey: "inspection-arrangement",
        type: "decision",
        title: "You request a physical inspection",
        prompt: "The advertiser offers to arrange a viewing but insists that you must first send a deposit to reserve your place. What is the safest response?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "rental-3a1",
            optionKey: "inspect-before-commitment",
            optionText: "Arrange a safe viewing without paying an advance reservation fee, and confirm the property details with a trusted independent contact.",
            feedback: "Correct. Inspect the actual property and verify who is offering it before making a financial commitment.",
            consequence: "You make the decision based on the real property and verified authority rather than pressure.",
            nextStageId: "rental-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "rental-3a2",
            optionKey: "pay-to-book-viewing",
            optionText: "Send the deposit so the advertiser will agree to schedule the viewing.",
            feedback: "A viewing should not require an unverified transfer to a stranger. Pause until the property and advertiser can be checked.",
            consequence: "You risk losing money without gaining access to the property.",
            nextStageId: "rental-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "rental-3b",
        stageKey: "copied-identity-risk",
        type: "decision",
        title: "The advertiser sends documents",
        prompt: "The advertiser sends an identity document and a property photograph, but you cannot independently connect the person to the property. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "rental-3b1",
            optionKey: "verify-with-independent-property-contact",
            optionText: "Treat the documents as unverified and confirm the person's authority through a separately sourced owner, manager or reputable agency contact.",
            feedback: "Correct. Do not use the advertiser's own documents as the only proof of identity or authority.",
            consequence: "You avoid relying on potentially copied identity material.",
            nextStageId: "rental-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "rental-3b2",
            optionKey: "send-own-id-and-trust-theirs",
            optionText: "Send your own identity documents and accept theirs in return as proof of a fair transaction.",
            feedback: "Exchanging identity documents does not verify ownership or authority and may expose your personal information.",
            consequence: "You increase privacy exposure while the property remains unverified.",
            nextStageId: "rental-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "rental-3c",
        stageKey: "advertiser-blocks-independent-checks",
        type: "decision",
        title: "The advertiser discourages outside checks",
        prompt: "The advertiser says not to speak with neighbours or estate management and claims that only they can provide information. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "rental-3c1",
            optionKey: "walk-away-unless-checks-allowed",
            optionText: "Pause the deal. Proceed only if you can inspect the property and confirm the advertiser's authority through independent channels.",
            feedback: "Correct. A legitimate rental should withstand reasonable checks. You can walk away if access to verification is blocked.",
            consequence: "You avoid allowing the advertiser to control every source of information.",
            nextStageId: "rental-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "rental-3c2",
            optionKey: "obey-no-contact-instruction",
            optionText: "Follow the instruction and rely only on the advertiser because they say outside enquiries will delay the deal.",
            feedback: "An advertiser who blocks independent verification is creating a serious warning sign.",
            consequence: "You may proceed without knowing whether the person can legally offer the property.",
            nextStageId: "rental-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "rental-3d",
        stageKey: "deposit-already-sent",
        type: "decision",
        title: "You have already paid the deposit",
        prompt: "After transferring the fee, the advertiser stops responding and the caretaker cannot be reached. What should you do now?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "rental-3d1",
            optionKey: "report-transfer-and-preserve-records",
            optionText: "Contact your bank or payment provider promptly through an official channel, preserve the advert, chats and transfer reference, and report the suspected fraud.",
            feedback: "Correct. Ask the provider what investigation or recall options may be available. Do not assume the money can be recovered.",
            consequence: "You preserve evidence and take prompt steps to report the suspicious transfer.",
            nextStageId: "rental-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "rental-3d2",
            optionKey: "pay-another-fee",
            optionText: "Pay a second fee the advertiser requests to release the viewing or refund the first payment.",
            feedback: "Do not send more money to unlock a viewing or refund. Contact your bank or payment provider independently.",
            consequence: "You risk increasing your loss through repeated advance-fee demands.",
            nextStageId: "rental-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "rental-safe",
        stageKey: "verified-rental-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You verified before paying",
        prompt: "You refused to let a deposit demand replace verification. You independently checked the advertiser's authority, inspected the property and reviewed the rental terms before considering payment. Use a traceable payment method and keep signed agreements and receipts. If the advertiser blocks reasonable checks, walk away.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "rental-caution",
        stageKey: "exposure-limited-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have limited further exposure",
        prompt: "You stopped further payments and began reporting the suspicious transaction. Preserve the original listing, photographs, profile details, phone numbers, chats, account details and transfer receipt. Contact your bank or payment provider promptly through an official channel and ask what steps are available. Report the listing to the platform and appropriate authorities.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "rental-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your money or identity may be at risk",
        prompt: "Do not send additional money or identity documents. Preserve the listing, messages, phone numbers, payment details and receipts. Contact your bank or payment provider promptly through an official channel, report the account and listing to the platform, and warn anyone you referred to the advert. Be cautious of anyone demanding a fee to recover your deposit.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-event-ticket-resale-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-event-ticket-resale-qr-code-scam",
    title: "The Event Ticket Seller With a Duplicate QR Code",
    summary: "A social-media reseller offers discounted concert tickets and sends a convincing ticket image, but the QR code may be copied, invalid or already used.",
    scenarioBrief: "You want to attend a popular concert or festival. A reseller on social media claims to have spare tickets at a discount and sends a ticket screenshot with a QR code. They want a transfer to a personal account and say the ticket will be yours once they receive the receipt. You need to establish whether the seller and ticket are genuine before paying, and know what to do if you have already transferred money.",
    learnerContext: "Event ticket resale fraud • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise risks in unofficial event-ticket resale offers and copied ticket images.",
      "Verify ticket sellers and ticket validity through the event organiser or authorised ticketing platform.",
      "Avoid paying for screenshots, duplicate QR codes or tickets that cannot be transferred securely.",
      "Preserve evidence and report suspected ticket fraud promptly."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-fake-event-ticket-001",
        promptTitle: "Examine the reseller's ticket offer",
        instructions: "Review these fictional event-ticket messages. They are simulated training evidence and do not refer to a real event, organiser, seller or ticket.",
        simulatedEvidence: [
          {
            label: "Fictional resale advert",
            filename: "SIMULATED_event_ticket_resale.txt",
            content: "[SIMULATED ADVERT — FICTIONAL]\nTwo VIP tickets available for tonight's sold-out show. Selling below face value because plans changed. Send payment to my personal account and I will forward the ticket QR screenshots immediately. First person to pay gets them.\n\nThe advert provides no authorised resale listing or independently verifiable seller details.\n\nTraining clue: a screenshot can be copied, and a QR code image alone does not prove that a ticket is valid or unused.",
            simulated: true
          },
          {
            label: "Fictional seller follow-up",
            filename: "SIMULATED_ticket_seller_chat.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nSeller: I cannot use the official resale platform because the event is almost starting.\nSeller: The QR code is already in my gallery. Once you pay, I will send the image.\nSeller: Do not contact the organiser; they will not help with private sales.\n\nTraining clue: refusing official verification and insisting on an irreversible private transfer are warning signs.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "event-ticket-q1",
            question: "What is the safest way to confirm a ticket offered by an unknown reseller?",
            options: [
              { id: "a", text: "Pay for the QR screenshot because it looks like an official ticket" },
              { id: "b", text: "Check the event organiser's official ticketing or authorised resale process and confirm whether secure transfer is supported" },
              { id: "c", text: "Ask the seller to send a second screenshot from another angle" }
            ],
            correctOptionId: "b",
            explanation: "A QR image can be copied, duplicated or already used. Confirm ticket validity and transferability through the organiser or authorised ticketing provider, not through screenshots supplied by the seller."
          }
        ]
      }
    ],
    stages: [
      {
        id: "event-ticket-1",
        stageKey: "resale-ticket-offer",
        type: "decision",
        title: "A reseller offers discounted tickets",
        prompt: "An unfamiliar social-media account offers tickets to a sold-out event at a discount. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "event-ticket-1a",
            optionKey: "check-official-ticketing-channel",
            optionText: "Visit the event organiser's official page and ticketing provider to check authorised sales and resale arrangements.",
            feedback: "Correct. Establish the official ticketing route before engaging in a private sale.",
            consequence: "You have a trusted reference for checking whether the offer can be legitimate.",
            nextStageId: "event-ticket-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "event-ticket-1b",
            optionKey: "rush-to-buy-discount",
            optionText: "Pay immediately because the event is sold out and the reseller says the offer expires in minutes.",
            feedback: "Scarcity and time pressure are commonly used to bypass checks. Do not let them rush your payment.",
            consequence: "You may transfer money before confirming that the ticket exists or can be transferred.",
            nextStageId: "event-ticket-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "event-ticket-2a",
        stageKey: "seller-and-resale-verification",
        type: "decision",
        title: "The seller is not listed as an authorised reseller",
        prompt: "The event's official page does not identify this social-media account as an authorised seller. What should you do?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "event-ticket-2a1",
            optionKey: "use-authorised-transfer-route",
            optionText: "Ask the organiser or official ticketing provider whether a secure ticket transfer or authorised resale route exists, and use it if available.",
            feedback: "Correct. Confirm the process with the organiser or provider using contact details you find independently.",
            consequence: "You avoid relying on the reseller's own claims about the ticket.",
            nextStageId: "event-ticket-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "event-ticket-2a2",
            optionKey: "trust-reseller-profile",
            optionText: "Trust the seller because their profile contains event photos and comments from apparent customers.",
            feedback: "Photos and comments can be copied or manipulated. They do not establish ticket validity or seller authority.",
            consequence: "The ticket remains unverified while you consider a private transaction.",
            nextStageId: "event-ticket-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "event-ticket-2b",
        stageKey: "payment-before-ticket-transfer",
        type: "decision",
        title: "The seller demands payment first",
        prompt: "The reseller says you must transfer to a personal account before they send the ticket image. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "event-ticket-2b1",
            optionKey: "decline-unprotected-private-payment",
            optionText: "Do not transfer money. Proceed only through a verified ticketing or resale process that protects the transfer and confirms validity.",
            feedback: "Correct. A private transfer to an unknown person offers little assurance that a valid ticket will follow.",
            consequence: "You avoid sending money before the ticket can be securely transferred and checked.",
            nextStageId: "event-ticket-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "event-ticket-2b2",
            optionKey: "pay-for-screenshot",
            optionText: "Transfer the money and accept a screenshot as proof that the ticket is yours.",
            feedback: "A screenshot can be duplicated and may not represent a valid, unused or transferable ticket.",
            consequence: "You risk paying for an image that another person can also use.",
            nextStageId: "event-ticket-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "event-ticket-3a",
        stageKey: "qr-code-validity",
        type: "decision",
        title: "The seller sends a QR code image",
        prompt: "The reseller sends a QR code screenshot and says it proves the ticket is valid. How should you respond?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "event-ticket-3a1",
            optionKey: "verify-ticket-in-official-account",
            optionText: "Require the ticket to be transferred through the official ticketing account or platform, then confirm the ticket appears in your own account.",
            feedback: "Correct. Use the provider's supported transfer process. A screenshot alone cannot prove that a QR code is unused or assigned to you.",
            consequence: "You seek a verifiable ticket record rather than relying on a copied image.",
            nextStageId: "event-ticket-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "event-ticket-3a2",
            optionKey: "accept-qr-image",
            optionText: "Accept the QR image because it contains an event logo and a seat number.",
            feedback: "Logos and seat details can be copied into a fake or duplicated image. Confirm the ticket through the authorised provider.",
            consequence: "You may arrive with a QR code that is invalid or has already been used.",
            nextStageId: "event-ticket-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "event-ticket-3b",
        stageKey: "social-proof-check",
        type: "decision",
        title: "The seller points to positive comments",
        prompt: "The account shows several comments saying people received tickets. You cannot independently confirm who wrote them. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "event-ticket-3b1",
            optionKey: "verify-with-organiser",
            optionText: "Treat the comments as unverified and ask the event organiser or ticketing provider to confirm the seller and transfer process.",
            feedback: "Correct. Independent confirmation is more reliable than testimonials on the seller's own page.",
            consequence: "You avoid letting social proof replace a valid ticket-transfer check.",
            nextStageId: "event-ticket-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "event-ticket-3b2",
            optionKey: "trust-testimonials",
            optionText: "Proceed because several comments and likes make the account look genuine.",
            feedback: "Comments and likes can be fabricated or taken from unrelated transactions.",
            consequence: "You may trust a seller whose ticket inventory and authority remain unknown.",
            nextStageId: "event-ticket-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "event-ticket-3c",
        stageKey: "seller-blocks-official-check",
        type: "decision",
        title: "The seller discourages contacting the organiser",
        prompt: "The reseller says the organiser will cancel the ticket if you ask questions and insists that only private messages are safe. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "event-ticket-3c1",
            optionKey: "stop-and-contact-organiser",
            optionText: "Stop the transaction and contact the organiser or ticketing provider using independently obtained official details.",
            feedback: "Correct. A seller should not prevent you from confirming the ticket through the official channel.",
            consequence: "You retain control of verification and avoid a seller-controlled process.",
            nextStageId: "event-ticket-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "event-ticket-3c2",
            optionKey: "follow-private-instructions",
            optionText: "Follow the seller's instructions and avoid contacting the organiser so you do not lose the offer.",
            feedback: "Blocking independent checks is a serious warning sign. Do not let the seller control all the information.",
            consequence: "You may pay for a ticket that cannot be validated or transferred.",
            nextStageId: "event-ticket-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "event-ticket-3d",
        stageKey: "payment-already-made",
        type: "decision",
        title: "You have already paid for the ticket",
        prompt: "After transferring the money, the seller sends a QR image but then blocks you. What should you do?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "event-ticket-3d1",
            optionKey: "report-payment-and-preserve-evidence",
            optionText: "Contact your bank or payment provider promptly through an official channel, preserve the advert, chat and transfer reference, and report the account to the platform and organiser.",
            feedback: "Correct. Ask your provider what investigation or recall options may be available. Do not assume a completed transfer can be reversed.",
            consequence: "You preserve evidence and take prompt steps to report the suspected fraud.",
            nextStageId: "event-ticket-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "event-ticket-3d2",
            optionKey: "pay-ticket-recovery-seller",
            optionText: "Pay another account that claims it can validate the QR code or recover your money for a fee.",
            feedback: "An unsolicited ticket-validation or recovery offer may be another scam. Contact the organiser and your bank directly.",
            consequence: "You risk losing more money to a second fraudulent offer.",
            nextStageId: "event-ticket-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "event-ticket-safe",
        stageKey: "verified-ticket-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You verified the ticket transfer",
        prompt: "You checked the event's official ticketing arrangements and used an authorised transfer process. The ticket appeared in your own account and its details matched the event. Keep the official confirmation and avoid sharing ticket QR codes publicly, because exposed codes may be copied or misused.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "event-ticket-caution",
        stageKey: "exposure-limited-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have limited further exposure",
        prompt: "You stopped further payments and began reporting the suspicious seller. Preserve the original advert, account profile, phone number, chats, QR image and transfer receipt. Contact your bank or payment provider promptly through an official channel, and notify the event organiser or ticketing provider so they can assess the ticket and account.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "event-ticket-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your money or event access may be at risk",
        prompt: "Do not send more money or share additional personal or payment information. Do not assume the QR image will admit you to the event. Contact the organiser or ticketing provider through official channels to check the ticket, contact your bank promptly if you paid, and preserve the advert, messages, seller details and receipts. Report the account to the platform and beware of anyone demanding a fee to recover your money.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-bank-transfer-alert-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-bank-transfer-alert-payment-proof-scam",
    title: "The Customer Who Shows a Fake Bank Transfer Alert",
    summary: "A customer claims to have paid for goods and shows an SMS alert or transfer receipt, but the merchant's own bank account has not been credited.",
    scenarioBrief: "You are helping at a small shop in Nigeria. A customer buys several items and shows a bank transfer receipt and an SMS notification as proof of payment. They insist that the transfer is complete and ask you to release the goods quickly. Your own banking app does not show the credit. The customer says the network is delaying the update. Decide how to verify the payment and what to do if goods have already been released.",
    learnerContext: "Fake payment alert and merchant fraud • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 7,
    learningObjectives: [
      "Recognise that screenshots and SMS notifications are not conclusive proof that a payment has settled.",
      "Verify incoming transfers using the merchant's own bank or payment-provider account and official channels.",
      "Respond safely to pressure, network-delay explanations and claims of overpayment or reversal.",
      "Preserve transaction evidence and report suspected payment fraud promptly."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-fake-bank-alert-001",
        promptTitle: "Review the customer's payment proof",
        instructions: "Examine these fictional payment messages and receipt details. They are simulated training evidence and do not refer to a real bank, account, customer or transaction.",
        simulatedEvidence: [
          {
            label: "Fictional transfer receipt",
            filename: "SIMULATED_transfer_receipt.txt",
            content: "[SIMULATED RECEIPT — FICTIONAL]\nAmount: ₦185,000\nBeneficiary: SAMPLE MERCHANT\nStatus shown on image: SUCCESSFUL\nReference: DEMO-TRX-000123\n\nThe customer presents this image on a phone. The merchant's own bank or payment-provider account does not show the expected credit.\n\nTraining clue: a receipt image can be edited or may relate to a different transaction. Confirm the credit independently in your own account.",
            simulated: true
          },
          {
            label: "Fictional SMS notification",
            filename: "SIMULATED_bank_sms.txt",
            content: "[SIMULATED SMS — FICTIONAL]\nCREDIT ALERT: Your account has been credited with NGN 185,000.00. Ref: DEMO-TRX-000123.\n\nThe sender name appears similar to a bank notification, but the message is displayed on the customer's device and is not independently verified.\n\nTraining clue: sender names and displayed messages can be spoofed. Do not rely on a customer's phone as proof that your account received funds.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "bank-alert-q1",
            question: "What should a merchant do when a customer shows a transfer receipt but the merchant's account has not been credited?",
            options: [
              { id: "a", text: "Release the goods because the receipt image says successful" },
              { id: "b", text: "Wait and verify the credit in the merchant's own bank or payment-provider account through an official channel" },
              { id: "c", text: "Accept the customer's SMS as proof and resolve any difference later" }
            ],
            correctOptionId: "b",
            explanation: "A screenshot or SMS displayed by the payer does not prove that the merchant received the money. Confirm the credit in your own account or with your provider through an official channel before releasing goods."
          }
        ]
      }
    ],
    stages: [
      {
        id: "bank-alert-1",
        stageKey: "customer-shows-payment-proof",
        type: "decision",
        title: "A customer says the transfer is complete",
        prompt: "The customer shows a successful transfer receipt and asks you to hand over the goods. Your own account does not show the payment. What should you do?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "bank-alert-1a",
            optionKey: "verify-in-own-account",
            optionText: "Check your own bank or payment-provider account and confirm the credit through an official channel before releasing the goods.",
            feedback: "Correct. The beneficiary must confirm receipt in their own account. The payer's screenshot is not proof of settlement.",
            consequence: "You keep control of the goods until the payment is independently confirmed.",
            nextStageId: "bank-alert-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "bank-alert-1b",
            optionKey: "release-on-screenshot",
            optionText: "Release the goods because the receipt contains your business name and says successful.",
            feedback: "A receipt can be altered or refer to a transaction that did not reach your account. Verify the credit yourself.",
            consequence: "You may lose goods without receiving payment.",
            nextStageId: "bank-alert-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "bank-alert-2a",
        stageKey: "no-credit-visible",
        type: "decision",
        title: "The credit is not visible",
        prompt: "The customer says the bank network is slow and asks you to trust the receipt. What should you do next?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "bank-alert-2a1",
            optionKey: "wait-for-confirmed-credit",
            optionText: "Explain that you can release the goods once the credit appears in your account or your provider confirms it through an official channel.",
            feedback: "Correct. A claimed network delay does not change the need to confirm receipt before handing over goods.",
            consequence: "You avoid turning an unconfirmed payment into a business loss.",
            nextStageId: "bank-alert-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "bank-alert-2a2",
            optionKey: "trust-customer-network-explanation",
            optionText: "Accept the customer's explanation and release the goods while waiting for the alert to arrive.",
            feedback: "Do not release goods based on a promise that payment will appear later. Confirm receipt first.",
            consequence: "You expose the business to a loss if no payment was made.",
            nextStageId: "bank-alert-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "bank-alert-2b",
        stageKey: "goods-released-unconfirmed",
        type: "decision",
        title: "You released the goods before confirming payment",
        prompt: "The customer has left with the goods. Your account still shows no credit. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "bank-alert-2b1",
            optionKey: "preserve-details-and-contact-provider",
            optionText: "Preserve the receipt, messages, CCTV or sales records and customer details lawfully available, then contact your bank or payment provider through an official channel.",
            feedback: "Correct. Preserve the records and ask your provider to check whether any transfer was received. Report suspected fraud through appropriate channels.",
            consequence: "You preserve evidence and begin a formal enquiry without relying on the customer's claims.",
            nextStageId: "bank-alert-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "bank-alert-2b2",
            optionKey: "send-more-goods-to-resolve",
            optionText: "Send the customer additional goods or a refund to settle the disagreement quickly.",
            feedback: "Do not send more value when the original payment is unconfirmed. First establish what happened through your provider.",
            consequence: "You may increase the loss from an unverified transaction.",
            nextStageId: "bank-alert-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "bank-alert-3a",
        stageKey: "customer-offers-alternate-proof",
        type: "decision",
        title: "The customer offers another screenshot",
        prompt: "The customer sends a second screenshot and says it proves the transaction was successful. Your account still shows no credit. What should you do?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "bank-alert-3a1",
            optionKey: "rely-on-provider-confirmation",
            optionText: "Ignore screenshots as settlement proof and ask your bank or payment provider to confirm the transaction using your own account details.",
            feedback: "Correct. Use your provider's official app, statement or verified support channel. Do not use a phone number supplied by the customer.",
            consequence: "You rely on the financial institution's records rather than customer-provided images.",
            nextStageId: "bank-alert-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "bank-alert-3a2",
            optionKey: "accept-second-screenshot",
            optionText: "Accept the second screenshot because two images make the payment more convincing.",
            feedback: "Multiple screenshots can still be fabricated or refer to the same unconfirmed transfer.",
            consequence: "You may mistake repeated claims for independent payment confirmation.",
            nextStageId: "bank-alert-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "bank-alert-3b",
        stageKey: "customer-pressures-release",
        type: "decision",
        title: "The customer becomes impatient",
        prompt: "The customer raises their voice and says you are accusing them of dishonesty. What is the safest response?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "bank-alert-3b1",
            optionKey: "calm-payment-policy",
            optionText: "Stay calm and explain that the same payment-confirmation rule applies to every customer: goods are released only after the credit is confirmed.",
            feedback: "Correct. Apply a consistent business process without making personal accusations or escalating the confrontation.",
            consequence: "You maintain a professional boundary and protect the transaction.",
            nextStageId: "bank-alert-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "bank-alert-3b2",
            optionKey: "give-in-to-pressure",
            optionText: "Release the goods to avoid an argument and trust that the transfer will eventually arrive.",
            feedback: "Pressure does not confirm payment. Keep the goods until your account or provider confirms receipt.",
            consequence: "You accept a financial risk to end an uncomfortable conversation.",
            nextStageId: "bank-alert-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "bank-alert-3c",
        stageKey: "customer-claims-overpayment",
        type: "decision",
        title: "A new message claims an overpayment",
        prompt: "The customer later sends an edited-looking alert claiming they accidentally transferred too much and asks you to refund the difference. Your account still shows no credit. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "bank-alert-3c1",
            optionKey: "never-refund-unreceived-funds",
            optionText: "Do not refund anything. Check your own account and contact your provider through an official channel to establish whether any funds were actually received.",
            feedback: "Correct. Never return an alleged overpayment that does not appear as cleared funds in your own account.",
            consequence: "You avoid sending your own money in response to a fabricated overpayment claim.",
            nextStageId: "bank-alert-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "bank-alert-3c2",
            optionKey: "refund-claimed-overpayment",
            optionText: "Refund the difference to the account number the customer sends so the matter can be closed.",
            feedback: "A claimed overpayment is not proof that money arrived. You could send your own funds to a fraudster.",
            consequence: "You may lose additional money through a fake refund request.",
            nextStageId: "bank-alert-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "bank-alert-3d",
        stageKey: "merchant-reports-suspected-fraud",
        type: "decision",
        title: "You suspect the payment alert was fabricated",
        prompt: "You have evidence that the customer may have used a fake alert and the goods are gone. What should you do?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "bank-alert-3d1",
            optionKey: "make-formal-report",
            optionText: "Keep the original records, report the incident to your bank or payment provider and the appropriate authorities, and avoid publicly posting sensitive customer or account data.",
            feedback: "Correct. Preserve evidence and use official reporting channels. Protect personal information while the matter is investigated.",
            consequence: "You support a proper investigation and avoid creating additional privacy or safety risks.",
            nextStageId: "bank-alert-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "bank-alert-3d2",
            optionKey: "publicly-post-customer-details",
            optionText: "Post the customer's phone number, face and bank details publicly to force a response.",
            feedback: "Publicly exposing personal or financial details can harm the wrong person and create legal and privacy risks. Use official reporting channels.",
            consequence: "You may create further harm and compromise a proper investigation.",
            nextStageId: "bank-alert-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "bank-alert-safe",
        stageKey: "payment-confirmed-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You verified the payment before release",
        prompt: "You used your own bank or payment-provider account to confirm that funds were received before handing over goods. A payer's screenshot, SMS or verbal assurance is not enough. Maintain a consistent payment-confirmation process for every customer, and keep transaction records securely.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "bank-alert-caution",
        stageKey: "exposure-limited-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have limited further exposure",
        prompt: "You stopped further transfers or refunds and began checking the transaction through official channels. Preserve the customer's payment proof, messages, transaction references, sales records and any relevant CCTV according to your retention and privacy practices. Contact your bank or payment provider promptly and report suspected fraud through appropriate channels.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "bank-alert-risk",
        stageKey: "financial-loss-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your goods or money may be at risk",
        prompt: "Do not release more goods or send a refund for funds that are not confirmed in your account. Preserve the original messages, receipt images, phone number, sales records and transaction details. Contact your bank or payment provider promptly through an official channel and report the suspected fraud. Avoid publicly sharing sensitive personal or financial information.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-legal-threat-payment-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-court-summons-police-threat-payment-scam",
    title: "The Fake Court Notice That Demands an Urgent Settlement",
    summary: "A message impersonating a legal or law-enforcement office threatens arrest unless the recipient pays an immediate 'settlement' into a private account or wallet.",
    scenarioBrief: "You receive a formal-looking email and WhatsApp message claiming that a complaint has been filed against you. The sender uses official-sounding language, a copied crest and a case reference, and threatens arrest unless you pay a settlement fee today. A caller then claims to be an intermediary who can make the matter disappear. You must distinguish a genuine official process from an intimidation scam, verify the claim safely and preserve evidence.",
    learnerContext: "Impersonated legal and law-enforcement authority • Nigeria",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    learningObjectives: [
      "Assess impersonation indicators in threatening legal or law-enforcement messages without assuming every notice is fraudulent.",
      "Verify case references and official contacts through independently sourced institutional channels.",
      "Recognise demands for private transfers, secrecy and unofficial settlement as high-risk indicators.",
      "Preserve digital evidence and report suspected impersonation without obstructing a genuine lawful process."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-fake-legal-threat-001",
        promptTitle: "Analyse the threatening notice and follow-up call",
        instructions: "Review the fictional notice and chat transcript. They are simulated training materials and do not represent a real court, police unit, case, lawyer or official.",
        simulatedEvidence: [
          {
            label: "Fictional legal enforcement notice",
            filename: "SIMULATED_case_notice.txt",
            content: "[SIMULATED NOTICE — FICTIONAL]\nNOTICE OF URGENT SETTLEMENT\nReference: DEMO/CASE/2026/041\nYou are required to pay an administrative settlement of ₦250,000 within six hours to prevent immediate arrest. Transfer to the designated account below and send proof to this WhatsApp number. Do not contact the court registry or police station, as doing so may delay the process.\n\nNo verifiable court registry contact, official payment instruction or independently checkable case information is supplied.\n\nTraining clue: a formal layout and case reference do not authenticate a notice. A demand to pay a private account to stop arrest is a serious warning sign.",
            simulated: true
          },
          {
            label: "Fictional follow-up message",
            filename: "SIMULATED_intermediary_chat.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nCaller: I work with the officers handling your file. I can settle this quietly if you send the money now.\nCaller: Do not tell anyone or visit the station. I will send you a clearance letter after payment.\nCaller: If you verify the reference, the opportunity to resolve it privately will disappear.\n\nTraining clue: secrecy, urgency and payment to an individual are inconsistent with safe independent verification.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "legal-threat-q1",
            question: "What is the safest way to respond to a threatening notice that demands private payment to prevent arrest?",
            options: [
              { id: "a", text: "Pay first and verify later because the notice contains a case reference and official-looking crest" },
              { id: "b", text: "Preserve the message and independently contact the relevant institution through verified official channels to confirm whether the notice and case are genuine" },
              { id: "c", text: "Ask the caller to send an identity card and then transfer the money if it looks official" }
            ],
            correctOptionId: "b",
            explanation: "Official-looking documents and identity images can be copied. Verify the claim directly with the relevant institution using contact details obtained independently, and do not pay an unofficial intermediary."
          }
        ]
      }
    ],
    stages: [
      {
        id: "legal-threat-1",
        stageKey: "threatening-official-notice",
        type: "decision",
        title: "A threatening notice arrives",
        prompt: "A message claims a case has been opened against you and demands ₦250,000 within six hours to prevent arrest. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "legal-threat-1a",
            optionKey: "preserve-and-verify-notice",
            optionText: "Preserve the original message and independently verify the claimed case with the relevant institution using contact details from its official source.",
            feedback: "Correct. A case reference or official-looking crest is not proof. Preserve the evidence and verify through a channel not supplied by the sender.",
            consequence: "You avoid acting under intimidation while allowing a genuine matter to be checked properly.",
            nextStageId: "legal-threat-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "legal-threat-1b",
            optionKey: "pay-before-deadline",
            optionText: "Pay immediately because the sender claims an arrest will happen if the deadline passes.",
            feedback: "Threats and countdowns are designed to pressure people into bypassing verification. Do not pay an unofficial demand.",
            consequence: "You may transfer money to an impersonator and remain exposed to further demands.",
            nextStageId: "legal-threat-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "legal-threat-2a",
        stageKey: "case-reference-check",
        type: "decision",
        title: "You examine the case reference",
        prompt: "The reference looks plausible, but the notice provides only a WhatsApp number. How should you check it?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "legal-threat-2a1",
            optionKey: "contact-registry-independently",
            optionText: "Find the relevant court registry or institution's contact details independently and ask whether the reference and notice can be verified.",
            feedback: "Correct. Do not use only the phone number, link or contact person in the suspicious message.",
            consequence: "You check the claim against an independent institutional source.",
            nextStageId: "legal-threat-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "legal-threat-2a2",
            optionKey: "message-number-on-notice",
            optionText: "Send your personal details to the WhatsApp number and ask the sender to confirm the case.",
            feedback: "The sender controls that number and can simply repeat the claim. You have not independently verified anything.",
            consequence: "You may disclose additional personal information to an impersonator.",
            nextStageId: "legal-threat-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "legal-threat-2b",
        stageKey: "payment-demand",
        type: "decision",
        title: "The sender gives you a private account",
        prompt: "The sender says the settlement must be paid into an individual's bank account or wallet and that no official receipt will be issued until later. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "legal-threat-2b1",
            optionKey: "refuse-unofficial-payment",
            optionText: "Do not transfer money. Preserve the payment instructions and verify any genuine obligation directly with the relevant institution.",
            feedback: "Correct. Do not treat a private account or promise of a later receipt as an official payment route.",
            consequence: "You avoid making an unverified payment and retain evidence for reporting.",
            nextStageId: "legal-threat-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "legal-threat-2b2",
            optionKey: "pay-private-account",
            optionText: "Transfer the money to the private account because the sender says it is an approved settlement agent.",
            feedback: "The sender's claim does not establish that the account belongs to an authorised institution or payment channel.",
            consequence: "You risk losing money to an impersonator and receiving further demands.",
            nextStageId: "legal-threat-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "legal-threat-3a",
        stageKey: "independent-institution-check",
        type: "decision",
        title: "The institution cannot immediately confirm the reference",
        prompt: "The official contact says they cannot confirm the reference during your first call and advises you to submit the notice for checking. What should you do?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "legal-threat-3a1",
            optionKey: "follow-official-verification-process",
            optionText: "Follow the institution's published verification process, keep a record of the enquiry and seek qualified legal assistance if a genuine legal matter is indicated.",
            feedback: "Correct. An inability to confirm immediately is not proof either way. Continue through the institution's official process and obtain appropriate advice.",
            consequence: "You avoid both panic-payment and dismissing a potentially genuine matter without checking.",
            nextStageId: "legal-threat-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "legal-threat-3a2",
            optionKey: "assume-no-case-exists",
            optionText: "Assume the notice is definitely fake because the first person you called could not find the reference.",
            feedback: "A failed first search does not conclusively establish that no genuine matter exists. Follow the official verification process.",
            consequence: "You may ignore a legitimate communication that needs further checking.",
            nextStageId: "legal-threat-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 15
          }
        ]
      },
      {
        id: "legal-threat-3b",
        stageKey: "sender-supplies-proof",
        type: "decision",
        title: "The sender sends an identity card",
        prompt: "The caller sends a photograph of an identity card and a document bearing a crest. What is the safest interpretation?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "legal-threat-3b1",
            optionKey: "verify-identity-through-institution",
            optionText: "Treat the images as unverified and ask the institution through its official channel whether the person and notice are genuine.",
            feedback: "Correct. Images can be copied or altered. The institution should independently confirm the identity and process.",
            consequence: "You avoid treating easily copied images as authentication.",
            nextStageId: "legal-threat-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "legal-threat-3b2",
            optionKey: "trust-official-looking-id",
            optionText: "Trust the caller because the identity card and crest look convincing.",
            feedback: "A convincing image does not prove the person is who they claim to be or that the payment demand is genuine.",
            consequence: "You may be manipulated by copied official material.",
            nextStageId: "legal-threat-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "legal-threat-3c",
        stageKey: "secrecy-and-intermediary-pressure",
        type: "decision",
        title: "An intermediary promises to make it disappear",
        prompt: "A second caller claims to know the officers and offers to make the case disappear if you keep the arrangement secret. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "legal-threat-3c1",
            optionKey: "reject-secret-intermediary",
            optionText: "End the private payment discussion, preserve both contacts and report the suspected impersonation through independently verified institutional channels.",
            feedback: "Correct. Secrecy and unofficial intervention are strong warning signs. Keep the evidence and report the conduct.",
            consequence: "You avoid a second layer of manipulation and retain a record of the approach.",
            nextStageId: "legal-threat-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "legal-threat-3c2",
            optionKey: "pay-intermediary",
            optionText: "Pay the intermediary because they claim they can prevent arrest without involving the institution.",
            feedback: "An intermediary's claim is not proof of authority. Paying them may expose you to another demand.",
            consequence: "You may lose more money while the underlying claim remains unresolved.",
            nextStageId: "legal-threat-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "legal-threat-3d",
        stageKey: "payment-already-sent",
        type: "decision",
        title: "You have already paid",
        prompt: "After transferring money, the sender demands an additional 'clearance' fee and threatens to publish your details. What should you do?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "legal-threat-3d1",
            optionKey: "stop-payment-and-report",
            optionText: "Do not pay again. Contact your bank or payment provider promptly through an official channel, preserve all messages and transaction details, and report the threats.",
            feedback: "Correct. Stop further payments, preserve evidence and ask your provider what investigation or recall options may be available.",
            consequence: "You limit further loss and create a record of the suspected fraud and intimidation.",
            nextStageId: "legal-threat-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "legal-threat-3d2",
            optionKey: "pay-clearance-fee",
            optionText: "Pay the extra clearance fee because the sender threatens to expose you.",
            feedback: "Threats are being used to extract more money. Do not continue the payment chain.",
            consequence: "You risk further financial loss and continued extortion.",
            nextStageId: "legal-threat-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "legal-threat-safe",
        stageKey: "verified-process-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "You used independent verification",
        prompt: "You did not treat the message, crest, case reference or caller's identity images as proof. You preserved the notice and contacted the relevant institution through independently sourced official details. If the matter is genuine, follow the formal process and seek qualified legal assistance. Do not ignore a legitimate notice, but never pay an unofficial intermediary to make a threat disappear.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "legal-threat-caution",
        stageKey: "exposure-limited-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "You have limited further exposure",
        prompt: "You stopped additional payments and began reporting the suspected impersonation. Preserve the original notice, email headers if available, phone numbers, caller details, chats, payment instructions and transaction references. Contact your bank or payment provider promptly through an official channel if you paid, and report the threats through verified institutional or appropriate law-enforcement channels.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "legal-threat-risk",
        stageKey: "high-risk-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "Your money or personal information may be at risk",
        prompt: "Do not send further money or disclose more personal information. Preserve all notices, identity images, messages, phone numbers, account details and transaction receipts. Contact your bank or payment provider promptly if you paid, verify any claimed legal matter through independently sourced official channels, and report suspected impersonation or extortion. If an actual legal notice is confirmed, use the formal process and seek qualified legal advice.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-vendor-bank-detail-change-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "vendor-bank-account-change-invoice-interception",
    title: "The Supplier Email That Quietly Changes the Bank Account",
    summary: "A business receives a convincing supplier email requesting an urgent change to invoice payment details, but the message may come from a compromised or lookalike account.",
    scenarioBrief: "You handle payments for a Nigerian business. An email arrives in an existing supplier conversation with a revised invoice and new bank details. The sender says the supplier has changed banks and asks you to pay before close of business. The email appears familiar and references a real outstanding invoice, but the account name differs slightly. You must assess the change, coordinate verification and respond if a transfer has already been made.",
    learnerContext: "Supplier impersonation and business email compromise • Nigeria",
    difficulty: "advanced",
    estimatedMinutes: 10,
    learningObjectives: [
      "Identify indicators of supplier impersonation, email compromise and invoice-payment redirection.",
      "Validate bank-detail changes using a previously established trusted contact channel and dual approval.",
      "Avoid relying on reply-to addresses, familiar email threads or caller-supplied contact details as sole verification.",
      "Coordinate prompt bank notification, internal containment and evidence preservation after a suspected fraudulent transfer."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-vendor-bank-change-001",
        promptTitle: "Analyse the supplier's revised payment instruction",
        instructions: "Review the fictional email and invoice comparison. These are simulated training materials and do not identify a real supplier, bank, company or account.",
        simulatedEvidence: [
          {
            label: "Fictional supplier email",
            filename: "SIMULATED_supplier_bank_change.eml.txt",
            content: "[SIMULATED EMAIL — FICTIONAL]\nFrom: accounts@northstar-suppllers.example\nSubject: URGENT: Updated bank details for Invoice NS-2048\n\nGood afternoon,\nPlease note that our bank has changed. Kindly disregard the account on the previous invoice and remit today's payment to the new account below before 4:00 PM to avoid delivery suspension. Please keep this update within the accounts team while our transition is completed.\n\nThe message is part of an existing email thread. The sender address contains a subtle spelling difference from the supplier's previously verified domain.\n\nTraining clue: an existing thread can be compromised or spoofed. Urgency, secrecy and changed payment details require out-of-band verification.",
            simulated: true
          },
          {
            label: "Fictional invoice comparison",
            filename: "SIMULATED_invoice_comparison.txt",
            content: "[SIMULATED DOCUMENT — FICTIONAL]\nOriginal invoice: NS-2048\nSupplier: Northstar Supplies Ltd\nBeneficiary name: NORTHSTAR SUPPLIES LTD\nPreviously verified account: ending 4412\n\nRevised invoice: NS-2048-R1\nBeneficiary name: NORTHSTAR SUPPLY SERVICES\nNew account: ending 9087\n\nAmount and invoice number are unchanged. No signed amendment or independently confirmed bank-change notice is attached.\n\nTraining clue: a matching invoice number and amount do not validate a changed beneficiary or account.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "vendor-change-q1",
            question: "What is the strongest verification step before paying an invoice with changed bank details?",
            options: [
              { id: "a", text: "Reply to the email and ask the sender to confirm the new account" },
              { id: "b", text: "Call a previously verified supplier contact using a number already held in company records, then follow the organisation's independent approval process" },
              { id: "c", text: "Pay a small test amount to the new account and ask the sender to confirm receipt" }
            ],
            correctOptionId: "b",
            explanation: "A reply may reach an attacker controlling the email thread. Verify the change using a previously established trusted contact channel and require the normal independent approval controls before changing beneficiary details."
          }
        ]
      }
    ],
    stages: [
      {
        id: "vendor-change-1",
        stageKey: "unexpected-bank-change",
        type: "decision",
        title: "A familiar supplier sends new bank details",
        prompt: "An email in an existing supplier thread requests an urgent bank-account change for a genuine outstanding invoice. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "vendor-change-1a",
            optionKey: "freeze-payment-and-verify",
            optionText: "Pause payment and verify the change with a previously trusted supplier contact using contact details already held in company records.",
            feedback: "Correct. Treat every beneficiary change as a high-risk request and verify it through a separate, established channel.",
            consequence: "You prevent the email conversation itself from becoming the only source of authority for a payment change.",
            nextStageId: "vendor-change-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "vendor-change-1b",
            optionKey: "pay-before-cutoff",
            optionText: "Update the beneficiary and pay before the stated deadline because the invoice and conversation are familiar.",
            feedback: "A real invoice can be intercepted or altered. Familiarity with the thread does not authenticate new payment instructions.",
            consequence: "You may redirect a legitimate supplier payment to an attacker-controlled account.",
            nextStageId: "vendor-change-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "vendor-change-2a",
        stageKey: "independent-contact-check",
        type: "decision",
        title: "You prepare to verify the change",
        prompt: "The email provides a phone number for the supplier's new finance officer. How should you use it?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "vendor-change-2a1",
            optionKey: "use-recorded-contact",
            optionText: "Call the supplier using a previously verified number from your vendor records or an independently confirmed official source, not the number in the email.",
            feedback: "Correct. A number supplied in the suspicious message may be controlled by the same attacker.",
            consequence: "You move verification outside the potentially compromised communication channel.",
            nextStageId: "vendor-change-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "vendor-change-2a2",
            optionKey: "call-email-supplied-number",
            optionText: "Call the new number in the email because it is described as the supplier's finance department.",
            feedback: "The sender controls the information in the email. A call to a supplied number may simply connect you to the impersonator.",
            consequence: "You may receive false confirmation from someone involved in the attempted redirection.",
            nextStageId: "vendor-change-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "vendor-change-2b",
        stageKey: "payment-already-initiated",
        type: "decision",
        title: "The payment process has already started",
        prompt: "You entered the new beneficiary details, and a colleague is preparing to authorise the transfer. What is the safest immediate action?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "vendor-change-2b1",
            optionKey: "halt-pending-approval",
            optionText: "Stop the pending payment and beneficiary change, alert the authorised approver and begin independent supplier verification.",
            feedback: "Correct. Use the available payment controls to pause the transaction before funds leave the business.",
            consequence: "You create an opportunity to catch the redirection before the transfer is completed.",
            nextStageId: "vendor-change-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "vendor-change-2b2",
            optionKey: "approve-to-avoid-delay",
            optionText: "Approve the payment because the colleague has checked that the invoice amount matches the purchase order.",
            feedback: "A matching amount and purchase order do not validate a changed beneficiary. Payment details must be verified separately.",
            consequence: "A fraudulent account may receive a legitimate supplier payment.",
            nextStageId: "vendor-change-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "vendor-change-3a",
        stageKey: "supplier-contact-response",
        type: "decision",
        title: "The known supplier contact answers",
        prompt: "The contact from your existing vendor records says they did not request a bank change and asks you to forward the suspicious email. What should you do?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "vendor-change-3a1",
            optionKey: "report-possible-compromise",
            optionText: "Do not use the new details. Notify the supplier through the verified channel, alert your internal finance or security team, and preserve the original email with its headers.",
            feedback: "Correct. The supplier may need to investigate a compromised mailbox or spoofed domain, while your organisation protects its payment process.",
            consequence: "You coordinate containment and preserve technical evidence for investigation.",
            nextStageId: "vendor-change-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "vendor-change-3a2",
            optionKey: "forward-and-continue-payment",
            optionText: "Forward the message to the supplier and continue paying the revised account while they investigate.",
            feedback: "Do not proceed with the disputed beneficiary. Forwarding the email does not make the new payment instruction safe.",
            consequence: "Your organisation may still send funds to the fraudulent account.",
            nextStageId: "vendor-change-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "vendor-change-3b",
        stageKey: "attacker-controlled-confirmation",
        type: "decision",
        title: "The supplied number confirms the change",
        prompt: "The person who answers the email-supplied number confidently confirms the new account and repeats details from the invoice. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "vendor-change-3b1",
            optionKey: "seek-second-independent-control",
            optionText: "Treat that confirmation as untrusted and contact the supplier through the previously verified contact route before making any change.",
            feedback: "Correct. Information about the invoice may have been obtained from the email thread. Confirmation must come from a channel independent of the request.",
            consequence: "You prevent an attacker from validating their own instructions.",
            nextStageId: "vendor-change-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "vendor-change-3b2",
            optionKey: "accept-confident-confirmation",
            optionText: "Accept the confirmation because the person knows the invoice number and amount.",
            feedback: "Invoice details may be visible to someone who has intercepted the conversation. They do not prove authority over the supplier account.",
            consequence: "You may rely on an attacker-controlled verification loop.",
            nextStageId: "vendor-change-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "vendor-change-3c",
        stageKey: "dual-approval-review",
        type: "decision",
        title: "The payment is paused for review",
        prompt: "The supplier confirms the change was not authorised. A senior colleague says the business should still pay the new account because the supplier is waiting. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "vendor-change-3c1",
            optionKey: "enforce-beneficiary-change-controls",
            optionText: "Keep the payment blocked, document the attempted change and require the supplier to complete the organisation's independently verified beneficiary-change process before any payment.",
            feedback: "Correct. A verbal instruction or seniority does not replace payment controls. Require documented verification and the normal dual-approval process.",
            consequence: "You preserve separation of duties and prevent an unauthorised account change.",
            nextStageId: "vendor-change-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "vendor-change-3c2",
            optionKey: "override-control-for-urgency",
            optionText: "Allow the senior colleague to override the process to avoid delaying the supplier.",
            feedback: "Urgency should not bypass a control designed to prevent payment diversion. Escalate the issue through the organisation's approved process.",
            consequence: "A rushed override may expose the business to a significant fraudulent transfer.",
            nextStageId: "vendor-change-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "vendor-change-3d",
        stageKey: "transfer-sent-to-new-account",
        type: "decision",
        title: "The transfer has been sent",
        prompt: "The supplier says no payment arrived, and your bank confirms that the transfer went to the new beneficiary. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "vendor-change-3d1",
            optionKey: "urgent-bank-recall-and-incident-response",
            optionText: "Contact your bank immediately through an official channel to report suspected payment diversion and request urgent recall or tracing; alert internal finance and security teams and preserve the email evidence.",
            feedback: "Correct. Time matters. Ask the bank what recall, trace or beneficiary-bank notification steps are possible, while preserving the full incident record.",
            consequence: "You initiate an urgent response, although recovery is not guaranteed.",
            nextStageId: "vendor-change-caution",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "vendor-change-3d2",
            optionKey: "pay-supplier-again-and-investigate-later",
            optionText: "Pay the supplier again using the original account and investigate the first transfer later.",
            feedback: "Do not make another payment before coordinating with your bank and internal incident team. First establish exposure and prevent additional loss.",
            consequence: "The business may suffer a second loss while the first transfer remains unresolved.",
            nextStageId: "vendor-change-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "vendor-change-safe",
        stageKey: "payment-protected-outcome",
        type: "outcome",
        riskOutcomeScore: 20,
        title: "You prevented the payment diversion",
        prompt: "You paused the transaction and verified the supplier's instructions using a previously established trusted contact route. You preserved the email and notified the supplier and internal teams. Keep beneficiary changes subject to documented independent verification and dual approval. Treat future changes as high risk even when they arrive in an existing email thread.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "vendor-change-caution",
        stageKey: "incident-response-outcome",
        type: "outcome",
        riskOutcomeScore: 35,
        title: "You have initiated an incident response",
        prompt: "The transfer may have reached an unauthorised beneficiary. Contact your bank immediately through an official channel and request tracing, recall or other available action. Notify internal finance and security leadership and the genuine supplier using trusted contact details. Preserve the original email with headers, revised invoice, approval records, beneficiary details, bank references and relevant communications. Recovery is not guaranteed.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "vendor-change-risk",
        stageKey: "financial-exposure-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "The business may have suffered payment diversion",
        prompt: "Stop further payments to the changed beneficiary. Contact your bank promptly through an official channel, alert internal finance and security teams, and notify the genuine supplier using a previously verified contact route. Preserve the email headers, invoice versions, account details, approvals, messages and transaction references. Do not pay a second invoice until the incident is understood and the legitimate beneficiary is confirmed.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-insurance-claim-agent-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-insurance-claim-recovery-agent",
    title: "The Insurance Agent Who Promises a Claim Payout for a Fee",
    summary: "A caller claims to represent an insurer and says an old or pending claim can be released immediately if you pay a processing charge and share sensitive details.",
    scenarioBrief: "You receive a call and follow-up message from someone claiming to be an insurance claims officer. They know a few general details about an insurance policy and say a compensation payment is waiting. They demand a small release fee, request your bank details and a one-time password, and warn that the claim will expire today. Decide how to verify the claim and protect yourself.",
    learnerContext: "Insurance claim impersonation and advance-fee fraud • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 9,
    learningObjectives: [
      "Recognise advance-fee tactics in fake insurance claim and compensation messages.",
      "Verify an insurer and claim status using contact details obtained independently.",
      "Protect account credentials, card details and one-time passwords from callers.",
      "Respond promptly and preserve evidence when money or sensitive information may have been exposed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-insurance-claim-agent-001",
        promptTitle: "Review the alleged claim-release message",
        instructions: "Examine the fictional message and payment request. All names, policy details, phone numbers and references are simulated and do not identify a real insurer or customer.",
        simulatedEvidence: [
          {
            label: "Fictional claims notification",
            filename: "SIMULATED_claim_release_message.txt",
            content: "[SIMULATED MESSAGE — FICTIONAL]\nINSURANCE CLAIMS DESK\nReference: CLM-2048-NG\n\nYour compensation claim has been approved for immediate release. To activate the payment, transfer a refundable processing fee of ₦18,500 to the agent's personal account before 5:00 PM today. Send your bank name, account details and the OTP you receive so we can complete the credit. Failure to act today will result in forfeiture.\n\nReply to this number for payment instructions.\n\nTraining clues: a personal-account fee, urgency, an OTP request and contact through an unverified number are serious warning signs.",
            simulated: true
          },
          {
            label: "Fictional caller notes",
            filename: "SIMULATED_claim_agent_call_notes.txt",
            content: "[SIMULATED CALL NOTES — FICTIONAL]\nCaller says they are a claims officer. They know the first name on the policy and mention that the customer once contacted an insurance company. They will not provide a verifiable office extension and insist that the customer must not call the general customer-service line because it will delay payment.\n\nTraining clue: limited personal knowledge does not prove identity. A legitimate claim must be checked through the insurer's independently sourced official channel.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "insurance-claim-q1",
            question: "Which action is the safest way to check whether the claim and payment request are genuine?",
            options: [
              { id: "a", text: "Pay the refundable fee because the caller knows the policyholder's first name" },
              { id: "b", text: "Contact the insurer using the official number or channel independently obtained from trusted policy documents or its verified website" },
              { id: "c", text: "Send the OTP but ask the caller to prove the claim afterwards" }
            ],
            correctOptionId: "b",
            explanation: "Personal details can be obtained or guessed. Verify the claim through an independently sourced official insurer channel, and never disclose an OTP or pay an unverified personal account."
          }
        ]
      }
    ],
    stages: [
      {
        id: "insurance-claim-1",
        stageKey: "unexpected-claim-payout",
        type: "decision",
        title: "A surprise claim payout is announced",
        prompt: "A caller says an insurance compensation payment is ready but must be released today. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "insurance-claim-1a",
            optionKey: "pause-and-verify-insurer",
            optionText: "Pause the conversation and independently contact the insurer through an official channel to check whether the claim exists.",
            feedback: "Correct. An unexpected payout should be verified with the insurer, not with the person who contacted you.",
            consequence: "You avoid treating an unsolicited call as proof that money is owed.",
            nextStageId: "insurance-claim-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "insurance-claim-1b",
            optionKey: "pay-small-release-fee",
            optionText: "Pay the small refundable processing fee because the promised payout is much larger.",
            feedback: "An advance fee is a common fraud tactic. A promise of a larger payout does not make the request genuine.",
            consequence: "You may lose money to an impersonator and invite further payment demands.",
            nextStageId: "insurance-claim-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "insurance-claim-2a",
        stageKey: "independent-insurer-contact",
        type: "decision",
        title: "You are ready to contact the insurer",
        prompt: "The caller sends a phone number and says it is the direct claims desk. How should you proceed?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "insurance-claim-2a1",
            optionKey: "use-official-contact-source",
            optionText: "Use the customer-service details on your original policy documents or independently locate the insurer's verified official contact channel.",
            feedback: "Correct. Do not let the suspicious caller choose the channel used to verify their own claim.",
            consequence: "You reduce the chance of speaking to another person involved in the impersonation.",
            nextStageId: "insurance-claim-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "insurance-claim-2a2",
            optionKey: "call-number-from-message",
            optionText: "Call the number in the message because it is labelled as the claims department.",
            feedback: "A label in a message does not authenticate a phone number. The number may belong to the impersonator.",
            consequence: "You may receive fabricated confirmation from the same fraudulent source.",
            nextStageId: "insurance-claim-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "insurance-claim-2b",
        stageKey: "fee-payment-pressure",
        type: "decision",
        title: "The caller presses for payment",
        prompt: "You hesitate to pay. The caller says the fee is refundable and the claim will expire in a few hours. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "insurance-claim-2b1",
            optionKey: "refuse-and-verify",
            optionText: "Do not transfer money. End the call and check the claim with the insurer through a contact channel you obtain independently.",
            feedback: "Correct. Urgency and a refund promise are not evidence of legitimacy.",
            consequence: "You stop the immediate payment pressure and move to independent verification.",
            nextStageId: "insurance-claim-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "insurance-claim-2b2",
            optionKey: "send-fee-to-personal-account",
            optionText: "Transfer the fee to the personal account provided so the claim is not cancelled.",
            feedback: "A payment to an unverified personal account can be difficult to recover. Verify the claim and any official charges directly first.",
            consequence: "Your money may be transferred to a fraudster, with no guarantee of a payout.",
            nextStageId: "insurance-claim-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "insurance-claim-3a",
        stageKey: "official-insurer-check",
        type: "decision",
        title: "The official insurer channel responds",
        prompt: "Customer service cannot find the claim reference and says no agent should request an OTP. What should you do next?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "insurance-claim-3a1",
            optionKey: "report-impersonation-and-preserve",
            optionText: "Treat the contact as suspected impersonation, report it to the insurer, and preserve the messages, caller number and timestamps.",
            feedback: "Correct. Reporting helps the insurer investigate, while preserved records may support a complaint.",
            consequence: "You retain useful evidence and avoid further engagement with the suspected scammer.",
            nextStageId: "insurance-claim-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "insurance-claim-3a2",
            optionKey: "negotiate-with-caller",
            optionText: "Return to the caller and ask them to reduce the fee or provide another reference.",
            feedback: "Do not negotiate with a suspected impersonator. More conversation can expose additional information and create new pressure.",
            consequence: "The caller gets another opportunity to manipulate you or collect personal details.",
            nextStageId: "insurance-claim-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 15
          }
        ]
      },
      {
        id: "insurance-claim-3b",
        stageKey: "unverified-number-confirmation",
        type: "decision",
        title: "The supplied number confirms the payout",
        prompt: "The person answering the message-supplied number confirms the claim and asks you to continue. What is the safest response?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "insurance-claim-3b1",
            optionKey: "disregard-unverified-confirmation",
            optionText: "Do not rely on that confirmation. End the call and verify using the insurer's independently sourced official contact details.",
            feedback: "Correct. A second voice reached through the same untrusted route is not independent verification.",
            consequence: "You prevent an unverified contact from authorising a payment or disclosure.",
            nextStageId: "insurance-claim-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "insurance-claim-3b2",
            optionKey: "accept-second-person-confirmation",
            optionText: "Accept the confirmation because two people have now said the payout is genuine.",
            feedback: "Both contacts may be controlled by the same fraud operation. Verification must come from a trusted, independent source.",
            consequence: "You may be persuaded by coordinated impersonators.",
            nextStageId: "insurance-claim-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "insurance-claim-3c",
        stageKey: "sensitive-information-request",
        type: "decision",
        title: "The caller asks for an OTP",
        prompt: "The caller says an OTP is needed to confirm your identity and credit the compensation. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "insurance-claim-3c1",
            optionKey: "never-share-otp",
            optionText: "Refuse to share the OTP, end the call, and contact your insurer through its official channel.",
            feedback: "Correct. An OTP can authorise access or a transaction. Never disclose it to a caller.",
            consequence: "You protect the account or transaction the OTP may be intended to approve.",
            nextStageId: "insurance-claim-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -25
          },
          {
            id: "insurance-claim-3c2",
            optionKey: "share-otp-for-credit",
            optionText: "Read the OTP to the caller because they say it is only for receiving money.",
            feedback: "Never share an OTP. The code may authorise a login, password reset or transaction rather than a payout.",
            consequence: "An attacker may gain access or approve an action using your one-time code.",
            nextStageId: "insurance-claim-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 35
          }
        ]
      },
      {
        id: "insurance-claim-3d",
        stageKey: "payment-or-information-exposed",
        type: "decision",
        title: "You may already have exposed information",
        prompt: "You have transferred the fee and shared some bank details, but you have not shared an OTP. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "insurance-claim-3d1",
            optionKey: "contact-bank-and-report",
            optionText: "Contact your bank using its official channel, explain what was shared and request guidance on securing the account; also preserve evidence and report the impersonation.",
            feedback: "Correct. Promptly tell the bank exactly what happened so it can assess the exposure and advise on protective steps.",
            consequence: "You limit further exposure where possible and create a record for follow-up. Recovery of the transferred fee is not guaranteed.",
            nextStageId: "insurance-claim-contained",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "insurance-claim-3d2",
            optionKey: "wait-for-payout",
            optionText: "Wait until the promised payout time before contacting the bank or reporting the caller.",
            feedback: "Delay can give a fraudster more time to act. Contact the bank promptly when financial information or money may be exposed.",
            consequence: "Potential misuse may continue while you wait for a payout that may never arrive.",
            nextStageId: "insurance-claim-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "insurance-claim-safe",
        stageKey: "safe-verification-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "Claim verified safely",
        prompt: "You refused the unverified fee and sensitive-information request, used an independently sourced insurer contact, and preserved the suspicious communication. The insurer can investigate the impersonation.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "insurance-claim-contained",
        stageKey: "exposure-response-outcome",
        type: "outcome",
        riskOutcomeScore: 20,
        title: "Further exposure contained",
        prompt: "You acted promptly after a possible payment or information exposure. Your bank and insurer have been notified, and the evidence is preserved. A refund or recovery is not guaranteed, but prompt reporting can support the response.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "insurance-claim-risk",
        stageKey: "fraud-exposure-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The scam risk increased",
        prompt: "The caller's claims were not independently verified. Stop further contact, do not send more money or codes, contact your bank immediately if payment or financial information was exposed, and preserve the messages and transaction records.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-tax-refund-notice-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-tax-refund-compliance-notice",
    title: "The Tax Refund Notice That Sends You to a Fake Portal",
    summary: "A message claiming to come from a tax authority says you are owed a refund or face a penalty, then directs you to a lookalike portal to submit personal and banking information.",
    scenarioBrief: "You receive an email and SMS claiming that a tax refund is waiting or that your tax record must be updated immediately. The message uses official-sounding language, a deadline and a link to a portal that resembles a government service. It asks for your tax identification details, bank information and a one-time password to release the refund. You must decide how to verify the notice, protect your information and respond if you have already interacted with the page.",
    learnerContext: "Government impersonation, tax-themed phishing and data theft • Nigeria",
    difficulty: "intermediate",
    estimatedMinutes: 10,
    learningObjectives: [
      "Identify phishing indicators in tax refund and compliance-themed messages.",
      "Distinguish an official government service from a lookalike domain or unsolicited link.",
      "Verify tax notices through independently sourced official channels without using contact details in the message.",
      "Respond appropriately when credentials, identity details or financial information may have been exposed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-tax-refund-notice-001",
        promptTitle: "Inspect the alleged tax refund notification",
        instructions: "Review the fictional email and portal description. All names, references, addresses and identifiers are simulated. The materials do not represent an actual government notice or tax authority domain.",
        simulatedEvidence: [
          {
            label: "Fictional refund email",
            filename: "SIMULATED_tax_refund_notification.eml.txt",
            content: "[SIMULATED EMAIL — FICTIONAL]\nSubject: FINAL NOTICE — Tax refund awaiting validation\nFrom: refunds@taxpayer-relief.example\n\nOur records indicate that a tax refund is available on your profile. Complete identity and bank verification within 24 hours to prevent the refund from being cancelled. Use the secure portal below and enter your taxpayer reference, bank details and the OTP sent to your phone.\n\nPortal: https://tax-refund-validation.example/claim\n\nDo not visit a tax office; online validation is mandatory.\n\nTraining clues: unsolicited refund claims, artificial urgency, a request for an OTP, and a domain that is not independently verified are warning signs.",
            simulated: true
          },
          {
            label: "Fictional portal inspection notes",
            filename: "SIMULATED_tax_portal_observations.txt",
            content: "[SIMULATED INSPECTION NOTES — FICTIONAL]\nThe page displays a government-style crest, a form for taxpayer information, bank account details and a field labelled One-Time Verification Code. The footer contains no independently verifiable agency address or official contact details. The domain differs from the official web address saved in the organisation's trusted reference list.\n\nTraining clue: logos, HTTPS and polished design do not prove that a portal is genuine. Never enter an OTP into an unverified page.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "tax-refund-q1",
            question: "What is the safest way to determine whether the tax refund notice is genuine?",
            options: [
              { id: "a", text: "Open the link and check whether the page displays a government crest and HTTPS" },
              { id: "b", text: "Visit the relevant tax authority's official service using an independently verified address or contact channel and check the notice there" },
              { id: "c", text: "Reply to the email and ask the sender to confirm the refund amount" }
            ],
            correctOptionId: "b",
            explanation: "Visual design, HTTPS and a reply from the sender do not establish authenticity. Navigate independently to the relevant authority's verified service or contact it through trusted official details."
          }
        ]
      }
    ],
    stages: [
      {
        id: "tax-refund-1",
        stageKey: "unexpected-tax-refund",
        type: "decision",
        title: "A refund notice arrives unexpectedly",
        prompt: "An email says a tax refund is waiting and must be claimed within 24 hours. It includes a link to a portal. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "tax-refund-1a",
            optionKey: "pause-and-check-official-service",
            optionText: "Do not use the link. Independently locate the relevant tax authority's official service or contact channel and check whether the notice exists.",
            feedback: "Correct. Verify the claim independently before opening links or submitting information.",
            consequence: "You avoid allowing an unsolicited message to choose the website used to validate its own claim.",
            nextStageId: "tax-refund-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "tax-refund-1b",
            optionKey: "open-link-before-deadline",
            optionText: "Open the link immediately because the refund may expire if you wait.",
            feedback: "Urgency is a common phishing tactic. A deadline in an unsolicited message is not proof that the refund is real.",
            consequence: "You expose yourself to a lookalike portal designed to collect information.",
            nextStageId: "tax-refund-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "tax-refund-2a",
        stageKey: "official-domain-check",
        type: "decision",
        title: "You need to find the correct website",
        prompt: "A search result and a link in the email both display similar government-related names. Which approach is safest?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "tax-refund-2a1",
            optionKey: "use-trusted-official-reference",
            optionText: "Use the official address from trusted government documentation or an independently verified government source, and check the domain carefully.",
            feedback: "Correct. Similar names and search advertisements can lead to impersonation pages. Confirm the domain using a trusted source.",
            consequence: "You reduce the risk of submitting information to a lookalike site.",
            nextStageId: "tax-refund-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "tax-refund-2a2",
            optionKey: "trust-top-search-result",
            optionText: "Choose whichever result appears first because search ranking means the site is official.",
            feedback: "Search position does not guarantee government ownership or authenticity. Sponsored and misleading results can appear prominently.",
            consequence: "You may land on an attacker-controlled page that imitates a public service.",
            nextStageId: "tax-refund-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "tax-refund-2b",
        stageKey: "lookalike-portal-opened",
        type: "decision",
        title: "The portal looks convincing",
        prompt: "The page displays a crest, a padlock icon and formal language. It asks for your taxpayer reference and bank details. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "tax-refund-2b1",
            optionKey: "close-unverified-portal",
            optionText: "Do not enter anything. Close the page and verify the notice using an independently sourced official channel.",
            feedback: "Correct. A crest and HTTPS connection do not establish that the site belongs to a government agency.",
            consequence: "You avoid submitting personal or financial details to an unverified portal.",
            nextStageId: "tax-refund-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "tax-refund-2b2",
            optionKey: "submit-details-to-view-refund",
            optionText: "Enter your details first so the portal can show the refund amount before you decide whether to continue.",
            feedback: "Submitting information is already a risky action. A fraudulent portal may collect it before showing any result.",
            consequence: "Your identity and financial information may be captured by an attacker.",
            nextStageId: "tax-refund-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "tax-refund-3a",
        stageKey: "official-record-verification",
        type: "decision",
        title: "You check through the official channel",
        prompt: "The official service does not show the refund described in the email. What is the best next step?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "tax-refund-3a1",
            optionKey: "report-suspicious-notice",
            optionText: "Treat the message as suspicious, report it through the authority's official reporting route if available, and preserve the original email and sender details.",
            feedback: "Correct. Reporting and preserving the message can help the authority investigate impersonation attempts.",
            consequence: "You retain useful evidence without engaging with the sender or the suspicious portal.",
            nextStageId: "tax-refund-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "tax-refund-3a2",
            optionKey: "reply-for-more-proof",
            optionText: "Reply to the sender and ask for a different refund reference or a copy of their staff identity card.",
            feedback: "A fraudster can invent references and send fabricated identification. Do not use the suspicious sender as the source of verification.",
            consequence: "You confirm that your address is active and invite further social engineering.",
            nextStageId: "tax-refund-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 15
          }
        ]
      },
      {
        id: "tax-refund-3b",
        stageKey: "search-result-risk",
        type: "decision",
        title: "The first search result asks for details",
        prompt: "You notice the result is marked as an advertisement and its domain does not match the official address in your records. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "tax-refund-3b1",
            optionKey: "leave-and-use-verified-address",
            optionText: "Do not enter information. Leave the page and navigate using the independently verified official address.",
            feedback: "Correct. A sponsored result or similar-looking domain is not sufficient evidence of authenticity.",
            consequence: "You return to a trusted route for checking the notice.",
            nextStageId: "tax-refund-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "tax-refund-3b2",
            optionKey: "trust-government-style-page",
            optionText: "Continue because the page uses official colours and displays a government-style crest.",
            feedback: "Branding can be copied. Check ownership and the exact domain through trusted official references.",
            consequence: "You may disclose information to an impersonation site.",
            nextStageId: "tax-refund-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "tax-refund-3c",
        stageKey: "otp-request",
        type: "decision",
        title: "The page asks for a one-time password",
        prompt: "A follow-up message says an OTP is required to release the refund. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "tax-refund-3c1",
            optionKey: "never-enter-or-share-otp",
            optionText: "Do not enter or share the OTP. Close the page and contact the relevant institution through its official channel if you need to check an account alert.",
            feedback: "Correct. An OTP may authorise access or a transaction. A refund claim is not a reason to disclose it.",
            consequence: "You prevent the suspicious portal or caller from using the code to approve an action.",
            nextStageId: "tax-refund-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -25
          },
          {
            id: "tax-refund-3c2",
            optionKey: "enter-otp-to-confirm-identity",
            optionText: "Enter the OTP because the page says it is only confirming your identity.",
            feedback: "An OTP can authorise a sensitive action even when a page describes it as identity confirmation. Never enter it into an unverified portal.",
            consequence: "An attacker may use the code to access an account or approve a transaction.",
            nextStageId: "tax-refund-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 35
          }
        ]
      },
      {
        id: "tax-refund-3d",
        stageKey: "information-already-submitted",
        type: "decision",
        title: "You have already submitted information",
        prompt: "You entered your taxpayer reference and bank details, then realised the domain may be fake. You did not enter an OTP. What should you do now?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "tax-refund-3d1",
            optionKey: "notify-bank-and-authority",
            optionText: "Contact your bank through its official channel, explain exactly what information was entered and ask what protective steps are appropriate; report the suspected portal to the relevant authority.",
            feedback: "Correct. Promptly explain the exposure so your bank can assess the risk and advise on account protections.",
            consequence: "You begin a timely response and preserve a record. This does not guarantee that misuse or loss can be prevented.",
            nextStageId: "tax-refund-contained",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "tax-refund-3d2",
            optionKey: "wait-for-refund-status",
            optionText: "Wait for the refund status to change before telling your bank or reporting the page.",
            feedback: "Waiting may give an attacker more time to misuse the information. Report the exposure promptly.",
            consequence: "Potential misuse may continue while you wait for a refund that may not exist.",
            nextStageId: "tax-refund-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "tax-refund-safe",
        stageKey: "safe-verification-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "The notice is handled safely",
        prompt: "You avoided the unverified link, checked through a trusted official channel and preserved the suspicious message. You can report the impersonation without giving the sender more information.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "tax-refund-contained",
        stageKey: "exposure-response-outcome",
        type: "outcome",
        riskOutcomeScore: 20,
        title: "Information exposure addressed",
        prompt: "You contacted your bank and the relevant authority promptly after entering information on a suspected fake portal. Follow their guidance, monitor for suspicious activity and preserve the evidence. Prompt action can reduce risk but cannot guarantee that misuse or loss is prevented.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "tax-refund-risk",
        stageKey: "phishing-exposure-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The phishing risk increased",
        prompt: "The notice and portal were not independently verified. Stop interacting with them, do not provide more information or codes, contact your bank promptly if financial details were exposed, and preserve the message and any transaction records.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-solar-energy-agent-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-solar-energy-installation-agent",
    title: "The Solar Energy Agent Offering a Discounted Installation",
    summary: "A purported solar installer claims to have a limited government-backed package, but uses pressure, unverifiable credentials, an unusual payment route and requests for sensitive account information.",
    scenarioBrief: "Your household or small business is seeking a solar and inverter system because of unreliable electricity supply. A representative contacts you claiming to be an accredited installer participating in a subsidised energy programme. They offer a large discount if you pay a booking deposit today. They send a polished brochure, photos of installations and a certificate image, but the company details are inconsistent. They also ask you to pay into an individual's account and later request an OTP to confirm your subsidy registration. You must investigate the offer, verify the installer and programme independently, and respond safely if a payment or sensitive information has already been exposed.",
    learnerContext: "Solar installation impersonation, fake subsidy offers and advance-fee fraud • Nigeria",
    difficulty: "advanced",
    estimatedMinutes: 12,
    learningObjectives: [
      "Assess layered credibility signals in a high-value solar installation offer without relying on brochures, testimonials or copied credentials.",
      "Independently verify a business, installer qualifications, programme participation and written project terms.",
      "Recognise payment diversion, urgency, identity harvesting and OTP theft in a staged sales process.",
      "Coordinate payment-provider notification, evidence preservation and appropriate reporting after suspected fraud."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-solar-agent-001",
        promptTitle: "Investigate the solar installation offer",
        instructions: "Review the fictional sales message, quotation and credential notes. All business names, programme names, certificate references, contacts and prices are invented for training and do not identify a real installer or government programme.",
        simulatedEvidence: [
          {
            label: "Fictional solar sales message",
            filename: "SIMULATED_solar_subsidy_offer.txt",
            content: "[SIMULATED MESSAGE — FICTIONAL]\nSOLAR ACCESS SUPPORT — PRIORITY INSTALLATION WINDOW\n\nCongratulations. Your area has been selected for a subsidised 5kVA solar package. Pay a refundable booking deposit of ₦185,000 today to reserve the discounted installation slot. The balance can be paid after installation. Only 12 slots remain and the allocation closes at 6:00 PM.\n\nTransfer to: Chinedu Okafor — Personal account\nReference: SOLAR-ACCESS-24\n\nSend your transfer receipt, NIN slip and the OTP you receive so our registration desk can activate the subsidy. Do not contact the programme office directly; all registrations are handled by field agents.\n\nTraining clues: a high-value purchase, urgency, personal-account payment, identity-document request, OTP request and discouragement of independent verification all require scrutiny.",
            simulated: true
          },
          {
            label: "Fictional quotation and credential notes",
            filename: "SIMULATED_solar_quote_and_checks.txt",
            content: "[SIMULATED DOCUMENT — FICTIONAL]\nVendor name on brochure: BrightGrid Solar Solutions\nName on payment instruction: Chinedu Okafor\nQuotation: 5kVA inverter, battery bank and panels — ₦1,850,000\nSite survey: Not yet completed\nEquipment make and model: Described only as 'premium imported'\nWarranty: 'Lifetime support' with no written terms\n\nThe brochure displays an accreditation badge and photographs of completed installations. The certificate image has no independently checkable register entry. The company name on the quotation differs slightly from the name on the social-media page. The agent has not supplied a verifiable business address or a detailed bill of quantities.\n\nTraining clues: marketing materials and photos can be copied. Confirm legal business identity, any claimed accreditation or programme participation, equipment specifications, installation scope, warranty and payment beneficiary independently before committing.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "solar-agent-q1",
            question: "Which verification approach best addresses the combined risks in this offer before any deposit is paid?",
            options: [
              { id: "a", text: "Rely on the brochure, installation photos and certificate image because they look professional" },
              { id: "b", text: "Independently verify the business and any claimed programme or accreditation, obtain a site survey and itemised written specification, confirm warranty terms, and pay only a verified business beneficiary under a documented agreement" },
              { id: "c", text: "Pay the personal account but write 'solar installation' in the transfer narration so the payment is protected" }
            ],
            correctOptionId: "b",
            explanation: "A high-value installation requires layered due diligence. Independently check the business and claimed affiliations, validate the equipment and written scope, and ensure the beneficiary matches the verified contracting entity. A transfer narration does not authenticate the recipient or guarantee recovery."
          }
        ]
      }
    ],
    stages: [
      {
        id: "solar-agent-1",
        stageKey: "subsidised-solar-approach",
        type: "decision",
        title: "A subsidised solar package is offered",
        prompt: "A field agent says your area has been selected for a government-backed solar package and asks for a deposit before the allocation closes today. What is your first move?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "solar-agent-1a",
            optionKey: "pause-and-verify-programme",
            optionText: "Make no payment yet. Independently identify the named programme and verify the offer with the responsible organisation through contact details obtained separately.",
            feedback: "Correct. A claimed subsidy or public programme must be verified with the responsible organisation, not solely through the agent promoting it.",
            consequence: "You prevent urgency from replacing independent verification of the programme and the seller.",
            nextStageId: "solar-agent-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "solar-agent-1b",
            optionKey: "reserve-before-deadline",
            optionText: "Pay immediately to secure the limited slot, then verify the programme after receiving a booking confirmation.",
            feedback: "A deadline and booking confirmation do not establish legitimacy. A fraudulent operator can issue convincing receipts and confirmations.",
            consequence: "You risk losing a substantial deposit before confirming that the programme or installer exists.",
            nextStageId: "solar-agent-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "solar-agent-2a",
        stageKey: "programme-claim-verification",
        type: "decision",
        title: "The agent claims official programme backing",
        prompt: "The agent sends a badge and says the programme office does not deal directly with applicants. How should you test this claim?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "solar-agent-2a1",
            optionKey: "confirm-with-programme-owner",
            optionText: "Find the programme owner through an independently verified government or institutional source and ask whether this vendor and offer are authorised.",
            feedback: "Correct. Confirm the exact programme, vendor relationship and application process with the organisation responsible for it.",
            consequence: "You test the central claim using a source that is independent of the salesperson.",
            nextStageId: "solar-agent-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "solar-agent-2a2",
            optionKey: "accept-agent-certificate",
            optionText: "Accept the certificate image and badge as proof because they contain official-looking logos and reference numbers.",
            feedback: "Images and reference numbers can be copied or fabricated. A credential must be checked against the issuer's own records.",
            consequence: "You may mistake fabricated or misused branding for genuine programme approval.",
            nextStageId: "solar-agent-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "solar-agent-2b",
        stageKey: "deposit-payment-request",
        type: "decision",
        title: "The deposit instructions arrive",
        prompt: "The agent says the company account is temporarily unavailable and provides a personal bank account for the booking deposit. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "solar-agent-2b1",
            optionKey: "refuse-personal-beneficiary",
            optionText: "Do not transfer to the personal account. Pause the transaction and independently verify the contracting business, beneficiary and payment terms.",
            feedback: "Correct. A beneficiary mismatch is a material risk, especially for a high-value purchase. Resolve it through independently verified business contacts and documentation.",
            consequence: "You avoid sending the deposit to an individual whose connection to the purported company has not been established.",
            nextStageId: "solar-agent-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "solar-agent-2b2",
            optionKey: "pay-personal-account",
            optionText: "Pay the personal account because the agent says the company account is undergoing maintenance.",
            feedback: "An explanation from the same unverified seller does not validate the beneficiary. A transfer receipt is not proof of a legitimate contract.",
            consequence: "Your deposit may go to an unrelated or attacker-controlled account, making resolution difficult.",
            nextStageId: "solar-agent-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 35
          }
        ]
      },
      {
        id: "solar-agent-3a",
        stageKey: "vendor-due-diligence",
        type: "decision",
        title: "You begin checking the installer",
        prompt: "The programme owner cannot immediately confirm the agent. The seller's brochure has a different company spelling from its social-media page. What is the strongest next step?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "solar-agent-3a1",
            optionKey: "verify-legal-identity-and-installation",
            optionText: "Check the exact legal business identity through an appropriate official registry, verify any claimed technical credentials with the issuer, and request a verifiable address and references you can independently contact.",
            feedback: "Correct. Resolve identity inconsistencies and validate each material credential with the organisation that issued it. Do not assume registry status alone proves technical competence or programme approval.",
            consequence: "You build a stronger evidence-based picture of who would contract with you and perform the installation.",
            nextStageId: "solar-agent-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "solar-agent-3a2",
            optionKey: "trust-social-proof",
            optionText: "Accept the social-media page and installation photographs because they show completed projects and customer comments.",
            feedback: "Photographs, testimonials and social accounts can be copied, staged or purchased. They do not resolve the inconsistent identity or verify the claimed affiliation.",
            consequence: "You may proceed with a seller whose identity, competence and programme status remain uncertain.",
            nextStageId: "solar-agent-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "solar-agent-3b",
        stageKey: "credential-image-challenge",
        type: "decision",
        title: "The accreditation image looks genuine",
        prompt: "The agent refuses to provide an issuer contact and says the certificate cannot be checked because it is an internal programme document. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "solar-agent-3b1",
            optionKey: "withhold-commitment-until-verified",
            optionText: "Treat the credential as unverified and make no commitment until the issuer or programme owner confirms it through an independent channel.",
            feedback: "Correct. A seller's refusal or inability to support verification is a reason to pause, not a reason to lower the standard.",
            consequence: "You avoid relying on a credential that cannot be authenticated.",
            nextStageId: "solar-agent-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "solar-agent-3b2",
            optionKey: "accept-confidentiality-explanation",
            optionText: "Accept the explanation and proceed because internal certificates are normally confidential.",
            feedback: "Confidentiality does not prevent a legitimate issuer from confirming whether a business is authorised, where such confirmation is available.",
            consequence: "You may allow an unverifiable credential to justify a costly commitment.",
            nextStageId: "solar-agent-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "solar-agent-3c",
        stageKey: "technical-quotation-review",
        type: "decision",
        title: "The seller sends a revised quotation",
        prompt: "The revised quotation still says only 'premium imported equipment' and promises lifetime support, with no exact models, battery capacity, installation scope or written warranty. What is the appropriate response?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "solar-agent-3c1",
            optionKey: "require-itemised-specification-and-terms",
            optionText: "Request a site assessment, itemised bill of quantities, exact equipment make and model, system capacity, installation scope, written warranty and maintenance terms before comparing suppliers.",
            feedback: "Correct. Technical and contractual detail is essential to assess value, compatibility and the seller's obligations. Verify product claims with manufacturers or authorised channels where possible.",
            consequence: "You reduce the risk of paying for an undefined system or relying on promises that cannot be enforced clearly.",
            nextStageId: "solar-agent-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "solar-agent-3c2",
            optionKey: "accept-vague-package",
            optionText: "Accept the package because the quoted capacity and lifetime-support promise sound sufficient.",
            feedback: "Vague specifications make it difficult to know what will be installed or what support is actually promised.",
            consequence: "You may receive unsuitable, substituted or incomplete equipment with unclear recourse.",
            nextStageId: "solar-agent-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "solar-agent-3d",
        stageKey: "payment-or-otp-exposure",
        type: "decision",
        title: "The agent requests an OTP after payment",
        prompt: "After your transfer, the agent asks for the OTP sent to your phone, saying it is needed to activate the subsidy registration. What should you do?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "solar-agent-3d1",
            optionKey: "refuse-otp-and-contact-bank",
            optionText: "Do not disclose or enter the OTP. Contact your bank immediately through its official channel, explain the transfer and request guidance on securing your account; preserve the messages and payment receipt.",
            feedback: "Correct. An OTP can authorise account access or a transaction. Promptly tell the bank what happened and follow its protective guidance.",
            consequence: "You limit the risk of additional account compromise and preserve evidence. Recovery of the deposit is not guaranteed.",
            nextStageId: "solar-agent-contained",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -25
          },
          {
            id: "solar-agent-3d2",
            optionKey: "share-otp-for-registration",
            optionText: "Send the OTP because the agent says the deposit is already paid and the code only completes registration.",
            feedback: "Never disclose an OTP to an agent. It may approve a login, password reset or financial transaction unrelated to receiving a subsidy.",
            consequence: "An attacker may use the code to access an account or authorise further transactions.",
            nextStageId: "solar-agent-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 40
          }
        ]
      },
      {
        id: "solar-agent-safe",
        stageKey: "safe-due-diligence-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "The offer is held for proper verification",
        prompt: "You did not rely on the seller's urgency or promotional materials. You required independent confirmation of the programme and business, resolved identity inconsistencies, requested a site survey and detailed written specifications, and refused an unverified personal-account payment. Proceed only if the checks and contract terms are satisfactory.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "solar-agent-contained",
        stageKey: "exposure-response-outcome",
        type: "outcome",
        riskOutcomeScore: 20,
        title: "The immediate account risk is addressed",
        prompt: "You refused to share the OTP and contacted your bank promptly after the transfer. Follow the bank's advice, retain transaction references and all communications, and report the suspected impersonation through appropriate channels. A bank may be able to advise on available action, but a refund or recovery is not guaranteed.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "solar-agent-risk",
        stageKey: "solar-fraud-exposure-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The solar offer created significant exposure",
        prompt: "The seller's identity, programme claim, payment beneficiary or technical promises were not adequately verified. Stop further payments and contact your bank immediately if money or account information was exposed. Preserve the advertisement, messages, quotation, account details and transaction records, and report the suspected fraud through appropriate channels.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-car-importer-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-car-importer-auction-and-shipping-scam",
    title: "The Car Importer Who Wants a Deposit Before You See the Vehicle",
    summary: "A supposed vehicle importer advertises a bargain car from overseas and demands a reservation deposit before providing independently verifiable auction, shipping or ownership records.",
    scenarioBrief: "You are looking to buy a used vehicle imported from overseas. A social-media seller claims to have a clean, low-mileage car arriving at a Nigerian port and offers it below the usual market price. They send photographs, a short inspection video and a document described as an auction invoice. They insist that several buyers are interested and demand a deposit to reserve the vehicle. The payment beneficiary is an individual, the shipping agent cannot be independently identified, and the seller discourages you from contacting the auction house or inspecting the vehicle through an independent professional. Decide how to verify the seller, vehicle and import process before risking a large payment.",
    learnerContext: "Vehicle import impersonation, fake auction documents and advance-fee fraud • Nigeria",
    difficulty: "beginner",
    estimatedMinutes: 9,
    learningObjectives: [
      "Recognise advance-fee and impersonation warning signs in online vehicle import offers.",
      "Verify the seller, vehicle identity, auction or purchase records and shipping claims independently.",
      "Avoid sending deposits to unverified personal accounts or relying on seller-provided contacts.",
      "Preserve evidence and contact a bank or payment provider promptly if a transfer has been made."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-car-importer-001",
        promptTitle: "Examine the imported vehicle offer",
        instructions: "Review the fictional advert and document notes. All names, vehicle identifiers, auction references, contacts and prices are invented for training and do not identify a real seller, vehicle or shipping company.",
        simulatedEvidence: [
          {
            label: "Fictional vehicle advert and chat",
            filename: "SIMULATED_imported_car_offer.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nAVAILABLE: 2018 SUV — LOW MILEAGE — DUTY PAID\n\nThe vehicle is already purchased abroad and is on the way to Nigeria. Pay a refundable ₦750,000 reservation deposit today and clear the balance when it arrives. Many buyers are waiting, so I cannot hold it without payment. Do not contact the auction directly; our agent handles all paperwork.\n\nPayment beneficiary: Personal account in the name of an individual\n\nTraining clues: a below-market price, pressure to pay before inspection, a personal-account beneficiary and discouragement of independent checks are warning signs.",
            simulated: true
          },
          {
            label: "Fictional auction and shipping document notes",
            filename: "SIMULATED_vehicle_import_documents.txt",
            content: "[SIMULATED DOCUMENT REVIEW — FICTIONAL]\nAdvertised vehicle: 2018 SUV\nVehicle identification number (VIN): partly obscured in the seller's image\nAuction reference: AU-88421 — no independent lookup details supplied\nShipping reference: a screenshot with no verifiable carrier contact\nCondition report: seller-provided summary only\nBeneficiary: does not match the advertised business name\n\nThe seller has not supplied a complete VIN for independent checks, original purchase evidence, a verifiable bill of lading or a trusted inspection opportunity. The supplied phone number for the shipping agent appears only in the seller's chat.\n\nTraining clue: screenshots and document images can be altered. Verify identifiers and records with the relevant independent source, and do not rely on contacts supplied only by the seller.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "car-importer-q1",
            question: "What is the safest step before paying a reservation deposit for the imported vehicle?",
            options: [
              { id: "a", text: "Pay quickly because the seller has sent vehicle photographs and an auction screenshot" },
              { id: "b", text: "Independently verify the seller and business, obtain the complete VIN and check vehicle and shipping records through trusted sources, arrange an independent inspection where possible, and confirm the contracting party and beneficiary in a written agreement" },
              { id: "c", text: "Send a smaller deposit to the personal account and rely on the seller's promise to refund it if the car does not arrive" }
            ],
            correctOptionId: "b",
            explanation: "Photographs and screenshots do not prove ownership, vehicle condition, shipment or seller identity. Verify material records through independent channels and do not pay an unverified beneficiary."
          }
        ]
      }
    ],
    stages: [
      {
        id: "car-importer-1",
        stageKey: "below-market-car-offer",
        type: "decision",
        title: "A surprisingly cheap imported car appears",
        prompt: "A seller advertises a vehicle below the usual market price and says it is already on its way to Nigeria. They ask for a reservation deposit today. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "car-importer-1a",
            optionKey: "pause-and-verify-seller",
            optionText: "Do not pay yet. Independently verify the seller or business and request information that allows the vehicle and import claims to be checked.",
            feedback: "Correct. A bargain and a deadline are not proof of a genuine vehicle sale.",
            consequence: "You avoid committing money before establishing who is selling the vehicle and whether it exists as described.",
            nextStageId: "car-importer-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "car-importer-1b",
            optionKey: "pay-to-reserve-car",
            optionText: "Pay the deposit immediately because the seller says other buyers are ready to take the vehicle.",
            feedback: "Pressure to pay before verification is a common advance-fee tactic.",
            consequence: "You may lose the deposit to an impersonator or fictitious seller.",
            nextStageId: "car-importer-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "car-importer-2a",
        stageKey: "seller-identity-check",
        type: "decision",
        title: "You check who is selling the car",
        prompt: "The seller sends a business name and social-media page, but the payment account is in an individual's name. What is the safest response?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "car-importer-2a1",
            optionKey: "verify-business-and-beneficiary",
            optionText: "Verify the business identity and contact details independently, then require a clear explanation and documented agreement for any payment beneficiary that differs from the contracting seller.",
            feedback: "Correct. Resolve identity and beneficiary mismatches before paying. A registered business name alone does not prove that the person messaging you represents it.",
            consequence: "You reduce the risk of sending funds to an unrelated or fraudulent account.",
            nextStageId: "car-importer-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "car-importer-2a2",
            optionKey: "trust-social-page",
            optionText: "Trust the page because it has many followers, vehicle photos and positive comments.",
            feedback: "Followers, comments and photos can be bought, copied or fabricated. They do not establish legal identity or authority to sell the vehicle.",
            consequence: "You may mistake manufactured social proof for a genuine importer.",
            nextStageId: "car-importer-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "car-importer-2b",
        stageKey: "deposit-request",
        type: "decision",
        title: "The seller sends personal bank details",
        prompt: "The seller says the company account is temporarily unavailable and asks you to pay the reservation deposit into a personal account. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "car-importer-2b1",
            optionKey: "refuse-unverified-payment",
            optionText: "Do not transfer to the personal account. Pause the deal and verify the contracting seller, beneficiary and written payment terms independently.",
            feedback: "Correct. A seller's explanation does not authenticate the beneficiary. Resolve the mismatch before any transfer.",
            consequence: "You avoid sending a large deposit to an account whose relationship to the vehicle sale is unverified.",
            nextStageId: "car-importer-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "car-importer-2b2",
            optionKey: "pay-personal-account",
            optionText: "Pay the personal account because the seller promises to issue an official receipt later.",
            feedback: "A promised receipt does not prove that the recipient owns or controls the vehicle or is authorised to sell it.",
            consequence: "Your money may go to an unrelated account, and recovery is not guaranteed.",
            nextStageId: "car-importer-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "car-importer-3a",
        stageKey: "vehicle-identity-and-records",
        type: "decision",
        title: "You request the vehicle's identifying details",
        prompt: "The seller sends another photograph but keeps the VIN partly hidden and says full details are available only after the deposit. What should you do?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "car-importer-3a1",
            optionKey: "require-vin-and-independent-check",
            optionText: "Do not pay until you receive the complete VIN and can check the vehicle identity and available history through appropriate independent sources.",
            feedback: "Correct. The VIN is an important identifier for checking that records refer to the same vehicle. Be alert to cloned or altered identifiers and use reliable verification channels.",
            consequence: "You avoid relying on photographs that may show a different vehicle.",
            nextStageId: "car-importer-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "car-importer-3a2",
            optionKey: "accept-hidden-vin",
            optionText: "Accept the hidden VIN because the seller says sharing it could allow someone to steal the car's identity.",
            feedback: "A seller can take sensible precautions while still providing enough information for a serious buyer to verify the vehicle safely. Refusal to support reasonable checks is a reason to pause.",
            consequence: "You may pay for a vehicle whose identity or ownership cannot be established.",
            nextStageId: "car-importer-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "car-importer-3b",
        stageKey: "auction-document-check",
        type: "decision",
        title: "An auction invoice screenshot arrives",
        prompt: "The seller sends an auction invoice screenshot with a reference number but no independently verifiable auction contact or complete vehicle identifier. What is the best next step?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "car-importer-3b1",
            optionKey: "verify-auction-record-independently",
            optionText: "Contact the auction organisation using independently sourced official details and ask whether the reference and vehicle details can be authenticated.",
            feedback: "Correct. Do not use a phone number or email supplied only by the seller to validate the seller's own document.",
            consequence: "You test the purchase claim against a source independent of the person requesting payment.",
            nextStageId: "car-importer-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "car-importer-3b2",
            optionKey: "accept-document-screenshot",
            optionText: "Accept the screenshot because it includes an auction logo and a reference number.",
            feedback: "Logos and reference numbers can be copied or fabricated. The underlying record must be checked with its issuer.",
            consequence: "You may rely on forged paperwork to justify a deposit.",
            nextStageId: "car-importer-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "car-importer-3c",
        stageKey: "shipping-and-inspection",
        type: "decision",
        title: "The seller claims the car is already shipping",
        prompt: "The seller provides a shipping screenshot and a number for a clearing agent. You cannot find the shipping company through an independent source. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "car-importer-3c1",
            optionKey: "verify-shipping-and-inspect",
            optionText: "Verify the carrier and shipping reference through independently sourced channels, and arrange an independent inspection or trusted professional review before committing further funds.",
            feedback: "Correct. A screenshot or seller-provided agent number is not independent confirmation of shipment or condition.",
            consequence: "You reduce the chance of paying for a vehicle or shipment that cannot be verified.",
            nextStageId: "car-importer-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "car-importer-3c2",
            optionKey: "call-seller-agent-only",
            optionText: "Call only the number the seller supplied and accept the agent's verbal confirmation.",
            feedback: "The number may be controlled by the same fraudster or an accomplice. Verify the carrier through a source you find independently.",
            consequence: "You may receive coordinated but false confirmation of a shipment.",
            nextStageId: "car-importer-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "car-importer-3d",
        stageKey: "deposit-already-sent",
        type: "decision",
        title: "You have already sent the deposit",
        prompt: "After paying, the seller asks for an additional port-release fee and says the vehicle will be forfeited if you do not pay immediately. What should you do?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "car-importer-3d1",
            optionKey: "stop-payment-and-report",
            optionText: "Do not send more money. Contact your bank or payment provider promptly through its official channel, report the suspected fraud and preserve the transfer receipt, messages and account details.",
            feedback: "Correct. Further urgent fees may be part of the same fraud. Promptly notify your payment provider; recovery is not guaranteed.",
            consequence: "You limit additional exposure and create a record that may assist investigation.",
            nextStageId: "car-importer-contained",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "car-importer-3d2",
            optionKey: "pay-release-fee",
            optionText: "Pay the extra release fee because the initial deposit would be wasted if the car is not released.",
            feedback: "This is a sunk-cost pressure tactic. Paying another unverified fee does not prove the car or shipment exists.",
            consequence: "You may lose additional money to repeated fabricated charges.",
            nextStageId: "car-importer-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "car-importer-safe",
        stageKey: "safe-verification-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "The vehicle offer is held for verification",
        prompt: "You paused payment until the seller, beneficiary, vehicle identity, purchase records and shipping claims could be checked independently. You also sought an independent inspection and clear written terms. Proceed only if the evidence and contract are satisfactory.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "car-importer-contained",
        stageKey: "payment-response-outcome",
        type: "outcome",
        riskOutcomeScore: 20,
        title: "Further payment exposure is contained",
        prompt: "You stopped additional transfers, contacted your bank or payment provider and preserved the evidence. Follow the provider's instructions and report the suspected fraud through appropriate channels. A refund or recovery is not guaranteed.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "car-importer-risk",
        stageKey: "vehicle-import-fraud-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The vehicle offer created significant risk",
        prompt: "The seller's identity, vehicle records, shipping claim or payment beneficiary was not independently verified. Stop further payments, contact your bank promptly if money was sent, and preserve the advertisement, documents, messages, account details and transaction records.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    id: "ct-fake-visa-agent-001",
    categoryId: "scam-detection-and-fraud-prevention",
    slug: "fake-visa-agent-guaranteed-approval-scam",
    title: "The Visa Agent Who Guarantees Approval for an Extra Fee",
    summary: "A supposed travel consultant promises a guaranteed visa and priority embassy appointment, then demands escalating fees and sensitive documents through unofficial channels.",
    scenarioBrief: "You are planning to travel abroad and find a consultant advertising fast visa processing. The agent claims to have special access to an embassy appointment system and guarantees approval if you pay a service fee immediately. They send a polished approval letter template, ask for your passport bio-data page and bank statement through a personal messaging account, and later demand an extra payment to release an appointment slot. The agent tells you not to contact the embassy or use its official booking portal because that could cancel your application. You must distinguish legitimate assistance from impersonation, verify the process and protect your identity documents.",
    learnerContext: "Visa consultancy impersonation, appointment fraud and identity-document harvesting • Nigeria",
    difficulty: "intermediate",
    estimatedMinutes: 10,
    learningObjectives: [
      "Recognise false guarantees and fabricated priority-access claims in visa consultancy offers.",
      "Verify visa procedures, appointment channels and authorised representatives through official embassy or government sources.",
      "Protect passport copies, bank statements and other identity documents from unnecessary disclosure.",
      "Respond safely to escalating fee demands and preserve evidence if money or documents have been exposed."
    ],
    moduleSlug: null,
    lessonId: null,
    xpReward: null,
    evidencePrompts: [
      {
        id: "ev-visa-agent-001",
        promptTitle: "Assess the guaranteed visa service",
        instructions: "Review the fictional advertisement and follow-up message. All names, fees, references, contact details and sample documents are invented for training and do not identify a real consultant, embassy or visa programme.",
        simulatedEvidence: [
          {
            label: "Fictional visa consultancy advertisement",
            filename: "SIMULATED_visa_agent_advert.txt",
            content: "[SIMULATED ADVERTISEMENT — FICTIONAL]\nFAST-TRACK VISA APPROVAL — LIMITED EMBASSY SLOTS\n\nWe guarantee visa approval within seven working days through our special embassy desk. Pay ₦280,000 today to secure your slot. No need to visit the official portal or contact the embassy; our internal team handles everything. Rejections are impossible when you use our priority channel.\n\nTraining clues: no private consultant can honestly guarantee an independent government's visa decision. Claims of secret access and instructions to avoid official channels require verification.",
            simulated: true
          },
          {
            label: "Fictional agent follow-up",
            filename: "SIMULATED_visa_agent_followup.txt",
            content: "[SIMULATED CHAT — FICTIONAL]\nAgent: Your file is pre-approved. Send your passport bio-data page, recent bank statement and date of birth here.\nAgent: The appointment slot has now attracted another applicant. Transfer an additional ₦95,000 to my personal account to lock it.\nAgent: Do not log in to the embassy portal because it may disrupt our internal booking.\n\nNo official application reference, verifiable appointment confirmation or written explanation of the service is provided.\n\nTraining clues: sensitive document collection, escalating personal-account fees, fabricated pre-approval and discouragement of official verification are serious warning signs.",
            simulated: true
          }
        ],
        analysisQuestions: [
          {
            id: "visa-agent-q1",
            question: "What is the safest way to verify the agent's claim and protect your application?",
            options: [
              { id: "a", text: "Pay the extra fee because the agent says your application is already pre-approved" },
              { id: "b", text: "Check current visa and appointment procedures through the official embassy or government website, verify any representative through an official channel, and submit documents only through the confirmed process" },
              { id: "c", text: "Send the passport and bank statement first, then verify the agent after receiving an appointment date" }
            ],
            correctOptionId: "b",
            explanation: "Visa decisions are made by the relevant government authority, not guaranteed by a private agent. Official sources establish the genuine process and help prevent unnecessary document disclosure and payment to impostors."
          }
        ]
      }
    ],
    stages: [
      {
        id: "visa-agent-1",
        stageKey: "guaranteed-visa-offer",
        type: "decision",
        title: "A consultant promises guaranteed approval",
        prompt: "A travel consultant promises a visa within seven working days through a special embassy desk. What should you do first?",
        isEntry: true,
        stageOrder: 1,
        options: [
          {
            id: "visa-agent-1a",
            optionKey: "verify-official-visa-process",
            optionText: "Pause payment and independently check the visa process and appointment procedure on the relevant embassy or government website.",
            feedback: "Correct. The official authority controls visa decisions and publishes the genuine application process.",
            consequence: "You avoid treating a private agent's guarantee as an official decision.",
            nextStageId: "visa-agent-2a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "visa-agent-1b",
            optionKey: "pay-for-guaranteed-approval",
            optionText: "Pay immediately because the agent claims to have special access that ordinary applicants cannot obtain.",
            feedback: "A claim of secret access does not establish authority. No private consultant can guarantee an independent government's visa decision.",
            consequence: "You risk paying for a fabricated service or appointment.",
            nextStageId: "visa-agent-2b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "visa-agent-2a",
        stageKey: "representative-authorisation",
        type: "decision",
        title: "You check whether the agent is authorised",
        prompt: "The agent sends a badge and says they work with an embassy liaison office. How should you verify this?",
        isEntry: false,
        stageOrder: 2,
        options: [
          {
            id: "visa-agent-2a1",
            optionKey: "confirm-representative-officially",
            optionText: "Use contact details published by the embassy or relevant government authority to check whether the named service provider is recognised or whether applicants must apply directly.",
            feedback: "Correct. Verify the precise role and authority through the institution that would recognise it.",
            consequence: "You establish whether the claimed relationship exists without relying on the agent's own materials.",
            nextStageId: "visa-agent-3a",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "visa-agent-2a2",
            optionKey: "trust-agent-badge",
            optionText: "Accept the badge because it contains an embassy-style logo and a staff identification number.",
            feedback: "Logos and identification numbers can be copied. Only the relevant authority can confirm whether a representative is recognised.",
            consequence: "You may mistake fabricated credentials for official authorisation.",
            nextStageId: "visa-agent-3b",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 20
          }
        ]
      },
      {
        id: "visa-agent-2b",
        stageKey: "escalating-appointment-fee",
        type: "decision",
        title: "The agent demands an extra appointment fee",
        prompt: "After your initial payment, the agent says another applicant is about to take your slot and asks for an additional ₦95,000 into a personal account. What should you do?",
        isEntry: false,
        stageOrder: 3,
        options: [
          {
            id: "visa-agent-2b1",
            optionKey: "stop-and-check-payment-claim",
            optionText: "Do not send more money. Verify whether an appointment exists through the official booking system and contact your bank about the earlier payment if you suspect fraud.",
            feedback: "Correct. Escalating urgency and additional personal-account fees are reasons to stop and verify, not to pay faster.",
            consequence: "You limit further financial exposure and begin checking the claimed appointment independently.",
            nextStageId: "visa-agent-3c",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "visa-agent-2b2",
            optionKey: "pay-to-protect-first-fee",
            optionText: "Pay the extra amount because you have already paid the first fee and do not want to lose it.",
            feedback: "This exploits the sunk-cost effect. Another payment does not make the original claim genuine.",
            consequence: "You may lose additional money to repeated fabricated charges.",
            nextStageId: "visa-agent-3d",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "visa-agent-3a",
        stageKey: "official-appointment-check",
        type: "decision",
        title: "You inspect the appointment process",
        prompt: "The official website describes an online appointment process, but the agent insists their private desk bypasses it. What is the safest next step?",
        isEntry: false,
        stageOrder: 4,
        options: [
          {
            id: "visa-agent-3a1",
            optionKey: "follow-published-official-process",
            optionText: "Follow the published official process or ask the authority through its verified contact channel whether any approved alternative exists.",
            feedback: "Correct. Do not accept an unofficial bypass unless the responsible authority independently confirms it.",
            consequence: "You keep control of the application through a verifiable process.",
            nextStageId: "visa-agent-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "visa-agent-3a2",
            optionKey: "accept-secret-booking-route",
            optionText: "Use the private route because the agent says the official process is slower for ordinary applicants.",
            feedback: "A secret route that cannot be confirmed by the authority is not reliable evidence of priority access.",
            consequence: "You may hand money and documents to an impersonator.",
            nextStageId: "visa-agent-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "visa-agent-3b",
        stageKey: "credential-refusal",
        type: "decision",
        title: "The agent refuses independent confirmation",
        prompt: "The agent says their authorisation is confidential and warns that contacting the embassy will cancel your application. What should you do?",
        isEntry: false,
        stageOrder: 5,
        options: [
          {
            id: "visa-agent-3b1",
            optionKey: "ignore-intimidation-verify",
            optionText: "Do not accept the warning as authoritative. Contact the embassy using its published official details and ask how to verify representatives and appointments.",
            feedback: "Correct. An agent cannot establish their own legitimacy by forbidding independent checks.",
            consequence: "You resist intimidation and return to a trusted verification channel.",
            nextStageId: "visa-agent-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -15
          },
          {
            id: "visa-agent-3b2",
            optionKey: "avoid-embassy-contact",
            optionText: "Avoid contacting the embassy because the agent says doing so could cancel your application.",
            feedback: "The threat is designed to isolate you from the institution that can verify the process.",
            consequence: "You remain dependent on the unverified agent's claims.",
            nextStageId: "visa-agent-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 25
          }
        ]
      },
      {
        id: "visa-agent-3c",
        stageKey: "passport-document-request",
        type: "decision",
        title: "The agent asks for your passport and bank statement",
        prompt: "The agent asks you to send your passport bio-data page and bank statement through a personal messaging account before providing an official application reference. What should you do?",
        isEntry: false,
        stageOrder: 6,
        options: [
          {
            id: "visa-agent-3c1",
            optionKey: "use-confirmed-document-channel",
            optionText: "Do not send the documents through that chat. Confirm the required documents and submission channel through the official process, and share only what is necessary through the verified route.",
            feedback: "Correct. Passport and financial documents are sensitive identity information. Confirm necessity and the recipient before disclosure.",
            consequence: "You reduce the chance of identity-document misuse or unnecessary data collection.",
            nextStageId: "visa-agent-safe",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "visa-agent-3c2",
            optionKey: "send-documents-to-agent",
            optionText: "Send all requested documents because the agent says they are needed to generate your appointment.",
            feedback: "Do not disclose sensitive documents to an unverified recipient. A convincing explanation does not establish the agent's authority or data-handling practices.",
            consequence: "Your identity and financial information may be copied or misused.",
            nextStageId: "visa-agent-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "visa-agent-3d",
        stageKey: "payment-already-made-response",
        type: "decision",
        title: "You have already paid the agent",
        prompt: "You paid the first fee and now suspect the agent is fraudulent. They continue asking for money and have your passport scan. What should you do immediately?",
        isEntry: false,
        stageOrder: 7,
        options: [
          {
            id: "visa-agent-3d1",
            optionKey: "notify-bank-and-protect-identity",
            optionText: "Stop further payments, contact your bank through its official channel, preserve the conversation and receipts, and seek guidance from the relevant authority on reporting the document exposure.",
            feedback: "Correct. Promptly notify the bank and preserve evidence. Ask the relevant authority what steps are appropriate for the exposed identity document.",
            consequence: "You limit further payment exposure and create a record for follow-up. Recovery of funds is not guaranteed.",
            nextStageId: "visa-agent-contained",
            sortOrder: 1,
            isCorrect: true,
            riskDelta: -20
          },
          {
            id: "visa-agent-3d2",
            optionKey: "pay-final-release-fee",
            optionText: "Pay the final release fee because the agent already has your passport scan and may otherwise delay your application.",
            feedback: "Do not let possession of your document become leverage for another payment. Verify and report the situation through official channels.",
            consequence: "You may suffer further financial loss while the identity-document exposure remains unresolved.",
            nextStageId: "visa-agent-risk",
            sortOrder: 2,
            isCorrect: false,
            riskDelta: 30
          }
        ]
      },
      {
        id: "visa-agent-safe",
        stageKey: "safe-verification-outcome",
        type: "outcome",
        riskOutcomeScore: 12,
        title: "The visa process is verified independently",
        prompt: "You checked the visa and appointment procedure with the relevant authority, did not rely on a guaranteed-approval claim, and limited document sharing to the confirmed official process. Use a representative only when their role and handling of your documents can be independently verified.",
        isEntry: false,
        stageOrder: 8,
        options: []
      },
      {
        id: "visa-agent-contained",
        stageKey: "payment-and-identity-response-outcome",
        type: "outcome",
        riskOutcomeScore: 20,
        title: "Payment and document exposure addressed",
        prompt: "You stopped further transfers, contacted your bank and preserved the messages and receipts. Follow the bank's advice and ask the relevant authority about appropriate steps for the exposed passport information. A refund or prevention of identity misuse is not guaranteed.",
        isEntry: false,
        stageOrder: 9,
        options: []
      },
      {
        id: "visa-agent-risk",
        stageKey: "visa-fraud-exposure-outcome",
        type: "outcome",
        riskOutcomeScore: 85,
        title: "The visa offer created significant exposure",
        prompt: "The agent's authority, appointment claim or document-handling process was not independently verified. Stop further payments and disclosures, contact your bank promptly if money was sent, seek official guidance about exposed identity documents, and preserve all evidence.",
        isEntry: false,
        stageOrder: 10,
        options: []
      }
    ]
  },
  {
    "id": "ct-fake-cooperative-payout-001",
    "categoryId": "scam-detection-and-fraud-prevention",
    "slug": "fake-cooperative-special-payout-scam",
    "title": "The Cooperative Payout That Was Never Approved",
    "summary": "A sophisticated impersonation campaign exploits cooperative membership, forged committee records and urgency to harvest banking credentials or collect processing fees.",
    "scenarioBrief": "You belong to a community savings cooperative in Nigeria. Members receive a polished notice announcing a special payout supposedly approved by the committee. The message uses the cooperative's name, includes a scanned document with a copied signature, and directs members to a claim form. The sender pressures members to act privately before a deadline and later asks for bank authentication details or a small processing fee. You must validate governance records, assess evidence provenance, protect members and respond appropriately if credentials have already been exposed.",
    "learnerContext": "Cooperative governance impersonation, forged payout notices and credential harvesting • Nigeria",
    "difficulty": "advanced",
    "estimatedMinutes": 12,
    "learningObjectives": [
      "Verify cooperative financial announcements against established governance records and authorised officers.",
      "Recognise forged documents, impersonated administrators, secrecy and urgency as combined fraud indicators.",
      "Protect bank credentials and one-time authentication codes from fraudulent claim forms.",
      "Coordinate safe member warnings, preserve evidence and respond promptly to possible account compromise."
    ],
    "moduleSlug": null,
    "lessonId": null,
    "xpReward": null,
    "evidencePrompts": [
      {
        "id": "ev-coop-payout-001",
        "promptTitle": "Investigate the special payout notice",
        "instructions": "Review these fictional training artefacts. All cooperative names, people, account details, dates and documents are invented. They do not refer to a real cooperative or financial institution.",
        "simulatedEvidence": [
          {
            "label": "Forwarded cooperative payout notice",
            "filename": "SIMULATED_cooperative_payout_notice.txt",
            "content": "[SIMULATED NOTICE — FICTIONAL]\nCOMMUNITY COOPERATIVE — SPECIAL MEMBER PAYOUT\n\nAll eligible members may claim a special ₦185,000 payout today. Complete the member confirmation form before 4:00 p.m. to reserve your allocation. Do not contact the committee directly because this is a confidential pilot distribution.\n\nClaim portal: [SIMULATED-LINK-REMOVED]\n\nTraining clues: unexpected financial benefit, urgency, secrecy and an unverified claim portal.",
            "simulated": true
          },
          {
            "label": "Purported committee approval",
            "filename": "SIMULATED_committee_resolution_extract.txt",
            "content": "[SIMULATED DOCUMENT EXTRACT — FICTIONAL]\nResolution Ref: CC/FIN/042\nThe committee has approved a special member payout.\nSigned: Committee Chair\n\nThe forwarded image has no independently verifiable minute-book reference, meeting date, named signatories or confirmation from the cooperative secretary. The signature image is visibly reused from an older notice.\n\nTraining clues: a document image is not proof of provenance or approval. Check original records with an authorised officer.",
            "simulated": true
          },
          {
            "label": "Claim form fields and follow-up",
            "filename": "SIMULATED_claim_form_fields.txt",
            "content": "[SIMULATED FORM — FICTIONAL]\nRequested fields: membership number, date of birth, bank name, account number, card PIN and one-time password.\n\nFollow-up chat: 'Pay ₦2,500 activation and verification fee to reserve your payout. Do not ask the treasurer; your allocation may be cancelled.'\n\nTraining clues: PINs and OTPs must never be disclosed. An upfront fee and pressure to avoid known officers are major warning signs.",
            "simulated": true
          }
        ],
        "analysisQuestions": [
          {
            "id": "coop-payout-q1",
            "question": "Which combination provides the strongest basis to reject the payout notice as unverified?",
            "options": [
              {
                "id": "a",
                "text": "The cooperative logo and a scanned chairperson signature"
              },
              {
                "id": "b",
                "text": "Independent confirmation from known officers, matching original committee minutes and an approved communication record"
              },
              {
                "id": "c",
                "text": "Several members forwarding the same notice"
              }
            ],
            "correctOptionId": "b",
            "explanation": "Repeated forwards and copied branding do not establish authenticity. Verify the decision against original governance records and officers reached through previously trusted channels."
          },
          {
            "id": "coop-payout-q2",
            "question": "A member has already entered an OTP into the claim form. What is the priority action?",
            "options": [
              {
                "id": "a",
                "text": "Wait until the payout deadline passes"
              },
              {
                "id": "b",
                "text": "Contact the bank immediately through an official trusted channel and request account protection"
              },
              {
                "id": "c",
                "text": "Post the member's details in the group to ask who owns the form"
              }
            ],
            "correctOptionId": "b",
            "explanation": "An exposed OTP may enable immediate unauthorised activity. Contact the bank promptly, avoid sharing secrets publicly and preserve evidence."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "coop-1",
        "stageKey": "payout-message",
        "type": "decision",
        "title": "A cooperative announces an unexpected payout",
        "prompt": "A message in your cooperative WhatsApp group says every member can claim a large special payout today. It includes a form link and a deadline. What do you do first?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "coop-1-1",
            "optionKey": "verify-through-known-lead",
            "optionText": "Pause and contact a known cooperative officer using a number or channel you already have, not details in the message.",
            "feedback": "Correct. An unexpected payout should be confirmed independently with the cooperative.",
            "consequence": "You avoid treating a forwarded message as an official decision.",
            "nextStageId": "coop-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "coop-1-2",
            "optionKey": "open-claim-form",
            "optionText": "Open the link and enter your membership number to see whether your name is listed.",
            "feedback": "A form link in an unsolicited payout message may be designed to collect membership and identity details.",
            "consequence": "You expose information before confirming that the offer is genuine.",
            "nextStageId": "coop-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "coop-2a",
        "stageKey": "payout-authority",
        "type": "decision",
        "title": "You verify the announcement with a known officer",
        "prompt": "The officer says they have not seen the announcement and asks you to check the cooperative's formal records. What next?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "coop-2a-1",
            "optionKey": "request-formal-resolution",
            "optionText": "Ask for confirmation through the cooperative's established official channel and the relevant committee or approved member notice.",
            "feedback": "Correct. A genuine payout should have a traceable decision and accountable authorisation.",
            "consequence": "You establish whether the payout was properly approved.",
            "nextStageId": "coop-3a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "coop-2a-2",
            "optionKey": "trust-forwarded-voice-note",
            "optionText": "Accept a voice note from an unfamiliar number claiming to be the treasurer.",
            "feedback": "A voice note or familiar-sounding name does not prove the sender's authority.",
            "consequence": "You may be relying on an impersonator.",
            "nextStageId": "coop-3b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "coop-2b",
        "stageKey": "form-data-request",
        "type": "decision",
        "title": "The form requests sensitive information",
        "prompt": "The page asks for your bank login, card PIN and one-time password to release the payout. What should you do?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "coop-2b-1",
            "optionKey": "refuse-secrets-close-page",
            "optionText": "Do not enter credentials, PINs or OTPs. Close the page and report the link through a known cooperative channel.",
            "feedback": "Correct. No legitimate payout process needs your banking password, PIN or OTP.",
            "consequence": "You prevent credential theft and can warn other members safely.",
            "nextStageId": "coop-3c",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -25
          },
          {
            "id": "coop-2b-2",
            "optionKey": "complete-verification-fields",
            "optionText": "Enter the requested details because the page says they are needed for identity verification.",
            "feedback": "Banks and legitimate cooperatives do not need your secret authentication codes to send a payout.",
            "consequence": "You risk account takeover and unauthorised transactions.",
            "nextStageId": "coop-3d",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 35
          }
        ]
      },
      {
        "id": "coop-3a",
        "stageKey": "governance-records",
        "type": "decision",
        "title": "The committee records do not match the message",
        "prompt": "A committee member confirms no payout resolution was approved. The message contains a scanned document with a chairperson's signature. How do you assess it?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "coop-3a-1",
            "optionKey": "verify-document-provenance",
            "optionText": "Ask the cooperative secretary to verify the document against its original minutes, reference and approved communication record.",
            "feedback": "Correct. A copied signature or scanned letter is not proof that a decision was made.",
            "consequence": "You test the document against authoritative records.",
            "nextStageId": "coop-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "coop-3a-2",
            "optionKey": "accept-scanned-signature",
            "optionText": "Treat the scanned signature and cooperative logo as sufficient proof.",
            "feedback": "Logos and signatures can be copied into fabricated notices.",
            "consequence": "You may endorse a fraudulent payout claim.",
            "nextStageId": "coop-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "coop-3b",
        "stageKey": "pressure-and-secrecy",
        "type": "decision",
        "title": "The sender pressures members to keep the payout secret",
        "prompt": "The unfamiliar sender says only selected members can benefit and warns that checking with the committee will forfeit your place. What do you do?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "coop-3b-1",
            "optionKey": "reject-secrecy-pressure",
            "optionText": "Ignore the threat and independently contact the cooperative using its established governance channel.",
            "feedback": "Correct. Secrecy and threats are pressure tactics, not evidence of legitimacy.",
            "consequence": "You prevent urgency from replacing verification.",
            "nextStageId": "coop-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "coop-3b-2",
            "optionKey": "send-small-reservation-fee",
            "optionText": "Send a small processing fee to reserve your payout slot.",
            "feedback": "An upfront fee to unlock an unverified payout is a strong fraud indicator.",
            "consequence": "You may trigger repeated payment demands.",
            "nextStageId": "coop-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 30
          }
        ]
      },
      {
        "id": "coop-3c",
        "stageKey": "member-warning",
        "type": "decision",
        "title": "You have safely closed the suspicious form",
        "prompt": "Other members may have received the same link. How should you warn them?",
        "isEntry": false,
        "stageOrder": 6,
        "options": [
          {
            "id": "coop-3c-1",
            "optionKey": "report-link-admins",
            "optionText": "Send the link and screenshots privately to a verified cooperative administrator and ask them to issue a factual warning through the official group.",
            "feedback": "Correct. Share evidence with responsible moderators without amplifying the link.",
            "consequence": "You help contain the campaign while preserving useful evidence.",
            "nextStageId": "coop-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "coop-3c-2",
            "optionKey": "forward-link-everywhere",
            "optionText": "Forward the link widely with a warning so everyone can inspect it.",
            "feedback": "Forwarding the live link can spread exposure and encourage curious members to open it.",
            "consequence": "You may unintentionally amplify the malicious link.",
            "nextStageId": "coop-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 15
          }
        ]
      },
      {
        "id": "coop-3d",
        "stageKey": "possible-account-exposure",
        "type": "decision",
        "title": "You already submitted banking secrets",
        "prompt": "You entered an OTP and banking details before noticing the warning signs. What should you do immediately?",
        "isEntry": false,
        "stageOrder": 7,
        "options": [
          {
            "id": "coop-3d-1",
            "optionKey": "contact-bank-secure-channel",
            "optionText": "Contact your bank immediately using its official app, card or published contact details; ask it to secure the account, review activity and block unauthorised access.",
            "feedback": "Correct. Rapid contact through a trusted bank channel can help limit ongoing harm.",
            "consequence": "You initiate account protection and preserve a route to report transactions.",
            "nextStageId": "coop-contain",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -25
          },
          {
            "id": "coop-3d-2",
            "optionKey": "wait-for-payout",
            "optionText": "Wait to see whether the payout arrives before contacting the bank.",
            "feedback": "Waiting gives an attacker more time to use exposed credentials or codes.",
            "consequence": "You leave a potentially compromised account exposed.",
            "nextStageId": "coop-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 35
          }
        ]
      },
      {
        "id": "coop-safe",
        "stageKey": "verified-no-payout-approved",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "You verify the records and avoid the fraud",
        "prompt": "The cooperative confirms that no payout was approved. You have not shared secrets or sent money, and the suspicious notice has been reported through a trusted channel.",
        "isEntry": false,
        "stageOrder": 8,
        "options": []
      },
      {
        "id": "coop-risk",
        "stageKey": "fraud-exposure-increased",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "The fraudulent payout campaign gains access or money",
        "prompt": "The unverified message has led to unnecessary disclosure or payment. Stop further contact, preserve messages and receipts, and report through your bank and the cooperative's verified officers as appropriate. Recovery is not guaranteed.",
        "isEntry": false,
        "stageOrder": 9,
        "options": []
      },
      {
        "id": "coop-contain",
        "stageKey": "account-protection-started",
        "type": "outcome",
        "riskOutcomeScore": 12,
        "title": "You act quickly to contain possible account compromise",
        "prompt": "You contacted your bank through a trusted channel and requested urgent account protection. Continue monitoring, follow the bank's instructions and preserve evidence. This can limit further exposure but cannot guarantee recovery of funds.",
        "isEntry": false,
        "stageOrder": 10,
        "options": []
      }
    ]
  },
  {
    "id": "ct-fake-school-admission-001",
    "categoryId": "scam-detection-and-fraud-prevention",
    "slug": "fake-supplementary-admission-fee-scam",
    "title": "The Supplementary Admission List That Does Not Exist",
    "summary": "A fake admissions agent exploits applicants' hopes and deadlines with fabricated admission lists, forged letters and payments to personal accounts.",
    "scenarioBrief": "You are awaiting admission to a Nigerian tertiary institution. A message claims you have been selected on a supplementary list and must pay an acceptance fee immediately through a link or personal bank account. The sender shares a polished admission letter image, pressures you not to contact the school and requests personal details. You must verify the offer and payment process before acting, and know how to respond if money has already been sent.",
    "learnerContext": "Tertiary admission impersonation and acceptance-fee fraud • Nigeria",
    "difficulty": "beginner",
    "estimatedMinutes": 9,
    "learningObjectives": [
      "Verify admission status through an institution's official portal and admissions office.",
      "Recognise fabricated supplementary lists, forged letters, urgency and personal-account payment demands.",
      "Protect examination and identity information from unverified agents.",
      "Preserve evidence and report suspected admission-payment fraud promptly."
    ],
    "moduleSlug": null,
    "lessonId": null,
    "xpReward": null,
    "evidencePrompts": [
      {
        "id": "ev-admission-scam-001",
        "promptTitle": "Check the supplementary admission notice",
        "instructions": "These are fictional training artefacts. The institution, names, reference numbers, contact details and payment instructions are invented and do not represent a real school.",
        "simulatedEvidence": [
          {
            "label": "Forwarded admission announcement",
            "filename": "SIMULATED_admission_notice.txt",
            "content": "[SIMULATED NOTICE — FICTIONAL]\nSUPPLEMENTARY ADMISSION LIST — URGENT\n\nCongratulations! Your name has been selected for admission. Pay ₦48,500 acceptance and clearance fee before 5:00 p.m. today using the attached claim link. Do not visit the school or contact the admissions office because this is a confidential release.\n\nTraining clues: urgent deadline, secrecy and a link not independently verified by the institution.",
            "simulated": true
          },
          {
            "label": "Purported admission letter",
            "filename": "SIMULATED_admission_letter_extract.txt",
            "content": "[SIMULATED DOCUMENT — FICTIONAL]\nInstitution: Example Federal College\nApplicant: [FICTIONAL APPLICANT]\nReference: ADM/SUP/2026/7741\nStatus: Provisionally admitted\n\nThe admissions office cannot match this reference to its records. The letter image was supplied only by the sender and contains no verifiable portal confirmation.\n\nTraining clues: a logo, signature or reference number does not prove that an admission exists.",
            "simulated": true
          },
          {
            "label": "Payment request",
            "filename": "SIMULATED_acceptance_payment_chat.txt",
            "content": "[SIMULATED CHAT — FICTIONAL]\nAgent: Transfer ₦48,500 to this personal account to secure your place.\nAgent: Send your date of birth and examination number here.\nAgent: Do not call the school; they will cancel your offer.\n\nTraining clues: payment to an individual's account, unnecessary personal-data collection and discouragement of official verification.",
            "simulated": true
          }
        ],
        "analysisQuestions": [
          {
            "id": "admission-q1",
            "question": "Which action best verifies the claimed admission?",
            "options": [
              {
                "id": "a",
                "text": "Rely on the forwarded letter because it has the school's logo"
              },
              {
                "id": "b",
                "text": "Check the official admission portal and contact the admissions office using independently published details"
              },
              {
                "id": "c",
                "text": "Pay the fee first to obtain an application reference"
              }
            ],
            "correctOptionId": "b",
            "explanation": "Only the institution's recognised channels and records can confirm the offer and the correct payment procedure."
          },
          {
            "id": "admission-q2",
            "question": "What should you do if you already transferred money to the personal account?",
            "options": [
              {
                "id": "a",
                "text": "Pay the sender's additional release fee"
              },
              {
                "id": "b",
                "text": "Wait for the admission list to be published"
              },
              {
                "id": "c",
                "text": "Contact your bank promptly through its official channel, preserve evidence and notify the institution"
              }
            ],
            "correctOptionId": "c",
            "explanation": "Prompt reporting may help limit further harm. Preserve transaction receipts and messages; recovery is not guaranteed."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "adm-1",
        "stageKey": "admission-message",
        "type": "decision",
        "title": "A supplementary admission message arrives",
        "prompt": "You receive a WhatsApp message claiming your name is on a supplementary admission list. It asks you to pay an acceptance fee today through a link. What should you do first?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "adm-1-1",
            "optionKey": "check-official-admission-portal",
            "optionText": "Open the institution's official website independently and check the admission status using the published process.",
            "feedback": "Correct. Admission status must be confirmed through the institution's recognised channel, not a forwarded link.",
            "consequence": "You avoid acting on an unverified message.",
            "nextStageId": "adm-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "adm-1-2",
            "optionKey": "pay-before-deadline",
            "optionText": "Pay immediately because the message says the offer will expire today.",
            "feedback": "Urgency is not proof of admission. A payment may be lost if the offer is fabricated.",
            "consequence": "You risk paying an impersonator.",
            "nextStageId": "adm-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "adm-2a",
        "stageKey": "admission-reference",
        "type": "decision",
        "title": "The official portal shows no offer",
        "prompt": "The institution's official portal shows no new admission offer. The sender insists the list is confidential. What next?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "adm-2a-1",
            "optionKey": "contact-admissions-office",
            "optionText": "Contact the admissions office using contact details published on the institution's official website and ask them to verify the claim.",
            "feedback": "Correct. The institution can confirm whether an offer or supplementary list exists.",
            "consequence": "You use an independent authoritative channel.",
            "nextStageId": "adm-3a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "adm-2a-2",
            "optionKey": "trust-confidential-list",
            "optionText": "Trust the sender because they say the supplementary list has not been published publicly.",
            "feedback": "A claim of confidentiality cannot replace independent confirmation.",
            "consequence": "You may accept a fabricated offer.",
            "nextStageId": "adm-3b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "adm-2b",
        "stageKey": "payment-channel",
        "type": "decision",
        "title": "A payment account is provided",
        "prompt": "The sender asks you to transfer the acceptance fee to an individual's account rather than a payment channel shown by the school. What should you do?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "adm-2b-1",
            "optionKey": "refuse-and-verify",
            "optionText": "Do not transfer. Check the institution's official fee schedule and payment instructions independently.",
            "feedback": "Correct. Payment instructions must match those published by the institution.",
            "consequence": "You prevent an avoidable payment to an unverified recipient.",
            "nextStageId": "adm-3c",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "adm-2b-2",
            "optionKey": "transfer-to-reserve",
            "optionText": "Transfer the money to reserve the place while you continue checking.",
            "feedback": "A personal account and an unverified offer create a serious payment risk.",
            "consequence": "You may lose the fee and receive no admission.",
            "nextStageId": "adm-3d",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 30
          }
        ]
      },
      {
        "id": "adm-3a",
        "stageKey": "document-authenticity",
        "type": "decision",
        "title": "You receive a letter image",
        "prompt": "The letter has the school's logo, a reference number and a signature, but the admissions office cannot match the reference. What should you do?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "adm-3a-1",
            "optionKey": "request-official-confirmation",
            "optionText": "Ask the admissions office to confirm the reference against its records and explain the official next steps.",
            "feedback": "Correct. Visual appearance is not enough; the reference must match institutional records.",
            "consequence": "You distinguish a genuine letter from a copied or fabricated document.",
            "nextStageId": "adm-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "adm-3a-2",
            "optionKey": "accept-logo-and-signature",
            "optionText": "Accept the letter because the logo and signature look convincing.",
            "feedback": "Logos, signatures and reference numbers can be copied or invented.",
            "consequence": "You may rely on a forged admission document.",
            "nextStageId": "adm-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "adm-3b",
        "stageKey": "pressure-from-agent",
        "type": "decision",
        "title": "The sender discourages verification",
        "prompt": "The sender says contacting the admissions office will cancel your admission and demands secrecy. What is safest?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "adm-3b-1",
            "optionKey": "ignore-threat-contact-school",
            "optionText": "Ignore the threat and contact the institution through its published official channel.",
            "feedback": "Correct. An unverified sender cannot forbid independent checks.",
            "consequence": "You resist intimidation and verify the claim.",
            "nextStageId": "adm-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "adm-3b-2",
            "optionKey": "obey-and-send-details",
            "optionText": "Send your date of birth and examination details privately to prove your identity.",
            "feedback": "Sensitive information should not be sent to an unverified contact.",
            "consequence": "You expose personal information to a possible impersonator.",
            "nextStageId": "adm-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "adm-3c",
        "stageKey": "safe-warning",
        "type": "decision",
        "title": "Other applicants are sharing the link",
        "prompt": "Other applicants are forwarding the same link in a group. What should you do?",
        "isEntry": false,
        "stageOrder": 6,
        "options": [
          {
            "id": "adm-3c-1",
            "optionKey": "report-to-school-and-admin",
            "optionText": "Share the suspicious message privately with the school's verified admissions contact and the group administrator so they can issue a warning.",
            "feedback": "Correct. Report evidence through trusted channels without amplifying the link.",
            "consequence": "You help protect other applicants.",
            "nextStageId": "adm-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "adm-3c-2",
            "optionKey": "forward-link-to-applicants",
            "optionText": "Forward the link widely so others can decide whether it is genuine.",
            "feedback": "Forwarding a live suspicious link can expose more people.",
            "consequence": "You may unintentionally spread the scam.",
            "nextStageId": "adm-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 15
          }
        ]
      },
      {
        "id": "adm-3d",
        "stageKey": "payment-already-sent",
        "type": "decision",
        "title": "You have already made a transfer",
        "prompt": "You transferred money to the personal account and now suspect fraud. What should you do immediately?",
        "isEntry": false,
        "stageOrder": 7,
        "options": [
          {
            "id": "adm-3d-1",
            "optionKey": "contact-bank-preserve-proof",
            "optionText": "Contact your bank promptly through its official channel, request assistance with the transfer, and preserve receipts and messages; also notify the institution's verified admissions office.",
            "feedback": "Correct. Prompt reporting may help, though recovery is not guaranteed.",
            "consequence": "You start the proper reporting process and preserve evidence.",
            "nextStageId": "adm-contain",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "adm-3d-2",
            "optionKey": "pay-another-release-fee",
            "optionText": "Pay an additional release fee because the sender promises to refund the first transfer afterward.",
            "feedback": "Another payment does not validate the original claim and may increase the loss.",
            "consequence": "You risk further financial harm.",
            "nextStageId": "adm-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 30
          }
        ]
      },
      {
        "id": "adm-safe",
        "stageKey": "admission-claim-rejected-safely",
        "type": "outcome",
        "riskOutcomeScore": 12,
        "title": "You verify the claim before acting",
        "prompt": "The institution confirms that the message was not an authorised admission notice. You avoided payment and unnecessary disclosure, and reported the suspicious message through a trusted channel.",
        "isEntry": false,
        "stageOrder": 8,
        "options": []
      },
      {
        "id": "adm-risk",
        "stageKey": "admission-scam-exposure",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "The fake admission offer causes exposure",
        "prompt": "You have followed an unverified route and may have lost money or disclosed personal information. Stop further contact, preserve evidence and report to your bank and the institution through verified channels as appropriate. Recovery is not guaranteed.",
        "isEntry": false,
        "stageOrder": 9,
        "options": []
      },
      {
        "id": "adm-contain",
        "stageKey": "payment-reporting-started",
        "type": "outcome",
        "riskOutcomeScore": 12,
        "title": "You begin reporting the suspicious payment",
        "prompt": "You have contacted your bank and preserved evidence. Follow the bank's instructions and notify the institution's verified admissions office. A report does not guarantee recovery, but prompt action may limit further harm.",
        "isEntry": false,
        "stageOrder": 10,
        "options": []
      }
    ]
  },
  {
    "id": "ct-fake-mobile-money-reversal-001",
    "categoryId": "scam-detection-and-fraud-prevention",
    "slug": "fake-mobile-money-reversal-agent-scam",
    "title": "The Mobile Money Agent Who Wants You to Reverse a Transfer",
    "summary": "An impersonator invents a mistaken wallet transfer and pressures the recipient to disclose an OTP, approve a transaction or send money outside the provider's reversal process.",
    "scenarioBrief": "You use a mobile money wallet for everyday payments. Someone calls claiming to be a local agent and says another customer mistakenly sent money to you. The caller sends a screenshot, claims the network is delayed, asks for an OTP and threatens to report you unless you reverse the transfer immediately. You must verify the wallet record independently, protect authentication secrets and use only the provider's official dispute process.",
    "learnerContext": "Mobile money impersonation and fake reversal requests • Nigeria",
    "difficulty": "intermediate",
    "estimatedMinutes": 10,
    "learningObjectives": [
      "Verify alleged wallet transfers using the official transaction history and provider channels.",
      "Recognise fake screenshots, OTP requests and threats as indicators of reversal fraud.",
      "Avoid sending separate transfers or authorising unknown transactions to resolve unverified claims.",
      "Report suspicious contacts and respond promptly to possible wallet compromise."
    ],
    "moduleSlug": null,
    "lessonId": null,
    "xpReward": null,
    "evidencePrompts": [
      {
        "id": "ev-mobile-money-reversal-001",
        "promptTitle": "Examine the alleged mistaken transfer",
        "instructions": "Review these fictional training artefacts. Names, wallet references, phone numbers and transaction details are invented and do not identify a real provider, agent or customer.",
        "simulatedEvidence": [
          {
            "label": "Caller follow-up message",
            "filename": "SIMULATED_wallet_reversal_chat.txt",
            "content": "[SIMULATED CHAT — FICTIONAL]\nAgent: A customer mistakenly sent ₦35,000 to your wallet.\nAgent: The network is delaying the credit, but I can see it on my agent dashboard.\nAgent: Read the six-digit code you just received so I can reverse it.\nAgent: If you delay, the customer will report you for refusing to return the money.\n\nTraining clues: a transfer absent from your own wallet, a request for an OTP and an intimidation tactic.",
            "simulated": true
          },
          {
            "label": "Purported transaction screenshot",
            "filename": "SIMULATED_transfer_screenshot.txt",
            "content": "[SIMULATED SCREENSHOT DESCRIPTION — FICTIONAL]\nStatus: Pending\nAmount: ₦35,000\nRecipient: [FICTIONAL WALLET]\nReference: MM-TRX-884291\n\nThe image was supplied by the caller. No matching credit or transaction reference appears in the recipient's independently opened wallet history.\n\nTraining clues: a screenshot supplied by an unknown caller is not proof of a completed credit. Verify with the provider.",
            "simulated": true
          },
          {
            "label": "Provider support guidance extract",
            "filename": "SIMULATED_provider_guidance.txt",
            "content": "[SIMULATED TRAINING EXTRACT]\nNever disclose your wallet PIN, password or one-time authentication code to another person. For disputed or mistaken transactions, use the provider's official app or published support channel and follow its documented process. Do not send a separate payment to an unknown caller.\n\nTraining clues: authentication codes are secret; provider-side records and official dispute channels are authoritative.",
            "simulated": true
          }
        ],
        "analysisQuestions": [
          {
            "id": "mobile-money-q1",
            "question": "What is the strongest evidence that the caller's transfer claim is unverified?",
            "options": [
              {
                "id": "a",
                "text": "A screenshot sent by the caller"
              },
              {
                "id": "b",
                "text": "No matching incoming transaction in your own wallet, followed by confirmation through the provider's official channel"
              },
              {
                "id": "c",
                "text": "The caller knows the name of a nearby agent"
              }
            ],
            "correctOptionId": "b",
            "explanation": "A sender-provided screenshot can be fabricated. Check your own transaction history and ask the provider through a trusted channel."
          },
          {
            "id": "mobile-money-q2",
            "question": "Why should you never read an OTP to someone claiming to reverse a transfer?",
            "options": [
              {
                "id": "a",
                "text": "An OTP may authorise access or a transaction and must remain secret"
              },
              {
                "id": "b",
                "text": "The caller needs it only to identify your SIM card"
              },
              {
                "id": "c",
                "text": "Sharing it makes the refund process faster"
              }
            ],
            "correctOptionId": "a",
            "explanation": "An OTP is an authentication secret. Disclosing it can allow someone else to access or operate your wallet."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "mm-1",
        "stageKey": "unexpected-reversal-call",
        "type": "decision",
        "title": "An agent calls about a mistaken transfer",
        "prompt": "A person claiming to be a mobile money agent says a customer accidentally sent money to your wallet and asks you to approve a reversal. What should you do first?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "mm-1-1",
            "optionKey": "check-wallet-independently",
            "optionText": "Open your official wallet or provider app independently and check whether the claimed transaction actually appears.",
            "feedback": "Correct. Verify the transaction in your own account rather than trusting a caller's story.",
            "consequence": "You avoid acting on an unverified claim.",
            "nextStageId": "mm-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "mm-1-2",
            "optionKey": "follow-call-instructions",
            "optionText": "Follow the caller's instructions because they sound like a genuine agent.",
            "feedback": "Caller ID and confident explanations do not prove that someone represents your provider.",
            "consequence": "You may be manipulated into authorising a transaction.",
            "nextStageId": "mm-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "mm-2a",
        "stageKey": "transaction-status",
        "type": "decision",
        "title": "Your wallet shows no incoming transfer",
        "prompt": "There is no matching incoming transaction in your wallet history. The caller says the network is delayed and asks you to continue. What next?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "mm-2a-1",
            "optionKey": "end-unverified-contact",
            "optionText": "Do not approve anything. End the call and contact the provider through its official app or published support channel if you need to check further.",
            "feedback": "Correct. A claimed transfer that is absent from your account is not a reason to send money or approve a reversal.",
            "consequence": "You keep control of the verification process.",
            "nextStageId": "mm-3a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "mm-2a-2",
            "optionKey": "trust-pending-screenshot",
            "optionText": "Accept a screenshot the caller sends as proof that the money is pending.",
            "feedback": "Screenshots can be fabricated or refer to another transaction; they do not establish a credit to your wallet.",
            "consequence": "You may act on false payment evidence.",
            "nextStageId": "mm-3b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "mm-2b",
        "stageKey": "reversal-code-request",
        "type": "decision",
        "title": "The caller asks for an OTP",
        "prompt": "The caller says a one-time code will confirm the reversal and asks you to read it aloud. What should you do?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "mm-2b-1",
            "optionKey": "never-share-otp",
            "optionText": "Do not disclose the code. End the call and contact your provider through its official channel.",
            "feedback": "Correct. OTPs and PINs are authentication secrets, not information to share with callers.",
            "consequence": "You prevent the caller from using the code to authorise access or a transaction.",
            "nextStageId": "mm-3c",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -25
          },
          {
            "id": "mm-2b-2",
            "optionKey": "read-code-to-agent",
            "optionText": "Read the code because the caller says it is only for reversing the mistaken transfer.",
            "feedback": "An OTP can authorise account access or a transaction; its stated purpose cannot be trusted without verification.",
            "consequence": "You risk unauthorised access or movement of funds.",
            "nextStageId": "mm-3d",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 35
          }
        ]
      },
      {
        "id": "mm-3a",
        "stageKey": "provider-confirmation",
        "type": "decision",
        "title": "You contact the provider directly",
        "prompt": "The provider confirms there is no incoming transfer and no reversal request linked to your wallet. The caller now asks you to send a small amount to 'return' the funds. What do you do?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "mm-3a-1",
            "optionKey": "refuse-manual-refund",
            "optionText": "Do not send money. Follow only the provider's documented dispute or reversal process if a real transaction is later confirmed.",
            "feedback": "Correct. Never make a separate transfer to satisfy an unverified caller.",
            "consequence": "You avoid sending funds outside the provider's process.",
            "nextStageId": "mm-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "mm-3a-2",
            "optionKey": "send-return-transfer",
            "optionText": "Send the amount to the account the caller provides to settle the issue quickly.",
            "feedback": "A separate transfer can send your own money to a fraudster and may be difficult to reverse.",
            "consequence": "You create a direct financial loss risk.",
            "nextStageId": "mm-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 30
          }
        ]
      },
      {
        "id": "mm-3b",
        "stageKey": "screenshot-pressure",
        "type": "decision",
        "title": "The caller pressures you with a screenshot",
        "prompt": "The caller says you will be reported for keeping another person's money unless you cooperate immediately. What is the safest response?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "mm-3b-1",
            "optionKey": "preserve-and-verify",
            "optionText": "Do not act on the threat. Preserve the message and screenshot, then confirm with the provider using its official channel.",
            "feedback": "Correct. Pressure and screenshots do not replace provider-side transaction records.",
            "consequence": "You preserve evidence and avoid a rushed payment.",
            "nextStageId": "mm-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "mm-3b-2",
            "optionKey": "comply-to-avoid-report",
            "optionText": "Approve the reversal to avoid being reported to the authorities.",
            "feedback": "Threats are a pressure tactic; approving an unknown transaction can expose your funds.",
            "consequence": "You may lose money while trying to avoid an unverified accusation.",
            "nextStageId": "mm-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "mm-3c",
        "stageKey": "report-suspicious-call",
        "type": "decision",
        "title": "You refuse to share the OTP",
        "prompt": "You have ended the call. What should you do with the suspicious number and messages?",
        "isEntry": false,
        "stageOrder": 6,
        "options": [
          {
            "id": "mm-3c-1",
            "optionKey": "report-through-provider",
            "optionText": "Report the contact through the provider's official fraud-reporting or support channel and preserve relevant messages.",
            "feedback": "Correct. Reporting helps the provider assess and potentially warn against the attempt.",
            "consequence": "You create a useful record without spreading the caller's claims.",
            "nextStageId": "mm-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "mm-3c-2",
            "optionKey": "post-private-details",
            "optionText": "Post your wallet number, OTP message and personal details publicly to ask others what happened.",
            "feedback": "Publicly exposing account details can create additional risks and does not replace a provider report.",
            "consequence": "You may disclose information that can be misused.",
            "nextStageId": "mm-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "mm-3d",
        "stageKey": "code-disclosed",
        "type": "decision",
        "title": "You already shared the OTP",
        "prompt": "You read the code to the caller and then receive an alert about an unfamiliar transaction. What should you do immediately?",
        "isEntry": false,
        "stageOrder": 7,
        "options": [
          {
            "id": "mm-3d-1",
            "optionKey": "secure-wallet-and-contact-provider",
            "optionText": "Use the provider's official app or published support channel immediately to secure or restrict the wallet, report the alert and follow its recovery steps.",
            "feedback": "Correct. Act promptly through a trusted channel and report the unauthorised activity.",
            "consequence": "You begin limiting ongoing exposure; recovery is not guaranteed.",
            "nextStageId": "mm-contain",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -25
          },
          {
            "id": "mm-3d-2",
            "optionKey": "wait-for-agent-callback",
            "optionText": "Wait for the agent to call back and explain the alert.",
            "feedback": "The caller may be the source of the compromise; waiting gives them more time.",
            "consequence": "You leave a potentially compromised wallet exposed.",
            "nextStageId": "mm-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 35
          }
        ]
      },
      {
        "id": "mm-safe",
        "stageKey": "reversal-scam-avoided",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "You avoid the fraudulent reversal",
        "prompt": "You verified the claim through your provider, refused to share secrets or send a separate transfer, and preserved the suspicious contact details. No unverified reversal was authorised.",
        "isEntry": false,
        "stageOrder": 8,
        "options": []
      },
      {
        "id": "mm-risk",
        "stageKey": "wallet-exposure",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "The caller's pressure creates financial exposure",
        "prompt": "You followed an unverified instruction and may have authorised a payment or exposed account information. Stop further contact, preserve evidence and report through the provider's official channel promptly. Recovery is not guaranteed.",
        "isEntry": false,
        "stageOrder": 9,
        "options": []
      },
      {
        "id": "mm-contain",
        "stageKey": "wallet-compromise-response",
        "type": "outcome",
        "riskOutcomeScore": 12,
        "title": "You begin containing a possible wallet compromise",
        "prompt": "You contacted the provider through a trusted channel and reported the suspicious transaction. Follow its security and dispute instructions, preserve alerts and transaction references, and monitor the wallet. This may limit further harm but does not guarantee recovery.",
        "isEntry": false,
        "stageOrder": 10,
        "options": []
      }
    ]
  },
  {
    "id": "ct-fake-government-procurement-001",
    "categoryId": "scam-detection-and-fraud-prevention",
    "slug": "fake-government-procurement-tender-scam",
    "title": "The Government Tender Invitation from an Impostor",
    "summary": "A sophisticated procurement impersonation uses fabricated tender references, cloned portals, forged award letters and personal-account fee demands to target organisations.",
    "scenarioBrief": "Your organisation receives an unsolicited invitation claiming it has been shortlisted for a government supply contract. The email links to a convincing portal, cites a tender reference that cannot be found publicly, and demands a processing fee. The sender later supplies a signed award letter and discourages direct contact with the procuring entity. You must validate the opportunity, protect organisational credentials, preserve evidence and escalate safely.",
    "learnerContext": "Government procurement impersonation, tender portal phishing and organisational fraud • Nigeria",
    "difficulty": "advanced",
    "estimatedMinutes": 12,
    "learningObjectives": [
      "Validate procurement notices and tender references directly with the issuing entity.",
      "Identify cloned portals, forged award letters and unauthorised payment instructions.",
      "Protect organisational credentials and authentication codes from phishing pages.",
      "Preserve email evidence and coordinate an appropriate organisational security response."
    ],
    "moduleSlug": null,
    "lessonId": null,
    "xpReward": null,
    "evidencePrompts": [
      {
        "id": "ev-procurement-fraud-001",
        "promptTitle": "Investigate the tender invitation",
        "instructions": "All entities, names, tender references, amounts, portal addresses and documents below are fictional training artefacts. They do not identify a real government agency, procurement process or supplier.",
        "simulatedEvidence": [
          {
            "label": "Unsolicited tender invitation",
            "filename": "SIMULATED_tender_invitation.txt",
            "content": "[SIMULATED EMAIL — FICTIONAL]\nSubject: SHORTLISTED SUPPLIER — TENDER REF: FGN/PROC/26/481\n\nYour organisation has been shortlisted for a ₦48 million supply contract. Register within 24 hours using our supplier portal and pay a ₦75,000 processing fee to activate your bid file.\n\nDo not contact the procurement office directly; this is a restricted shortlist.\n\nTraining clues: unsolicited shortlist, urgency, unverifiable reference and instruction to avoid the issuing entity.",
            "simulated": true
          },
          {
            "label": "Purported award letter",
            "filename": "SIMULATED_tender_award_letter.txt",
            "content": "[SIMULATED DOCUMENT — FICTIONAL]\nNOTICE OF PROVISIONAL AWARD\nReference: FGN/PROC/26/481\nSigned: Director, Procurement\n\nThe letter image contains a copied seal and signature. The supposed issuing entity cannot match the reference to its procurement records, and no official award notice is available through its published channel.\n\nTraining clues: a seal, signature and reference printed on a document do not establish authenticity or authority.",
            "simulated": true
          },
          {
            "label": "Cloned portal registration fields",
            "filename": "SIMULATED_supplier_portal_fields.txt",
            "content": "[SIMULATED PORTAL — FICTIONAL]\nRequested fields: company registration documents, director's date of birth, work email password, bank login and one-time authentication code.\n\nPayment instruction: transfer ₦75,000 to an individual account described as a tender activation account.\n\nTraining clues: a legitimate tender process should not ask for private account passwords or OTPs. Independently verify all fees and official payment instructions.",
            "simulated": true
          }
        ],
        "analysisQuestions": [
          {
            "id": "procurement-q1",
            "question": "What provides the strongest verification of the tender?",
            "options": [
              {
                "id": "a",
                "text": "The sender's signed award letter and official-looking seal"
              },
              {
                "id": "b",
                "text": "Independent confirmation of the tender reference and process by the procuring entity through its published official contact channel"
              },
              {
                "id": "c",
                "text": "The fact that other suppliers received the same email"
              }
            ],
            "correctOptionId": "b",
            "explanation": "A forged document or mass-distributed message cannot establish that a tender exists. Confirm directly with the entity responsible for the procurement."
          },
          {
            "id": "procurement-q2",
            "question": "What is the priority if an employee entered a work password and OTP into the linked portal?",
            "options": [
              {
                "id": "a",
                "text": "Wait until the tender office responds"
              },
              {
                "id": "b",
                "text": "Forward the portal to more colleagues for comparison"
              },
              {
                "id": "c",
                "text": "Secure the account through trusted channels, revoke sessions, notify IT/security and preserve evidence"
              }
            ],
            "correctOptionId": "c",
            "explanation": "Treat exposed credentials and OTPs as a possible compromise. Prompt containment and escalation can limit further access."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "proc-1",
        "stageKey": "tender-invitation",
        "type": "decision",
        "title": "An unexpected tender invitation arrives",
        "prompt": "You receive an email claiming your organisation has been shortlisted for a government supply contract. It asks you to register on a linked portal and pay a bid-processing fee today.",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "proc-1-1",
            "optionKey": "verify-procurement-notice",
            "optionText": "Independently locate the procuring entity's official website and published procurement notice before responding.",
            "feedback": "Correct. A genuine opportunity should be verifiable through the procuring entity's established channels.",
            "consequence": "You avoid relying on a link supplied by an unknown sender.",
            "nextStageId": "proc-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "proc-1-2",
            "optionKey": "open-linked-portal",
            "optionText": "Open the link and begin registration because the contract value is attractive.",
            "feedback": "An attractive contract and polished portal do not establish that the sender or tender is genuine.",
            "consequence": "You may expose organisational and personal information.",
            "nextStageId": "proc-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "proc-2a",
        "stageKey": "notice-reference-check",
        "type": "decision",
        "title": "The official notice cannot be found",
        "prompt": "The procuring entity's website has no matching tender reference. The sender says the opportunity is confidential and not yet public. What next?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "proc-2a-1",
            "optionKey": "contact-procuring-entity",
            "optionText": "Contact the procurement unit using contact details independently published by the entity and ask it to confirm the tender reference and process.",
            "feedback": "Correct. The alleged issuer, not the sender, must confirm whether the opportunity exists.",
            "consequence": "You test the claim with an authoritative source.",
            "nextStageId": "proc-3a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "proc-2a-2",
            "optionKey": "accept-confidentiality-claim",
            "optionText": "Accept the explanation because some procurement opportunities may be restricted.",
            "feedback": "A confidentiality claim does not authenticate an unsolicited message or payment request.",
            "consequence": "You may proceed with a fabricated tender.",
            "nextStageId": "proc-3b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "proc-2b",
        "stageKey": "portal-credential-request",
        "type": "decision",
        "title": "The portal requests sensitive credentials",
        "prompt": "The linked portal asks for your email password, bank login and a one-time code to validate your organisation. What should you do?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "proc-2b-1",
            "optionKey": "stop-and-protect-credentials",
            "optionText": "Do not enter credentials or codes. Close the page and report the link to your organisation's IT or security contact.",
            "feedback": "Correct. Tender registration should not require your private email or bank authentication secrets.",
            "consequence": "You prevent credential harvesting.",
            "nextStageId": "proc-3c",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -25
          },
          {
            "id": "proc-2b-2",
            "optionKey": "submit-credentials",
            "optionText": "Enter the requested information because the portal displays an official-looking crest.",
            "feedback": "Branding can be copied. Sharing passwords or OTPs can compromise accounts.",
            "consequence": "You risk account takeover and financial exposure.",
            "nextStageId": "proc-3d",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 35
          }
        ]
      },
      {
        "id": "proc-3a",
        "stageKey": "bid-fee-demand",
        "type": "decision",
        "title": "A bid fee is demanded into a personal account",
        "prompt": "The sender supplies a personal bank account for a mandatory ₦75,000 processing fee. What is the safest response?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "proc-3a-1",
            "optionKey": "verify-fee-and-payment-channel",
            "optionText": "Do not pay. Ask the verified procurement unit to confirm the applicable tender documents, lawful fees and official payment channel.",
            "feedback": "Correct. Confirm both the fee and recipient through the issuing entity's independently verified process.",
            "consequence": "You avoid transferring funds to an unverified individual.",
            "nextStageId": "proc-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "proc-3a-2",
            "optionKey": "pay-personal-account",
            "optionText": "Pay the account to avoid losing the tender opportunity.",
            "feedback": "A personal account supplied by an unverified sender is not proof of an authorised procurement payment.",
            "consequence": "You may lose the money and expose your organisation.",
            "nextStageId": "proc-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 30
          }
        ]
      },
      {
        "id": "proc-3b",
        "stageKey": "forged-award-letter",
        "type": "decision",
        "title": "The sender provides a signed award letter",
        "prompt": "The sender sends a letter bearing a copied official seal and a senior officer's signature, but the entity has not confirmed the tender. What should you do?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "proc-3b-1",
            "optionKey": "validate-reference-with-records",
            "optionText": "Ask the verified procurement unit to validate the reference and award against its official records before taking any action.",
            "feedback": "Correct. A scanned seal and signature can be copied; the issuer's records are authoritative.",
            "consequence": "You check document provenance rather than appearance.",
            "nextStageId": "proc-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "proc-3b-2",
            "optionKey": "trust-official-looking-letter",
            "optionText": "Treat the letter as genuine because it contains a seal, signature and reference number.",
            "feedback": "Those features can be forged and do not prove that an award was issued.",
            "consequence": "You may act on fabricated authority.",
            "nextStageId": "proc-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "proc-3c",
        "stageKey": "report-phishing-attempt",
        "type": "decision",
        "title": "You closed the suspicious portal",
        "prompt": "Your organisation's finance officer also received the same invitation. What should you do?",
        "isEntry": false,
        "stageOrder": 6,
        "options": [
          {
            "id": "proc-3c-1",
            "optionKey": "preserve-and-alert-security",
            "optionText": "Preserve the email headers, sender details and screenshots, then alert your organisation's security or IT team and the verified procurement contact.",
            "feedback": "Correct. Preserve evidence and warn relevant colleagues through trusted internal channels.",
            "consequence": "You help contain the campaign without spreading the link.",
            "nextStageId": "proc-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "proc-3c-2",
            "optionKey": "forward-portal-for-testing",
            "optionText": "Forward the live link to colleagues and ask them to try registering.",
            "feedback": "This can expose colleagues and devices to the same credential-harvesting page.",
            "consequence": "You increase the number of people at risk.",
            "nextStageId": "proc-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "proc-3d",
        "stageKey": "credentials-already-entered",
        "type": "decision",
        "title": "You entered credentials on the portal",
        "prompt": "You submitted your work email password and an OTP, then noticed an unfamiliar sign-in alert. What should you do immediately?",
        "isEntry": false,
        "stageOrder": 7,
        "options": [
          {
            "id": "proc-3d-1",
            "optionKey": "secure-account-and-escalate",
            "optionText": "Use a trusted device and official account-security route to change the exposed password, revoke sessions, contact IT/security and report any financial exposure to the bank through its official channel.",
            "feedback": "Correct. Treat exposed credentials and OTPs as a possible compromise and act promptly.",
            "consequence": "You begin limiting ongoing access and financial risk.",
            "nextStageId": "proc-contain",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -25
          },
          {
            "id": "proc-3d-2",
            "optionKey": "wait-for-procurement-reply",
            "optionText": "Wait for the tender office to reply before securing the account.",
            "feedback": "The suspicious sender may already have used the credentials; waiting leaves the account exposed.",
            "consequence": "You give an attacker more time.",
            "nextStageId": "proc-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 35
          }
        ]
      },
      {
        "id": "proc-safe",
        "stageKey": "fraudulent-tender-rejected",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "You verify the tender and avoid the fraud",
        "prompt": "The procuring entity confirms that no such tender or award was issued. You avoided payment and credential disclosure, preserved the evidence and alerted the appropriate contacts.",
        "isEntry": false,
        "stageOrder": 8,
        "options": []
      },
      {
        "id": "proc-risk",
        "stageKey": "procurement-fraud-exposure",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "The fraudulent tender creates exposure",
        "prompt": "You acted on an unverified procurement message and may have lost funds or disclosed information. Stop further contact, preserve all evidence and report through your organisation, bank and the genuine procuring entity as appropriate. Recovery is not guaranteed.",
        "isEntry": false,
        "stageOrder": 9,
        "options": []
      },
      {
        "id": "proc-contain",
        "stageKey": "organisational-account-containment",
        "type": "outcome",
        "riskOutcomeScore": 12,
        "title": "You begin containing a possible account compromise",
        "prompt": "You escalated the exposed credentials through trusted security channels and began securing the account. Follow your organisation's incident-response process, preserve alerts and monitor for unauthorised activity. This may limit further harm but cannot guarantee recovery.",
        "isEntry": false,
        "stageOrder": 10,
        "options": []
      }
    ]
  },
  {
    "id": "ct-fake-exam-registration-portal-001",
    "categoryId": "scam-detection-and-fraud-prevention",
    "slug": "fake-examination-registration-portal-scam",
    "title": "The Discounted Examination Registration Portal",
    "summary": "A fake registration agent uses a sponsored advert, discounted fees and a cloned form to collect candidates' money and identity information.",
    "scenarioBrief": "You are preparing for a national examination in Nigeria. A social media advert promises discounted registration and a reserved slot if you act before a deadline. The linked form is not listed by the examination body, requests identity documents and directs payment to a personal account. The agent later sends a registration slip screenshot that cannot be verified. You must identify the authorised process, protect your data and respond safely.",
    "learnerContext": "Examination registration impersonation and fake registration portals • Nigeria",
    "difficulty": "beginner",
    "estimatedMinutes": 9,
    "learningObjectives": [
      "Identify the examination body's official registration portal and approved centres.",
      "Recognise fake discounts, urgency, unlisted agents and personal-account payment requests.",
      "Protect identity documents and examination details from fraudulent forms.",
      "Preserve evidence and report suspicious registration adverts through trusted channels."
    ],
    "moduleSlug": null,
    "lessonId": null,
    "xpReward": null,
    "evidencePrompts": [
      {
        "id": "ev-exam-registration-001",
        "promptTitle": "Check the discounted registration offer",
        "instructions": "All names, URLs, registration references, fees and documents are fictional training artefacts. They do not represent a real examination board, school or approved registration centre.",
        "simulatedEvidence": [
          {
            "label": "Social media registration advert",
            "filename": "SIMULATED_exam_registration_ad.txt",
            "content": "[SIMULATED ADVERTISEMENT — FICTIONAL]\nSPECIAL EXAM REGISTRATION — 40% DISCOUNT\n\nRegister today through our fast-track portal and secure your examination slot. Limited spaces close at midnight. Send your details and payment to our registration agent for immediate processing.\n\nTraining clues: unusually discounted fee, urgent deadline and a registration route not independently confirmed by the examination body.",
            "simulated": true
          },
          {
            "label": "Unverified registration form",
            "filename": "SIMULATED_exam_form_fields.txt",
            "content": "[SIMULATED FORM — FICTIONAL]\nRequested details: full name, date of birth, phone number, examination details and photograph of an identity document.\n\nPayment instruction: transfer the registration fee to an individual's personal bank account. No approved-centre listing or official payment reference is provided.\n\nTraining clues: sensitive data collection and personal-account payment outside the published process.",
            "simulated": true
          },
          {
            "label": "Purported registration slip",
            "filename": "SIMULATED_exam_registration_slip.txt",
            "content": "[SIMULATED DOCUMENT — FICTIONAL]\nCandidate: [FICTIONAL CANDIDATE]\nRegistration Ref: EXM/26/90831\nStatus: CONFIRMED\n\nThe examination body's official verification process cannot find this reference. The slip was provided only as a screenshot by the social media agent.\n\nTraining clues: a screenshot is not proof of registration. Verify the reference directly with the examination body or approved centre.",
            "simulated": true
          }
        ],
        "analysisQuestions": [
          {
            "id": "exam-reg-q1",
            "question": "How should you confirm that the registration service is authorised?",
            "options": [
              {
                "id": "a",
                "text": "Use the link in the advert because it has many positive comments"
              },
              {
                "id": "b",
                "text": "Check the examination body's official website and use its listed portal or approved centres"
              },
              {
                "id": "c",
                "text": "Pay the agent and wait for a registration slip"
              }
            ],
            "correctOptionId": "b",
            "explanation": "The examination body identifies the valid registration process and approved channels. Social media comments and screenshots do not establish authorisation."
          },
          {
            "id": "exam-reg-q2",
            "question": "What is the safest response to a registration slip screenshot that cannot be verified?",
            "options": [
              {
                "id": "a",
                "text": "Accept it because it contains your name"
              },
              {
                "id": "b",
                "text": "Send more identity documents so the agent can correct it"
              },
              {
                "id": "c",
                "text": "Check the reference through the official verification process and preserve the agent's messages"
              }
            ],
            "correctOptionId": "c",
            "explanation": "A screenshot can be fabricated. Confirm the registration record at its source and do not send more data to an unverified contact."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "exam-1",
        "stageKey": "registration-message",
        "type": "decision",
        "title": "A discounted registration advert appears",
        "prompt": "You see a social media advert claiming to offer discounted registration for a national examination. It directs applicants to a form and says spaces close tonight. What should you do first?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "exam-1-1",
            "optionKey": "find-official-exam-board-site",
            "optionText": "Find the examination body's official website independently and check its registration announcement and approved process.",
            "feedback": "Correct. Confirm the registration window and process with the examination body itself.",
            "consequence": "You avoid relying on an advert's link or claims.",
            "nextStageId": "exam-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "exam-1-2",
            "optionKey": "use-advert-link",
            "optionText": "Open the advert link and start entering your details because the discount may expire.",
            "feedback": "A sponsored advert is not proof that the registration service is authorised.",
            "consequence": "You may submit personal information to an impostor.",
            "nextStageId": "exam-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "exam-2a",
        "stageKey": "approved-registration-channel",
        "type": "decision",
        "title": "You check approved registration channels",
        "prompt": "The advert's website is not listed among the approved channels. What should you do?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "exam-2a-1",
            "optionKey": "use-listed-channel",
            "optionText": "Register only through the official portal or an approved centre listed by the examination body.",
            "feedback": "Correct. Use only channels the examination body identifies as authorised.",
            "consequence": "You keep your registration within a verifiable process.",
            "nextStageId": "exam-3a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "exam-2a-2",
            "optionKey": "trust-discounted-agent",
            "optionText": "Continue with the advert because the agent says they have a special bulk-registration arrangement.",
            "feedback": "An unlisted agent's claim of special access needs independent confirmation.",
            "consequence": "You risk paying for a registration that never occurs.",
            "nextStageId": "exam-3b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "exam-2b",
        "stageKey": "personal-data-form",
        "type": "decision",
        "title": "The linked form requests personal data",
        "prompt": "The page requests your full name, date of birth, examination number and a photograph of your identity document. What is safest?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "exam-2b-1",
            "optionKey": "stop-and-check-domain",
            "optionText": "Stop before submitting. Compare the site with the official domain and confirm the form with the examination body or approved centre.",
            "feedback": "Correct. Verify the destination and necessity of data before disclosing identity information.",
            "consequence": "You avoid unnecessary exposure of personal records.",
            "nextStageId": "exam-3c",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "exam-2b-2",
            "optionKey": "submit-to-reserve-slot",
            "optionText": "Submit everything because the form says your examination slot will be reserved.",
            "feedback": "A deadline and form do not establish legitimacy or protect your identity information.",
            "consequence": "You may give sensitive data to an unknown operator.",
            "nextStageId": "exam-3d",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "exam-3a",
        "stageKey": "payment-instructions",
        "type": "decision",
        "title": "The agent gives a different payment account",
        "prompt": "The approved centre's published instructions specify payment through its official process, but the social media agent asks you to transfer money to an individual's account. What do you do?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "exam-3a-1",
            "optionKey": "follow-published-payment-process",
            "optionText": "Ignore the personal account request and follow only the payment instructions confirmed by the official portal or approved centre.",
            "feedback": "Correct. The payment destination must match the independently verified process.",
            "consequence": "You avoid sending money to an unverified individual.",
            "nextStageId": "exam-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "exam-3a-2",
            "optionKey": "pay-agent-directly",
            "optionText": "Pay the agent because they promise to upload your details after receiving the money.",
            "feedback": "A personal transfer to an unverified agent may not result in valid registration.",
            "consequence": "You risk losing the fee and missing the registration deadline.",
            "nextStageId": "exam-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 30
          }
        ]
      },
      {
        "id": "exam-3b",
        "stageKey": "proof-of-registration",
        "type": "decision",
        "title": "A registration slip screenshot arrives",
        "prompt": "The agent sends a screenshot with your name and a reference number but cannot show it on the official portal. What should you do?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "exam-3b-1",
            "optionKey": "verify-reference-officially",
            "optionText": "Check the reference through the examination body's official verification method or contact an approved centre.",
            "feedback": "Correct. A screenshot can be fabricated; verify the record at its source.",
            "consequence": "You establish whether a real registration exists.",
            "nextStageId": "exam-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "exam-3b-2",
            "optionKey": "accept-screenshot",
            "optionText": "Accept the screenshot as proof because your name and examination details appear on it.",
            "feedback": "Personal details can be copied into a fabricated slip.",
            "consequence": "You may believe you are registered when no valid record exists.",
            "nextStageId": "exam-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "exam-3c",
        "stageKey": "report-fake-registration-site",
        "type": "decision",
        "title": "You suspect the advert is fraudulent",
        "prompt": "You suspect the advert is fraudulent. What should you do?",
        "isEntry": false,
        "stageOrder": 6,
        "options": [
          {
            "id": "exam-3c-1",
            "optionKey": "report-to-platform-and-exam-body",
            "optionText": "Save the advert and URL, report it to the social platform and notify the examination body through its official contact channel.",
            "feedback": "Correct. Preserve useful evidence and alert the responsible organisations.",
            "consequence": "You help prevent other candidates from being misled.",
            "nextStageId": "exam-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "exam-3c-2",
            "optionKey": "share-link-for-opinions",
            "optionText": "Post the live link in several groups asking people to test whether it works.",
            "feedback": "Spreading the link may expose other applicants to the same fake form.",
            "consequence": "You may unintentionally amplify the scam.",
            "nextStageId": "exam-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 15
          }
        ]
      },
      {
        "id": "exam-3d",
        "stageKey": "data-already-submitted",
        "type": "decision",
        "title": "You already submitted identity details",
        "prompt": "You entered your details and uploaded an ID image, then became suspicious. What should you do now?",
        "isEntry": false,
        "stageOrder": 7,
        "options": [
          {
            "id": "exam-3d-1",
            "optionKey": "notify-exam-body-and-monitor",
            "optionText": "Contact the examination body through its official channel, explain what you submitted, preserve the messages and monitor for misuse of your information.",
            "feedback": "Correct. Report the exposure and follow guidance from the responsible organisation.",
            "consequence": "You create a record and take steps to reduce further misuse.",
            "nextStageId": "exam-contain",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "exam-3d-2",
            "optionKey": "send-more-to-correct-record",
            "optionText": "Send additional documents and a selfie because the agent says they need them to correct your registration.",
            "feedback": "Sending more documents to an unverified contact increases exposure.",
            "consequence": "You give the impostor additional identity material.",
            "nextStageId": "exam-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "exam-safe",
        "stageKey": "fake-registration-avoided",
        "type": "outcome",
        "riskOutcomeScore": 12,
        "title": "You use an authorised registration channel",
        "prompt": "You confirmed the approved registration process and avoided the unverified advert. You preserved the evidence and alerted the examination body or platform as appropriate.",
        "isEntry": false,
        "stageOrder": 8,
        "options": []
      },
      {
        "id": "exam-risk",
        "stageKey": "registration-fraud-exposure",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "The fake registration creates financial or identity exposure",
        "prompt": "You followed an unverified route and may have lost money or disclosed personal information. Stop further contact, preserve evidence and report through the examination body's official channel and your bank if a payment was made. Recovery is not guaranteed.",
        "isEntry": false,
        "stageOrder": 9,
        "options": []
      },
      {
        "id": "exam-contain",
        "stageKey": "identity-exposure-response",
        "type": "outcome",
        "riskOutcomeScore": 85,
        "title": "You begin responding to exposed identity information",
        "prompt": "You have reported the disclosure through a trusted channel and preserved the evidence. Follow the examination body's advice, remain alert for follow-up impersonation and avoid sending additional documents to the unknown contact.",
        "isEntry": false,
        "stageOrder": 10,
        "options": []
      }
    ]
  }
  ,
  {
    "id": "ct-social-privacy-location-001",
    "categoryId": "social-media-and-privacy",
    "slug": "the-photo-that-reveals-your-location",
    "title": "The Photo That Reveals Your Location",
    "summary": "A learner shares a celebratory photo online without noticing that the post reveals their current location and that their home may be unattended.",
    "scenarioBrief": "You are attending a family celebration and upload a photo to your public social media profile. The picture includes a visible event banner, the venue name and a location tag. A friend comments that the post tells strangers exactly where you are. You must decide what to share, who should see it and how to reduce unnecessary exposure.",
    "learnerContext": "You use social media to keep in touch with friends and family. Your profile is public because you sometimes share community updates. You have not reviewed your audience or location-sharing settings recently.",
    "difficulty": "beginner",
    "estimatedMinutes": 6,
    "learningObjectives": [
      "Recognise how photos, captions and location tags can reveal personal information.",
      "Choose an appropriate audience before publishing a social media post.",
      "Reduce unnecessary real-time location exposure and review privacy settings."
    ],
    "evidencePrompts": [
      {
        "id": "location-post-evidence",
        "promptTitle": "Review the social media post",
        "instructions": "Examine the simulated post and identify the information a stranger could learn from it.",
        "simulatedEvidence": [
          {
            "label": "Public social media post",
            "simulated": true,
            "content": "Caption: Enjoying the family celebration at Sunrise Event Centre, 14 Market Road, Ugep. We are having a wonderful time!\nPhoto details visible: event banner with venue name; identifiable street sign; several family members; location tag enabled.\nAudience: Public.\nPost time: 2:15 p.m."
          },
          {
            "label": "Profile privacy snapshot",
            "simulated": true,
            "content": "Account visibility: Public.\nLocation tagging: Enabled.\nStory audience: Public.\nRecent posts: Several posts show the user's neighbourhood and regular places."
          }
        ],
        "analysisQuestions": [
          {
            "id": "location-evidence-q1",
            "question": "Which combination creates the clearest privacy concern?",
            "options": [
              {
                "id": "a",
                "text": "The public audience, identifiable venue details and real-time location tag."
              },
              {
                "id": "b",
                "text": "The fact that the photo was taken with a smartphone."
              },
              {
                "id": "c",
                "text": "The use of a short celebratory caption."
              }
            ],
            "correctOptionId": "a",
            "explanation": "Together, a public audience, identifiable location clues and a real-time tag can help strangers determine where you are. A photo does not need to contain an address in its caption to reveal a location."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "social-location-1",
        "stageKey": "review-before-posting",
        "type": "decision",
        "title": "Your celebration photo is ready to post",
        "prompt": "You notice that the photo shows the venue banner and a street sign. Your profile is public and the location tag is switched on. What should you do before publishing?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "social-location-1a",
            "optionKey": "remove-location-and-limit-audience",
            "optionText": "Remove the location tag, check the image for identifying details and share only with the intended audience.",
            "feedback": "Correct. Review both the image and its metadata, then choose an audience deliberately before posting.",
            "consequence": "You reduce unnecessary location exposure while still being able to share the moment.",
            "nextStageId": "social-location-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "social-location-1b",
            "optionKey": "post-publicly-immediately",
            "optionText": "Publish it immediately because the event is public and there is nothing sensitive in the caption.",
            "feedback": "A public venue can still reveal where you are at a particular time. The image and location tag may expose more than the caption.",
            "consequence": "Strangers may learn your current whereabouts and identify people with you.",
            "nextStageId": "social-location-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "social-location-2a",
        "stageKey": "choose-post-audience",
        "type": "decision",
        "title": "Choose who can see the post",
        "prompt": "You have removed the location tag. The post is still set to Public. Which audience setting is most appropriate for a personal family celebration?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "social-location-2a1",
            "optionKey": "select-trusted-audience",
            "optionText": "Select a trusted friends or family audience and check that the audience setting applies to this post.",
            "feedback": "Correct. A limited audience is more suitable when the content is intended for people you know.",
            "consequence": "You reduce exposure beyond the people you intended to share the moment with.",
            "nextStageId": "social-location-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "social-location-2a2",
            "optionKey": "keep-public-for-engagement",
            "optionText": "Keep the post public so more people can like and comment on it.",
            "feedback": "Reach and engagement are not the same as privacy. Public posts can be viewed, copied and reshared by people you do not know.",
            "consequence": "The post remains accessible to a much wider audience than the family and friends you had in mind.",
            "nextStageId": "social-location-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "social-location-2b",
        "stageKey": "respond-to-location-exposure",
        "type": "decision",
        "title": "A friend points out the location clues",
        "prompt": "The post is already public. A friend warns you that the venue and location tag reveal where you are. What is the best response?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "social-location-2b1",
            "optionKey": "edit-or-remove-exposed-post",
            "optionText": "Remove the location tag or take the post down, review who may have seen it and avoid sharing further real-time details.",
            "feedback": "Correct. Reduce ongoing exposure promptly and avoid adding more information that identifies your whereabouts.",
            "consequence": "You limit continued visibility, although people may already have viewed or copied the post.",
            "nextStageId": "social-location-contain",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "social-location-2b2",
            "optionKey": "leave-post-and-add-details",
            "optionText": "Leave it online and add more photos so viewers can see the full celebration.",
            "feedback": "Adding more real-time details can increase the amount of information available about your location and activities.",
            "consequence": "You extend the exposure and make it easier to build a picture of your movements.",
            "nextStageId": "social-location-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "social-location-safe",
        "stageKey": "privacy-controls-reviewed",
        "type": "outcome",
        "riskOutcomeScore": 10,
        "title": "You share with privacy in mind",
        "prompt": "You removed unnecessary location clues and limited the post to the intended audience. Review your account's privacy and tagging settings periodically, and remember that even restricted posts can be copied or reshared by viewers.",
        "isEntry": false,
        "stageOrder": 4,
        "options": []
      },
      {
        "id": "social-location-risk",
        "stageKey": "location-information-exposed",
        "type": "outcome",
        "riskOutcomeScore": 78,
        "title": "Your real-time location remains widely visible",
        "prompt": "The public post reveals identifiable location information while you are still there. Remove or restrict the post, review location and tagging permissions, and avoid publishing further real-time details. Remember that deleting a post cannot guarantee that nobody saved or copied it.",
        "isEntry": false,
        "stageOrder": 5,
        "options": []
      },
      {
        "id": "social-location-contain",
        "stageKey": "exposure-reduced-after-posting",
        "type": "outcome",
        "riskOutcomeScore": 38,
        "title": "You reduce the exposure after publishing",
        "prompt": "You removed the location clue and stopped adding real-time details. Some viewers may already have seen or saved the original post, so review your audience, tagging and location settings before sharing again.",
        "isEntry": false,
        "stageOrder": 6,
        "options": []
      }
    ]
  }
  ,
  {
    "id": "ct-social-privacy-quizapp-002",
    "categoryId": "social-media-and-privacy",
    "slug": "the-viral-quiz-wants-your-social-account",
    "title": "The Viral Quiz Wants Your Social Account",
    "summary": "A popular personality quiz asks the learner to sign in with a social media account and grant access to profile information, friends and other account data.",
    "scenarioBrief": "A quiz is trending among your friends. It promises to reveal which career suits your personality and encourages you to share the result. When you open it, the page asks you to sign in through your social media account. The permission screen requests access to your public profile, email address, friends list and permission to post on your behalf. You must decide whether the quiz needs that access and how to protect your account.",
    "learnerContext": "You regularly use social media and sometimes try quizzes shared by friends. You recognise the platform's sign-in screen but have not checked which third-party apps are connected to your account.",
    "difficulty": "intermediate",
    "estimatedMinutes": 8,
    "learningObjectives": [
      "Evaluate third-party app permissions before authorising social media access.",
      "Recognise when requested permissions are excessive for the service being offered.",
      "Review and revoke unnecessary connected-app access and secure the account if access was misused."
    ],
    "evidencePrompts": [
      {
        "id": "quiz-app-permission-evidence",
        "promptTitle": "Inspect the quiz app's access request",
        "instructions": "Review the simulated authorisation details and decide whether the requested access is proportionate to the quiz.",
        "simulatedEvidence": [
          {
            "label": "Quiz app sign-in page",
            "simulated": true,
            "content": "App name: PersonalityPath Quiz.\nClaim: Discover your ideal career in 60 seconds.\nSign-in method: Continue with SocialConnect.\nThe page says the quiz result can be shared with friends."
          },
          {
            "label": "Requested account permissions",
            "simulated": true,
            "content": "Requested access: View public profile; read email address; view friends list; create posts on your behalf.\nPublisher: PersonalityPath Labs.\nPrivacy policy link: Opens a separate page with no clear explanation of data retention or deletion.\nThe quiz does not explain why it needs permission to publish posts or view your friends list."
          }
        ],
        "analysisQuestions": [
          {
            "id": "quiz-app-permission-q1",
            "question": "Which permission is least justifiable for a personality quiz that only needs to display a result?",
            "options": [
              {
                "id": "a",
                "text": "Permission to create posts on your behalf."
              },
              {
                "id": "b",
                "text": "Permission to display the quiz result on the quiz page."
              },
              {
                "id": "c",
                "text": "Permission to let you choose whether to share the result manually."
              }
            ],
            "correctOptionId": "a",
            "explanation": "A quiz does not need authority to publish content on your behalf to calculate or display a result. Grant only permissions that are necessary and proportionate, and avoid authorising unexplained access."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "quiz-app-1",
        "stageKey": "evaluate-third-party-permissions",
        "type": "decision",
        "title": "The quiz requests access to your account",
        "prompt": "The permission screen asks to view your profile, email and friends list, and to create posts on your behalf. What should you do?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "quiz-app-1a",
            "optionKey": "decline-and-check-necessity",
            "optionText": "Do not authorise it yet. Check the publisher and privacy policy, and ask whether the quiz can work without the excessive permissions.",
            "feedback": "Correct. A familiar sign-in provider does not make every third-party app trustworthy. Assess the app and each requested permission before granting access.",
            "consequence": "You avoid giving an unverified quiz unnecessary access to your account and contacts.",
            "nextStageId": "quiz-app-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "quiz-app-1b",
            "optionKey": "approve-because-platform-is-familiar",
            "optionText": "Approve everything because the sign-in page belongs to a social media platform you already use.",
            "feedback": "The platform authenticates the sign-in, but it does not guarantee that the third-party app will handle your data responsibly.",
            "consequence": "The quiz may receive data and publishing privileges that are unrelated to its purpose.",
            "nextStageId": "quiz-app-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "quiz-app-2a",
        "stageKey": "find-minimum-access",
        "type": "decision",
        "title": "You inspect the app's information",
        "prompt": "The publisher provides no clear reason for needing your friends list or permission to publish posts. The quiz can also be completed without connecting an account. What is the safest choice?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "quiz-app-2a1",
            "optionKey": "use-no-login-option",
            "optionText": "Use the no-login option, or leave the quiz if it cannot work without unnecessary account access.",
            "feedback": "Correct. The safest permission is the one you do not need to grant. A simple quiz should not require broad access to your social graph or posting privileges.",
            "consequence": "You can avoid unnecessary data collection while keeping control of your account.",
            "nextStageId": "quiz-app-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "quiz-app-2a2",
            "optionKey": "grant-access-for-convenience",
            "optionText": "Grant the permissions because the quiz is popular and promises a personalised result.",
            "feedback": "Popularity and personalisation claims do not explain why an app needs access to your friends list or the ability to publish content.",
            "consequence": "You expose more account information and capabilities than the quiz needs.",
            "nextStageId": "quiz-app-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "quiz-app-2b",
        "stageKey": "respond-after-authorisation",
        "type": "decision",
        "title": "You already approved the request",
        "prompt": "You completed the quiz and later notice an unfamiliar post published from your account. What should you do first?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "quiz-app-2b1",
            "optionKey": "revoke-app-and-secure-account",
            "optionText": "Use the platform's official settings to revoke the quiz app's access, remove the unauthorised post, review recent account activity and change your password if compromise is suspected.",
            "feedback": "Correct. Revoke the app's authorisation through the platform, then check for other suspicious activity and secure the account.",
            "consequence": "You stop the app's authorised access and begin addressing activity that may have occurred through your account.",
            "nextStageId": "quiz-app-contain",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "quiz-app-2b2",
            "optionKey": "ignore-unfamiliar-post",
            "optionText": "Ignore the post because the quiz probably shared it automatically and your password has not changed.",
            "feedback": "An unexpected post is a sign to review connected-app access and account activity. An unchanged password does not prove that the account is safe.",
            "consequence": "The app may retain access and continue acting with the permissions you granted.",
            "nextStageId": "quiz-app-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "quiz-app-safe",
        "stageKey": "third-party-access-avoided",
        "type": "outcome",
        "riskOutcomeScore": 10,
        "title": "You keep control of your social account",
        "prompt": "You avoided granting a third-party quiz unnecessary permissions and chose not to connect your account. Periodically review connected apps, remove access you no longer need and remember that a legitimate sign-in provider does not certify every app using it.",
        "isEntry": false,
        "stageOrder": 4,
        "options": []
      },
      {
        "id": "quiz-app-risk",
        "stageKey": "excessive-third-party-access",
        "type": "outcome",
        "riskOutcomeScore": 82,
        "title": "Your account data or publishing access is exposed",
        "prompt": "You granted permissions that were not necessary for the quiz. Open the social platform directly using its official app or website, revoke the third-party app's access, inspect recent activity and remove unauthorised posts. If you entered your password on a page rather than using the platform's genuine authorisation flow, change it immediately and enable multi-factor authentication.",
        "isEntry": false,
        "stageOrder": 5,
        "options": []
      },
      {
        "id": "quiz-app-contain",
        "stageKey": "third-party-access-revoked",
        "type": "outcome",
        "riskOutcomeScore": 35,
        "title": "You revoke the app and begin securing your account",
        "prompt": "You revoked the quiz app's access and reviewed account activity. Check for unfamiliar connected apps, sessions and profile changes, enable multi-factor authentication, and change your password if you suspect it was disclosed or reused. Continue monitoring for unexpected posts or messages.",
        "isEntry": false,
        "stageOrder": 6,
        "options": []
      }
    ]
  }
  ,
  {
    "id": "ct-social-privacy-creator-003",
    "categoryId": "social-media-and-privacy",
    "slug": "the-brand-deal-that-takes-over-your-account",
    "title": "The Brand Deal That Takes Over Your Account",
    "summary": "A creator receives a convincing sponsorship offer that leads through a fake creator portal, excessive account permissions and an urgent request for a one-time code. The learner must investigate the offer, protect private information and respond to an account compromise.",
    "scenarioBrief": "You run a growing social media page that shares community news and educational content. An account using the name and logo of a well-known brand contacts you with a paid partnership offer. The message includes a professional-looking campaign brief and a link to a creator portal. The portal asks you to sign in, approve account permissions and provide a one-time security code to activate the partnership. Shortly afterwards, you receive a new-login alert and followers report suspicious messages from your page. Work through the decisions to verify the offer, protect your account and limit harm to your audience.",
    "learnerContext": "Your account has a sizeable audience and contains private messages, contact details and unpublished content. You use the same account for personal and professional communication. You have multi-factor authentication enabled, but you have not recently reviewed recovery details, active sessions or connected applications.",
    "difficulty": "advanced",
    "estimatedMinutes": 14,
    "learningObjectives": [
      "Investigate sponsorship and partnership offers using independently verified brand channels.",
      "Recognise credential harvesting, malicious authorisation requests and one-time-code theft.",
      "Contain a social media account compromise using official recovery and session controls.",
      "Preserve evidence, warn affected followers and reduce further privacy exposure.",
      "Review recovery methods, connected apps and account separation after an incident."
    ],
    "evidencePrompts": [
      {
        "id": "creator-partnership-evidence",
        "promptTitle": "Examine the partnership offer and login alert",
        "instructions": "Compare the message, portal permissions and account notifications. Identify which details require independent verification and which actions could expose your account.",
        "simulatedEvidence": [
          {
            "label": "Sponsorship direct message",
            "simulated": true,
            "content": "Message from @BrandPartnerships_Global: Congratulations! Your page has been selected for our creator campaign. Confirm your participation today to reserve your payment slot. Our campaign manager has attached the brief. Open the creator portal: brand-campaign-creator.example. Do not miss the deadline."
          },
          {
            "label": "Creator portal authorisation screen",
            "simulated": true,
            "content": "The page uses the brand's colours and logo. It asks you to sign in with your social media account and approve: read profile information; manage and publish posts; read direct messages; view connected contacts. A second message says: Enter the six-digit security code sent to your phone so the campaign manager can complete verification."
          },
          {
            "label": "Account security notifications",
            "simulated": true,
            "content": "New login detected from an unfamiliar Android device and a location you do not recognise. A connected application named Creator Campaign Suite was authorised minutes earlier. Two followers report receiving a message from your page asking them to pay a refundable verification fee."
          },
          {
            "label": "Independent brand contact check",
            "simulated": true,
            "content": "The brand's official website lists a partnerships email address on its own domain. The social account that contacted you is not linked from the brand's verified profile. No campaign announcement or creator portal matching the message appears on the brand's official channels."
          }
        ],
        "analysisQuestions": [
          {
            "id": "creator-partnership-q1",
            "question": "Which combination most strongly indicates that this is an account-takeover attempt rather than a genuine partnership process?",
            "options": [
              {
                "id": "a",
                "text": "The unverified sender, unrelated portal, broad account permissions and request for a one-time security code."
              },
              {
                "id": "b",
                "text": "The offer includes a campaign brief and mentions payment."
              },
              {
                "id": "c",
                "text": "The message uses the brand's colours and logo."
              }
            ],
            "correctOptionId": "a",
            "explanation": "A professional-looking brief or copied logo is easy to imitate. The unrelated portal, excessive permissions and request for a one-time code are strong warning signs. Verify the offer using contact details obtained independently from the brand's official website."
          },
          {
            "id": "creator-partnership-q2",
            "question": "Why should you never give the six-digit security code to the supposed campaign manager?",
            "options": [
              {
                "id": "a",
                "text": "It may allow the other person to complete a login or security action as you."
              },
              {
                "id": "b",
                "text": "It only prevents the campaign manager from seeing your public posts."
              },
              {
                "id": "c",
                "text": "It is safe if the sender already knows your account name."
              }
            ],
            "correctOptionId": "a",
            "explanation": "A one-time code is intended for the account holder's own authentication or security action. Sharing it can help an attacker access the account or change its settings."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "creator-1",
        "stageKey": "verify-sponsorship-source",
        "type": "decision",
        "title": "A brand offers you a paid partnership",
        "prompt": "The offer looks professional and uses a familiar logo, but the sender is not linked from the brand's verified profile. What should you do first?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "creator-1a",
            "optionKey": "verify-through-official-brand-contact",
            "optionText": "Find the brand's official website independently and contact its published partnerships team to verify the sender and campaign.",
            "feedback": "Correct. Verify the offer through a separate, trusted channel rather than using contact details or links supplied in the message.",
            "consequence": "You can establish whether the offer is genuine before exposing your account or personal information.",
            "nextStageId": "creator-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "creator-1b",
            "optionKey": "trust-logo-and-brief",
            "optionText": "Trust the offer because the logo, campaign brief and payment promise look authentic.",
            "feedback": "Brand logos and documents can be copied. They do not prove that the sender is authorised.",
            "consequence": "You may proceed into an attacker-controlled process.",
            "nextStageId": "creator-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "creator-2a",
        "stageKey": "inspect-portal-domain",
        "type": "decision",
        "title": "You inspect the creator portal",
        "prompt": "The domain is not listed on the brand's official website, and the portal asks for access to direct messages and publishing controls. What is the safest decision?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "creator-2a1",
            "optionKey": "avoid-unverified-portal",
            "optionText": "Do not sign in or authorise the portal. Send the domain to the brand's verified contact and ask whether it is an approved service.",
            "feedback": "Correct. A domain and permission request must be verified independently, especially when they ask for private messages or publishing authority.",
            "consequence": "You avoid exposing credentials and account capabilities to an unverified service.",
            "nextStageId": "creator-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "creator-2a2",
            "optionKey": "sign-in-to-view-brief",
            "optionText": "Sign in to view the full brief, but plan to review the permissions later.",
            "feedback": "Signing in on an unverified page can disclose your credentials before you have a chance to review anything.",
            "consequence": "Your login details may be captured by the fake portal.",
            "nextStageId": "creator-3",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "creator-2b",
        "stageKey": "portal-permission-review",
        "type": "decision",
        "title": "The portal requests broad permissions",
        "prompt": "You have not verified the sender. The portal requests access to direct messages, contacts and the ability to publish posts. What should you do?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "creator-2b1",
            "optionKey": "stop-and-verify-before-authorising",
            "optionText": "Stop the process and verify the campaign and portal through the brand's independently published contact channel.",
            "feedback": "Correct. Do not grant broad account permissions to an unverified campaign service.",
            "consequence": "You prevent unnecessary access to private conversations, contacts and publishing functions.",
            "nextStageId": "creator-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "creator-2b2",
            "optionKey": "approve-to-unlock-campaign",
            "optionText": "Approve the permissions because the portal says they are needed to activate the partnership.",
            "feedback": "A portal's explanation does not make excessive permissions necessary or trustworthy.",
            "consequence": "An unknown service may gain access to private account data and the ability to publish content.",
            "nextStageId": "creator-3",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "creator-3",
        "stageKey": "one-time-code-request",
        "type": "decision",
        "title": "The portal asks for your security code",
        "prompt": "A six-digit code arrives on your phone. The campaign manager says they need it to complete your creator verification. What should you do?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "creator-3a",
            "optionKey": "never-share-authentication-code",
            "optionText": "Do not enter or share the code on the portal or in a message. Close the page and access your account through its official app or website.",
            "feedback": "Correct. A one-time code is for your own authentication. Never disclose it to a supposed agent or an unverified website.",
            "consequence": "You prevent the other party from using the code to complete an authentication or security action.",
            "nextStageId": "creator-4a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "creator-3b",
            "optionKey": "share-code-for-verification",
            "optionText": "Send the code to the campaign manager because they say the payment cannot be released without it.",
            "feedback": "A request to share a one-time code is a serious warning sign. The code may allow an attacker to complete a login or change account settings.",
            "consequence": "The attacker may gain access to your account or strengthen their control over it.",
            "nextStageId": "creator-4b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 35
          }
        ]
      },
      {
        "id": "creator-4a",
        "stageKey": "unexpected-login-alert",
        "type": "decision",
        "title": "You receive an unfamiliar login alert",
        "prompt": "Although you did not share the code, an unfamiliar login alert appears and a new connected application is listed. What should you do immediately?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "creator-4a1",
            "optionKey": "secure-account-from-official-app",
            "optionText": "Open the platform's official app or type its known website address yourself, review the alert and use its security controls to secure the account.",
            "feedback": "Correct. Respond through the genuine platform, not through links in the suspicious message or alert.",
            "consequence": "You avoid a second phishing attempt and can use trusted account controls.",
            "nextStageId": "creator-5",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "creator-4a2",
            "optionKey": "follow-alert-link-from-message",
            "optionText": "Use the link in the campaign message to cancel the login because it is already open on your phone.",
            "feedback": "A link from the suspicious conversation may lead to another fake page. Navigate to the platform independently.",
            "consequence": "You may disclose more information to the same attacker.",
            "nextStageId": "creator-4b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "creator-4b",
        "stageKey": "account-compromise-detected",
        "type": "decision",
        "title": "Your followers report suspicious messages",
        "prompt": "Followers say your account is asking them to pay a refundable verification fee. You also see an unfamiliar device and a connected app. What is your priority?",
        "isEntry": false,
        "stageOrder": 6,
        "options": [
          {
            "id": "creator-4b1",
            "optionKey": "start-official-account-recovery",
            "optionText": "Use the platform's official compromised-account recovery process from a trusted device and secure the associated email account as well.",
            "feedback": "Correct. Recover control through the platform's official process and protect the email account that may be used to reset access.",
            "consequence": "You begin removing the attacker's ability to control the account and its recovery channel.",
            "nextStageId": "creator-5",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "creator-4b2",
            "optionKey": "pay-recovery-agent",
            "optionText": "Contact a recovery agent who replied to your public post and promises to restore the account for a fee.",
            "feedback": "Unsolicited recovery agents may be another scam. Use the platform's own recovery process and never share passwords or codes with helpers.",
            "consequence": "You risk losing money and disclosing additional account credentials.",
            "nextStageId": "creator-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "creator-5",
        "stageKey": "revoke-sessions-and-connected-apps",
        "type": "decision",
        "title": "You regain access to the security controls",
        "prompt": "The platform lets you review active sessions and connected applications. What should you do?",
        "isEntry": false,
        "stageOrder": 7,
        "options": [
          {
            "id": "creator-5a",
            "optionKey": "revoke-unknown-sessions-and-apps",
            "optionText": "Sign out unfamiliar sessions, revoke the suspicious connected app and review recovery email, phone number and other account settings for changes.",
            "feedback": "Correct. Remove unrecognised access and check that recovery methods still belong to you.",
            "consequence": "You reduce the attacker's persistence and check for changes that could let them regain access.",
            "nextStageId": "creator-6",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "creator-5b",
            "optionKey": "change-profile-photo-only",
            "optionText": "Change your profile photo and bio but leave sessions and connected applications untouched.",
            "feedback": "Changing public profile details does not remove an attacker's active session or revoke an application's permissions.",
            "consequence": "The attacker may retain access and continue sending messages or changing account details.",
            "nextStageId": "creator-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "creator-6",
        "stageKey": "warn-audience-and-preserve-evidence",
        "type": "decision",
        "title": "Your audience may have received scam messages",
        "prompt": "You have secured the account controls. Some followers may have received fraudulent payment requests. What should you do next?",
        "isEntry": false,
        "stageOrder": 8,
        "options": [
          {
            "id": "creator-6a",
            "optionKey": "preserve-evidence-and-warn-followers",
            "optionText": "Save screenshots, message links, timestamps and security alerts; warn followers through a trusted channel not to pay or share codes; report the impersonation and scam messages to the platform.",
            "feedback": "Correct. Preserve evidence before it disappears and communicate clearly with people who may be targeted.",
            "consequence": "You support investigation and help limit financial or account harm to your audience.",
            "nextStageId": "creator-7",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "creator-6b",
            "optionKey": "delete-everything-without-record",
            "optionText": "Delete all messages and alerts immediately without saving evidence, then say nothing to followers.",
            "feedback": "Deleting everything can destroy useful evidence and leaves followers unaware that they may be targeted.",
            "consequence": "The scam may continue circulating while affected people have no warning or record to report.",
            "nextStageId": "creator-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 15
          }
        ]
      },
      {
        "id": "creator-7",
        "stageKey": "review-privacy-and-recovery",
        "type": "decision",
        "title": "You review your long-term account protection",
        "prompt": "The immediate incident is contained. You discover that the same email address is used for personal and creator accounts, and several old apps remain connected. What is the strongest follow-up?",
        "isEntry": false,
        "stageOrder": 9,
        "options": [
          {
            "id": "creator-7a",
            "optionKey": "harden-recovery-and-minimise-access",
            "optionText": "Secure the recovery email with a unique password and multi-factor authentication, update account recovery options, remove unused connected apps and separate personal and creator access where practical.",
            "feedback": "Correct. Strong recovery security and reduced third-party access make future account takeover harder and limit the impact of a single compromise.",
            "consequence": "You reduce the chance of repeat compromise and limit how much personal information is exposed through the creator account.",
            "nextStageId": "creator-contained",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "creator-7b",
            "optionKey": "reuse-password-and-ignore-old-apps",
            "optionText": "Keep the same password and leave old connected apps in place because the account is working again.",
            "feedback": "A recovered account can remain vulnerable if recovery channels are weak or old applications still have access.",
            "consequence": "A previously authorised app or compromised recovery account may provide another route back in.",
            "nextStageId": "creator-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "creator-safe",
        "stageKey": "partnership-rejected-safely",
        "type": "outcome",
        "riskOutcomeScore": 8,
        "title": "You verify the offer before granting access",
        "prompt": "You independently checked the brand's contact channels and refused to use an unverified portal. You protected your credentials and account permissions. Keep reviewing connected applications and use separate, trusted channels for future partnership offers.",
        "isEntry": false,
        "stageOrder": 10,
        "options": []
      },
      {
        "id": "creator-contained",
        "stageKey": "account-recovered-and-audience-warned",
        "type": "outcome",
        "riskOutcomeScore": 22,
        "title": "You contain the compromise and protect your audience",
        "prompt": "You used official recovery tools, removed unknown sessions and connected apps, secured recovery channels, preserved evidence and warned followers. Continue monitoring account activity and follow the platform's reporting process. Some messages or information may already have been copied, so remain alert for follow-up impersonation.",
        "isEntry": false,
        "stageOrder": 11,
        "options": []
      },
      {
        "id": "creator-risk",
        "stageKey": "account-and-audience-exposure",
        "type": "outcome",
        "riskOutcomeScore": 92,
        "title": "The attacker retains an opportunity to misuse your account",
        "prompt": "The suspicious process exposed credentials, granted excessive permissions or left attacker access in place. Stop interacting with the sender, use the platform's official compromised-account recovery process from a trusted device, secure the associated email account, revoke unfamiliar sessions and applications, preserve evidence and warn followers through a separate trusted channel. Do not pay unsolicited recovery agents or share additional security codes.",
        "isEntry": false,
        "stageOrder": 12,
        "options": []
      }
    ]
  }
  ,
  {
    "id": "ct-social-privacy-profile-004",
    "categoryId": "social-media-and-privacy",
    "slug": "your-public-profile-reveals-too-much",
    "title": "Your Public Profile Reveals Too Much",
    "summary": "A learner's public profile contains personal details that can help strangers build a profile of their identity, routines and account recovery clues.",
    "scenarioBrief": "You receive a message from someone you do not know who says they have been following your public posts. They mention your birthday, the school you attended and the name of your first pet. You realise that these details appear across your profile, old posts and comments. You must decide what to make private, what information to remove and how to respond to the stranger.",
    "learnerContext": "You use social media to share photos, birthday updates and memories with friends. Your profile is public, and some old posts contain personal details you no longer think about. You also use memorable personal facts when setting up some online accounts.",
    "difficulty": "beginner",
    "estimatedMinutes": 7,
    "learningObjectives": [
      "Identify personal information that can be pieced together from public profiles and older posts.",
      "Understand how personal facts can support impersonation or password-reset attacks.",
      "Review profile visibility, remove unnecessary personal details and avoid engaging with suspicious contacts."
    ],
    "evidencePrompts": [
      {
        "id": "public-profile-review-evidence",
        "promptTitle": "Review what a stranger can learn",
        "instructions": "Inspect the simulated profile and identify details that could expose the learner to privacy or account-security risks.",
        "simulatedEvidence": [
          {
            "label": "Public profile snapshot",
            "simulated": true,
            "content": "Profile visibility: Public.\nBio: Birthday: 12 August. Former student of Ugep Community Secondary School.\nPinned post: Throwback to my first pet, named Lucky.\nRecent public post: Celebrating my birthday with family at home.\nOld public comment: My first school was Ugep Community Primary School."
          },
          {
            "label": "Unexpected direct message",
            "simulated": true,
            "content": "Message from an unfamiliar account: Happy birthday in advance! I know you went to Ugep Community Secondary School and your first pet was Lucky. We have a mutual friend. Can you confirm a few more details so I can add you to our alumni group?"
          }
        ],
        "analysisQuestions": [
          {
            "id": "public-profile-review-q1",
            "question": "Why can the combination of these public details be risky?",
            "options": [
              {
                "id": "a",
                "text": "A stranger can combine details from different posts to impersonate you or guess answers to account-recovery questions."
              },
              {
                "id": "b",
                "text": "A public profile automatically gives strangers access to your private messages."
              },
              {
                "id": "c",
                "text": "Birthday posts always reveal your account password."
              }
            ],
            "correctOptionId": "a",
            "explanation": "Individual details may seem harmless, but together they can help someone impersonate you, craft convincing messages or guess weak security-question answers. They do not automatically reveal your password or private messages."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "profile-privacy-1",
        "stageKey": "recognise-public-information",
        "type": "decision",
        "title": "A stranger knows details from your profile",
        "prompt": "An unfamiliar person mentions your birthday, former school and first pet. You find all three details in public posts. What should you do first?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "profile-privacy-1a",
            "optionKey": "review-public-profile",
            "optionText": "Review your profile and older posts, identify unnecessary personal details and change the audience or remove information that should not be public.",
            "feedback": "Correct. Start by understanding what is exposed and reducing information that strangers do not need to see.",
            "consequence": "You reduce the amount of personal information available for strangers to collect.",
            "nextStageId": "profile-privacy-2a",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "profile-privacy-1b",
            "optionKey": "share-more-details",
            "optionText": "Reply with more personal details to prove that you are friendly and help the person recognise you.",
            "feedback": "Do not provide additional personal information to an unknown contact simply because they already know some details.",
            "consequence": "You may give the stranger more material for impersonation or targeted questions.",
            "nextStageId": "profile-privacy-2b",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "profile-privacy-2a",
        "stageKey": "limit-profile-visibility",
        "type": "decision",
        "title": "You review your audience settings",
        "prompt": "Your profile and several older posts are public. You mainly intend to share personal updates with people you know. What is the best adjustment?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "profile-privacy-2a1",
            "optionKey": "restrict-audience-and-review-old-posts",
            "optionText": "Set personal posts to an appropriate limited audience and use the platform's review tools to check older public posts, tags and profile details.",
            "feedback": "Correct. Privacy settings should cover both future posts and information that was shared in the past.",
            "consequence": "You reduce ongoing exposure, although people may already have copied information that was previously public.",
            "nextStageId": "profile-privacy-3",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "profile-privacy-2a2",
            "optionKey": "hide-only-new-posts",
            "optionText": "Make only future posts private and assume the old public posts are no longer visible.",
            "feedback": "Older posts may remain public even after you change the default audience for new content.",
            "consequence": "Previously shared personal details may remain available to strangers.",
            "nextStageId": "profile-privacy-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 15
          }
        ]
      },
      {
        "id": "profile-privacy-2b",
        "stageKey": "respond-to-unknown-contact",
        "type": "decision",
        "title": "The stranger asks for more details",
        "prompt": "The unfamiliar account asks you to confirm your date of birth and the name of another family member before adding you to a group. What should you do?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "profile-privacy-2b1",
            "optionKey": "do-not-confirm-personal-details",
            "optionText": "Do not confirm the details. Verify the group through a known school or alumni contact and block or report the account if it behaves suspiciously.",
            "feedback": "Correct. Verify the invitation through a contact you already trust and avoid confirming information that could be used to profile or impersonate you.",
            "consequence": "You avoid giving an unknown person more information and reduce the chance of being drawn into a targeted scam.",
            "nextStageId": "profile-privacy-3",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "profile-privacy-2b2",
            "optionKey": "confirm-to-join-group",
            "optionText": "Confirm the details because the person says the group is for former students.",
            "feedback": "A claimed shared background is not proof of identity or a legitimate group invitation.",
            "consequence": "You disclose additional personal facts that could be reused in impersonation attempts.",
            "nextStageId": "profile-privacy-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "profile-privacy-3",
        "stageKey": "protect-account-recovery",
        "type": "decision",
        "title": "You consider your account-recovery details",
        "prompt": "You remember that one of your older accounts uses the name of your first pet as a security-question answer. What should you do?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "profile-privacy-3a",
            "optionKey": "replace-guessable-recovery-answer",
            "optionText": "Change the recovery answer if the service allows it, use a unique hard-to-guess response where supported, and enable multi-factor authentication.",
            "feedback": "Correct. Publicly discoverable facts should not be relied on as secret recovery answers. Use stronger recovery protections wherever available.",
            "consequence": "You make it harder for someone to use information gathered from your profile to access the account.",
            "nextStageId": "profile-privacy-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "profile-privacy-3b",
            "optionKey": "keep-memorable-answer",
            "optionText": "Keep the answer because it is easy to remember and the account has not been attacked before.",
            "feedback": "A memorable answer is not secure if the information is already public or easy to discover.",
            "consequence": "Someone who has collected your public details may be able to guess the recovery response.",
            "nextStageId": "profile-privacy-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "profile-privacy-safe",
        "stageKey": "profile-information-reduced",
        "type": "outcome",
        "riskOutcomeScore": 12,
        "title": "You reduce the information strangers can collect",
        "prompt": "You reviewed your public profile and older posts, limited the audience for personal updates, avoided confirming details to an unknown contact and strengthened an account-recovery answer that was based on public information. Continue reviewing tags, audience settings and recovery options periodically. Remember that changing privacy settings cannot retrieve information someone has already copied.",
        "isEntry": false,
        "stageOrder": 5,
        "options": []
      },
      {
        "id": "profile-privacy-risk",
        "stageKey": "personal-information-remains-exposed",
        "type": "outcome",
        "riskOutcomeScore": 78,
        "title": "Personal details remain available for misuse",
        "prompt": "You left personal details exposed or confirmed additional information to an unknown contact. Review your public profile and older posts, restrict unnecessary visibility, change guessable recovery answers and enable multi-factor authentication. Be alert for messages that use your personal details to appear trustworthy. If you suspect an account has been accessed, use the service's official recovery process.",
        "isEntry": false,
        "stageOrder": 6,
        "options": []
      }
    ]
  }
  ,
  {
    "id": "ct-social-privacy-doxxing-005",
    "categoryId": "social-media-and-privacy",
    "slug": "the-community-post-that-exposes-someones-address",
    "title": "The Community Post That Exposes Someone's Address",
    "summary": "A community administrator must respond when a heated social media argument leads to a post exposing another person's home address, phone number and family details.",
    "scenarioBrief": "You help moderate a large community group. After a disagreement about a local issue, one member uploads screenshots of another person's private messages and adds their home address, phone number and the names of family members. The post is spreading quickly, and other members are encouraging people to visit the person's home. You must protect the exposed individual, preserve useful evidence, moderate the group and avoid amplifying the private information.",
    "learnerContext": "You are a volunteer moderator for a community information group with several thousand members. Members often share local announcements and discuss public issues. You have permission to remove posts and report content to the platform, but you are not a law-enforcement officer and should not investigate or confront people yourself.",
    "difficulty": "intermediate",
    "estimatedMinutes": 10,
    "learningObjectives": [
      "Recognise doxxing and the risks created by publishing private identifying information without consent.",
      "Respond to harmful posts without copying or amplifying exposed personal details.",
      "Preserve relevant evidence securely while limiting access to sensitive material.",
      "Support the affected person and report credible threats through appropriate channels."
    ],
    "evidencePrompts": [
      {
        "id": "doxxing-community-evidence",
        "promptTitle": "Review the harmful community post",
        "instructions": "Examine the simulated post and moderation reports. Identify the exposed information, the immediate safety concerns and the appropriate response.",
        "simulatedEvidence": [
          {
            "label": "Community group post",
            "simulated": true,
            "content": "A member posts screenshots of a private disagreement. The caption includes another member's full name, residential address, phone number and family details. Several comments say: 'Everyone should know where this person lives' and 'Let's go there and teach them a lesson.' The post has been shared repeatedly."
          },
          {
            "label": "Moderator report",
            "simulated": true,
            "content": "Three members report the post as harassment and exposure of private information. One member says they recognise the address and are worried that people may go there. The affected person has not given permission for the details or messages to be published."
          },
          {
            "label": "Platform moderation controls",
            "simulated": true,
            "content": "Available actions: hide or remove the post; restrict comments; preserve a private moderation record; report the post and account to the platform; contact the affected person through a known channel. Group rules prohibit publishing private addresses, phone numbers and threats."
          }
        ],
        "analysisQuestions": [
          {
            "id": "doxxing-community-q1",
            "question": "What makes this post especially dangerous?",
            "options": [
              {
                "id": "a",
                "text": "It exposes identifying and contact information while encouraging others to approach the person's home."
              },
              {
                "id": "b",
                "text": "It contains a disagreement about a public issue."
              },
              {
                "id": "c",
                "text": "It has received many comments."
              }
            ],
            "correctOptionId": "a",
            "explanation": "Publishing someone's address and phone number without consent can expose them to harassment or physical danger. Calls to visit the home increase the urgency of the safety response."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "doxx-1",
        "stageKey": "contain-harmful-post",
        "type": "decision",
        "title": "A post exposes a member's private information",
        "prompt": "The post includes a home address, phone number and family details, and comments encourage people to visit the address. What should you do first as a moderator?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "doxx-1a",
            "optionKey": "remove-restrict-and-report",
            "optionText": "Use the group's moderation controls to remove or hide the post, restrict harmful comments and report it to the platform.",
            "feedback": "Correct. Reduce immediate exposure and stop the post from continuing to circulate in the group.",
            "consequence": "You limit further visibility while the situation is assessed.",
            "nextStageId": "doxx-2",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "doxx-1b",
            "optionKey": "leave-post-for-discussion",
            "optionText": "Leave the post visible so members can debate whether the information is true.",
            "feedback": "The truth of the private details does not justify publishing them or encouraging people to approach the person's home.",
            "consequence": "The exposed information remains available and may spread further.",
            "nextStageId": "doxx-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "doxx-2",
        "stageKey": "preserve-evidence-privately",
        "type": "decision",
        "title": "You need to preserve a moderation record",
        "prompt": "The post has been removed from public view. The platform may need evidence to review the report. How should you preserve it?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "doxx-2a",
            "optionKey": "restricted-evidence-record",
            "optionText": "Keep only the necessary screenshots, post link, account details and timestamps in a restricted moderation record, limiting access to authorised moderators.",
            "feedback": "Correct. Preserve relevant evidence securely and avoid collecting or sharing more personal information than necessary.",
            "consequence": "You retain information needed for reporting without making the exposed details public again.",
            "nextStageId": "doxx-3",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "doxx-2b",
            "optionKey": "repost-screenshots-as-warning",
            "optionText": "Repost the screenshots in other groups to warn people and ask them to identify the address.",
            "feedback": "Reposting repeats the privacy violation and spreads the person's details to a wider audience.",
            "consequence": "You amplify the doxxing and may expose the person to more harassment.",
            "nextStageId": "doxx-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "doxx-3",
        "stageKey": "assess-credible-threat",
        "type": "decision",
        "title": "Members are discussing a visit to the home",
        "prompt": "A comment says that several people are preparing to go to the address. You cannot confirm whether they are serious. What should you do?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "doxx-3a",
            "optionKey": "escalate-credible-immediate-threat",
            "optionText": "Treat the threat seriously, preserve the relevant comments and report the credible or imminent safety concern to appropriate local authorities. Do not organise a confrontation yourself.",
            "feedback": "Correct. A possible physical threat requires escalation beyond routine group moderation. Preserve evidence and use appropriate safety channels.",
            "consequence": "You avoid taking risks yourself while ensuring the threat is brought to the attention of people able to respond.",
            "nextStageId": "doxx-4",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -20
          },
          {
            "id": "doxx-3b",
            "optionKey": "confront-threateners",
            "optionText": "Publish the commenters' personal details and tell other members to confront them.",
            "feedback": "Retaliatory exposure can create another doxxing incident and increase the risk of violence.",
            "consequence": "The conflict may escalate and place more people at risk.",
            "nextStageId": "doxx-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 30
          }
        ]
      },
      {
        "id": "doxx-4",
        "stageKey": "support-affected-person",
        "type": "decision",
        "title": "You contact the affected person",
        "prompt": "You have a known contact route for the person whose information was exposed. What is the most appropriate message and action?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "doxx-4a",
            "optionKey": "private-support-and-safety-check",
            "optionText": "Contact them privately through the known channel, explain that the post was removed, ask whether they feel in immediate danger and share the reporting steps available to them.",
            "feedback": "Correct. Communicate privately, avoid repeating their exposed details and give the affected person control over next steps where possible.",
            "consequence": "You provide support without making their personal information public again.",
            "nextStageId": "doxx-5",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "doxx-4b",
            "optionKey": "tag-person-in-public-warning",
            "optionText": "Tag the affected person in a public warning post and repeat the address so everyone understands the seriousness.",
            "feedback": "A public warning that repeats the address exposes the person again and may draw more attention to them.",
            "consequence": "You increase the visibility of the private information and may cause additional distress.",
            "nextStageId": "doxx-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "doxx-5",
        "stageKey": "prevent-recurrence",
        "type": "decision",
        "title": "You review the group's moderation safeguards",
        "prompt": "The immediate post has been removed and reported. What should you change to reduce the chance of another incident?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "doxx-5a",
            "optionKey": "apply-rules-and-moderation-controls",
            "optionText": "Reinforce the group's privacy and anti-harassment rules, enable member reporting, train moderators to act quickly and apply restrictions consistently.",
            "feedback": "Correct. Clear rules and a consistent reporting process help prevent private information and threats from spreading.",
            "consequence": "The community has a clearer process for responding to doxxing and harassment.",
            "nextStageId": "doxx-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "doxx-5b",
            "optionKey": "allow-posts-with-warning",
            "optionText": "Allow similar posts as long as members add a disclaimer that the information may be private.",
            "feedback": "A disclaimer does not make it safe or acceptable to publish someone's address, phone number or family details without consent.",
            "consequence": "The group remains vulnerable to repeated privacy violations and threats.",
            "nextStageId": "doxx-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "doxx-safe",
        "stageKey": "doxxing-contained",
        "type": "outcome",
        "riskOutcomeScore": 14,
        "title": "You contain the doxxing and support the affected person",
        "prompt": "You removed the harmful post, preserved only necessary evidence in a restricted record, reported credible threats through appropriate channels and contacted the affected person privately. You also reinforced the group's moderation rules. Continue monitoring for reposts and follow up with the platform or authorities as appropriate.",
        "isEntry": false,
        "stageOrder": 6,
        "options": []
      },
      {
        "id": "doxx-risk",
        "stageKey": "privacy-and-safety-harm-amplified",
        "type": "outcome",
        "riskOutcomeScore": 90,
        "title": "The exposure and safety risk are amplified",
        "prompt": "The post or its private details remained visible, were reposted or were used to escalate the conflict. Stop further sharing, remove additional copies within your control, preserve relevant evidence securely and report credible threats through appropriate local safety channels. Contact the affected person privately without repeating their details. Do not organise retaliation or confront people yourself.",
        "isEntry": false,
        "stageOrder": 7,
        "options": []
      }
    ]
  }
  ,
  {
    "id": "ct-social-privacy-deepfake-006",
    "categoryId": "social-media-and-privacy",
    "slug": "the-familiar-face-in-the-fake-video",
    "title": "The Familiar Face in the Fake Video",
    "summary": "A community organiser discovers that a manipulated video using their face and voice is circulating online alongside a fake fundraising appeal. The learner must verify the content, protect their identity and help prevent further spread.",
    "scenarioBrief": "You coordinate a community education project and regularly publish short videos on social media. One morning, several contacts send you a video that appears to show you endorsing an emergency fundraiser and asking supporters to transfer money to a personal bank account. The face and voice look convincing, but you did not record or approve the message. A second account has copied your profile photo and is replying to comments with payment details. You must investigate without amplifying the fake video, protect your accounts and help people verify the fundraiser.",
    "learnerContext": "Your public videos provide enough facial and voice material for someone to imitate your appearance. You manage both a personal profile and a project page. The project has legitimate donation channels, but the payment details in the circulating video are not familiar to you.",
    "difficulty": "advanced",
    "estimatedMinutes": 15,
    "learningObjectives": [
      "Recognise how publicly available media can be misused to create deceptive impersonation content.",
      "Verify suspicious video and fundraising claims through independent trusted channels rather than appearance alone.",
      "Protect accounts and preserve evidence when impersonation spreads across platforms.",
      "Communicate corrections safely without unnecessarily amplifying harmful content.",
      "Coordinate platform reporting and warn affected contacts about fraudulent payment instructions."
    ],
    "evidencePrompts": [
      {
        "id": "deepfake-fundraiser-evidence",
        "promptTitle": "Investigate the impersonation video",
        "instructions": "Compare the video claim, the project’s known payment process and the account activity. Decide what can be verified and which response actions reduce harm.",
        "simulatedEvidence": [
          {
            "label": "Circulating fundraising video",
            "simulated": true,
            "content": "A short video appears to show the project organiser saying: 'We have an emergency. Please send your support today to this personal account. Share this video widely.' The video uses the organiser's face and a voice that sounds similar. The organiser did not record or approve it."
          },
          {
            "label": "Copied social media profile",
            "simulated": true,
            "content": "A new account uses the organiser's profile photograph and a similar display name. It replies to comments with a personal bank account and asks users to send proof of payment by direct message. The account is not listed on the project's official website."
          },
          {
            "label": "Project's established donation information",
            "simulated": true,
            "content": "The project's official website lists its approved donation process and an organisation-controlled account. A notice says payment instructions are never changed through unsolicited direct messages. The personal account in the video is not listed."
          },
          {
            "label": "Account security activity",
            "simulated": true,
            "content": "Your project page has no unfamiliar login alert. However, the impersonator has copied publicly visible photos and videos. Several followers have already shared the video and two people ask whether the personal account is genuine."
          }
        ],
        "analysisQuestions": [
          {
            "id": "deepfake-fundraiser-q1",
            "question": "What is the most reliable way to verify the fundraising request?",
            "options": [
              {
                "id": "a",
                "text": "Check the project's established official website or contact channel and compare the payment instructions with the approved process."
              },
              {
                "id": "b",
                "text": "Decide whether the video is genuine by judging how natural the face and voice appear."
              },
              {
                "id": "c",
                "text": "Send a small amount to the personal account to see whether the recipient responds."
              }
            ],
            "correctOptionId": "a",
            "explanation": "Manipulated media can look and sound convincing. Verify the claim and payment destination through an independently known official channel, not through the video or the account promoting it."
          },
          {
            "id": "deepfake-fundraiser-q2",
            "question": "Which response is most likely to correct the misinformation without spreading it further?",
            "options": [
              {
                "id": "a",
                "text": "Publish a clear correction through the established official project channels and direct people to the verified donation information without reposting the fake video."
              },
              {
                "id": "b",
                "text": "Repost the fake video repeatedly with angry captions so more people can identify it."
              },
              {
                "id": "c",
                "text": "Ask followers to investigate the personal account by contacting the account holder."
              }
            ],
            "correctOptionId": "a",
            "explanation": "A correction should be easy to verify and should direct people to the genuine source. Reposting the manipulated content or encouraging direct confrontation can increase its reach and create additional risks."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "deepfake-1",
        "stageKey": "verify-video-and-claim",
        "type": "decision",
        "title": "A video appears to show you requesting money",
        "prompt": "Contacts send you a video that appears to show you asking supporters to transfer money to a personal account. You did not record or approve it. What should you do first?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "deepfake-1a",
            "optionKey": "verify-through-established-channel",
            "optionText": "Check the project's established website and contact channels, confirm the approved fundraising process and compare the payment details independently.",
            "feedback": "Correct. Verify the claim and payment instructions using a trusted source that is independent of the circulating video.",
            "consequence": "You establish that the personal payment request is unauthorised before directing supporters anywhere.",
            "nextStageId": "deepfake-2",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "deepfake-1b",
            "optionKey": "judge-video-by-appearance",
            "optionText": "Assume the video is genuine because your face and voice look convincing.",
            "feedback": "Appearance and voice are not reliable proof of authenticity. Manipulated media can imitate both.",
            "consequence": "You may validate a fraudulent appeal and encourage people to send money to an unauthorised account.",
            "nextStageId": "deepfake-3",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "deepfake-2",
        "stageKey": "preserve-original-evidence",
        "type": "decision",
        "title": "You confirm the payment request is false",
        "prompt": "The official project information confirms that the personal account is not an approved donation destination. What should you preserve before reporting the impersonation?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "deepfake-2a",
            "optionKey": "preserve-links-and-context",
            "optionText": "Record the original post URL, account handle, timestamps, relevant messages and screenshots of the payment request. Store the evidence securely and limit access.",
            "feedback": "Correct. Preserve the source and context so the platform and relevant authorities can review the incident.",
            "consequence": "You retain useful evidence without making the manipulated content more public.",
            "nextStageId": "deepfake-4",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "deepfake-2b",
            "optionKey": "download-and-repost-everywhere",
            "optionText": "Download the video and upload copies to multiple groups so everyone can inspect it.",
            "feedback": "Reposting can increase the reach of the false appeal and make the manipulated content harder to contain.",
            "consequence": "You may unintentionally amplify the impersonation and its payment instructions.",
            "nextStageId": "deepfake-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "deepfake-3",
        "stageKey": "respond-to-suspected-fraud",
        "type": "decision",
        "title": "You are unsure whether the video is genuine",
        "prompt": "You have not yet checked the official donation information. People are asking whether they should pay the personal account. What should you tell them?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "deepfake-3a",
            "optionKey": "pause-payment-and-verify",
            "optionText": "Tell them not to transfer money until the request is confirmed through the project's established official channel.",
            "feedback": "Correct. A pause on payment prevents avoidable loss while the claim is checked.",
            "consequence": "Supporters are less likely to act on an unverified payment instruction.",
            "nextStageId": "deepfake-2",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -10
          },
          {
            "id": "deepfake-3b",
            "optionKey": "allow-small-test-payment",
            "optionText": "Tell one supporter to make a small test payment to see whether the account is connected to the project.",
            "feedback": "Never use a payment as a test of legitimacy. A small transfer can still be lost and does not establish who controls the account.",
            "consequence": "You expose a supporter to financial loss without verifying the recipient.",
            "nextStageId": "deepfake-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "deepfake-4",
        "stageKey": "report-impersonation",
        "type": "decision",
        "title": "You identify a copied profile",
        "prompt": "A second account uses your photo and a similar name to solicit payments. What is the appropriate response?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "deepfake-4a",
            "optionKey": "report-using-platform-impersonation-tools",
            "optionText": "Report the account and video through the platform's impersonation, fraud and manipulated-media reporting options, attaching the evidence you preserved.",
            "feedback": "Correct. Use the platform's official reporting process and provide relevant evidence.",
            "consequence": "The platform receives a structured report that can be reviewed for impersonation and fraud.",
            "nextStageId": "deepfake-5",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "deepfake-4b",
            "optionKey": "publicly-confront-impersonator",
            "optionText": "Message the copied account and threaten to expose whoever is behind it unless they delete the profile.",
            "feedback": "Direct confrontation may alert the operator, provoke further abuse or expose you to additional manipulation.",
            "consequence": "You risk escalating the incident without removing the fraudulent content.",
            "nextStageId": "deepfake-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "deepfake-5",
        "stageKey": "publish-safe-correction",
        "type": "decision",
        "title": "Supporters need a clear correction",
        "prompt": "People are sharing the video and asking which payment details are genuine. How should you correct the misinformation?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "deepfake-5a",
            "optionKey": "publish-official-correction",
            "optionText": "Publish a concise correction through the established project channels, state that the video and personal account are unauthorised, and link to the verified donation information.",
            "feedback": "Correct. Use a trusted channel and give supporters a safe way to verify the real payment process.",
            "consequence": "You reduce confusion without giving the fake video another round of publicity.",
            "nextStageId": "deepfake-6",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "deepfake-5b",
            "optionKey": "quote-post-fake-video",
            "optionText": "Quote-post the fake video and repeat its payment details while warning everyone that it is fraudulent.",
            "feedback": "Repeating the video and payment details can help the fraudulent appeal reach more people.",
            "consequence": "The correction may unintentionally amplify the very content it is trying to stop.",
            "nextStageId": "deepfake-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "deepfake-6",
        "stageKey": "review-public-media-and-privacy",
        "type": "decision",
        "title": "You review the media available on your profiles",
        "prompt": "Your public videos and photographs may have been used to imitate your appearance. What is the most balanced response?",
        "isEntry": false,
        "stageOrder": 6,
        "options": [
          {
            "id": "deepfake-6a",
            "optionKey": "review-exposure-and-account-controls",
            "optionText": "Review public profile details, old posts, tagged content and account security; limit unnecessary personal information while keeping legitimate project information accessible.",
            "feedback": "Correct. Reduce unnecessary exposure and strengthen account controls without assuming that removing every public video will undo a copy already made.",
            "consequence": "You make future collection of personal material harder and improve the security of the accounts used for the project.",
            "nextStageId": "deepfake-7",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -10
          },
          {
            "id": "deepfake-6b",
            "optionKey": "share-more-private-material",
            "optionText": "Publish extra personal videos and identity documents to prove which content is really yours.",
            "feedback": "Publishing more private material creates additional exposure and is not a reliable way to prove authenticity.",
            "consequence": "You provide more material that could be copied or misused.",
            "nextStageId": "deepfake-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "deepfake-7",
        "stageKey": "monitor-supporters-and-payment-channel",
        "type": "decision",
        "title": "You check whether anyone has paid",
        "prompt": "A supporter tells you they already transferred money to the personal account. What should you advise them to do?",
        "isEntry": false,
        "stageOrder": 7,
        "options": [
          {
            "id": "deepfake-7a",
            "optionKey": "contact-bank-and-preserve-transaction-evidence",
            "optionText": "Ask them to contact their bank or payment provider immediately through official channels, report the suspected fraud, preserve transaction details and report the impersonation to the platform.",
            "feedback": "Correct. Promptly contact the payment provider and preserve the transaction evidence. Recovery is not guaranteed, but speed matters.",
            "consequence": "The supporter can begin the formal fraud-reporting process and provide evidence to the relevant organisations.",
            "nextStageId": "deepfake-contained",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "deepfake-7b",
            "optionKey": "pay-recovery-fee-to-impersonator",
            "optionText": "Tell them to reply to the account and pay a recovery fee because the person may return the money.",
            "feedback": "Do not negotiate with the suspected impersonator or send additional money. Recovery offers from the same account may be another layer of fraud.",
            "consequence": "The supporter may lose more money and disclose further information.",
            "nextStageId": "deepfake-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "deepfake-safe",
        "stageKey": "impersonation-prevented",
        "type": "outcome",
        "riskOutcomeScore": 12,
        "title": "You verify the appeal and stop the false payment request",
        "prompt": "You independently confirmed the project's genuine payment process, warned supporters not to pay the unauthorised account and reported the impersonation. Continue using established channels for public corrections and keep official donation details easy to verify.",
        "isEntry": false,
        "stageOrder": 8,
        "options": []
      },
      {
        "id": "deepfake-contained",
        "stageKey": "impersonation-contained-and-reported",
        "type": "outcome",
        "riskOutcomeScore": 28,
        "title": "You contain the impersonation and support affected people",
        "prompt": "You preserved evidence, reported the copied account and manipulated video, published a correction through trusted project channels, reviewed account privacy and directed the affected supporter to their bank or payment provider. Continue monitoring for reposts and follow up through official reporting channels. Some copies may remain online, and money recovery is not guaranteed.",
        "isEntry": false,
        "stageOrder": 9,
        "options": []
      },
      {
        "id": "deepfake-risk",
        "stageKey": "impersonation-and-fundraising-harm",
        "type": "outcome",
        "riskOutcomeScore": 94,
        "title": "The fake appeal continues to expose supporters to harm",
        "prompt": "The unauthorised video or payment instructions were amplified, or supporters were directed toward an unverified account. Stop sharing the content, publish a correction through established channels, preserve the original links and relevant messages securely, report the impersonation and advise anyone who paid to contact their bank or payment provider immediately. Do not confront the suspected operator or pay recovery fees.",
        "isEntry": false,
        "stageOrder": 10,
        "options": []
      }
    ]
  }
  ,
  {
    "id": "ct-social-privacy-private-chat-007",
    "categoryId": "social-media-and-privacy",
    "slug": "the-screenshot-from-a-private-chat",
    "title": "The Screenshot from a Private Chat",
    "summary": "A friend asks you to share a screenshot from a private conversation in a busy group chat. The screenshot contains personal details that were never intended for a wider audience.",
    "scenarioBrief": "You are part of a neighbourhood support group. A friend sends you a screenshot of a private conversation with another group member and asks you to forward it to the main group to prove a disagreement happened. The screenshot includes the person's phone number, profile photo and a personal detail they shared privately. Other members are already discussing the disagreement. You need to decide how to handle the screenshot without exposing someone else's information or spreading a private conversation.",
    "learnerContext": "You can see the screenshot and know that it came from a one-to-one conversation. You have not been given permission by the person whose information appears in it to share it with the wider group.",
    "difficulty": "beginner",
    "estimatedMinutes": 8,
    "learningObjectives": [
      "Recognise that information shared in a private conversation should not automatically be forwarded to a wider audience.",
      "Identify personal information in screenshots before sharing them.",
      "Seek permission and use privacy-preserving alternatives when a concern needs to be raised.",
      "Avoid escalating online disagreements by circulating private messages."
    ],
    "evidencePrompts": [
      {
        "id": "private-chat-screenshot-evidence",
        "promptTitle": "Review the screenshot before sharing",
        "instructions": "Inspect the simulated screenshot details and identify what information could expose the person or violate their privacy.",
        "simulatedEvidence": [
          {
            "label": "Private conversation screenshot",
            "simulated": true,
            "filename": "private-chat-screenshot.png",
            "content": "A screenshot of a one-to-one chat shows a person's full name, profile photograph, phone number and a personal family matter. The message was sent privately and contains no indication that the sender agreed to wider sharing."
          },
          {
            "label": "Group chat request",
            "simulated": true,
            "content": "A group member writes: 'Forward the screenshot here so everyone can see what really happened.' Several members react with angry emojis, but no moderator has requested the private message."
          },
          {
            "label": "Group privacy guidance",
            "simulated": true,
            "content": "The group guidance asks members to respect personal information, avoid sharing private messages without permission and contact moderators when a disagreement needs intervention."
          }
        ],
        "analysisQuestions": [
          {
            "id": "private-chat-q1",
            "question": "Which details in the screenshot should be treated as personal information?",
            "options": [
              {
                "id": "a",
                "text": "The person's name, photograph, phone number and personal family matter."
              },
              {
                "id": "b",
                "text": "Only the phone number; the other details are always safe to publish."
              },
              {
                "id": "c",
                "text": "None of the details, because the screenshot was sent to you."
              }
            ],
            "correctOptionId": "a",
            "explanation": "Names, photographs, phone numbers and personal circumstances can all identify or expose someone. Receiving a private message does not grant permission to publish it."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "private-chat-1",
        "stageKey": "decide-whether-to-forward",
        "type": "decision",
        "title": "A friend asks you to forward a private screenshot",
        "prompt": "The screenshot contains another person's phone number and personal family information. What should you do?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "private-chat-1a",
            "optionKey": "do-not-forward-private-screenshot",
            "optionText": "Do not forward it. Explain that the conversation is private and that sharing someone's personal details without permission could harm them.",
            "feedback": "Correct. A private message should not be circulated simply because someone asks you to forward it.",
            "consequence": "You prevent the screenshot and its personal details from reaching a wider audience.",
            "nextStageId": "private-chat-2",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "private-chat-1b",
            "optionKey": "forward-to-prove-the-dispute",
            "optionText": "Forward it to the group because everyone deserves to know what happened.",
            "feedback": "A disagreement does not remove the other person's privacy. The screenshot exposes details beyond what the group needs to resolve the issue.",
            "consequence": "More people can copy, save or redistribute the private information.",
            "nextStageId": "private-chat-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "private-chat-2",
        "stageKey": "choose-a-privacy-preserving-response",
        "type": "decision",
        "title": "The group still wants to understand the disagreement",
        "prompt": "You decide not to forward the screenshot. The group still needs a way to address the disagreement. What is the safest next step?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "private-chat-2a",
            "optionKey": "summarise-minimally-and-contact-moderator",
            "optionText": "Share only a neutral, minimal description of the concern if necessary, and ask the moderator to handle it privately without exposing personal details.",
            "feedback": "Correct. A moderator can address the issue without circulating an entire private conversation.",
            "consequence": "The group can respond to the concern while limiting unnecessary disclosure.",
            "nextStageId": "private-chat-3",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -10
          },
          {
            "id": "private-chat-2b",
            "optionKey": "post-personal-details-without-image",
            "optionText": "Copy the person's phone number and personal details into a new message instead of forwarding the image.",
            "feedback": "Removing the screenshot does not make it safe to publish the same personal information as text.",
            "consequence": "You still disclose private information and make it easy for others to contact or target the person.",
            "nextStageId": "private-chat-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "private-chat-3",
        "stageKey": "handle-request-for-proof",
        "type": "decision",
        "title": "Someone asks for proof",
        "prompt": "A group member insists that the screenshot is the only proof. What should you do if sharing the original message is genuinely necessary for a fair review?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "private-chat-3a",
            "optionKey": "seek-consent-and-minimise-disclosure",
            "optionText": "Seek the person's permission first. If a moderator has a legitimate need to review it, share only the necessary information privately and redact unrelated personal details.",
            "feedback": "Correct. Permission, limited access and redaction help protect privacy while allowing a legitimate concern to be reviewed.",
            "consequence": "The matter can be assessed with less unnecessary exposure.",
            "nextStageId": "private-chat-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "private-chat-3b",
            "optionKey": "share-full-screenshot-to-end-argument",
            "optionText": "Post the full screenshot publicly in the group so the argument can end quickly.",
            "feedback": "Convenience is not a reason to disclose an entire private conversation. Public group members may save or redistribute it.",
            "consequence": "The person's private details remain exposed and the conflict may escalate.",
            "nextStageId": "private-chat-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "private-chat-safe",
        "stageKey": "privacy-respected",
        "type": "outcome",
        "riskOutcomeScore": 10,
        "title": "You protect the private conversation",
        "prompt": "You did not forward the screenshot, avoided repeating the personal details and directed the concern to a moderator through a privacy-preserving process. If evidence is genuinely needed, obtain permission where appropriate, limit who can access it and redact unrelated personal information before sharing it privately.",
        "isEntry": false,
        "stageOrder": 4,
        "options": []
      },
      {
        "id": "private-chat-risk",
        "stageKey": "private-information-exposed",
        "type": "outcome",
        "riskOutcomeScore": 82,
        "title": "Private information has been exposed",
        "prompt": "The screenshot or its personal details were shared beyond the original conversation. Stop further forwarding, ask recipients not to redistribute it, remove the post where possible and contact the group moderator. Do not repost the screenshot to explain the mistake. If the exposed person faces threats or harassment, help them document the incident and use the platform's reporting and safety processes.",
        "isEntry": false,
        "stageOrder": 5,
        "options": []
      }
    ]
  }
  ,
  {
    "id": "ct-social-privacy-livestream-008",
    "categoryId": "social-media-and-privacy",
    "slug": "the-livestream-that-reveals-too-much",
    "title": "The Livestream That Reveals Too Much",
    "summary": "A live broadcast from a community event unintentionally exposes staff access details and personal information on a desk. The stream is already attracting viewers and comments.",
    "scenarioBrief": "You are helping a local youth organisation broadcast a community technology event. During the livestream, the camera briefly shows a staff member's access badge, a sign-in sheet containing attendees' names and phone numbers, and a computer screen with an internal meeting link. A viewer comments that the details are readable. The stream is still live, and the recording may remain available after the event. You must respond quickly while protecting the people and organisation shown.",
    "learnerContext": "You have moderator access to the organisation's social media account. You can pause or end the livestream, remove or restrict the replay, and contact the event organiser and affected staff. You do not have authority to publish or distribute the exposed details.",
    "difficulty": "intermediate",
    "estimatedMinutes": 12,
    "learningObjectives": [
      "Recognise how livestreams and background details can expose personal and organisational information.",
      "Respond quickly to accidental disclosure during a live broadcast.",
      "Restrict access to recordings and avoid amplifying exposed information.",
      "Notify responsible people, preserve necessary incident records securely and review privacy controls before broadcasting again.",
      "Distinguish between useful incident documentation and unnecessary copying of sensitive information."
    ],
    "evidencePrompts": [
      {
        "id": "livestream-exposure-evidence",
        "promptTitle": "Inspect what the livestream revealed",
        "instructions": "Review the simulated broadcast observations and identify which details create privacy or security risks.",
        "simulatedEvidence": [
          {
            "label": "Broadcast frame observation",
            "simulated": true,
            "filename": "livestream-frame-observation.txt",
            "content": "A frame shows an employee access badge with a visible QR code, an attendee sign-in sheet with names and phone numbers, and a computer display containing an internal meeting link."
          },
          {
            "label": "Viewer warning",
            "simulated": true,
            "content": "A viewer comments: 'Your camera is showing the sign-in sheet and that badge. You may want to stop the stream.' Another viewer says they have taken a screenshot."
          },
          {
            "label": "Platform replay setting",
            "simulated": true,
            "content": "The platform automatically saves livestreams as public replays unless the account owner changes the audience or removes the recording."
          }
        ],
        "analysisQuestions": [
          {
            "id": "livestream-q1",
            "question": "Which combination of details creates the most immediate concern?",
            "options": [
              {
                "id": "a",
                "text": "The access badge, attendee contact details and internal meeting link."
              },
              {
                "id": "b",
                "text": "Only the event banner because it identifies the organisation."
              },
              {
                "id": "c",
                "text": "None, because the camera was filming a public event."
              }
            ],
            "correctOptionId": "a",
            "explanation": "A public event does not make every background detail public. Access credentials, attendee contact information and internal links can expose people and systems."
          }
        ]
      }
    ],
    "stages": [
      {
        "id": "livestream-1",
        "stageKey": "stop-live-disclosure",
        "type": "decision",
        "title": "A viewer warns you about the camera frame",
        "prompt": "The stream is still live and sensitive details are visible. What is your immediate response?",
        "isEntry": true,
        "stageOrder": 1,
        "options": [
          {
            "id": "livestream-1a",
            "optionKey": "pause-or-end-stream",
            "optionText": "Pause or end the livestream immediately, then alert the event organiser that personal and access details were exposed.",
            "feedback": "Correct. Stop the ongoing disclosure first. You can investigate the extent of exposure after the stream is no longer broadcasting.",
            "consequence": "You limit further live viewing of the exposed information and bring the responsible organiser into the response.",
            "nextStageId": "livestream-2",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "livestream-1b",
            "optionKey": "continue-and-adjust-camera-later",
            "optionText": "Keep streaming while asking someone to move the papers and badge out of view.",
            "feedback": "The sensitive information remains accessible while you coordinate a correction. A live audience may already be recording or capturing it.",
            "consequence": "The disclosure continues and more viewers may capture the details.",
            "nextStageId": "livestream-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "livestream-2",
        "stageKey": "restrict-recorded-replay",
        "type": "decision",
        "title": "The platform has saved a replay",
        "prompt": "You have stopped the live broadcast. The platform has automatically saved a public replay that includes the same frame. What should you do?",
        "isEntry": false,
        "stageOrder": 2,
        "options": [
          {
            "id": "livestream-2a",
            "optionKey": "restrict-or-remove-replay",
            "optionText": "Immediately make the replay private or remove it while the organisation reviews the incident.",
            "feedback": "Correct. Ending a livestream does not remove the saved recording. Restricting the replay prevents continued public access while the incident is assessed.",
            "consequence": "The exposed frame is no longer available through the public replay.",
            "nextStageId": "livestream-3",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "livestream-2b",
            "optionKey": "leave-replay-for-transparency",
            "optionText": "Leave the replay public so viewers can see what happened and decide for themselves.",
            "feedback": "Transparency does not require leaving personal contact details and access information publicly accessible.",
            "consequence": "The sensitive frame remains available for viewers to revisit, download or share.",
            "nextStageId": "livestream-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "livestream-3",
        "stageKey": "handle-viewer-screenshots",
        "type": "decision",
        "title": "A viewer says they captured the frame",
        "prompt": "A viewer tells you they took a screenshot before the stream ended. How should you respond?",
        "isEntry": false,
        "stageOrder": 3,
        "options": [
          {
            "id": "livestream-3a",
            "optionKey": "request-no-redistribution",
            "optionText": "Ask the viewer not to share or repost the screenshot and not to send the sensitive image into public comments. Do not ask them to post it as proof.",
            "feedback": "Correct. A calm request not to redistribute the image helps limit further exposure without encouraging the screenshot to spread.",
            "consequence": "You reduce the risk of the captured details being amplified in comments or other groups.",
            "nextStageId": "livestream-4",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -10
          },
          {
            "id": "livestream-3b",
            "optionKey": "ask-viewer-to-post-screenshot",
            "optionText": "Ask the viewer to post the screenshot in the comments so the team can identify exactly what was exposed.",
            "feedback": "Do not invite people to republish the sensitive material. That would make the disclosure worse.",
            "consequence": "The screenshot may reach a much larger audience and become harder to contain.",
            "nextStageId": "livestream-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "livestream-4",
        "stageKey": "notify-affected-people",
        "type": "decision",
        "title": "The organiser asks who needs to know",
        "prompt": "The replay is restricted. The access badge belongs to a staff member and the sign-in sheet contains attendees' phone numbers. What is the best next step?",
        "isEntry": false,
        "stageOrder": 4,
        "options": [
          {
            "id": "livestream-4a",
            "optionKey": "notify-responsible-parties-securely",
            "optionText": "Notify the responsible organiser and affected staff through a private channel, explain what was visible and follow the organisation's incident process.",
            "feedback": "Correct. Those responsible need enough information to assess the exposure and protect affected people. Use a private channel rather than discussing personal details publicly.",
            "consequence": "The organisation can assess whether the badge, meeting link or attendee information needs protective action.",
            "nextStageId": "livestream-5",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -10
          },
          {
            "id": "livestream-4b",
            "optionKey": "publish-full-incident-details",
            "optionText": "Publish a detailed public post listing the affected names and explaining exactly which access details appeared.",
            "feedback": "A public explanation should not repeat the information the organisation is trying to protect. Notify affected people privately.",
            "consequence": "The public post creates another copy of the exposed information.",
            "nextStageId": "livestream-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 25
          }
        ]
      },
      {
        "id": "livestream-5",
        "stageKey": "prepare-safer-broadcast",
        "type": "decision",
        "title": "The team wants to resume the broadcast",
        "prompt": "The organiser wants to restart the event stream. What should happen before broadcasting again?",
        "isEntry": false,
        "stageOrder": 5,
        "options": [
          {
            "id": "livestream-5a",
            "optionKey": "secure-scene-and-test-frame",
            "optionText": "Remove or cover sign-in sheets and access badges, close internal screens and links, obtain consent from people who may be identifiable, then test the camera frame before going live.",
            "feedback": "Correct. A pre-broadcast privacy check reduces the chance of exposing personal or operational details again.",
            "consequence": "The team can resume only after the scene and camera view have been checked for unintended disclosures.",
            "nextStageId": "livestream-safe",
            "sortOrder": 1,
            "isCorrect": true,
            "riskDelta": -15
          },
          {
            "id": "livestream-5b",
            "optionKey": "resume-with-same-setup",
            "optionText": "Restart immediately because the replay is now private and the audience has already seen the event.",
            "feedback": "Restricting the replay does not fix the camera setup. The same details could be exposed again in a new broadcast.",
            "consequence": "The organisation risks repeating the same privacy incident.",
            "nextStageId": "livestream-risk",
            "sortOrder": 2,
            "isCorrect": false,
            "riskDelta": 20
          }
        ]
      },
      {
        "id": "livestream-safe",
        "stageKey": "exposure-contained-and-prevented",
        "type": "outcome",
        "title": "You contain the exposure and improve the process",
        "riskOutcomeScore": 12,
        "prompt": "You stopped the live disclosure, restricted the saved replay, discouraged redistribution, privately notified the responsible people and checked the scene before resuming. Preserve only the incident information needed for the organisation's review, store it securely and avoid copying exposed personal details into public updates. A public event is not permission to broadcast everything visible in the background.",
        "isEntry": false,
        "stageOrder": 6,
        "options": []
      },
      {
        "id": "livestream-risk",
        "stageKey": "sensitive-details-spread",
        "type": "outcome",
        "title": "The livestream exposure spreads",
        "riskOutcomeScore": 88,
        "prompt": "The stream or replay remained accessible, or the response caused sensitive details to be redistributed. Stop further broadcasts, restrict any remaining recordings, contact the organisation's responsible lead and affected people privately, and assess whether the exposed badge or internal link needs to be disabled or replaced. Ask viewers not to circulate captured material. Document the incident securely without creating more public copies of the information.",
        "isEntry": false,
        "stageOrder": 7,
        "options": []
      }
    ]
  }
];