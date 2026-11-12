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
      "title": "The risk increases",
      "prompt": "The situation may lead to financial loss, identity misuse or account compromise. Stop further interaction, preserve messages and transaction details, contact the relevant provider through official channels and secure affected accounts from a trusted device.",
      "isEntry": false,
      "stageOrder": 5,
      "options": []
    }
  ]
}
];
