export type CoachScenarioRisk = "low" | "caution" | "high";

export type CoachScenario = {
  id: string;
  title: string;
  category: "energy" | "agriculture" | "messaging" | "insurance" | "emergency" | "sms" | "email" | "financial" | "device" | "crypto" | "privacy" | "opportunities" | "ai-scams" | "authentication" | "browser" | "network" | "cloud" | "mobile-telecom" | "workplace" | "iot" | "travel" | "healthcare" | "public-services" | "education" | "nonprofit" | "media" | "legal" | "romance" | "cross-border" | "persona-fraud" | "community-impersonation";
  platforms: string[];
  threat: string;
  risk: CoachScenarioRisk;
  phrases: string[];
  keywords: string[];
  summary: string;
  immediateActions: string[];
  steps: string[];
  ifAffected: string[];
  prevention: string[];
  lesson: string;
};

export const COACH_SCENARIOS: CoachScenario[] = [
  {
    id: "MSG-WA-001", title: "Protect your WhatsApp verification code", category: "messaging",
    platforms: ["WhatsApp", "SMS"], threat: "verification-code theft", risk: "high",
    phrases: ["someone is asking for my WhatsApp OTP", "they want me to send my WhatsApp code", "someone says I should return a code sent by mistake", "a person wants my six digit verification code"],
    keywords: ["whatsapp otp", "verification code", "six digit code"],
    summary: "Someone may be trying to register your WhatsApp number on another device. A verification code is private and should never be shared.",
    immediateActions: ["Do not share the code, read it aloud or enter it on a page supplied by the sender.", "Stop engaging and verify any claimed support request through WhatsApp's official app or help centre."],
    steps: ["Open WhatsApp directly and review Settings → Linked devices for sessions you do not recognise.", "Enable two-step verification and use a recovery email you control.", "If you did not request a code, treat the request as suspicious and do not approve it."],
    ifAffected: ["If you shared the code or lost access, register your number again in the official WhatsApp app using the code sent to you.", "If an unfamiliar two-step verification PIN blocks access, follow WhatsApp's official recovery process.", "Warn contacts through another channel not to trust unusual requests from your account."],
    prevention: ["Never disclose verification codes, even to someone claiming to be support.", "Keep your email account and SIM secure."],
    lesson: "Verification codes prove control of a number or account. Anyone who obtains one may be able to register or access the account."
  },
  {
    id: "MSG-WA-002", title: "Recognise fake WhatsApp support", category: "messaging",
    platforms: ["WhatsApp"], threat: "support impersonation", risk: "high",
    phrases: ["WhatsApp support messaged me privately", "someone claiming to be WhatsApp staff contacted me", "WhatsApp customer care wants my code", "a support agent asked me to verify through chat"],
    keywords: ["fake whatsapp support", "whatsapp staff", "support agent"],
    summary: "An unsolicited chat claiming to be WhatsApp support is not proof of an official contact. Requests for codes, PINs, payment or remote access are serious warning signs.",
    immediateActions: ["Do not share codes, PINs, passwords or payment details.", "Do not install an app or open a link supplied by the contact."],
    steps: ["Open WhatsApp yourself and check its in-app help and security information.", "Use the official app or independently located website to contact support.", "Block and report the suspicious account if it is impersonating support."],
    ifAffected: ["If you disclosed a code, secure the WhatsApp account immediately and review linked devices.", "If you paid, contact your bank or payment provider promptly."],
    prevention: ["Treat unsolicited support messages with caution.", "Never pay someone who claims they can prevent suspension or recover an account."],
    lesson: "A logo, verified-looking name or professional tone does not establish that a support contact is genuine."
  },
  {
    id: "MSG-WA-003", title: "Verify a friend using a new WhatsApp number", category: "messaging",
    platforms: ["WhatsApp"], threat: "trusted-contact impersonation", risk: "high",
    phrases: ["my friend has a new WhatsApp number and needs money", "someone is using my brother's photo on another number", "a relative says their old number is lost and asks for cash", "my boss messaged from an unfamiliar number"],
    keywords: ["new number", "using my brother photo", "friend needs money"],
    summary: "A familiar name or profile photo can be copied. An urgent request from a new number should be independently verified before money or information is sent.",
    immediateActions: ["Do not transfer money or share sensitive information yet.", "Call the person's previously saved number or use another trusted channel."],
    steps: ["Ask the person to confirm the request through a channel you already used before.", "Do not rely only on a voice note, profile photo or details supplied in the new chat.", "If the request involves payment, independently confirm the recipient and purpose."],
    ifAffected: ["Contact your bank immediately if you transferred money.", "Preserve the chat, number, payment details and timestamps; report the account to the platform."],
    prevention: ["Agree on a simple verification habit with family and colleagues.", "Treat urgency and secrecy as reasons to pause."],
    lesson: "Verify the person through a separate trusted route, not through the contact details in the suspicious message."
  },
  {
    id: "MSG-WA-004", title: "Respond to an unexpected WhatsApp group invitation", category: "messaging",
    platforms: ["WhatsApp"], threat: "malicious group invitation", risk: "caution",
    phrases: ["a stranger added me to a WhatsApp investment group", "I was invited to a group promising daily profits", "unknown people added me to a money making group", "a WhatsApp group is asking members to click a link"],
    keywords: ["unknown group", "investment group", "daily profits"],
    summary: "Unsolicited groups can be used to spread fake investment claims, malicious links and pressure tactics. Membership or testimonials do not prove legitimacy.",
    immediateActions: ["Do not click group links, download files or send money.", "Leave the group if it is clearly unsolicited or suspicious."],
    steps: ["Check WhatsApp privacy settings for who can add you to groups.", "Verify any investment or business independently with the relevant regulator or organisation.", "Report the group if it is promoting fraud or harmful content."],
    ifAffected: ["If you shared account details, secure the affected account.", "If you paid, contact your bank or payment provider promptly and preserve evidence."],
    prevention: ["Limit who can add you to groups.", "Do not trust profit screenshots or group member endorsements without independent evidence."],
    lesson: "Group activity, social proof and repeated success stories can be manufactured to create false trust."
  },
  {
    id: "MSG-WA-005", title: "Check a WhatsApp prize or giveaway message", category: "messaging",
    platforms: ["WhatsApp"], threat: "fake prize or giveaway", risk: "high",
    phrases: ["WhatsApp says I won a phone but must pay delivery", "I won a giveaway and they want a release fee", "a WhatsApp message says claim my cash prize", "they want my bank details to send a prize"],
    keywords: ["giveaway", "prize", "claim prize", "release fee"],
    summary: "Unexpected prizes that require fees, codes or sensitive details are common scam patterns. A message is not proof that a promotion is genuine.",
    immediateActions: ["Do not pay a release, tax or delivery fee to an unverified sender.", "Do not share OTPs, card details or identity documents."],
    steps: ["Find the organisation's official page independently, rather than using the message link.", "Check whether the promotion is publicly listed and whether its terms identify the organiser.", "Contact the organiser through independently verified details."],
    ifAffected: ["Contact your bank promptly if you paid or disclosed payment details.", "Change passwords if you entered them on a linked page and enable multi-factor authentication."],
    prevention: ["Be cautious of unexpected wins and pressure to act quickly.", "Never pay to unlock a prize before independently verifying the organiser."],
    lesson: "A genuine promotion should be independently verifiable and should not require you to disclose account security codes."
  },
  {
    id: "SMS-001", title: "Check a fake bank debit or credit alert", category: "sms",
    platforms: ["SMS", "Banking"], threat: "fake transaction notification", risk: "high",
    phrases: ["I received a debit alert but my bank app shows nothing", "SMS says money entered my account", "someone sent a fake bank alert", "the text says my account was debited and gives a phone number"],
    keywords: ["fake bank alert", "debit alert", "credit alert", "bank sms"],
    summary: "An SMS can be spoofed, delayed or misleading. The message alone does not confirm that money entered or left an account.",
    immediateActions: ["Do not call a number or open a link in the message.", "Check your balance and transaction history in your bank's official app or another trusted channel."],
    steps: ["Compare the transaction amount, reference and status with your own account records.", "Contact the bank using the number on your card or official app if the entry is unfamiliar.", "Do not release goods or refund an alleged overpayment until the receiving account confirms the funds."],
    ifAffected: ["Report an unauthorised debit to your bank immediately.", "Preserve the SMS and transaction record."],
    prevention: ["Trust your account ledger, not a screenshot or incoming SMS alone.", "Keep banking alerts and app access protected."],
    lesson: "Only the receiving financial institution's account record can confirm that funds have arrived."
  },
  {
    id: "SMS-002", title: "Avoid fake parcel delivery fee messages", category: "sms",
    platforms: ["SMS", "Email"], threat: "delivery-fee phishing", risk: "high",
    phrases: ["text says my parcel is held until I pay a small fee", "courier message asks me to update delivery address", "SMS says pay customs charge through this link", "delivery company wants my card details to release a package"],
    keywords: ["parcel held", "delivery fee", "customs charge", "courier link"],
    summary: "Unexpected delivery texts may imitate courier services to steal card details or login credentials.",
    immediateActions: ["Do not use the message link or enter card details.", "Check the shipment using the tracking number on the courier's independently located official website."],
    steps: ["Contact the seller or courier using details from your original order.", "Check whether a fee is actually due through the official account or checkout process.", "Delete and report the message if it is fraudulent."],
    ifAffected: ["Contact your bank immediately if you entered card details or approved a payment.", "Change any password entered on the page from a trusted device."],
    prevention: ["Expect delivery updates through the channel used for the genuine order.", "Be cautious of small urgent fees and unfamiliar shortened links."],
    lesson: "Scammers often use small fees because they appear harmless and encourage quick payment."
  },
  {
    id: "SMS-003", title: "Respond to a SIM-swap warning", category: "sms",
    platforms: ["SMS", "Mobile network"], threat: "SIM swap or number takeover", risk: "high",
    phrases: ["my phone suddenly has no network and my SIM stopped working", "I received a SIM replacement code I did not request", "someone may have transferred my number to another SIM", "my number stopped receiving bank OTPs unexpectedly"],
    keywords: ["sim swap", "sim replacement", "no network", "number porting"],
    summary: "Unexpected loss of mobile service or an unrequested SIM replacement may indicate a SIM-swap or number takeover, although network faults can have other causes.",
    immediateActions: ["Contact your mobile network operator immediately using an official number or service centre.", "Contact your bank through its official app or another trusted channel and report the possible number compromise."],
    steps: ["Ask the operator to check for unauthorised SIM replacement or number porting and secure the line.", "Ask your bank to review access and transactions and apply appropriate account protections.", "Change important account passwords from a trusted device and review recovery methods."],
    ifAffected: ["Prioritise the mobile operator and financial institutions linked to the number.", "Preserve operator notifications and bank alerts for investigation."],
    prevention: ["Protect SIM account PINs and personal information used for identity checks.", "Use app-based authentication where supported and keep recovery details current."],
    lesson: "A phone number can be a recovery route for many accounts, so unexpected loss of service deserves prompt investigation."
  },
  {
    id: "SMS-004", title: "Recognise fake loan approval messages", category: "sms",
    platforms: ["SMS", "WhatsApp"], threat: "advance-fee loan scam", risk: "high",
    phrases: ["SMS says my loan is approved if I pay processing fee", "they want insurance money before releasing my loan", "a lender asks for an upfront fee through a personal account", "instant loan message asks for my banking OTP"],
    keywords: ["loan approved", "processing fee", "loan insurance", "upfront loan fee"],
    summary: "Unsolicited loan offers that demand advance payments or account security codes may be designed to steal money or credentials.",
    immediateActions: ["Do not pay an upfront fee to an unverified lender.", "Never provide an OTP, PIN or password to receive a loan."],
    steps: ["Verify the lender's legal identity and regulatory status independently.", "Read the full loan terms, total repayment amount and fees before accepting anything.", "Avoid links and apps supplied in unsolicited messages."],
    ifAffected: ["Contact your bank if you paid or disclosed credentials.", "Remove suspicious apps only after considering evidence and seek trusted technical help if needed."],
    prevention: ["Use lenders you can independently verify.", "Treat guaranteed approval and pressure to pay immediately as warning signs."],
    lesson: "A loan offer should be evaluated through verifiable lender identity and transparent terms, not urgency."
  },
  {
    id: "SMS-005", title: "Handle messages claiming your account will be blocked", category: "sms",
    platforms: ["SMS", "Banking", "Telecom"], threat: "account-suspension phishing", risk: "high",
    phrases: ["text says my bank account will be blocked today", "SMS threatens to deactivate my line unless I verify", "message says update KYC through this link immediately", "they say my account will close if I do not click"],
    keywords: ["account blocked", "account suspended", "update kyc", "deactivate line"],
    summary: "Threats of immediate suspension are often used to push people into fake sign-in pages or disclosure of personal details.",
    immediateActions: ["Do not click the link or reply with personal information.", "Open the organisation's official app or contact it through independently verified details."],
    steps: ["Check whether an actual notice appears in your official account.", "Ask the organisation to confirm the requirement and deadline through a trusted channel.", "Report the message if the organisation confirms it is not genuine."],
    ifAffected: ["Change exposed passwords through the official service.", "Contact your bank or mobile operator immediately if payment or identity details were disclosed."],
    prevention: ["Do not let threats or countdowns replace verification.", "Keep official apps and contact information up to date."],
    lesson: "Urgency is a pressure tactic. Reach the organisation independently before acting."
  },
  {
    id: "EMAIL-001", title: "Respond to a bank account verification email", category: "email",
    platforms: ["Email", "Banking"], threat: "bank phishing", risk: "high",
    phrases: ["email says my bank account will be frozen unless I log in", "bank email asks me to confirm password", "message says verify my account through an attached link", "email threatens account closure if I do not sign in"],
    keywords: ["bank verification email", "account frozen", "confirm password"],
    summary: "A message that pressures you to sign in through an email link may lead to a fake banking page designed to capture credentials.",
    immediateActions: ["Do not click the email link or reply with credentials.", "Open your bank's official app or type its known address yourself."],
    steps: ["Check the message in the context of your real account and recent bank communications.", "Contact the bank using the number on your card or official app.", "Report the email as phishing using your mail provider's reporting option."],
    ifAffected: ["Change the bank password from a trusted device and contact the bank immediately.", "If you shared an OTP or payment detail, tell the bank exactly what was disclosed."],
    prevention: ["Use bookmarks or the official app for banking.", "Treat unexpected account threats as unverified until confirmed independently."],
    lesson: "The safest way to check a bank warning is to sign in independently, not through the message."
  },
  {
    id: "EMAIL-002", title: "Check an unexpected password reset email", category: "email",
    platforms: ["Email"], threat: "password reset abuse", risk: "caution",
    phrases: ["I received a password reset email I did not request", "someone is trying to reset my account password", "email contains a reset code I never asked for", "I keep getting login verification emails"],
    keywords: ["password reset", "reset code", "login verification email"],
    summary: "An unexpected reset email may mean someone entered your address, but it does not by itself prove they accessed your account.",
    immediateActions: ["Do not click links or share the reset code.", "Open the service directly and check account security activity."],
    steps: ["Use a unique password if the account password is weak or reused.", "Enable multi-factor authentication and review active sessions.", "Check recovery email and phone details for changes you did not make."],
    ifAffected: ["Use the service's official recovery process if you lose access.", "Secure the email account that receives recovery messages."],
    prevention: ["Use unique passwords and multi-factor authentication.", "Keep recovery channels under your control."],
    lesson: "A reset notification is a signal to review security, not proof that a takeover succeeded."
  },
  {
    id: "EMAIL-003", title: "Handle an unexpected invoice attachment", category: "email",
    platforms: ["Email"], threat: "malicious attachment", risk: "high",
    phrases: ["supplier sent an invoice I was not expecting", "email attachment says unpaid invoice", "unknown sender sent a document I must enable macros to view", "invoice file asks me to enable content"],
    keywords: ["unexpected invoice", "enable macros", "invoice attachment"],
    summary: "Unexpected invoice attachments can contain malicious files or links, especially when they ask you to enable macros, scripts or other active content.",
    immediateActions: ["Do not open the attachment or enable macros, scripts or content.", "Verify the invoice with the supplier using a previously known contact route."],
    steps: ["Check whether the purchase, sender and invoice reference match a real transaction.", "Ask the sender to confirm the document through an established channel.", "Report the email to your organisation's IT or security contact if it is work-related."],
    ifAffected: ["If you opened the file or enabled content, disconnect from sensitive accounts and contact trusted IT support promptly.", "Change credentials from a separate trusted device if you entered them."],
    prevention: ["Keep software updated and use supported security protections.", "Treat unexpected files and requests to enable active content as suspicious."],
    lesson: "An invoice should match a real business transaction and be verified before opening unexpected files."
  },
  {
    id: "EMAIL-004", title: "Verify a supplier bank-account change", category: "email",
    platforms: ["Email", "Work"], threat: "business email compromise", risk: "high",
    phrases: ["supplier emailed new bank details for payment", "vendor says future invoices must go to another account", "email asks finance to change beneficiary account", "a known business contact sent new payment instructions"],
    keywords: ["change bank details", "new beneficiary", "supplier payment", "vendor account"],
    summary: "A fraudster may impersonate a supplier or compromise an email account to redirect a legitimate payment to a different bank account.",
    immediateActions: ["Pause the payment and do not use the new details yet.", "Verify the change by calling a previously known number, not a number in the email."],
    steps: ["Use an established supplier contact and confirm the account change verbally.", "Follow your organisation's independent payment-change approval process.", "Record who verified the change and when."],
    ifAffected: ["Contact your bank immediately for urgent fraud reporting and tracing; notify your finance lead and preserve the email headers and payment records."],
    prevention: ["Require out-of-band verification for all beneficiary changes.", "Use dual approval for high-value or changed payment instructions."],
    lesson: "A genuine-looking email thread is not enough to authenticate changed payment instructions."
  },
  {
    id: "EMAIL-005", title: "Check a job offer that asks for payment", category: "email",
    platforms: ["Email", "Web"], threat: "recruitment fee scam", risk: "high",
    phrases: ["job offer email asks me to pay for recruitment", "employer wants money for interview or training", "they offered me a job without interview and request a fee", "recruiter asks me to buy equipment from their link"],
    keywords: ["job offer fee", "recruitment payment", "training fee", "equipment purchase"],
    summary: "Fraudulent recruiters may use fake job offers to collect fees, identity documents or banking information.",
    immediateActions: ["Do not pay an interview, recruitment or equipment fee to an unverified recruiter.", "Do not send identity documents or bank details until the employer is verified."],
    steps: ["Check the vacancy on the employer's independently located careers page.", "Contact the organisation using details from its official website.", "Check the sender's email domain carefully; lookalike domains can be deceptive."],
    ifAffected: ["Contact your bank if you paid.", "If you sent identity documents, seek guidance from the relevant issuing authority and monitor for misuse."],
    prevention: ["Be wary of guaranteed jobs, unusually high pay and pressure to act quickly.", "Verify the employer and recruiter independently."],
    lesson: "Legitimate recruitment should withstand independent checks and should not depend on surprise payments."
  },
  {
    id: "EMAIL-006", title: "Avoid fake charity and emergency appeals", category: "email",
    platforms: ["Email", "Social media"], threat: "charity impersonation", risk: "caution",
    phrases: ["email asks for urgent donations to a disaster victim", "charity appeal uses a personal bank account", "someone says donate quickly through this unfamiliar link", "fundraiser asks me to forward the appeal to everyone"],
    keywords: ["urgent donation", "charity appeal", "disaster donation"],
    summary: "Scammers can exploit real emergencies and emotional appeals by impersonating charities or inventing beneficiaries.",
    immediateActions: ["Pause before donating and do not use an unverified payment link.", "Do not share identity or card details with the sender."],
    steps: ["Verify the charity's identity and registration independently where applicable.", "Donate through the charity's official website or recognised channel.", "Check whether the appeal and beneficiary are confirmed by reliable sources."],
    ifAffected: ["Contact your bank or payment provider promptly if you paid a fraudulent recipient.", "Preserve the appeal and transaction information."],
    prevention: ["Avoid forwarding unverified fundraising messages.", "Do not let emotional pressure replace checking the organiser."],
    lesson: "A worthy cause can be real while a particular fundraising message or payment destination is fraudulent."
  },
  {
    id: "EMAIL-007", title: "Check a suspicious QR code in an email", category: "email",
    platforms: ["Email", "Mobile"], threat: "QR-code phishing", risk: "high",
    phrases: ["email tells me to scan a QR code to keep my account", "QR code in an email opens a login page", "message asks me to scan code to view a secure document", "I was sent a QR code for account verification"],
    keywords: ["email qr code", "scan to verify", "qr login"],
    summary: "A QR code can hide the destination of a phishing link and may lead to a fake sign-in page.",
    immediateActions: ["Do not scan an unexpected QR code for account verification.", "If already scanned, do not enter credentials or approve sign-in prompts."],
    steps: ["Reach the service through its official app or a known address.", "Check the request with the sender through a separate trusted channel.", "Report the email if the QR code is impersonating a service."],
    ifAffected: ["If you entered a password, change it through the official service from a trusted device.", "If you approved a sign-in or shared a code, review sessions and contact the service immediately."],
    prevention: ["Treat QR codes in unexpected messages like unknown links.", "Preview and verify destinations before signing in."],
    lesson: "A QR code is simply another way to deliver a link; it does not make the destination trustworthy."
  },
  {
    id: "EMAIL-008", title: "Respond to a suspicious cloud-storage sharing email", category: "email",
    platforms: ["Email", "Cloud storage"], threat: "shared-file phishing", risk: "caution",
    phrases: ["email says someone shared a document with me unexpectedly", "cloud storage notification asks me to sign in again", "shared file link asks for my email password", "unknown person shared a document requiring urgent review"],
    keywords: ["shared document", "cloud storage link", "file shared"],
    summary: "Attackers may imitate cloud-storage notifications to steal sign-in details or persuade people to open unsafe files.",
    immediateActions: ["Do not sign in through the unexpected message link.", "Open the cloud service directly and check whether the file is actually shared with you."],
    steps: ["Verify the sender and file context through a separate channel.", "Do not download or enable active content in an unexpected file.", "Report suspicious sharing invitations to the service or your organisation."],
    ifAffected: ["Change any password entered on a fake page and review active sessions.", "If a work file may have been exposed, notify the organisation's security contact."],
    prevention: ["Use the official cloud application for shared files.", "Be cautious of unexpected documents and requests to re-authenticate."],
    lesson: "A familiar cloud-service logo does not prove that a sharing notification is genuine."
  },
  {
    id: "MSG-001", title: "Respond to a voice note requesting urgent money", category: "messaging",
    platforms: ["WhatsApp", "Telegram", "SMS"], threat: "voice impersonation", risk: "high",
    phrases: ["someone sent a voice note pretending to be my relative", "voice message says they are stranded and need money", "my friend sent an urgent voice note from a new number", "the voice sounds familiar but the request is unusual"],
    keywords: ["voice note", "stranded", "urgent money", "voice clone"],
    summary: "A familiar-sounding voice message can be genuine, forwarded or artificially generated. The voice alone is not enough to authenticate an urgent money request.",
    immediateActions: ["Do not transfer money based only on the voice note.", "Call the person on a previously saved number or verify with another trusted family member."],
    steps: ["Ask for confirmation through an established channel.", "Use a family verification phrase or agreed check for unusual emergencies.", "Do not rely on a callback number supplied in the suspicious message."],
    ifAffected: ["Contact your bank immediately if you sent money.", "Preserve the voice note, account details and message history."],
    prevention: ["Agree on a verification method for urgent requests.", "Limit publicly available voice samples and personal details where practical."],
    lesson: "Voice familiarity is not identity verification. Confirm urgent requests independently."
  },
  {
    id: "MSG-002", title: "Handle a message asking you to vote through a link", category: "messaging",
    platforms: ["WhatsApp", "Telegram", "Social media"], threat: "social engineering and account theft", risk: "high",
    phrases: ["friend sent a vote for me link and asks me to log in", "message says vote for my child in a competition", "the voting page asks for my WhatsApp code", "I need to sign in to vote for someone"],
    keywords: ["vote for me", "competition voting", "voting link"],
    summary: "Fake voting campaigns may direct people to credential-harvesting pages or ask for verification codes to take over messaging accounts.",
    immediateActions: ["Do not enter your messaging password or share a verification code.", "Verify with the friend through a separate channel before opening the link."],
    steps: ["Check the competition organiser and voting page independently.", "If the page asks for an OTP or unrelated account login, close it.", "Report the message if the sender confirms their account was compromised."],
    ifAffected: ["If you shared a WhatsApp code, follow the official account-recovery steps immediately.", "Warn contacts if your account begins sending messages you did not write."],
    prevention: ["Be suspicious of voting links that require unrelated account credentials.", "Keep two-step verification enabled."],
    lesson: "A social request from a known contact can still be unsafe if their account has been compromised."
  },
  {
    id: "MSG-003", title: "Check a message asking you to install a remote-access app", category: "messaging",
    platforms: ["WhatsApp", "SMS", "Email"], threat: "remote-access scam", risk: "high",
    phrases: ["support told me to install an app so they can fix my phone", "someone wants remote access to help with my bank app", "they asked me to share my screen and open banking", "a caller sent an app link to control my device"],
    keywords: ["remote access", "screen sharing", "control my phone", "remote support app"],
    summary: "Unsolicited requests to install remote-access or screen-sharing software can expose messages, credentials and financial activity.",
    immediateActions: ["Do not install the app or share your screen with an unverified person.", "Never open banking or payment apps while an unknown person can view or control your device."],
    steps: ["End the interaction and contact the organisation using its official channel.", "Review recently installed apps and remove untrusted remote-access tools with trusted technical help.", "Review account sessions and financial activity."],
    ifAffected: ["Disconnect the remote session and contact your bank immediately if banking activity was visible or authorised.", "Change exposed passwords from a separate trusted device and review transactions."],
    prevention: ["Only use remote support you initiated through a verified provider.", "Never disclose screen-sharing codes or approve unexpected access requests."],
    lesson: "Remote access gives another person visibility or control; only grant it when you independently trust and initiated the support session."
  },
  {
    id: "MSG-004", title: "Respond to a message asking you to keep a transaction secret", category: "messaging",
    platforms: ["WhatsApp", "Telegram", "SMS", "Email"], threat: "coercive payment scam", risk: "high",
    phrases: ["they told me not to tell anyone before sending money", "message says this payment must remain confidential", "someone says I should not call the person to verify", "they want me to act secretly and quickly"],
    keywords: ["keep it secret", "do not tell anyone", "confidential payment"],
    summary: "Secrecy combined with urgency and money requests is a strong social-engineering warning sign, especially when the sender discourages independent verification.",
    immediateActions: ["Pause the transaction and do not send money or codes.", "Speak to the supposed requester using a separate trusted channel."],
    steps: ["Confirm the request with the person or organisation using a previously known contact route.", "If it is a workplace request, follow normal approval and payment controls.", "Ask a trusted colleague or family member to review the request."],
    ifAffected: ["Contact your bank promptly if you paid.", "Preserve messages and report the incident to the relevant organisation or platform."],
    prevention: ["Treat secrecy demands as a reason to verify, not a reason to comply.", "Use dual approval for unusual financial requests."],
    lesson: "Legitimate requests should withstand independent verification and normal approval processes."
  }
];


type ExtraScenarioRow = [string, string, CoachScenario["category"], string[] | string, string, CoachScenarioRisk, string[] | string, string, string[] | string, string[] | string, string[] | string, string[] | string, string];
const EXTRA_SCENARIO_ROWS: ExtraScenarioRow[] = [
  ["MSG-TG-001","Telegram fake admin message","messaging",["Telegram"],"administrator impersonation", "high", ["telegram admin asked for my code","telegram moderator wants my login code","a telegram admin says verify my account","a telegram admin wants my login code"], "A person impersonating a Telegram administrator may be trying to obtain an account login code or move the conversation to a fake verification page.", ["Do not share login codes or passwords.","Do not follow verification links sent in the unsolicited message."], ["Open Telegram directly and review active sessions in Settings → Devices.","Use Telegram's in-app support and security information rather than the contact's instructions."], ["If a code was shared, terminate unfamiliar sessions and secure the account immediately."], ["Treat unsolicited administrator messages as unverified.","Enable Two-Step Verification with a strong password."], "Telegram login codes are account credentials. A claimed administrator does not need you to disclose them in chat."],
  ["MSG-TG-002","Telegram investment or task group","messaging",["Telegram"],"task and investment fraud","high",["telegram group promises daily earnings","telegram task job asks me to deposit money","they say pay to unlock the next task"],"Groups promising guaranteed earnings or escalating tasks may use fabricated balances and deposits to extract money.",["Do not deposit money to unlock tasks or withdraw displayed earnings.","Do not share banking credentials or identity documents."],["Verify the company and any financial service independently.","Leave and report groups using pressure, fake testimonials or payment demands."],["Contact your bank or payment provider promptly if you paid.","Preserve usernames, messages and transaction references."],["Be sceptical of guaranteed returns and pay-to-work offers.","Never borrow money to complete an online task."],"A displayed task balance or group testimonial is not proof that earnings can be withdrawn."],
  ["MSG-TG-003","Telegram fake crypto support","messaging",["Telegram"],"crypto support impersonation","high",["telegram support wants my wallet seed phrase","crypto admin asks me to verify my wallet","someone says send seed phrase to recover wallet"],"A request for a wallet recovery phrase or private key can give the requester control of the assets.",["Never share a seed phrase or private key.","Do not connect a wallet to a link supplied by an unsolicited support contact."],["Reach the wallet provider through its official app or independently located support channel.","Check wallet activity using the official wallet interface."],["If a recovery phrase was exposed, treat the wallet as compromised and seek trusted guidance to move remaining assets to a newly secured wallet.","Do not pay anyone promising guaranteed recovery."],["Store recovery phrases offline and privately.","Use official support routes only."],"A recovery phrase is equivalent to control of the wallet; legitimate support should not ask you to send it."],
  ["MSG-TG-004","Telegram fake giveaway","messaging",["Telegram"],"giveaway impersonation","high",["telegram giveaway asks for gas fee","I won crypto but must pay to claim","telegram prize asks for wallet connection"],"Fake giveaways often demand a fee, wallet connection or sensitive information before releasing a supposed prize.",["Do not pay a claim fee or connect your wallet through the message.","Do not disclose recovery phrases or private keys."],["Find the organiser's official channel independently and verify the promotion.","Check whether the giveaway is documented on the organiser's established website."],["If you approved a wallet transaction, review it using the official wallet and seek reputable wallet-provider guidance.","If you paid, contact the payment provider promptly."],["Unexpected prizes deserve independent verification.","Never sign a transaction you do not understand."],"A public post or channel announcement does not prove a giveaway is genuine."],
  ["MSG-TG-005","Telegram account recovery scam","messaging",["Telegram"],"fake account recovery service","high",["telegram recovery expert wants payment","someone says they can restore my telegram account for a fee","telegram hacker can recover my account"],"People claiming they can recover accounts for an advance fee may be attempting a second fraud against someone already locked out.",["Do not share login codes, passwords or recovery email access.","Do not pay an unsolicited recovery agent."],["Use Telegram's official login and recovery flow.","Secure the phone number and email account used for recovery."],["If you paid, contact your payment provider promptly.","If you shared a code, review and terminate unknown sessions where possible."],["Use only official account recovery channels.","Be wary of guaranteed recovery claims."],"No third-party stranger can guarantee account recovery; protect the credentials that control the account."],
  ["MSG-TG-006","Telegram fake job recruiter","messaging",["Telegram","WhatsApp"],"recruitment impersonation","high",["telegram recruiter asks registration fee","job offer on telegram requires payment","they want me to pay for training before starting"],"Fraudulent recruiters may collect fees or personal information through messaging apps while impersonating employers.",["Do not pay recruitment or interview fees to an unverified recruiter.","Do not send identity or bank documents prematurely."],["Find the vacancy on the employer's official careers page.","Contact the employer using independently verified details."],["Contact your bank if you paid.","If identity documents were shared, seek advice from the issuing authority and monitor for misuse."],["Verify the employer and recruiter independently.","Be cautious of unusually high pay and immediate offers."],"A real employer should be independently verifiable and should not rely on surprise messaging-app fees."],
  ["MSG-TG-007","Telegram malicious APK or app file","messaging",["Telegram","Android"],"malicious application distribution","high",["telegram sent me an apk file","someone says install this app from telegram","telegram group shares an app outside play store"],"An app shared by an unknown contact may contain spyware or other unwanted software, especially when installed outside trusted app stores.",["Do not install the file or grant accessibility, SMS or device-admin permissions.","Do not disable device protections to install it."],["Use the official app store and check the developer and permissions.","If already installed, avoid using banking apps on the device until it has been assessed; seek trusted technical support."],["Contact your bank if financial accounts may have been exposed.","Change important passwords from a separate trusted device after addressing the device risk."],["Keep device protections enabled.","Install apps only from trusted sources."],"A file shared in a group is not vetted merely because many people downloaded it."],
  ["MSG-TG-008","Telegram fake verification bot","messaging",["Telegram"],"credential harvesting bot","high",["telegram bot asks for my phone number and code","verification bot wants login otp","a bot says my account will be removed"],"A bot may imitate a verification process to collect phone numbers and login codes or direct users to phishing pages.",["Do not send login codes or passwords to bots.","Stop if the bot asks you to authenticate through an unfamiliar page."],["Check the bot's purpose and operator through independently verified official channels.","Review active sessions and privacy settings in Telegram."],["If you sent a login code, terminate unknown sessions and change Two-Step Verification credentials."],["Treat unsolicited verification bots as suspicious.","Do not trust a bot based on its name or logo."],"Bots are automated accounts, not proof of an official platform security process."],
  ["MSG-TG-009","Telegram message from a compromised friend","messaging",["Telegram"],"compromised-contact fraud","high",["telegram friend suddenly asks for urgent money","my friend's telegram is asking for a loan","known contact sent unusual payment request"],"A genuine contact account may be compromised, or an impostor may be using a copied identity.",["Do not transfer money or share codes yet.","Verify through a separate, previously trusted channel."],["Call the person's saved number or contact them through another established account.","Confirm the reason, amount and recipient independently."],["Contact your bank promptly if you paid and preserve the conversation."],["Agree on a verification habit for unusual requests.","Treat urgency and secrecy as warning signs."],"A familiar account is not conclusive proof that the person is controlling it."],
  ["MSG-TG-010","Telegram fake channel or news link","messaging",["Telegram"],"phishing and misinformation","caution",["telegram channel link asks me to login","message says read breaking news through this link","telegram post sends me to a sign in page"],"A channel post can contain misleading claims or a link to a fake sign-in page.",["Do not enter account credentials on a page opened from an unexpected post.","Avoid forwarding unverified claims."],["Open the service directly and check whether the content is available there.","Compare important claims with reliable independent sources."],["If credentials were entered, change them through the official service and review sessions."],["Check the source, date and corroboration before sharing.","Treat unfamiliar links as untrusted."],"Popularity and reposts do not establish that a channel or its links are trustworthy."],
  ["MSG-IMP-001","WhatsApp family emergency impersonation","messaging",["WhatsApp","SMS"],"family emergency impersonation","high",["someone says my child is in trouble and needs money","message claims my relative had an accident and needs urgent transfer","stranger says family member is detained"],"An emergency story may be used to create panic and prevent verification. The claim may be genuine or fraudulent; verify it before paying.",["Pause and do not transfer money based only on the message.","Call the relative or another trusted family member using a saved number."],["Contact the institution or person named in the story through independently found details.","Ask another trusted person to help verify the situation."],["Contact your bank immediately if you transferred money."],["Agree on a family emergency verification process.","Treat secrecy and extreme urgency as reasons to pause."],"Emotional urgency should not replace independent confirmation."],
  ["MSG-IMP-002","WhatsApp cloned profile asking for money","messaging",["WhatsApp"],"profile impersonation","high",["someone copied my profile photo to ask friends for money","fake whatsapp account uses my picture","people say my photo is requesting transfers"],"A copied photo and display name can be used to impersonate someone without accessing their actual account.",["Warn close contacts through your real account or another trusted channel.","Ask recipients not to send money or codes to the unfamiliar number."],["Report the impersonating account through WhatsApp.","Share the suspicious number and message with affected contacts without spreading unverified claims."],["If anyone paid, advise them to contact their bank promptly and preserve evidence."],["Limit public exposure of personal details where practical.","Encourage contacts to verify unusual requests by calling a saved number."],"A copied profile photo does not mean the original account was hacked."],
  ["MSG-IMP-003","Boss or manager impersonation message","messaging",["WhatsApp","SMS","Email"],"executive impersonation","high",["my boss texted from a new number asking for urgent payment","manager says buy gift cards secretly","director requests confidential transfer on whatsapp"],"A fraudster may impersonate a manager or executive to bypass normal payment approval and verification.",["Do not make the payment or buy vouchers yet.","Verify the instruction with the manager using a known work number or approved channel."],["Follow the organisation's normal procurement and payment approval process.","Ask a second authorised person to review unusual or confidential payment requests."],["Contact your finance team and bank immediately if payment was made.","Preserve messages and transaction details."],["Use dual approval for unusual payments.","Never let secrecy override established controls."],"A familiar title or writing style is not authentication of a payment instruction."],
  ["MSG-IMP-004","Fake customer support on social media","messaging",["WhatsApp","Instagram","Facebook"],"customer support impersonation","high",["support agent replied to my complaint in dm","someone says they can fix my bank issue if I send otp","social media support asks for my password"],"Scammers monitor public complaints and impersonate support staff to obtain credentials or fees.",["Do not send OTPs, passwords, PINs or full card details.","Do not install remote-access software at their request."],["Open the company's verified app or website independently.","Contact support through the contact route published there."],["If credentials were shared, secure the account and contact the provider promptly."],["Do not post account details publicly when seeking help.","Verify support accounts independently."],"A quick reply to a public complaint does not prove the responder represents the company."],
  ["MSG-IMP-005","Romance contact requests emergency funds","messaging",["WhatsApp","Telegram","Social media"],"romance and relationship fraud","high",["online partner says they are stranded and needs money","someone I met online asks for emergency transfer","romantic contact needs travel or medical fee"],"A person may build emotional trust before inventing an emergency or requesting money. The identity and story may be difficult to verify online.",["Do not send money, gift cards or cryptocurrency under pressure.","Do not share identity documents or intimate material."],["Verify identity and claims independently; be cautious if they avoid live, consistent verification.","Discuss the request with someone you trust outside the relationship."],["Contact your bank promptly if you paid.","Preserve messages and report the account to the platform."],["Keep financial boundaries with online contacts.","Be cautious of repeated emergencies, secrecy and requests to move platforms."],"Emotional connection is not financial verification."],
  ["MSG-IMP-006","Fake police or government officer message","messaging",["WhatsApp","SMS","Email"],"authority impersonation","high",["someone says police will arrest me unless I pay","government officer asks for fine through personal account","message threatens arrest unless I send money"],"An impostor may use fear of authorities to demand money or personal information.",["Do not pay through a personal account or wallet supplied in the message.","Do not share passwords, OTPs or identity documents in the chat."],["Verify the claim by contacting the relevant agency through an independently located official channel.","If you feel threatened, seek help from a trusted person or qualified legal support."],["Contact your bank if you paid and preserve the messages."],["Treat threats and immediate payment demands cautiously.","Use official agency contact details, not sender-provided numbers."],"A message claiming official authority does not authenticate the sender or payment demand."],
  ["MSG-IMP-007","Fake bank social media recovery agent","messaging",["Facebook","Instagram","X","WhatsApp"],"bank support impersonation","high",["bank recovery agent dm says unlock my account","someone on facebook says they work for my bank","support asks me to send card details in private message"],"Fraudsters may impersonate bank support and exploit public posts about account problems.",["Do not disclose card PINs, OTPs, passwords or full card details.","Do not pay an agent to unlock an account."],["Use your bank's official app, card number or branch to reach support.","Report the impersonating profile to the platform."],["Contact your bank immediately if you shared credentials or payment details."],["Avoid posting sensitive account problems publicly.","Use contact information from official bank materials."],"A social-media profile claiming to work for a bank is not an authenticated bank channel."],
  ["MSG-REC-001","Recover a WhatsApp account after sharing a code","messaging",["WhatsApp","SMS"],"account takeover recovery","high",["I gave someone my whatsapp verification code","I shared my whatsapp otp and got logged out","someone used my whatsapp code"],"Sharing the registration code may allow another person to register your number. Act quickly to regain control and limit harm.",["Open the official WhatsApp app and register your number again; enter the code yourself.","Do not share any new code or recovery PIN."],["After access returns, inspect Linked devices and remove unknown sessions.","Enable two-step verification and secure the associated email account."],["Warn contacts through another channel about possible fraudulent messages.","If your SIM stopped working, contact your mobile operator immediately."],["Keep registration codes private.","Never use third-party account recovery agents."],"Use the official recovery flow; do not trust strangers who promise instant account restoration."],
  ["MSG-REC-002","Recover after a Telegram login code was shared","messaging",["Telegram","SMS"],"account takeover recovery","high",["I sent my telegram login code to someone","telegram account logged out after sharing code","someone used my telegram otp"],"A shared login code may allow an unauthorised session. Secure the account and terminate sessions you do not recognise.",["If you still have access, open Telegram Settings → Devices and terminate unfamiliar sessions.","Enable or update Two-Step Verification."],["Secure the email and phone number used for account recovery.","Use Telegram's official login and recovery process if you are locked out."],["Warn contacts through another channel if messages may have been sent from your account."],["Never share Telegram login codes.","Review active sessions periodically."],"A login code can authorise a new session; treat it as a secret."],
  ["MSG-LINK-001","Check a shortened link in a message","messaging",["WhatsApp","SMS","Email"],"shortened-link phishing","caution",["message has bitly link is it safe","someone sent tinyurl link for bank verification","short link hides where it goes"],"A shortened link hides its final destination and may redirect through several websites. The short format alone does not prove maliciousness.",["Do not open an unexpected shortened link, especially if it asks for login or payment.","Ask the sender what the link is for using a separate trusted channel."],["Navigate to the claimed organisation independently instead of using the short link.","If you must assess a link, use reputable link-analysis services without entering credentials or private data."],["If credentials were entered after opening it, change them through the official service."],["Treat unexpected shortened links like unknown links.","Do not enter sensitive information on pages reached from unsolicited messages."],"A shortened link conceals the destination; verify the destination before trusting it."],
  ["MSG-LINK-002","Message contains a QR code to sign in","messaging",["WhatsApp","SMS","Email"],"QR phishing","high",["whatsapp message says scan qr to secure account","qr code asks me to link my account","someone sent qr code for verification"],"A QR code may open a phishing page or authorise a device-linking action if scanned and approved.",["Do not scan unexpected codes to verify or secure an account.","Never approve a device-linking prompt you did not initiate."],["Open the official service directly and review linked devices or active sessions.","Verify the sender and purpose through a separate channel."],["If you approved an unfamiliar linked device, remove it immediately and secure the account."],["Treat QR codes as links, not as proof of authenticity.","Only link devices from a process you initiated."],"A QR code can initiate an account-linking flow; only approve sessions you recognise."],
  ["MSG-LINK-003","Fake cloud document shared in chat","messaging",["WhatsApp","Telegram","Email"],"cloud document phishing","caution",["friend shared google document asking me to sign in","chat link says view secure document","shared file link requests my email password"],"A shared-document link may imitate a cloud service to collect credentials or deliver an unsafe file.",["Do not sign in through the unexpected link or download an unknown file.","Confirm with the sender through a separate channel that they shared it."],["Open the cloud service directly and check its shared-with-me area.","Avoid enabling macros, scripts or active content in unexpected documents."],["If you entered a password, change it through the official service and review active sessions."],["Use official cloud apps for shared files.","Be cautious of unexpected sign-in prompts."],"A familiar cloud logo or document preview does not prove the file or link is genuine."],
  ["MSG-LINK-004","Fake account warning with countdown","messaging",["WhatsApp","SMS","Email"],"urgent account phishing","high",["message says account deleted in 10 minutes unless click","warning says verify immediately or lose account","countdown link threatens account suspension"],"A countdown or threat of immediate account closure can pressure people into visiting a fake login page.",["Do not click the countdown link or enter credentials.","Open the service independently to check account status."],["Check official notifications inside the app or account.","Contact the provider through independently verified support if a real issue appears."],["If credentials were entered, change them through the official service and revoke unknown sessions."],["Do not let countdowns replace verification.","Keep recovery details and multi-factor authentication current."],"A deadline in a message is not proof of an account problem."],
  ["MSG-LINK-005","Unexpected message asks to enable notifications","messaging",["Browser","SMS","WhatsApp"],"browser notification abuse","caution",["website asks allow notifications to claim prize","I clicked allow on a strange website","phone keeps showing popups after website permission"],"A website notification permission can be abused to send misleading alerts and links. It does not necessarily mean malware was installed.",["Do not tap the popups or follow their links.","Revoke notification permission for the unfamiliar site in your browser settings."],["Review browser site permissions and remove unknown notification access.","Close suspicious tabs and avoid installing suggested cleaner or security apps from popups."],["If you installed an app or entered credentials, take the relevant account-security steps and seek trusted technical help."],["Allow notifications only for sites you trust and recognise.","Ignore popups claiming your device is infected."],"Browser notification spam is not itself proof of device infection; remove the unwanted site permission."],

  ["FIN-BANK-001","Fake transfer receipt or payment screenshot","financial",["Banking","WhatsApp","Marketplace"],"forged payment evidence","high",["buyer sent fake transfer receipt","customer shows payment screenshot but money is not in my account","someone says transfer is pending and wants goods released"],"A screenshot or receipt can be edited or refer to a failed, reversed or pending transfer. It is not proof that funds have arrived.",["Do not release goods or provide a refund based on a screenshot.","Check the receiving account's transaction history and available balance."],["Confirm the exact amount and sender in your own bank records.","Contact the bank through its official channel if the transaction status is unclear."],["If goods were released, preserve the chat, receipt and delivery evidence and report suspected fraud."],["Wait for confirmed funds in your own account.","Never use a sender-provided link or phone number to verify payment."],"Only your own account record confirms receipt; screenshots are not settlement."],
  ["FIN-BANK-002","Bank impersonation call asking for OTP or PIN","financial",["Banking","Phone","SMS"],"bank staff impersonation","high",["caller says they are from my bank and asks for otp","bank agent wants my card pin to reverse a debit","someone called claiming my account will be blocked unless I share code"],"A caller can spoof caller ID or know some personal details. Banks should not need you to disclose your PIN, password or OTP to prove your identity.",["End the call and do not disclose codes, PINs or passwords.","Call the bank using the number on your card or official app."],["Ask the bank to confirm whether there is a genuine alert or case.","Review recent transactions and secure the account if anything was disclosed."],["Tell the bank exactly what information you shared and request urgent protective action."],["Never trust incoming caller ID alone.","Use independently verified bank contact details."],"A caller's claimed role does not authenticate them; never disclose account secrets."],
  ["FIN-BANK-003","Unexpected bank app or USSD debit request","financial",["Banking","USSD","Mobile"],"unauthorised transaction approval","high",["phone asks me to dial a code to reverse money","someone sent ussd code to cancel a debit","bank support says approve a prompt to stop fraud"],"A USSD code, app prompt or transaction approval may authorise a payment or account change rather than cancel one.",["Do not dial a code or approve a prompt supplied by an unsolicited caller.","Contact your bank independently."],["Read every transaction prompt carefully and stop if the purpose or recipient is unfamiliar.","Ask the bank to confirm the correct procedure for disputing a transaction."],["Report any approved unauthorised transaction immediately and request a dispute or recall where available."],["Never share USSD session details or approve unexpected prompts.","Use official bank instructions."],"A code described as a cancellation step may actually authorise a transaction."],
  ["FIN-BANK-004","Suspected SIM swap affecting banking access","financial",["Banking","Mobile network","SMS"],"SIM swap and account takeover","high",["my sim suddenly stopped working and bank otp stopped","someone replaced my sim without permission","my phone lost network and money is moving from my bank"],"An unexplained loss of mobile service can have several causes, but if paired with missing banking alerts or suspicious transactions it needs urgent investigation.",["Contact your mobile operator through an official route and report a possible SIM swap.","Contact your bank through its official app, branch or known number."],["Ask the operator to secure the line and investigate SIM replacement or porting.","Ask the bank to restrict risky transactions and review recent account activity."],["Change exposed credentials from a trusted device and preserve all alerts and case references."],["Protect SIM registration details and account recovery channels.","Use app-based authentication where supported."],"Secure the phone number and bank account together when a SIM takeover is suspected."],
  ["FIN-BANK-005","ATM card trapping or suspicious ATM assistance","financial",["ATM","Banking"],"ATM card theft and PIN capture","high",["atm swallowed my card and stranger offered to help","someone at atm says enter pin again to release card","card got stuck and a person wants to call a number for me"],"A trapped card or unsolicited helper may be used to observe a PIN or steal the card. A genuine machine fault is also possible.",["Do not accept help from strangers or disclose your PIN.","Use the bank's official ATM support number or enter the branch if available."],["If the card is not returned, block or freeze it using the official bank channel.","Check transactions and request a replacement card."],["Report unauthorised withdrawals immediately and preserve the ATM location and time."],["Shield the keypad and avoid assistance from strangers.","Use ATMs in secure, staffed locations where possible."],"Treat a retained card as exposed until the bank confirms it is secure."],
  ["FIN-BANK-006","POS agent requests PIN or extra transaction","financial",["POS","Banking"],"POS transaction abuse","high",["pos agent asks me to tell my pin","merchant says first payment failed but my account was debited","pos operator wants to try another amount after debit"],"A merchant should not ask you to disclose your PIN. Repeating a transaction after a debit may create duplicate charges.",["Never tell the agent your PIN; enter it privately yourself.","Do not repeat a payment until you check the first transaction status."],["Check your bank alert and transaction history.","Ask for a receipt and contact your bank through an official channel if the debit is unclear."],["Raise a dispute with the bank and preserve receipts, merchant details and timestamps."],["Shield your PIN and confirm the amount before approving.","Keep transaction receipts until settlement is clear."],"A failed-looking terminal message does not prove the account was not debited."],
  ["FIN-BANK-007","Payment reversal scam after a sale","financial",["Banking","POS","Marketplace"],"false reversal claim","high",["buyer says transfer will reverse unless I refund now","someone claims bank sent excess money and wants refund","customer says payment is pending and asks me to send it back"],"A fraudster may invent an overpayment or reversal to pressure a seller into sending money before the original transaction is confirmed.",["Do not refund or send a separate transfer based on a message or screenshot.","Check your own bank account and transaction status."],["Contact your bank using official details if a genuine reversal or duplicate credit appears.","Keep the item or service on hold until payment is confirmed."],["If you sent a refund, contact your bank promptly and preserve all transaction references."],["Refund only verified settled transactions through a traceable process.","Never return money to a different account without bank guidance."],"Do not create a second payment to resolve an unverified first payment."],
  ["FIN-BANK-008","Fake bank account upgrade or KYC link","financial",["Banking","SMS","Email"],"bank credential phishing","high",["bank text says update bvn through link","message asks me to verify bvn or nin to avoid account restriction","bank email asks for card details to complete kyc"],"Fraudulent KYC messages imitate banks or regulators to collect identity and banking details.",["Do not enter BVN, NIN, card details, PIN or OTP through the message link.","Open your bank app or visit a verified branch to check requirements."],["Confirm any KYC request through the bank's official contact route.","Report suspicious messages to the bank and messaging provider."],["Contact your bank immediately if sensitive information was entered and follow its identity-protection advice."],["Use official apps and branches for identity updates.","Treat urgent links and threats as unverified."],"A real KYC requirement should be confirmable without using an unsolicited link."],
  ["FIN-BANK-009","Fake loan app or predatory loan offer","financial",["Android","Banking","SMS"],"loan app fraud and data misuse","high",["loan app demands access to all my contacts","instant loan app asks for upfront fee","loan app threatens to message my contacts"],"Untrustworthy loan apps may misuse contact, photo or device permissions and use harassment or hidden fees.",["Do not pay an unverified advance fee or share OTPs.","Do not grant unnecessary contacts, SMS or accessibility permissions."],["Check the lender's identity, terms and regulatory status independently before borrowing.","Review app permissions and use official app-store sources."],["If threatened, preserve evidence, revoke unnecessary permissions and report to the relevant platform or authority; contact your bank if payment details were exposed."],["Read total repayment costs and privacy terms.","Avoid lenders that demand broad access or threaten contacts."],"A loan app's access to your contacts is not a legitimate substitute for fair lending checks."],
  ["FIN-BANK-010","Investment platform promises guaranteed returns","financial",["Investment","WhatsApp","Telegram","Banking"],"investment fraud","high",["investment group guarantees daily returns","platform says double my money in a week","they show profits but demand more deposit to withdraw"],"Guaranteed high returns, fabricated dashboards and escalating withdrawal fees are common investment-fraud warning signs.",["Do not deposit more money to unlock a withdrawal.","Do not borrow or recruit others to recover displayed profits."],["Verify the company and offering with the relevant financial regulator independently.","Check whether the platform's legal entity, custody arrangements and risks are transparent."],["Contact your bank or payment provider promptly if you paid and preserve wallet addresses, chats and receipts.","Beware of recovery agents demanding another fee."],["Diversify and understand the product before investing.","Do not rely on testimonials, screenshots or guaranteed returns."],"A displayed balance is not proof that funds exist or can be withdrawn."],
  ["FIN-BANK-011","Ponzi or referral investment scheme","financial",["Investment","Social media","Banking"],"Ponzi and pyramid scheme","high",["they pay old members with new members money","investment requires recruiting people to earn","scheme promises fixed returns for bringing friends"],"A scheme dependent on new deposits or recruitment may collapse when new money slows, leaving later participants with losses.",["Do not recruit others or add funds while claims are unverified.","Do not take loans to join."],["Ask how returns are generated and independently verify licensing and audited financial information.","Be cautious if the business model depends mainly on recruitment."],["Preserve payment records and communications; contact your bank promptly about recent transfers."],["Avoid guaranteed returns and opaque business models.","Do not treat early payouts as proof of sustainability."],"Early payouts can be funded by later participants rather than real profits."],
  ["FIN-BANK-012","Fake cryptocurrency recovery or tracing agent","financial",["Crypto","Social media","WhatsApp"],"recovery fraud","high",["crypto recovery expert asks for upfront fee","someone says they can trace and return stolen crypto","agent wants my seed phrase to recover wallet"],"People who have lost funds may be targeted again by fake investigators or recovery agents demanding fees or wallet secrets.",["Do not pay an advance recovery fee or share a seed phrase or private key.","Do not install remote-access tools for the agent."],["Preserve transaction hashes, wallet addresses and messages.","Contact the exchange or wallet provider through independently verified support and report the incident to appropriate authorities."],["Secure remaining assets and accounts; be cautious of anyone guaranteeing recovery."],["Keep wallet recovery phrases private and offline.","Use only verifiable professional and official reporting channels."],"No stranger can guarantee reversal of an irreversible crypto transfer."],
  ["FIN-BANK-013","Fake online payment gateway or checkout page","financial",["Shopping","Banking","Browser"],"payment-page phishing","high",["checkout page looks like my bank but url is strange","seller sent payment link asking for card pin","online store asks for otp twice"],"A fake checkout may capture card details or credentials. A genuine payment page should be reached through a trusted merchant and payment flow.",["Stop if the domain or payment request looks unexpected.","Never enter your card PIN or banking password into a merchant page."],["Reach the merchant independently and confirm its payment provider.","Check the exact amount and recipient before approving any bank prompt."],["Contact your bank immediately if card details or OTPs were disclosed; freeze or replace the card if advised."],["Use trusted merchants and secure payment methods.","Do not follow payment links from unknown sellers."],"A familiar logo does not authenticate the payment domain."],
  ["FIN-BANK-014","Fake refund or cashback requiring a fee","financial",["Banking","Shopping","SMS"],"refund fee scam","high",["they say pay fee to receive my refund","cashback agent asks for otp to credit me","refund link wants my card pin"],"A refund should not require disclosure of a PIN or OTP to an unsolicited agent. Fees and links may be used to steal money or credentials.",["Do not pay a fee or disclose codes to receive a supposed refund.","Check the original merchant order and payment record directly."],["Contact the merchant through its official app or website.","Ask your bank how to dispute a genuine missing refund."],["Contact your bank promptly if you paid or disclosed card details."],["Track refunds through the original payment channel.","Ignore unsolicited refund agents."],"Verify a refund with the merchant and bank, not with a stranger offering to process it."],
  ["FIN-BANK-015","Fake charity or emergency donation appeal","financial",["Social media","WhatsApp","Banking"],"charity impersonation","caution",["fundraiser asks me to donate to a personal account","viral emergency appeal has no verifiable organisation","someone claims to collect donations for a hospital"],"Fraudulent appeals may exploit real suffering or use copied images and stories to divert donations.",["Pause before transferring money to an unfamiliar personal account.","Do not share banking credentials or identity documents."],["Verify the beneficiary and organiser independently.","Where possible, donate through an established organisation's official channel."],["If you donated to an impersonator, contact your bank promptly and preserve the appeal."],["Check the source, beneficiary and use of funds.","Do not let emotional urgency replace verification."],"A moving story does not verify who receives the donation."],
  ["FIN-BANK-016","Fake insurance or pension payment demand","financial",["Insurance","Pension","SMS","Email"],"financial services impersonation","high",["agent says pay extra to release insurance claim","pension office asks for processing fee through personal account","message says policy will lapse unless I send money now"],"An impostor may use a real insurer or pension provider's name to demand an urgent fee or personal details.",["Do not pay into a personal account based on an unsolicited message.","Do not share OTPs, PINs or full identity documents in chat."],["Contact the provider using a number or portal from your existing policy documents.","Confirm the claim status, fees and beneficiary details independently."],["Contact your bank if you paid and preserve the message and receipt."],["Keep policy and pension records secure.","Verify agents and payment instructions independently."],"A provider's name in a message does not verify the payment destination."],
  ["FIN-BANK-017","Fake bank transfer reversal or recall agent","financial",["Banking","WhatsApp","Phone"],"bank staff impersonation","high",["agent says pay to reverse a transfer","bank staff asks for fee to recall money","someone promises to reverse transfer if I share otp"],"A scammer may impersonate bank staff and demand a fee or code to reverse a transfer. A bank dispute should be initiated through official channels.",["Do not pay the agent or share any code.","Contact your bank directly and report the transaction as soon as possible."],["Request the bank's formal dispute, recall or fraud-reporting process.","Keep the transaction reference and all communications."],["If you paid the agent, report that payment separately to your bank."],["Use only official bank channels for disputes.","Be wary of guaranteed reversal promises."],"Only the financial institutions involved can advise on available recall procedures; no agent can guarantee reversal."],
  ["FIN-BANK-018","Card details stolen after online purchase","financial",["Banking","Shopping","Browser"],"payment card compromise","high",["I entered my card details on a suspicious shop","unknown online card transaction appeared after shopping","website asked for my card cvv and now money is missing"],"An untrusted checkout or compromised merchant may expose card details. Unrecognised transactions require prompt action.",["Freeze or lock the card using your bank's official app if available.","Contact the bank immediately through an official number."],["Dispute unauthorised transactions and ask whether the card should be blocked and replaced.","Change any reused account password from a trusted device."],["Preserve order records, merchant URL and bank notifications; monitor the account for further activity."],["Use trusted merchants and virtual or limited-use cards where available.","Avoid saving card details on unfamiliar sites."],"Act quickly with the card issuer; deleting the shopping app does not secure exposed card details."],
  ["FIN-BANK-019","Bank account mule or receive-and-forward request","financial",["Banking","Job offer","Social media"],"money mule recruitment","high",["job asks me to receive money and send it elsewhere","someone wants to use my bank account for transfers","they offer commission to move money through my account"],"Allowing others to move funds through your account can expose you to fraud investigations, frozen funds and legal risk.",["Do not accept or forward unexplained funds.","Do not share account access, cards, PINs or online banking credentials."],["Ask for a verifiable employer and legitimate written job duties.","Contact your bank if an unexpected deposit appears and follow its instructions; do not return it to a different account yourself."],["Preserve messages and transaction records and seek qualified legal advice if funds have already moved."],["Never rent or lend your bank account.","Treat easy commission for moving money as a serious warning sign."],"Your account remains accountable for transactions made through it, even if someone else directed them."],
  ["FIN-BANK-020","Fake bank security app or remote access request","financial",["Banking","Android","Phone"],"remote access and malware fraud","high",["bank support tells me to install an app to secure my account","caller wants remote access to fix bank app","they ask me to share screen while opening banking app"],"Remote access or screen sharing can expose account information and enable unauthorised actions, especially when initiated by an unsolicited caller.",["Do not install remote-access apps or share your screen with the caller.","End the interaction and contact your bank through an official route."],["If an app was installed, disconnect the session and seek trusted device-security help.","Review banking activity from a separate trusted device and contact the bank."],["Ask the bank to secure the account and report any transactions; change credentials from a clean device after the device is assessed."],["Only use support sessions you initiated and independently verified.","Never share screen access while using banking or payment apps."],"A request to install a security app is not proof the caller is legitimate."],
  ["MKT-001","Fake online marketplace seller","financial",["Marketplace","WhatsApp","Facebook"],"fake seller and advance payment","high",["seller asks me to pay outside the marketplace","online seller wants transfer before I can order","marketplace vendor says pay into personal account"],"A seller may move a buyer away from the platform's protections, then disappear after receiving payment.","Do not pay through an unrelated account or link.","Check seller history, listing consistency and platform payment rules.","If you paid, contact your bank or payment provider promptly and report the seller to the marketplace.","Use protected checkout where available and keep communication on-platform.","A low price or convincing profile does not verify a seller."],
  ["MKT-002","Fake marketplace buyer payment proof","financial",["Marketplace","WhatsApp","Banking"],"buyer payment impersonation","high",["buyer sent payment screenshot but no alert","buyer says payment is pending and wants me to ship","customer sent fake transfer proof"],"A buyer may use an edited receipt or false payment notification to obtain goods before funds arrive.","Do not release the item based on a screenshot.","Confirm settled funds in your own account and follow the marketplace's seller process.","If goods were sent, preserve chats, tracking and payment evidence and report promptly.","Wait for confirmed payment before dispatch.","A payment screenshot is not proof of cleared funds."],
  ["MKT-003","Fake delivery agent requests extra fee","financial",["Marketplace","SMS","WhatsApp"],"delivery impersonation","high",["delivery rider asks me to pay extra release fee","courier wants a new payment before bringing my order","delivery agent sends link for parcel clearance"],"An impostor may pose as a courier or delivery rider to collect an extra fee or card details.","Do not pay through an unexpected link or personal account.","Check the order in the merchant's official app and contact the courier using order details.","Contact your bank if you paid or entered card information.","Verify delivery charges in the original order and official tracking page.","A delivery uniform, logo or tracking screenshot can be copied."],
  ["MKT-004","Fake escrow or middleman service","financial",["Marketplace","Social media","WhatsApp"],"fake escrow service","high",["seller says use their trusted escrow agent","buyer sends me to a middleman to hold payment","escrow website asks me to pay a release fee"],"A fake escrow service may imitate a neutral intermediary while directing both parties' money to a fraudster.","Do not send money or goods until the escrow provider is independently verified.","Check the provider's legal identity and platform endorsement through official marketplace information.","If funds were sent, contact the bank or payment provider promptly and preserve the transaction trail.","Use only escrow built into a marketplace or a provider independently verified by both parties.","A person recommended by the buyer or seller is not automatically neutral."],
  ["MKT-005","Marketplace seller asks to move chat off-platform","financial",["Marketplace","WhatsApp","Telegram"],"platform protection bypass","caution",["seller wants to continue on whatsapp and pay directly","buyer asks me to leave marketplace chat","vendor says platform fees mean I should transfer directly"],"Moving a transaction off-platform can remove dispute records and payment protections and make impersonation easier.","Keep the transaction and payment within the marketplace where possible.","Review the platform's buyer and seller protection rules before agreeing.","If you already paid, report the account and contact your payment provider.","Keep records on-platform and avoid external payment links.","A request to bypass platform safeguards is a reason to pause."],
  ["MKT-006","Fake marketplace refund agent","financial",["Marketplace","WhatsApp","Email"],"refund impersonation","high",["marketplace refund agent asks for my otp","seller says support needs my card pin to refund","someone says scan qr code to receive marketplace refund"],"A fraudster may impersonate marketplace support and use a refund claim to capture credentials or authorise a payment.","Do not share OTPs, PINs or passwords to receive a refund.","Open the marketplace app directly and check the order's refund status.","Contact your bank if credentials or card details were disclosed.","Use only the refund flow inside the official marketplace account.","A refund agent should not need your account security codes."],
  ["MKT-007","Fake buyer overpayment and refund request","financial",["Marketplace","Banking"],"overpayment refund scam","high",["buyer overpaid and wants me to return the difference","customer says send excess payment back to another account","buyer asks refund before transfer clears"],"A buyer may claim to have overpaid using a forged receipt or a payment that can later be reversed.","Do not send a separate refund or release goods yet.","Verify the funds and transaction status directly with your bank.","If you refunded money, contact your bank promptly and preserve all evidence.","Refund only confirmed settled payments through the original traceable channel.","Never return an alleged overpayment to a different account based on a message."],
  ["MKT-008","Fake marketplace job or seller verification fee","financial",["Marketplace","Social media","Email"],"advance-fee marketplace fraud","high",["marketplace asks me to pay to activate seller account","online selling job requires registration deposit","agent says pay verification fee to receive orders"],"Fraudsters may pose as marketplace staff or recruiters and demand fees before providing access to selling or earning opportunities.","Do not pay an unsolicited activation or verification fee.","Check seller onboarding and job details through the marketplace's official website or app.","Contact your bank if you paid and report the account to the platform.","Verify fees and eligibility through published official terms.","An agent's claim of special access does not establish legitimacy."],
  ["ID-001","Identity theft after BVN or NIN exposure","financial",["Identity","Banking","Nigeria"],"identity information misuse","high",["I shared my bvn with a stranger","someone has my nin and date of birth","I sent my identity details to a suspicious link"],"Exposed identity information may be misused in impersonation or attempted account opening, though exposure alone does not prove misuse.","Stop sharing additional information and secure any account credentials also exposed.","Contact your bank and the relevant identity authority through official channels for protective guidance.","Preserve the message, website and details of what was disclosed; report suspected misuse promptly.","Share identity details only when the recipient and purpose are verified.","Treat BVN, NIN and identity documents as sensitive; never pair them with OTPs or PINs."],
  ["ID-002","Someone opened an account using my identity","financial",["Identity","Banking","Telecom"],"identity fraud","high",["loan account was opened in my name","I received a bank account alert for an account I did not open","someone used my identity to register a SIM"],"An unfamiliar account or service registered in your name may indicate identity misuse and should be challenged through the provider's official process.","Do not communicate through contact details in an unexpected notice.","Contact the bank, lender or mobile operator using independently verified details and dispute the registration.","Request a case reference, preserve notices and report suspected identity fraud to the appropriate authority.","Protect identity documents and monitor important financial and telecom accounts.","An unfamiliar account is a reason to investigate promptly, not to pay an agent to close it."],
  ["ID-003","Lost or stolen identity document","financial",["Identity","Government","Banking"],"document misuse risk","caution",["my nin slip or id card was stolen","I lost my passport and fear identity fraud","someone picked up my identity card"],"A lost identity document may be used for impersonation, depending on the information it contains and the controls of the service involved.","Record what was lost and when; avoid posting document images publicly.","Follow the issuing authority's official lost-document or replacement process.","If misuse appears, notify affected banks or providers and preserve evidence.","Store scans securely and share copies only for a verified purpose.","A lost document does not prove fraud occurred, but prompt reporting can reduce risk."],
  ["ID-004","Impersonation using my name and photos","messaging",["Social media","WhatsApp","Instagram","Facebook"],"identity impersonation","high",["someone created a fake account with my pictures","a person is using my name to ask friends for money","fake profile is pretending to be me"],"A copied profile may deceive contacts even when the original account remains secure.","Warn contacts through your genuine account or another trusted channel.","Report the fake profile using the platform's impersonation reporting process.","If anyone paid, ask them to contact their bank promptly and preserve evidence.","Limit public personal information and review account privacy settings.","A fake profile and a hacked original account are different problems; check both separately."],
  ["SOC-001","Social media account takeover warning","messaging",["Instagram","Facebook","TikTok","X"],"social account compromise","high",["my social media account was logged in from another country","someone changed my instagram email","I cannot log in and my profile is posting scam links"],"Unexpected security changes or posts may indicate account compromise, but first verify the alert through the platform directly.","Open the official app or type the platform address yourself; do not use alert links.","Use the platform's official compromised-account recovery flow and secure the associated email account.","Warn contacts not to trust recent unusual messages and report financial or identity misuse.","Use a unique password, multi-factor authentication and secure recovery email.","Secure the email account as well as the social profile."],
  ["SOC-002","Fake social media copyright or suspension notice","messaging",["Instagram","Facebook","TikTok","Email"],"social platform phishing","high",["instagram says my account will be disabled unless I appeal","facebook copyright warning asks me to sign in through a link","social media support says verify account in a form"],"Fake enforcement notices use fear of suspension to collect credentials through imitation appeal forms.","Do not sign in through the notice link or submit identity documents to an unverified form.","Check account status and support inbox inside the official app.","If credentials were entered, change them through the official service and revoke unknown sessions.","Use in-app support and verify the exact domain before responding.","A threat of suspension in an email or DM is not proof of a real enforcement action."],
  ["SOC-003","Social media giveaway or verification scam","messaging",["Instagram","Facebook","TikTok","X"],"social account and payment fraud","high",["dm says I won a creator giveaway but must pay","social media verification agent asks for my password","someone promises blue tick if I send otp"],"Scammers may exploit giveaway excitement or verification ambitions to steal money and account access.","Do not pay an agent or share login codes, passwords or recovery links.","Check eligibility and verification options inside the platform's official settings or help centre.","If you shared credentials, recover the account and warn contacts about suspicious messages.","Use official platform processes and ignore guaranteed verification claims.","No third-party agent should need your password or one-time code."],
  ["SOC-004","Malicious social media app or browser extension","messaging",["Android","Browser","Social media"],"credential theft and malicious software","high",["app promises to show who viewed my profile","browser extension says it can recover deleted messages","social media tool asks me to log in outside the official app"],"Unofficial tools may collect credentials, browser data or session tokens while promising features the platform does not provide.","Do not install the tool or enter your social media password into it.","Remove untrusted extensions or apps and review permissions; use a trusted device for account recovery.","Change exposed passwords from a clean device and revoke unknown sessions; seek technical help if compromise persists.","Install only trusted apps and review requested permissions.","A tool promising hidden platform features may be a credential-harvesting trap."],
 ];
const EXTRA_SCENARIOS: CoachScenario[] = EXTRA_SCENARIO_ROWS.filter((row): row is ExtraScenarioRow => Array.isArray(row) && row.length === 13).map((row) => { const [id, title, category, platforms, threat, risk, phrases, summary, immediateActions, steps, ifAffected, prevention, lesson] = row; const asList = (value: string[] | string): string[] => Array.isArray(value) ? value : [value]; return { id, title, category, platforms: asList(platforms), threat, risk, phrases: asList(phrases), keywords: asList(phrases).flatMap((phrase) => phrase.toLowerCase().split(/\\s+/).filter((word) => word.length > 3)), summary, immediateActions: asList(immediateActions), steps: asList(steps), ifAffected: asList(ifAffected), prevention: asList(prevention), lesson }; });
COACH_SCENARIOS.push(...EXTRA_SCENARIOS);

const DEVICE_SCENARIOS: CoachScenario[] = [
  {
    id: "DEV-001", title: "Suspicious Android app installed outside the app store", category: "device",
    platforms: ["Android"], threat: "sideloaded malware", risk: "high",
    phrases: ["I installed an apk sent to me on whatsapp", "someone told me to install an app outside play store", "my phone installed an unknown apk file"],
    keywords: ["apk", "sideloaded app", "unknown app"],
    summary: "An APK from an unknown source may contain spyware or credential-stealing software. Installation alone does not prove compromise, but it deserves careful review.",
    immediateActions: ["Do not open the app again or enter passwords into it.", "Do not grant additional permissions or disable device protections."],
    steps: ["Record the app name and where it came from.", "Review Settings → Apps and check its permissions; use trusted technical help if it resists removal.", "Run the device's built-in security scan and install Android updates."],
    ifAffected: ["Use a separate trusted device to secure important accounts and review active sessions.", "Contact your bank promptly if financial apps or credentials may have been exposed."],
    prevention: ["Install apps from trusted stores and verify the developer.", "Treat unsolicited APK files and instructions to disable protections as high risk."],
    lesson: "An APK shared by a contact is not safe merely because the contact appears familiar."
  },
  {
    id: "DEV-002", title: "App requests excessive accessibility permissions", category: "device",
    platforms: ["Android"], threat: "accessibility abuse", risk: "high",
    phrases: ["an app wants accessibility permission for no reason", "unknown app can read my screen and click buttons", "phone app asks me to enable accessibility service"],
    keywords: ["accessibility permission", "screen control", "android service"],
    summary: "Accessibility access is powerful. A malicious app may use it to observe screen content or interact with other apps.",
    immediateActions: ["Do not enable the permission for an app whose purpose does not require it.", "If already enabled, stop using sensitive apps on the device while you review it."],
    steps: ["Open Android Accessibility settings and review enabled services.", "Turn off access for apps you do not recognise or cannot justify.", "Uninstall suspicious apps and update Android."],
    ifAffected: ["Change exposed passwords from a separate trusted device.", "Contact your bank if banking screens or approvals may have been observed."],
    prevention: ["Grant accessibility access only to trusted apps with a clear need.", "Review powerful permissions after installing or updating apps."],
    lesson: "Accessibility access can allow an app to observe or operate parts of your device; grant it sparingly."
  },
  {
    id: "DEV-003", title: "Unknown device administrator app", category: "device",
    platforms: ["Android"], threat: "device administrator abuse", risk: "high",
    phrases: ["an app has device administrator access that I did not allow", "I cannot uninstall an app on my android phone", "unknown app controls my phone settings"],
    keywords: ["device administrator", "cannot uninstall", "device control"],
    summary: "A suspicious app with device-administrator privileges may resist removal or enforce unwanted settings.",
    immediateActions: ["Do not enter banking credentials while the device is under suspicion.", "Avoid granting further permissions to the app."],
    steps: ["Review device-admin apps in Android security settings.", "Disable administrator access only for an app you have identified as untrusted, then remove it.", "Seek trusted technical support if controls are locked or the app returns."],
    ifAffected: ["Secure key accounts from a separate trusted device and review account sessions.", "Contact your mobile provider or bank if sensitive information may have been exposed."],
    prevention: ["Check an app's identity and purpose before granting administrator privileges.", "Do not follow unsolicited instructions to activate device management."],
    lesson: "Device administrator access gives an app elevated control and should be granted only when necessary."
  },
  {
    id: "DEV-004", title: "Possible spyware or stalkerware on a phone", category: "device",
    platforms: ["Android", "iPhone"], threat: "spyware and privacy invasion", risk: "high",
    phrases: ["I think someone installed spyware on my phone", "someone may be monitoring my calls and messages", "my partner knows private things from my phone"],
    keywords: ["spyware", "stalkerware", "monitoring"],
    summary: "Unusual access to private information can have many causes; spyware is one possibility. If a person may be monitoring you, sudden changes to the device could alert them.",
    immediateActions: ["If you may be in danger, use a safer device to contact someone you trust or local support.", "Do not confront a suspected installer or abruptly change settings if that could increase personal risk."],
    steps: ["Use a trusted device to review important account sessions and recovery methods.", "Seek help from a reputable digital-safety professional before removing suspected monitoring software.", "Preserve relevant evidence if it is safe to do so."],
    ifAffected: ["Prioritise personal safety and secure accounts from a device the suspected person cannot access.", "Contact relevant support services if threats, coercion or stalking are involved."],
    prevention: ["Use a strong device passcode and keep physical access limited.", "Review account sharing, location sharing and installed apps with safety in mind."],
    lesson: "Possible surveillance needs a safety-first assessment; technical changes should not put someone at greater risk."
  },
  {
    id: "DEV-005", title: "Unsolicited remote-access or screen-sharing request", category: "device",
    platforms: ["Android", "Windows", "Phone"], threat: "remote access scam", risk: "high",
    phrases: ["caller asked me to install anydesk to fix my phone", "someone wants remote access to my device", "support agent wants me to share my screen and open my bank app"],
    keywords: ["remote access", "screen sharing", "anydesk"],
    summary: "An unsolicited caller asking for remote access may be trying to view private information or control actions on your device.",
    immediateActions: ["Do not install the remote-access app or share a session code.", "Never open banking or payment apps while an unknown person can view or control your screen."],
    steps: ["End the call and contact the organisation using independently verified details.", "Review installed remote-access apps and remove untrusted ones with help if needed.", "Check account sessions and recent financial activity."],
    ifAffected: ["End the remote session and contact your bank immediately if financial activity was visible or authorised.", "Change exposed passwords from a separate trusted device."],
    prevention: ["Only use support sessions you initiated through a verified provider.", "Never disclose screen-sharing codes to unsolicited callers."],
    lesson: "A caller's claim to be support does not justify giving them control of your device."
  },
  {
    id: "DEV-006", title: "Fake phone cleaner or antivirus warning", category: "device",
    platforms: ["Android", "Browser"], threat: "scareware", risk: "caution",
    phrases: ["my phone says it has many viruses and needs this cleaner", "popup says install antivirus immediately", "a cleaner app says my phone is infected and asks me to pay"],
    keywords: ["fake cleaner", "scareware", "virus popup"],
    summary: "Alarmist popups and cleaner apps may exaggerate threats to push unwanted downloads, subscriptions or permissions.",
    immediateActions: ["Do not tap the popup, call its number or install its suggested app.", "Close the browser tab or app using normal device controls."],
    steps: ["Check device security using built-in protection or a reputable app obtained independently.", "Review recently installed apps and subscriptions.", "Update the operating system and browser."],
    ifAffected: ["Uninstall unwanted apps and cancel unauthorised subscriptions through the official store or provider.", "If payment details were entered, contact the payment provider."],
    prevention: ["Do not trust virus warnings from random webpages.", "Choose security software through reputable independent sources."],
    lesson: "A webpage cannot reliably diagnose your phone simply by displaying an alarming warning."
  },
  {
    id: "DEV-007", title: "Fake system update or security patch", category: "device",
    platforms: ["Android", "Windows", "Browser"], threat: "update impersonation", risk: "high",
    phrases: ["website says download an urgent android update apk", "message asks me to install a security patch from a link", "fake update popup appeared on my phone"],
    keywords: ["fake update", "security patch", "update apk"],
    summary: "Attackers may disguise an app or file as an urgent operating-system update to persuade users to install it.",
    immediateActions: ["Do not download or install updates from message links or popups.", "Use the device's built-in system update settings."],
    steps: ["Check the installed OS version and available updates in Settings.", "Delete the downloaded file if it has not been installed.", "If installed, seek trusted device-security help and review account access."],
    ifAffected: ["Secure important accounts from a separate trusted device.", "Contact your bank if credentials or financial activity may be at risk."],
    prevention: ["Install operating-system updates only through official system settings.", "Ignore countdowns and threats that demand installation from an unknown website."],
    lesson: "Real system updates are delivered through the device's trusted update mechanism, not random download links."
  },
  {
    id: "DEV-008", title: "Suspicious app permissions or background activity", category: "device",
    platforms: ["Android", "iPhone"], threat: "excessive data and permission access", risk: "caution",
    phrases: ["an app is using my camera and microphone unexpectedly", "unknown app has access to contacts and location", "my phone app uses too much data in the background"],
    keywords: ["app permissions", "background data", "camera microphone"],
    summary: "Unexpected permission use or background activity may be caused by ordinary app behaviour or an unwanted app; review it rather than assuming infection.",
    immediateActions: ["Revoke permissions that are unnecessary for the app's function.", "Avoid entering sensitive information into an app you cannot identify."],
    steps: ["Review app permissions and privacy indicators in device settings.", "Check mobile-data and battery usage by app.", "Update or remove apps you no longer trust."],
    ifAffected: ["Change credentials if you entered them into a suspicious app.", "Review location sharing and account sessions for unexpected access."],
    prevention: ["Install fewer apps and review permissions periodically.", "Keep apps and the operating system updated."],
    lesson: "Permission reviews help identify apps that have more access than their function requires."
  },
  {
    id: "DEV-009", title: "Browser hijacker or unwanted extension", category: "device",
    platforms: ["Chrome", "Edge", "Firefox", "Android"], threat: "browser hijacking", risk: "high",
    phrases: ["my browser keeps redirecting to strange websites", "unknown extension changed my search engine", "browser opens ads and tabs by itself"],
    keywords: ["browser hijacker", "redirects", "malicious extension"],
    summary: "Unwanted extensions or notification permissions can change searches, inject adverts or redirect browsing.",
    immediateActions: ["Do not enter passwords on pages reached through unexpected redirects.", "Avoid installing more cleanup tools suggested by the redirect."],
    steps: ["Review and remove extensions you do not recognise.", "Check browser notification and site permissions.", "Reset affected browser settings if unwanted behaviour continues."],
    ifAffected: ["Change passwords entered while the browser was compromised, using a trusted device.", "Review sessions for important accounts and remove unfamiliar access."],
    prevention: ["Install extensions only when necessary and verify their publisher.", "Review browser permissions and remove extensions you no longer use."],
    lesson: "A browser extension can have broad access to browsing data; install only what you trust."
  },
  {
    id: "DEV-010", title: "Unexplained battery drain, overheating or data use", category: "device",
    platforms: ["Android", "iPhone"], threat: "possible unwanted background activity", risk: "caution",
    phrases: ["my phone battery drains suddenly and gets hot", "mobile data is disappearing without explanation", "phone is overheating even when I am not using it"],
    keywords: ["battery drain", "overheating", "data usage"],
    summary: "Battery drain, heat and data spikes have many possible causes, including updates, poor signal or ageing batteries. They are not proof of spyware.",
    immediateActions: ["Check battery and data usage by app before installing any cleaner.", "If the phone becomes dangerously hot, stop using it and follow the manufacturer's safety guidance."],
    steps: ["Review battery and mobile-data usage in device settings.", "Update the operating system and apps; remove unfamiliar apps.", "If the issue persists, ask an authorised repair provider to assess the device."],
    ifAffected: ["If other signs suggest account compromise, secure accounts from a separate trusted device.", "Back up important data safely before professional repair or reset."],
    prevention: ["Keep software updated and remove apps you no longer need.", "Use battery and data reports to identify unusual changes over time."],
    lesson: "A single device symptom rarely proves malware; look for corroborating evidence and check ordinary causes."
  },
  {
    id: "DEV-011", title: "Lost or stolen phone containing important accounts", category: "device",
    platforms: ["Android", "iPhone"], threat: "device and account exposure", risk: "high",
    phrases: ["my phone was stolen and my bank apps are on it", "I lost my phone with my sim card inside", "someone stole my android phone what should I do"],
    keywords: ["stolen phone", "lost device", "sim card"],
    summary: "A lost device may expose accounts, messages and one-time codes, especially if the screen lock is weak or the SIM remains active.",
    immediateActions: ["Use the official Find My Device or Find My service from another trusted device if available.", "Contact your mobile operator to suspend the SIM and ask about replacement."],
    steps: ["Change the primary email and financial account passwords from a trusted device.", "Contact your bank to secure mobile banking and report suspicious activity.", "Use the official device service to lock or erase the phone if appropriate."],
    ifAffected: ["Review account sessions and revoke access from the missing device.", "Monitor financial activity and report unauthorised transactions promptly."],
    prevention: ["Use a strong screen lock and enable device-location and remote-lock features.", "Keep recovery codes and backups accessible separately from the phone."],
    lesson: "Secure the SIM, key accounts and device through official channels as soon as possible."
  },
  {
    id: "DEV-012", title: "Files suddenly locked or ransom demand displayed", category: "device",
    platforms: ["Windows", "Android"], threat: "ransomware", risk: "high",
    phrases: ["my files are locked and a message demands payment", "computer says pay bitcoin to recover documents", "phone files have strange extensions and ransom note"],
    keywords: ["ransomware", "files encrypted", "ransom note"],
    summary: "A ransom note and inaccessible files may indicate ransomware. Paying does not guarantee recovery and can expose victims to further demands.",
    immediateActions: ["Disconnect the affected device from networks where practical to limit spread.", "Do not rush to pay or install tools offered by the ransom note."],
    steps: ["Preserve the ransom message and note which files or devices are affected.", "Contact a reputable incident-response professional or your organisation's IT team.", "Restore only from known-good backups after the device is assessed and cleaned."],
    ifAffected: ["Change important credentials from a separate clean device.", "Report the incident through appropriate organisational or national channels and preserve evidence."],
    prevention: ["Keep offline or protected backups and test restoration.", "Update software and avoid unexpected attachments and downloads."],
    lesson: "Ransom payment is not a reliable recovery method; contain the incident and use trusted recovery support."
  },
  {
    id: "DEV-013", title: "Suspicious app will not uninstall", category: "device",
    platforms: ["Android"], threat: "persistent unwanted application", risk: "high",
    phrases: ["unknown app refuses to uninstall from my phone", "uninstall button is greyed out for suspicious app", "app keeps reinstalling itself on android"],
    keywords: ["cannot uninstall", "persistent app", "unwanted application"],
    summary: "An app that resists removal may have elevated permissions, be managed by an organisation or be part of unwanted software.",
    immediateActions: ["Do not grant it more permissions or enter sensitive information.", "Avoid downloading random removal utilities."],
    steps: ["Check whether the device is legitimately managed by an employer or school.", "Review device-admin and accessibility settings for the app.", "If it remains, seek authorised technical support before considering a reset."],
    ifAffected: ["Secure accounts from a separate trusted device and review financial activity.", "Back up essential personal files carefully before professional remediation."],
    prevention: ["Avoid installing apps from unsolicited links.", "Understand requested privileges before approving them."],
    lesson: "Elevated device privileges can prevent normal removal; use trusted support rather than unknown cleanup tools."
  },
  {
    id: "DEV-014", title: "Unknown USB device or public charging accessory", category: "device",
    platforms: ["Android", "iPhone", "Laptop"], threat: "untrusted physical connection", risk: "caution",
    phrases: ["should I connect my phone to an unknown usb port", "public charging station asks me to trust this computer", "strange usb device was plugged into my laptop"],
    keywords: ["unknown usb", "public charging", "trust this computer"],
    summary: "Untrusted USB accessories or computers may request data access or expose a device to physical tampering.",
    immediateActions: ["Do not approve data access or trust prompts for an unfamiliar computer.", "Use your own charger and a power adapter or a charge-only cable where possible."],
    steps: ["Disconnect an unfamiliar accessory if you did not intend to use it.", "Review trusted computers and device connection permissions where supported.", "Ask IT or an authorised technician to inspect an unknown USB device before use."],
    ifAffected: ["If you approved access to an unknown computer, review device trust settings and secure exposed accounts.", "Have suspicious hardware assessed by a qualified technician."],
    prevention: ["Use trusted chargers, cables and accessories.", "Keep devices locked and do not approve unexpected data-transfer prompts."],
    lesson: "Charging should not require granting an unknown computer access to your data."
  },
  {
    id: "DEV-015", title: "Compromised phone followed by account takeover", category: "device",
    platforms: ["Android", "iPhone", "Email", "Banking"], threat: "device-to-account compromise", risk: "high",
    phrases: ["after installing an app my email and bank accounts were accessed", "my phone may be infected and accounts are sending messages", "someone took over my accounts after I clicked an app link"],
    keywords: ["device compromise", "account takeover", "infected phone"],
    summary: "A compromised device can expose passwords, messages or active sessions. Secure accounts from a separate trusted device while the phone is assessed.",
    immediateActions: ["Stop using the suspected device for password changes or banking.", "Use a separate trusted device to secure your primary email account first."],
    steps: ["Change reused or exposed passwords and enable multi-factor authentication.", "Revoke unfamiliar sessions and check recovery email addresses and phone numbers.", "Contact your bank and mobile operator if financial or SIM access may be affected."],
    ifAffected: ["Preserve alerts and suspicious messages.", "Have the device assessed and restore it only through trusted procedures; monitor accounts for renewed access."],
    prevention: ["Keep devices updated and install apps only from trusted sources.", "Use unique passwords and multi-factor authentication."],
    lesson: "When the device itself may be compromised, account recovery should begin from a separate trusted device."
  }
];
COACH_SCENARIOS.push(...DEVICE_SCENARIOS);



const CRYPTO_SCENARIOS: CoachScenario[] = [
  {
    id: "CRYPTO-001", title: "Keep your wallet recovery phrase and private key secret", category: "crypto",
    platforms: ["Crypto wallets", "Web3"], threat: "wallet credential theft", risk: "high",
    phrases: ["someone asked me for my crypto seed phrase", "wallet support wants my private key", "I entered my recovery phrase on a website", "an agent says they need my wallet words to help"],
    keywords: ["seed phrase", "recovery phrase", "private key"],
    summary: "A recovery phrase or private key can give someone control of the wallet and its assets. Legitimate support should not need you to disclose it.",
    immediateActions: ["Do not share or type the phrase into a website, chat or form.", "If it may have been exposed, treat the wallet as compromised and use a clean device to assess next steps."],
    steps: ["Never enter the phrase into a link supplied by another person.", "If safe and appropriate, create a new wallet using a trusted wallet source and move remaining assets to it; verify every address and network carefully.", "Keep the new recovery phrase offline and separate from the device."],
    ifAffected: ["Assume assets in the exposed wallet may be at risk; act promptly from a trusted device.", "Preserve messages and transaction records, and beware anyone offering guaranteed recovery."],
    prevention: ["No support agent, moderator or giveaway organiser needs your recovery phrase.", "Store recovery words offline in a secure place; never photograph or cloud-share them."],
    lesson: "The recovery phrase is effectively the master key to a self-custody wallet."
  },
  {
    id: "CRYPTO-002", title: "Review a suspicious token approval or wallet permission", category: "crypto",
    platforms: ["Ethereum", "EVM wallets", "Web3"], threat: "malicious token approval", risk: "high",
    phrases: ["a website asks me to approve unlimited token spending", "I clicked approve on a crypto wallet popup", "my wallet says grant token allowance to this site", "I approved a transaction I did not understand"],
    keywords: ["token approval", "unlimited allowance", "wallet permission"],
    summary: "A wallet approval may authorise a contract to move certain tokens. An approval is different from simply connecting a wallet, and broad permissions can create risk.",
    immediateActions: ["Do not approve a request you do not understand.", "Stop interacting with the site and verify the contract and requested permission independently."],
    steps: ["Review the exact asset, spender address, network and allowance shown by the wallet.", "Use a reputable, independently located approval-management tool or wallet feature to review and revoke unwanted allowances.", "Be aware that revoking an on-chain approval may require a network transaction fee."],
    ifAffected: ["From a trusted device, review approvals and recent transactions promptly.", "If the recovery phrase or private key was exposed, revoking an allowance alone is not enough; move remaining assets to a new secure wallet."],
    prevention: ["Avoid unlimited approvals when a smaller allowance is practical.", "Read wallet prompts and verify the site before signing."],
    lesson: "A signature or approval can grant authority even when no coins visibly leave the wallet at that moment."
  },
  {
    id: "CRYPTO-003", title: "Recognise a wallet drainer or fake mint page", category: "crypto",
    platforms: ["NFT", "Web3", "Crypto wallets"], threat: "wallet-draining website", risk: "high",
    phrases: ["an nft mint page wants me to sign a strange message", "a crypto site says connect wallet to claim but asks for approvals", "my wallet showed a transaction after visiting a mint link", "a free token page asks me to sign a transaction"],
    keywords: ["wallet drainer", "fake mint", "claim page"],
    summary: "Fake mint, claim and airdrop pages may request signatures or approvals that transfer assets or grant permissions.",
    immediateActions: ["Close the page and do not sign further requests.", "Do not connect a wallet containing valuable assets to an unverified promotion."],
    steps: ["Find the project announcement through independently verified official channels.", "Read the wallet prompt and transaction details; reject unexplained transfers or broad approvals.", "Check the wallet's activity and approvals if you already interacted."],
    ifAffected: ["Review and revoke risky approvals where possible, and move remaining assets if wallet credentials were exposed.", "Save the URL and transaction hashes for reporting."],
    prevention: ["Bookmark genuine project sites and avoid links in unsolicited messages.", "Treat free claims with unexpected signing requests as untrusted until verified."],
    lesson: "Connecting a wallet, signing a message and approving a token transfer are different actions; understand each prompt."
  },
  {
    id: "CRYPTO-004", title: "Check a crypto address before sending funds", category: "crypto",
    platforms: ["Crypto wallets", "Exchanges"], threat: "address poisoning and substitution", risk: "high",
    phrases: ["my wallet history shows a similar address I did not use", "someone sent me a lookalike crypto address", "I copied a wallet address from transaction history", "the recipient address changed after I copied it"],
    keywords: ["address poisoning", "lookalike address", "clipboard address"],
    summary: "Scammers may create lookalike addresses or interfere with copied text so a user sends funds to the wrong destination. Blockchain transfers are often difficult or impossible to reverse.",
    immediateActions: ["Do not send until the full destination address is independently verified.", "Do not rely on a shortened address or a recent transaction in wallet history."],
    steps: ["Compare the complete address with the recipient's trusted original source.", "Check the network and any required memo or tag.", "For a substantial transfer, consider a small test transfer where fees and circumstances make sense."],
    ifAffected: ["Contact the receiving platform immediately if it is an exchange or custodial service, but do not assume recovery is possible.", "Preserve the transaction hash, network and destination address."],
    prevention: ["Use a verified address book or trusted QR code and check the full address before confirming.", "Recheck the address after pasting it into the wallet."],
    lesson: "A familiar first and last few characters do not prove that a wallet address is correct."
  },
  {
    id: "CRYPTO-005", title: "Avoid sending crypto on the wrong network", category: "crypto",
    platforms: ["Crypto wallets", "Exchanges"], threat: "network or chain mismatch", risk: "high",
    phrases: ["I sent usdt on the wrong network", "exchange says my deposit used an unsupported chain", "recipient gave me an address but not the network", "my crypto deposit is missing after transfer"],
    keywords: ["wrong network", "chain mismatch", "missing deposit"],
    summary: "The same asset may exist on several networks. Sending through an unsupported or mismatched network can delay access or cause permanent loss.",
    immediateActions: ["Do not make another transfer to try to fix it.", "Record the asset, amount, network, destination and transaction hash."],
    steps: ["Check the receiving service's official deposit instructions for the exact network and any memo or tag.", "Contact the receiving platform through its official support channel and provide the transaction details.", "Ask whether recovery is supported and whether any stated fee is published by the platform."],
    ifAffected: ["Recovery depends on the receiving wallet or platform and is not guaranteed.", "Reject unsolicited recovery agents asking for seed phrases, private keys or advance payments."],
    prevention: ["Confirm asset and network with the recipient before every transfer.", "Use a small test transfer when appropriate and retain the transaction hash."],
    lesson: "A matching token name does not mean two networks are interchangeable."
  },
  {
    id: "CRYPTO-006", title: "Verify a crypto airdrop or free token offer", category: "crypto",
    platforms: ["Crypto", "Web3", "Social media"], threat: "fake airdrop", risk: "high",
    phrases: ["a website says I have free crypto to claim", "airdrop asks me to connect wallet and pay gas", "I received unknown tokens with a claim link", "a message says claim free tokens before they expire"],
    keywords: ["airdrop", "free token", "claim crypto"],
    summary: "Fake airdrops use urgency, unknown tokens and imitation project pages to lure users into unsafe wallet connections, signatures or payments.",
    immediateActions: ["Do not follow the token's embedded link or sign a claim transaction.", "Do not disclose wallet recovery details or send funds to unlock a free allocation."],
    steps: ["Check the project's official channels independently and confirm the campaign exists.", "Treat unsolicited tokens as untrusted; viewing a token in a wallet does not require visiting its website.", "Inspect any transaction request before signing and reject unexplained approvals."],
    ifAffected: ["Review wallet activity and approvals; revoke suspicious permissions using a trusted method.", "If the wallet phrase was exposed, treat the wallet as compromised."],
    prevention: ["Ignore countdowns and direct messages promising guaranteed allocations.", "Use a separate low-value wallet for experimental Web3 interactions."],
    lesson: "An unsolicited token is not proof that a genuine project has selected you for a reward."
  },
  {
    id: "CRYPTO-007", title: "Handle an unexpected wallet-connect or signature request", category: "crypto",
    platforms: ["Web3", "Crypto wallets"], threat: "malicious wallet connection or signature", risk: "high",
    phrases: ["a website wants me to connect my wallet to verify my identity", "wallet asks me to sign a message I cannot understand", "someone sent a wallet connect request I did not start", "I signed a crypto message from an unknown site"],
    keywords: ["wallet connect", "sign message", "unknown signature"],
    summary: "A wallet connection may expose public wallet information, while signatures can authorise actions or prove control. The exact prompt matters.",
    immediateActions: ["Reject unsolicited requests and close the site.", "Never sign a message you do not understand or that claims to require your seed phrase."],
    steps: ["Verify the website independently before connecting.", "Read the wallet's full signing or transaction details and check what authority is being granted.", "Disconnect unfamiliar sites using the wallet's trusted connection controls."],
    ifAffected: ["Review recent transactions and token approvals.", "If you signed a transaction or approval, assess and revoke risky permissions where possible; if credentials were exposed, secure a new wallet."],
    prevention: ["Connect only when necessary and disconnect sites you no longer use.", "Do not confuse a harmless-looking signature prompt with a guarantee of safety."],
    lesson: "A wallet prompt is a security decision; never approve it just to make a popup disappear."
  },
  {
    id: "CRYPTO-008", title: "Spot fake exchange support and withdrawal-unlock fees", category: "crypto",
    platforms: ["Crypto exchanges", "Telegram", "WhatsApp"], threat: "exchange support impersonation", risk: "high",
    phrases: ["crypto exchange support says pay tax to unlock withdrawal", "an agent wants a fee before releasing my crypto", "someone claiming to be exchange support messaged me privately", "they say my withdrawal is frozen until I send more crypto"],
    keywords: ["withdrawal unlock fee", "fake exchange support", "crypto tax fee"],
    summary: "Impersonators may demand additional crypto to release a withdrawal, verify an account or recover funds. A private message does not establish official support.",
    immediateActions: ["Do not send more funds or share passwords, codes or recovery phrases.", "Stop using the contact's links and open the exchange's official app or site independently."],
    steps: ["Check the withdrawal status and any published fees inside your official exchange account.", "Contact support through the exchange's verified in-app channel.", "Check whether the platform and its operator are legitimate before depositing further funds."],
    ifAffected: ["Contact the exchange and your bank or payment provider promptly, preserve transaction hashes and messages.", "Do not pay a second recovery or unlock fee to an unsolicited agent."],
    prevention: ["Use only support channels reached from the official platform.", "Treat private support messages and demands for extra crypto with extreme caution."],
    lesson: "A demand for another payment is not proof that a withdrawal or recovery process is genuine."
  },
  {
    id: "CRYPTO-009", title: "Assess cloud-mining and crypto mining offers", category: "crypto",
    platforms: ["Crypto", "Investment platforms"], threat: "fake mining investment", risk: "high",
    phrases: ["a cloud mining company promises fixed daily bitcoin returns", "they want me to buy a mining package for guaranteed profit", "crypto mining app says pay to unlock my earnings", "online mining platform shows profits but blocks withdrawal"],
    keywords: ["cloud mining", "mining package", "mining returns"],
    summary: "Cloud-mining offers can hide unrealistic returns, fabricated dashboards or repeated withdrawal fees. A displayed balance does not prove that real mining or funds exist.",
    immediateActions: ["Do not pay to unlock displayed earnings.", "Pause further deposits and independently verify the operator and business model."],
    steps: ["Look for independently verifiable company details, operating evidence and clear contract terms.", "Check regulatory warnings and complaints through trusted sources.", "Test whether withdrawals work without additional deposits or referrals; do not risk more funds to test a suspicious service."],
    ifAffected: ["Preserve account records, payment receipts, wallet addresses and transaction hashes.", "Contact your bank or exchange promptly and report suspected fraud through appropriate channels."],
    prevention: ["Be sceptical of fixed or guaranteed returns from mining.", "Do not borrow or recruit others based on an unverified platform."],
    lesson: "A dashboard balance and mining-themed branding are not evidence of real assets or revenue."
  },
  {
    id: "CRYPTO-010", title: "Respond to a crypto wallet or exchange account takeover", category: "crypto",
    platforms: ["Crypto exchanges", "Crypto wallets", "Email"], threat: "crypto account takeover", risk: "high",
    phrases: ["someone logged into my crypto exchange account", "my exchange withdrawal address changed without me", "crypto account has a login I do not recognise", "my wallet or exchange email was hacked"],
    keywords: ["exchange account hacked", "withdrawal address changed", "crypto login"],
    summary: "Unauthorised exchange access can lead to withdrawals or changes to security settings. A compromised email account may also undermine recovery.",
    immediateActions: ["Use the exchange's official app or website to freeze or secure the account if that option is available.", "Secure the linked email account from a trusted device and contact the exchange through official support."],
    steps: ["Change unique passwords and enable strong multi-factor authentication.", "Review API keys, trusted devices, withdrawal addresses and active sessions; revoke anything unfamiliar.", "Contact the exchange promptly about pending withdrawals and account restrictions."],
    ifAffected: ["Record transaction IDs, wallet addresses, timestamps and support case numbers.", "If self-custody wallet keys were exposed, secure remaining assets in a newly created wallet; do not reuse the exposed phrase."],
    prevention: ["Use unique passwords, phishing-resistant authentication where supported and withdrawal allowlists.", "Protect the email account used for exchange recovery."],
    lesson: "Secure the exchange account and its recovery email together; either may be the route into your assets."
  },
  {
    id: "CRYPTO-011", title: "Evaluate an unknown token or NFT before interacting", category: "crypto",
    platforms: ["Crypto wallets", "NFT", "Web3"], threat: "malicious or deceptive token", risk: "caution",
    phrases: ["unknown tokens appeared in my wallet", "someone sent me a free nft with a website link", "a token has no clear project but promises huge returns", "I received an nft that tells me to visit a claim website"],
    keywords: ["unknown token", "unsolicited nft", "fake token"],
    summary: "Anyone can create a token or send an unsolicited NFT. Its appearance in a wallet does not prove value, legitimacy or safety.",
    immediateActions: ["Do not visit embedded URLs or approve transactions to interact with the asset.", "Do not share wallet credentials or pay a fee to remove or claim it."],
    steps: ["Check the token contract and project through independent reputable sources.", "Avoid relying on token names, logos, follower counts or promotional price claims.", "Use wallet features to hide or report spam assets where available."],
    ifAffected: ["If you connected to a linked site, review connections, approvals and recent transactions.", "If you signed an unfamiliar approval, assess whether it can be revoked."],
    prevention: ["Treat unsolicited wallet assets as spam until independently verified.", "Do not attempt to sell or transfer an unknown asset just because a message instructs you to."],
    lesson: "A token can be created and distributed without a trustworthy issuer or meaningful value."
  },
  {
    id: "CRYPTO-012", title: "Check a crypto payment QR code or invoice", category: "crypto",
    platforms: ["Crypto wallets", "Merchant payments"], threat: "payment address substitution", risk: "high",
    phrases: ["merchant crypto qr code sends payment to another wallet", "the wallet address on my crypto invoice looks different", "someone replaced the payment qr code", "crypto invoice recipient changed in the message"],
    keywords: ["crypto qr code", "payment invoice", "address substitution"],
    summary: "A substituted QR code or altered invoice can redirect an irreversible payment to an attacker-controlled address.",
    immediateActions: ["Do not scan or pay until the recipient and amount are confirmed through a separate trusted channel.", "Do not trust a replacement invoice sent from an unexpected account."],
    steps: ["Confirm the payment address and network with the merchant using previously verified contact details.", "Check the address displayed by the wallet after scanning; do not rely on the QR image alone.", "Confirm the amount, asset, network and any memo before signing."],
    ifAffected: ["Contact the merchant and any custodial platform immediately, and preserve the transaction hash.", "Understand that a confirmed blockchain transfer may not be reversible."],
    prevention: ["Use a verified merchant checkout and compare the displayed recipient details.", "Treat last-minute payment-detail changes as a reason to pause and verify."],
    lesson: "The wallet's final transaction details—not the invoice design—determine where funds are sent."
  },
  {
    id: "CRYPTO-013", title: "Understand a pending or failed crypto transaction", category: "crypto",
    platforms: ["Crypto wallets", "Exchanges"], threat: "transaction confusion and recovery fraud", risk: "caution",
    phrases: ["my crypto transfer is pending for hours", "wallet says transaction failed but funds are missing", "someone says they can reverse my blockchain transaction", "I sent crypto to the wrong person can it be reversed"],
    keywords: ["pending transaction", "failed transfer", "reverse blockchain"],
    summary: "Network congestion, fees, incorrect details or platform processing can affect transaction status. Confirmed blockchain transfers are generally not reversible by a support agent.",
    immediateActions: ["Do not share wallet secrets or pay an unsolicited person to reverse the transaction.", "Check the transaction hash using the correct network's reputable block explorer."],
    steps: ["Confirm whether the transaction is pending, failed or confirmed and check the destination address.", "If an exchange or custodial service is involved, contact its official support with the transaction hash.", "Avoid repeatedly resending funds until the original status is clear."],
    ifAffected: ["If funds reached the wrong address, recovery may depend on the recipient or custodial service and may be impossible.", "Preserve transaction details and report impersonation or recovery scams."],
    prevention: ["Verify recipient, asset, network and fee before confirming.", "Keep transaction hashes and use a small test transfer when appropriate."],
    lesson: "A blockchain explorer can show transaction status, but it cannot promise that a recipient will return funds."
  },
  {
    id: "CRYPTO-014", title: "Protect a hardware wallet and its recovery backup", category: "crypto",
    platforms: ["Hardware wallets", "Crypto"], threat: "hardware wallet tampering or backup theft", risk: "high",
    phrases: ["hardware wallet arrived with recovery words already written", "seller asked me to use a preconfigured crypto wallet", "my hardware wallet setup card has a seed phrase printed on it", "someone wants my hardware wallet to verify it"],
    keywords: ["hardware wallet", "preconfigured wallet", "recovery backup"],
    summary: "A hardware wallet is only as trustworthy as its setup and recovery process. A device supplied with prewritten recovery words may be compromised before it reaches you.",
    immediateActions: ["Do not use a wallet with prewritten or seller-supplied recovery words.", "Do not give the device or recovery phrase to a stranger for verification."],
    steps: ["Obtain the device through the manufacturer's official or authorised channel.", "Follow the manufacturer's instructions to initialise it yourself and generate a fresh recovery phrase.", "Verify the device authenticity and firmware using official guidance."],
    ifAffected: ["If funds were placed in a wallet using a phrase supplied by someone else, treat that phrase as exposed and move assets to a securely generated wallet.", "Contact the manufacturer through its official support channel if tampering is suspected."],
    prevention: ["Never accept a pre-generated recovery phrase from a seller.", "Keep the recovery backup offline and never enter it into a computer or support chat."],
    lesson: "A hardware wallet does not protect funds if another person already knows its recovery phrase."
  }
];
COACH_SCENARIOS.push(...CRYPTO_SCENARIOS);



const PRIVACY_SCENARIOS: CoachScenario[] = [
  {
    id: "PRIV-001", title: "Limit personal information exposed on public profiles", category: "privacy",
    platforms: ["Social media", "Public profiles"], threat: "personal information exposure", risk: "caution",
    phrases: ["my public profile shows my phone number and home details", "strangers can see my personal information online", "how do I stop people finding my private details on social media"],
    keywords: ["public profile", "personal information", "oversharing"],
    summary: "Public posts and profiles can reveal contact details, routines, workplace and family connections that strangers may combine.",
    immediateActions: ["Review what is visible to people who are not trusted contacts.", "Remove unnecessary phone numbers, addresses, identity details and routine information."],
    steps: ["Check profile fields, old posts, tagged photos and public comments.", "Change audience settings and restrict who can find you by phone or email where supported.", "Ask trusted contacts not to publish your private details without permission."],
    ifAffected: ["Remove exposed details where possible and report copied or abusive content to the platform.", "If the exposure includes account credentials or financial details, secure the affected accounts promptly."],
    prevention: ["Share only details needed for the purpose of the account.", "Review public visibility after platform setting changes."],
    lesson: "Small pieces of public information can be combined to build a detailed picture of a person."
  },
  {
    id: "PRIV-002", title: "Respond safely when your home address is published", category: "privacy",
    platforms: ["Social media", "Websites", "Messaging"], threat: "doxxing", risk: "high",
    phrases: ["someone posted my home address online", "my location and phone number were exposed in a post", "a stranger shared my private address publicly"],
    keywords: ["doxxing", "address exposed", "private details published"],
    summary: "Publishing someone's private address or contact details can create harassment and physical safety risks.",
    immediateActions: ["Do not confront the poster in person or escalate the exchange.", "Save evidence of the post, account, URL and time before reporting it."],
    steps: ["Report the content and request removal from the platform or website.", "Tell trusted household members and consider practical safety precautions if threats are specific.", "If there is a credible immediate threat, contact local emergency or law-enforcement services."],
    ifAffected: ["Preserve evidence and keep a record of reports and responses.", "Review exposed accounts and contact details for signs of targeted attempts."],
    prevention: ["Avoid publishing live routines, home identifiers or travel patterns.", "Restrict audience access to family and location-related posts."],
    lesson: "Doxxing is an exposure and safety issue; preserve evidence, reduce further exposure and prioritise personal safety."
  },
  {
    id: "PRIV-003", title: "Control live location sharing", category: "privacy",
    platforms: ["Messaging", "Maps", "Social media"], threat: "unwanted location disclosure", risk: "high",
    phrases: ["someone I barely know can see my live location", "I accidentally shared my live location with a group", "how do I stop sharing my real time location"],
    keywords: ["live location", "location sharing", "real time tracking"],
    summary: "Live location sharing can reveal where you are and where you regularly go for longer than intended.",
    immediateActions: ["Stop the active location share in the app or device settings.", "Review who received the location and whether the link can be forwarded."],
    steps: ["Check location-sharing settings in messaging, maps and social apps.", "Remove people or sessions you no longer trust.", "Review app-level location permission and choose the least access needed."],
    ifAffected: ["If someone is using location information to threaten or follow you, prioritise safety and seek trusted local assistance.", "Preserve threatening messages before blocking or reporting the account."],
    prevention: ["Share live location only with a trusted person for a clear purpose and limited duration.", "Avoid posting real-time travel updates publicly."],
    lesson: "Location sharing should be deliberate, limited and easy to stop."
  },
  {
    id: "PRIV-004", title: "Check whether an account or device is tracking your location", category: "privacy",
    platforms: ["Android", "iOS", "Maps", "Social media"], threat: "persistent location tracking", risk: "high",
    phrases: ["someone seems to know everywhere I go", "my location is visible through an account I share", "I think an app or shared account is tracking my phone"],
    keywords: ["location tracking", "shared account", "tracking phone"],
    summary: "Shared accounts, family-location features, app permissions or an unknown tracker may expose location. A single symptom does not prove surveillance.",
    immediateActions: ["Review location sharing and unfamiliar devices from a safe device if you suspect someone may react to changes.", "Do not confront a suspected tracker if doing so could put you at risk."],
    steps: ["Check account sessions, trusted devices and location-sharing lists.", "Review apps with background or precise location access.", "Use the device maker's official guidance to check for unknown tracking accessories."],
    ifAffected: ["If you feel physically unsafe, make a safety plan with someone you trust before changing settings.", "Preserve relevant evidence and seek local support if stalking or threats are involved."],
    prevention: ["Avoid sharing passwords or accounts with people you do not fully trust.", "Periodically review location permissions and connected devices."],
    lesson: "Investigate account sharing, app permissions and physical trackers without assuming one explanation."
  },
  {
    id: "PRIV-005", title: "Respond to a notice that your data was breached", category: "privacy",
    platforms: ["Email", "Web services"], threat: "personal data breach", risk: "high",
    phrases: ["a company emailed me that my personal data was breached", "I received a data breach notification for an account I use", "a service says my information may have been exposed"],
    keywords: ["data breach notice", "personal data leak", "breached account"],
    summary: "A breach notice may mean some information was exposed, but the exact data and risk depend on the incident.",
    immediateActions: ["Verify the notice through the organisation's official website or known support channel.", "Change the affected password if it was exposed or reused elsewhere."],
    steps: ["Find out which data types and dates the organisation says were affected.", "Change reused passwords on other services, starting with email and financial accounts.", "Enable multi-factor authentication and review recent account activity."],
    ifAffected: ["Watch for targeted phishing using details from the breach.", "Contact financial institutions if payment or identity data was involved and follow their advice."],
    prevention: ["Use unique passwords and a password manager where practical.", "Keep recovery channels secure and minimise data shared with services."],
    lesson: "A breach notice is a prompt to verify the incident and reduce follow-on account risks."
  },
  {
    id: "PRIV-006", title: "Evaluate an alert that your credentials appeared in a leak", category: "privacy",
    platforms: ["Email", "Password managers", "Web services"], threat: "exposed credentials", risk: "high",
    phrases: ["a security alert says my email and password were leaked", "my login details appeared in a data leak warning", "I got a dark web alert about my email address"],
    keywords: ["credentials leaked", "dark web alert", "password exposure"],
    summary: "A breach-monitoring alert may identify exposed information, but it does not automatically prove that an account is currently accessed.",
    immediateActions: ["Do not click links in an unsolicited alert; verify it through the security service directly.", "Change the affected password anywhere it was reused."],
    steps: ["Prioritise the email account and other accounts that can reset passwords.", "Enable multi-factor authentication and review sign-in activity.", "Be alert for phishing that uses the exposed email address or personal details."],
    ifAffected: ["Use official account recovery if you cannot sign in.", "Contact the service if you find unauthorised changes or sessions."],
    prevention: ["Use a unique password for every service.", "Keep recovery email and phone access protected."],
    lesson: "Treat exposure alerts seriously while verifying the source and checking the actual account."
  },
  {
    id: "PRIV-007", title: "Use public Wi-Fi more safely", category: "privacy",
    platforms: ["Public Wi-Fi", "Android", "iOS", "Laptops"], threat: "network interception and rogue hotspot", risk: "caution",
    phrases: ["is it safe to use my bank app on public wifi", "a cafe wifi asks me to install a certificate", "I connected to an unknown free hotspot"],
    keywords: ["public wifi", "rogue hotspot", "open network"],
    summary: "An untrusted hotspot may monitor or manipulate some network activity. HTTPS helps protect data in transit but does not make every hotspot or login page trustworthy.",
    immediateActions: ["Avoid installing certificates or profiles supplied by an unknown hotspot.", "Disconnect if the network behaves suspiciously or asks for unusual permissions."],
    steps: ["Prefer your mobile data or a trusted network for sensitive transactions.", "Confirm the network name with venue staff rather than choosing a similar-looking hotspot.", "Keep device software updated and use the official app or site."],
    ifAffected: ["If you entered credentials into a suspicious page, change them through the genuine service and review account activity.", "Contact your bank promptly if financial details or transactions may be affected."],
    prevention: ["Turn off automatic connection to unknown Wi-Fi networks.", "Use a reputable VPN when appropriate, while remembering it does not make a fraudulent site safe."],
    lesson: "Public Wi-Fi risk is reduced by verifying the network and protecting sensitive account activity."
  },
  {
    id: "PRIV-008", title: "Review apps collecting more personal data than needed", category: "privacy",
    platforms: ["Android", "iOS", "Apps"], threat: "excessive data collection", risk: "caution",
    phrases: ["a simple app wants access to all my contacts and microphone", "why does this app need my location and photos", "an app is collecting personal data it does not need"],
    keywords: ["app permissions", "data collection", "contacts access"],
    summary: "Some apps request permissions that are not necessary for their main function. Permission approval can expose contacts, media, microphone or location.",
    immediateActions: ["Decline permissions that are not needed for the feature you want.", "Do not install an app from an unknown source just to access a service."],
    steps: ["Review the app's permissions in your device settings.", "Remove access that is unnecessary and check whether the app still works.", "Review the developer, privacy information and app-store listing."],
    ifAffected: ["Revoke unnecessary permissions and uninstall the app if it is untrustworthy.", "If you entered passwords or payment information into a suspicious app, secure those accounts."],
    prevention: ["Grant permissions only when a feature genuinely needs them.", "Recheck permissions after major app updates."],
    lesson: "An app should receive only the data and device access required for the task."
  },
  {
    id: "PRIV-009", title: "Remove location clues from photos before sharing", category: "privacy",
    platforms: ["Android", "iOS", "Social media", "Photos"], threat: "image metadata and visual location exposure", risk: "caution",
    phrases: ["can someone find my home from a photo I posted", "my pictures may contain GPS location metadata", "how do I remove location from photos before uploading"],
    keywords: ["photo metadata", "geotag", "image location"],
    summary: "Some photos contain location metadata, while visible landmarks, uniforms, signs or house details can also reveal where an image was taken.",
    immediateActions: ["Avoid posting images that reveal a private address, routine or live location.", "Check whether the photo-sharing app retains or displays location information."],
    steps: ["Review camera location-tag settings on your device.", "Remove metadata using trusted device or photo-app features when needed.", "Inspect the image itself for visible identifying clues before sharing."],
    ifAffected: ["Remove or restrict the post if it exposes a sensitive location.", "If the image is being used to threaten or harass you, preserve evidence and report it."],
    prevention: ["Disable geotagging when you do not need it.", "Delay posting travel and location-sensitive images until after leaving."],
    lesson: "Privacy risks can come from both hidden file metadata and details visible in the picture."
  },
  {
    id: "PRIV-010", title: "Handle online harassment involving private information", category: "privacy",
    platforms: ["Social media", "Messaging", "Forums"], threat: "privacy-based harassment", risk: "high",
    phrases: ["someone is threatening to expose my private information", "people are harassing me with my personal details online", "someone is threatening to publish my photos or address"],
    keywords: ["online harassment", "threaten to expose", "private information"],
    summary: "Threats to publish private information can be used to intimidate, extort or silence someone. You do not need to negotiate with the harasser.",
    immediateActions: ["Do not send money, passwords or more private material to stop the threat.", "Save messages, account names, URLs and timestamps before blocking or reporting."],
    steps: ["Use platform reporting tools for harassment, threats or non-consensual content.", "Tell a trusted person and review account privacy and security.", "If there is an immediate physical threat or extortion, seek appropriate local assistance."],
    ifAffected: ["Preserve evidence and avoid reposting the exposed material yourself.", "Secure accounts that may have been accessed and seek specialist support where intimate images are involved."],
    prevention: ["Use strong account security and limit access to private content.", "Be cautious about moving conversations to less protected channels under pressure."],
    lesson: "Preserve evidence, reduce further exposure and put personal safety ahead of engaging with threats."
  },
  {
    id: "PRIV-011", title: "Protect identity documents shared online", category: "privacy",
    platforms: ["Email", "Messaging", "Cloud storage"], threat: "identity document exposure", risk: "high",
    phrases: ["I sent a photo of my passport to an unknown person", "my identity document was uploaded to a public link", "someone has a copy of my national identity document"],
    keywords: ["identity document exposed", "passport photo", "document leak"],
    summary: "A leaked identity document may be misused for impersonation or fraudulent applications. The risk depends on the document and other information exposed.",
    immediateActions: ["Remove public access to the document if you control the link.", "Do not send additional documents, selfies or verification codes to the requester."],
    steps: ["Identify exactly which document and details were exposed and where.", "Contact the issuing authority for guidance if the document may be misused.", "Secure email and cloud accounts where copies were stored and review sharing permissions."],
    ifAffected: ["Monitor for unexpected account or service applications and report suspected misuse to the relevant institution.", "Keep a record of the exposure and any official reports."],
    prevention: ["Share documents only with verified organisations through secure channels.", "Use access-limited links and remove access when the purpose is complete."],
    lesson: "Treat exposed identity documents as sensitive evidence and follow the issuing authority's advice."
  },
  {
    id: "PRIV-012", title: "Tighten social profile discoverability and audience settings", category: "privacy",
    platforms: ["Social media"], threat: "unwanted profile discovery", risk: "caution",
    phrases: ["strangers can find my account using my phone number", "how do I make my social media profile private", "unknown people keep finding my profile and messaging me"],
    keywords: ["profile discoverability", "private account", "audience settings"],
    summary: "Searchability, contact syncing, public followers and open messaging can make a profile easier for strangers to find.",
    immediateActions: ["Review who can view posts, send messages, tag you and find you by phone or email.", "Disable contact syncing or discovery features you do not need."],
    steps: ["Check privacy controls inside each social platform.", "Review followers, connected apps and old public posts.", "Limit tags and mentions to people you trust where settings allow."],
    ifAffected: ["Block and report abusive accounts and preserve evidence of threats.", "Change passwords and review sessions if the profile shows signs of unauthorised access."],
    prevention: ["Review privacy settings periodically because platforms change their controls.", "Use separate contact details for public-facing accounts when practical."],
    lesson: "A private account requires attention to discoverability, messaging, tagging and connected services—not just one toggle."
  },
  {
    id: "PRIV-013", title: "Reduce exposure from cloud-file sharing links", category: "privacy",
    platforms: ["Cloud storage", "Email", "Messaging"], threat: "overshared cloud documents", risk: "high",
    phrases: ["anyone with the link can see my private document", "I accidentally shared a folder publicly", "my cloud drive link exposes personal files"],
    keywords: ["public sharing link", "cloud folder exposed", "anyone with link"],
    summary: "A public or forwarded sharing link can expose files beyond the intended recipient, sometimes without the owner noticing.",
    immediateActions: ["Turn off public or link-based access if it is not required.", "Check whether the folder contains other sensitive files."],
    steps: ["Review link settings, invited users and access logs where available.", "Replace broad access with named recipients and least-privilege permissions.", "Create a new link if the old one may have been widely shared."],
    ifAffected: ["Identify which files were accessible and whether they contain credentials or identity information.", "Secure affected accounts and notify relevant people or organisations if their data was exposed."],
    prevention: ["Use expiry dates and view-only access where supported.", "Review sharing settings before sending a link."],
    lesson: "A share link is a form of access control; set it for the intended audience and review it later."
  },
  {
    id: "PRIV-014", title: "Understand contact syncing and address-book exposure", category: "privacy",
    platforms: ["Social media", "Messaging", "Mobile apps"], threat: "contact data disclosure", risk: "caution",
    phrases: ["an app uploaded all my phone contacts", "I do not want social media to sync my address book", "my contacts received suggestions after I installed an app"],
    keywords: ["contact syncing", "address book", "uploaded contacts"],
    summary: "Contact syncing can upload names, phone numbers or email addresses to a service and may expose information about people in your address book.",
    immediateActions: ["Disable contact syncing if you do not want the service to access your address book.", "Review the app's permission to access contacts."],
    steps: ["Check the platform for an option to delete previously uploaded contacts.", "Revoke contact permission in device settings if it is unnecessary.", "Review privacy information to understand how the service uses synced data."],
    ifAffected: ["Ask the service to remove uploaded contacts where it provides that control.", "Tell affected contacts if the exposure creates a concrete safety or fraud risk."],
    prevention: ["Avoid granting contact access by default.", "Use manual contact entry when syncing is not necessary."],
    lesson: "Your address book contains other people's personal information too; treat contact access carefully."
  },
  {
    id: "PRIV-015", title: "Review third-party access to personal accounts", category: "privacy",
    platforms: ["Email", "Social media", "Cloud services"], threat: "excessive third-party account access", risk: "high",
    phrases: ["I connected a website to my Google account and forgot about it", "unknown apps have access to my email or social account", "how do I remove third party access to my account"],
    keywords: ["third party access", "connected apps", "account permissions"],
    summary: "A connected app may retain access to selected account data until permission is revoked. Old or unfamiliar integrations deserve review.",
    immediateActions: ["Do not approve new access prompts you did not initiate.", "Open the account's official security settings directly."],
    steps: ["Review connected apps, OAuth permissions and active sessions.", "Revoke access for services you no longer use or do not recognise.", "Change your password and investigate further if you find suspicious account activity."],
    ifAffected: ["Contact the account provider if you cannot remove an unfamiliar integration.", "Review messages, files or account changes that the integration may have accessed."],
    prevention: ["Grant only the permissions needed for a clear purpose.", "Review third-party access periodically and after using temporary services."],
    lesson: "Removing an app from your phone may not revoke its separate permission to access an online account."
  }
];
COACH_SCENARIOS.push(...PRIVACY_SCENARIOS);


const OPPORTUNITY_SCENARIOS: CoachScenario[] = [
  {
    "id": "OPP-001",
    "title": "Fake job offer requiring an application or processing fee",
    "category": "opportunities",
    "platforms": [
      "job",
      "recruitment"
    ],
    "threat": "advance-fee recruitment fraud",
    "risk": "high",
    "phrases": [
      "A recruiter says I must pay to secure a job",
      "They want an application fee before an interview",
      "I got a job offer but must pay a processing fee"
    ],
    "keywords": [
      "recruiter",
      "says",
      "must",
      "secure",
      "they",
      "want",
      "application",
      "before",
      "interview",
      "offer",
      "must",
      "processing"
    ],
    "summary": "A demand for payment before a genuine hiring process is a major warning sign. Scammers may invent registration, verification or placement fees.",
    "immediateActions": [
      "Do not pay or send identity documents yet."
    ],
    "steps": [
      "Find the employer's official careers page independently.",
      "Contact its HR team using published contact details.",
      "Verify the recruiter and role before sharing information."
    ],
    "ifAffected": [
      "If you paid, contact your bank or payment provider promptly and preserve the messages."
    ],
    "prevention": [
      "Legitimate recruitment should be independently verifiable; be wary of payment to a personal account."
    ],
    "lesson": "Employment scams"
  },
  {
    "id": "OPP-002",
    "title": "Fake recruitment agent selling guaranteed placement",
    "category": "opportunities",
    "platforms": [
      "job",
      "recruitment"
    ],
    "threat": "recruitment impersonation",
    "risk": "high",
    "phrases": [
      "An agent guarantees me a government job for money",
      "Recruiter says they can influence selection if I pay",
      "Someone promises guaranteed employment through connections"
    ],
    "keywords": [
      "agent",
      "guarantees",
      "government",
      "money",
      "recruiter",
      "says",
      "they",
      "influence",
      "selection",
      "someone",
      "promises",
      "guaranteed",
      "employment",
      "through",
      "connections"
    ],
    "summary": "Claims of guaranteed placement through personal influence can exploit job seekers and may involve impersonation or bribery.",
    "immediateActions": [
      "Pause and do not transfer money."
    ],
    "steps": [
      "Check the vacancy on the organisation's official website.",
      "Contact the employer's recruitment office directly.",
      "Check whether the agent is formally authorised."
    ],
    "ifAffected": [
      "If you paid, report the transaction to your provider and preserve evidence."
    ],
    "prevention": [
      "Apply through official recruitment channels and distrust guaranteed outcomes."
    ],
    "lesson": "Employment scams"
  },
  {
    "id": "OPP-003",
    "title": "Fake remote-work onboarding and equipment purchase",
    "category": "opportunities",
    "platforms": [
      "remote work",
      "employment"
    ],
    "threat": "remote-work onboarding fraud",
    "risk": "high",
    "phrases": [
      "Remote job says I must buy equipment from their vendor",
      "They sent me a cheque to buy work equipment",
      "Employer wants me to pay for a laptop before starting"
    ],
    "keywords": [
      "remote",
      "says",
      "must",
      "equipment",
      "from",
      "their",
      "vendor",
      "they",
      "sent",
      "cheque",
      "work",
      "equipment",
      "employer",
      "wants",
      "laptop",
      "before",
      "starting"
    ],
    "summary": "Fake employers may use counterfeit cheques, reimbursement promises or designated vendors to extract money.",
    "immediateActions": [
      "Do not pay or deposit suspicious cheques."
    ],
    "steps": [
      "Verify the role and hiring contact independently.",
      "Confirm equipment policy with the employer through official channels.",
      "Do not forward funds or buy gift cards for a supposed employer."
    ],
    "ifAffected": [
      "If funds or banking details were shared, contact your bank promptly."
    ],
    "prevention": [
      "Be cautious of unusual payment flows before employment begins."
    ],
    "lesson": "Employment scams"
  },
  {
    "id": "OPP-004",
    "title": "Task or like-and-earn scam",
    "category": "opportunities",
    "platforms": [
      "online tasks",
      "side hustle"
    ],
    "threat": "task scam",
    "risk": "high",
    "phrases": [
      "They pay me to like videos then ask me to recharge",
      "Online task job says deposit money to unlock earnings",
      "I must complete prepaid tasks to withdraw my commission"
    ],
    "keywords": [
      "they",
      "like",
      "videos",
      "then",
      "recharge",
      "online",
      "task",
      "says",
      "deposit",
      "money",
      "unlock",
      "earnings",
      "must",
      "complete",
      "prepaid",
      "tasks",
      "withdraw",
      "commission"
    ],
    "summary": "Task scams may show small initial rewards before demanding deposits to unlock larger fictional earnings.",
    "immediateActions": [
      "Stop depositing money and do not borrow to continue."
    ],
    "steps": [
      "Do not share wallet credentials or verification codes.",
      "Save chats, payment instructions and transaction references.",
      "Contact your bank or payment provider if you deposited funds."
    ],
    "ifAffected": [
      "Do not pay a fee to release supposed earnings."
    ],
    "prevention": [
      "Treat pay-to-work and escalating deposits as warning signs."
    ],
    "lesson": "Online task scams"
  },
  {
    "id": "OPP-005",
    "title": "Fake scholarship or bursary application fee",
    "category": "opportunities",
    "platforms": [
      "education",
      "scholarship"
    ],
    "threat": "scholarship advance-fee fraud",
    "risk": "high",
    "phrases": [
      "Scholarship agent wants a fee to release my award",
      "I must pay to access a government bursary",
      "A scholarship message asks for processing money"
    ],
    "keywords": [
      "scholarship",
      "agent",
      "wants",
      "release",
      "award",
      "must",
      "access",
      "government",
      "bursary",
      "scholarship",
      "message",
      "asks",
      "processing",
      "money"
    ],
    "summary": "Fraudsters may imitate scholarship programmes and demand fees or identity documents before an award is verified.",
    "immediateActions": [
      "Do not pay or submit sensitive documents yet."
    ],
    "steps": [
      "Find the scholarship sponsor's official website independently.",
      "Check eligibility, deadlines and application steps there.",
      "Contact the institution using published details."
    ],
    "ifAffected": [
      "If you paid, contact your payment provider promptly."
    ],
    "prevention": [
      "Verify awards with the named school, foundation or agency—not an unsolicited agent."
    ],
    "lesson": "Education opportunity scams"
  },
  {
    "id": "OPP-006",
    "title": "Fake university admission or clearance agent",
    "category": "opportunities",
    "platforms": [
      "education",
      "admission"
    ],
    "threat": "admission impersonation",
    "risk": "high",
    "phrases": [
      "An agent says they can secure admission for a fee",
      "Someone wants payment to change my admission status",
      "A person asks for my school portal password to process admission"
    ],
    "keywords": [
      "agent",
      "says",
      "they",
      "secure",
      "admission",
      "someone",
      "wants",
      "payment",
      "change",
      "admission",
      "status",
      "person",
      "asks",
      "school",
      "portal",
      "password",
      "process",
      "admission"
    ],
    "summary": "Unofficial admission agents may exploit applicants with false promises, fake portals or requests for account credentials.",
    "immediateActions": [
      "Do not share portal passwords or OTPs."
    ],
    "steps": [
      "Check admission status on the institution's official portal.",
      "Contact admissions through published university channels.",
      "Pay only through the institution's verified payment process."
    ],
    "ifAffected": [
      "If credentials were shared, change them and contact the school."
    ],
    "prevention": [
      "Keep admission and payment processes within official institutional channels."
    ],
    "lesson": "Education opportunity scams"
  },
  {
    "id": "OPP-007",
    "title": "Fake grant or government relief disbursement",
    "category": "opportunities",
    "platforms": [
      "grant",
      "government"
    ],
    "threat": "grant impersonation",
    "risk": "high",
    "phrases": [
      "A government grant link asks me to register and pay",
      "I received a relief fund message with a claim fee",
      "They say I qualify for a grant if I share my BVN and OTP"
    ],
    "keywords": [
      "government",
      "grant",
      "link",
      "asks",
      "register",
      "received",
      "relief",
      "fund",
      "message",
      "with",
      "claim",
      "they",
      "qualify",
      "grant",
      "share"
    ],
    "summary": "Fraudulent grant messages may imitate public agencies and collect fees, identity details or banking credentials.",
    "immediateActions": [
      "Do not pay a registration or release fee through the message."
    ],
    "steps": [
      "Find the relevant agency's official website independently.",
      "Check whether the programme and application window are real.",
      "Never disclose an OTP, PIN or password."
    ],
    "ifAffected": [
      "If banking details were exposed, contact your bank immediately."
    ],
    "prevention": [
      "Verify public programmes through official agency announcements."
    ],
    "lesson": "Government benefit scams"
  },
  {
    "id": "OPP-008",
    "title": "Fake government registration, tax or benefit portal",
    "category": "opportunities",
    "platforms": [
      "government",
      "tax",
      "benefits"
    ],
    "threat": "government-service phishing",
    "risk": "high",
    "phrases": [
      "A message says pay a fine through this government link",
      "I must update my tax details on a link sent by SMS",
      "A benefit portal asks for my bank login"
    ],
    "keywords": [
      "message",
      "says",
      "fine",
      "through",
      "this",
      "government",
      "link",
      "must",
      "update",
      "details",
      "link",
      "sent",
      "benefit",
      "portal",
      "asks",
      "bank",
      "login"
    ],
    "summary": "Lookalike government portals can steal identity and payment information or collect fees for services that do not exist.",
    "immediateActions": [
      "Do not use the supplied link or enter credentials."
    ],
    "steps": [
      "Navigate to the agency website independently.",
      "Check the domain and service instructions against official sources.",
      "Contact the agency through its published channels."
    ],
    "ifAffected": [
      "Change exposed passwords and contact your bank if payment details were entered."
    ],
    "prevention": [
      "Bookmark genuine government portals and verify fees before paying."
    ],
    "lesson": "Government benefit scams"
  },
  {
    "id": "OPP-009",
    "title": "Fake internship or volunteer placement collecting data",
    "category": "opportunities",
    "platforms": [
      "internship",
      "volunteer"
    ],
    "threat": "internship identity harvesting",
    "risk": "high",
    "phrases": [
      "An internship asks for my BVN before interview",
      "Volunteer programme wants my passport and bank details immediately",
      "They ask me to pay a placement fee for an internship"
    ],
    "keywords": [
      "internship",
      "asks",
      "before",
      "interview",
      "volunteer",
      "programme",
      "wants",
      "passport",
      "bank",
      "details",
      "immediately",
      "they",
      "placement",
      "internship"
    ],
    "summary": "Fake placement schemes may collect identity documents, banking information or fees under the cover of recruitment.",
    "immediateActions": [
      "Do not send sensitive documents or payment yet."
    ],
    "steps": [
      "Verify the organisation and role through its official site.",
      "Ask why each requested data item is necessary and how it will be protected.",
      "Confirm any placement fee directly with the institution."
    ],
    "ifAffected": [
      "If documents were exposed, monitor for misuse and contact the issuing authority if needed."
    ],
    "prevention": [
      "Share only necessary information after verifying the organisation."
    ],
    "lesson": "Employment scams"
  },
  {
    "id": "OPP-010",
    "title": "Fake business grant or tender opportunity",
    "category": "opportunities",
    "platforms": [
      "business",
      "tender",
      "procurement"
    ],
    "threat": "business opportunity impersonation",
    "risk": "high",
    "phrases": [
      "A tender agent wants a fee to release contract documents",
      "Someone promises a business grant after I pay an activation fee",
      "A procurement officer asks me to pay into a personal account"
    ],
    "keywords": [
      "tender",
      "agent",
      "wants",
      "release",
      "contract",
      "documents",
      "someone",
      "promises",
      "business",
      "grant",
      "after",
      "activation",
      "procurement",
      "officer",
      "asks",
      "into",
      "personal",
      "account"
    ],
    "summary": "Fraudsters may impersonate procurement officers or grant administrators to collect fees from businesses.",
    "immediateActions": [
      "Do not pay the personal account or supplied link."
    ],
    "steps": [
      "Locate the tender or grant notice on the official organisation website.",
      "Verify the officer using the organisation's published switchboard or procurement contact.",
      "Review official tender conditions and payment instructions."
    ],
    "ifAffected": [
      "If paid, contact your bank promptly and preserve documents."
    ],
    "prevention": [
      "Use official procurement portals and independently verify every payment destination."
    ],
    "lesson": "Business opportunity scams"
  },
  {
    "id": "OPP-011",
    "title": "Fake professional certification or course accreditation",
    "category": "opportunities",
    "platforms": [
      "training",
      "certification"
    ],
    "threat": "credential and course fraud",
    "risk": "high",
    "phrases": [
      "They sell a guaranteed certificate without an exam",
      "Training provider claims accreditation I cannot verify",
      "I paid for a professional certificate that the issuer does not recognise"
    ],
    "keywords": [
      "they",
      "sell",
      "guaranteed",
      "certificate",
      "without",
      "exam",
      "training",
      "provider",
      "claims",
      "accreditation",
      "cannot",
      "verify",
      "paid",
      "professional",
      "certificate",
      "that",
      "issuer",
      "does",
      "recognise"
    ],
    "summary": "Some operators sell unrecognised certificates or falsely claim approval by professional bodies.",
    "immediateActions": [
      "Pause further payment until the claim is checked."
    ],
    "steps": [
      "Find the accrediting body's official directory independently.",
      "Confirm the exact course, provider and certificate status.",
      "Ask the employer or regulator whether the credential is recognised."
    ],
    "ifAffected": [
      "If misled, request a refund through the provider and payment channel."
    ],
    "prevention": [
      "Verify accreditation with the accrediting organisation, not the seller's logo."
    ],
    "lesson": "Education opportunity scams"
  },
  {
    "id": "OPP-012",
    "title": "Fake visa or immigration agent",
    "category": "opportunities",
    "platforms": [
      "visa",
      "immigration",
      "travel"
    ],
    "threat": "immigration service fraud",
    "risk": "high",
    "phrases": [
      "An agent guarantees me a visa if I pay them",
      "They ask me to pay for an embassy appointment through WhatsApp",
      "Visa agent wants my passport and login details"
    ],
    "keywords": [
      "agent",
      "guarantees",
      "visa",
      "them",
      "they",
      "embassy",
      "appointment",
      "through",
      "whatsapp",
      "visa",
      "agent",
      "wants",
      "passport",
      "login",
      "details"
    ],
    "summary": "Visa scams exploit complex processes with guaranteed outcomes, fake appointment links and requests for documents or money.",
    "immediateActions": [
      "Do not pay or send original documents yet."
    ],
    "steps": [
      "Check the destination government's official immigration website.",
      "Verify appointment and fee instructions with the official visa centre.",
      "Never share portal passwords or one-time codes with an agent."
    ],
    "ifAffected": [
      "Contact your bank if you paid a suspicious fee and monitor identity documents."
    ],
    "prevention": [
      "Use official government and authorised visa-centre information."
    ],
    "lesson": "Travel and immigration scams"
  },
  {
    "id": "OPP-013",
    "title": "Fake work permit or overseas recruitment offer",
    "category": "opportunities",
    "platforms": [
      "overseas job",
      "work permit"
    ],
    "threat": "overseas recruitment fraud",
    "risk": "high",
    "phrases": [
      "Overseas employer says pay a large fee for work permit",
      "Recruiter promises guaranteed foreign employment and travel",
      "They want my passport before giving a verifiable contract"
    ],
    "keywords": [
      "overseas",
      "employer",
      "says",
      "large",
      "work",
      "permit",
      "recruiter",
      "promises",
      "guaranteed",
      "foreign",
      "employment",
      "travel",
      "they",
      "want",
      "passport",
      "before",
      "giving",
      "verifiable",
      "contract"
    ],
    "summary": "Fraudulent overseas recruitment can involve advance fees, document theft and unsafe travel arrangements.",
    "immediateActions": [
      "Do not pay or surrender original documents."
    ],
    "steps": [
      "Verify the employer and recruiter independently.",
      "Check work-permit rules on the destination government's official site.",
      "Review the written contract and recruitment terms before travel."
    ],
    "ifAffected": [
      "If documents or money were taken, contact relevant authorities and your payment provider."
    ],
    "prevention": [
      "Confirm immigration requirements and recruiter authorisation independently."
    ],
    "lesson": "Overseas recruitment scams"
  },
  {
    "id": "OPP-014",
    "title": "Fake payroll or salary account change request",
    "category": "opportunities",
    "platforms": [
      "payroll",
      "salary"
    ],
    "threat": "payroll diversion fraud",
    "risk": "high",
    "phrases": [
      "HR emailed me to change my salary bank account",
      "My manager sent new payroll details from a different email",
      "Someone asks me to confirm salary details through a link"
    ],
    "keywords": [
      "emailed",
      "change",
      "salary",
      "bank",
      "account",
      "manager",
      "sent",
      "payroll",
      "details",
      "from",
      "different",
      "email",
      "someone",
      "asks",
      "confirm",
      "salary",
      "details",
      "through",
      "link"
    ],
    "summary": "Attackers may impersonate staff or compromise email to redirect salaries to an account they control.",
    "immediateActions": [
      "Do not change payroll details based only on the message."
    ],
    "steps": [
      "Contact HR or payroll using a known internal number or system.",
      "Verify the request with the employee through a separate channel.",
      "Ask payroll to confirm any change before the next payment run."
    ],
    "ifAffected": [
      "Notify your employer and bank immediately if a salary was diverted."
    ],
    "prevention": [
      "Use approved payroll workflows and dual verification for account changes."
    ],
    "lesson": "Workplace payment fraud"
  },
  {
    "id": "OPP-015",
    "title": "Fake online work requiring identity or bank verification",
    "category": "opportunities",
    "platforms": [
      "online work",
      "freelance"
    ],
    "threat": "fake employer data harvesting",
    "risk": "high",
    "phrases": [
      "Freelance client wants my bank OTP to pay me",
      "Online employer asks for my card PIN for salary setup",
      "A client wants my BVN and selfie before explaining the job"
    ],
    "keywords": [
      "freelance",
      "client",
      "wants",
      "bank",
      "online",
      "employer",
      "asks",
      "card",
      "salary",
      "setup",
      "client",
      "wants",
      "selfie",
      "before",
      "explaining"
    ],
    "summary": "A payer does not need your card PIN, password or OTP to send you money. Excessive early data requests may signal identity harvesting.",
    "immediateActions": [
      "Do not share OTPs, PINs, passwords or full card security details."
    ],
    "steps": [
      "Verify the client and platform independently.",
      "Use the platform's official payment and dispute process.",
      "Ask why identity data is needed and confirm secure handling."
    ],
    "ifAffected": [
      "If details were shared, contact your bank and secure affected accounts."
    ],
    "prevention": [
      "Keep payment within reputable platform workflows and disclose only necessary verified information."
    ],
    "lesson": "Freelance and remote-work scams"
  }
];
COACH_SCENARIOS.push(...OPPORTUNITY_SCENARIOS);


const AI_SCAM_SCENARIOS: CoachScenario[] = [
  {
    "id": "AI-001",
    "title": "Verify an urgent voice note that sounds like a relative",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "voice-cloning impersonation",
    "risk": "high",
    "phrases": [
      "A voice note sounds like my brother asking for emergency money",
      "Someone sent an audio message that sounds exactly like my mother asking for cash",
      "I think a relative's voice was cloned to request a transfer"
    ],
    "keywords": [
      "voice",
      "note",
      "sounds",
      "like",
      "brother",
      "asking",
      "emergency",
      "money",
      "someone",
      "sent",
      "audio",
      "message",
      "that",
      "sounds",
      "exactly",
      "like",
      "mother",
      "asking",
      "cash",
      "think",
      "relative",
      "voice",
      "cloned",
      "request",
      "transfer"
    ],
    "summary": "AI-generated or manipulated audio can imitate a familiar voice. A convincing voice note alone does not prove who sent it.",
    "immediateActions": [
      "Do not transfer money or disclose information based only on the recording."
    ],
    "steps": [
      "Call the person using a number you already had saved or another trusted channel.",
      "Ask a question or use a family verification phrase agreed in advance.",
      "Confirm the request with another trusted relative if the person cannot be reached."
    ],
    "ifAffected": [
      "If you paid, contact your bank or payment provider immediately and preserve the audio and chat."
    ],
    "prevention": [
      "Agree on a family verification phrase and independently confirm urgent requests."
    ],
    "lesson": "A familiar-sounding voice is not sufficient identity verification."
  },
  {
    "id": "AI-002",
    "title": "Respond to a suspected deepfake video call",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "deepfake video impersonation",
    "risk": "high",
    "phrases": [
      "A video call showed my boss asking me to send money",
      "I saw my friend on a video call but the request felt suspicious",
      "Could someone use a deepfake video call to ask me for money"
    ],
    "keywords": [
      "video",
      "call",
      "showed",
      "boss",
      "asking",
      "send",
      "money",
      "friend",
      "video",
      "call",
      "request",
      "felt",
      "suspicious",
      "could",
      "someone",
      "deepfake",
      "video",
      "call",
      "money"
    ],
    "summary": "Real-time face and voice manipulation can make a video call less reliable as proof of identity, especially when the request is unusual or urgent.",
    "immediateActions": [
      "Pause the transaction and do not reveal codes or passwords."
    ],
    "steps": [
      "End the call and contact the person through a previously trusted channel.",
      "Verify the purpose, amount and recipient independently.",
      "Follow your organisation's approval process for payments or sensitive actions."
    ],
    "ifAffected": [
      "If you transferred money, alert your bank and organisation promptly."
    ],
    "prevention": [
      "Use independent confirmation and dual approval for high-risk requests."
    ],
    "lesson": "Video presence does not replace a separate identity check."
  },
  {
    "id": "AI-003",
    "title": "Check an AI-generated celebrity or public-figure investment endorsement",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "synthetic celebrity endorsement",
    "risk": "high",
    "phrases": [
      "A celebrity video guarantees returns on an investment",
      "I saw a famous person promoting a crypto platform in a video",
      "An AI-looking endorsement says I should invest quickly"
    ],
    "keywords": [
      "celebrity",
      "video",
      "guarantees",
      "returns",
      "investment",
      "famous",
      "person",
      "promoting",
      "crypto",
      "platform",
      "video",
      "looking",
      "endorsement",
      "says",
      "should",
      "invest",
      "quickly"
    ],
    "summary": "A public figure's face or voice can be copied into fabricated endorsements. The video itself does not establish that the person supports the offer.",
    "immediateActions": [
      "Do not deposit money or connect a wallet based on the endorsement."
    ],
    "steps": [
      "Find the person's verified channels independently and check for a genuine statement.",
      "Verify the investment provider and regulatory status separately.",
      "Be sceptical of guaranteed returns, urgency and private-message sales funnels."
    ],
    "ifAffected": [
      "If you paid, contact your provider promptly and preserve the advert and payment records."
    ],
    "prevention": [
      "Treat celebrity endorsements as claims to verify, not evidence of legitimacy."
    ],
    "lesson": "Synthetic media can make false endorsements look convincing."
  },
  {
    "id": "AI-004",
    "title": "Recognise a cloned voice used in a workplace payment request",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "executive voice-cloning fraud",
    "risk": "high",
    "phrases": [
      "The CEO called asking me to urgently pay a new supplier",
      "A voice sounding like my manager asked me to bypass approval",
      "Someone used my director's voice to request a confidential transfer"
    ],
    "keywords": [
      "called",
      "asking",
      "urgently",
      "supplier",
      "voice",
      "sounding",
      "like",
      "manager",
      "asked",
      "bypass",
      "approval",
      "someone",
      "used",
      "director",
      "voice",
      "request",
      "confidential",
      "transfer"
    ],
    "summary": "Attackers may imitate executives or colleagues to pressure staff into bypassing payment controls or secrecy rules.",
    "immediateActions": [
      "Do not send funds or change supplier details during the call."
    ],
    "steps": [
      "Verify the request with the colleague through a known internal channel.",
      "Confirm beneficiary changes using established finance controls.",
      "Require a second authorised approver for unusual or high-value payments."
    ],
    "ifAffected": [
      "Notify finance and security teams if the request appears fraudulent."
    ],
    "prevention": [
      "Maintain callback and dual-approval procedures even when a voice sounds familiar."
    ],
    "lesson": "Urgency and authority should never override payment verification."
  },
  {
    "id": "AI-005",
    "title": "Identify a fake AI-generated profile or dating identity",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "synthetic profile impersonation",
    "risk": "high",
    "phrases": [
      "The person I met online only sends suspicious AI-looking photos",
      "A dating profile uses pictures that appear generated",
      "Someone's profile photos look real but reverse searches show other identities"
    ],
    "keywords": [
      "person",
      "online",
      "only",
      "sends",
      "suspicious",
      "looking",
      "photos",
      "dating",
      "profile",
      "uses",
      "pictures",
      "that",
      "appear",
      "generated",
      "someone",
      "profile",
      "photos",
      "look",
      "real",
      "reverse",
      "searches",
      "show",
      "other",
      "identities"
    ],
    "summary": "AI-generated or stolen images can support fake profiles used for romance fraud, investment pitches or identity harvesting. Image appearance alone cannot prove fraud.",
    "immediateActions": [
      "Do not send money, intimate material or identity documents."
    ],
    "steps": [
      "Look for consistency across the person's history and independently verifiable details.",
      "Use platform reporting tools if impersonation or fraud is evident.",
      "Do not move to unfamiliar apps or accept investment offers under pressure."
    ],
    "ifAffected": [
      "If you shared money or sensitive material, preserve evidence and seek appropriate support."
    ],
    "prevention": [
      "Keep early conversations on-platform and verify identity before trust or financial commitments."
    ],
    "lesson": "A realistic-looking profile image is not proof of a real identity."
  },
  {
    "id": "AI-006",
    "title": "Check an AI-generated job interview or recruiter",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "AI-assisted recruitment impersonation",
    "risk": "high",
    "phrases": [
      "The recruiter interview was a strange video avatar asking for my bank details",
      "A job interviewer used an AI face and asked me to pay for onboarding",
      "The hiring team wants my OTP during a remote interview"
    ],
    "keywords": [
      "recruiter",
      "interview",
      "strange",
      "video",
      "avatar",
      "asking",
      "bank",
      "details",
      "interviewer",
      "used",
      "face",
      "asked",
      "onboarding",
      "hiring",
      "team",
      "wants",
      "during",
      "remote",
      "interview"
    ],
    "summary": "Fraudulent recruiters may use generated personas or manipulated video to appear credible while collecting money or credentials.",
    "immediateActions": [
      "Do not provide OTPs, passwords or payment details."
    ],
    "steps": [
      "Verify the employer and vacancy through its official careers site.",
      "Contact HR through independently published details.",
      "Share only necessary information through a verified hiring process."
    ],
    "ifAffected": [
      "If credentials or money were exposed, secure accounts and contact the relevant provider."
    ],
    "prevention": [
      "Confirm recruiters and roles independently before sharing sensitive data."
    ],
    "lesson": "A polished video interview does not prove an employer is genuine."
  },
  {
    "id": "AI-007",
    "title": "Respond to a fake emergency call using a cloned family voice",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "voice-cloned family emergency scam",
    "risk": "high",
    "phrases": [
      "Someone called using my daughter's voice saying she was kidnapped",
      "A caller sounded like my son and urgently needed bail money",
      "I received a panic call that sounded like a family member"
    ],
    "keywords": [
      "someone",
      "called",
      "using",
      "daughter",
      "voice",
      "saying",
      "kidnapped",
      "caller",
      "sounded",
      "like",
      "urgently",
      "needed",
      "bail",
      "money",
      "received",
      "panic",
      "call",
      "that",
      "sounded",
      "like",
      "family",
      "member"
    ],
    "summary": "A cloned or manipulated voice can be used to create panic and demand immediate payment. Scammers may deliberately discourage verification.",
    "immediateActions": [
      "Do not pay while under pressure or keep the call secret."
    ],
    "steps": [
      "Try the family member on their saved number or another known channel.",
      "Contact another trusted person who may know their whereabouts.",
      "If there is a credible immediate danger, contact appropriate emergency services through known official channels."
    ],
    "ifAffected": [
      "If money was sent, contact your bank immediately and preserve call details."
    ],
    "prevention": [
      "Agree on family check-in procedures and a private verification phrase."
    ],
    "lesson": "Pause and independently verify emergencies before sending money."
  },
  {
    "id": "AI-008",
    "title": "Spot a fake customer-support chatbot or AI agent",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "AI support impersonation",
    "risk": "high",
    "phrases": [
      "An AI support bot on social media wants my OTP",
      "A chatbot says it can recover my account if I share my password",
      "A support agent uses AI chat and asks me to install remote access"
    ],
    "keywords": [
      "support",
      "social",
      "media",
      "wants",
      "chatbot",
      "says",
      "recover",
      "account",
      "share",
      "password",
      "support",
      "agent",
      "uses",
      "chat",
      "asks",
      "install",
      "remote",
      "access"
    ],
    "summary": "Scammers can use automated chatbots to impersonate support at scale. Automation, fluent language or instant replies do not make an account official.",
    "immediateActions": [
      "Do not share codes, passwords or install remote-access tools."
    ],
    "steps": [
      "Open the service's official app or website yourself.",
      "Check support options inside the verified service.",
      "Block and report the impersonating account or bot."
    ],
    "ifAffected": [
      "If credentials were shared, change them and review active sessions from a trusted device."
    ],
    "prevention": [
      "Reach support through the service's own app or independently located website."
    ],
    "lesson": "A convincing chatbot is not proof of official support."
  },
  {
    "id": "AI-009",
    "title": "Evaluate a synthetic audio or video clip used as evidence",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "manipulated media misinformation",
    "risk": "high",
    "phrases": [
      "A video of a politician saying something shocking is circulating",
      "A voice recording is being shared as proof someone made a threat",
      "How can I know if a viral audio clip was generated by AI"
    ],
    "keywords": [
      "video",
      "politician",
      "saying",
      "something",
      "shocking",
      "circulating",
      "voice",
      "recording",
      "being",
      "shared",
      "proof",
      "someone",
      "made",
      "threat",
      "know",
      "viral",
      "audio",
      "clip",
      "generated"
    ],
    "summary": "Audio and video can be edited, taken out of context or generated. A single clip rarely establishes authenticity without provenance and corroboration.",
    "immediateActions": [
      "Avoid forwarding the clip as confirmed fact."
    ],
    "steps": [
      "Look for the original source, date and full context.",
      "Check whether reputable independent sources have verified it.",
      "Compare statements with official channels and reliable reporting."
    ],
    "ifAffected": [
      "If the clip targets or threatens someone, preserve its source and report harmful content."
    ],
    "prevention": [
      "Pause before sharing emotionally charged or sensational recordings."
    ],
    "lesson": "Do not treat AI detectors or visual clues alone as definitive proof."
  },
  {
    "id": "AI-010",
    "title": "Check a fake AI investment adviser or trading bot",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "AI investment impersonation",
    "risk": "high",
    "phrases": [
      "An AI trading bot guarantees daily profit if I deposit",
      "A chatbot says it can double my crypto using an AI strategy",
      "An AI investment adviser wants me to pay to unlock withdrawals"
    ],
    "keywords": [
      "trading",
      "guarantees",
      "daily",
      "profit",
      "deposit",
      "chatbot",
      "says",
      "double",
      "crypto",
      "using",
      "strategy",
      "investment",
      "adviser",
      "wants",
      "unlock",
      "withdrawals"
    ],
    "summary": "Fraudulent schemes may use AI branding, dashboards and chatbots to create a false impression of expertise or automated profits.",
    "immediateActions": [
      "Do not deposit more money or pay withdrawal-unlock fees."
    ],
    "steps": [
      "Verify the company, operators and regulatory status independently.",
      "Check whether returns and risks are transparently explained.",
      "Avoid granting wallet access or sharing exchange credentials."
    ],
    "ifAffected": [
      "If funds were sent, contact your bank or exchange promptly and preserve records."
    ],
    "prevention": [
      "Be wary of guaranteed returns and opaque trading systems."
    ],
    "lesson": "AI branding does not validate an investment or guarantee performance."
  },
  {
    "id": "AI-011",
    "title": "Respond to a fake identity-verification video request",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "synthetic identity and liveness fraud",
    "risk": "high",
    "phrases": [
      "A website asks me to record my face and ID for an unknown job",
      "Someone wants a selfie video holding my passport over WhatsApp",
      "An online service asks for a face scan before I know who runs it"
    ],
    "keywords": [
      "website",
      "asks",
      "record",
      "face",
      "unknown",
      "someone",
      "wants",
      "selfie",
      "video",
      "holding",
      "passport",
      "over",
      "whatsapp",
      "online",
      "service",
      "asks",
      "face",
      "scan",
      "before",
      "know",
      "runs"
    ],
    "summary": "Selfie video, identity documents and liveness recordings can be sensitive and may be misused if collected by an unverified service.",
    "immediateActions": [
      "Do not upload identity material until the organisation is verified."
    ],
    "steps": [
      "Find the service's official website and privacy information independently.",
      "Confirm why the data is needed, how it is protected and how long it is retained.",
      "Use only the verified service's secure submission process."
    ],
    "ifAffected": [
      "If exposed, contact the issuing authority or service provider for guidance and monitor for misuse."
    ],
    "prevention": [
      "Minimise identity data sharing and avoid sending documents through unsolicited chats."
    ],
    "lesson": "A request for biometric or identity data deserves stronger verification."
  },
  {
    "id": "AI-012",
    "title": "Verify a message that appears to come from your own voice or image",
    "category": "ai-scams",
    "platforms": [
      "Social media",
      "Messaging",
      "Email",
      "Voice and video"
    ],
    "threat": "synthetic self-impersonation and extortion",
    "risk": "high",
    "phrases": [
      "Someone sent me an AI video of myself asking for money",
      "A fake voice recording using my voice is being used to threaten me",
      "Someone created a deepfake of me and is demanding payment"
    ],
    "keywords": [
      "someone",
      "sent",
      "video",
      "myself",
      "asking",
      "money",
      "fake",
      "voice",
      "recording",
      "using",
      "voice",
      "being",
      "used",
      "threaten",
      "someone",
      "created",
      "deepfake",
      "demanding",
      "payment"
    ],
    "summary": "Synthetic media can be used for impersonation, harassment or extortion. Paying does not guarantee the material will be deleted or the threats will stop.",
    "immediateActions": [
      "Do not pay or send more private material under pressure."
    ],
    "steps": [
      "Preserve the message, account details, URLs and timestamps securely.",
      "Report the content to the platform and restrict access to affected accounts.",
      "Tell a trusted person and seek appropriate local support if threats are credible."
    ],
    "ifAffected": [
      "If intimate imagery or immediate physical threats are involved, seek specialist and appropriate official assistance."
    ],
    "prevention": [
      "Limit public access to source media and secure accounts used to impersonate you."
    ],
    "lesson": "Preserve evidence and prioritise safety rather than negotiating with extortionists."
  }
];
COACH_SCENARIOS.push(...AI_SCAM_SCENARIOS);


const AUTHENTICATION_SCENARIOS: CoachScenario[] = [
  {
    "id": "AUTH-001",
    "title": "Stop repeated MFA approval prompts",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "MFA fatigue",
    "risk": "high",
    "phrases": [
      "Stop repeated MFA approval prompts",
      "MFA fatigue",
      "How do I deal with MFA fatigue"
    ],
    "keywords": [
      "mfa",
      "fatigue"
    ],
    "summary": "Repeated sign-in approval prompts you did not initiate may mean someone knows your password and is trying to get through multi-factor authentication.",
    "immediateActions": [
      "Deny every request you did not initiate; never approve one just to stop the notifications."
    ],
    "steps": [
      "Open the service directly and review recent sign-ins",
      "Change a reused or exposed password from a trusted device",
      "Revoke unfamiliar sessions and review MFA methods",
      "Contact the provider if access or recovery details changed."
    ],
    "ifAffected": [
      "If you approved a prompt, treat the account as potentially compromised: change the password, revoke sessions and tokens, reset MFA and inspect sensitive activity",
      "Secure the email account used for recovery."
    ],
    "prevention": [
      "Use number matching or phishing-resistant MFA where available",
      "Never approve an unexpected prompt."
    ],
    "lesson": "Repeated sign-in approval prompts you did not initiate may mean someone knows your password and is trying to get through multi-factor authentication."
  },
  {
    "id": "AUTH-002",
    "title": "Investigate an unexpected login approval",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "unexpected MFA push",
    "risk": "high",
    "phrases": [
      "Investigate an unexpected login approval",
      "unexpected MFA push",
      "How do I deal with unexpected MFA push"
    ],
    "keywords": [
      "unexpected",
      "mfa",
      "push"
    ],
    "summary": "An unexpected authenticator or login approval request can indicate an attempted sign-in, but does not alone prove access succeeded.",
    "immediateActions": [
      "Reject the request and do not share any code."
    ],
    "steps": [
      "Check the account's security activity through its official app or site",
      "If the password is reused or exposed, replace it with a unique one",
      "Review recovery methods and active sessions."
    ],
    "ifAffected": [
      "If you approved it or see an unfamiliar successful login, change credentials, revoke sessions and contact the provider."
    ],
    "prevention": [
      "Approve only sign-ins you personally initiated and can match to the correct service and device."
    ],
    "lesson": "An unexpected authenticator or login approval request can indicate an attempted sign-in, but does not alone prove access succeeded."
  },
  {
    "id": "AUTH-003",
    "title": "Respond to a stolen login session",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "session hijacking",
    "risk": "high",
    "phrases": [
      "Respond to a stolen login session",
      "session hijacking",
      "How do I deal with session hijacking"
    ],
    "keywords": [
      "session",
      "hijacking"
    ],
    "summary": "A stolen session token or cookie can let an attacker use an already authenticated session, sometimes without knowing the password.",
    "immediateActions": [
      "Use the service's official security page to sign out all sessions and revoke unknown devices; secure the account from a trusted device."
    ],
    "steps": [
      "Change the password, enable strong MFA, revoke suspicious app access and review account changes",
      "Update the browser and device, remove suspicious extensions and run a reputable security scan."
    ],
    "ifAffected": [
      "Contact the provider if sessions return or recovery details were changed",
      "Secure linked email and financial accounts, and preserve relevant alerts."
    ],
    "prevention": [
      "Keep browsers updated, avoid untrusted extensions and never share session files or browser profiles."
    ],
    "lesson": "A stolen session token or cookie can let an attacker use an already authenticated session, sometimes without knowing the password."
  },
  {
    "id": "AUTH-004",
    "title": "Remove unknown active sessions",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "unknown active sessions",
    "risk": "high",
    "phrases": [
      "Remove unknown active sessions",
      "unknown active sessions",
      "How do I deal with unknown active sessions"
    ],
    "keywords": [
      "unknown",
      "active",
      "sessions"
    ],
    "summary": "An unfamiliar device or location in a session list may indicate unauthorised access, though location estimates can be imprecise.",
    "immediateActions": [
      "Sign out sessions you cannot identify and change the password if the activity is genuinely unfamiliar."
    ],
    "steps": [
      "Review sign-in timestamps, device details, recovery methods and connected apps",
      "Revoke unknown sessions and tokens; enable MFA and check for forwarding rules or account changes."
    ],
    "ifAffected": [
      "If access persists, use the provider's recovery process and contact support through an official channel."
    ],
    "prevention": [
      "Review active sessions periodically and sign out on shared devices."
    ],
    "lesson": "An unfamiliar device or location in a session list may indicate unauthorised access, though location estimates can be imprecise."
  },
  {
    "id": "AUTH-005",
    "title": "Review suspicious third-party app permissions",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "OAuth consent phishing",
    "risk": "high",
    "phrases": [
      "Review suspicious third-party app permissions",
      "OAuth consent phishing",
      "How do I deal with OAuth consent phishing"
    ],
    "keywords": [
      "oauth",
      "consent",
      "phishing"
    ],
    "summary": "A malicious app may ask you to grant access to email, files, contacts or account data through a legitimate sign-in screen.",
    "immediateActions": [
      "Do not approve unexpected permissions; close the page and access the service independently."
    ],
    "steps": [
      "Review connected apps and authorised services in the account's official security settings",
      "Revoke access you do not recognise, then review account activity and change credentials if exposed."
    ],
    "ifAffected": [
      "If data may have been accessed, secure affected services, notify relevant organisations and monitor for misuse."
    ],
    "prevention": [
      "Check the app publisher, requested permissions and purpose before granting access",
      "A familiar sign-in page does not make the requesting app trustworthy."
    ],
    "lesson": "A malicious app may ask you to grant access to email, files, contacts or account data through a legitimate sign-in screen."
  },
  {
    "id": "AUTH-006",
    "title": "Check an unexpected passkey or QR sign-in request",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "passkey QR abuse",
    "risk": "high",
    "phrases": [
      "Check an unexpected passkey or QR sign-in request",
      "passkey QR abuse",
      "How do I deal with passkey QR abuse"
    ],
    "keywords": [
      "passkey",
      "qr",
      "abuse"
    ],
    "summary": "Cross-device passkey sign-in can legitimately use a QR code, but an unexpected request or unfamiliar destination may be an attempt to link an attacker-controlled device.",
    "immediateActions": [
      "Do not scan or approve a QR code you did not request. Cancel the sign-in."
    ],
    "steps": [
      "Open the service directly and inspect passkeys, security keys and trusted devices",
      "Remove entries you cannot identify and review recent sign-ins."
    ],
    "ifAffected": [
      "If you approved an unknown device, revoke it, change account credentials where appropriate and contact the provider."
    ],
    "prevention": [
      "Start passkey sign-in yourself from the official service and verify the device being paired."
    ],
    "lesson": "Cross-device passkey sign-in can legitimately use a QR code, but an unexpected request or unfamiliar destination may be an attempt to link an attacker-controlled device."
  },
  {
    "id": "AUTH-007",
    "title": "Recover access after losing a passkey device",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "passkey device loss",
    "risk": "high",
    "phrases": [
      "Recover access after losing a passkey device",
      "passkey device loss",
      "How do I deal with passkey device loss"
    ],
    "keywords": [
      "passkey",
      "device",
      "loss"
    ],
    "summary": "Losing a device that stores a passkey does not always mean the account is lost; recovery depends on synced passkeys and the provider's recovery options.",
    "immediateActions": [
      "Use another trusted device or the provider's official account recovery process. Do not use recovery agents who contact you unsolicited."
    ],
    "steps": [
      "Check whether your passkey is synced through your trusted password manager or platform account",
      "Once recovered, review registered passkeys and remove credentials tied to a lost device if possible."
    ],
    "ifAffected": [
      "If the device was stolen, remotely lock or erase it where appropriate and secure its platform account, email and other important accounts."
    ],
    "prevention": [
      "Register more than one secure sign-in or recovery method where the service supports it; keep devices protected."
    ],
    "lesson": "Losing a device that stores a passkey does not always mean the account is lost; recovery depends on synced passkeys and the provider's recovery options."
  },
  {
    "id": "AUTH-008",
    "title": "Respond to suspected phone-number takeover",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "telecom number takeover",
    "risk": "high",
    "phrases": [
      "Respond to suspected phone-number takeover",
      "telecom number takeover",
      "How do I deal with telecom number takeover"
    ],
    "keywords": [
      "telecom",
      "number",
      "takeover"
    ],
    "summary": "A SIM swap or number port can let someone receive calls or SMS codes intended for you and may affect account recovery.",
    "immediateActions": [
      "Contact your mobile operator through an official channel immediately and ask it to secure the number and investigate unauthorised SIM changes."
    ],
    "steps": [
      "Contact important services through their official apps, especially email and finance providers",
      "Replace SMS-only recovery where stronger options are available, change exposed passwords and review sessions."
    ],
    "ifAffected": [
      "Ask providers to review account activity and transactions",
      "Preserve operator messages and report unauthorised changes promptly."
    ],
    "prevention": [
      "Protect your mobile account with a strong account PIN and reduce reliance on SMS recovery where possible."
    ],
    "lesson": "A SIM swap or number port can let someone receive calls or SMS codes intended for you and may affect account recovery."
  },
  {
    "id": "AUTH-009",
    "title": "Secure a compromised recovery email",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "recovery email compromise",
    "risk": "high",
    "phrases": [
      "Secure a compromised recovery email",
      "recovery email compromise",
      "How do I deal with recovery email compromise"
    ],
    "keywords": [
      "recovery",
      "email",
      "compromise"
    ],
    "summary": "Access to a recovery mailbox may let an attacker reset passwords for other accounts linked to it.",
    "immediateActions": [
      "Secure the email account first from a trusted device; change its password and revoke unknown sessions."
    ],
    "steps": [
      "Enable strong MFA, inspect forwarding rules, filters, delegates, recovery details and connected apps",
      "Then review accounts that use this mailbox for password resets."
    ],
    "ifAffected": [
      "Use each affected service's official recovery flow, revoke sessions and notify providers if you cannot regain control."
    ],
    "prevention": [
      "Use a unique email password, strong MFA and a recovery address or method you control."
    ],
    "lesson": "Access to a recovery mailbox may let an attacker reset passwords for other accounts linked to it."
  },
  {
    "id": "AUTH-010",
    "title": "Protect exposed backup authentication codes",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "backup code exposure",
    "risk": "high",
    "phrases": [
      "Protect exposed backup authentication codes",
      "backup code exposure",
      "How do I deal with backup code exposure"
    ],
    "keywords": [
      "backup",
      "code",
      "exposure"
    ],
    "summary": "Backup codes can bypass a normal second factor. Anyone who obtains unused codes may be able to access the account.",
    "immediateActions": [
      "Treat exposed codes as compromised and generate a new set through the official account security settings."
    ],
    "steps": [
      "Revoke or regenerate all backup codes, review sessions and sign-in activity, and change the password if it may also be exposed."
    ],
    "ifAffected": [
      "If you see unfamiliar access, revoke sessions and contact the provider; secure linked recovery accounts too."
    ],
    "prevention": [
      "Store backup codes offline in a secure place and never send them in chats, email or screenshots."
    ],
    "lesson": "Backup codes can bypass a normal second factor. Anyone who obtains unused codes may be able to access the account."
  },
  {
    "id": "AUTH-011",
    "title": "Secure an account after an authenticator device is lost",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "authenticator device loss",
    "risk": "high",
    "phrases": [
      "Secure an account after an authenticator device is lost",
      "authenticator device loss",
      "How do I deal with authenticator device loss"
    ],
    "keywords": [
      "authenticator",
      "device",
      "loss"
    ],
    "summary": "A lost phone or authenticator device can affect access to time-based codes or approval prompts.",
    "immediateActions": [
      "Use a backup sign-in method or official recovery process; do not pay an unsolicited recovery service."
    ],
    "steps": [
      "After regaining access, remove the lost device's authenticator registration, set up a new trusted authenticator and regenerate backup codes",
      "Secure the device platform account."
    ],
    "ifAffected": [
      "If the device was stolen, remotely lock it, contact your mobile operator if relevant and review important account sessions."
    ],
    "prevention": [
      "Keep backup codes securely and maintain a second trusted recovery option where supported."
    ],
    "lesson": "A lost phone or authenticator device can affect access to time-based codes or approval prompts."
  },
  {
    "id": "AUTH-012",
    "title": "Handle a password reset you did not request",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "unauthorised password reset",
    "risk": "high",
    "phrases": [
      "Handle a password reset you did not request",
      "unauthorised password reset",
      "How do I deal with unauthorised password reset"
    ],
    "keywords": [
      "unauthorised",
      "password",
      "reset"
    ],
    "summary": "An unexpected reset message may mean someone entered your address or initiated a reset; it does not by itself prove account access.",
    "immediateActions": [
      "Do not share the reset link or code, and do not click unexpected links. Open the service directly."
    ],
    "steps": [
      "Check recent sign-ins and recovery details",
      "Use a unique password if needed, enable MFA and revoke sessions you do not recognise."
    ],
    "ifAffected": [
      "If the password was changed without you, use the official recovery flow and secure the linked email account immediately."
    ],
    "prevention": [
      "Ignore unsolicited reset links and never disclose reset codes to another person."
    ],
    "lesson": "An unexpected reset message may mean someone entered your address or initiated a reset; it does not by itself prove account access."
  },
  {
    "id": "AUTH-013",
    "title": "Respond to a suspected password manager compromise",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "password vault compromise",
    "risk": "high",
    "phrases": [
      "Respond to a suspected password manager compromise",
      "password vault compromise",
      "How do I deal with password vault compromise"
    ],
    "keywords": [
      "password",
      "vault",
      "compromise"
    ],
    "summary": "If a password manager vault or master password is exposed, multiple saved accounts may be at risk.",
    "immediateActions": [
      "Use a trusted device to secure the password manager account and follow its official incident guidance. Do not enter the master password into a link from a message."
    ],
    "steps": [
      "Change the master password if exposed, revoke other sessions and enable strong MFA",
      "Prioritise changing passwords for email, finance and other critical accounts; review vault sharing and recovery settings."
    ],
    "ifAffected": [
      "Contact the password manager if you cannot secure the vault",
      "Assume stored credentials may be exposed and rotate them from the official services."
    ],
    "prevention": [
      "Use a unique strong master password, MFA, device security and caution with fake vault-unlock pages."
    ],
    "lesson": "If a password manager vault or master password is exposed, multiple saved accounts may be at risk."
  },
  {
    "id": "AUTH-014",
    "title": "Avoid leaving credentials on a shared device",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "shared device credential exposure",
    "risk": "high",
    "phrases": [
      "Avoid leaving credentials on a shared device",
      "shared device credential exposure",
      "How do I deal with shared device credential exposure"
    ],
    "keywords": [
      "shared",
      "device",
      "credential",
      "exposure"
    ],
    "summary": "A public or shared computer may retain passwords, sessions, downloads or autofill data after use.",
    "immediateActions": [
      "Do not save credentials on the device. If you signed in, sign out and revoke that session from your own trusted device."
    ],
    "steps": [
      "Check whether the browser saved passwords or offered to remember the session",
      "Review account activity, revoke sessions and change credentials if the device may have retained them."
    ],
    "ifAffected": [
      "If you entered sensitive information on an untrusted device, secure affected accounts from a trusted device and contact providers if needed."
    ],
    "prevention": [
      "Use a private device for sensitive accounts where possible; avoid saving passwords and never leave a session open."
    ],
    "lesson": "A public or shared computer may retain passwords, sessions, downloads or autofill data after use."
  },
  {
    "id": "AUTH-015",
    "title": "Check an account that stays signed in after a password change",
    "category": "authentication",
    "platforms": [
      "Online accounts",
      "Email",
      "Authenticator apps",
      "Mobile devices"
    ],
    "threat": "persistent sessions after password change",
    "risk": "high",
    "phrases": [
      "Check an account that stays signed in after a password change",
      "persistent sessions after password change",
      "How do I deal with persistent sessions after password change"
    ],
    "keywords": [
      "persistent",
      "sessions",
      "after",
      "password",
      "change"
    ],
    "summary": "Some services keep existing sessions or app tokens active after a password change, so changing the password alone may not end an attacker's access.",
    "immediateActions": [
      "Use the account's security settings to sign out all devices and revoke unfamiliar sessions and connected app tokens."
    ],
    "steps": [
      "Change the password from a trusted device, enable MFA and review recovery details, app passwords, OAuth grants and recent activity",
      "Check the provider's guidance on session expiry."
    ],
    "ifAffected": [
      "If suspicious access continues, contact the provider through its official support channel and secure linked email and recovery accounts."
    ],
    "prevention": [
      "After suspected compromise, explicitly revoke sessions and tokens rather than assuming a password change invalidates them."
    ],
    "lesson": "Some services keep existing sessions or app tokens active after a password change, so changing the password alone may not end an attacker's access."
  }
];
COACH_SCENARIOS.push(...AUTHENTICATION_SCENARIOS);


const BROWSER_SCENARIOS: CoachScenario[] = [
  {
    "id": "WEB-001",
    "title": "Review a suspicious browser extension",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "malicious browser extension",
    "risk": "high",
    "phrases": [
      "Review a suspicious browser extension",
      "malicious browser extension",
      "How do I handle malicious browser extension"
    ],
    "keywords": [
      "malicious",
      "browser",
      "extension"
    ],
    "summary": "An extension may read browsing data, alter pages or capture information depending on its permissions and behaviour.",
    "immediateActions": [
      "Do not enter sensitive information while you investigate; disable an extension you do not recognise or trust."
    ],
    "steps": [
      "Review installed extensions and their permissions in the browser's official settings",
      "Remove suspicious items, update the browser and check for unfamiliar changes to search, homepage or proxy settings."
    ],
    "ifAffected": [
      "If credentials may have been exposed, change them from a trusted device, revoke sessions and review account activity."
    ],
    "prevention": [
      "Install extensions only from trusted publishers, check requested permissions and periodically remove unused extensions."
    ],
    "lesson": "An extension may read browsing data, alter pages or capture information depending on its permissions and behaviour."
  },
  {
    "id": "WEB-002",
    "title": "Avoid fake browser update alerts",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "fake browser update",
    "risk": "high",
    "phrases": [
      "Avoid fake browser update alerts",
      "fake browser update",
      "How do I handle fake browser update"
    ],
    "keywords": [
      "fake",
      "browser",
      "update"
    ],
    "summary": "A webpage claiming your browser is out of date may be trying to make you download an untrusted installer.",
    "immediateActions": [
      "Do not download or run the file offered by the webpage."
    ],
    "steps": [
      "Close the tab, open the browser's built-in About or Update page and check for updates there",
      "Delete any suspicious download without opening it."
    ],
    "ifAffected": [
      "If you ran the installer, disconnect from sensitive accounts, use reputable security tools and seek trusted technical help; change exposed passwords from a clean device."
    ],
    "prevention": [
      "Update browsers through their built-in updater or official app store, never through pop-up links."
    ],
    "lesson": "A webpage claiming your browser is out of date may be trying to make you download an untrusted installer."
  },
  {
    "id": "WEB-003",
    "title": "Handle deceptive browser notification requests",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "malicious web notifications",
    "risk": "high",
    "phrases": [
      "Handle deceptive browser notification requests",
      "malicious web notifications",
      "How do I handle malicious web notifications"
    ],
    "keywords": [
      "malicious",
      "web",
      "notifications"
    ],
    "summary": "A site may ask for notification permission and then send deceptive alerts or fake security warnings.",
    "immediateActions": [
      "Do not allow notifications from an unfamiliar site; close the prompt or deny permission."
    ],
    "steps": [
      "Review site notification permissions in browser settings and remove unfamiliar allowed sites",
      "Do not click alerts claiming your device is infected or your account is locked."
    ],
    "ifAffected": [
      "If you clicked an alert and entered credentials, change the password through the official service and revoke suspicious sessions."
    ],
    "prevention": [
      "Grant notification permission only when the site has a clear, trusted reason to send updates."
    ],
    "lesson": "A site may ask for notification permission and then send deceptive alerts or fake security warnings."
  },
  {
    "id": "WEB-004",
    "title": "Respond to a fake technical-support pop-up",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "tech support pop-up scam",
    "risk": "high",
    "phrases": [
      "Respond to a fake technical-support pop-up",
      "tech support pop-up scam",
      "How do I handle tech support pop-up scam"
    ],
    "keywords": [
      "tech",
      "support",
      "pop-up",
      "scam"
    ],
    "summary": "A webpage may display alarming warnings and a phone number to pressure you into calling a fake support agent.",
    "immediateActions": [
      "Do not call the displayed number, install remote-access software or share payment details."
    ],
    "steps": [
      "Close the tab or browser",
      "If it will not close, use the device's normal app controls to exit",
      "Run a reputable security scan if a download was opened."
    ],
    "ifAffected": [
      "If you gave remote access, disconnect the device from the internet, contact your bank from another device if financial accounts were exposed, and get trusted technical help to remove access."
    ],
    "prevention": [
      "Real security alerts should be checked through the operating system or security app, not a phone number in a webpage."
    ],
    "lesson": "A webpage may display alarming warnings and a phone number to pressure you into calling a fake support agent."
  },
  {
    "id": "WEB-005",
    "title": "Check an unexpected browser download",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "unexpected or deceptive download",
    "risk": "high",
    "phrases": [
      "Check an unexpected browser download",
      "unexpected or deceptive download",
      "How do I handle unexpected or deceptive download"
    ],
    "keywords": [
      "unexpected",
      "or",
      "deceptive",
      "download"
    ],
    "summary": "An unsolicited download may be a harmful installer, disguised document or unwanted application.",
    "immediateActions": [
      "Do not open the file or enable extra permissions to view it."
    ],
    "steps": [
      "Check the file name, type and source without launching it",
      "Delete it if unexpected, then update the browser and operating system",
      "Scan with reputable security software if needed."
    ],
    "ifAffected": [
      "If opened or installed, treat the device as potentially exposed and secure important accounts from another trusted device."
    ],
    "prevention": [
      "Download files only from sources you independently trust and avoid unexpected attachments or installers."
    ],
    "lesson": "An unsolicited download may be a harmful installer, disguised document or unwanted application."
  },
  {
    "id": "WEB-006",
    "title": "Secure browser synchronisation across devices",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "browser sync account compromise",
    "risk": "high",
    "phrases": [
      "Secure browser synchronisation across devices",
      "browser sync account compromise",
      "How do I handle browser sync account compromise"
    ],
    "keywords": [
      "browser",
      "sync",
      "account",
      "compromise"
    ],
    "summary": "A compromised browser-sync account may expose saved passwords, bookmarks, browsing data or extensions across devices.",
    "immediateActions": [
      "Review the sync account's security activity and sign out devices you do not recognise."
    ],
    "steps": [
      "Secure the account's email and password, enable MFA, inspect synced passwords and extensions, and remove unfamiliar devices",
      "Review whether sync is enabled on shared computers."
    ],
    "ifAffected": [
      "If saved credentials may be exposed, change critical passwords from a trusted device and revoke sessions on affected services."
    ],
    "prevention": [
      "Protect the account that controls browser sync and avoid syncing sensitive data to devices you do not control."
    ],
    "lesson": "A compromised browser-sync account may expose saved passwords, bookmarks, browsing data or extensions across devices."
  },
  {
    "id": "WEB-007",
    "title": "Review browser password and autofill exposure",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "browser autofill exposure",
    "risk": "high",
    "phrases": [
      "Review browser password and autofill exposure",
      "browser autofill exposure",
      "How do I handle browser autofill exposure"
    ],
    "keywords": [
      "browser",
      "autofill",
      "exposure"
    ],
    "summary": "Saved passwords, payment details and autofill data can be exposed if a browser profile or device is shared or compromised.",
    "immediateActions": [
      "Avoid using autofill on an untrusted or shared device and sign out of accounts you opened there."
    ],
    "steps": [
      "Review saved passwords and payment methods, remove entries stored on shared devices, secure the browser profile and enable device locking",
      "Use a reputable password manager where appropriate."
    ],
    "ifAffected": [
      "Change credentials that may have been exposed and contact the card issuer if payment details were misused."
    ],
    "prevention": [
      "Use device encryption and a strong screen lock; do not save credentials on public computers."
    ],
    "lesson": "Saved passwords, payment details and autofill data can be exposed if a browser profile or device is shared or compromised."
  },
  {
    "id": "WEB-008",
    "title": "Investigate a browser certificate or HTTPS warning",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "certificate or HTTPS warning",
    "risk": "high",
    "phrases": [
      "Investigate a browser certificate or HTTPS warning",
      "certificate or HTTPS warning",
      "How do I handle certificate or HTTPS warning"
    ],
    "keywords": [
      "certificate",
      "or",
      "https",
      "warning"
    ],
    "summary": "A certificate warning can indicate a misconfigured site, intercepted connection or unsafe destination; it should not be bypassed casually.",
    "immediateActions": [
      "Do not enter passwords, payment details or personal information on the page while the warning appears."
    ],
    "steps": [
      "Check the address carefully, retry on a trusted network and contact the site through independently verified details",
      "Avoid disabling browser security checks."
    ],
    "ifAffected": [
      "If credentials were entered despite the warning, change them through the genuine site and review account activity."
    ],
    "prevention": [
      "Keep browser security checks enabled and do not ignore certificate warnings for sensitive services."
    ],
    "lesson": "A certificate warning can indicate a misconfigured site, intercepted connection or unsafe destination; it should not be bypassed casually."
  },
  {
    "id": "WEB-009",
    "title": "Respond to unexpected browser redirects or search changes",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "browser hijacking",
    "risk": "high",
    "phrases": [
      "Respond to unexpected browser redirects or search changes",
      "browser hijacking",
      "How do I handle browser hijacking"
    ],
    "keywords": [
      "browser",
      "hijacking"
    ],
    "summary": "Repeated redirects, unfamiliar search engines or changed homepage settings may be caused by unwanted software or an extension.",
    "immediateActions": [
      "Do not sign in after an unexpected redirect; close the page and avoid its prompts."
    ],
    "steps": [
      "Review extensions, homepage, search engine, proxy and notification settings",
      "Remove unfamiliar items, update the browser and scan the device with reputable security software."
    ],
    "ifAffected": [
      "If you entered credentials on a redirected page, change them through the official service and revoke active sessions."
    ],
    "prevention": [
      "Install software carefully and review browser settings after installing new applications."
    ],
    "lesson": "Repeated redirects, unfamiliar search engines or changed homepage settings may be caused by unwanted software or an extension."
  },
  {
    "id": "WEB-010",
    "title": "Check an unfamiliar VPN or proxy configuration",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "untrusted proxy or VPN",
    "risk": "high",
    "phrases": [
      "Check an unfamiliar VPN or proxy configuration",
      "untrusted proxy or VPN",
      "How do I handle untrusted proxy or VPN"
    ],
    "keywords": [
      "untrusted",
      "proxy",
      "or",
      "vpn"
    ],
    "summary": "An unknown proxy or VPN may route traffic through a party you do not trust or interfere with secure connections.",
    "immediateActions": [
      "Avoid sensitive sign-ins while an unexplained network setting is active."
    ],
    "steps": [
      "Review VPN and proxy settings on the device and browser",
      "Remove configurations you did not set, check installed apps and extensions, and contact your network administrator if the device is managed."
    ],
    "ifAffected": [
      "If account credentials were entered while traffic may have been intercepted, change them from a trusted network and review sessions."
    ],
    "prevention": [
      "Use reputable VPN services and avoid configuration profiles or certificates from unknown sources."
    ],
    "lesson": "An unknown proxy or VPN may route traffic through a party you do not trust or interfere with secure connections."
  },
  {
    "id": "WEB-011",
    "title": "Respond to suspicious clipboard replacement",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "clipboard hijacking",
    "risk": "high",
    "phrases": [
      "Respond to suspicious clipboard replacement",
      "clipboard hijacking",
      "How do I handle clipboard hijacking"
    ],
    "keywords": [
      "clipboard",
      "hijacking"
    ],
    "summary": "Malware or a deceptive page may alter copied text, including payment addresses or commands, before it is pasted.",
    "immediateActions": [
      "Do not submit copied payment details or commands until you verify the pasted content."
    ],
    "steps": [
      "For payments, compare the full recipient details with a trusted source before confirming",
      "Close suspicious pages, review recent downloads and scan the device if clipboard changes recur."
    ],
    "ifAffected": [
      "If a transfer went to the wrong recipient, contact the bank or payment provider immediately; preserve transaction details."
    ],
    "prevention": [
      "Verify important copied values after pasting, especially account numbers, wallet addresses and commands."
    ],
    "lesson": "Malware or a deceptive page may alter copied text, including payment addresses or commands, before it is pasted."
  },
  {
    "id": "WEB-012",
    "title": "Avoid fake CAPTCHA instructions",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "fake CAPTCHA or ClickFix prompt",
    "risk": "high",
    "phrases": [
      "Avoid fake CAPTCHA instructions",
      "fake CAPTCHA or ClickFix prompt",
      "How do I handle fake CAPTCHA or ClickFix prompt"
    ],
    "keywords": [
      "fake",
      "captcha",
      "or",
      "clickfix",
      "prompt"
    ],
    "summary": "Some deceptive pages imitate human-verification checks and instruct visitors to paste commands or run scripts on their devices.",
    "immediateActions": [
      "Do not paste commands into system tools or run instructions from a webpage to prove you are human."
    ],
    "steps": [
      "Close the page",
      "If you followed its instructions, disconnect from sensitive accounts, run reputable security checks and seek trusted technical assistance."
    ],
    "ifAffected": [
      "Change exposed passwords from a clean device, revoke sessions and contact financial providers if payment access may be affected."
    ],
    "prevention": [
      "A normal CAPTCHA should not require you to run terminal commands, PowerShell scripts or unknown applications."
    ],
    "lesson": "Some deceptive pages imitate human-verification checks and instruct visitors to paste commands or run scripts on their devices."
  },
  {
    "id": "WEB-013",
    "title": "Review unexpected camera or microphone permission",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "browser camera or microphone abuse",
    "risk": "high",
    "phrases": [
      "Review unexpected camera or microphone permission",
      "browser camera or microphone abuse",
      "How do I handle browser camera or microphone abuse"
    ],
    "keywords": [
      "browser",
      "camera",
      "or",
      "microphone",
      "abuse"
    ],
    "summary": "A website may request camera or microphone access for legitimate functions, but an unexpected request can expose private audio or video.",
    "immediateActions": [
      "Deny permission unless you initiated a trusted feature that needs it."
    ],
    "steps": [
      "Review site permissions in browser settings, revoke access for unfamiliar sites and close tabs you do not recognise",
      "Check operating-system privacy controls too."
    ],
    "ifAffected": [
      "If private content may have been captured or shared, preserve relevant evidence, report the site and seek appropriate support."
    ],
    "prevention": [
      "Allow camera and microphone access only for trusted sites and only when needed."
    ],
    "lesson": "A website may request camera or microphone access for legitimate functions, but an unexpected request can expose private audio or video."
  },
  {
    "id": "WEB-014",
    "title": "Check a suspicious browser profile or managed setting",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "unauthorised browser management",
    "risk": "high",
    "phrases": [
      "Check a suspicious browser profile or managed setting",
      "unauthorised browser management",
      "How do I handle unauthorised browser management"
    ],
    "keywords": [
      "unauthorised",
      "browser",
      "management"
    ],
    "summary": "Unexpected managed-by-organisation messages, policies or locked settings may indicate a legitimate work policy or an unwanted configuration.",
    "immediateActions": [
      "Do not remove work or school management controls without checking with the administrator; if it is a personal device, investigate the unexpected change."
    ],
    "steps": [
      "Check whether the device belongs to an employer or school",
      "On a personal device, review installed profiles, applications and browser policies and seek trusted technical help before changing system settings."
    ],
    "ifAffected": [
      "If an unknown profile or app was installed, secure accounts from another device and get help removing it safely."
    ],
    "prevention": [
      "Install management profiles only when you understand who controls the device and why the profile is required."
    ],
    "lesson": "Unexpected managed-by-organisation messages, policies or locked settings may indicate a legitimate work policy or an unwanted configuration."
  },
  {
    "id": "WEB-015",
    "title": "Protect browsing sessions on a shared computer",
    "category": "browser",
    "platforms": [
      "Web browsers",
      "Desktop",
      "Mobile"
    ],
    "threat": "shared browser profile exposure",
    "risk": "high",
    "phrases": [
      "Protect browsing sessions on a shared computer",
      "shared browser profile exposure",
      "How do I handle shared browser profile exposure"
    ],
    "keywords": [
      "shared",
      "browser",
      "profile",
      "exposure"
    ],
    "summary": "A shared browser may retain open tabs, downloads, saved passwords, history or account sessions after a user leaves.",
    "immediateActions": [
      "Sign out of sensitive services and do not save passwords or choose remember-me on a shared computer."
    ],
    "steps": [
      "Close private account tabs, clear session data where appropriate and remove downloaded sensitive files",
      "From your own device, review active sessions and sign out the shared computer."
    ],
    "ifAffected": [
      "If you cannot confirm that you signed out, revoke the session remotely and change credentials if they may have been saved."
    ],
    "prevention": [
      "Use guest or private browsing where appropriate, but still sign out; private mode does not guarantee all traces are erased."
    ],
    "lesson": "A shared browser may retain open tabs, downloads, saved passwords, history or account sessions after a user leaves."
  }
];
COACH_SCENARIOS.push(...BROWSER_SCENARIOS);

const NETWORK_SCENARIOS: CoachScenario[] = [
  {
    "id": "NET-001",
    "title": "Avoid fake public Wi-Fi hotspots",
    "threat": "public Wi-Fi evil twin",
    "risk": "high",
    "phrases": [
      "A public WiFi name looks almost identical to the cafe network",
      "Someone created a fake hotspot with the same name",
      "How do I check an evil twin public WiFi"
    ],
    "keywords": [
      "public wifi",
      "evil twin",
      "fake hotspot"
    ],
    "summary": "A malicious hotspot can imitate a legitimate network name and intercept or manipulate traffic. A familiar network name does not prove authenticity.",
    "immediateActions": [
      "Disconnect and switch to mobile data or a trusted connection.",
      "Do not continue sensitive activity on the suspicious hotspot."
    ],
    "steps": [
      "Ask venue staff to confirm the exact network name and access process.",
      "Forget the suspicious network and disable automatic connection.",
      "Use HTTPS and a reputable VPN where appropriate, without treating either as proof the hotspot is safe."
    ],
    "ifAffected": [
      "Change credentials entered while connected from a trusted connection and revoke unfamiliar sessions.",
      "Contact your bank promptly if financial details may have been exposed."
    ],
    "prevention": [
      "Confirm public network details with the provider.",
      "Disable auto-join for public hotspots and avoid sensitive transactions on unverified networks."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "A malicious hotspot can imitate a legitimate network name and intercept or manipulate traffic. A familiar network name does not prove authenticity."
  },
  {
    "id": "NET-002",
    "title": "Avoid fake captive portal sign-in pages",
    "threat": "captive portal credential phishing",
    "risk": "high",
    "phrases": [
      "Public WiFi login page asks for my email password",
      "The hotspot sign in page wants my bank details",
      "A cafe WiFi portal asks for my social media password"
    ],
    "keywords": [
      "captive portal",
      "wifi login page",
      "portal password"
    ],
    "summary": "A portal may request limited access details, but it should not need your email, banking or social account password.",
    "immediateActions": [
      "Do not enter account passwords, OTPs or card details.",
      "Disconnect if the page impersonates another service."
    ],
    "steps": [
      "Confirm the access process with venue staff.",
      "Check the page address and avoid unexpected downloads or updates.",
      "Provide only information genuinely needed for network access."
    ],
    "ifAffected": [
      "Change any password submitted and revoke other sessions.",
      "Contact your bank or card provider if payment details were entered."
    ],
    "prevention": [
      "Treat unrelated credential requests as phishing indicators.",
      "Use mobile data when the portal cannot be verified."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "A portal may request limited access details, but it should not need your email, banking or social account password."
  },
  {
    "id": "NET-003",
    "title": "Protect sensitive accounts on open Wi-Fi",
    "threat": "unsecured public Wi-Fi exposure",
    "risk": "high",
    "phrases": [
      "Is it safe to log into my bank on open public WiFi",
      "I need to make a payment using airport free WiFi",
      "Can someone see my information on unsecured WiFi"
    ],
    "keywords": [
      "open wifi",
      "public wifi",
      "unsecured network"
    ],
    "summary": "Open Wi-Fi can expose users to tracking, deceptive network operators and unsafe local network conditions. HTTPS reduces exposure but does not make an untrusted network fully safe.",
    "immediateActions": [
      "Delay sensitive banking or account changes if possible.",
      "Disable file sharing and disconnect when finished."
    ],
    "steps": [
      "Prefer mobile data or a trusted personal hotspot for financial activity.",
      "Keep devices and apps updated; use HTTPS and multi-factor authentication.",
      "Never ignore certificate warnings."
    ],
    "ifAffected": [
      "Review account activity and report anything unfamiliar.",
      "Change credentials entered on a suspicious page."
    ],
    "prevention": [
      "Avoid automatic connection to open networks.",
      "Keep device sharing and discovery off on public networks."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Open Wi-Fi can expose users to tracking, deceptive network operators and unsafe local network conditions. HTTPS reduces exposure but does not make an untrusted network fully safe."
  },
  {
    "id": "NET-004",
    "title": "Change your router's default administrator password",
    "threat": "router default admin credentials",
    "risk": "high",
    "phrases": [
      "My home router still uses admin admin",
      "How do I secure the default password on my WiFi router",
      "Someone may know my router admin login"
    ],
    "keywords": [
      "router admin password",
      "default router password",
      "admin admin"
    ],
    "summary": "Default router administrator credentials may be publicly known and allow others to change network settings.",
    "immediateActions": [
      "Do not share the router administrator password.",
      "If access is suspected, use the official management process from a trusted device."
    ],
    "steps": [
      "Find the official management address in manufacturer or ISP documentation.",
      "Set a unique strong administrator password.",
      "Review remote administration and disable it if unnecessary."
    ],
    "ifAffected": [
      "Change the administrator password and review DNS, Wi-Fi, connected devices and remote access.",
      "Contact your ISP if you cannot regain control."
    ],
    "prevention": [
      "Replace default credentials during setup.",
      "Keep firmware current and use a separate strong Wi-Fi password."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Default router administrator credentials may be publicly known and allow others to change network settings."
  },
  {
    "id": "NET-005",
    "title": "Check unexpected DNS changes on your router",
    "threat": "router DNS tampering",
    "risk": "high",
    "phrases": [
      "My router DNS settings changed and I did not change them",
      "Websites open strange pages on my home WiFi",
      "Could someone have changed my WiFi DNS server"
    ],
    "keywords": [
      "router dns",
      "dns settings changed",
      "strange redirects"
    ],
    "summary": "Unexpected DNS settings can redirect devices to misleading destinations. This may also result from misconfiguration or an ISP change.",
    "immediateActions": [
      "Avoid banking and sensitive sign-ins on the affected network.",
      "Do not follow payment or security prompts on redirected pages."
    ],
    "steps": [
      "Access router settings using verified manufacturer instructions.",
      "Record DNS settings and compare them with trusted ISP guidance.",
      "Change the router admin password, update firmware and review connected devices."
    ],
    "ifAffected": [
      "Change credentials entered on redirected pages from a trusted device.",
      "Contact your ISP if settings keep changing."
    ],
    "prevention": [
      "Use a strong router password and current firmware.",
      "Review DNS settings after unexplained redirects."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Unexpected DNS settings can redirect devices to misleading destinations. This may also result from misconfiguration or an ISP change."
  },
  {
    "id": "NET-006",
    "title": "Investigate unexpected network configuration changes",
    "threat": "rogue DHCP or network configuration",
    "risk": "high",
    "phrases": [
      "My phone got a strange gateway and DNS on home WiFi",
      "Devices are receiving unknown network settings",
      "I think a rogue DHCP server is changing my network"
    ],
    "keywords": [
      "rogue dhcp",
      "unknown gateway",
      "network configuration changed"
    ],
    "summary": "Unexpected gateway or DNS settings can indicate a misconfigured router, extender or unauthorised device supplying network configuration.",
    "immediateActions": [
      "Avoid sensitive activity until the settings are understood.",
      "Do not install network-fix apps suggested by pop-ups."
    ],
    "steps": [
      "Compare settings on more than one trusted device.",
      "Check whether you recently added an extender or mesh unit.",
      "Review router-connected devices and ask your ISP or administrator to investigate unfamiliar equipment."
    ],
    "ifAffected": [
      "Change credentials entered during suspicious redirects.",
      "Reset equipment only using official instructions after recording required settings."
    ],
    "prevention": [
      "Use authorised DHCP services only.",
      "Secure router and extender administration."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Unexpected gateway or DNS settings can indicate a misconfigured router, extender or unauthorised device supplying network configuration."
  },
  {
    "id": "NET-007",
    "title": "Respond to suspected DNS spoofing",
    "threat": "DNS spoofing or cache manipulation",
    "risk": "high",
    "phrases": [
      "My browser reaches a different website when I type the correct address",
      "I think my DNS is sending me to a fake website",
      "A known website resolves to a suspicious page"
    ],
    "keywords": [
      "dns spoofing",
      "dns poisoning",
      "wrong website"
    ],
    "summary": "DNS manipulation can send a familiar domain to an unintended destination. Redirects can have other causes, so verify before concluding the network is compromised.",
    "immediateActions": [
      "Do not enter credentials or payment details on the unexpected page.",
      "Use a trusted connection for sensitive accounts."
    ],
    "steps": [
      "Compare access from a separate trusted network or mobile connection.",
      "Review router DNS and device network configuration.",
      "Ask your ISP or administrator to investigate persistent mismatches."
    ],
    "ifAffected": [
      "Change credentials entered on a suspected fake page and revoke sessions.",
      "Contact financial providers if payment information may be exposed."
    ],
    "prevention": [
      "Keep routers and devices updated.",
      "Use trusted DNS settings and never bypass browser warnings."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "DNS manipulation can send a familiar domain to an unintended destination. Redirects can have other causes, so verify before concluding the network is compromised."
  },
  {
    "id": "NET-008",
    "title": "Respond to suspected HTTPS interception",
    "threat": "HTTPS interception or downgrade warning",
    "risk": "high",
    "phrases": [
      "My browser says the connection is not private on my home WiFi",
      "A website certificate warning appears only on one network",
      "Someone says bypass the HTTPS warning to continue"
    ],
    "keywords": [
      "https warning",
      "certificate interception",
      "connection not private"
    ],
    "summary": "Certificate warnings can result from incorrect device time, captive portals, misconfiguration or interception. They should not be bypassed just to reach a site.",
    "immediateActions": [
      "Do not enter passwords or payment details while the warning remains.",
      "Do not install unknown certificates or security profiles."
    ],
    "steps": [
      "Check device date and time and retry on a trusted network.",
      "Ask an authorised work or school administrator whether managed inspection is expected.",
      "Contact the website or network provider if the warning persists."
    ],
    "ifAffected": [
      "Change credentials entered after bypassing a warning.",
      "Seek trusted help if an unknown certificate was installed."
    ],
    "prevention": [
      "Keep device certificates and operating systems current.",
      "Treat certificate warnings as a reason to stop and investigate."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Certificate warnings can result from incorrect device time, captive portals, misconfiguration or interception. They should not be bypassed just to reach a site."
  },
  {
    "id": "NET-009",
    "title": "Verify a Wi-Fi hotspot before connecting",
    "threat": "SSID impersonation",
    "risk": "caution",
    "phrases": [
      "There are two WiFi networks with the same name",
      "A hotspot name has an extra character compared with the real one",
      "How do I know which public WiFi is genuine"
    ],
    "keywords": [
      "same wifi name",
      "ssid impersonation",
      "fake ssid"
    ],
    "summary": "Attackers can create network names that resemble a legitimate venue or provider. Similar names do not identify the real access point.",
    "immediateActions": [
      "Do not guess which network is genuine or enter credentials to test it.",
      "Ask the venue or network owner to confirm the exact network."
    ],
    "steps": [
      "Check exact spelling and access instructions with staff.",
      "Disable auto-join for networks you do not recognise.",
      "Forget networks you no longer use."
    ],
    "ifAffected": [
      "Change credentials entered on a suspicious portal.",
      "Review account activity if sensitive services were used."
    ],
    "prevention": [
      "Use saved trusted networks and confirm new public network details directly with the provider."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Attackers can create network names that resemble a legitimate venue or provider. Similar names do not identify the real access point."
  },
  {
    "id": "NET-010",
    "title": "Review unexpected Bluetooth pairing requests",
    "threat": "Bluetooth pairing abuse",
    "risk": "caution",
    "phrases": [
      "My phone keeps getting Bluetooth pairing requests from unknown devices",
      "A stranger wants to pair with my phone",
      "I see a Bluetooth device connected that I do not recognise"
    ],
    "keywords": [
      "unknown bluetooth device",
      "pairing request",
      "bluetooth connected"
    ],
    "summary": "Unsolicited Bluetooth pairing requests or unfamiliar connected devices may expose shared data or audio features, depending on permissions.",
    "immediateActions": [
      "Reject pairing requests you did not initiate.",
      "Turn Bluetooth off temporarily if repeated requests continue."
    ],
    "steps": [
      "Review paired devices and remove unfamiliar entries.",
      "Keep the operating system updated and use non-discoverable settings where available.",
      "Pair only with a device you can identify."
    ],
    "ifAffected": [
      "Review sharing permissions and remove unknown pairings.",
      "Check device and account activity if sensitive files may have been shared."
    ],
    "prevention": [
      "Do not accept unknown pairing prompts.",
      "Use confirmation or PIN protections where supported."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Unsolicited Bluetooth pairing requests or unfamiliar connected devices may expose shared data or audio features, depending on permissions."
  },
  {
    "id": "NET-011",
    "title": "Limit nearby file-sharing exposure",
    "threat": "nearby sharing exposure",
    "risk": "caution",
    "phrases": [
      "Anyone nearby can send files to my phone",
      "My Quick Share is visible to everyone",
      "How do I stop strangers sending AirDrop files"
    ],
    "keywords": [
      "quick share",
      "nearby share",
      "airdrop"
    ],
    "summary": "Nearby sharing can expose a device to unsolicited files or requests when visibility is set too broadly.",
    "immediateActions": [
      "Decline unexpected transfers and do not open unsolicited files.",
      "Set visibility to contacts or hidden/off when not sharing."
    ],
    "steps": [
      "Review AirDrop, Quick Share or equivalent settings.",
      "Confirm sender and file purpose before accepting.",
      "Keep the device updated and scan unexpected downloads."
    ],
    "ifAffected": [
      "Delete suspicious files without opening them and run a trusted security check if opened.",
      "Change credentials if a file led to a fake sign-in page."
    ],
    "prevention": [
      "Use restricted visibility and turn sharing off after use.",
      "Accept files only from people and devices you recognise."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Nearby sharing can expose a device to unsolicited files or requests when visibility is set too broadly."
  },
  {
    "id": "NET-012",
    "title": "Secure smart devices connected to your Wi-Fi",
    "threat": "IoT device weak security",
    "risk": "high",
    "phrases": [
      "My smart TV or camera still uses its default password",
      "How do I secure smart home devices on my WiFi",
      "Unknown smart devices are appearing on my router"
    ],
    "keywords": [
      "iot default password",
      "smart home device",
      "smart tv security"
    ],
    "summary": "Smart TVs, cameras and other connected devices can become entry points when they use default passwords, outdated software or unnecessary remote access.",
    "immediateActions": [
      "Change default credentials and disconnect devices you cannot identify or trust.",
      "Avoid exposing device management directly to the internet."
    ],
    "steps": [
      "Update firmware through the manufacturer's official app or site.",
      "Set unique passwords and enable multi-factor authentication where available.",
      "Review cloud access, remote viewing and network permissions."
    ],
    "ifAffected": [
      "Remove unknown accounts and sessions and reset affected credentials.",
      "Contact the manufacturer if remote access is suspected."
    ],
    "prevention": [
      "Choose vendors that provide security updates.",
      "Replace devices that no longer receive essential updates when practical."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Smart TVs, cameras and other connected devices can become entry points when they use default passwords, outdated software or unnecessary remote access."
  },
  {
    "id": "NET-013",
    "title": "Secure a smart camera with unexpected access",
    "threat": "smart camera unauthorised access",
    "risk": "high",
    "phrases": [
      "My security camera shows an unknown viewer",
      "Someone may be watching my home camera remotely",
      "My CCTV camera has an unfamiliar login"
    ],
    "keywords": [
      "camera unknown viewer",
      "cctv hacked",
      "camera remote access"
    ],
    "summary": "An unfamiliar camera session may indicate shared credentials, an exposed account or a configuration issue.",
    "immediateActions": [
      "Disable remote viewing temporarily if safe to do so.",
      "Do not engage an unknown viewer through the camera app."
    ],
    "steps": [
      "Change the camera account password from a trusted device and enable MFA.",
      "Review shared users, sessions, remote access and connected devices.",
      "Update firmware through the official app."
    ],
    "ifAffected": [
      "Revoke unknown users and sessions, preserve relevant logs and contact the vendor or installer.",
      "Consider appropriate support if private footage may have been accessed."
    ],
    "prevention": [
      "Use unique credentials and restrict camera administrators.",
      "Keep firmware current and disable unneeded remote access."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "An unfamiliar camera session may indicate shared credentials, an exposed account or a configuration issue."
  },
  {
    "id": "NET-014",
    "title": "Avoid fake router firmware updates",
    "threat": "malicious or fake router firmware",
    "risk": "high",
    "phrases": [
      "A website offers a router firmware update download",
      "Someone sent me a router update file on WhatsApp",
      "My router says install firmware from an unfamiliar link"
    ],
    "keywords": [
      "router firmware download",
      "fake firmware",
      "router update file"
    ],
    "summary": "Unofficial firmware files or fake update pages can compromise router operation and expose every device using the network.",
    "immediateActions": [
      "Do not install the file or follow the supplied link.",
      "Do not interrupt a legitimate update already in progress."
    ],
    "steps": [
      "Identify the exact router model and hardware revision.",
      "Check updates through the manufacturer's official support page or router interface.",
      "Follow official update instructions and verify the source."
    ],
    "ifAffected": [
      "If unofficial firmware was installed, contact the manufacturer or ISP for recovery guidance.",
      "Change router and Wi-Fi credentials after trusted firmware is restored."
    ],
    "prevention": [
      "Update only from the manufacturer or authorised provider.",
      "Avoid firmware attachments and third-party download mirrors."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Unofficial firmware files or fake update pages can compromise router operation and expose every device using the network."
  },
  {
    "id": "NET-015",
    "title": "Investigate unknown devices or unusual data use on Wi-Fi",
    "threat": "unknown devices and unusual network usage",
    "risk": "caution",
    "phrases": [
      "My WiFi data is finishing faster than usual and I do not know why",
      "Unknown devices are connected to my home router",
      "My router shows devices I cannot identify"
    ],
    "keywords": [
      "unknown wifi devices",
      "unusual data usage",
      "router connected devices"
    ],
    "summary": "Unexpected data use or unfamiliar device names can have benign explanations, including private device addresses, guests or automatic updates, but should be checked.",
    "immediateActions": [
      "Change the Wi-Fi password if there is strong reason to suspect unauthorised access.",
      "Pause sensitive activity if a device appears to be misusing the connection."
    ],
    "steps": [
      "Compare the router list with your phones, TVs, computers and smart devices.",
      "Check private or randomised MAC address settings before labelling an entry malicious.",
      "Review per-device data usage if available."
    ],
    "ifAffected": [
      "Change the Wi-Fi password and reconnect only trusted devices.",
      "Contact your ISP if unexplained usage continues."
    ],
    "prevention": [
      "Use WPA2-AES or WPA3 where supported and a strong unique Wi-Fi password.",
      "Review connected devices periodically and keep router firmware updated."
    ],
    "category": "network",
    "platforms": [
      "Wi-Fi",
      "Home routers",
      "Mobile devices",
      "Connected devices"
    ],
    "lesson": "Unexpected data use or unfamiliar device names can have benign explanations, including private device addresses, guests or automatic updates, but should be checked."
  }
];

COACH_SCENARIOS.push(...NETWORK_SCENARIOS);

const CLOUD_SCENARIOS: CoachScenario[] = [
  {
    "id": "CLOUD-001",
    "title": "Secure a cloud account after an unfamiliar sign-in",
    "threat": "cloud account compromise",
    "risk": "high",
    "phrases": [
      "My Google Drive shows a sign in I do not recognise",
      "Someone accessed my OneDrive account",
      "I received an alert about an unknown cloud account login"
    ],
    "keywords": [
      "cloud login",
      "google drive",
      "onedrive",
      "unknown sign in"
    ],
    "summary": "An unfamiliar cloud sign-in may expose stored files, backups and linked services. It may also be a location or device mismatch, so verify the activity.",
    "immediateActions": [
      "Use a trusted device to secure the account and sign out unfamiliar sessions.",
      "Do not approve unexpected sign-in prompts."
    ],
    "steps": [
      "Open the provider's official security page directly.",
      "Change the password, enable multi-factor authentication and review recovery methods.",
      "Check recent activity, connected apps and file-sharing changes."
    ],
    "ifAffected": [
      "Revoke unfamiliar sessions and third-party access.",
      "Review files for unexpected changes or sharing and notify affected collaborators."
    ],
    "prevention": [
      "Use a unique password and MFA.",
      "Keep recovery email and phone secure and review sign-in alerts."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "An unfamiliar cloud sign-in may expose stored files, backups and linked services. It may also be a location or device mismatch, so verify the activity."
  },
  {
    "id": "CLOUD-002",
    "title": "Check an unexpected cloud file-sharing invitation",
    "threat": "cloud sharing phishing",
    "risk": "high",
    "phrases": [
      "I received a Google Drive share from someone I do not know",
      "A stranger shared a document with me",
      "An unexpected OneDrive file invite asks me to sign in"
    ],
    "keywords": [
      "drive share",
      "shared document",
      "cloud invitation",
      "file invite"
    ],
    "summary": "Unexpected sharing invitations can be used to deliver phishing links, malicious files or deceptive login pages.",
    "immediateActions": [
      "Do not open the file or sign in through the invitation if you did not expect it.",
      "Do not download unexpected attachments."
    ],
    "steps": [
      "Verify the sender through a separate known channel.",
      "Open the cloud provider directly to inspect the invitation safely.",
      "Report and remove suspicious shares using the provider's controls."
    ],
    "ifAffected": [
      "If credentials were entered, change them through the official provider and revoke sessions.",
      "Scan downloaded files with reputable security tools."
    ],
    "prevention": [
      "Limit who can share files with you where settings allow.",
      "Treat unexpected documents and urgent instructions with caution."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Unexpected sharing invitations can be used to deliver phishing links, malicious files or deceptive login pages."
  },
  {
    "id": "CLOUD-003",
    "title": "Remove public access from a private cloud document",
    "threat": "public cloud link exposure",
    "risk": "high",
    "phrases": [
      "Anyone with the link can see my private Google Drive file",
      "I accidentally made a document public",
      "My OneDrive folder is shared with everyone"
    ],
    "keywords": [
      "anyone with link",
      "public document",
      "drive sharing",
      "folder shared"
    ],
    "summary": "A public or broadly shared link may expose private documents to people beyond the intended audience.",
    "immediateActions": [
      "Change link access to restricted immediately.",
      "Remove unknown collaborators and stop sharing the affected folder."
    ],
    "steps": [
      "Review the file's sharing settings and inherited folder permissions.",
      "Check access logs or activity where available.",
      "Create a new restricted link only for intended recipients."
    ],
    "ifAffected": [
      "Assume the content may have been copied if the link was public.",
      "Notify affected people or your organisation if sensitive information was exposed."
    ],
    "prevention": [
      "Use named-recipient access rather than public links for sensitive files.",
      "Review sharing permissions before sending links."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "A public or broadly shared link may expose private documents to people beyond the intended audience."
  },
  {
    "id": "CLOUD-004",
    "title": "Respond to a cloud storage quota or billing phishing alert",
    "threat": "cloud quota and billing phishing",
    "risk": "high",
    "phrases": [
      "Email says my cloud storage will be deleted unless I pay",
      "A Drive storage warning links to a payment page",
      "My iCloud is full and the email asks for card details"
    ],
    "keywords": [
      "cloud storage full",
      "storage quota email",
      "icloud payment",
      "drive billing"
    ],
    "summary": "Fake storage warnings create urgency to steal account credentials or payment details. Genuine quota notices should be checked inside the provider's official account.",
    "immediateActions": [
      "Do not use the email or SMS payment link.",
      "Do not enter account credentials or card details on the linked page."
    ],
    "steps": [
      "Open the cloud provider's official app or website independently.",
      "Check storage usage, billing status and subscription details there.",
      "Report the message if no matching notice exists."
    ],
    "ifAffected": [
      "Contact your bank if card details were submitted.",
      "Change credentials if you signed in on the linked page."
    ],
    "prevention": [
      "Manage storage from the official account interface.",
      "Treat urgent deletion threats and unexpected payment links as suspicious."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Fake storage warnings create urgency to steal account credentials or payment details. Genuine quota notices should be checked inside the provider's official account."
  },
  {
    "id": "CLOUD-005",
    "title": "Review suspicious third-party app access to cloud files",
    "threat": "cloud OAuth consent abuse",
    "risk": "high",
    "phrases": [
      "An app I do not know has access to my Google Drive",
      "I clicked allow on a cloud app permission screen",
      "A connected app can read all my OneDrive files"
    ],
    "keywords": [
      "third party app access",
      "oauth consent",
      "connected apps",
      "drive permissions"
    ],
    "summary": "A third-party app may receive access to cloud data when permission is granted. A legitimate-looking consent screen does not prove the app is trustworthy.",
    "immediateActions": [
      "Revoke access for apps you do not recognise or no longer need.",
      "Stop using the suspicious app."
    ],
    "steps": [
      "Open the provider's official security settings.",
      "Review connected apps and the exact permissions granted.",
      "Change passwords and review sessions if the app may have captured credentials."
    ],
    "ifAffected": [
      "Check cloud activity for unexpected downloads, edits or sharing.",
      "Notify your organisation if work data may have been accessed."
    ],
    "prevention": [
      "Grant the minimum permissions needed.",
      "Review app access periodically and avoid consent prompts from unsolicited links."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "A third-party app may receive access to cloud data when permission is granted. A legitimate-looking consent screen does not prove the app is trustworthy."
  },
  {
    "id": "CLOUD-006",
    "title": "Recover files after accidental cloud deletion",
    "threat": "cloud file deletion recovery",
    "risk": "caution",
    "phrases": [
      "I accidentally deleted important files from Google Drive",
      "My cloud folder disappeared",
      "Someone deleted my OneDrive documents"
    ],
    "keywords": [
      "deleted cloud files",
      "drive trash",
      "onedrive restore",
      "missing files"
    ],
    "summary": "Cloud providers often retain deleted items temporarily, but retention and recovery options vary by service and account type.",
    "immediateActions": [
      "Stop making bulk changes to the affected folders.",
      "Check the provider's trash or recycle bin promptly."
    ],
    "steps": [
      "Use the official restore or version history feature.",
      "Check shared folders and other signed-in devices to understand whether files were moved or deleted.",
      "For work accounts, contact the administrator quickly about retention or backup recovery."
    ],
    "ifAffected": [
      "Restore only the intended files and verify their contents.",
      "If deletion appears malicious, secure the account and preserve activity records."
    ],
    "prevention": [
      "Keep a separate backup of important files.",
      "Understand the provider's retention limits and version history."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Cloud providers often retain deleted items temporarily, but retention and recovery options vary by service and account type."
  },
  {
    "id": "CLOUD-007",
    "title": "Protect cloud backups from ransomware or mass deletion",
    "threat": "cloud backup compromise",
    "risk": "high",
    "phrases": [
      "My cloud backup files are being renamed or encrypted",
      "Ransomware is syncing into my cloud drive",
      "My backups disappeared after my computer was attacked"
    ],
    "keywords": [
      "cloud backup ransomware",
      "encrypted cloud files",
      "backup deleted",
      "sync ransomware"
    ],
    "summary": "Ransomware or destructive changes can sync into cloud storage, affecting files and sometimes available versions or backups.",
    "immediateActions": [
      "Disconnect the affected device from the network to stop ongoing sync if safe.",
      "Do not delete backup versions or pay a demand before getting trusted help."
    ],
    "steps": [
      "Use a clean device to access the cloud account and review recent activity.",
      "Pause sync for the affected device using official controls.",
      "Check version history, recycle bin and protected backups; contact your organisation's IT team if applicable."
    ],
    "ifAffected": [
      "Restore clean versions only after the compromised device is contained and cleaned.",
      "Change cloud credentials and revoke suspicious sessions."
    ],
    "prevention": [
      "Keep a separate offline or immutable backup where practical.",
      "Use MFA and test file restoration periodically."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Ransomware or destructive changes can sync into cloud storage, affecting files and sometimes available versions or backups."
  },
  {
    "id": "CLOUD-008",
    "title": "Check whether a cloud recovery email or phone was changed",
    "threat": "cloud recovery setting takeover",
    "risk": "high",
    "phrases": [
      "My cloud account recovery email changed without me",
      "Someone added their phone number to my iCloud account",
      "My Google account recovery details are unfamiliar"
    ],
    "keywords": [
      "recovery email changed",
      "cloud recovery phone",
      "icloud recovery",
      "google recovery"
    ],
    "summary": "Unauthorised recovery changes can let another person regain access even after a password change.",
    "immediateActions": [
      "Use the provider's official account recovery and security process immediately.",
      "Do not approve unfamiliar recovery prompts."
    ],
    "steps": [
      "Secure the primary email account first if it controls cloud recovery.",
      "Review recovery email, phone, trusted devices and security keys.",
      "Remove unknown recovery methods and enable MFA."
    ],
    "ifAffected": [
      "Revoke unfamiliar sessions and check files and sharing activity.",
      "Contact provider support through official channels if you are locked out."
    ],
    "prevention": [
      "Keep recovery methods current and under your control.",
      "Protect the email account used to recover cloud services."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Unauthorised recovery changes can let another person regain access even after a password change."
  },
  {
    "id": "CLOUD-009",
    "title": "Verify a request to share sensitive work files",
    "threat": "business cloud file-sharing fraud",
    "risk": "high",
    "phrases": [
      "My manager asked me to share payroll files to a new Gmail address",
      "A colleague wants customer data sent to a personal cloud account",
      "Someone requested confidential files through a new sharing link"
    ],
    "keywords": [
      "share payroll files",
      "customer data",
      "work files",
      "personal cloud"
    ],
    "summary": "A request to move sensitive work data to a new or personal account may be mistaken or malicious, including business email compromise.",
    "immediateActions": [
      "Do not share the files until the request is independently verified.",
      "Follow your organisation's data-handling policy."
    ],
    "steps": [
      "Confirm the request with the person through a known internal channel.",
      "Check the recipient address and required access level.",
      "Use approved company storage and sharing controls."
    ],
    "ifAffected": [
      "Notify your security or privacy contact if data was already shared.",
      "Revoke access where authorised and preserve relevant records."
    ],
    "prevention": [
      "Use least-privilege sharing and approved business accounts.",
      "Require independent confirmation for unusual data-transfer requests."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "A request to move sensitive work data to a new or personal account may be mistaken or malicious, including business email compromise."
  },
  {
    "id": "CLOUD-010",
    "title": "Review cloud file version history after unexpected changes",
    "threat": "cloud document tampering",
    "risk": "caution",
    "phrases": [
      "Someone changed my shared document without permission",
      "My cloud spreadsheet contents were altered",
      "A file in my shared folder has a strange new version"
    ],
    "keywords": [
      "document changed",
      "version history",
      "cloud file tampering",
      "shared spreadsheet"
    ],
    "summary": "Unexpected edits may come from collaborators, sync conflicts or unauthorised access. Version history can help identify and recover earlier content.",
    "immediateActions": [
      "Avoid overwriting the file repeatedly before checking its history.",
      "Restrict access if active unauthorised editing is suspected."
    ],
    "steps": [
      "Review version history and activity logs in the official service.",
      "Identify the account responsible where the provider exposes that information.",
      "Restore a known-good version and review collaborator permissions."
    ],
    "ifAffected": [
      "Secure the account if the edit came from an unfamiliar session.",
      "Preserve copies of relevant versions for investigation."
    ],
    "prevention": [
      "Limit edit permissions to people who need them.",
      "Keep important documents backed up and review collaborator access."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Unexpected edits may come from collaborators, sync conflicts or unauthorised access. Version history can help identify and recover earlier content."
  },
  {
    "id": "CLOUD-011",
    "title": "Avoid fake cloud document sign-in pages",
    "threat": "cloud document phishing",
    "risk": "high",
    "phrases": [
      "A shared document asks me to sign in again through a strange page",
      "Google Docs link opens a Microsoft login page I did not expect",
      "A cloud file says my session expired and wants my password"
    ],
    "keywords": [
      "fake cloud login",
      "document sign in",
      "session expired",
      "microsoft login"
    ],
    "summary": "Attackers can imitate cloud document sign-in pages to capture passwords and multi-factor codes.",
    "immediateActions": [
      "Close the suspicious page and do not enter credentials or codes.",
      "Open the cloud service directly using its official app or saved address."
    ],
    "steps": [
      "Check the sharing invitation and sender independently.",
      "Compare the page domain with the provider's genuine domain.",
      "Report the link to the cloud provider or mail service."
    ],
    "ifAffected": [
      "Change credentials from a trusted device and revoke sessions if details were entered.",
      "Check connected apps and account activity."
    ],
    "prevention": [
      "Avoid signing in through unexpected document links.",
      "Use MFA and inspect the domain before entering credentials."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Attackers can imitate cloud document sign-in pages to capture passwords and multi-factor codes."
  },
  {
    "id": "CLOUD-012",
    "title": "Secure photos and private files in cloud albums",
    "threat": "cloud photo privacy exposure",
    "risk": "high",
    "phrases": [
      "My private photos are visible through a shared album",
      "Someone I do not know joined my iCloud shared album",
      "My cloud photo link is accessible to anyone"
    ],
    "keywords": [
      "shared album",
      "private photos",
      "photo link",
      "icloud album"
    ],
    "summary": "Shared albums and public photo links can expose personal images to unintended viewers or allow resharing.",
    "immediateActions": [
      "Disable public link access or remove unknown participants.",
      "Stop sharing the affected album while reviewing permissions."
    ],
    "steps": [
      "Review album members, link settings and shared-library options.",
      "Check whether the provider allows link rotation or activity review.",
      "Use restricted sharing for private photos."
    ],
    "ifAffected": [
      "Assume publicly accessible images may have been copied.",
      "Report abusive redistribution through the provider's official process where available."
    ],
    "prevention": [
      "Review album permissions before sharing.",
      "Avoid public links for sensitive personal images."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Shared albums and public photo links can expose personal images to unintended viewers or allow resharing."
  },
  {
    "id": "CLOUD-013",
    "title": "Check a cloud sync conflict or duplicate folder safely",
    "threat": "cloud sync conflict and duplicate files",
    "risk": "caution",
    "phrases": [
      "My cloud drive created duplicate folders and files",
      "I see sync conflict copies on my laptop",
      "Cloud sync says it cannot merge my changes"
    ],
    "keywords": [
      "sync conflict",
      "duplicate cloud files",
      "sync error",
      "conflicted copy"
    ],
    "summary": "Sync conflicts can create duplicates or overwrite newer work, often after offline edits or multiple devices changing the same file.",
    "immediateActions": [
      "Do not delete all duplicate copies until you identify the latest valid version.",
      "Pause repeated edits while the conflict is reviewed."
    ],
    "steps": [
      "Check modified dates and version history in the provider's official interface.",
      "Compare the contents of conflicting copies.",
      "Resolve the conflict using the provider's documented process and verify sync completes."
    ],
    "ifAffected": [
      "Restore from version history or backup if content was overwritten.",
      "Contact provider support or your administrator if files continue disappearing."
    ],
    "prevention": [
      "Allow sync to complete before editing on another device.",
      "Keep separate backups of important work."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "Sync conflicts can create duplicates or overwrite newer work, often after offline edits or multiple devices changing the same file."
  },
  {
    "id": "CLOUD-014",
    "title": "Protect a lost device that contains cloud access",
    "threat": "lost device cloud session exposure",
    "risk": "high",
    "phrases": [
      "I lost my phone and my Google Drive is signed in",
      "My laptop with cloud storage was stolen",
      "Someone may access my OneDrive from my missing device"
    ],
    "keywords": [
      "lost device cloud account",
      "stolen laptop",
      "drive signed in",
      "revoke device"
    ],
    "summary": "A lost device may retain cloud sessions, downloaded files or synchronised data, even if the cloud password is later changed.",
    "immediateActions": [
      "Use the provider's official device or session page to sign out the missing device.",
      "Secure the device and primary email account."
    ],
    "steps": [
      "Revoke the device's cloud sessions and review recent sign-ins.",
      "Use official find, lock or erase features where supported and appropriate.",
      "Change passwords and review MFA and recovery methods."
    ],
    "ifAffected": [
      "Check cloud activity and sharing for unfamiliar downloads or changes.",
      "Notify your organisation if work files were stored on the device."
    ],
    "prevention": [
      "Use device encryption, screen locks and remote-finding features.",
      "Avoid storing unnecessary sensitive files locally."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "A lost device may retain cloud sessions, downloaded files or synchronised data, even if the cloud password is later changed."
  },
  {
    "id": "CLOUD-015",
    "title": "Check cloud storage access after leaving a shared computer",
    "threat": "shared computer cloud session exposure",
    "risk": "high",
    "phrases": [
      "I forgot to sign out of Google Drive on a cyber cafe computer",
      "My OneDrive is still logged in on an office shared PC",
      "I used cloud storage on a public computer and left"
    ],
    "keywords": [
      "forgot sign out drive",
      "shared computer cloud",
      "cyber cafe",
      "public pc"
    ],
    "summary": "A shared computer may retain cloud sessions, downloaded files, browser data or saved credentials after a user leaves.",
    "immediateActions": [
      "From your own trusted device, sign out the shared computer's cloud session.",
      "Change credentials if they may have been saved or exposed."
    ],
    "steps": [
      "Review active sessions and revoke the shared computer.",
      "Check recent account activity and file downloads.",
      "If files were downloaded, consider the sensitivity and notify the relevant owner or organisation."
    ],
    "ifAffected": [
      "Change the password and revoke sessions if access cannot be confirmed as closed.",
      "Preserve evidence if you find unfamiliar activity."
    ],
    "prevention": [
      "Avoid saving passwords on shared devices.",
      "Sign out and revoke sessions remotely after using public computers."
    ],
    "category": "cloud",
    "platforms": [
      "Google Drive",
      "Microsoft OneDrive",
      "iCloud",
      "Dropbox",
      "Cloud storage"
    ],
    "lesson": "A shared computer may retain cloud sessions, downloaded files, browser data or saved credentials after a user leaves."
  }
];

COACH_SCENARIOS.push(...CLOUD_SCENARIOS);

const MOBILE_TELECOM_SCENARIOS: CoachScenario[] = [
  {
    id: "TEL-001", title: "Protect your mobile network account PIN", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "carrier-account takeover", risk: "high",
    phrases: ["Someone changed my mobile network account PIN","My telecom account PIN was reset without me","I cannot access my carrier account and did not change its password"],
    keywords: ["carrier account pin","mobile operator account","telecom login"],
    summary: "An attacker who controls your carrier account may request SIM changes, view account details or interfere with your number.",
    immediateActions: ["Do not approve unfamiliar account changes.", "Contact the operator through its official app, website or service centre and report the unauthorised access."],
    steps: ["Ask the operator to secure the account and review recent changes.", "Change the carrier-account password from a trusted device and add a unique account PIN where supported.", "Review contact details, authorised users and recent account activity."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "An attacker who controls your carrier account may request SIM changes, view account details or interfere with your number."
  },
  {
    id: "TEL-002", title: "Stop an unauthorised number port-out", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "unauthorised number porting", risk: "high",
    phrases: ["My phone number is being moved to another network without permission","I received a porting request I did not make","Someone is trying to transfer my number to another carrier"],
    keywords: ["port out","number transfer","mobile number porting"],
    summary: "A fraudulent port-out can move control of your number to another operator and expose calls, messages and account recovery routes.",
    immediateActions: ["Contact your current operator immediately and request that the transfer be stopped or investigated.", "Ask for a port-out lock or account-level transfer protection if available."],
    steps: ["Verify any identity checks directly with the operator.", "If the number has moved, contact both operators and secure financial and email accounts linked to it.", "Monitor accounts that use the number for recovery."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "A fraudulent port-out can move control of your number to another operator and expose calls, messages and account recovery routes."
  },
  {
    id: "TEL-003", title: "Check an unexpected eSIM activation", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "eSIM activation fraud", risk: "high",
    phrases: ["An eSIM was activated on my number without my permission","I received an eSIM QR code request I did not make","My network says a new eSIM profile was added"],
    keywords: ["esim fraud","esim activation","new esim profile"],
    summary: "An unauthorised eSIM activation may transfer service to another device. A QR code or activation notice should only be used through the operator's verified process.",
    immediateActions: ["Do not scan an unexpected eSIM QR code or approve an activation request.", "Contact the operator using independently verified details and ask it to check active SIM and eSIM profiles."],
    steps: ["Ask the operator to deactivate any profile you do not recognise and restore your service securely.", "Secure accounts that rely on the affected number and review financial activity.", "Keep eSIM QR codes private and obtain them only from the operator through a verified channel."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "An unauthorised eSIM activation may transfer service to another device. A QR code or activation notice should only be used through the operator's verified process."
  },
  {
    id: "TEL-004", title: "Respond to an unexpected SIM replacement notice", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "fraudulent SIM replacement", risk: "high",
    phrases: ["I got a message that my SIM was replaced but I did not request it","My network sent a SIM swap confirmation I did not authorise","Someone collected a replacement SIM for my number"],
    keywords: ["sim replacement notice","sim swap confirmation","replacement sim"],
    summary: "A SIM replacement you did not request may indicate an attempt to take control of your number.",
    immediateActions: ["Call the operator from another phone or visit an official service centre promptly.", "Ask it to verify the replacement request and suspend unauthorised SIM activity."],
    steps: ["Request identity and account checks before a replacement is issued.", "If service has moved, prioritise securing banking, email and messaging accounts linked to the number.", "Keep official replacement receipts and notifications for investigation."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "A SIM replacement you did not request may indicate an attempt to take control of your number."
  },
  {
    id: "TEL-005", title: "Secure your number after losing your phone", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "lost phone sim protection", risk: "high",
    phrases: ["I lost my phone and need to stop someone using my SIM","My phone was stolen and my number is still active","How do I block my SIM after my phone was snatched"],
    keywords: ["lost phone sim","block sim","stolen phone number"],
    summary: "A stolen phone may allow access to calls, messages and account recovery codes if the SIM remains active.",
    immediateActions: ["Ask your operator to temporarily bar the SIM and explain the phone was lost or stolen.", "Use official device-finding tools to lock the handset where available."],
    steps: ["Contact your bank and important account providers if the device or number could expose access.", "Replace the SIM through the operator's verified process and review account sessions.", "Keep your phone's IMEI and purchase details somewhere safe; use a screen lock and device encryption."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "A stolen phone may allow access to calls, messages and account recovery codes if the SIM remains active."
  },
  {
    id: "TEL-006", title: "Protect your mobile line from unauthorised changes", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "carrier profile change", risk: "high",
    phrases: ["My network account address or email was changed without me","Someone added another person to manage my phone line","My mobile operator profile has unfamiliar details"],
    keywords: ["carrier profile change","account contact changed","authorised user"],
    summary: "Changes to carrier contact details or authorised users can help an attacker intercept account notices or request service changes.",
    immediateActions: ["Contact the operator and ask it to freeze suspicious account changes.", "Verify the account owner, contact email, phone number and authorised users."],
    steps: ["Restore correct details and add extra account verification if supported.", "Check whether a SIM replacement, eSIM or port-out request was also made.", "Review account changes regularly and secure the email address used for carrier recovery."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "Changes to carrier contact details or authorised users can help an attacker intercept account notices or request service changes."
  },
  {
    id: "TEL-007", title: "Stop mobile number takeover through identity theft", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "carrier identity fraud", risk: "high",
    phrases: ["Someone used my ID to register another SIM in my name","I found mobile lines registered with my identity that I do not know","A stranger registered a phone number using my details"],
    keywords: ["sim registered with my id","unknown lines","identity registration"],
    summary: "Unauthorised lines registered with your identity may expose you to fraud, unwanted charges or misuse of your personal information.",
    immediateActions: ["Contact the operator and request an investigation of lines registered under your identity.", "Use the regulator's or operator's official process to dispute unknown registrations."],
    steps: ["Secure identity documents and accounts that may have been exposed.", "Keep complaint references and written responses; escalate through the relevant telecom regulator if unresolved.", "Share identity documents only through verified channels and limit unnecessary copies."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "Unauthorised lines registered with your identity may expose you to fraud, unwanted charges or misuse of your personal information."
  },
  {
    id: "TEL-008", title: "Respond to sudden loss of mobile signal", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "unexpected loss of signal", risk: "high",
    phrases: ["My SIM suddenly shows no service and I did nothing","My phone has emergency calls only and my number may be taken","I stopped receiving calls and texts unexpectedly"],
    keywords: ["no service","emergency calls only","sudden signal loss"],
    summary: "A sudden loss of service can be caused by an outage or device fault, but it can also be a sign of SIM replacement or number transfer.",
    immediateActions: ["Check whether there is a known local outage using the operator's official channel.", "If service does not return or account notices look unusual, contact the operator from another phone."],
    steps: ["Ask it to check SIM status, recent replacements and porting requests.", "If compromise is suspected, notify your bank and secure important accounts through another channel.", "Do not assume every outage is a SIM swap; verify promptly and calmly."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "A sudden loss of service can be caused by an outage or device fault, but it can also be a sign of SIM replacement or number transfer."
  },
  {
    id: "TEL-009", title: "Secure voicemail against unauthorised access", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "voicemail compromise", risk: "high",
    phrases: ["Someone may be listening to my voicemail messages","I found voicemail settings changed without me","My voicemail PIN no longer works"],
    keywords: ["voicemail pin","voicemail access","voicemail changed"],
    summary: "Weak or default voicemail protection may expose private messages and, in some services, account recovery information.",
    immediateActions: ["Change the voicemail PIN through the operator's official settings or support.", "Ask the operator to review unfamiliar voicemail access or forwarding settings."],
    steps: ["Disable remote voicemail access if you do not need it and the operator supports this.", "If sensitive recovery messages may have been accessed, review affected accounts and change exposed credentials.", "Use a unique voicemail PIN and avoid predictable numbers."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "Weak or default voicemail protection may expose private messages and, in some services, account recovery information."
  },
  {
    id: "TEL-010", title: "Check suspicious call forwarding on your line", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "call forwarding abuse", risk: "high",
    phrases: ["My calls are being forwarded to a number I do not know","Someone enabled call forwarding on my SIM","I am missing calls and found an unfamiliar forwarding number"],
    keywords: ["call forwarding","forward calls","unknown forwarding number"],
    summary: "Unauthorised call forwarding can divert calls away from you and may expose verification or personal conversations.",
    immediateActions: ["Contact your operator through an official channel and ask it to inspect forwarding settings.", "Remove unfamiliar forwarding destinations after verifying the line is secure."],
    steps: ["Review voicemail and account recovery settings as well.", "If sensitive calls or codes may have been diverted, notify affected account providers.", "Check forwarding settings after travel, device changes or unexpected service interruptions."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "Unauthorised call forwarding can divert calls away from you and may expose verification or personal conversations."
  },
  {
    id: "TEL-011", title: "Avoid fake telecom customer-care agents", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "telecom support impersonation", risk: "high",
    phrases: ["A network customer care agent on WhatsApp wants my OTP","Someone claiming to be my mobile operator asked for my SIM PIN","A caller says they can fix my line if I share a code"],
    keywords: ["fake telecom support","network agent otp","sim pin request"],
    summary: "Scammers impersonate mobile operators to obtain verification codes, account PINs or identity details.",
    immediateActions: ["Do not disclose OTPs, SIM PINs, passwords or account PINs to the caller.", "End the contact and reach the operator through its official app, website or published support number."],
    steps: ["Ask whether there is a genuine issue or service request on your account.", "If you shared a code, contact the operator immediately and check for SIM or account changes.", "Treat unsolicited support contacts as unverified, even when caller ID looks familiar."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "Scammers impersonate mobile operators to obtain verification codes, account PINs or identity details."
  },
  {
    id: "TEL-012", title: "Protect your SIM PIN and PUK", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "sim pin puk exposure", risk: "high",
    phrases: ["Someone asked me to send my SIM PIN or PUK code","I shared my SIM PUK with another person","My SIM asks for a PUK and a stranger offered to unlock it"],
    keywords: ["sim pin","puk code","sim unlock"],
    summary: "SIM PIN and PUK codes protect access to the SIM. Sharing them can expose the line or cause it to become locked through incorrect attempts.",
    immediateActions: ["Do not send the PIN or PUK to another person or enter it on an unfamiliar page.", "Use the operator's official app, packaging or service centre to obtain legitimate unlock guidance."],
    steps: ["Do not guess the PUK repeatedly; incorrect attempts can permanently block the SIM.", "If you disclosed the code, contact the operator and request a security review.", "Store SIM credentials securely and keep them separate from the phone."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "SIM PIN and PUK codes protect access to the SIM. Sharing them can expose the line or cause it to become locked through incorrect attempts."
  },
  {
    id: "TEL-013", title: "Recover your number after a confirmed SIM swap", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "sim swap recovery", risk: "high",
    phrases: ["My number has been taken over by a SIM swap","I lost my phone number because someone swapped my SIM","My bank OTPs are going to another SIM after a takeover"],
    keywords: ["sim swap recovery","number hijacked","otp redirected"],
    summary: "Once a SIM swap is confirmed, the attacker may receive calls and text messages intended for you. Recovery needs coordination with the operator and affected account providers.",
    immediateActions: ["Contact the operator urgently to reclaim the number and block unauthorised SIM profiles.", "Tell banks and critical account providers that your number may be compromised; request temporary protections."],
    steps: ["Secure your primary email and other accounts from a trusted device, then revoke unfamiliar sessions.", "Review transactions, password resets and recovery changes; preserve alerts and complaint references.", "After service is restored, replace exposed recovery methods and enable stronger authentication where possible."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "Once a SIM swap is confirmed, the attacker may receive calls and text messages intended for you. Recovery needs coordination with the operator and affected account providers."
  },
  {
    id: "TEL-014", title: "Protect a mobile number used for banking and account recovery", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "number recovery dependency", risk: "high",
    phrases: ["My bank and email both use my phone number for OTPs","How can I protect my number because it is linked to my accounts","If someone gets my SIM can they reset my accounts"],
    keywords: ["number linked to bank","sms otp recovery","phone number security"],
    summary: "A phone number connected to banking, email and social accounts can become a high-value recovery route if someone takes control of the SIM.",
    immediateActions: ["Ask your operator about account PINs, SIM-swap alerts and port-out restrictions.", "Enable authenticator-app or passkey sign-in where services support it, while keeping secure recovery options."],
    steps: ["Review which accounts use SMS as their only recovery method.", "If your number is compromised, contact financial institutions and critical services through trusted alternate channels.", "Keep your email secure because it may control recovery for many other accounts."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "A phone number connected to banking, email and social accounts can become a high-value recovery route if someone takes control of the SIM."
  },
  {
    id: "TEL-015", title: "Handle a mobile line that was disconnected unexpectedly", category: "mobile-telecom",
    platforms: ["Mobile network", "Telecom", "SIM"], threat: "unexpected line disconnection", risk: "high",
    phrases: ["My mobile number was disconnected and I did not request it","My operator says my line was deactivated without my permission","I cannot use my number and fear someone took it over"],
    keywords: ["line disconnected","number deactivated","mobile line suspended"],
    summary: "Unexpected disconnection may result from an administrative issue, inactivity or unauthorised account changes. The number may eventually be reassigned under operator rules.",
    immediateActions: ["Contact the operator promptly using verified details and ask why the line was disconnected.", "Request a review of ownership, recent account activity and any replacement or port-out requests."],
    steps: ["Ask what steps and deadlines apply to restore or secure the number.", "Notify banks and essential services if the number may no longer be under your control; update recovery methods securely.", "Keep registration details current and respond to genuine operator notices through official channels."],
    ifAffected: ["If your number or carrier account may have been taken over, contact the operator promptly and secure linked accounts through trusted channels.", "Preserve operator notifications, complaint references and relevant account alerts."],
    prevention: ["Use unique account credentials and protect your mobile account recovery details.", "Use official operator channels and keep account recovery information current."],
    lesson: "Unexpected disconnection may result from an administrative issue, inactivity or unauthorised account changes. The number may eventually be reassigned under operator rules."
  }
];


const IOT_SCENARIOS: CoachScenario[] = [
  {
    id: "IOT-001", title: "Secure a smart doorbell account", category: "iot",
    platforms: ["Smart doorbell", "Home security", "Mobile app"], threat: "doorbell account exposure", risk: "high",
    phrases: ["Someone else can view my smart doorbell recordings", "My video doorbell account has an unknown household member", "A stranger is accessing my doorbell camera feed"],
    keywords: ["doorbell account", "doorbell recordings", "shared doorbell access"],
    summary: "Unwanted access to a doorbell account can expose visitors, household routines and recordings.",
    immediateActions: ["Review household members and active sessions in the official doorbell app.", "Remove access you do not recognise and change the account password from a trusted device."],
    steps: ["Enable multi-factor authentication if supported and secure the recovery email.", "Review recording and sharing permissions, including installer or previous-owner access.", "Contact the manufacturer through its official support channel if unknown access returns."],
    ifAffected: ["Preserve relevant account alerts and recording-access history.", "If footage or personal information was exposed, assess who may be affected and take appropriate privacy steps."],
    prevention: ["Use a unique password and restrict household access to people who need it.", "Review shared users after a move, repair or change in household."],
    lesson: "A smart doorbell is a camera and an online account; secure both the device and its sharing permissions."
  },
  {
    id: "IOT-002", title: "Protect a connected smart lock", category: "iot",
    platforms: ["Smart locks", "Home automation", "Mobile app"], threat: "smart-lock account or access abuse", risk: "high",
    phrases: ["An unknown person has access to my smart door lock app", "Someone added an access code to my smart lock", "My smart lock is being controlled by another account"],
    keywords: ["smart lock access code", "unknown lock user", "connected door lock"],
    summary: "An unauthorised smart-lock user or access code may create a physical security risk.",
    immediateActions: ["Use a trusted physical key or the manufacturer's safe fallback procedure while checking access.", "Remove unknown users or codes through the official app and secure the owner account."],
    steps: ["Review access history, temporary codes and linked home accounts.", "Change administrator credentials and enable available multi-factor protection.", "Ask the manufacturer or a qualified installer to check unexpected behaviour."],
    ifAffected: ["Prioritise the physical security of the property and contact the appropriate local support if entry may be at risk.", "Preserve access logs and reset the lock only using manufacturer instructions."],
    prevention: ["Give each resident a separate account or code where supported.", "Remove temporary access promptly and keep lock firmware current."],
    lesson: "Connected locks need the same careful access management as physical keys, with a tested fallback."
  },
  {
    id: "IOT-003", title: "Check a smart baby monitor's privacy settings", category: "iot",
    platforms: ["Baby monitors", "Home cameras", "Parenting devices"], threat: "baby-monitor privacy exposure", risk: "high",
    phrases: ["I think someone is watching our baby monitor", "Our baby monitor has an unfamiliar login or viewer", "How can I stop strangers accessing a connected baby monitor"],
    keywords: ["baby monitor security", "baby camera privacy", "unknown monitor viewer"],
    summary: "A connected baby monitor can expose sensitive audio, video and household routines if its account or network is poorly secured.",
    immediateActions: ["Disable remote viewing temporarily if you suspect unauthorised access, while keeping a safe way to monitor the child.", "Change the owner-account password and remove unfamiliar users."],
    steps: ["Use the manufacturer's official app and update the monitor firmware.", "Enable multi-factor authentication where available and review all linked devices.", "Check whether remote access, guest sharing or cloud recording is necessary."],
    ifAffected: ["Contact the manufacturer through an independently verified support channel.", "Preserve account alerts and review whether recordings or household information were shared."],
    prevention: ["Use unique credentials and a protected home Wi-Fi network.", "Buy devices with clear update support and limit who can view or administer the monitor."],
    lesson: "For devices used in private spaces, minimise remote access and carefully manage every authorised viewer."
  },
  {
    id: "IOT-004", title: "Limit what a smart speaker or assistant can access", category: "iot",
    platforms: ["Smart speakers", "Voice assistants", "Home automation"], threat: "voice-assistant privacy and account misuse", risk: "caution",
    phrases: ["My smart speaker is linked to an account I do not recognise", "How do I stop a voice assistant recording or sharing too much", "A stranger may be controlling my smart home through the speaker"],
    keywords: ["smart speaker privacy", "voice assistant permissions", "speaker linked account"],
    summary: "Voice assistants may retain recordings, connect to services and control other home devices through linked accounts.",
    immediateActions: ["Review linked accounts, household members and connected services in the official app.", "Remove unfamiliar integrations and change the account password if access looks suspicious."],
    steps: ["Review voice history, recording-retention and deletion controls.", "Restrict purchases, voice match and device-control permissions to appropriate users.", "Check connected services and remove integrations no longer needed."],
    ifAffected: ["Secure the main account and review activity across connected home services.", "Contact the provider if unknown access persists after account recovery."],
    prevention: ["Use a unique account password and multi-factor authentication.", "Keep microphones muted when appropriate and review privacy settings periodically."],
    lesson: "A voice assistant is also an account, microphone and control point for other connected services."
  },
  {
    id: "IOT-005", title: "Review privacy settings on a connected television", category: "iot",
    platforms: ["Smart TVs", "Streaming devices", "Home entertainment"], threat: "connected-TV privacy overcollection", risk: "caution",
    phrases: ["My smart TV keeps asking to track what I watch", "How do I stop my television collecting viewing data", "An unfamiliar account is signed in on my smart TV"],
    keywords: ["smart tv tracking", "television privacy", "tv account sign in"],
    summary: "Connected televisions may collect viewing and usage data and can retain accounts after a device changes hands.",
    immediateActions: ["Review privacy, advertising and viewing-data settings in the TV's official menus.", "Sign out of accounts you do not recognise and change credentials if an account may be exposed."],
    steps: ["Disable optional tracking and voice features you do not want, where the manufacturer allows.", "Review installed apps and remove those you do not use or trust.", "Install updates through the TV's built-in official update function."],
    ifAffected: ["Secure streaming accounts from a trusted device and sign out other sessions if available.", "Factory-reset the television before giving it away or selling it."],
    prevention: ["Use separate profiles where supported and avoid reusing important passwords.", "Review app permissions and privacy settings after major updates."],
    lesson: "A smart television is an internet-connected computer with accounts, apps and privacy controls."
  },
  {
    id: "IOT-006", title: "Secure smart plugs and home automation devices", category: "iot",
    platforms: ["Smart plugs", "Home automation", "Connected appliances"], threat: "unsafe smart-device control", risk: "caution",
    phrases: ["A smart plug is switching on without my permission", "Unknown devices have appeared in my home automation app", "My connected appliance is being controlled unexpectedly"],
    keywords: ["smart plug control", "home automation device", "unexpected appliance control"],
    summary: "Unfamiliar users, weak account security or unsafe automations can cause connected appliances to behave unexpectedly.",
    immediateActions: ["Use the physical switch or unplug the device if it is safe to do so and its behaviour creates a hazard.", "Review automation rules, linked users and recent activity in the official app."],
    steps: ["Secure the account and remove unknown devices or integrations.", "Update device firmware using the manufacturer's official app.", "Check schedules, routines and voice-assistant links for unintended actions."],
    ifAffected: ["Keep the appliance disconnected if it behaves unsafely and contact the manufacturer or a qualified technician.", "Preserve relevant activity history before resetting the device."],
    prevention: ["Do not use low-trust connected plugs for safety-critical equipment.", "Use unique credentials and review automation permissions regularly."],
    lesson: "Convenient automation should never replace physical safety controls or careful account permissions."
  },
  {
    id: "IOT-007", title: "Verify a smart-device companion app", category: "iot",
    platforms: ["Mobile apps", "Smart-home devices", "App stores"], threat: "fake or malicious companion app", risk: "high",
    phrases: ["I found two different apps for my smart home device", "A QR code sent me to an unfamiliar smart-device app", "The device setup app is asking for unrelated permissions"],
    keywords: ["fake companion app", "smart device setup app", "device QR code"],
    summary: "A fake setup app can steal account credentials, collect unnecessary data or interfere with device configuration.",
    immediateActions: ["Do not enter device or Wi-Fi credentials into an app whose publisher you cannot verify.", "Check the exact app name and publisher through the manufacturer's official website or documentation."],
    steps: ["Remove suspicious apps and review their permissions.", "If credentials were entered, change them from a trusted device and review account sessions.", "Install the genuine app only from an official app store listing linked by the manufacturer."],
    ifAffected: ["Secure affected accounts and check for unfamiliar devices or integrations.", "If sensitive information or payment details were entered, take the relevant account-protection steps."],
    prevention: ["Avoid installing setup apps from unsolicited links or QR codes.", "Check publisher identity, requested permissions and official support documentation."],
    lesson: "The app controlling a smart device is part of its security boundary; verify it before granting access."
  },
  {
    id: "IOT-008", title: "Remove unnecessary shared access to smart-home services", category: "iot",
    platforms: ["Smart-home platforms", "Household accounts", "Cloud services"], threat: "persistent shared smart-home access", risk: "caution",
    phrases: ["A former housemate can still control our smart home", "My smart-home account is shared with people who moved out", "How do I remove an old installer from my connected home"],
    keywords: ["smart home shared access", "former resident access", "installer account removal"],
    summary: "Old household members, installers or shared logins may retain access to devices, cameras, routines and location information.",
    immediateActions: ["Review all members, administrators and linked services in the platform's official account settings.", "Remove access that is no longer authorised and change shared credentials."],
    steps: ["Transfer ownership to an account controlled by the current household.", "Review device-by-device permissions and any third-party integrations.", "Check whether access removal also requires resetting individual devices."],
    ifAffected: ["Secure the primary email and platform account and review activity for unexpected changes.", "Contact the provider if a former administrator cannot be removed."],
    prevention: ["Use named accounts and least-privilege roles instead of shared passwords.", "Review access after a move, repair, tenancy change or household change."],
    lesson: "Smart-home access should be reviewed whenever the people responsible for a home change."
  },
  {
    id: "IOT-009", title: "Replace or isolate an unsupported smart device", category: "iot",
    platforms: ["IoT devices", "Smart appliances", "Home networks"], threat: "unsupported device vulnerabilities", risk: "high",
    phrases: ["The manufacturer no longer provides updates for my smart device", "My connected appliance has reached end of support", "Is it safe to keep using a smart device that no longer gets security updates"],
    keywords: ["iot end of life", "unsupported firmware", "device security updates"],
    summary: "A device that no longer receives security fixes may remain exposed to vulnerabilities that will not be corrected.",
    immediateActions: ["Check the manufacturer's official support status and last available firmware version.", "Disable remote access or disconnect the device if its risk cannot be acceptably managed."],
    steps: ["Look for a supported replacement or an official extended-support option.", "Where continued use is necessary, isolate the device from sensitive computers and accounts using supported network controls.", "Remove unnecessary accounts and services from the device."],
    ifAffected: ["Review the home network for unusual activity and update credentials if compromise is suspected.", "Seek manufacturer or qualified technical guidance before reconnecting the device."],
    prevention: ["Check update-support periods before buying connected products.", "Prefer devices with transparent security-update commitments and a safe reset process."],
    lesson: "A connected device's useful life should include the period in which it receives security maintenance."
  },
  {
    id: "IOT-010", title: "Restrict remote access to home automation", category: "iot",
    platforms: ["Home automation hubs", "Remote access", "IoT networks"], threat: "exposed home-automation administration", risk: "high",
    phrases: ["My home automation hub is accessible from the internet", "I enabled remote control but do not know who can sign in", "How do I secure remote access to my smart home system"],
    keywords: ["home automation remote access", "internet exposed hub", "iot admin access"],
    summary: "Remote administration can expose many connected devices if accounts, access paths or permissions are weak.",
    immediateActions: ["Disable remote administration if it is not needed or cannot be verified as secure.", "Change administrator credentials and review active sessions using the official management interface."],
    steps: ["Use the manufacturer's supported secure remote-access method rather than exposing management interfaces directly.", "Enable multi-factor authentication and restrict administrator accounts.", "Review router forwarding rules and remove ones that are not required."],
    ifAffected: ["Disconnect the hub from remote access while investigating and preserve relevant logs.", "Reset or restore it only using official instructions, then rotate credentials."],
    prevention: ["Keep the hub and router updated and avoid default administrator credentials.", "Separate IoT devices from sensitive devices where the router supports network segmentation."],
    lesson: "Remote convenience should be provided through a maintained, authenticated service—not an unnecessarily exposed admin interface."
  },
  {
    id: "IOT-011", title: "Review location and presence data in smart-home routines", category: "iot",
    platforms: ["Smart-home routines", "Location services", "Mobile apps"], threat: "household routine and location exposure", risk: "caution",
    phrases: ["My smart-home app shares when I leave or arrive home", "A home automation routine reveals when nobody is home", "How can I stop smart devices sharing our household location"],
    keywords: ["smart home location sharing", "presence detection", "home occupancy routine"],
    summary: "Location-based routines and presence data can reveal household movements and periods when a property is empty.",
    immediateActions: ["Review who can see location, presence and household routines in the official app.", "Disable unnecessary sharing and remove users who should no longer have access."],
    steps: ["Check location permissions on phones connected to the home platform.", "Review automations that announce arrival, departure or occupancy to shared services.", "Limit notifications and logs to authorised household members."],
    ifAffected: ["Secure the platform account and review any unfamiliar members or integrations.", "If physical safety may be affected, prioritise household security and seek appropriate local assistance."],
    prevention: ["Share location only with people who need it and understand the consequences.", "Avoid public posts that reveal predictable absence patterns."],
    lesson: "Smart-home convenience can expose private routines; treat presence and location as sensitive information."
  },
  {
    id: "IOT-012", title: "Reset a smart device before selling or giving it away", category: "iot",
    platforms: ["Smart devices", "Connected appliances", "Device resale"], threat: "residual smart-device account and data exposure", risk: "caution",
    phrases: ["I sold a smart device but forgot to remove my account", "How do I wipe a connected appliance before giving it away", "The previous owner is still linked to my second-hand smart device"],
    keywords: ["smart device resale reset", "remove owner account", "used iot device"],
    summary: "A smart device may retain account links, Wi-Fi credentials, recordings or personal settings after a sale or handover.",
    immediateActions: ["Remove the device from your account using the manufacturer's official process.", "Perform the documented factory reset before handing it over; do not rely only on deleting the mobile app."],
    steps: ["Delete stored recordings and personal data where supported.", "Revoke device access and unlink integrations or household accounts.", "For a second-hand device, ask the previous owner to release it from their account before setup."],
    ifAffected: ["Change Wi-Fi or service credentials if the device may still retain them.", "Contact the manufacturer if ownership transfer or account release is blocked."],
    prevention: ["Follow the official transfer and reset checklist before selling, recycling or gifting connected equipment.", "Keep proof of ownership and avoid devices that cannot be securely reset."],
    lesson: "A factory reset and account unlinking help prevent the next owner from inheriting your data—or you from inheriting theirs."
  }
];


const WORKPLACE_SCENARIOS: CoachScenario[] = [
  {
    id: "WORK-001", title: "Respond to a compromised business email account", category: "workplace",
    platforms: ["Business email", "Microsoft 365", "Google Workspace"], threat: "business email compromise", risk: "high",
    phrases: ["I think someone has accessed our company email account", "Our business mailbox is sending messages we did not write", "An employee email account appears to be compromised"],
    keywords: ["business email compromise", "company mailbox", "unauthorised email access"],
    summary: "An attacker with access to a business mailbox may read sensitive conversations, impersonate staff or redirect payments.",
    immediateActions: ["Contact your email administrator using a trusted channel and report the suspected compromise.", "From a trusted device, secure the account and revoke unfamiliar sessions, app passwords and connected applications."],
    steps: ["Reset the affected password and enable multi-factor authentication; check forwarding rules, delegates and recovery details.", "Review sign-in and mailbox audit logs for unfamiliar access or messages.", "Notify colleagues and relevant customers if fraudulent messages may have been sent."],
    ifAffected: ["Preserve suspicious messages, sign-in records and timestamps for investigation.", "If payment instructions were changed, contact the bank and affected counterparties immediately."],
    prevention: ["Require multi-factor authentication and unique passwords for business accounts.", "Train staff to report unusual sign-ins, forwarding rules and payment requests."],
    lesson: "A compromised mailbox can be used to make fraudulent requests appear to come from a trusted colleague."
  },
  {
    id: "WORK-002", title: "Verify a supplier's changed bank details", category: "workplace",
    platforms: ["Business email", "Accounts payable", "Banking"], threat: "invoice and payment redirection", risk: "high",
    phrases: ["A supplier emailed new bank details for an invoice", "Our vendor says future payments must go to a different account", "An invoice has different payment details from the last one"],
    keywords: ["supplier bank details", "invoice redirection", "changed beneficiary"],
    summary: "Criminals may intercept or imitate supplier conversations and replace payment details with an account they control.",
    immediateActions: ["Pause the payment; do not rely on the email thread or attached invoice as confirmation.", "Call a previously verified supplier contact using a number already on file, not a number in the new message."],
    steps: ["Confirm the account change with an authorised supplier representative through a separate channel.", "Follow your organisation's approval and callback procedure and document who verified the change.", "Check beneficiary details carefully before releasing funds."],
    ifAffected: ["Contact your bank immediately and request urgent recall or fraud review.", "Notify the genuine supplier and preserve the email headers, invoice and payment records."],
    prevention: ["Require independent callback verification for every change to supplier payment details.", "Use dual approval for new beneficiaries and high-value transfers."],
    lesson: "A familiar email conversation is not a safe channel for verifying a change to payment instructions."
  },
  {
    id: "WORK-003", title: "Check an urgent payment request from an executive", category: "workplace",
    platforms: ["Email", "Work chat", "Finance"], threat: "executive impersonation", risk: "high",
    phrases: ["My CEO sent an urgent message asking me to transfer company money", "The managing director wants a confidential payment outside normal process", "A senior manager says not to tell anyone about a payment"],
    keywords: ["CEO fraud", "executive impersonation", "urgent confidential payment"],
    summary: "An attacker may impersonate a senior leader and use urgency, secrecy or authority to bypass payment controls.",
    immediateActions: ["Do not transfer funds or disclose credentials based only on the message.", "Verify the request directly with the executive using a known number or established internal process."],
    steps: ["Confirm the purpose, beneficiary and amount independently.", "Require the normal documented approval, even if the message claims the matter is confidential.", "Report pressure to bypass controls to the finance lead or security contact."],
    ifAffected: ["Contact the bank immediately if funds were sent.", "Preserve the message and report the impersonation to your organisation's security or management team."],
    prevention: ["Use dual authorisation and out-of-band verification for unusual payments.", "Make clear that no executive can waive basic payment controls through an informal message."],
    lesson: "Authority and urgency do not replace independent verification or financial approval."
  },
  {
    id: "WORK-004", title: "Remove access when an employee leaves", category: "workplace",
    platforms: ["Business systems", "Email", "Cloud services"], threat: "orphaned employee access", risk: "caution",
    phrases: ["A former employee can still access our company systems", "How do we secure accounts after a staff member leaves", "An ex-worker still has access to business email and files"],
    keywords: ["employee offboarding", "former staff access", "orphaned accounts"],
    summary: "Accounts, sessions, keys and shared credentials left active after a departure can expose company information.",
    immediateActions: ["Use the approved offboarding process to disable access at the agreed time.", "Identify critical systems, remote sessions, shared devices and credentials associated with the person."],
    steps: ["Disable or transfer the user's business identity and revoke active sessions and tokens.", "Remove access to email, cloud storage, finance tools, VPN and third-party services.", "Transfer ownership of business files and rotate shared secrets the person could know."],
    ifAffected: ["Review recent activity for access after the person's authorised departure.", "Preserve logs and escalate any unexplained downloads, changes or sign-ins."],
    prevention: ["Use a documented joiner-mover-leaver process with an accountable owner.", "Prefer individual accounts and centrally managed access over shared passwords."],
    lesson: "Ending employment does not automatically disable every digital permission granted during employment."
  },
  {
    id: "WORK-005", title: "Replace shared staff logins with individual accounts", category: "workplace",
    platforms: ["Business systems", "Point of sale", "Cloud services"], threat: "shared-account misuse", risk: "caution",
    phrases: ["Everyone in our office uses the same login", "Several workers share one company account and password", "We cannot tell which employee changed a business record"],
    keywords: ["shared login", "shared password", "accountability"],
    summary: "Shared credentials make it difficult to identify who performed an action and complicate access removal when staff roles change.",
    immediateActions: ["Stop sharing the password in chats or informal documents.", "Check whether the service supports individual users, roles and activity logs."],
    steps: ["Create named accounts and assign only the permissions each role needs.", "Move business ownership and records to an organisation-controlled account.", "Rotate the shared password after migration and review access logs."],
    ifAffected: ["Review sensitive changes made through the shared account where logs allow.", "Remove unknown users and secure any exposed recovery email or phone number."],
    prevention: ["Use individual accounts, role-based permissions and multi-factor authentication.", "Store unavoidable service credentials in an approved password manager with controlled access."],
    lesson: "Individual accounts improve accountability and make it possible to remove one person's access without disrupting everyone."
  },
  {
    id: "WORK-006", title: "Check a suspicious point-of-sale terminal", category: "workplace",
    platforms: ["Retail", "Point of sale", "Payment terminal"], threat: "payment terminal tampering", risk: "high",
    phrases: ["Our card payment terminal looks different or has an unfamiliar attachment", "A customer noticed something unusual on our POS machine", "The shop card terminal may have been tampered with"],
    keywords: ["POS tampering", "card terminal", "payment skimmer"],
    summary: "An altered or substituted payment terminal may expose card data or redirect transactions.",
    immediateActions: ["Stop using the suspect terminal and offer a trusted alternative payment method.", "Do not remove or investigate unfamiliar attachments yourself; contact the payment provider or authorised technician."],
    steps: ["Compare the terminal identifier and physical condition with the provider's records.", "Ask the acquirer or provider to inspect, replace or secure the device.", "Check transaction records for unfamiliar activity and follow the provider's incident process."],
    ifAffected: ["Notify the payment provider and your bank promptly about suspected card-data exposure.", "Preserve the device and relevant transaction records for authorised investigation."],
    prevention: ["Record terminal identifiers and perform routine visual checks.", "Restrict physical access and report unexpected device replacements or maintenance visits."],
    lesson: "A payment terminal should be checked through the authorised provider when its condition or identity is uncertain."
  },
  {
    id: "WORK-007", title: "Secure a company WhatsApp account", category: "workplace",
    platforms: ["WhatsApp Business", "Messaging"], threat: "business messaging account takeover", risk: "high",
    phrases: ["Someone has taken over our business WhatsApp number", "Our company WhatsApp is sending messages we did not approve", "A staff member shared the business WhatsApp verification code"],
    keywords: ["business whatsapp takeover", "company whatsapp", "business messaging"],
    summary: "A compromised business messaging account can be used to impersonate the company, deceive customers or request payments.",
    immediateActions: ["Do not share any verification code or PIN; use the official app to regain control where possible.", "Warn staff through another trusted channel and pause unusual payment or account-change requests."],
    steps: ["Review linked devices and remove sessions you do not recognise.", "Enable two-step verification and secure the email and phone number used for recovery.", "Notify customers through a separate verified channel if fraudulent messages were sent."],
    ifAffected: ["Follow the platform's official account recovery process and contact the mobile operator if the number may be compromised.", "Preserve messages and notify customers not to act on suspicious payment instructions."],
    prevention: ["Limit who can administer the business account and train staff never to share codes.", "Use a documented process for customer payment and account-change requests."],
    lesson: "A business messaging profile is a public-facing identity and should be protected like a company email account."
  },
  {
    id: "WORK-008", title: "Investigate a payroll bank-account change", category: "workplace",
    platforms: ["Payroll", "Human resources", "Banking"], threat: "payroll diversion", risk: "high",
    phrases: ["An employee's salary account was changed without their knowledge", "Payroll received an email requesting a new salary bank account", "Someone may have redirected a worker's salary"],
    keywords: ["payroll diversion", "salary account change", "payroll fraud"],
    summary: "An attacker may impersonate an employee or compromise a mailbox to redirect salary payments.",
    immediateActions: ["Pause the requested change until the employee's identity is verified independently.", "Contact the employee through a previously recorded trusted channel, not by replying to the change request."],
    steps: ["Require identity checks and documented approval for payroll detail changes.", "Review who accessed or edited the payroll record and when.", "Confirm the final beneficiary details before the payroll file is submitted."],
    ifAffected: ["Contact the bank and payroll provider immediately to trace or stop the payment.", "Notify the genuine employee and preserve the request, approval trail and payroll logs."],
    prevention: ["Use dual approval and out-of-band verification for salary-account changes.", "Restrict payroll editing rights and review them regularly."],
    lesson: "Payroll details should never be changed solely on the strength of an email or chat request."
  },
  {
    id: "WORK-009", title: "Protect company data on personal devices", category: "workplace",
    platforms: ["BYOD", "Mobile devices", "Business apps"], threat: "unmanaged personal-device exposure", risk: "caution",
    phrases: ["Staff use personal phones to access confidential company files", "A worker's personal phone with business email was lost", "Company documents are stored on employees' private devices"],
    keywords: ["BYOD", "personal phone company data", "unmanaged device"],
    summary: "Personal devices may lack business security controls, and loss or sharing of the device can expose work accounts and files.",
    immediateActions: ["Report the lost or exposed device to the organisation's authorised administrator.", "Revoke business sessions and access tokens where appropriate; do not erase personal data without an approved process."],
    steps: ["Identify which business accounts, files and applications were accessible from the device.", "Use supported device-management controls to remove company data or disable access.", "Change exposed credentials and review recent account activity."],
    ifAffected: ["Notify the data-protection or security lead if personal or customer information may have been exposed.", "Preserve relevant access records and follow the organisation's incident procedure."],
    prevention: ["Set a clear bring-your-own-device policy with screen locks, updates and encryption requirements.", "Separate business data from personal data using supported work profiles or managed apps."],
    lesson: "Allowing personal devices to access work data should come with clear security requirements and a recovery plan."
  },
  {
    id: "WORK-010", title: "Review a contractor's access to company systems", category: "workplace",
    platforms: ["Contractors", "Cloud services", "Business systems"], threat: "third-party access abuse", risk: "high",
    phrases: ["A contractor has access to more company files than they need", "An external IT person still has our admin login", "How should we secure a vendor's access to business systems"],
    keywords: ["contractor access", "vendor permissions", "third party account"],
    summary: "External support accounts can become a route into company systems if access is excessive, shared or left active after work ends.",
    immediateActions: ["Identify the contractor's named accounts, privileges and active sessions.", "Remove unnecessary administrator access and suspend accounts that cannot be verified."],
    steps: ["Give each contractor a named account with time-limited, task-specific permissions.", "Require multi-factor authentication and approved remote-support tools.", "Review activity and revoke access when the contract or task ends."],
    ifAffected: ["Preserve access logs and investigate unexpected changes or downloads.", "Rotate credentials or keys that were shared outside approved controls."],
    prevention: ["Maintain an inventory of vendors, access owners and expiry dates.", "Do not share permanent administrator credentials with external providers."],
    lesson: "Third-party access should be limited, attributable, monitored and removed when no longer required."
  },
  {
    id: "WORK-011", title: "Respond to a lost company laptop", category: "workplace",
    platforms: ["Laptops", "Business email", "Remote work"], threat: "lost corporate device", risk: "high",
    phrases: ["An employee lost a laptop containing company information", "A company computer was stolen while travelling", "Our work laptop is missing and had business accounts signed in"],
    keywords: ["lost company laptop", "stolen work computer", "corporate device"],
    summary: "A missing work laptop may expose local files, saved sessions and access to company systems, especially if it was not encrypted.",
    immediateActions: ["Report the loss to the organisation's IT or security contact promptly.", "Revoke active sessions and tokens and use approved device-management tools to lock or locate the device where available."],
    steps: ["Identify the data and accounts accessible from the laptop.", "Change credentials that may have been stored or exposed and review sign-in activity.", "Follow company procedures for remote wipe, law-enforcement reporting and data-breach assessment."],
    ifAffected: ["Notify customers, regulators or other parties only through the organisation's approved incident process.", "Preserve device-management and account logs for investigation."],
    prevention: ["Use full-disk encryption, automatic screen locking and strong sign-in protection.", "Keep business data backed up to approved managed storage rather than only on the device."],
    lesson: "A lost device is also a possible account and data incident, not merely a hardware loss."
  },
  {
    id: "WORK-012", title: "Handle a suspected leak of customer or staff records", category: "workplace",
    platforms: ["Customer records", "HR", "Business systems"], threat: "unauthorised business data disclosure", risk: "high",
    phrases: ["A staff member accidentally sent customer records to the wrong person", "Our company spreadsheet with personal data was publicly accessible", "Someone may have downloaded confidential employee information"],
    keywords: ["customer data leak", "staff records exposure", "business data disclosure"],
    summary: "Accidental sharing, excessive permissions or unauthorised downloads can expose personal or confidential business information.",
    immediateActions: ["Restrict the exposed link or access using the system's approved controls.", "Notify the organisation's privacy or security lead promptly; do not conceal or independently delete evidence."],
    steps: ["Determine what information was exposed, who could access it and for how long.", "Preserve audit logs and identify whether the recipient accessed or copied the data.", "Follow the organisation's legal, contractual and regulatory notification process."],
    ifAffected: ["Provide affected people with accurate guidance only through the authorised response team.", "Record containment steps, evidence and decisions for follow-up."],
    prevention: ["Apply least-privilege access, expiry dates and approved sharing settings.", "Train staff to check recipients and permissions before sending sensitive files."],
    lesson: "A data incident requires prompt containment, evidence preservation and assessment by the responsible privacy or security team."
  },
  {
    id: "WORK-013", title: "Check an unexpected remote-support session", category: "workplace",
    platforms: ["IT support", "Remote access", "Business devices"], threat: "unauthorised remote access", risk: "high",
    phrases: ["Someone claiming to be IT support asked to control my work computer", "A remote support session started that our team did not approve", "An unknown technician wants remote access to our office computer"],
    keywords: ["remote support", "remote access session", "unapproved technician"],
    summary: "Unverified remote access can expose business files, credentials and systems to an unauthorised person.",
    immediateActions: ["Do not approve the session or disclose passwords and one-time codes.", "If a session is active and unauthorised, disconnect it and contact your known IT support channel."],
    steps: ["Verify the support request with your internal IT contact using established details.", "Ask IT to review remote-access software, active sessions and recent system changes.", "Change credentials entered or exposed during the session from a trusted device."],
    ifAffected: ["Preserve session notifications and relevant device logs; avoid wiping the device before IT review.", "Escalate possible data exposure or financial access to the appropriate incident lead."],
    prevention: ["Use approved remote-support tools and ticketed authorisation.", "Never allow unsolicited callers to control a business device."],
    lesson: "Remote support should be initiated or verified through a known organisational process."
  },
  {
    id: "WORK-014", title: "Protect business backups from ransomware", category: "workplace",
    platforms: ["Business servers", "Cloud backup", "IT operations"], threat: "backup compromise and ransomware impact", risk: "high",
    phrases: ["Our business backups are connected to the same network as every computer", "Ransomware could delete our company's backups", "We do not know whether our business backups can actually be restored"],
    keywords: ["business backup security", "ransomware backups", "restore testing"],
    summary: "Backups that remain continuously accessible from compromised systems may also be encrypted or deleted during a ransomware incident.",
    immediateActions: ["Ask the authorised IT team to verify backup isolation and protect recovery credentials.", "Do not connect backup media to a device suspected of being compromised."],
    steps: ["Maintain protected, access-controlled backup copies with at least one isolated or immutable recovery option where feasible.", "Test restoration regularly and document recovery priorities.", "Keep backup administration separate from everyday user accounts."],
    ifAffected: ["Isolate affected systems according to the incident plan and involve qualified responders.", "Preserve evidence and verify clean recovery points before restoring systems."],
    prevention: ["Follow a documented backup and recovery schedule with monitored failures.", "Test that critical business data and systems can be restored within acceptable recovery targets."],
    lesson: "A backup is useful only when it is protected from the incident and can be restored successfully."
  },
  {
    id: "WORK-015", title: "Report a workplace cybersecurity incident safely", category: "workplace",
    platforms: ["Small business", "Office", "Remote work"], threat: "delayed incident reporting", risk: "caution",
    phrases: ["An employee is afraid to report that they clicked a phishing link at work", "A staff member noticed a security mistake but wants to hide it", "What should workers do after a possible cybersecurity incident"],
    keywords: ["workplace incident reporting", "employee clicked phishing", "security mistake"],
    summary: "Delaying reports can give attackers more time to access accounts, move through systems or misuse exposed information.",
    immediateActions: ["Report what happened promptly through the organisation's designated security or management channel.", "Do not hide the incident, delete messages or attempt unauthorised repairs."],
    steps: ["Share what was clicked, entered, downloaded or approved and the approximate time.", "Follow instructions from authorised IT or incident responders, including account protection steps.", "Keep relevant messages and screenshots if safe and permitted by policy."],
    ifAffected: ["If money or personal data may be involved, alert the responsible finance or privacy lead immediately.", "Record actions taken and remain available to clarify the sequence of events."],
    prevention: ["Create a clear, blame-aware reporting route and teach staff how to use it.", "Run short exercises so employees know whom to contact and what evidence to preserve."],
    lesson: "Fast, honest reporting helps an organisation contain an incident before its impact grows."
  }
];

COACH_SCENARIOS.push(...WORKPLACE_SCENARIOS);

COACH_SCENARIOS.push(...MOBILE_TELECOM_SCENARIOS);

COACH_SCENARIOS.push(...IOT_SCENARIOS);


const TRAVEL_SCENARIOS: CoachScenario[] = [
  {
    id: "TRAVEL-001", title: "Avoid unsafe public charging stations", category: "travel",
    platforms: ["Airport", "Hotel", "Bus station", "Public USB charging"], threat: "malicious or untrusted charging connection", risk: "caution",
    phrases: ["A public USB charging station is asking me to connect my phone", "Can someone steal my data through an airport charging port", "I need to charge my phone at a public USB kiosk"],
    keywords: ["juice jacking", "public USB", "charging kiosk"],
    summary: "A compromised USB port or cable may expose a device to data access or unwanted prompts. Ordinary power outlets with your own charger are generally a safer choice.",
    immediateActions: ["Prefer a wall outlet with your own charger or a power bank.", "If a USB connection prompts you to trust a computer or transfer data, decline and disconnect."],
    steps: ["Use a charge-only cable or a reputable USB data blocker when a USB port is unavoidable.", "Keep the device locked while charging and do not approve unfamiliar data-access prompts."],
    ifAffected: ["Disconnect the cable and review any data-access permission you approved.", "If you transferred files or entered credentials, change exposed passwords from a trusted connection and review account activity."],
    prevention: ["Carry your own charger and power bank.", "Avoid unknown cables and charging accessories left in public areas."],
    lesson: "Treat public USB ports as data connections, not merely power outlets."
  },
  {
    id: "TRAVEL-002", title: "Verify hotel and airport Wi-Fi before connecting", category: "travel",
    platforms: ["Hotel Wi-Fi", "Airport Wi-Fi", "Public hotspots"], threat: "rogue or lookalike wireless network", risk: "high",
    phrases: ["The hotel Wi-Fi has two network names and I do not know which is real", "An airport hotspot asks me to sign in with my email password", "Someone gave me a Wi-Fi name and password at the hotel"],
    keywords: ["hotel wifi", "airport hotspot", "rogue access point", "evil twin"],
    summary: "Attackers can create lookalike hotspots to intercept traffic or collect sign-in details. A network name alone does not prove that it is genuine.",
    immediateActions: ["Confirm the exact network name and connection instructions with the hotel or airport using an official contact point.", "Do not enter your email, banking or social-account password into a Wi-Fi splash page."],
    steps: ["Use mobile data or a trusted hotspot for sensitive activity when possible.", "Keep HTTPS warnings enabled and use a reputable VPN if your organisation provides one.", "Turn off automatic connection to open networks."],
    ifAffected: ["Disconnect from the suspicious network and forget it on your device.", "If you entered a password, change it through the service's official app or website and review active sessions."],
    prevention: ["Save verified network details only after confirming them with staff.", "Use multi-factor authentication and keep device software updated."],
    lesson: "Verify a public network with the venue; never trust a hotspot simply because its name looks familiar."
  },
  {
    id: "TRAVEL-003", title: "Spot fake hotel and travel booking messages", category: "travel",
    platforms: ["Hotel booking", "Travel agency", "Email", "Messaging"], threat: "booking impersonation and payment diversion", risk: "high",
    phrases: ["A hotel messaged me to pay again through a different link", "My travel booking says my reservation will be cancelled unless I pay now", "A booking agent sent new bank details after I made a reservation"],
    keywords: ["hotel payment link", "booking scam", "reservation cancellation", "travel payment"],
    summary: "Criminals may impersonate hotels or booking platforms and use urgency or changed payment details to divert money.",
    immediateActions: ["Do not use the new link or pay the changed account details.", "Open the booking platform or hotel website independently and check the reservation."],
    steps: ["Contact the property using the number or message channel listed in your original confirmed booking.", "Compare payment instructions with the original receipt and booking terms.", "Keep all messages and payment requests for review."],
    ifAffected: ["Contact your bank or payment provider immediately and request guidance on stopping or tracing the payment.", "Report the message to the booking platform through its official support channel."],
    prevention: ["Keep payments inside the official booking platform where required.", "Treat unexpected changes to payment details as a reason to verify independently."],
    lesson: "A genuine reservation can be used as bait for a fake follow-up payment request."
  },
  {
    id: "TRAVEL-004", title: "Protect your phone if it is lost while travelling", category: "travel",
    platforms: ["Smartphone", "Travel", "Mobile banking"], threat: "device loss and account exposure during travel", risk: "high",
    phrases: ["I lost my phone while travelling and my accounts are signed in", "My phone was stolen at the airport and it has my banking apps", "I left my unlocked phone in a taxi during a trip"],
    keywords: ["lost phone travel", "stolen phone abroad", "travel device theft"],
    summary: "A lost phone may expose email, payment, travel and identity accounts, especially if the device was unlocked.",
    immediateActions: ["Use the official device-finding service to lock the phone or mark it lost.", "Contact your mobile carrier and bank through verified channels if the SIM or payment apps may be exposed."],
    steps: ["Change the primary email password from a trusted device and revoke unfamiliar sessions.", "Remove payment cards or wallet access where supported.", "Record the device details and report theft to local authorities when appropriate."],
    ifAffected: ["Ask the carrier about suspending the SIM and protecting the number against unauthorised replacement.", "Monitor financial and account activity and preserve incident reference numbers."],
    prevention: ["Enable a strong screen lock, device encryption and remote-find features.", "Keep recovery codes and travel contact details separate from the phone."],
    lesson: "Protect the email account and phone number first because they often control recovery for other accounts."
  },
  {
    id: "TRAVEL-005", title: "Keep travel documents and identity scans private", category: "travel",
    platforms: ["Passport", "Visa", "Travel documents", "Cloud storage"], threat: "identity-document exposure", risk: "high",
    phrases: ["A travel agent wants me to send my passport to a personal WhatsApp number", "I uploaded my passport scan to an unknown travel website", "Someone at the hotel asked me to send a photo of my passport by email"],
    keywords: ["passport scan", "visa document", "identity document sharing"],
    summary: "Passport and visa images contain personal details that can be reused in impersonation or identity fraud.",
    immediateActions: ["Verify why the document is needed and whether the recipient is authorised before sharing it.", "Do not send identity documents to an unverified personal account or unfamiliar upload page."],
    steps: ["Use the official airline, government or verified agency portal where applicable.", "Share only the required pages and details; apply a purpose-specific watermark if accepted.", "Use a secure transfer method and check the recipient address carefully."],
    ifAffected: ["Ask the recipient to delete an unintended copy and confirm whether it was shared further.", "Watch for identity-related messages or account attempts and contact the issuing authority if misuse is suspected."],
    prevention: ["Store document scans in an access-controlled location.", "Delete unnecessary copies from public computers, shared devices and temporary downloads."],
    lesson: "A passport scan should be treated like sensitive identity data, not an ordinary travel photo."
  },
  {
    id: "TRAVEL-006", title: "Secure a hotel room's shared devices", category: "travel",
    platforms: ["Hotel television", "Smart TV", "Guest room devices"], threat: "residual account sessions on shared devices", risk: "caution",
    phrases: ["I signed into Netflix on a hotel television and forgot to sign out", "My account is still logged in on a hotel room smart TV", "How do I remove my account from a hotel television"],
    keywords: ["hotel smart tv", "shared television login", "guest device sign out"],
    summary: "Streaming and other accounts may remain signed in on a hotel television after checkout.",
    immediateActions: ["Use the service's official account settings to sign out of unfamiliar or shared devices.", "Do not save passwords or payment details on a guest-room device."],
    steps: ["Look for a sign-out option in the app or television settings before checkout.", "If no sign-out option is available, use the service's official remote sign-out or device-management page.", "Review account activity for unfamiliar access."],
    ifAffected: ["Change the password if you cannot revoke the session or suspect misuse.", "Remove saved payment methods if the device or account settings exposed them."],
    prevention: ["Use guest or temporary sign-in options where available.", "Keep a checkout reminder to remove personal accounts from shared devices."],
    lesson: "Signing out of shared devices is part of protecting an account when leaving a hotel."
  },
  {
    id: "TRAVEL-007", title: "Avoid leaving travel accounts signed in on shared computers", category: "travel",
    platforms: ["Hotel business centre", "Internet café", "Shared computer"], threat: "credential and session theft on shared computers", risk: "high",
    phrases: ["I need to check my email on a hotel lobby computer", "I logged into my bank from an internet cafe computer", "I used a shared computer to access my travel booking account"],
    keywords: ["shared computer travel", "internet cafe login", "public computer credentials"],
    summary: "Shared computers may contain monitoring software, saved passwords or leftover browser sessions.",
    immediateActions: ["Avoid accessing banking or sensitive accounts from public computers.", "Never allow the browser to save your password and do not leave the device unattended while signed in."],
    steps: ["Use your own device and mobile data for sensitive accounts whenever possible.", "If you must use a shared computer, use a private window and sign out fully.", "Close the browser and clear downloaded files without relying on that as a guarantee of privacy."],
    ifAffected: ["From a trusted device, change any password entered and revoke active sessions.", "Check account activity and report suspicious transactions or access."],
    prevention: ["Carry a secured personal device for travel tasks.", "Keep multi-factor authentication enabled and avoid approving unexpected prompts."],
    lesson: "A private browsing window does not make an untrusted computer safe."
  },
  {
    id: "TRAVEL-008", title: "Protect devices and accounts at border inspections", category: "travel",
    platforms: ["Travel devices", "Border crossing", "Personal data"], threat: "unnecessary exposure of sensitive data during travel", risk: "caution",
    phrases: ["I am travelling and worried about personal files on my phone being exposed", "Should I carry all my work documents on my travel laptop", "I need to prepare my devices before an international trip"],
    keywords: ["travel device privacy", "border device inspection", "travel data minimisation"],
    summary: "Travelling with unnecessary sensitive files or active business sessions increases the impact if a device is lost, inspected or accessed.",
    immediateActions: ["Follow applicable laws and official border instructions; do not obstruct a lawful inspection.", "Before travel, consult your organisation's travel-security policy if carrying work data."],
    steps: ["Carry only the data and accounts needed for the trip where practical.", "Back up important information securely and ensure recovery access is available.", "Use strong device authentication and keep sensitive work files in approved managed services."],
    ifAffected: ["If a device may have been accessed or tampered with, report it to your organisation's security contact before reconnecting it to work systems.", "Change credentials and review sessions if they may have been exposed."],
    prevention: ["Use a travel device or managed work profile when your organisation supports it.", "Avoid storing unneeded confidential files locally."],
    lesson: "Travel preparation should minimise the sensitive data carried while respecting local law and official procedures."
  },
  {
    id: "TRAVEL-009", title: "Secure rental and guest-house Wi-Fi", category: "travel",
    platforms: ["Short-let", "Guest house", "Rental Wi-Fi"], threat: "untrusted shared network and router access", risk: "high",
    phrases: ["The apartment host gave me a shared Wi-Fi password used by many guests", "I am staying in a short let and do not know who controls the router", "The guest house Wi-Fi opens a router admin page asking for details"],
    keywords: ["rental wifi", "guest house router", "shared accommodation network"],
    summary: "Guest networks may be shared, poorly maintained or controlled by unknown people. Other connected users should not be assumed trustworthy.",
    immediateActions: ["Avoid entering router administrator credentials or installing certificates supplied through a guest network.", "Use mobile data for sensitive activity if the network seems suspicious."],
    steps: ["Confirm the network name and password with the host through the booking platform.", "Keep device file sharing and network discovery off on public or guest networks.", "Use HTTPS and a trusted VPN for sensitive work where available."],
    ifAffected: ["Disconnect and forget a suspicious network.", "If credentials were entered into an unknown page, change them from a trusted connection and review account sessions."],
    prevention: ["Keep automatic Wi-Fi joining disabled for unfamiliar networks.", "Treat guest Wi-Fi as untrusted even when the host appears legitimate."],
    lesson: "A guest network provides internet access; it does not guarantee privacy from other users or the network operator."
  },
  {
    id: "TRAVEL-010", title: "Check QR codes before using travel services", category: "travel",
    platforms: ["Airport", "Hotel", "Restaurant", "Transport"], threat: "QR-code replacement and phishing", risk: "high",
    phrases: ["A QR code on a hotel desk asks me to pay a service charge", "A sticker QR code at the airport sends me to a login page", "I scanned a travel QR code and it opened an unfamiliar website"],
    keywords: ["travel qr code", "fake hotel qr", "qr phishing"],
    summary: "A QR code can lead to a fake payment or login page even when it is displayed in a familiar venue.",
    immediateActions: ["Check the destination domain before opening it or entering information.", "Do not pay or sign in through a QR code that appears pasted over an official notice."],
    steps: ["Ask staff to confirm the code and service using a separate trusted channel.", "Navigate to the official app or website yourself for payments and bookings.", "Check for misspelled or lookalike domains."],
    ifAffected: ["If you entered a password, change it through the official service and revoke unknown sessions.", "If you paid, contact your bank or payment provider promptly and preserve the QR destination and receipt."],
    prevention: ["Prefer official apps and manually entered website addresses for sensitive tasks.", "Treat unexpected QR payment requests like any other unverified payment link."],
    lesson: "Scanning a code hides the destination until you inspect it; verify before paying or signing in."
  },
  {
    id: "TRAVEL-011", title: "Protect your phone from theft during transit", category: "travel",
    platforms: ["Bus", "Train", "Taxi", "Airport"], threat: "opportunistic device theft and shoulder surfing", risk: "caution",
    phrases: ["Someone may have watched me enter my phone PIN on a bus", "My phone was grabbed while I was boarding a taxi", "I keep my phone in my hand in crowded travel places and feel unsafe"],
    keywords: ["phone theft transit", "shoulder surfing", "travel device safety"],
    summary: "Crowded transport areas can increase the chance of device theft and exposure of unlock codes.",
    immediateActions: ["Keep the phone secured and avoid displaying unlock codes or sensitive account screens in crowds.", "If the device is taken, lock it remotely and contact your carrier and bank through verified channels."],
    steps: ["Use a strong passcode and biometric unlock with a short automatic-lock period.", "Enable device tracking and keep notification previews private on the lock screen.", "Avoid leaving devices on tables, vehicle seats or unattended luggage."],
    ifAffected: ["If someone may have seen your passcode, change it as soon as the device is secured or recovered.", "Review important accounts for unfamiliar sessions and payment activity."],
    prevention: ["Use a secure, zipped pocket or bag while moving through crowded areas.", "Keep a record of device identifiers separately for reporting."],
    lesson: "Physical device security and screen privacy matter as much as online protection during a journey."
  },
  {
    id: "TRAVEL-012", title: "Handle travel eSIM and roaming activation safely", category: "travel",
    platforms: ["eSIM", "Roaming", "Mobile carrier"], threat: "fake eSIM activation and carrier impersonation", risk: "high",
    phrases: ["A travel agent sent me an eSIM QR code through an unknown link", "Someone called claiming to activate my roaming and asked for my carrier password", "My travel eSIM setup page asks for my email verification code"],
    keywords: ["travel esim scam", "roaming activation", "fake esim qr"],
    summary: "Fake eSIM instructions or carrier impersonation can steal account access or expose the phone number used for account recovery.",
    immediateActions: ["Install an eSIM only through your carrier or a provider you independently verified.", "Do not disclose carrier passwords, one-time codes or account recovery details to an agent."],
    steps: ["Check the provider's official website and confirm the plan and device compatibility.", "Use the official carrier app or documented activation instructions.", "Keep your primary number's account protected with a carrier PIN or port-out lock where supported."],
    ifAffected: ["Contact the carrier through its official support channel if your number or service changes unexpectedly.", "Change exposed account credentials and review account recovery settings."],
    prevention: ["Buy travel connectivity from verified providers.", "Treat unsolicited activation calls and unexpected QR codes as suspicious."],
    lesson: "An eSIM QR code can provision a mobile plan; only use one from a provider you trust."
  },
  {
    id: "TRAVEL-013", title: "Keep travel backups and recovery access available", category: "travel",
    platforms: ["Cloud backup", "Travel device", "Recovery codes"], threat: "loss of access after device loss or damage", risk: "caution",
    phrases: ["I am travelling and my only copy of my documents is on my phone", "I lost my phone abroad and cannot access my account recovery codes", "How do I back up important travel documents securely"],
    keywords: ["travel backup", "recovery codes travel", "lost device account recovery"],
    summary: "If a phone is lost or damaged, a single-device copy of travel documents and recovery details may become inaccessible.",
    immediateActions: ["Keep a secure backup of essential documents and know how to reach it without the missing device.", "Do not store passwords or recovery codes in an unprotected photo gallery."],
    steps: ["Use an encrypted, access-controlled backup or trusted password manager.", "Keep emergency contact details and critical booking references available through a separate secure method.", "Test account recovery before departure."],
    ifAffected: ["Use the provider's official recovery process from a trusted device.", "Contact airlines, accommodation providers or authorities through verified channels if documents or bookings are affected."],
    prevention: ["Maintain more than one secure way to access essential travel information.", "Keep backup access credentials separate from the device they protect."],
    lesson: "A backup plan should remain usable when the primary phone is unavailable."
  },
  {
    id: "TRAVEL-014", title: "Verify taxi and transport payment requests", category: "travel",
    platforms: ["Taxi", "Ride-hailing", "Transport payment"], threat: "driver or transport-payment impersonation", risk: "high",
    phrases: ["A taxi driver says the ride app payment failed and sends me a new link", "Someone claiming to be my driver asks me to transfer money outside the ride app", "A transport agent says I must pay a surprise fee to release my luggage"],
    keywords: ["taxi payment scam", "ride hailing payment link", "transport fee fraud"],
    summary: "Impersonators may exploit travel confusion to redirect payments or collect card and account details.",
    immediateActions: ["Check the trip and payment status inside the official ride or transport app.", "Do not follow unsolicited payment links or transfer funds to newly supplied personal details."],
    steps: ["Contact support through the official app or verified operator contact.", "Compare any additional fee with the published fare and policy.", "Keep receipts, trip details and messages."],
    ifAffected: ["Contact your bank or payment provider promptly if you sent money or entered card details.", "Report the account or driver through the official platform and preserve evidence."],
    prevention: ["Keep bookings and payments within the official service where possible.", "Agree on legitimate fees before travel and verify changes independently."],
    lesson: "Travel pressure is not a reason to bypass the official booking and payment channel."
  },
  {
    id: "TRAVEL-015", title: "Respond to suspicious travel account alerts", category: "travel",
    platforms: ["Airline account", "Booking platform", "Email"], threat: "travel-account phishing and takeover", risk: "high",
    phrases: ["I received an airline email saying my account will be suspended unless I sign in", "A booking website text says my ticket needs urgent verification through a link", "Someone tried to change the email on my airline or hotel booking account"],
    keywords: ["airline account phishing", "booking account takeover", "ticket verification scam"],
    summary: "Fake airline or booking alerts can steal credentials or redirect a reservation. A real account takeover may also change contact or itinerary details.",
    immediateActions: ["Do not use the alert's link; open the airline or booking app directly.", "Check your reservation and account contact details through the official service."],
    steps: ["Change the password if there is evidence of unauthorised access and enable multi-factor authentication.", "Review active sessions, saved payment methods and itinerary changes.", "Contact the airline or booking platform using verified support details if a booking was altered."],
    ifAffected: ["Ask the provider to secure the account and confirm the reservation status.", "Contact your payment provider if an unauthorised charge appears and preserve booking references."],
    prevention: ["Use a unique password for each travel service.", "Keep account recovery email and phone number secure and current."],
    lesson: "Protect travel accounts like financial accounts because they can control tickets, identity details and payment information."
  }
];

COACH_SCENARIOS.push(...TRAVEL_SCENARIOS);



const HEALTHCARE_SCENARIOS: CoachScenario[] = [
  {
    id: "HEALTH-001", title: "Protect a patient-portal account", category: "healthcare",
    platforms: ["Patient portal", "Hospital website"], threat: "patient portal account takeover", risk: "high",
    phrases: ["Someone logged into my hospital patient portal without permission", "My medical portal password stopped working and details changed", "I received a patient portal login alert I do not recognise"],
    keywords: ["patient portal hacked", "medical account login", "hospital portal takeover"],
    summary: "A compromised patient portal may expose personal details, appointments, messages or medical records. An unfamiliar alert needs independent checking.",
    immediateActions: ["Open the portal using its official app or a web address you already trust; do not use the alert link.", "Contact the provider's official support or records office and report the suspected access."],
    steps: ["Change the portal password from a trusted device and use a unique password.", "Review recovery contacts, active sessions and recent account activity where available.", "Ask the provider to secure the account and explain how to review access to your records."],
    ifAffected: ["Tell the provider what information or account access may have been exposed.", "Change reused passwords on other services and secure the email account used for recovery.", "Keep suspicious alerts and provider case references."],
    prevention: ["Use a unique password and multi-factor authentication if offered.", "Keep recovery details current and never share portal codes with callers."],
    lesson: "Patient portals contain sensitive personal information; secure them like other high-value accounts."
  },
  {
    id: "HEALTH-002", title: "Recognise a fake hospital or clinic message", category: "healthcare",
    platforms: ["SMS", "WhatsApp", "Email"], threat: "healthcare provider impersonation", risk: "high",
    phrases: ["A hospital texted me from a new number asking for my details", "Someone claims to be my clinic and wants me to confirm my identity in chat", "A message using my doctor's name asks me to send personal information"],
    keywords: ["fake hospital message", "clinic impersonation", "doctor message scam"],
    summary: "Scammers may impersonate a hospital, clinic or clinician to collect identity details, passwords or payments.",
    immediateActions: ["Do not send identity documents, passwords, OTPs or payment details in the unsolicited chat.", "Call the clinic using a number from prior trusted paperwork or its independently found official website."],
    steps: ["Ask the provider to confirm whether the message and request are genuine.", "Check whether the sender's number or email is listed by the provider, but do not rely on display names alone.", "Report impersonation to the platform and provider."],
    ifAffected: ["Contact your bank if you paid or shared card details.", "Tell the provider if personal or patient information was disclosed and secure any affected accounts."],
    prevention: ["Save verified provider contact details before you need them.", "Treat unexpected urgency and requests for security codes as warning signs."],
    lesson: "Verify healthcare contacts through a known channel before sharing personal or financial information."
  },
  {
    id: "HEALTH-003", title: "Check a suspicious telehealth appointment link", category: "healthcare",
    platforms: ["Telehealth", "Video consultation", "Email"], threat: "fake telehealth meeting link", risk: "high",
    phrases: ["A video consultation link asks me to sign in with my email password", "Someone sent a telemedicine appointment link from an unfamiliar domain", "My online clinic appointment link wants me to install an unknown app"],
    keywords: ["telehealth phishing", "fake video appointment", "telemedicine link"],
    summary: "A fake consultation page can steal credentials or persuade you to install unsafe software.",
    immediateActions: ["Do not enter your email password or install software from an unverified appointment link.", "Confirm the appointment and approved platform directly with the clinic."],
    steps: ["Open the clinic's official website or app and check the appointment details.", "Ask the provider which video platform and application it uses.", "If a download is required, obtain it from the official app store or vendor website."],
    ifAffected: ["Change any password entered on the suspicious page and enable multi-factor authentication.", "Remove an untrusted app if safe to do so and seek reputable technical support if device compromise is suspected."],
    prevention: ["Keep appointment confirmations and provider contact details in a trusted channel.", "Avoid links that request unrelated account credentials or unexpected device permissions."],
    lesson: "A real appointment should be confirmable directly with the provider without trusting an unsolicited link."
  },
  {
    id: "HEALTH-004", title: "Secure an online pharmacy account", category: "healthcare",
    platforms: ["Online pharmacy", "Pharmacy app"], threat: "pharmacy account takeover", risk: "high",
    phrases: ["Someone accessed my online pharmacy account", "My pharmacy app shows an order I did not place", "I received a password reset for my medicine delivery account that I did not request"],
    keywords: ["pharmacy account hacked", "medicine order fraud", "online pharmacy login"],
    summary: "An exposed pharmacy account may reveal personal details, order history, delivery addresses or saved payment information.",
    immediateActions: ["Open the pharmacy service directly and check orders, addresses and payment methods.", "Contact the pharmacy through independently verified support details if activity is unfamiliar."],
    steps: ["Change the password and sign out other sessions if the service supports it.", "Remove unrecognised addresses or payment methods after documenting suspicious activity.", "Ask the pharmacy to investigate unauthorised orders and secure the account."],
    ifAffected: ["Contact your bank or payment provider about unauthorised charges.", "Tell the pharmacy if someone may have accessed order or personal information.", "Change the password anywhere else it was reused."],
    prevention: ["Use a unique password and multi-factor authentication where available.", "Do not share pharmacy login codes with callers or delivery agents."],
    lesson: "Pharmacy accounts can reveal private information as well as payment details, so protect access carefully."
  },
  {
    id: "HEALTH-005", title: "Respond to a medical-records breach notice", category: "healthcare",
    platforms: ["Hospital", "Clinic", "Email", "Patient portal"], threat: "medical data breach exposure", risk: "high",
    phrases: ["A clinic says my medical records may have been exposed in a data breach", "I received a hospital data leak notification about patient information", "A healthcare provider informed me that someone accessed my records"],
    keywords: ["medical data breach", "patient records leak", "hospital privacy incident"],
    summary: "A genuine breach notice may involve identity details, contact information or sensitive records. Fake notices can also be used to launch follow-up phishing.",
    immediateActions: ["Verify the notice directly with the provider using independently sourced contact details.", "Do not follow links or call numbers in an unexpected breach message until verified."],
    steps: ["Ask what categories of information were involved and when the exposure occurred.", "Ask what protective steps the provider has taken and what it recommends for affected accounts.", "Be alert for follow-up messages using details from the incident to appear convincing."],
    ifAffected: ["Change credentials if login details may have been exposed.", "Monitor relevant accounts for unusual activity and report identity misuse to the appropriate organisation.", "Keep the verified notice and provider correspondence."],
    prevention: ["Share medical information only through verified provider channels.", "Use unique credentials for patient portals and secure the email account linked to them."],
    lesson: "Verify breach notifications and understand exactly what information may have been exposed before responding."
  },
  {
    id: "HEALTH-006", title: "Spot health-insurance impersonation", category: "healthcare",
    platforms: ["Insurance portal", "Phone", "SMS", "Email"], threat: "health-insurance identity phishing", risk: "high",
    phrases: ["Someone claiming to be my health insurer wants my policy login code", "I got a message saying my health cover will end unless I verify my details", "A caller says they need my insurance password to process a claim"],
    keywords: ["health insurance scam", "insurance policy phishing", "medical cover impersonation"],
    summary: "Fraudsters may impersonate insurers to obtain identity information, policy details, payment data or account access.",
    immediateActions: ["Do not disclose passwords, OTPs or full payment credentials to the caller.", "Contact the insurer using the number on your policy documents or its official app."],
    steps: ["Ask the insurer to confirm the claim, policy notice or verification request.", "Review recent claims and policy changes through the official account.", "Report suspicious calls or messages to the insurer."],
    ifAffected: ["Ask the insurer to secure the policy account and review unauthorised changes.", "Contact your bank if payment information or money was involved.", "Change exposed passwords and preserve the communication."],
    prevention: ["Keep policy documents and official contact details accessible.", "Treat threats of immediate cancellation as unverified until confirmed independently."],
    lesson: "Insurance identity checks should happen through verified insurer channels, never through unsolicited requests for passwords or codes."
  },
  {
    id: "HEALTH-007", title: "Protect a medical appointment booking account", category: "healthcare",
    platforms: ["Clinic booking portal", "Hospital app"], threat: "appointment account manipulation", risk: "caution",
    phrases: ["My clinic appointment was cancelled but I did not cancel it", "Someone changed the phone number on my hospital booking account", "I see appointments in my medical booking profile that I did not make"],
    keywords: ["appointment account changed", "clinic booking hacked", "medical appointment fraud"],
    summary: "Unauthorised changes to a booking profile can disrupt appointments and expose contact details.",
    immediateActions: ["Contact the clinic through a known official channel to confirm the appointment status.", "Do not pay a new fee or use a replacement link supplied in an unexpected message."],
    steps: ["Review the booking profile and recent notifications.", "Change the account password if access appears compromised.", "Ask the clinic to restore accurate contact details and confirm any affected appointments."],
    ifAffected: ["Tell the provider about unauthorised changes and request a record of the incident.", "Secure the email or phone account used to receive booking notifications."],
    prevention: ["Use a unique password for booking services.", "Keep your contact details current and review unexpected appointment changes promptly."],
    lesson: "Confirm appointment changes directly with the provider before acting on unexpected notifications."
  },
  {
    id: "HEALTH-008", title: "Avoid fake medical payment and billing requests", category: "healthcare",
    platforms: ["SMS", "Email", "WhatsApp", "Payment portal"], threat: "medical billing phishing", risk: "high",
    phrases: ["A hospital sent me a payment link for a bill I do not recognise", "Someone says I must pay a clinic balance into a personal bank account", "I received a medical invoice attachment asking for card details"],
    keywords: ["fake medical bill", "hospital payment scam", "clinic invoice phishing"],
    summary: "Fraudulent billing messages may imitate providers and redirect payments or collect card details.",
    immediateActions: ["Do not pay through an unsolicited link or personal account.", "Check the bill with the provider using contact details from a previous genuine visit or official source."],
    steps: ["Ask the billing office to confirm the invoice number, service and amount.", "Use the provider's established payment channel and obtain a receipt.", "Report the message if the provider confirms it is fraudulent."],
    ifAffected: ["Contact your bank promptly if you paid or entered card details.", "Tell the provider if an impersonator used its name and preserve the invoice and payment evidence."],
    prevention: ["Keep genuine invoices and receipts for comparison.", "Verify new payment instructions independently, especially changed account details."],
    lesson: "A medical bill is not genuine simply because it uses a clinic name or patient reference."
  },
  {
    id: "HEALTH-009", title: "Protect medical information on a shared device", category: "healthcare",
    platforms: ["Shared computer", "Family device", "Browser"], threat: "medical account session exposure", risk: "high",
    phrases: ["I opened my patient portal on a shared computer and forgot to sign out", "My medical records are still open on a family member's device", "I saved my hospital portal password in a public computer browser"],
    keywords: ["shared device patient portal", "medical session left open", "patient portal public computer"],
    summary: "A shared or public device may retain patient-portal sessions, passwords, downloads or private messages.",
    immediateActions: ["Sign out of the patient portal and close the browser session if you can still access the device.", "Use the provider's security options to sign out other sessions and change a saved or exposed password."],
    steps: ["Remove saved credentials from the shared browser where possible.", "Delete downloaded records only when you can do so safely and lawfully.", "Check account activity and ask the provider about remote session revocation if needed."],
    ifAffected: ["Change the portal password from a trusted personal device.", "Tell the provider if records may have been viewed or copied without permission."],
    prevention: ["Avoid accessing sensitive records on public devices.", "Never save patient-portal passwords on shared browsers and always sign out."],
    lesson: "Treat patient records as confidential and avoid leaving authenticated sessions on devices other people use."
  },
  {
    id: "HEALTH-010", title: "Check an unexpected request for identity documents", category: "healthcare",
    platforms: ["Clinic", "Hospital", "WhatsApp", "Email"], threat: "medical identity-document harvesting", risk: "high",
    phrases: ["A clinic receptionist on WhatsApp wants a photo of my national ID", "Someone says I must send my passport before they can confirm a hospital appointment", "An unknown health service asks me to upload identity documents through a message link"],
    keywords: ["clinic asks for id photo", "medical identity document scam", "patient id upload"],
    summary: "Some providers legitimately need identity information, but an unsolicited request may be an attempt to collect documents for identity fraud.",
    immediateActions: ["Do not send documents to an unverified number or upload them to an unfamiliar page.", "Ask the provider through its official contact channel whether the documents are required and how to submit them securely."],
    steps: ["Confirm the organisation, purpose, minimum required information and retention process.", "Use the provider's verified portal or in-person process if appropriate.", "Avoid sending more information than the provider genuinely needs."],
    ifAffected: ["Tell the provider if documents went to an impersonator.", "Monitor relevant accounts and report suspected identity misuse to the appropriate authorities."],
    prevention: ["Verify the recipient and purpose before sharing identity documents.", "Use secure submission channels and avoid keeping unnecessary copies on shared devices."],
    lesson: "Identity documents should only be shared after verifying the organisation, purpose and submission channel."
  },
  {
    id: "HEALTH-011", title: "Recognise fake medicine recall or safety alerts", category: "healthcare",
    platforms: ["SMS", "Social media", "Email", "Messaging"], threat: "medical safety alert impersonation", risk: "high",
    phrases: ["A message says my medicine has been recalled and links to a replacement form", "A viral post claims a pharmacy is collecting patient details for a drug safety alert", "Someone sent a medicine recall notice asking me to register my details"],
    keywords: ["fake medicine recall", "drug safety phishing", "pharmacy recall alert"],
    summary: "False recall or safety notices can be used to collect personal details, drive unsafe downloads or redirect payments. A message alone does not establish a genuine recall.",
    immediateActions: ["Do not submit personal information or payment through the message link.", "Verify the notice with the medicine supplier, pharmacy or relevant official regulator using independently found details."],
    steps: ["Check the exact product and batch information against an official notice where available.", "Ask a licensed healthcare provider or pharmacy to confirm the communication.", "Report impersonation to the platform and the organisation being copied."],
    ifAffected: ["Change credentials if you entered them on a suspicious page.", "Contact your bank if payment details were disclosed and report any identity information shared."],
    prevention: ["Rely on verified provider and regulator announcements for product alerts.", "Do not forward unverified medical warnings as confirmed facts."],
    lesson: "Verify medical safety announcements with authoritative sources rather than acting on viral messages."
  },
  {
    id: "HEALTH-012", title: "Secure a healthcare staff or clinician account", category: "healthcare",
    platforms: ["Clinical system", "Hospital email", "Staff portal"], threat: "clinical staff account compromise", risk: "high",
    phrases: ["A hospital staff account was accessed by someone outside the team", "A clinician received a login approval they did not initiate", "Someone is using a healthcare worker's account to view patient files"],
    keywords: ["clinician account hacked", "hospital staff login", "clinical system unauthorised access"],
    summary: "A compromised staff account may expose patient information or allow unauthorised changes to clinical workflows.",
    immediateActions: ["Report the suspected compromise immediately to the organisation's IT or security team through its approved channel.", "Do not share codes or approve unexpected sign-in prompts."],
    steps: ["Follow the organisation's incident process and preserve relevant alerts.", "Have the authorised security team revoke sessions, reset credentials and review access logs.", "Assess which systems and records may have been accessed, following organisational policy."],
    ifAffected: ["Escalate through the organisation's privacy, security and clinical governance processes.", "Do not independently access, copy or disclose patient records while investigating."],
    prevention: ["Use individual staff accounts, strong authentication and least-privilege access.", "Lock screens and report unexpected access prompts promptly."],
    lesson: "Clinical system access must remain individually attributable, restricted and promptly reported when suspicious."
  },
  {
    id: "HEALTH-013", title: "Avoid fake health-support or patient-recovery agents", category: "healthcare",
    platforms: ["Social media", "Messaging", "Phone"], threat: "healthcare support impersonation", risk: "high",
    phrases: ["A social media agent says they can recover my hospital portal for a fee", "Someone claims to work for patient support and asks for my login code", "A recovery agent promises to remove a medical record leak if I pay"],
    keywords: ["patient portal recovery scam", "fake health support", "medical records recovery fee"],
    summary: "Fraudsters may target worried patients with fake support, account recovery or data-removal promises.",
    immediateActions: ["Do not pay an unsolicited recovery agent or share passwords, OTPs or remote-access permissions.", "Contact the healthcare provider through its official support or privacy channel."],
    steps: ["Ask the provider to confirm the account issue and its official recovery process.", "Block and report impersonating accounts.", "Preserve messages and payment requests as evidence."],
    ifAffected: ["Contact your bank if you paid and secure any account credentials you disclosed.", "Tell the provider if an agent obtained access to your patient account or records."],
    prevention: ["Use only provider-published support and recovery channels.", "Be suspicious of guaranteed recovery, secrecy and advance fees."],
    lesson: "Only the verified provider can confirm its account-recovery and patient-data support process."
  },
  {
    id: "HEALTH-014", title: "Protect a medical device companion account", category: "healthcare",
    platforms: ["Medical device app", "Wearable", "Remote monitoring"], threat: "connected medical-device account exposure", risk: "high",
    phrases: ["Someone else is connected to my medical monitoring app", "My health wearable account shows a device I do not recognise", "A remote patient monitoring app has an unknown linked user"],
    keywords: ["medical device app security", "remote monitoring account", "health wearable unknown device"],
    summary: "An exposed companion account may reveal personal readings, schedules or device-related information. The correct response depends on the device and provider.",
    immediateActions: ["Use the manufacturer's or care provider's verified support channel to report the unknown access.", "Do not make clinical setting changes based on an unverified message or online instruction."],
    steps: ["Review linked devices and account sessions using the official app, if available.", "Ask the provider or manufacturer how to revoke unknown access safely.", "Secure the linked email account and change reused passwords."],
    ifAffected: ["Tell the responsible care provider if private readings or device information may have been exposed.", "Follow the manufacturer's approved process for account recovery and device security."],
    prevention: ["Use unique credentials and multi-factor authentication where supported.", "Keep companion apps and device firmware updated through official channels."],
    lesson: "Protect the account connected to a medical device and use approved support for security changes."
  },
  {
    id: "HEALTH-015", title: "Respond to suspected medical identity theft", category: "healthcare",
    platforms: ["Hospital", "Insurance", "Pharmacy", "Patient portal"], threat: "medical identity theft", risk: "high",
    phrases: ["Someone used my identity to register at a clinic", "I found medical bills or pharmacy orders I did not make", "My insurance record contains a patient visit that was not mine"],
    keywords: ["medical identity theft", "fake patient record", "unauthorised medical claim"],
    summary: "Medical identity misuse can create false records, fraudulent claims or unexpected bills. It should be investigated by the affected provider and insurer.",
    immediateActions: ["Contact the provider or insurer through verified channels and report the disputed record or claim.", "Keep copies of bills, claim references and communications without altering original records."],
    steps: ["Ask the organisation to investigate and explain its process for correcting inaccurate records.", "Secure patient-portal, insurance and email accounts linked to the identity.", "Request confirmation of any action taken and keep case references."],
    ifAffected: ["Dispute unauthorised claims or charges with the insurer and relevant provider.", "Report suspected identity misuse to the appropriate identity-protection or law-enforcement authority in your jurisdiction."],
    prevention: ["Protect identity documents and patient-portal credentials.", "Review unexpected healthcare bills, claims and account notices promptly."],
    lesson: "Report suspected medical identity misuse to the organisations holding the records and follow their formal correction process."
  }
];
COACH_SCENARIOS.push(...HEALTHCARE_SCENARIOS);




const PUBLIC_SERVICE_SCENARIOS: CoachScenario[] = [
  {
    id: "PUBLIC-001", title: "Recognise a fake government-service portal", category: "public-services",
    platforms: ["Government portal", "Web browser", "Email"], threat: "e-government phishing", risk: "high",
    phrases: ["A government portal link asks me to enter my national identity details", "I found a government service website that looks official but the address is strange", "A message says I must sign in to a government portal through its link"],
    keywords: ["fake government portal", "government website phishing", "e-government scam"],
    summary: "A copied public-service website may collect identity information, passwords or payments. Official-looking logos and seals do not prove a site is genuine.",
    immediateActions: ["Do not enter credentials, identity numbers or payment details on the unfamiliar page.", "Find the service independently through an official government directory or known agency website."],
    steps: ["Check the exact domain and confirm it is linked from an authoritative government source.", "Contact the responsible agency using contact details published independently.", "Report a confirmed imitation site to the agency and relevant platform."],
    ifAffected: ["Change any password entered on the page and secure the email account used for recovery.", "Contact the relevant agency if identity details were submitted and ask about protective steps.", "Contact your bank promptly if payment details or money were involved."],
    prevention: ["Bookmark verified public-service websites instead of following unsolicited links.", "Be cautious of urgent notices demanding identity details or fees."],
    lesson: "Reach public services through independently verified official channels, not links in unexpected messages."
  },
  {
    id: "PUBLIC-002", title: "Check an electricity or utility payment request", category: "public-services",
    platforms: ["Electricity", "Water utility", "SMS", "WhatsApp"], threat: "utility payment impersonation", risk: "high",
    phrases: ["Someone sent me a new bank account to pay my electricity bill", "A utility agent says I must transfer money to a personal account to avoid disconnection", "A message contains a link to pay an unexpected electricity or water bill"],
    keywords: ["electricity bill scam", "utility payment fraud", "fake disconnection notice"],
    summary: "Fraudsters may impersonate utility providers and redirect bill payments or collect payment credentials.",
    immediateActions: ["Do not transfer money to newly supplied personal account details or use the unsolicited link.", "Check the bill and payment options through the utility's verified app, portal or customer centre."],
    steps: ["Confirm the customer or meter reference and amount through the official provider.", "Ask the provider to verify any changed payment instructions.", "Keep the receipt and confirm that payment is credited to the correct account."],
    ifAffected: ["Contact your bank or payment provider promptly if you sent money to a suspicious recipient.", "Report the impersonation to the utility and preserve messages and transaction references."],
    prevention: ["Use payment channels published by the utility itself.", "Treat threats of immediate disconnection as unverified until the provider confirms them."],
    lesson: "Utility bills and payment instructions should be checked directly with the provider before payment."
  },
  {
    id: "PUBLIC-003", title: "Avoid fake prepaid electricity token sellers", category: "public-services",
    platforms: ["Prepaid meter", "Messaging", "Social media"], threat: "prepaid utility token fraud", risk: "high",
    phrases: ["An online seller wants me to pay them for a discounted electricity meter token", "Someone says they can generate a prepaid meter token if I send my meter number and money", "I paid for an electricity token but the seller sent a fake code"],
    keywords: ["prepaid meter token scam", "electricity token seller", "fake meter recharge"],
    summary: "Unofficial token sellers may take payment, provide invalid codes or collect customer information. A discount or screenshot is not proof of an authorised sale.",
    immediateActions: ["Do not send more money or share account credentials to obtain a replacement token.", "Verify the seller and token through the electricity provider's approved channels."],
    steps: ["Check the token purchase reference and meter details with the provider or authorised vending platform.", "Keep the payment receipt and exact token transaction reference.", "Use only vending channels confirmed by the utility."],
    ifAffected: ["Contact your bank or payment provider if the seller took payment fraudulently.", "Report the seller and provide transaction evidence to the utility and relevant platform."],
    prevention: ["Use provider-listed or otherwise verified vending channels.", "Do not trust claims of guaranteed discounts or private token-generation services."],
    lesson: "A prepaid token should come from an authorised vending channel and be verifiable against the transaction."
  },
  {
    id: "PUBLIC-004", title: "Protect a tax or revenue-service account", category: "public-services",
    platforms: ["Tax portal", "Revenue service", "Email"], threat: "tax portal account compromise", risk: "high",
    phrases: ["Someone accessed my online tax account without permission", "My tax portal password or recovery email has changed unexpectedly", "I received a tax account login alert I did not initiate"],
    keywords: ["tax portal hacked", "revenue account takeover", "tax account login alert"],
    summary: "A compromised tax account may expose identity and financial records or allow unauthorised changes to submitted information.",
    immediateActions: ["Open the tax service through its verified official website, not an alert link.", "Contact the revenue agency through its published support channel and report the suspected access."],
    steps: ["Change the password from a trusted device and enable multi-factor authentication if available.", "Review account contact details, submissions and recent activity.", "Ask the agency to secure the account and explain how to dispute unauthorised changes."],
    ifAffected: ["Keep copies of suspicious notices and any affected submission references.", "Secure the email account linked to tax recovery and change reused passwords.", "Follow the agency's formal process for correcting unauthorised filings or profile changes."],
    prevention: ["Use unique credentials and multi-factor authentication where supported.", "Do not disclose tax portal codes or passwords to callers claiming to be officials."],
    lesson: "Protect tax accounts because they combine identity information with sensitive financial records."
  },
  {
    id: "PUBLIC-005", title: "Spot fake tax refund or tax penalty messages", category: "public-services",
    platforms: ["SMS", "Email", "WhatsApp"], threat: "tax refund and penalty phishing", risk: "high",
    phrases: ["A tax office message says I have a refund but must enter my bank details", "I received a tax penalty notice with a link to pay immediately", "Someone says my tax record will be blocked unless I pay a fine through a message"],
    keywords: ["fake tax refund", "tax penalty phishing", "revenue payment scam"],
    summary: "Fraudulent tax messages may promise refunds or threaten penalties to steal identity details, credentials or payments.",
    immediateActions: ["Do not open the message link or provide bank details, passwords or OTPs.", "Verify the refund, penalty or filing notice through the revenue agency's official portal or published contact channel."],
    steps: ["Check whether the notice appears in your official account.", "Ask the agency to confirm the reference number and any amount claimed.", "Pay only through a verified payment channel if the obligation is confirmed."],
    ifAffected: ["Contact your bank if payment details were disclosed or money was sent.", "Change exposed credentials and report the impersonation to the revenue agency."],
    prevention: ["Do not treat a refund promise or penalty countdown as proof of authenticity.", "Keep official tax notices and account references for comparison."],
    lesson: "Tax refunds and penalties should be verified inside the official revenue-service channel."
  },
  {
    id: "PUBLIC-006", title: "Secure a digital identity or citizen-service account", category: "public-services",
    platforms: ["Digital identity", "Citizen portal", "Government app"], threat: "digital identity account takeover", risk: "high",
    phrases: ["Someone changed the phone number on my digital identity account", "I received a login code for a citizen service account I did not request", "My government identity profile shows details I did not change"],
    keywords: ["digital identity hacked", "citizen account takeover", "government identity profile"],
    summary: "A compromised digital identity account may affect access to multiple public services and expose sensitive identity attributes.",
    immediateActions: ["Do not share login or verification codes with anyone who contacts you.", "Contact the responsible identity authority through its independently verified support channel."],
    steps: ["Use the official account recovery process from a trusted device.", "Ask the authority to review changes to contact details and recent access.", "Secure the email and mobile number used as recovery channels."],
    ifAffected: ["Report suspected identity misuse and request the authority's formal protective process.", "Keep case references and records of unauthorised profile changes.", "Notify other affected service providers if the identity account is used to access their services."],
    prevention: ["Protect identity credentials and recovery methods as high-value secrets.", "Use only official apps and portals and keep recovery details under your control."],
    lesson: "Digital identity accounts can unlock several services, so suspicious changes need prompt official investigation."
  },
  {
    id: "PUBLIC-007", title: "Check a suspicious public-benefit or subsidy notice", category: "public-services",
    platforms: ["Government benefits", "SMS", "WhatsApp", "Social media"], threat: "benefit-program impersonation", risk: "high",
    phrases: ["A message says I qualify for a government subsidy if I register and pay a fee", "Someone sent a public relief programme link asking for my bank login", "A benefit agent wants my OTP to release government support money"],
    keywords: ["subsidy registration scam", "benefit programme phishing", "relief payment fraud"],
    summary: "Fraudsters may copy public-benefit announcements to collect identity information, fees or account credentials. This is distinct from a genuine programme application process.",
    immediateActions: ["Do not pay an unverified registration or release fee and never share an OTP.", "Confirm the programme through the responsible agency's official announcement and contact channel."],
    steps: ["Check the programme's eligibility rules, application dates and official application route.", "Verify the organisation and any agent independently.", "Report fake registration pages or impersonating accounts."],
    ifAffected: ["Contact your bank if credentials or payment details were shared.", "Report exposed identity information to the responsible agency and follow its identity-protection guidance."],
    prevention: ["Rely on official programme announcements rather than forwarded messages.", "Be wary of guaranteed approval, secret application links and advance fees."],
    lesson: "Public support programmes should be independently verifiable before you submit information or pay."
  },
  {
    id: "PUBLIC-008", title: "Avoid fake vehicle licensing or traffic fine notices", category: "public-services",
    platforms: ["Vehicle licensing", "Traffic authority", "SMS", "Email"], threat: "transport authority payment phishing", risk: "high",
    phrases: ["A text says I have a traffic fine and must pay through a link today", "Someone sent me a vehicle licence renewal link from an unknown number", "A traffic notice asks for my card details to clear a penalty"],
    keywords: ["fake traffic fine", "vehicle licence phishing", "road authority payment scam"],
    summary: "Fake transport-authority notices can redirect payments or collect identity and card details.",
    immediateActions: ["Do not pay through an unsolicited link or call the number in the message.", "Check the alleged fine or renewal directly with the relevant authority using its official channel."],
    steps: ["Confirm the vehicle, registration and notice reference with the authority.", "Check the official amount and approved payment methods.", "Keep a receipt and confirmation from the genuine service."],
    ifAffected: ["Contact your bank if you paid through a fraudulent page.", "Report the fake notice to the relevant authority and preserve the message and transaction details."],
    prevention: ["Use official portals or verified service centres for licensing and fines.", "Treat threats of immediate arrest or penalty escalation as pressure tactics until verified."],
    lesson: "Confirm traffic and licensing notices with the issuing authority before paying or submitting documents."
  },
  {
    id: "PUBLIC-009", title: "Verify a public-service mobile app before installing", category: "public-services",
    platforms: ["Android", "iOS", "Government app"], threat: "fake government application", risk: "high",
    phrases: ["I found a government service APK shared in a WhatsApp group", "An app claiming to be a public agency asks for broad phone permissions", "A government app download link came from an unofficial website"],
    keywords: ["fake government app", "government apk scam", "public service app permissions"],
    summary: "Imitation apps may steal credentials, identity documents or messages. A government logo or app name does not prove the publisher is genuine.",
    immediateActions: ["Do not install the file or grant permissions to the unverified app.", "Find the app through the agency's official website and the recognised app store listing."],
    steps: ["Check the publisher name and whether the agency links to that exact app.", "Review requested permissions and whether they are necessary for the stated service.", "Keep the device and operating system updated."],
    ifAffected: ["Disconnect the app from sensitive accounts where possible and seek trusted technical assistance if compromise is suspected.", "Change exposed credentials from a trusted device and contact the agency if identity documents were submitted."],
    prevention: ["Avoid sideloaded public-service apps from forwarded links.", "Review publisher identity, permissions and update history before installing."],
    lesson: "Install public-service apps only when their publisher and download route are confirmed by the responsible agency."
  },
  {
    id: "PUBLIC-010", title: "Respond to a compromised public-service account", category: "public-services",
    platforms: ["Citizen portal", "Utility portal", "Government service"], threat: "public-service account takeover", risk: "high",
    phrases: ["Someone used my public service account to change my address", "My government portal has a service request I did not submit", "A public utility account shows a new contact or payment detail I did not add"],
    keywords: ["government account hacked", "public service account changes", "utility profile takeover"],
    summary: "Unauthorised changes to a public-service profile may affect correspondence, bills, applications or access to services.",
    immediateActions: ["Contact the responsible agency through its official channel and report the unauthorised change.", "Do not rely on links or phone numbers in suspicious notifications."],
    steps: ["Use the official recovery process and change the password from a trusted device.", "Ask the agency to review recent profile changes and suspend suspicious requests if possible.", "Secure linked email and phone recovery channels."],
    ifAffected: ["Request correction of inaccurate profile information and confirmation of the action taken.", "Preserve notices, case numbers and evidence of unauthorised activity.", "Notify other services if the same credentials were reused."],
    prevention: ["Use unique passwords and multi-factor authentication where available.", "Review account contact details and service requests periodically."],
    lesson: "Report unexpected public-service account changes to the agency before they cause further disruption."
  },
  {
    id: "PUBLIC-011", title: "Check an unexpected water or sanitation service notice", category: "public-services",
    platforms: ["Water utility", "Sanitation service", "SMS", "Messaging"], threat: "water and sanitation service impersonation", risk: "caution",
    phrases: ["A water company message says my supply will be disconnected unless I pay through a link", "Someone claiming to be a sanitation officer asks for a transfer to a personal account", "I received an unexpected water service inspection notice asking for my details"],
    keywords: ["water bill scam", "sanitation officer impersonation", "utility inspection phishing"],
    summary: "Impersonators may use service interruptions or inspection claims to obtain money and personal information.",
    immediateActions: ["Do not pay a personal account or share sensitive details with an unverified visitor or sender.", "Confirm the notice with the utility or local authority using an official contact route."],
    steps: ["Ask the provider to verify the account reference, inspection or service notice.", "Confirm the identity and authorisation of any field worker through the provider.", "Record the notice and report suspected impersonation."],
    ifAffected: ["Contact your bank if you transferred money.", "Report the incident to the utility and preserve messages, receipts or visitor details."],
    prevention: ["Know how the local provider identifies staff and collects payments.", "Verify unusual visits, fees and disconnection warnings independently."],
    lesson: "Verify service notices and field-worker identities with the responsible utility before paying or sharing details."
  },
  {
    id: "PUBLIC-012", title: "Protect an online public-records request", category: "public-services",
    platforms: ["Public records portal", "Government email", "Web browser"], threat: "public records request impersonation", risk: "caution",
    phrases: ["A records office emailed me an attachment asking for my portal password", "Someone says they need my login to retrieve a public document", "A public records request page asks me to install a browser extension"],
    keywords: ["public records portal scam", "records request phishing", "document retrieval impersonation"],
    summary: "Fake records services may harvest credentials or install unwanted software under the pretext of retrieving official documents.",
    immediateActions: ["Do not share your password or install an extension from an unsolicited message.", "Contact the records office through its official published channel."],
    steps: ["Open the records portal independently and check the request status.", "Confirm required documents, fees and delivery methods with the agency.", "Use only the portal's documented upload and download process."],
    ifAffected: ["Change exposed credentials and report the incident to the records office.", "Scan for suspicious software using reputable security tools if an untrusted download was run."],
    prevention: ["Use unique credentials for records portals.", "Treat requests for passwords, remote access or unrelated software as suspicious."],
    lesson: "Official document requests should not require you to surrender account credentials to an intermediary."
  },
  {
    id: "PUBLIC-013", title: "Respond to a suspicious government-service field visit", category: "public-services",
    platforms: ["In-person service", "Doorstep visit", "Phone"], threat: "public official impersonation", risk: "high",
    phrases: ["Someone at my door claims to be a government inspector and wants my ID and bank details", "A person says they are from a public agency and demands an instant cash payment", "An unknown caller says an official will visit unless I pay a fine now"],
    keywords: ["fake government inspector", "public official impersonation", "doorstep fee scam"],
    summary: "A person may impersonate a public official to pressure residents into handing over identity documents, money or access to property.",
    immediateActions: ["Do not hand over money, documents or account credentials under pressure.", "Verify the person's identity and visit with the relevant agency using an independently sourced number."],
    steps: ["Ask for official identification and the purpose of the visit without relying on the presented details alone.", "Contact the agency to confirm the staff member and any claimed fee or enforcement action.", "If you feel unsafe, move to a secure place and contact appropriate local authorities."],
    ifAffected: ["Report suspected impersonation to the agency and relevant authorities.", "Contact your bank if payment details or money were taken and preserve available evidence."],
    prevention: ["Learn the agency's official payment and inspection procedures.", "Do not allow urgency or threats to bypass independent verification."],
    lesson: "Verify public officials and service visits through the agency before providing information or payment."
  },
  {
    id: "PUBLIC-014", title: "Check a public transport card or commuter account alert", category: "public-services",
    platforms: ["Transport card", "Transit app", "Email", "SMS"], threat: "transit account phishing", risk: "caution",
    phrases: ["A message says my transport card will expire unless I register through a link", "Someone sent a refund link for my bus or rail travel card", "My transit app shows a top-up I did not make"],
    keywords: ["transit card scam", "transport app phishing", "commuter account fraud"],
    summary: "Fake transit notices may steal account credentials or payment details, while unexpected top-ups can indicate account misuse.",
    immediateActions: ["Do not use the message link; open the official transit app or website directly.", "Check the card balance, recent activity and registered contact details."],
    steps: ["Confirm any expiry, refund or fare notice with the transport operator.", "Change the password and revoke unfamiliar sessions if the account appears compromised.", "Report unrecognised top-ups or charges to the operator and payment provider."],
    ifAffected: ["Contact your bank or card issuer about unauthorised payments.", "Ask the transit operator to secure the account and review suspicious transactions."],
    prevention: ["Use official top-up channels and unique account credentials.", "Treat surprise refunds and urgent card-expiry links with caution."],
    lesson: "Transit account alerts and refunds should be verified through the operator's genuine service."
  },
  {
    id: "PUBLIC-015", title: "Protect public-service kiosks and shared terminals", category: "public-services",
    platforms: ["Government kiosk", "Service centre", "Shared terminal"], threat: "public kiosk credential exposure", risk: "high",
    phrases: ["I used a public government kiosk and may have left my account signed in", "A shared service-centre computer saved my identity portal password", "I noticed an unfamiliar device or browser extension on a public service terminal"],
    keywords: ["government kiosk security", "shared public terminal", "public service computer privacy"],
    summary: "Shared service terminals may retain sessions, downloaded documents or saved credentials, exposing personal records to later users.",
    immediateActions: ["Sign out of the service and close the session if you can safely return to the terminal.", "From a trusted device, change any password that may have been saved or exposed."],
    steps: ["Use the portal's option to revoke other sessions if available.", "Ask the service centre to remove saved credentials and report suspicious terminal behaviour.", "Check account activity and recovery details for changes."],
    ifAffected: ["Contact the agency if documents or identity information may have been exposed.", "Secure linked email and identity accounts and preserve relevant incident details."],
    prevention: ["Avoid saving passwords or downloading sensitive records to shared terminals.", "Always sign out and clear the session using the provider's recommended process."],
    lesson: "Treat public kiosks as untrusted devices and never leave a sensitive government account session open."
  }
];
COACH_SCENARIOS.push(...PUBLIC_SERVICE_SCENARIOS);



const EDUCATION_SCENARIOS: CoachScenario[] = [
  {
    id: "EDU-001", title: "Secure a school management or student information account", category: "education",
    platforms: ["School management system"], threat: "student information system takeover", risk: "high",
    phrases: ["Someone logged into my school student portal without permission", "My school profile has a new phone number I did not add", "A person changed my child's school records through the parent portal"],
    keywords: ["student information system takeover", "school cybersecurity", "education account safety"],
    summary: "School management and student information systems hold personal, academic and family records. Unauthorised access can expose or alter them.",
    immediateActions: ["Contact the school's IT or administration team through a known channel and report the access.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Use the official recovery process and change the password from a trusted device.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Ask the school to review account activity and correct unauthorised changes.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Use unique credentials for each student or guardian and enable MFA where available.","Review recovery contacts and account permissions when family or school arrangements change."],
    lesson: "Secure a school management or student information account. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-002", title: "Recognise learning management system phishing", category: "education",
    platforms: ["Learning management system"], threat: "LMS credential phishing", risk: "high",
    phrases: ["A message says my school learning portal will close unless I sign in through a link", "My teacher sent a course login link from an unfamiliar email address", "A learning platform page asks me to enter my school password again"],
    keywords: ["LMS credential phishing", "school cybersecurity", "education account safety"],
    summary: "Fake LMS login pages can steal student or staff credentials and expose coursework or records.",
    immediateActions: ["Do not use the message link; open the learning platform through the school's known website or app.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Check the sender and course notice with the school independently.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Change exposed credentials and report the fake page to the school.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Bookmark the official LMS address and access it directly rather than through unexpected messages.","Be cautious of urgent account-closure warnings and unexpected password prompts."],
    lesson: "Recognise learning management system phishing. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-003", title: "Protect online classroom and video lesson access", category: "education",
    platforms: ["Video classroom"], threat: "virtual classroom intrusion", risk: "caution",
    phrases: ["An unknown person joined my online class using a student's name", "Someone shared our classroom meeting link publicly", "A stranger keeps entering my school's video lessons"],
    keywords: ["virtual classroom intrusion", "school cybersecurity", "education account safety"],
    summary: "Exposed classroom links and weak meeting controls can allow disruption, harassment or unauthorised recording.",
    immediateActions: ["Tell the teacher or meeting host and avoid sharing the classroom link further.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Use waiting rooms, passcodes and host approval where supported.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Report incidents to the school and preserve relevant meeting details.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Share class links only through approved school channels.","Use unique meeting links, waiting rooms and host approval for lessons."],
    lesson: "Protect online classroom and video lesson access. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-004", title: "Respond to a compromised student email account", category: "education",
    platforms: ["Student email"], threat: "student mailbox compromise", risk: "high",
    phrases: ["Someone is sending messages from my school email account", "My student email password stopped working and I did not change it", "My school mailbox has sent password reset emails I did not request"],
    keywords: ["student mailbox compromise", "school cybersecurity", "education account safety"],
    summary: "A compromised student mailbox can expose private messages and be used to target classmates or reset other accounts.",
    immediateActions: ["Report the suspected compromise to school IT and secure the account through its official recovery process.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Change reused passwords on other services and review forwarding rules and active sessions.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Warn contacts about suspicious messages sent from the account.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Use a unique password and MFA for the student mailbox.","Treat unexpected sign-in prompts and password-reset notices as possible compromise signals."],
    lesson: "Respond to a compromised student email account. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-005", title: "Verify school staff impersonation and parent payment requests", category: "education",
    platforms: ["School messaging"], threat: "school staff impersonation", risk: "high",
    phrases: ["Someone claiming to be my child's teacher asked me to pay school fees into a personal account", "A school administrator messaged from a new number asking for an urgent transfer", "A teacher sent different bank details for a school payment"],
    keywords: ["school staff impersonation", "school cybersecurity", "education account safety"],
    summary: "Criminals may impersonate teachers or administrators to redirect fees and collect family information.",
    immediateActions: ["Do not pay the new account or disclose student details until the request is confirmed.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Call the school using a previously known official number and verify the fee and beneficiary.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["If paid, contact your bank promptly and notify school management.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Confirm every new or changed payment instruction through a known independent school contact.","Do not rely on a familiar display name, profile photo or caller ID as proof of identity."],
    lesson: "Verify school staff impersonation and parent payment requests. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-006", title: "Check a suspicious exam timetable or results portal", category: "education",
    platforms: ["Exam portal"], threat: "exam portal phishing", risk: "high",
    phrases: ["A link says my exam results are ready but asks for my email password", "Someone sent a new exam timetable portal asking for my student ID and PIN", "My school results page redirects to an unfamiliar website"],
    keywords: ["exam portal phishing", "school cybersecurity", "education account safety"],
    summary: "Fake exam and results pages may harvest credentials, student identifiers or payment information.",
    immediateActions: ["Do not enter credentials or pay an unofficial result-release fee.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Open the examination or school portal independently and confirm the announcement with the institution.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Change exposed passwords and report the fake page to the school or examination body.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Save the official exam portal as a bookmark.","Treat unexpected result-release fees and requests for email passwords as warning signs."],
    lesson: "Check a suspicious exam timetable or results portal. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-007", title: "Verify online exam and proctoring software", category: "education",
    platforms: ["Exam software"], threat: "proctoring malware and fake downloads", risk: "high",
    phrases: ["An online exam requires me to download a proctoring app from a file-sharing link", "A test supervisor sent an unknown browser extension before my exam", "The exam software asks for remote access to my computer"],
    keywords: ["proctoring malware and fake downloads", "school cybersecurity", "education account safety"],
    summary: "Imitation exam tools and unnecessary remote-access requests can expose devices, credentials and private files.",
    immediateActions: ["Do not install the unverified file or grant remote access.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Confirm the exact software and download source with the institution's official exam instructions.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["If installed, disconnect suspicious remote sessions and seek trusted technical help.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Download exam software only from links published by the institution or verified vendor.","Review requested permissions and avoid granting remote control without a clear, verified need."],
    lesson: "Verify online exam and proctoring software. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-008", title: "Protect school computer labs and shared devices", category: "education",
    platforms: ["School computer lab"], threat: "shared lab credential exposure", risk: "caution",
    phrases: ["I used a school computer and forgot to sign out of my student account", "The computer lab browser saved my school password", "A previous student can still access my files on a shared school computer"],
    keywords: ["shared lab credential exposure", "school cybersecurity", "education account safety"],
    summary: "Shared lab computers can retain sessions, downloads and saved credentials for the next user.",
    immediateActions: ["Sign out and close the session; change any password that may have been saved.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Ask lab staff to remove saved credentials and review unexpected account activity.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Avoid saving passwords and sensitive files on shared devices.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Never save passwords or leave sensitive downloads on shared computers.","Sign out of every school service and close browser sessions before leaving the lab."],
    lesson: "Protect school computer labs and shared devices. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-009", title: "Secure parent and guardian school portal access", category: "education",
    platforms: ["Parent portal"], threat: "parent portal account exposure", risk: "high",
    phrases: ["Someone accessed my parent school portal and viewed my child's details", "My child's school portal recovery email was changed", "A person claiming to be school support wants my parent portal code"],
    keywords: ["parent portal account exposure", "school cybersecurity", "education account safety"],
    summary: "Parent portals can expose children's personal details, attendance, contacts and family information.",
    immediateActions: ["Do not share a verification code; report suspicious access to the school through a known channel.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Recover the account, review linked guardians and contact details, and revoke unknown sessions.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Ask the school to correct unauthorised changes and review who can access the child's record.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Use a unique password and MFA for parent or guardian accounts.","Keep guardian permissions accurate and verify support requests through known school channels."],
    lesson: "Secure parent and guardian school portal access. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-010", title: "Share student work and class files safely", category: "education",
    platforms: ["Student collaboration"], threat: "education file-sharing exposure", risk: "caution",
    phrases: ["A classmate shared a school document link that lets anyone edit it", "My assignment folder is public and contains my personal details", "Someone sent me a school file-sharing invitation I was not expecting"],
    keywords: ["education file-sharing exposure", "school cybersecurity", "education account safety"],
    summary: "Misconfigured collaboration links can expose student work, personal information or allow unwanted edits.",
    immediateActions: ["Do not open unexpected file invitations; restrict public access to sensitive work.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Check sharing permissions and remove unknown collaborators.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Use school-approved collaboration tools and share with named recipients only.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Share files with named school accounts instead of public links.","Review permissions before submitting assignments and remove access when collaboration ends."],
    lesson: "Share student work and class files safely. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-011", title: "Respond to an education records data breach", category: "education",
    platforms: ["Education records"], threat: "student data breach", risk: "high",
    phrases: ["My school says student records may have been exposed in a data breach", "Someone posted a spreadsheet containing student names and results", "A school data breach notice asks me to verify my password through a link"],
    keywords: ["student data breach", "school cybersecurity", "education account safety"],
    summary: "Education records can contain identifying, academic and family information that may be misused after exposure.",
    immediateActions: ["Verify the notice with the institution independently and do not follow embedded credential links.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Ask what data was affected, when, and what protective steps the school recommends.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Watch for targeted impersonation and report misuse of exposed information.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Use unique passwords and MFA for school accounts.","Share only necessary personal information and review official school privacy notices."],
    lesson: "Respond to an education records data breach. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-012", title: "Secure a teacher or school administrator account", category: "education",
    platforms: ["School staff account"], threat: "education staff account takeover", risk: "high",
    phrases: ["A teacher's school account is sending strange attachments to parents", "Someone changed the recovery details on a school administrator account", "A school staff member received an unexpected multi-factor approval prompt"],
    keywords: ["education staff account takeover", "school cybersecurity", "education account safety"],
    summary: "Staff accounts may provide access to student records, school communications and administrative systems.",
    immediateActions: ["Report the event to school IT immediately and do not approve unexpected sign-in prompts.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Secure the account, revoke unknown sessions and review forwarding or delegated access.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Notify affected families through verified school communication channels if needed.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Use MFA and unique credentials for staff accounts.","Limit administrator privileges and review access when staff roles change."],
    lesson: "Secure a teacher or school administrator account. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-013", title: "Check suspicious school transport and meal payment messages", category: "education",
    platforms: ["School services"], threat: "school service payment impersonation", risk: "caution",
    phrases: ["A message asks me to pay school bus fees through a new personal account", "Someone sent a lunch account top-up link from an unknown number", "A school transport provider says I must pay a penalty immediately by transfer"],
    keywords: ["school service payment impersonation", "school cybersecurity", "education account safety"],
    summary: "Impersonators may exploit routine school service payments to divert money or collect payment credentials.",
    immediateActions: ["Pause payment and confirm the charge with the school or provider using known contact details.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Check the beneficiary and approved payment method before paying.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Keep receipts and report unauthorised payment requests to the school.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Use the school's published payment channels and retain official receipts.","Verify changes to transport, meal or activity payment details before transferring money."],
    lesson: "Check suspicious school transport and meal payment messages. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-014", title: "Protect school-issued tablets and laptops", category: "education",
    platforms: ["School device"], threat: "school device loss and exposure", risk: "high",
    phrases: ["My child lost a school tablet that still has their school account signed in", "A school laptop was stolen with downloaded student records on it", "A former student still has access to a returned school device"],
    keywords: ["school device loss and exposure", "school cybersecurity", "education account safety"],
    summary: "Lost or poorly reset school devices may expose student accounts, school files and saved sessions.",
    immediateActions: ["Notify school IT and ask them to lock or revoke access to the device.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Change exposed credentials and use device-management tools to locate, lock or erase it where authorised.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Keep school devices updated and report loss promptly.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Use device encryption, screen locks and automatic updates.","Keep school data in approved managed services and report lost devices immediately."],
    lesson: "Protect school-issued tablets and laptops. Verify school accounts, notices and payment requests through the institution's established channels."
  },
  {
    id: "EDU-015", title: "Verify unexpected school disciplinary or attendance notices", category: "education",
    platforms: ["School communication"], threat: "school notice impersonation", risk: "caution",
    phrases: ["I received a school suspension notice from an unfamiliar email address", "A message says my child was absent and asks me to sign in through a link", "Someone claiming to be the principal demands an urgent response and personal information"],
    keywords: ["school notice impersonation", "school cybersecurity", "education account safety"],
    summary: "Fake disciplinary and attendance notices can create panic and direct families to credential-harvesting pages.",
    immediateActions: ["Do not open attachments or submit information through the message link.", "Avoid sharing passwords, verification codes or sensitive student information with an unverified contact."],
    steps: ["Contact the school office using its established number or parent portal.", "Check recent account activity and remove unfamiliar access where the service allows.", "Keep a record of the incident and the school's case or reference number."],
    ifAffected: ["Report impersonation and preserve the message for the school to investigate.", "Preserve messages, screenshots and transaction or account details for the institution's investigation."],
    prevention: ["Confirm sensitive attendance and disciplinary notices directly with the school.","Be cautious of messages that use fear or urgency to demand payment or personal information."],
    lesson: "Verify unexpected school disciplinary or attendance notices. Verify school accounts, notices and payment requests through the institution's established channels."
  }
];
COACH_SCENARIOS.push(...EDUCATION_SCENARIOS);

const NONPROFIT_SCENARIOS: CoachScenario[] = [
  {
    id: "NGO-001", title: "Verify charity donation appeals", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "donation impersonation", risk: "high",
    phrases: ["A fundraiser says I must donate to a personal bank account","Someone is collecting donations using a charity's name but a different account","A charity sent me a new payment link and I want to verify it"], keywords: ["donation impersonation","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Fraudsters may impersonate a legitimate charity or divert donations to accounts they control.",
    immediateActions: ["Pause the donation and do not use the new account or link.","Contact the charity through its independently verified website or published phone number."],
    steps: ["Check the organisation's legal name and official donation channels.","Confirm the beneficiary and any changed payment details with a known staff contact.","Look for pressure, secrecy or claims that payment must happen immediately."],
    ifAffected: ["If you paid, contact your bank or payment provider promptly and request a fraud investigation.","Keep the receipt, account details and original appeal; notify the real charity."],
    prevention: ["Donate through independently verified official channels.","Reconfirm any changed beneficiary details before transferring money."],
    lesson: "Verify charity donation appeals. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-002", title: "Secure a charity's online fundraising page", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "fundraising platform compromise", risk: "high",
    phrases: ["Our charity fundraising page was changed without permission","Someone replaced the donation link on our campaign page","Donors say our charity page is sending them to a suspicious site"], keywords: ["fundraising platform compromise","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "An altered fundraising page can redirect donations or collect donor payment information.",
    immediateActions: ["Ask the platform to suspend the affected page or payment route.","Warn donors through a separate verified channel not to use the affected link."],
    steps: ["Contact the fundraising platform using its official support route.","Change administrator credentials, revoke unfamiliar sessions and review page editors.","Check destination links, payout details and recent changes."],
    ifAffected: ["Ask the platform to investigate transactions and preserve audit records.","Notify affected donors and follow the platform's refund or dispute process."],
    prevention: ["Require MFA for page administrators.","Use role-based access and review campaign links and payout settings regularly."],
    lesson: "Secure a charity's online fundraising page. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-003", title: "Protect donor and beneficiary records", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "donor data exposure", risk: "high",
    phrases: ["Our NGO donor list may have leaked","Someone accessed beneficiary details from our charity database","A volunteer shared a spreadsheet containing donor personal information"], keywords: ["donor data exposure","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Donor and beneficiary records can expose contact details, financial context or vulnerable people's identities.",
    immediateActions: ["Restrict access to the exposed file or system and notify the organisation's data lead.","Do not circulate the exposed records further."],
    steps: ["Identify which records and people may be affected.","Revoke public links, unknown collaborators and exposed credentials.","Preserve relevant access logs and follow applicable data-protection and reporting duties."],
    ifAffected: ["Inform affected people through a safe verified channel where required.","Watch for targeted impersonation and report suspected misuse."],
    prevention: ["Collect only necessary data and set retention periods.","Use named-user access, encryption and periodic permission reviews."],
    lesson: "Protect donor and beneficiary records. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-004", title: "Stop fake charity and disaster-relief campaigns", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "fake relief campaign", risk: "high",
    phrases: ["A disaster relief fundraiser is using a fake charity name","Someone is collecting emergency donations after a flood but will not identify the organisation","A social media relief appeal asks for urgent transfers to a private account"], keywords: ["fake relief campaign","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Scammers exploit emergencies and public sympathy with invented or unauthorised campaigns.",
    immediateActions: ["Do not transfer money or share identity or card details until the organiser is verified.","Check the campaign through the named charity's official channels."],
    steps: ["Verify the organisation, campaign purpose and named beneficiary independently.","Check whether the campaign is listed on the charity's verified website or recognised fundraising partner.","Be cautious of copied logos, emotional pressure and unverifiable claims."],
    ifAffected: ["If you donated, contact your bank or payment provider promptly.","Report the fake appeal to the platform and the impersonated organisation."],
    prevention: ["Verify emergency appeals before sharing or donating.","Share the charity's official campaign link rather than screenshots or forwarded payment details."],
    lesson: "Stop fake charity and disaster-relief campaigns. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-005", title: "Prevent volunteer account takeover", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "volunteer account compromise", risk: "high",
    phrases: ["A volunteer's charity email has been hacked","Someone is sending messages from our NGO volunteer account","A volunteer received an unexpected login approval request"], keywords: ["volunteer account compromise","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "A compromised volunteer account can be used to impersonate the organisation or access shared records.",
    immediateActions: ["Alert the organisation's account administrator and pause suspicious messages or sharing.","Do not approve unexpected MFA prompts."],
    steps: ["Reset the account password from a trusted device and revoke unfamiliar sessions.","Review recovery details, forwarding rules, connected apps and shared-drive access.","Check whether the account sent messages or accessed beneficiary information."],
    ifAffected: ["Warn recipients about suspicious messages and ask IT to review access logs.","Remove unauthorised sharing and secure other accounts with reused passwords."],
    prevention: ["Use MFA and unique passwords for volunteer accounts.","Remove access promptly when a volunteer's role ends."],
    lesson: "Prevent volunteer account takeover. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-006", title: "Verify supplier and grant payment changes", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "supplier payment diversion", risk: "high",
    phrases: ["A supplier emailed our NGO new bank details for an invoice","Someone changed the bank account for a grant payment","Our foundation received an invoice with different beneficiary details"], keywords: ["supplier payment diversion","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Attackers may compromise or imitate supplier communications to divert organisational funds.",
    immediateActions: ["Pause payment until the change is independently verified.","Call a known supplier or finance contact using previously saved details."],
    steps: ["Compare the request with the existing supplier record.","Require a second authorised person to approve bank-detail changes.","Check for unusual urgency, altered email domains or unexpected attachments."],
    ifAffected: ["Contact the bank immediately if funds were sent and request a recall or fraud review.","Preserve the email headers, invoice and approval records."],
    prevention: ["Verify bank changes through a separate known channel.","Use dual approval and documented supplier-change procedures."],
    lesson: "Verify supplier and grant payment changes. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-007", title: "Protect charity social media pages", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "charity social media takeover", risk: "high",
    phrases: ["Our NGO Facebook page is posting fake donation links","A charity Instagram account has been taken over","Someone changed the recovery email on our foundation's social account"], keywords: ["charity social media takeover","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "A hijacked public page can mislead supporters, solicit fraudulent donations and damage trust.",
    immediateActions: ["Warn followers through another verified channel not to use recent payment links.","Start recovery through the platform's official account-recovery process."],
    steps: ["Secure the linked email account first.","Change passwords, revoke unknown sessions and review administrators and connected apps.","Check profile details, pinned posts, ads and payment links for unauthorised changes."],
    ifAffected: ["Report fraudulent posts and notify donors who may have paid.","Preserve evidence and ask the platform to review the compromise."],
    prevention: ["Use MFA and separate named administrators.","Keep recovery email and phone details current and remove former staff access."],
    lesson: "Protect charity social media pages. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-008", title: "Check suspicious grant and donor emails", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "grant phishing", risk: "high",
    phrases: ["An email says our NGO has won a grant but asks for a processing fee","A donor sent a link asking us to sign in to receive funds","A foundation grant officer wants our email password to release funding"], keywords: ["grant phishing","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Fake grant and donor messages can steal credentials, collect fees or redirect payments.",
    immediateActions: ["Do not pay an advance fee or disclose passwords, OTPs or recovery codes.","Verify the grantor or donor through independently found contact details."],
    steps: ["Check the sender's domain and the grant programme on the funder's official website.","Confirm award status and requirements with a known grants contact.","Do not open unexpected attachments or sign in through emailed links."],
    ifAffected: ["If credentials were entered, reset them and revoke active sessions.","If money was sent, contact the bank or payment provider immediately."],
    prevention: ["Track grant applications through official portals.","Treat guaranteed awards, secrecy and release fees as warning signs."],
    lesson: "Check suspicious grant and donor emails. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-009", title: "Remove former staff and volunteer access", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "former volunteer access", risk: "high",
    phrases: ["A former volunteer still has access to our charity Google Drive","Someone who left our NGO can still log into its systems","How do we remove a former staff member from charity accounts"], keywords: ["former volunteer access","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Unremoved accounts and shared credentials can expose organisational systems and sensitive records.",
    immediateActions: ["Disable access that is no longer required, following the organisation's offboarding process.","Preserve ownership of important files and accounts before removing access."],
    steps: ["List email, cloud, finance, social media and donor-platform accounts the person could access.","Revoke sessions, tokens, app passwords and shared links.","Rotate shared secrets and transfer ownership to current authorised staff."],
    ifAffected: ["Review recent access and changes for suspicious activity.","Restore secure ownership of files and payment systems."],
    prevention: ["Use individual accounts and a documented offboarding checklist.","Review access after role changes and at regular intervals."],
    lesson: "Remove former staff and volunteer access. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-010", title: "Secure shared charity cloud folders", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "charity file sharing exposure", risk: "caution",
    phrases: ["Our NGO shared drive is accessible to anyone with the link","A volunteer shared beneficiary documents publicly","Someone changed our charity cloud folder permissions"], keywords: ["charity file sharing exposure","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Public or overly broad file links can expose donor, beneficiary, staff and grant information.",
    immediateActions: ["Disable public access to the affected folder or file if authorised.","Notify the data owner and avoid forwarding the exposed link."],
    steps: ["Review who has access and remove unknown users.","Check link settings, download permissions and version history.","Identify whether sensitive records were viewed or changed."],
    ifAffected: ["Restore altered files and notify affected people through the organisation's incident process.","Ask the cloud provider to assist if access logs or recovery are needed."],
    prevention: ["Share with named accounts and least-privilege roles.","Set expiry dates for external links and review permissions routinely."],
    lesson: "Secure shared charity cloud folders. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-011", title: "Identify fake charity registration and compliance portals", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "charity compliance phishing", risk: "caution",
    phrases: ["A message says our NGO registration will be cancelled unless we sign in","Someone sent a charity compliance renewal link asking for director details","A fake government portal is collecting our foundation documents"], keywords: ["charity compliance phishing","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Impersonated regulators or registration services may harvest organisational and director information.",
    immediateActions: ["Do not upload identity documents or pay through the unexpected link.","Open the regulator's official portal independently or contact its published office."],
    steps: ["Verify the notice reference and deadline with the regulator.","Check the domain and required process against official guidance.","Ask an authorised officer to review any requested documents before submission."],
    ifAffected: ["If documents or credentials were submitted, notify the organisation's leadership and secure affected accounts.","Contact the relevant authority through verified channels if identity documents may be misused."],
    prevention: ["Bookmark official regulatory portals.","Limit access to sensitive governance documents and verify unexpected compliance demands."],
    lesson: "Identify fake charity registration and compliance portals. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-012", title: "Secure charity payment and mobile money accounts", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "charity payment account compromise", risk: "high",
    phrases: ["Someone accessed our NGO mobile money wallet","A charity payment account shows a transfer we did not make","Our donation payment dashboard beneficiary was changed"], keywords: ["charity payment account compromise","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Compromised payment accounts can divert donations and expose transaction information.",
    immediateActions: ["Contact the bank, wallet provider or payment processor through its official channel and request a security hold.","Stop using the affected payment links until verified."],
    steps: ["Change credentials from a trusted device and revoke active sessions.","Review beneficiaries, payout destinations, API keys and administrator roles.","Preserve transaction references and access alerts."],
    ifAffected: ["Report unauthorised transfers immediately and request a formal investigation.","Notify donors if payment instructions or personal data were affected."],
    prevention: ["Use MFA, dual approval and transaction alerts.","Restrict payment dashboard access and reconcile payouts regularly."],
    lesson: "Secure charity payment and mobile money accounts. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-013", title: "Protect beneficiary identity and case files", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "beneficiary identity misuse", risk: "high",
    phrases: ["Someone is asking our NGO beneficiaries for ID documents over WhatsApp","A charity caseworker's phone contains exposed beneficiary files","A person is pretending to be an aid worker to collect beneficiary information"], keywords: ["beneficiary identity misuse","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Sensitive beneficiary information can be exploited for fraud, coercion or targeted impersonation.",
    immediateActions: ["Stop sending documents to the unverified contact.","Contact the organisation's safeguarding or data-protection lead."],
    steps: ["Verify the worker's identity through the organisation's known process.","Share only information necessary for the service and use approved secure channels.","Check whether files or devices containing case records were exposed."],
    ifAffected: ["Support affected people through safe contact methods and follow safeguarding procedures.","Report suspected misuse to appropriate authorities or service providers."],
    prevention: ["Minimise identity data collection and restrict case-file access.","Train staff and volunteers on safe document handling and identity verification."],
    lesson: "Protect beneficiary identity and case files. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-014", title: "Detect impersonation of charity leaders", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "charity executive impersonation", risk: "high",
    phrases: ["Someone is pretending to be our foundation director and asking for urgent transfers","A message from our NGO chairperson asks me to buy gift cards","Our charity staff received a fake CEO email requesting donor data"], keywords: ["charity executive impersonation","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Attackers impersonate trusted leaders to pressure staff into sending money or disclosing confidential information.",
    immediateActions: ["Pause the request and do not send money, gift cards or donor records.","Confirm with the leader using a separate known contact method."],
    steps: ["Check the sender address and message context, not just the display name.","Require normal approval and recordkeeping even for urgent requests.","Warn colleagues if the impersonation is circulating."],
    ifAffected: ["If money or data was sent, notify finance and leadership immediately and contact the relevant provider.","Preserve the message and report the impersonation to the email or social platform."],
    prevention: ["Use dual approval for payments and sensitive data exports.","Establish a verification phrase or callback process for exceptional requests."],
    lesson: "Detect impersonation of charity leaders. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  },
  {
    id: "NGO-015", title: "Respond to ransomware affecting a charity", category: "nonprofit",
    platforms: ["Charities", "NGOs", "Foundations", "Community organisations"], threat: "charity ransomware incident", risk: "high",
    phrases: ["Our NGO computers show a ransomware message","Charity files have been encrypted and someone demands payment","A foundation cannot access its donor database after a malware alert"], keywords: ["charity ransomware incident","charity cybersecurity","NGO security","nonprofit data protection","community organisation safety"],
    summary: "Ransomware can disrupt essential services and expose donor or beneficiary data.",
    immediateActions: ["Disconnect affected devices from networks without deleting evidence.","Alert the organisation's incident lead and IT support immediately."],
    steps: ["Use a clean device for communications and account resets.","Preserve ransom notes and system alerts; do not connect backup drives to affected devices.","Assess whether cloud accounts and shared credentials may also be compromised."],
    ifAffected: ["Restore from known-clean backups after systems are assessed and secured.","Consider legal, regulatory and safeguarding notification duties if personal data was exposed.","Do not assume paying guarantees recovery or deletion of stolen data."],
    prevention: ["Maintain offline or immutable backups and test restoration.","Patch systems, use MFA and limit administrator privileges."],
    lesson: "Respond to ransomware affecting a charity. Verify organisational requests, payment instructions and access changes through independently trusted channels."
  }
];
COACH_SCENARIOS.push(...NONPROFIT_SCENARIOS);

const MEDIA_SCENARIOS: CoachScenario[] = [
  {
    id: "MEDIA-001", title: "Secure a newsroom email account", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "newsroom email compromise", risk: "high",
    phrases: ["Someone is sending emails from our newsroom address","A journalist's work email has been accessed by someone else","Our publication email account is sending suspicious attachments"], keywords: ["newsroom email compromise","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "A compromised newsroom mailbox can expose confidential correspondence, impersonate journalists and provide access to editorial systems.", immediateActions: ["Alert newsroom IT and warn recipients through a separate verified channel.","Do not approve unexpected sign-in prompts or MFA requests."],
    steps: ["Change the password from a trusted device and revoke unfamiliar sessions.","Inspect forwarding rules, delegated access, recovery methods and connected apps.","Check whether editorial systems or source correspondence were accessed."], ifAffected: ["Ask IT to preserve sign-in logs and investigate affected messages.","Notify people whose correspondence or information may have been exposed."], prevention: ["Use MFA and unique passwords for newsroom accounts.","Limit mailbox access and review forwarding rules regularly."],
    lesson: "Secure a newsroom email account. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-002", title: "Protect confidential journalistic sources", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "source identity exposure", risk: "high",
    phrases: ["A document containing my confidential source details was shared publicly","Someone accessed our newsroom source contact list","A journalist accidentally exposed a source's identity in a shared folder"], keywords: ["source identity exposure","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Source identities and contact details may put people at risk if exposed through careless sharing or account compromise.", immediateActions: ["Restrict access to the exposed material and notify the newsroom editor or security lead.","Do not repost, forward or further distribute the exposed information."],
    steps: ["Determine what information was exposed, who could access it and for how long.","Revoke public links and unknown collaborators and preserve relevant access logs.","Assess whether the source needs a safe, independently verified contact method."], ifAffected: ["Follow the newsroom's source-protection and legal review procedures.","Notify affected sources through a safe channel if doing so does not increase risk."], prevention: ["Collect and retain only necessary source information.","Use access-controlled storage, encryption and careful metadata review."],
    lesson: "Protect confidential journalistic sources. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-003", title: "Verify press releases and media attachments", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "malicious press release attachment", risk: "high",
    phrases: ["A press release email contains an unexpected document attachment","Someone sent our newsroom a media kit that asks us to enable macros","A journalist received a suspicious interview brief download"], keywords: ["malicious press release attachment","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Malicious attachments can install malware, steal credentials or compromise newsroom devices.", immediateActions: ["Do not open the attachment or enable macros or active content.","Verify the sender and document through a separately known contact."],
    steps: ["Check whether the release was expected and whether the sender domain is genuine.","Ask the organisation to confirm the attachment through its official website or known press contact.","Use approved security scanning and isolated review processes for suspicious files."], ifAffected: ["If opened, disconnect a suspected infected device from networks and contact IT.","Change credentials from a clean device if compromise is suspected and preserve the file for analysis."], prevention: ["Use managed devices and updated endpoint protection.","Treat unexpected document links and requests to enable macros as suspicious."],
    lesson: "Verify press releases and media attachments. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-004", title: "Prevent publication system account takeover", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "content management system compromise", risk: "high",
    phrases: ["Someone published an article on our website without approval","Our newsroom CMS administrator account was accessed","A fake story appeared on our publication website"], keywords: ["content management system compromise","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "An attacker with publishing access can alter stories, publish fraudulent content or damage the publication's credibility.", immediateActions: ["Suspend suspicious publishing sessions and alert the website administrator.","Preserve the unauthorised article and relevant change history."],
    steps: ["Reset administrator credentials and revoke unknown sessions and API tokens.","Review editor roles, plugins, integrations and recent content changes.","Check whether hosting, domain or deployment access was also affected."], ifAffected: ["Restore verified content from a trusted version and investigate how access was obtained.","Notify readers through verified channels if false or harmful content was published."], prevention: ["Require MFA for privileged CMS accounts.","Use least-privilege editorial roles and keep CMS software and plugins updated."],
    lesson: "Prevent publication system account takeover. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-005", title: "Detect journalist and editor impersonation", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "journalist impersonation", risk: "high",
    phrases: ["Someone is pretending to be a reporter from our newspaper","A fake editor is contacting sources using our publication name","An impostor journalist is requesting interviews and documents"], keywords: ["journalist impersonation","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Impersonators may exploit a publication's reputation to obtain information, money or access.", immediateActions: ["Warn the affected source or colleague through a known contact channel.","Do not send documents, credentials or money until the person's identity is confirmed."],
    steps: ["Verify the journalist through the publication's official staff directory or newsroom desk.","Check email domains and contact details independently, not just profile images or press cards.","Report fake profiles or domains to the relevant platform or registrar."], ifAffected: ["If sensitive information was shared, alert the newsroom editor and assess the exposure.","Preserve messages and notify affected sources using a safe verified channel."], prevention: ["Publish official journalist verification contacts.","Train staff and sources to confirm unusual requests independently."],
    lesson: "Detect journalist and editor impersonation. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-006", title: "Protect unpublished drafts and embargoed material", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "embargoed content leak", risk: "high",
    phrases: ["Our unpublished article draft was shared outside the newsroom","An embargoed report appeared online before publication","Someone accessed a confidential editorial folder"], keywords: ["embargoed content leak","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Unauthorised access to drafts can expose sources, compromise editorial independence or breach agreed publication terms.", immediateActions: ["Restrict the affected document or folder and notify the responsible editor.","Avoid deleting evidence or circulating the draft further."],
    steps: ["Review sharing permissions, access logs and version history.","Revoke unknown collaborators and rotate exposed links or credentials.","Check whether the leak came from email, cloud storage or a compromised account."], ifAffected: ["Follow editorial and legal procedures for source, embargo and contractual concerns.","Notify affected partners or sources where appropriate and safe."], prevention: ["Use named-user access and expiry dates for external shares.","Separate public material from restricted drafts and review access before publication."],
    lesson: "Protect unpublished drafts and embargoed material. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-007", title: "Verify breaking-news tips and eyewitness submissions", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "false breaking news submission", risk: "caution",
    phrases: ["Someone sent our newsroom a video claiming a major event just happened","A breaking news tip uses an old photo as current evidence","An anonymous account sent a dramatic claim and wants immediate publication"], keywords: ["false breaking news submission","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Fabricated or recycled submissions can mislead audiences and cause harm if published without verification.", immediateActions: ["Do not publish the claim as confirmed based on a single anonymous submission.","Preserve the original message and media file for verification."],
    steps: ["Check the original source, date, location and context of the media.","Seek independent corroboration from reliable sources and on-the-ground reporting.","Use reverse image or video verification tools and document uncertainty."], ifAffected: ["If false information was published, correct it promptly and transparently.","Preserve the verification record and review how the claim passed editorial checks."], prevention: ["Use a documented verification checklist for breaking news.","Distinguish confirmed facts, claims and unknowns in editorial language."],
    lesson: "Verify breaking-news tips and eyewitness submissions. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-008", title: "Identify manipulated images, audio and video", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "synthetic media newsroom deception", risk: "high",
    phrases: ["A voice note supposedly from a public official may be AI generated","A video sent to our newsroom looks manipulated","Someone sent an edited recording to influence our reporting"], keywords: ["synthetic media newsroom deception","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Synthetic or altered media can impersonate people and distort events or statements.", immediateActions: ["Do not treat the recording as authentic until independently verified.","Avoid amplifying the clip while its origin and context remain uncertain."],
    steps: ["Seek the original recording and identify who captured or published it.","Compare the claim with trusted independent reporting and direct confirmation.","Inspect metadata and visual or audio inconsistencies while recognising that detection tools are imperfect."], ifAffected: ["If published, issue a correction and explain what could and could not be verified.","Preserve the original file and verification notes for editorial review."], prevention: ["Require independent corroboration for consequential recordings.","Label manipulated or synthetic media clearly when used in reporting."],
    lesson: "Identify manipulated images, audio and video. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-009", title: "Secure newsroom social media accounts", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "newsroom social account takeover", risk: "high",
    phrases: ["Our newspaper's social media account is posting scam links","A newsroom social account recovery email was changed","Someone is impersonating our publication on social media"], keywords: ["newsroom social account takeover","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "A hijacked publication account can spread false stories, fraudulent links or misleading emergency messages.", immediateActions: ["Warn followers through another verified publication channel.","Start recovery through the platform's official account process."],
    steps: ["Secure the linked email account and reset social account credentials.","Revoke unknown sessions, connected apps and former administrators.","Review scheduled posts, profile links, ads and recovery details."], ifAffected: ["Report fraudulent posts and notify followers about false links or announcements.","Preserve evidence and request platform review of the compromise."], prevention: ["Use MFA and named administrators rather than shared passwords.","Review account access and recovery settings after staff changes."],
    lesson: "Secure newsroom social media accounts. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-010", title: "Protect newsroom devices from spyware and malware", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "newsroom device compromise", risk: "high",
    phrases: ["A journalist's laptop is behaving strangely after opening a source file","A reporter suspects spyware on their phone","Our newsroom computer displayed a malware warning"], keywords: ["newsroom device compromise","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Compromised devices may expose unpublished work, source communications and newsroom credentials.", immediateActions: ["Stop using the suspected device for sensitive communications.","Contact newsroom IT or a trusted incident responder and preserve relevant alerts."],
    steps: ["Disconnect the device from networks if active compromise is suspected.","Use a clean device to secure important accounts and revoke suspicious sessions.","Have IT assess the device before restoring files or reconnecting it."], ifAffected: ["Follow the newsroom incident process and assess whether source or staff data was exposed.","Restore from trusted backups only after the cause is addressed."], prevention: ["Keep operating systems and apps updated.","Use device encryption, screen locks and managed security tools."],
    lesson: "Protect newsroom devices from spyware and malware. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-011", title: "Secure freelance journalist and stringer access", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "freelancer access control", risk: "caution",
    phrases: ["A freelance reporter still has access to our newsroom drive after a contract ended","A stringer is using a shared newsroom password","How should we give a freelance journalist access to editorial files"], keywords: ["freelancer access control","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Unmanaged freelance access and shared credentials can expose editorial systems and confidential material.", immediateActions: ["Review and restrict access that is no longer needed.","Avoid sharing master passwords or broad administrator accounts."],
    steps: ["Create individual accounts with access limited to the assignment.","Set expiry dates and approved sharing locations.","Revoke sessions and links when the assignment ends."], ifAffected: ["Review whether former accounts accessed or downloaded restricted files.","Rotate any shared credentials that may have been exposed."], prevention: ["Use named accounts and least-privilege permissions for contributors.","Maintain a documented onboarding and offboarding process."],
    lesson: "Secure freelance journalist and stringer access. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-012", title: "Respond to newsroom ransomware", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "newsroom ransomware incident", risk: "high",
    phrases: ["Our newsroom files have been encrypted and a ransom is demanded","A newspaper cannot access its editorial system after a malware alert","Our publication's computers show a ransomware note"], keywords: ["newsroom ransomware incident","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Ransomware can interrupt publishing, destroy access to archives and expose confidential editorial or source material.", immediateActions: ["Disconnect affected devices from networks without deleting evidence.","Alert newsroom leadership and IT incident responders immediately."],
    steps: ["Use a clean device for communications and account resets.","Preserve ransom notes and alerts; avoid connecting backup drives to affected systems.","Assess whether cloud accounts, CMS access and shared credentials are also affected."], ifAffected: ["Restore from known-clean backups after systems are assessed and secured.","Assess data exposure and applicable notification duties.","Do not assume paying guarantees file recovery or deletion of stolen information."], prevention: ["Maintain offline or immutable backups and test restoration.","Patch systems, use MFA and limit administrator privileges."],
    lesson: "Respond to newsroom ransomware. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-013", title: "Verify requests for journalist credentials and press access", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "press credential phishing", risk: "caution",
    phrases: ["An event organiser sent a link asking for my press card and login details","Someone says my journalist accreditation will be cancelled unless I upload my ID","A fake press access portal is collecting reporter information"], keywords: ["press credential phishing","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Fake accreditation portals may harvest identity documents, credentials or payments.", immediateActions: ["Do not upload identity documents or enter passwords through the unexpected link.","Contact the event organiser or issuing body through independently verified details."],
    steps: ["Confirm the event and accreditation process on the organiser's official website.","Check whether the requested information is necessary and how it will be protected.","Ask the newsroom's assignment editor to review unusual credential requests."], ifAffected: ["If credentials were submitted, notify the issuing body and secure affected accounts.","Watch for identity misuse and preserve the original request."], prevention: ["Use official accreditation portals reached independently.","Share only necessary identity information and verify unusual fees or deadlines."],
    lesson: "Verify requests for journalist credentials and press access. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-014", title: "Protect newsroom source and staff communications on messaging apps", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "newsroom messaging exposure", risk: "high",
    phrases: ["A reporter's WhatsApp account was taken over and source chats may be exposed","Someone added an unknown person to our newsroom group","A journalist received a message asking for confidential source details"], keywords: ["newsroom messaging exposure","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Messaging account compromise or unsafe group membership can expose source identities, unpublished information and staff contacts.", immediateActions: ["Stop sending sensitive material in the affected chat.","Verify group membership and alert the newsroom security contact."],
    steps: ["Secure the affected messaging account and linked email or phone number.","Remove unknown participants and review linked devices and group invitation settings.","Move urgent sensitive communications to a verified secure channel while investigating."], ifAffected: ["Assess which conversations or attachments may have been exposed.","Warn affected sources through a safe channel if doing so does not create further risk."], prevention: ["Limit sensitive details in group chats.","Use strong account security and periodically review group membership and linked devices."],
    lesson: "Protect newsroom source and staff communications on messaging apps. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  },
  {
    id: "MEDIA-015", title: "Protect publication domains and DNS settings", category: "media",
    platforms: ["Newsrooms", "Journalists", "Publishers", "Digital media"], threat: "publication domain hijack", risk: "high",
    phrases: ["Our newspaper website redirects visitors to an unfamiliar site","Someone changed our publication domain DNS records","Readers say our news website certificate or domain looks suspicious"], keywords: ["publication domain hijack","journalism cybersecurity","newsroom security","media verification","publisher account safety"],
    summary: "Unauthorised domain or DNS changes can redirect readers, intercept traffic or disrupt access to a publication.", immediateActions: ["Contact the domain registrar and hosting provider through verified support channels.","Warn readers through a verified alternate channel if the website may be unsafe."],
    steps: ["Secure registrar and DNS administrator accounts and enable MFA.","Review nameservers, DNS records, domain locks, recovery contacts and recent changes.","Preserve registrar alerts and hosting logs."], ifAffected: ["Ask the registrar to reverse unauthorised changes and investigate account access.","Check whether readers or staff entered credentials on the redirected site."], prevention: ["Use registrar locks and MFA for domain administration.","Restrict DNS privileges and review domain contacts and change alerts."],
    lesson: "Protect publication domains and DNS settings. Verify identities, media and access changes through independent trusted channels, and protect confidential sources."
  }
];
COACH_SCENARIOS.push(...MEDIA_SCENARIOS);

const LEGAL_SCENARIOS: CoachScenario[] = [
  {
    id: "LEGAL-001", title: "Verify a lawyer's identity and licence", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "fake legal representative", risk: "high",
    phrases: ["Someone claiming to be my lawyer contacted me from a new number","A person says they are a solicitor but I cannot verify their firm","An online lawyer wants payment before showing professional details"], keywords: ["fake legal representative","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Fraudsters may pose as legal professionals to collect fees, identity documents or confidential case information.", immediateActions: ["Do not pay or send case documents until the person's identity is verified.","Contact the law firm using independently sourced official contact details."],
    steps: ["Check the lawyer's name and professional status through the relevant official professional body or regulator.","Call the law firm's published switchboard and confirm the person's role.","Be cautious of pressure, secrecy, guaranteed outcomes or unusual payment methods."], ifAffected: ["If money or documents were sent, contact the bank or payment provider promptly and preserve messages.","Warn the genuine firm if its identity is being impersonated."], prevention: ["Use independently verified professional directories and firm contact details.","Confirm material changes in contact or payment instructions through a second channel."],
    lesson: "Verify a lawyer's identity and licence. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-002", title: "Recognise fake court summons and hearing notices", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "court notice phishing", risk: "high",
    phrases: ["I received a court summons by WhatsApp with a payment link","A text says I will be arrested unless I pay a court fine today","Someone emailed me a hearing notice with an unfamiliar attachment"], keywords: ["court notice phishing","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Fraudulent court notices use fear of legal consequences to prompt payments, credential disclosure or malware downloads.", immediateActions: ["Do not click payment links or open unexpected attachments.","Do not ignore a potentially genuine legal notice; verify it independently."],
    steps: ["Identify the court named and contact its registry using official published details.","Ask a qualified lawyer to review the notice if its authenticity or implications are unclear.","Check case references and dates directly with the court, not through contact details in the message."], ifAffected: ["Preserve the notice and delivery details.","If credentials or payment information were submitted, secure the account and contact the payment provider."], prevention: ["Know how the relevant court officially serves notices.","Treat threats demanding immediate payment through personal accounts as suspicious."],
    lesson: "Recognise fake court summons and hearing notices. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-003", title: "Verify legal fees and client-account payment requests", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "legal fee diversion", risk: "high",
    phrases: ["My lawyer sent new bank details for paying legal fees","A law firm asked me to pay a court deposit into a personal account","Someone says I must pay an urgent legal processing fee to release my file"], keywords: ["legal fee diversion","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Criminals may impersonate lawyers or compromise email accounts to divert legal fees and client funds.", immediateActions: ["Pause the transfer and do not rely on the message's reply address or phone number.","Call the firm using a previously verified number to confirm the amount and beneficiary."],
    steps: ["Confirm account name, bank and payment purpose with an authorised person at the firm.","Use a second-person approval process for large or changed payments.","Ask for a formal invoice through the firm's verified communication channel."], ifAffected: ["Contact the sending bank immediately if funds were transferred and request a fraud recall or investigation.","Notify the genuine law firm and preserve emails, invoices and transaction records."], prevention: ["Verify every change to payment details by a separate trusted channel.","Never treat an email account alone as proof of a payment instruction."],
    lesson: "Verify legal fees and client-account payment requests. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-004", title: "Protect confidential client files", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "client confidentiality breach", risk: "high",
    phrases: ["A legal case file was accidentally shared with the public","Someone outside our firm accessed confidential client documents","A staff member sent case papers to the wrong recipient"], keywords: ["client confidentiality breach","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Unauthorised disclosure of case files can expose personal data, legal strategy, privileged communications and sensitive evidence.", immediateActions: ["Restrict access to the exposed file and stop further sharing.","Notify the firm's designated data-protection or security lead promptly."],
    steps: ["Identify the files, recipients, permissions and exposure period.","Revoke public links and unknown access while preserving audit logs.","Follow the firm's confidentiality, professional and data-protection procedures."], ifAffected: ["Assess whether affected clients or authorities must be notified under applicable rules.","Document the incident and take steps to prevent further disclosure."], prevention: ["Use named-user access and encryption for sensitive files.","Verify recipients before sending and review sharing permissions regularly."],
    lesson: "Protect confidential client files. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-005", title: "Respond to law firm email compromise", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "law firm mailbox compromise", risk: "high",
    phrases: ["A client received a suspicious email from our law firm's address","Someone is replying to client emails from a compromised lawyer account","Our firm's email account has unfamiliar forwarding rules"], keywords: ["law firm mailbox compromise","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "A compromised law firm mailbox can expose client communications and enable convincing payment or document fraud.", immediateActions: ["Alert the firm's IT or security lead and warn affected clients through verified alternate channels.","Stop relying on the compromised mailbox for payment instructions."],
    steps: ["Secure the account from a trusted device and revoke unfamiliar sessions.","Review forwarding rules, delegates, recovery methods and connected applications.","Check sent, deleted and inbox rules for fraudulent correspondence."], ifAffected: ["Investigate which client matters and documents may have been exposed.","Notify affected clients and relevant parties according to professional and legal obligations."], prevention: ["Require MFA and unique passwords for firm accounts.","Review mailbox rules and access logs and train staff to verify payment changes."],
    lesson: "Respond to law firm email compromise. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-006", title: "Preserve electronic evidence and document integrity", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "electronic evidence tampering", risk: "high",
    phrases: ["A digital document may have been altered before it was submitted as evidence","Someone changed the timestamp on a case file","I received an electronic recording and need to preserve its original form"], keywords: ["electronic evidence tampering","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Improper handling can undermine evidence integrity, chain of custody and the ability to establish what happened.", immediateActions: ["Preserve the original file and avoid editing, renaming or repeatedly forwarding it.","Record who supplied it, when it was received and how it was stored."],
    steps: ["Follow the firm's evidence-handling policy and applicable court requirements.","Use qualified forensic support where authenticity or metadata is disputed.","Maintain an access and transfer log and create verified working copies when authorised."], ifAffected: ["Tell the responsible lawyer if integrity may have been compromised.","Do not make claims about authenticity without an appropriate examination."], prevention: ["Train staff in evidence preservation and secure storage.","Use controlled access, audit logs and documented transfer procedures."],
    lesson: "Preserve electronic evidence and document integrity. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-007", title: "Avoid fake electronic signature portals", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "fake e-signature portal", risk: "high",
    phrases: ["A client sent me a document-signing link asking for my email password","A legal agreement portal wants an unexpected verification payment","I received an e-signature request from an unfamiliar domain"], keywords: ["fake e-signature portal","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Fake signing pages can steal email credentials, identity data or payment details under the appearance of routine legal paperwork.", immediateActions: ["Do not enter email passwords or payment details on the unexpected page.","Verify the document request with the sender through a known channel."],
    steps: ["Navigate to the signing provider independently rather than following the message link.","Check the sender, document context and destination domain carefully.","Ask the law firm to resend through its established signing workflow if uncertain."], ifAffected: ["If credentials were entered, change them from a trusted device and revoke active sessions.","Notify the sender and monitor for suspicious account activity."], prevention: ["Use approved e-signature providers and known workflows.","Never share mailbox passwords to view or sign a document."],
    lesson: "Avoid fake electronic signature portals. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-008", title: "Identify forged legal documents and orders", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "forged legal document", risk: "high",
    phrases: ["Someone sent me a fake court order demanding that I pay money","A legal notice has a case number but the court says it does not exist","I suspect a lawyer's letter was forged"], keywords: ["forged legal document","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Forged documents can pressure recipients into payments, disclosure or actions that may harm their legal position.", immediateActions: ["Do not pay or disclose information solely because a document looks official.","Verify the issuing body and document through independently obtained contact details."],
    steps: ["Contact the court registry, law firm or issuing authority using its official channels.","Ask a qualified lawyer to assess authenticity and any deadline or response obligation.","Preserve the original document and the message that delivered it."], ifAffected: ["If money was sent, contact the bank promptly and retain transaction evidence.","Seek qualified legal guidance before responding to a purported order."], prevention: ["Verify important documents at source.","Be cautious of personal payment accounts, threats and secrecy demands."],
    lesson: "Identify forged legal documents and orders. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-009", title: "Secure client portals and case-management accounts", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "client portal takeover", risk: "high",
    phrases: ["Someone accessed my law firm's client portal without permission","A client account password was reset unexpectedly","Our case management system shows unfamiliar logins"], keywords: ["client portal takeover","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Compromised portals can expose case documents, contact details, billing records and privileged communications.", immediateActions: ["Suspend suspicious sessions and notify the firm's system administrator.","Warn affected users not to follow unexpected password-reset messages."],
    steps: ["Reset credentials from a trusted device and enable MFA.","Review account recovery settings, user roles, API access and recent downloads.","Check whether connected email and cloud storage accounts were also accessed."], ifAffected: ["Assess which client matters and records were viewed or exported.","Follow incident, client-notification and regulatory procedures as applicable."], prevention: ["Use MFA and least-privilege access for client systems.","Review sign-in alerts and remove access when clients or staff no longer need it."],
    lesson: "Secure client portals and case-management accounts. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-010", title: "Respond to ransomware in a law firm", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "law firm ransomware", risk: "high",
    phrases: ["Our law firm's case files have been encrypted and a ransom is demanded","The office cannot open client documents after a malware warning","A ransomware note appeared on our legal practice computers"], keywords: ["law firm ransomware","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Ransomware can interrupt legal work, threaten deadlines and expose confidential client information.", immediateActions: ["Disconnect affected devices from networks without deleting evidence.","Alert firm leadership, IT responders and the responsible continuity lead."],
    steps: ["Use clean devices for communications and avoid connecting backup media to affected systems.","Preserve ransom notes and alerts and assess whether cloud and email accounts are affected.","Prioritise urgent court deadlines and client-service continuity through approved procedures."], ifAffected: ["Restore from known-clean backups after systems are assessed and secured.","Assess possible data theft and applicable client or regulator notification duties.","Do not assume paying guarantees recovery or deletion of stolen information."], prevention: ["Maintain tested offline or immutable backups.","Patch systems, use MFA and restrict administrator privileges."],
    lesson: "Respond to ransomware in a law firm. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-011", title: "Remove former staff and external counsel access", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "former legal staff access", risk: "caution",
    phrases: ["A former employee can still access our law firm's case files","An external lawyer's contract ended but their portal account remains active","We share a single login with temporary legal staff"], keywords: ["former legal staff access","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Unmanaged access can expose confidential client matters after staff, contractors or external counsel leave.", immediateActions: ["Suspend access that is no longer required and avoid shared accounts.","Notify the system owner and preserve access records."],
    steps: ["Review accounts, active sessions, shared links, delegated mailboxes and device access.","Reassign case ownership and revoke tokens and credentials associated with departing users.","Confirm external counsel access is limited to the matters they are authorised to handle."], ifAffected: ["Review logs for access after departure or outside authorised matters.","Rotate any shared credentials and assess potential client confidentiality exposure."], prevention: ["Use named accounts, least privilege and documented offboarding.","Set expiry dates for temporary access and conduct periodic permission reviews."],
    lesson: "Remove former staff and external counsel access. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-012", title: "Recognise fake bail and emergency legal assistance offers", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "fake bail assistance scam", risk: "high",
    phrases: ["Someone claims they can secure bail if I pay them immediately","A caller says my relative is detained and demands money for a lawyer","A person promises to make a criminal case disappear for an upfront fee"], keywords: ["fake bail assistance scam","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Scammers exploit distress by posing as lawyers, officials or intermediaries and demanding urgent payments.", immediateActions: ["Do not send money to an unverified personal account.","Contact the person concerned, their known lawyer or the relevant institution through independently verified channels."],
    steps: ["Verify the identity and professional status of anyone offering legal representation.","Ask for a written engagement and formal fee details from a verifiable firm.","Seek advice from a qualified lawyer or recognised legal-aid service."], ifAffected: ["Contact your bank promptly if payment was made and preserve all communications.","Report threats or impersonation to appropriate authorities with supporting evidence."], prevention: ["Keep trusted contacts for genuine legal assistance.","Treat guaranteed outcomes, secrecy and urgent personal-account payments as warning signs."],
    lesson: "Recognise fake bail and emergency legal assistance offers. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-013", title: "Verify court filing and e-filing portals", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "court e-filing impersonation", risk: "high",
    phrases: ["A link says I must log into a court filing portal to avoid losing my case","A court website asks for my email password to upload documents","Someone sent a fake e-filing payment page"], keywords: ["court e-filing impersonation","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Lookalike court portals can harvest credentials, case documents and filing payments.", immediateActions: ["Do not enter credentials or upload documents through an unverified link.","Confirm the correct portal with the court registry or your lawyer."],
    steps: ["Reach the e-filing service from the court's official website independently.","Check the domain and payment instructions against official guidance.","Confirm filing status directly with the registry if a deadline is approaching."], ifAffected: ["Change exposed credentials and notify the firm or court through verified channels.","Contact the payment provider if money was sent to a fraudulent portal."], prevention: ["Bookmark official court services after verifying them.","Use MFA where offered and confirm fees through published court procedures."],
    lesson: "Verify court filing and e-filing portals. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-014", title: "Handle client identity documents securely", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "client identity document exposure", risk: "high",
    phrases: ["A client's passport scan was sent to the wrong person","Our law firm stores identity documents in an unrestricted folder","Someone is asking for client IDs through an unofficial chat account"], keywords: ["client identity document exposure","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Identity documents held by legal practices can enable impersonation and financial fraud if mishandled or exposed.", immediateActions: ["Restrict access to the documents and stop forwarding them through informal channels.","Notify the firm's privacy or data-protection lead."],
    steps: ["Identify whose documents were exposed and which copies or recipients are involved.","Remove public access and review downloads, sharing links and storage permissions.","Collect only identity information required for the matter and store it securely."], ifAffected: ["Follow applicable breach assessment and notification procedures.","Advise affected clients on proportionate protective steps where required."], prevention: ["Use encrypted, access-controlled storage with retention limits.","Verify identity-document requests and recipients before sharing."],
    lesson: "Handle client identity documents securely. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  },
  {
    id: "LEGAL-015", title: "Secure confidential case files and matter workspaces", category: "legal",
    platforms: ["Law firms", "Legal professionals", "Courts", "Clients"], threat: "legal case file access exposure", risk: "high",
    phrases: ["A shared case folder contains files from matters I am not assigned to","A client says another client can see their legal documents","Our firm's cloud workspace has public case-file links"], keywords: ["legal case file access exposure","legal cybersecurity","law firm security","client confidentiality","court fraud"],
    summary: "Poorly separated matter workspaces can expose privileged information across clients, teams or external parties.", immediateActions: ["Restrict the affected workspace and revoke public or unintended access.","Notify the matter partner and designated security or privacy lead."],
    steps: ["Review folder inheritance, group memberships, external guests and shared links.","Separate matter permissions and confirm access against client authorisations.","Preserve audit logs and identify any downloads or onward sharing."], ifAffected: ["Assess confidentiality and professional obligations and notify affected clients where required.","Document remediation and review similar workspaces for the same issue."], prevention: ["Use matter-specific access groups and named accounts.","Review permissions at matter opening, closure and staff changes."],
    lesson: "Secure confidential case files and matter workspaces. Verify legal identities, court processes, payment instructions and document access independently. For legal decisions, seek advice from a qualified legal professional."
  }
];
COACH_SCENARIOS.push(...LEGAL_SCENARIOS);


const EMERGENCY_SCENARIOS: CoachScenario[] = [
  {
    id: "EMERG-001", title: "Verify emergency alerts before sharing", category: "emergency",
    platforms: ["SMS", "Messaging", "Social media", "Public alerts"], threat: "false emergency alert", risk: "high",
    phrases: ["I received an emergency alert but cannot confirm if it is real", "A message says there is an immediate danger in my area", "Someone shared an urgent public safety warning in our group"],
    keywords: ["emergency alert", "public safety warning", "false alert"],
    summary: "False alerts can cause panic, unsafe movement and overloaded emergency services. A forwarded message is not an official confirmation.",
    immediateActions: ["Do not forward the alert as fact until it is verified.", "Check official emergency-management, police or local-authority channels reached independently."],
    steps: ["Check the issuing agency, location, date and exact area covered.", "Look for a matching notice on more than one trusted official channel.", "If danger appears immediate, follow verified local emergency instructions while avoiding unnecessary travel."],
    ifAffected: ["If you shared a false alert, correct it in the same groups and clearly say it was unverified.", "If someone acted on it and may be in danger, contact appropriate local emergency services through a verified number."],
    prevention: ["Keep official local alert channels bookmarked.", "Preserve the original source and timestamp when checking a warning."],
    lesson: "Verify the issuing authority, affected location and timing before amplifying an emergency alert."
  },
  {
    id: "EMERG-002", title: "Check a fake evacuation or shelter notice", category: "emergency",
    platforms: ["SMS", "WhatsApp", "Social media", "Public services"], threat: "evacuation or shelter impersonation", risk: "high",
    phrases: ["A message tells residents to evacuate to an unfamiliar location", "Someone shared a shelter address that may be fake", "I received an evacuation notice from an unknown account"],
    keywords: ["evacuation notice", "fake shelter", "emergency shelter address"],
    summary: "A fabricated evacuation or shelter notice can direct people into unsafe areas or expose them to theft and exploitation.",
    immediateActions: ["Do not travel to an unverified meeting point solely because of a forwarded post.", "Confirm instructions with recognised emergency authorities or the facility using independently found contact details."],
    steps: ["Check whether the notice names the responsible authority and precise affected area.", "Verify the shelter's location and operating status through official channels.", "If already evacuating, prioritise verified routes and instructions from authorised responders."],
    ifAffected: ["Tell family or group members who received the notice that its details are unconfirmed.", "If you shared personal information or travelled to a suspicious location, contact trusted authorities and preserve the message."],
    prevention: ["Agree on a family meeting point using reliable local information.", "Do not publish shelter capacity, resident lists or sensitive location details publicly."],
    lesson: "An evacuation instruction must be checked for authority, location and current validity."
  },
  {
    id: "EMERG-003", title: "Recognise emergency-service impersonation", category: "emergency",
    platforms: ["Phone calls", "SMS", "WhatsApp", "Social media"], threat: "emergency-service impersonation", risk: "high",
    phrases: ["Someone claiming to be an emergency officer is demanding money", "A caller says they are from emergency services and wants my bank details", "A person is impersonating a rescue team to collect a fee"],
    keywords: ["fake emergency officer", "rescue team scam", "emergency service impersonation"],
    summary: "Criminals may exploit fear by posing as rescuers, officials or emergency workers and demanding money, codes or sensitive information.",
    immediateActions: ["Do not disclose passwords, OTPs, PINs or full payment-card details.", "Verify the caller through the agency's independently published contact channel."],
    steps: ["Ask for the agency and office, then end the call and independently locate its official contact details.", "Confirm any claimed operation, fee or collection process directly with the agency.", "Do not allow an unverified caller to direct you to an isolated location."],
    ifAffected: ["Contact your bank promptly if you transferred money or disclosed payment credentials.", "Report the impersonation to the relevant agency and preserve numbers, messages and payment records."],
    prevention: ["Save verified emergency contacts before a crisis.", "Treat urgency, secrecy and demands for unusual payment as warning signs."],
    lesson: "A uniform, title, caller ID or dramatic story does not prove that a person represents an emergency service."
  },
  {
    id: "EMERG-004", title: "Verify missing-person and rescue appeals", category: "emergency",
    platforms: ["WhatsApp", "Facebook", "Instagram", "Community groups"], threat: "false missing-person or rescue appeal", risk: "high",
    phrases: ["A missing person post asks everyone to send money to a personal account", "A rescue appeal has no verifiable family or agency contact", "Someone shared a missing child alert with suspicious payment details"],
    keywords: ["missing person appeal", "rescue donation", "fake missing child alert"],
    summary: "False missing-person and rescue appeals can exploit sympathy, spread private information or collect money fraudulently.",
    immediateActions: ["Do not send money or expose a person's private details based only on a viral post.", "Check whether the family or a recognised authority has confirmed the appeal."],
    steps: ["Look for a credible original source, date, location and a safe contact route.", "Confirm donation details directly with the named family or registered organisation using an independent channel.", "Avoid reposting phone numbers, addresses or images where doing so could endanger the person."],
    ifAffected: ["Ask groups to remove inaccurate or outdated information and post a correction.", "Contact your payment provider if you donated to a fraudulent account."],
    prevention: ["Share only verified appeals and respect the person's privacy.", "Do not treat repost counts or emotional language as proof."],
    lesson: "Verify both the appeal and the destination of any donation before sharing or contributing."
  },
  {
    id: "EMERG-005", title: "Respond to emergency SMS phishing", category: "emergency",
    platforms: ["SMS", "Mobile networks", "Messaging"], threat: "emergency-themed smishing", risk: "high",
    phrases: ["An emergency text asks me to click a link to register for assistance", "I received an urgent disaster SMS requesting my identity number", "A crisis alert link wants my bank login to release relief"],
    keywords: ["emergency smishing", "disaster SMS link", "relief registration phishing"],
    summary: "Attackers use crisis language and fake relief registration pages to steal credentials, identity details or payments.",
    immediateActions: ["Do not open the link or enter identity, banking or login information.", "Find the relief programme or agency independently and check whether registration is actually open."],
    steps: ["Inspect the claimed agency and programme through official channels, not the SMS link.", "Confirm what information a legitimate application requires and why.", "Report the message to your mobile provider or relevant platform where supported."],
    ifAffected: ["Change any exposed password from a trusted device and secure reused accounts.", "Contact your bank if payment details or OTPs were disclosed; monitor identity misuse."],
    prevention: ["Use official websites or offices reached independently for relief applications.", "Be wary of urgent links, shortened URLs and requests for a processing fee."],
    lesson: "Emergency assistance should be verified independently; a crisis-themed text is not proof of a genuine relief programme."
  },
  {
    id: "EMERG-006", title: "Check disaster-relief and emergency donation campaigns", category: "emergency",
    platforms: ["Social media", "Crowdfunding", "Messaging", "Bank transfers"], threat: "disaster-relief donation fraud", risk: "high",
    phrases: ["A disaster relief fundraiser asks me to pay into an individual's account", "A viral flood appeal may be using stolen photos", "Someone is collecting emergency donations without naming an organisation"],
    keywords: ["disaster relief scam", "fake emergency fundraiser", "relief donation fraud"],
    summary: "Fraudulent campaigns can reuse old images, impersonate charities or divert donations during a crisis.",
    immediateActions: ["Pause before donating and do not rely on a forwarded account number.", "Verify the organiser, beneficiary and use of funds through an independent source."],
    steps: ["Check the organisation's legal identity and established public presence.", "Contact the organisation through a known official channel to confirm the campaign and payment destination.", "Prefer traceable payment methods and retain receipts."],
    ifAffected: ["Contact your bank or payment provider quickly if you paid a fraudulent fundraiser.", "Report the page or account and warn others with a factual correction."],
    prevention: ["Donate through organisations whose identity and campaign can be independently verified.", "Do not assume photographs, testimonials or urgency prove authenticity."],
    lesson: "Verify the organiser and payment destination before contributing to crisis fundraising."
  },
  {
    id: "EMERG-007", title: "Verify emergency phone numbers and callback requests", category: "emergency",
    platforms: ["Phone calls", "SMS", "Websites", "Social media"], threat: "fake emergency contact details", risk: "high",
    phrases: ["A viral post lists a new emergency number and asks us to call it", "A caller says I must call a different rescue hotline", "I am unsure whether an emergency contact number is genuine"],
    keywords: ["fake emergency number", "rescue hotline", "emergency callback scam"],
    summary: "False contact details can divert people away from genuine assistance or connect them to scammers posing as responders.",
    immediateActions: ["Do not rely on an unverified number in a forwarded message.", "Use contact details published by the relevant authority through an independently located official channel."],
    steps: ["Check the number against the agency's official website or verified public communication.", "If the situation is urgent, use a known official local emergency route rather than waiting for a social-media reply.", "Never share account codes or make unusual payments during a purported emergency callback."],
    ifAffected: ["If you disclosed sensitive information, secure the affected accounts and contact the relevant provider.", "Report the false number to the impersonated agency and platform."],
    prevention: ["Store verified local emergency contacts in advance.", "Review old contact lists when authorities announce confirmed changes."],
    lesson: "Emergency contact details should come from the responsible authority, not an unverified forwarded list."
  },
  {
    id: "EMERG-008", title: "Protect emergency alert and community information accounts", category: "emergency",
    platforms: ["Social media", "Email", "Messaging", "Public alert platforms"], threat: "emergency communications account takeover", risk: "high",
    phrases: ["Our community emergency page is posting alerts we did not publish", "Someone has taken over the account used for local safety updates", "An unknown admin is sending messages from our emergency group"],
    keywords: ["emergency page hacked", "alert account takeover", "community warning group admin"],
    summary: "Compromised public-safety accounts can distribute false instructions, malicious links or misleading information under a trusted identity.",
    immediateActions: ["Use a separate trusted channel to tell the community that the account may be compromised.", "Secure the account and its linked email using the official recovery process."],
    steps: ["Revoke unfamiliar sessions, connected apps and administrator access.", "Reset credentials from a trusted device and enable strong multi-factor authentication.", "Coordinate with the relevant authority before publishing replacement instructions."],
    ifAffected: ["Preserve suspicious posts, login alerts and administrator changes.", "Correct false alerts through a trusted alternative channel and report the takeover to the platform."],
    prevention: ["Use individual admin accounts, least privilege and secure recovery contacts.", "Maintain a pre-agreed backup channel for urgent corrections."],
    lesson: "A trusted emergency information page needs strong account security and a verified fallback communication route."
  },
  {
    id: "EMERG-009", title: "Avoid exposing emergency contact and responder lists", category: "emergency",
    platforms: ["Spreadsheets", "Cloud storage", "Email", "Messaging"], threat: "emergency contact data exposure", risk: "high",
    phrases: ["A public spreadsheet contains residents' emergency phone numbers", "Our volunteer contact list was shared with anyone who has the link", "A responder roster with personal details is publicly accessible"],
    keywords: ["emergency contact list leak", "responder roster exposure", "volunteer phone list"],
    summary: "Exposed contact lists can enable harassment, impersonation, targeted scams or risks to people seeking assistance.",
    immediateActions: ["Restrict public access and revoke links that expose the list.", "Notify the responsible coordinator or privacy lead."],
    steps: ["Identify which fields and people were exposed and for how long.", "Review access logs, downloads, external collaborators and copied versions.", "Share only the minimum information each authorised responder needs."],
    ifAffected: ["Follow applicable incident and privacy-notification procedures.", "Warn affected people about targeted calls or messages without spreading the exposed list further."],
    prevention: ["Use access-controlled directories and expiry dates for shared links.", "Keep public notices separate from private responder and resident records."],
    lesson: "Emergency coordination data can be sensitive; restrict it to people with a genuine operational need."
  },
  {
    id: "EMERG-010", title: "Verify emergency volunteer recruitment and deployment requests", category: "emergency",
    platforms: ["WhatsApp", "Social media", "Email", "Web forms"], threat: "volunteer recruitment impersonation", risk: "caution",
    phrases: ["A disaster volunteer group asks me to register with my ID and pay a fee", "Someone is recruiting emergency volunteers through an unknown form", "A rescue coordinator wants my personal details before I can help"],
    keywords: ["fake emergency volunteer", "rescue volunteer recruitment", "volunteer registration scam"],
    summary: "Fake volunteer drives may collect identity data, demand fees or direct people to unsafe locations.",
    immediateActions: ["Do not pay a registration or deployment fee to an unverified organiser.", "Confirm the operation with a recognised organisation through independently verified contacts."],
    steps: ["Check the organisation, named coordinator and official volunteer process.", "Ask what personal information is necessary and how it will be protected.", "Confirm the meeting point, safety arrangements and supervision before travelling."],
    ifAffected: ["If identity documents were submitted, monitor for misuse and follow the issuing authority's guidance.", "If you paid, contact your payment provider and report the account."],
    prevention: ["Volunteer through established organisations with clear safeguarding procedures.", "Do not publish identity documents or live location details in public groups."],
    lesson: "A genuine emergency volunteer operation should have a verifiable organiser, safe deployment process and clear data handling."
  },
  {
    id: "EMERG-011", title: "Check crisis misinformation and manipulated media", category: "emergency",
    platforms: ["Social media", "Messaging", "Video platforms", "News"], threat: "crisis misinformation and synthetic media", risk: "high",
    phrases: ["A video claims a disaster is happening here but I cannot verify it", "A voice note says violence has started in a nearby community", "An old disaster photo is being shared as breaking news today"],
    keywords: ["crisis misinformation", "old disaster footage", "fake emergency video"],
    summary: "Old, edited or AI-generated media can be recirculated as current emergency evidence and provoke fear or unsafe reactions.",
    immediateActions: ["Do not forward the media as current or confirmed.", "Check the claim with credible local reporting and official updates."],
    steps: ["Look for the original upload, date, location and context.", "Compare landmarks, weather and other details with reliable current information.", "Separate what the media visibly shows from the claims attached to it."],
    ifAffected: ["Correct any inaccurate post you shared and identify the claim as unverified or false as appropriate.", "If the content creates an immediate safety risk, alert the relevant authority through a verified channel."],
    prevention: ["Wait for corroboration before sharing crisis footage.", "Be cautious of dramatic audio, cropped clips and posts with no original source."],
    lesson: "Authentic-looking media is not proof of when or where an emergency occurred."
  },
  {
    id: "EMERG-012", title: "Secure emergency shelter and relief registration forms", category: "emergency",
    platforms: ["Web forms", "Cloud services", "SMS", "Public services"], threat: "shelter registration data theft", risk: "high",
    phrases: ["A shelter registration form asks for more identity details than necessary", "A relief application page may be collecting displaced people's data", "Someone sent a form to register children at an emergency shelter"],
    keywords: ["shelter registration phishing", "displaced persons data", "relief application form"],
    summary: "People seeking urgent help may be especially vulnerable to forms that harvest identity, family, health or location information.",
    immediateActions: ["Do not submit sensitive details until the operator and purpose are verified.", "Confirm the form with the shelter or aid organisation using a trusted contact route."],
    steps: ["Check the organisation's identity, privacy notice and secure submission method.", "Ask why each sensitive field is needed and who can access it.", "Provide only necessary information and avoid public forms for confidential case details."],
    ifAffected: ["Contact the organisation to request containment and understand the exposure.", "Watch for targeted fraud and follow appropriate identity-protection guidance."],
    prevention: ["Use minimal data collection, restricted access and clear retention periods.", "Never publish shelter resident lists or identifiable family details."],
    lesson: "Emergency registration must balance access to assistance with protection of vulnerable people's information."
  },
  {
    id: "EMERG-013", title: "Verify emergency payment and relief disbursement messages", category: "emergency",
    platforms: ["SMS", "Banking", "Mobile money", "Messaging"], threat: "relief payment diversion", risk: "high",
    phrases: ["A message says I must pay a fee before emergency relief enters my account", "Someone wants my bank OTP to process disaster assistance", "A relief agent sent a personal account for a beneficiary verification payment"],
    keywords: ["relief payment scam", "emergency grant fee", "aid disbursement OTP"],
    summary: "Fraudsters may impersonate aid distributors and demand advance fees, PINs or one-time codes to divert assistance payments.",
    immediateActions: ["Never share an OTP, PIN or password to receive aid.", "Do not pay an unverified processing fee; confirm the programme through the named agency."],
    steps: ["Find the aid provider's official contact independently.", "Confirm eligibility, payment method and any legitimate documented charges.", "Check incoming funds in your own bank or mobile-money account rather than trusting screenshots."],
    ifAffected: ["Contact your bank or mobile-money provider immediately if credentials or funds were exposed.", "Preserve messages, phone numbers and transaction references for reporting."],
    prevention: ["Keep payment credentials private even when a caller claims to be an aid worker.", "Use official programme announcements and verified payment channels."],
    lesson: "Emergency assistance does not justify sharing account security codes or paying an unverified intermediary."
  },
  {
    id: "EMERG-014", title: "Protect live locations during rescue and evacuation coordination", category: "emergency",
    platforms: ["Messaging", "Maps", "Social media", "Mobile devices"], threat: "sensitive location exposure", risk: "high",
    phrases: ["A public post shows the live location of people waiting for rescue", "Our evacuation group is sharing exact shelter locations openly", "Someone is asking residents to post their live location in a public chat"],
    keywords: ["rescue location exposure", "live location privacy", "evacuation location sharing"],
    summary: "Publicly exposing the live locations of displaced people, responders or vulnerable residents can create physical safety and privacy risks.",
    immediateActions: ["Stop public sharing of live location links and remove access where possible.", "Use a trusted, restricted coordination channel for necessary location information."],
    steps: ["Review who can view current and past location shares.", "Share precise locations only with verified responders who need them.", "Avoid posting identifiable images, shelter coordinates or movement plans publicly."],
    ifAffected: ["Tell the coordination lead if a sensitive location was exposed and assess whether people need to move or receive a warning.", "Revoke shared links and preserve evidence if the exposure appears deliberate."],
    prevention: ["Use time-limited location sharing with named recipients.", "Separate public safety updates from confidential operational maps."],
    lesson: "Location information can become a physical safety risk during a crisis; share it narrowly and deliberately."
  },
  {
    id: "EMERG-015", title: "Verify emergency dispatch and incident-reporting portals", category: "emergency",
    platforms: ["Websites", "Mobile apps", "Email", "Public services"], threat: "emergency dispatch portal impersonation", risk: "high",
    phrases: ["A website claiming to dispatch rescuers asks me to create an account and pay", "I found an emergency incident reporting portal but cannot verify it", "A link says submit a rescue request with my bank details"],
    keywords: ["fake emergency portal", "dispatch portal phishing", "incident reporting website"],
    summary: "Impersonated dispatch portals can steal personal data, delay genuine requests for help or collect fraudulent payments.",
    immediateActions: ["Do not enter passwords, payment details or sensitive documents on an unverified portal.", "For an immediate threat, contact the appropriate emergency authority through a verified local route instead of relying on the suspicious site."],
    steps: ["Confirm the portal is linked from the responsible agency's independently located official website.", "Check the domain carefully and avoid sponsored or forwarded lookalike links.", "Ask the agency whether online reporting is supported and what information is required."],
    ifAffected: ["Change any exposed password and contact your bank if payment information was entered.", "Notify the agency that its name may be used by a fraudulent portal and preserve the URL."],
    prevention: ["Bookmark verified reporting portals before an emergency.", "Do not pay an unknown intermediary to submit an emergency report."],
    lesson: "A genuine emergency reporting route should be independently traceable to the responsible authority."
  }
];
COACH_SCENARIOS.push(...EMERGENCY_SCENARIOS);


const INSURANCE_SCENARIOS: CoachScenario[] = [
  {
    id: "INS-001", title: "Verify an insurance policy before paying", category: "insurance",
    platforms: ["Insurance websites", "Email", "Phone", "Agents"], threat: "fake insurance policy", risk: "high",
    phrases: ["An agent offered me an insurance policy but I cannot confirm the insurer", "I paid for cover and cannot find my policy on the insurer's system", "Someone is selling a cheap insurance policy through WhatsApp"],
    keywords: ["fake insurance policy", "unverified insurer", "policy verification"],
    summary: "Fraudsters may sell counterfeit policies or collect premiums without arranging genuine cover.",
    immediateActions: ["Do not send more money or identity documents until the insurer and agent are verified.", "Contact the insurer through contact details found independently."],
    steps: ["Confirm the insurer's legal identity and regulatory status with the relevant official regulator.", "Ask the insurer to confirm the policy number, cover, dates and premium directly.", "Check that the agent is authorised to represent the insurer."],
    ifAffected: ["Contact your bank or payment provider promptly if you paid a suspected fraudster.", "Preserve receipts, policy documents, messages and agent details; seek advice on obtaining valid cover."],
    prevention: ["Buy through an insurer or authorised intermediary you can independently verify.", "Read the policy schedule, exclusions and effective date before relying on the cover."],
    lesson: "A policy document or payment receipt is not proof of active insurance; confirm cover directly with the insurer."
  },
  {
    id: "INS-002", title: "Recognise insurance agent impersonation", category: "insurance",
    platforms: ["Phone", "WhatsApp", "Email", "Social media"], threat: "insurance agent impersonation", risk: "high",
    phrases: ["Someone claiming to be my insurance agent wants my policy login", "A caller says they work for my insurer and needs my OTP", "An insurance representative contacted me from a new number asking for payment"],
    keywords: ["fake insurance agent", "insurer impersonation", "policy agent scam"],
    summary: "An impersonator may use an insurer's name to steal policy details, credentials, identity documents or premium payments.",
    immediateActions: ["Do not share passwords, OTPs, PINs or full card details.", "Verify the person's identity through the insurer's official contact channel."],
    steps: ["End the unsolicited conversation and contact the insurer using a number or website found independently.", "Ask the insurer to confirm the agent's name, licence or authorisation and the purpose of the request.", "Use only payment instructions confirmed by the insurer."],
    ifAffected: ["Ask the insurer to secure the policy account and flag suspicious contact.", "Contact your bank promptly if you paid or disclosed financial credentials."],
    prevention: ["Keep a record of your authorised agent's verified contact details.", "Treat unexpected urgency, secrecy and requests for security codes as warning signs."],
    lesson: "Verify an insurance representative with the insurer itself rather than relying on caller ID, logos or a business card."
  },
  {
    id: "INS-003", title: "Protect an online insurance policy account", category: "insurance",
    platforms: ["Insurer portals", "Mobile apps", "Email"], threat: "insurance account takeover", risk: "high",
    phrases: ["Someone logged into my insurance account without permission", "My policy contact details changed and I did not change them", "I received a password reset for my insurer account that I did not request"],
    keywords: ["insurance account hacked", "policy account takeover", "insurance login alert"],
    summary: "An attacker with access to a policy account may change contact details, access identity documents or interfere with claims and payments.",
    immediateActions: ["Open the insurer's official app or website directly and review account activity.", "Contact the insurer's security or customer-support team through a verified channel."],
    steps: ["Change the account password from a trusted device and enable multi-factor authentication if available.", "Review email, phone, bank details, beneficiaries and active sessions for unauthorised changes.", "Ask the insurer to place appropriate safeguards on policy changes and claims."],
    ifAffected: ["Use the insurer's official recovery process if access is lost.", "Secure the linked email account and report any suspicious policy or payment changes."],
    prevention: ["Use a unique password and secure recovery email.", "Keep contact details current and review account notifications."],
    lesson: "An insurance account contains valuable identity and financial information; secure it like a banking account."
  },
  {
    id: "INS-004", title: "Stop insurance premium payment diversion", category: "insurance",
    platforms: ["Email", "WhatsApp", "Bank transfers", "Payment portals"], threat: "premium payment redirection", risk: "high",
    phrases: ["My insurer emailed new bank details for paying my premium", "An agent says I should transfer my insurance payment to a personal account", "The premium payment link is different from the one I used before"],
    keywords: ["insurance premium diversion", "fake premium account", "payment instruction change"],
    summary: "Criminals may impersonate insurers or compromise email accounts to redirect premiums to accounts they control.",
    immediateActions: ["Pause the transfer and do not use the new details until independently confirmed.", "Call the insurer using a previously verified number or its official app."],
    steps: ["Confirm the policy, amount, beneficiary name and payment channel directly with the insurer.", "Ask whether the payment instruction change was authorised and record the confirmation.", "Use a trusted payment route and retain the official receipt."],
    ifAffected: ["Contact your bank immediately and request a fraud investigation or recall where possible.", "Notify the insurer and preserve the message, account details and transaction reference."],
    prevention: ["Verify every change to payment instructions using a separate trusted channel.", "Use saved official payment details rather than links in unexpected messages."],
    lesson: "A change in premium payment details must be independently confirmed before money is transferred."
  },
  {
    id: "INS-005", title: "Check a suspicious insurance claim payment message", category: "insurance",
    platforms: ["SMS", "Email", "Messaging", "Banking"], threat: "fake claim payout notice", risk: "high",
    phrases: ["A message says my insurance claim is approved but I must pay a release fee", "Someone wants my OTP to deposit an insurance payout", "I received a claim settlement link from an unknown number"],
    keywords: ["fake insurance payout", "claim release fee", "insurance settlement scam"],
    summary: "A fake claim approval may be used to collect advance fees, card details or account security codes.",
    immediateActions: ["Do not pay an advance release fee or disclose an OTP, PIN or password.", "Check the claim status by contacting the insurer through its official channel."],
    steps: ["Confirm the claim reference and settlement amount directly with the insurer.", "Ask for the official documented settlement process and verify the receiving account details.", "Do not trust screenshots or payment confirmations supplied by the sender."],
    ifAffected: ["Contact your bank promptly if you paid or shared financial details.", "Report the suspicious contact to the insurer and preserve all messages."],
    prevention: ["Track claims through the official insurer portal or verified representative.", "Treat guaranteed payouts and urgent processing fees with caution."],
    lesson: "Verify claim approval and payment arrangements directly with the insurer; never disclose account security codes to receive a payout."
  },
  {
    id: "INS-006", title: "Identify a fake insurance claims portal", category: "insurance",
    platforms: ["Websites", "Mobile apps", "Email", "SMS"], threat: "claims portal phishing", risk: "high",
    phrases: ["A claims website asks me to sign in but the domain looks unfamiliar", "An insurer sent a claim form link that asks for my email password", "I found a mobile app claiming to process my insurance claim but cannot verify it"],
    keywords: ["fake claims portal", "insurance phishing website", "claims app scam"],
    summary: "Lookalike portals and fake apps can steal credentials, identity documents and sensitive claim evidence.",
    immediateActions: ["Do not enter credentials or upload documents to the unverified page.", "Open the insurer's official website independently and locate its claims process."],
    steps: ["Check whether the portal is linked from the insurer's independently verified website.", "Confirm the domain and app publisher with the insurer before submitting information.", "Use only the minimum documents requested through the verified claims channel."],
    ifAffected: ["Change any exposed password and secure accounts where it was reused.", "Notify the insurer and contact your bank if payment information was entered."],
    prevention: ["Bookmark the genuine claims portal after verifying it.", "Avoid claim links from unexpected texts, social posts or search advertisements."],
    lesson: "A genuine claims process should be traceable from the insurer's official channels."
  },
  {
    id: "INS-007", title: "Protect identity documents in insurance applications", category: "insurance",
    platforms: ["Web forms", "Email", "Messaging", "Cloud storage"], threat: "insurance identity data theft", risk: "high",
    phrases: ["An insurance agent wants my national ID and bank statement through a personal chat", "I uploaded my identity documents to a site I now suspect is fake", "Someone is collecting policy applications with unnecessary personal details"],
    keywords: ["insurance identity theft", "policy application data", "identity document exposure"],
    summary: "Insurance applications can contain identity, address, financial and health information that may be abused if collected or stored improperly.",
    immediateActions: ["Pause sharing until the organisation and purpose are verified.", "Ask the insurer which documents are required and how to submit them securely."],
    steps: ["Confirm the recipient works for the insurer or authorised intermediary.", "Use a secure official portal and provide only information necessary for the application.", "Ask how long documents are retained and who can access them."],
    ifAffected: ["Notify the insurer if documents went to an unauthorised recipient.", "Monitor relevant financial and identity accounts for suspicious activity and follow issuing-authority guidance."],
    prevention: ["Avoid sending identity documents to unknown personal numbers or public groups.", "Use access-controlled storage and secure deletion for unnecessary copies."],
    lesson: "Identity documents submitted for insurance should be limited, necessary and sent only through verified secure channels."
  },
  {
    id: "INS-008", title: "Respond to a suspicious insurance renewal notice", category: "insurance",
    platforms: ["Email", "SMS", "Phone", "Insurer portals"], threat: "renewal phishing", risk: "caution",
    phrases: ["I received an insurance renewal link from an unfamiliar sender", "A message says my policy expires today unless I pay through this link", "Someone is asking me to renew my policy by sending card details in chat"],
    keywords: ["insurance renewal scam", "policy expiry phishing", "fake renewal notice"],
    summary: "Fraudulent renewal notices can harvest payment details or divert premiums by creating fear that cover will lapse.",
    immediateActions: ["Do not use the supplied payment link or send card details in chat.", "Check the policy expiry date and renewal amount through the insurer's official portal or verified contact."],
    steps: ["Confirm the policy number, renewal terms and payment destination directly with the insurer.", "Ask about any changes to premium, cover or exclusions before paying.", "Keep proof of payment and confirmation of the renewed policy."],
    ifAffected: ["Contact your bank if you entered payment details on a suspicious page.", "Ask the insurer to confirm whether the policy was renewed and whether cover is active."],
    prevention: ["Set a reminder using the expiry date on your genuine policy documents.", "Use bookmarked official channels for renewals."],
    lesson: "A renewal deadline should prompt verification, not rushed payment to an unconfirmed recipient."
  },
  {
    id: "INS-009", title: "Verify an insurance claims adjuster or assessor", category: "insurance",
    platforms: ["Phone", "Email", "Messaging", "In-person visits"], threat: "claims assessor impersonation", risk: "high",
    phrases: ["Someone claiming to be a claims assessor wants to inspect my property", "A person says they are an insurance adjuster and asks for a fee", "An unknown assessor wants me to send claim photos and identity documents"],
    keywords: ["fake claims adjuster", "insurance assessor scam", "claims inspector impersonation"],
    summary: "An impersonator may pose as an assessor to collect fees, obtain sensitive documents or gain access to property.",
    immediateActions: ["Do not pay an inspection fee or allow access until the appointment is confirmed.", "Contact the insurer through its official channel to verify the assessor and assignment."],
    steps: ["Confirm the assessor's full name, organisation and claim reference with the insurer.", "Agree on the visit through the insurer and follow reasonable personal-safety precautions.", "Share only claim information relevant to the verified assessment."],
    ifAffected: ["Report suspicious access or document requests to the insurer.", "If money was paid, contact your bank and preserve communications."],
    prevention: ["Require insurer confirmation for unexpected visits.", "Do not rely solely on badges, branded clothing or identification cards."],
    lesson: "Verify a claims assessor's assignment directly with the insurer before sharing documents or granting access."
  },
  {
    id: "INS-010", title: "Check a suspicious motor insurance accident claim", category: "insurance",
    platforms: ["Phone", "Messaging", "Web portals", "Repair services"], threat: "motor claim manipulation", risk: "high",
    phrases: ["Someone says they can arrange my accident insurance claim for an upfront fee", "A repairer wants me to sign a blank motor insurance claim form", "An unknown person says I must use their workshop to get my claim approved"],
    keywords: ["motor insurance claim scam", "accident claim fraud", "repairer impersonation"],
    summary: "Fraudulent intermediaries may manipulate accident claims, inflate repairs, collect fees or obtain signatures on incomplete forms.",
    immediateActions: ["Do not sign blank or incomplete claim forms.", "Contact your insurer to confirm approved procedures, assessors and repair arrangements."],
    steps: ["Record the incident accurately and preserve genuine photographs and documents.", "Verify any repairer or assessor with the insurer before authorising work.", "Read every form and confirm the claim details before signing."],
    ifAffected: ["Notify the insurer if a form was altered or submitted without your consent.", "Seek appropriate legal or consumer advice if a dispute or suspected fraud arises."],
    prevention: ["Use the insurer's documented claims process.", "Keep copies of forms, estimates, correspondence and repair approvals."],
    lesson: "Accident claims should reflect genuine events and documented costs; never sign blank forms or pay an unverified facilitator."
  },
  {
    id: "INS-011", title: "Protect insurance beneficiary and nominee changes", category: "insurance",
    platforms: ["Insurer portals", "Email", "Phone", "Paper forms"], threat: "beneficiary change fraud", risk: "high",
    phrases: ["Someone changed the beneficiary on my life insurance policy", "I received a notice about a nominee change I did not request", "An agent says I must send my OTP to update my insurance beneficiary"],
    keywords: ["insurance beneficiary fraud", "nominee change scam", "policy beneficiary takeover"],
    summary: "Unauthorised beneficiary changes can redirect future benefits and may involve stolen credentials or forged documents.",
    immediateActions: ["Contact the insurer immediately using verified details and dispute the change.", "Do not share an OTP or sign a change form you do not understand."],
    steps: ["Ask the insurer to secure the policy and explain its process for freezing or reversing disputed changes.", "Review account activity, contact details and submitted documents.", "Request written confirmation of the current authorised beneficiary information."],
    ifAffected: ["Follow the insurer's formal dispute and identity-verification process.", "Preserve notifications and seek qualified legal advice if ownership or entitlement is contested."],
    prevention: ["Protect policy credentials and recovery channels.", "Review important policy details periodically and enable change notifications where available."],
    lesson: "Beneficiary changes are high-impact transactions and should be verified directly with the insurer."
  },
  {
    id: "INS-012", title: "Respond to an insurance data breach notice", category: "insurance",
    platforms: ["Email", "SMS", "Insurer portals", "Phone"], threat: "insurance data breach exploitation", risk: "high",
    phrases: ["My insurer says customer records may have been exposed", "I received a data breach notice and now callers know my policy details", "Someone is using information from my insurance application to impersonate the insurer"],
    keywords: ["insurance data breach", "policyholder data exposure", "insurance breach phishing"],
    summary: "Exposed policyholder information can be used for targeted phishing, identity fraud and convincing impersonation attempts.",
    immediateActions: ["Verify the breach notice with the insurer through an independently located channel.", "Be alert for follow-up messages that use policy details to request passwords, OTPs or payment."],
    steps: ["Ask what information was affected, when and what protective measures the insurer recommends.", "Change exposed credentials if applicable and secure linked email accounts.", "Review relevant financial and policy activity for unauthorised changes."],
    ifAffected: ["Follow the insurer's incident guidance and applicable privacy procedures.", "Report suspicious transactions or identity misuse promptly to the relevant providers."],
    prevention: ["Use unique passwords and multi-factor authentication.", "Treat detailed knowledge of your policy as insufficient proof that a caller is genuine."],
    lesson: "After a data breach, criminals may use genuine personal details to make fake messages sound credible."
  },
  {
    id: "INS-013", title: "Identify fake health or life insurance benefit offers", category: "insurance",
    platforms: ["Phone", "Email", "Messaging", "Social media"], threat: "insurance benefit impersonation", risk: "high",
    phrases: ["Someone says I have an unclaimed life insurance benefit but must pay a fee", "A caller promises a health insurance payout if I provide my bank OTP", "An agent offers a guaranteed insurance benefit refund through a personal account"],
    keywords: ["fake insurance benefit", "unclaimed policy payout scam", "benefit refund fraud"],
    summary: "Scammers may invent unclaimed benefits, refunds or policy bonuses to collect advance fees and sensitive information.",
    immediateActions: ["Do not pay a release fee or share account security codes.", "Ask the insurer to confirm the policy and benefit through an official contact route."],
    steps: ["Check whether the policy exists and whether the named benefit is part of its terms.", "Confirm eligibility, required documents and payment process directly with the insurer.", "Do not trust a caller's claim that a payout must be released immediately."],
    ifAffected: ["Contact your bank promptly if you paid or disclosed credentials.", "Report the impersonation to the insurer and preserve the caller's details."],
    prevention: ["Keep policy documents and beneficiary information accessible to authorised people.", "Verify unexpected refunds and benefit claims independently."],
    lesson: "A promised insurance benefit is not genuine until the insurer confirms the policy, entitlement and payment process."
  },
  {
    id: "INS-014", title: "Secure broker and insurance intermediary access", category: "insurance",
    platforms: ["Broker portals", "Email", "Cloud services", "CRM systems"], threat: "broker account compromise", risk: "high",
    phrases: ["Someone accessed our insurance brokerage system using a staff account", "A broker's email is sending clients changed policy documents", "A former insurance agent can still access our customer records"],
    keywords: ["insurance broker compromise", "broker portal access", "insurance intermediary breach"],
    summary: "Compromised broker accounts can expose client records, alter policy instructions or distribute fraudulent documents.",
    immediateActions: ["Restrict the affected account and notify the brokerage security or management lead.", "Contact insurers and clients through trusted channels if policy instructions may have been altered."],
    steps: ["Revoke unfamiliar sessions, tokens and third-party access.", "Reset credentials, enable multi-factor authentication and review mailbox forwarding rules.", "Audit customer-record access, policy changes and messages sent during the suspected compromise."],
    ifAffected: ["Follow incident-response and privacy obligations, including required notifications.", "Coordinate with affected insurers and clients to validate documents and payment instructions."],
    prevention: ["Use individual accounts, least privilege and prompt offboarding.", "Train staff to verify sensitive policy and payment changes out of band."],
    lesson: "Insurance intermediaries hold sensitive customer data and must protect their accounts, email and delegated access."
  },
  {
    id: "INS-015", title: "Respond to ransomware or malware at an insurance office", category: "insurance",
    platforms: ["Office computers", "Claims systems", "Email", "Cloud storage"], threat: "insurance operations ransomware", risk: "high",
    phrases: ["Our insurance office files are encrypted and a ransom message appeared", "Claims documents have become inaccessible after opening an attachment", "An insurer's computers are spreading malware across shared folders"],
    keywords: ["insurance ransomware", "claims system malware", "insurance office cyber incident"],
    summary: "Malware can disrupt policy administration, claims handling and access to confidential policyholder information.",
    immediateActions: ["Isolate affected devices from networks without deleting evidence.", "Contact the organisation's incident-response or IT lead and activate its continuity process."],
    steps: ["Do not use affected systems to access sensitive accounts or send customer notices.", "Preserve logs and evidence and determine which systems and data may be affected.", "Restore from known-clean backups only after the environment has been assessed and secured."],
    ifAffected: ["Follow legal, regulatory, contractual and privacy incident procedures.", "Notify affected parties through trusted channels when required and monitor for follow-up extortion or phishing."],
    prevention: ["Maintain tested offline or immutable backups and patch supported systems.", "Use multi-factor authentication, endpoint protection and staff phishing awareness."],
    lesson: "A ransomware incident requires containment, evidence preservation, safe recovery and careful protection of policyholder data."
  }
];
COACH_SCENARIOS.push(...INSURANCE_SCENARIOS);

const AGRICULTURE_SCENARIOS: CoachScenario[] = [
  {
    id: "AGR-001", title: "Verify agricultural input suppliers", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "input-supplier impersonation", risk: "high",
    phrases: ["A seller offered me unusually cheap fertiliser online","Someone claims to represent an agricultural chemical supplier","A seed seller wants payment before I can verify the business"],
    keywords: ["fertiliser supplier","seed seller","agrochemical"],
    summary: "Check the supplier through independently sourced business contacts and confirm product registration and delivery terms before paying.",
    immediateActions: ["Do not pay into a personal account based only on a social-media profile.","Ask for verifiable business identity, product details and a written invoice."],
    steps: ["Contact the supplier using a number or office address obtained independently.","Check relevant product approvals and labels with the appropriate official regulator.","Confirm stock, quantity, delivery terms and refund conditions in writing."],
    ifAffected: ["If you paid, contact your bank or payment provider promptly and preserve the advert, messages and receipt.","If identity or banking details were shared, secure the affected accounts and monitor for misuse."],
    prevention: ["Use established suppliers and documented procurement procedures.","Inspect goods and documentation before accepting large orders."],
    lesson: "A convincing farm-input advert is not proof of a genuine supplier."
  },
  {
    id: "AGR-002", title: "Detect fake farm subsidy and grant portals", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "agricultural-benefit phishing", risk: "high",
    phrases: ["A website says I must pay to register for a farmer subsidy","Someone sent me a link to claim an agricultural grant","A farm support programme asks for my bank PIN"],
    keywords: ["farm subsidy","agricultural grant","farmer registration"],
    summary: "Fraudsters may imitate government or development programmes to collect fees, identity documents or banking credentials.",
    immediateActions: ["Do not pay an unofficial processing fee or disclose a PIN, OTP or password.","Do not upload identity documents until the programme is independently verified."],
    steps: ["Find the programme announcement through the responsible agency's official channel.","Type the verified official address yourself rather than using a forwarded link.","Confirm eligibility, deadlines and any legitimate fees directly with the agency."],
    ifAffected: ["If you submitted credentials, change them through the genuine service and contact your bank if financial details were exposed.","Preserve the message and report the impersonation to the responsible agency through a verified channel."],
    prevention: ["Bookmark verified programme portals.","Treat urgent messages and guaranteed grant promises as warning signs."],
    lesson: "A genuine benefit programme should be verifiable through its responsible agency."
  },
  {
    id: "AGR-003", title: "Protect farm cooperative member records", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "cooperative-data exposure", risk: "high",
    phrases: ["Our farmers cooperative spreadsheet was shared publicly","Members' identity and bank details are exposed in a farm group","Someone sent our cooperative member list to the wrong people"],
    keywords: ["farm cooperative","member records","farmer data"],
    summary: "Cooperative records can expose identities, contact details, land information and payment details.",
    immediateActions: ["Restrict the exposed file or revoke its public link.","Notify the cooperative's authorised data or security lead."],
    steps: ["Identify the file, recipients, permissions and period of exposure.","Remove unnecessary personal and financial fields from shared working copies.","Use named accounts and least-privilege access for member records."],
    ifAffected: ["Preserve relevant access logs and follow applicable privacy and notification procedures.","Ask recipients to delete unauthorised copies where appropriate and document the response."],
    prevention: ["Review sharing permissions regularly.","Use secure storage and avoid sending full member lists in open group chats."],
    lesson: "Farm cooperative records deserve the same access controls as other sensitive personal data."
  },
  {
    id: "AGR-004", title: "Prevent fake produce buyer and export orders", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "buyer-payment fraud", risk: "high",
    phrases: ["A buyer sent a fake payment screenshot for my farm produce","An export buyer wants me to pay a release certificate fee","Someone placed a large produce order but wants advance expenses"],
    keywords: ["produce buyer","export order","fake payment alert"],
    summary: "Fraudulent buyers may use forged payment evidence or invented clearance charges to obtain produce or money.",
    immediateActions: ["Do not release produce based on screenshots or emails claiming payment.","Verify cleared funds in your own bank or payment account."],
    steps: ["Call the buyer using independently verified business details.","Confirm payment directly with your bank, not through a link in the message.","Verify export, inspection and logistics requirements with the relevant authorities or licensed providers."],
    ifAffected: ["If goods were released, preserve contracts, delivery records and communications and seek appropriate legal or commercial advice.","Notify relevant logistics or trade partners if the order or payment evidence was fraudulent."],
    prevention: ["Use signed purchase orders and verified counterparties.","Separate payment confirmation from buyer-provided evidence."],
    lesson: "A payment screenshot is not proof that money has cleared."
  },
  {
    id: "AGR-005", title: "Secure digital farm payment accounts", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "farm-payment-account takeover", risk: "high",
    phrases: ["Someone accessed our farm business mobile money account","Our cooperative payment account has an unknown device","A person asked for the OTP to our farm payment wallet"],
    keywords: ["farm wallet","cooperative payment","mobile money"],
    summary: "Compromised farm payment accounts can divert produce proceeds, input purchases and cooperative funds.",
    immediateActions: ["Do not share OTPs or approve unfamiliar login prompts.","Contact the provider through its official channel if access looks compromised."],
    steps: ["Change credentials from a trusted device and review active sessions.","Ask the provider to secure or temporarily restrict the account if unauthorised access is suspected.","Reconcile recent transactions with authorised cooperative records."],
    ifAffected: ["Report unauthorised transfers immediately to the provider and bank and preserve transaction references.","Reset credentials for linked email and mobile accounts if they may also be compromised."],
    prevention: ["Use unique passwords, multi-factor authentication and dual approval for larger transfers.","Remove access promptly when staff or officers leave."],
    lesson: "Protect farm proceeds with strong authentication and independent payment checks."
  },
  {
    id: "AGR-006", title: "Detect fake agricultural equipment listings", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "equipment-marketplace scam", risk: "high",
    phrases: ["A tractor seller wants a deposit before I can inspect it","A farm machine listing is much cheaper than other sellers","The equipment dealer says I must pay transport insurance first"],
    keywords: ["tractor listing","farm equipment","machinery deposit"],
    summary: "Fake equipment listings may use stolen photographs, false identities and advance-fee demands.",
    immediateActions: ["Do not send a deposit before verifying the seller and equipment.","Do not rely on photos, copied testimonials or pressure to act quickly."],
    steps: ["Arrange an in-person inspection or independent inspection by a trusted mechanic.","Verify serial or chassis details and ownership documents where applicable.","Confirm the seller's business identity and payment beneficiary independently."],
    ifAffected: ["If you paid, contact your bank promptly and preserve the listing, account details and messages.","Report the fraudulent listing to the marketplace and relevant authorities."],
    prevention: ["Use traceable payments and written sale agreements.","Be cautious of unusually low prices and repeated extra fees."],
    lesson: "Verify the actual machine and seller, not just the online advert."
  },
  {
    id: "AGR-007", title: "Protect farm management software accounts", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "farm-software-account compromise", risk: "high",
    phrases: ["Someone logged into our farm management dashboard","Our irrigation or farm records app shows an unknown administrator","A former farm manager still has access to our software"],
    keywords: ["farm management software","farm dashboard","farm records"],
    summary: "Unauthorised access can expose planting plans, stock, finances and operational information.",
    immediateActions: ["Remove or suspend unknown sessions and accounts where safe to do so.","Preserve logs before making changes that could erase evidence."],
    steps: ["Change administrator credentials from a trusted device.","Review user roles, connected apps, API keys and recent exports.","Contact the software provider through its verified support channel."],
    ifAffected: ["Assess what records or operational settings were changed and restore trusted settings after review.","Notify affected staff or partners if their information or operations were exposed."],
    prevention: ["Use named accounts, MFA and periodic access reviews.","Disable accounts immediately when roles change."],
    lesson: "Farm software access should follow the same least-privilege rules as business systems."
  },
  {
    id: "AGR-008", title: "Recognise fake veterinary and animal-health advice links", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "animal-health phishing", risk: "high",
    phrases: ["A message links to a fake livestock vaccination registration page","Someone claiming to be a vet asks for my farm account password","A livestock disease alert asks me to download an unknown app"],
    keywords: ["livestock vaccination","veterinary alert","animal health"],
    summary: "Impersonated veterinary or animal-health notices may steal credentials or spread malicious downloads.",
    immediateActions: ["Do not install unknown apps or submit passwords through forwarded links.","Verify urgent disease notices with a known veterinary professional or official animal-health source."],
    steps: ["Contact your established veterinarian or relevant agricultural authority independently.","Check the notice date, affected area and recommended action against trusted sources.","Use official app stores and verify the publisher before installing any tool."],
    ifAffected: ["If you installed a suspicious app, disconnect it from sensitive accounts, remove it safely and scan the device.","If credentials were entered, change them from a trusted device and review account sessions."],
    prevention: ["Keep veterinary contacts saved from trusted sources.","Share disease alerts only with their source and date clearly identified."],
    lesson: "Urgent animal-health messages need source verification before action."
  },
  {
    id: "AGR-009", title: "Secure agricultural research and field-study data", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "agri-research-data leak", risk: "high",
    phrases: ["Our crop trial data folder is accessible to anyone","A field research team shared farmer survey records publicly","Someone copied unpublished agricultural research files"],
    keywords: ["crop trial data","field research","farmer survey"],
    summary: "Research files may contain personal data, unpublished findings, farm locations or commercially sensitive information.",
    immediateActions: ["Restrict public access and preserve a copy of relevant access logs.","Inform the project data owner or research lead."],
    steps: ["Identify exposed datasets and whether they contain personal or location information.","Remove direct identifiers where they are not required for analysis.","Share research through approved repositories with explicit access controls."],
    ifAffected: ["Follow institutional privacy, research ethics and incident-reporting procedures.","Assess whether participants or research partners need to be informed under applicable rules."],
    prevention: ["Classify research data before collection and sharing.","Use access expiry dates and approved storage."],
    lesson: "Open research does not mean every underlying participant record should be public."
  },
  {
    id: "AGR-010", title: "Prevent farm payroll and supplier invoice diversion", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "agribusiness-payment-diversion", risk: "high",
    phrases: ["Our farm accountant received new supplier bank details by email","Someone changed a worker's salary account without approval","A farm manager sent urgent instructions to pay a different account"],
    keywords: ["farm supplier bank change","farm payroll","invoice diversion"],
    summary: "Attackers may compromise email or impersonate managers to redirect payroll and supplier payments.",
    immediateActions: ["Pause the changed payment details until independently verified.","Do not use contact details contained only in the change request."],
    steps: ["Call the supplier or employee using previously verified contact information.","Require a second authorised person to approve bank-detail changes.","Review mailbox rules and recent sign-ins if email compromise is suspected."],
    ifAffected: ["Contact the bank immediately if a payment was sent to the wrong account and preserve the instruction trail.","Review the affected mailbox and finance workflow for further fraudulent changes."],
    prevention: ["Use dual approval and a documented change-control process.","Train finance staff to verify requests through a separate channel."],
    lesson: "A change in payment details must be independently confirmed before funds move."
  },
  {
    id: "AGR-011", title: "Protect farm drones and remote equipment controls", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "farm-drone-control compromise", risk: "high",
    phrases: ["Someone else connected to our farm drone account","Our spraying drone app has an unknown operator","A stranger is controlling a farm monitoring device"],
    keywords: ["farm drone","spraying drone","remote equipment"],
    summary: "Unauthorised control of drones or remote equipment can create physical, privacy and operational risks.",
    immediateActions: ["Stop unsafe operations using the manufacturer's documented safety procedure.","Keep people clear of the equipment and do not attempt risky recovery actions."],
    steps: ["Secure the controller and associated account from a trusted device.","Revoke unknown operators and rotate credentials or access tokens.","Contact the manufacturer or qualified technician before returning equipment to service."],
    ifAffected: ["Record the incident and inspect equipment configuration before resuming operations.","Notify people responsible for site safety if equipment movement or spraying may have put anyone at risk."],
    prevention: ["Limit operator permissions and update firmware from verified sources.","Store controllers securely and use strong account authentication."],
    lesson: "Remote farm equipment needs both cyber access controls and physical safety procedures."
  },
  {
    id: "AGR-012", title: "Detect fake land and farm-lease documents", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "agricultural-land-document fraud", risk: "high",
    phrases: ["Someone sent me a fake farm lease document to sign online","A land agent wants payment before showing ownership papers","A digital farm tenancy agreement has suspicious edits"],
    keywords: ["farm lease","land document","agricultural land"],
    summary: "Forged or altered land documents can lead to financial loss and disputes over land access.",
    immediateActions: ["Do not sign or pay until the parties and documents are checked.","Avoid sending identity documents to an unverified agent."],
    steps: ["Verify the agent and landholder independently.","Have the document and relevant land records reviewed by a qualified local legal professional.","Confirm payment instructions directly with the verified parties."],
    ifAffected: ["Preserve copies and payment records and seek qualified legal advice if a document may be forged.","Report suspected impersonation to the relevant platform or authority."],
    prevention: ["Use documented agreements and independent identity checks.","Do not rely solely on scanned stamps, signatures or messaging profiles."],
    lesson: "A digital document or stamp is not proof of land ownership or authority."
  },
  {
    id: "AGR-013", title: "Secure agricultural supply-chain tracking records", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "produce-traceability tampering", risk: "high",
    phrases: ["Our produce traceability records were changed without permission","A QR code on our farm produce leads to a fake page","Someone altered batch or certification information"],
    keywords: ["produce traceability","farm QR code","batch records"],
    summary: "Tampered traceability records can mislead buyers, damage trust and obscure food-safety information.",
    immediateActions: ["Pause publication of disputed batch or certification details.","Preserve the original records and access history."],
    steps: ["Verify the affected batch information against source documents and authorised inspectors.","Review who changed records and whether QR destinations were altered.","Publish corrections through the verified supply-chain channel."],
    ifAffected: ["Notify affected buyers or partners through trusted contacts when inaccurate records were distributed.","Preserve original records and document corrections for traceability."],
    prevention: ["Restrict editing rights and retain version history.","Test QR destinations and reconcile digital records with physical batch documentation."],
    lesson: "Traceability depends on trustworthy source records and controlled changes."
  },
  {
    id: "AGR-014", title: "Protect farm-location and worker-safety information", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "farm-location-privacy exposure", risk: "high",
    phrases: ["Our farm workers' live locations were shared in a public group","A farm app exposes the location of our storage facility","Someone posted our field team's route and schedule online"],
    keywords: ["farm location privacy","worker live location","field team route"],
    summary: "Public location and schedule data can expose workers, valuable stock and isolated facilities to physical risks.",
    immediateActions: ["Remove public live-location sharing and alert the responsible safety lead.","Do not repost precise routes, schedules or facility access details."],
    steps: ["Review location permissions in mapping, messaging and farm apps.","Restrict access to location feeds and remove unnecessary historical data.","Share schedules only with staff who need them."],
    ifAffected: ["Assess whether workers or facilities face immediate risk and follow the organisation's safety procedures.","Inform affected workers through a trusted channel and adjust exposed schedules or access arrangements."],
    prevention: ["Disable continuous location sharing by default.","Avoid publishing real-time movement or storage-site details."],
    lesson: "Location information can create physical safety risks even when no password is exposed."
  },
  {
    id: "AGR-015", title: "Respond to ransomware in an agribusiness", category: "agriculture",
    platforms: ["Agricultural business", "Farm operations", "Online services"], threat: "agribusiness-ransomware", risk: "high",
    phrases: ["Our farm office computers are encrypted by ransomware","We cannot access farm records after a ransom message","A malware attack has stopped our produce processing systems"],
    keywords: ["farm ransomware","agribusiness malware","processing system outage"],
    summary: "Ransomware can disrupt farm operations, logistics, payroll and access to essential production records.",
    immediateActions: ["Isolate affected systems from networks without deleting evidence.","Contact the organisation's IT or incident-response lead and activate continuity procedures."],
    steps: ["Do not use affected devices to access banking or supplier accounts.","Preserve logs and identify affected systems and data.","Restore from known-clean backups only after systems have been assessed and secured."],
    ifAffected: ["Contact relevant providers and authorities as appropriate and assess any personal-data exposure.","Do not assume paying a ransom guarantees recovery or deletion of stolen data."],
    prevention: ["Maintain tested offline backups and patch supported systems.","Use MFA, endpoint protection and a documented incident-response plan."],
    lesson: "Agribusiness ransomware response must protect people, operations, evidence and sensitive records."
  }
];
COACH_SCENARIOS.push(...AGRICULTURE_SCENARIOS);

const ENERGY_SCENARIOS: CoachScenario[] = [
  {
    id: "ENERGY-001", title: "Recognise fake discounted solar-system adverts and deposit scams", category: "energy",
    platforms: ["Facebook", "WhatsApp", "Online marketplaces", "Mobile money and bank transfers"], threat: "fake solar promotion and advance-payment fraud", risk: "high",
    phrases: [
      "A Facebook advert offers a very cheap solar panel package and asks for a deposit on WhatsApp",
      "A solar seller wants an upfront payment to transport panels and a freezer to my town",
      "They say I must pay a processing fee to qualify for a discounted solar system",
      "I paid a deposit for solar equipment and the seller now demands more money for delivery",
      "A Facebook solar advert moved me to WhatsApp and the seller disappeared after payment",
      "The solar company keeps inventing new charges after I paid for the promotion",
      "A seller advertises cheap solar panels batteries lamps and cookers but wants money before delivery",
      "The seller says I must pay insurance clearance or installation charges before my solar order can leave"
    ],
    keywords: ["solar scam", "solar panel advert", "cheap solar package", "solar deposit", "solar promotion", "Facebook solar advert", "WhatsApp solar seller", "advance fee", "delivery fee", "installation fee", "freezer", "solar cooker", "battery"],
    summary: "Fraudulent social-media adverts may advertise solar panels, batteries, lamps, freezers, cookers or complete systems at unusually low promotional prices. The advertiser may move the conversation to WhatsApp or keep it on Facebook, then demand a deposit for delivery, transport, reservation or promotion processing. After payment, they may disappear or invent further charges such as clearance, insurance, installation or release fees. Repeated payment demands without verifiable fulfilment are a strong warning sign.",
    immediateActions: [
      "Do not send a deposit or any additional payment while the seller and offer remain unverified.",
      "Do not share OTPs, banking passwords, card details or identity documents through the advert or chat.",
      "Save screenshots of the advert, Facebook page, WhatsApp profile, phone numbers, payment instructions and every receipt."
    ],
    steps: [
      "Treat an unusually low price, urgency and a request to pay before inspection or verified dispatch as warning signs, not proof of a bargain.",
      "Find the seller's business identity and physical address independently; do not rely only on a Facebook page, profile badge, testimonials or documents sent in chat.",
      "Contact the manufacturer or an authorised dealer using contact details obtained independently to confirm the seller, product model, warranty and advertised price.",
      "Ask for a written quotation that itemises the panels, inverter, batteries, accessories, delivery, installation, warranty and refund terms.",
      "Where practical, inspect the goods and business premises or use a trusted independent person before paying.",
      "Verify any claimed promotion or government support directly with the organisation responsible, using an independently found official channel.",
      "Use a traceable payment method to a verified business beneficiary and avoid paying personal accounts or repeated surprise fees.",
      "If the seller changes the story or adds new charges after the deposit, stop payment and independently verify the claim before taking any further action."
    ],
    ifAffected: [
      "Do not pay further invented fees to release, insure, register, clear or deliver the goods; another payment does not guarantee that the order exists.",
      "Contact your bank, card issuer or payment provider immediately, explain that the transaction may be fraudulent and ask whether it can be stopped, recalled or disputed.",
      "Report the Facebook advert, page or profile and the WhatsApp account through the platforms' reporting tools.",
      "Preserve the original advert, chats, voice notes, phone numbers, account details, transaction references and timeline; do not delete the conversation.",
      "If you shared passwords or one-time codes, secure the affected accounts from a trusted device and contact the relevant provider.",
      "Warn others using a factual account of what happened, while avoiding publishing unrelated personal information."
    ],
    prevention: [
      "Compare prices with established solar retailers and be sceptical of offers far below normal market value.",
      "Verify the seller and authorised-dealer status independently before paying.",
      "Insist on a detailed invoice, written delivery commitment, warranty and refund terms.",
      "Do not let a Facebook-to-WhatsApp handoff create false trust; changing platforms does not verify the seller.",
      "Never pay escalating transport, processing, clearance or insurance charges without independently confirming the contract and service.",
      "For larger systems, obtain an independent assessment of the equipment specifications, installation and after-sales support."
    ],
    lesson: "A cheap solar advert is not proof of a genuine promotion. Verify the seller, equipment, total price and delivery arrangements before paying; if the seller keeps adding fees after a deposit, stop and treat it as a possible advance-payment scam."
  }
];
COACH_SCENARIOS.push(...ENERGY_SCENARIOS);


const ROMANCE_SCENARIOS: CoachScenario[] = [
  {
    id: "ROM-001", title: "Recognise romance grooming by a supposed wealthy overseas partner", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["A stranger online says he loves me and wants marriage after a short time","My online boyfriend says he is a rich man living abroad and wants to marry me","Someone I met online is promising marriage but I have never independently verified who he is","An online partner says distance is the only thing stopping our wedding"],
    keywords: ["romance grooming","marriage promise","overseas partner","dating fraud"],
    summary: "A fraudster may build an intense romantic relationship while presenting a false identity, wealth or overseas lifestyle. Promises of marriage can be used to discourage questions and prepare a later request for money, documents or access.",
    immediateActions: ["Do not send money, identity documents, intimate images, passwords or verification codes. Slow the relationship down and verify identity independently.","Pause and verify the request independently before taking action."],
    steps: ["Keep communication on a platform where you can preserve evidence; reverse-search profile images cautiously; arrange live video conversations without relying on prerecorded clips; verify claimed work and identity through independent channels; do not accept secrecy or pressure as proof of love.","Pause and verify the request independently before taking action."],
    ifAffected: ["If money or sensitive information was shared, preserve chats and payment records, contact the bank or provider promptly, secure affected accounts and seek support from someone you trust.","Pause and verify the request independently before taking action."],
    prevention: ["Do not let promises of marriage replace time, independent verification and sensible financial boundaries.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-002", title: "Detect family-wide trust building used in romance fraud", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["My online partner is chatting with my parents and siblings to gain their trust","A man I met online has started involving my family in marriage plans","My online boyfriend sends greetings and gifts to my family so they will trust him","Someone is building a relationship with my relatives before asking me for money"],
    keywords: ["family grooming","relatives","parents","siblings","trust building"],
    summary: "A scammer may contact relatives, send greetings or small gifts and discuss marriage to make the relationship appear genuine. Family approval and familiarity do not verify the person's identity or intentions.",
    immediateActions: ["Tell relatives not to send money, documents, account details or codes on the person's behalf.","Pause and verify the request independently before taking action."],
    steps: ["Agree on one family rule: independently verify every financial request with the person concerned using a previously known contact method; keep screenshots of unusual requests; do not let a relative act as a payment intermediary.","Pause and verify the request independently before taking action."],
    ifAffected: ["If relatives have paid, each should contact their bank or payment provider quickly and preserve their own evidence; report impersonation accounts to the platform.","Pause and verify the request independently before taking action."],
    prevention: ["A scammer may groom a whole family, not just one person. Family involvement is not proof.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-003", title: "Verify claims of overseas identity and wealth", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["He says he is a wealthy Nigerian man living abroad but I cannot verify his identity","My online suitor claims to own businesses overseas and properties in Nigeria","A man abroad says he is rich but his identity and job details keep changing","The person I am dating online sends pictures from abroad as proof of his lifestyle"],
    keywords: ["fake overseas identity","wealthy suitor","abroad","stolen photos","false lifestyle"],
    summary: "Photos, travel stories, job titles and claims of wealth can be copied or fabricated. A polished profile or convincing video call is not sufficient proof of identity, ownership or financial capacity.",
    immediateActions: ["Do not rely on photographs, profile details or screenshots as proof; do not pay verification, travel or clearance fees.","Pause and verify the request independently before taking action."],
    steps: ["Check profile history and image reuse; ask consistent, ordinary questions without revealing personal data; verify professional or business claims through independently located sources; be alert to excuses that prevent reasonable verification.","Pause and verify the request independently before taking action."],
    ifAffected: ["If identity documents or account credentials were shared, contact the relevant issuer or provider and monitor for misuse.","Pause and verify the request independently before taking action."],
    prevention: ["Treat wealth claims as unverified until corroborated independently; never pay to unlock a relationship.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-004", title: "Spot fabricated Nigerian property-management offers", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["My overseas boyfriend says he owns houses in Nigeria and wants me to manage them","A man abroad wants me to collect rent and supervise his Nigerian properties","My online partner says no one manages his property here and he wants to appoint me","A supposed wealthy suitor offered me a job managing his houses in Nigeria"],
    keywords: ["property manager romance scam","manage houses","collect rent","overseas owner"],
    summary: "A romantic contact may invent or exaggerate property ownership and offer the victim a trusted manager role. The offer can be a pretext to obtain money for repairs, documents, agents or tenants, or to involve the victim in moving suspicious funds.",
    immediateActions: ["Do not collect rent, receive funds, pay contractors or sign documents until ownership and authority are independently verified.","Pause and verify the request independently before taking action."],
    steps: ["Check property ownership and the person's legal authority through appropriate independent Nigerian property and legal channels; visit only with safe arrangements and independent advice; require a written contract reviewed by a qualified lawyer; never use your personal account as a pass-through.","Pause and verify the request independently before taking action."],
    ifAffected: ["If you have already received or transferred money, stop moving it, retain records and seek prompt advice from your bank and a qualified Nigerian lawyer.","Pause and verify the request independently before taking action."],
    prevention: ["A romantic promise does not establish property ownership, employment or authority to appoint a manager.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-005", title: "Identify fake property photos and ownership evidence", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["He sent me pictures of a beautiful house in Nigeria but I cannot confirm it belongs to him","My online partner sent house photos and documents as proof of his property","The man abroad sent pictures of his mansion and says I should manage it","Someone sent me property pictures and a deed over WhatsApp to prove ownership"],
    keywords: ["fake property photos","property deed","ownership documents","house pictures"],
    summary: "Property images may be copied from listings or other owners, while screenshots and documents can be forged or altered. Even genuine photos do not prove who owns or controls a property.",
    immediateActions: ["Do not pay fees or accept responsibility based on photos, videos, deeds or screenshots sent in chat.","Pause and verify the request independently before taking action."],
    steps: ["Search images and listing details; independently identify the property's location; obtain a professional title and ownership check through a qualified Nigerian property lawyer or relevant registry; verify the owner's identity and authority separately.","Pause and verify the request independently before taking action."],
    ifAffected: ["If you submitted identity documents or signed anything, keep copies and get independent legal advice about possible misuse.","Pause and verify the request independently before taking action."],
    prevention: ["A photograph proves only that an image exists; it does not prove ownership.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-006", title: "Recognise urgent repair payments sent to supposed contractors", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["My online partner says his engineer in Nigeria needs urgent money to fix his house","He asked me to send 200000 naira to his mechanic for work on his property","A man abroad wants me to pay his contractor because he cannot transfer money","My supposed boyfriend says his house needs urgent repairs and I should pay the engineer"],
    keywords: ["engineer payment","mechanic","contractor","property repair","urgent transfer"],
    summary: "After gaining trust, a scammer may invent a repair emergency and ask the victim to pay an engineer, mechanic or contractor directly. The named person may be an accomplice or an invented contact.",
    immediateActions: ["Do not transfer money to the named person or account. Independently contact the supposed property owner using a verified channel.","Pause and verify the request independently before taking action."],
    steps: ["Ask for a formal work order and itemised invoice; verify the contractor's identity and business independently; verify property ownership and the owner's authority; arrange direct payment by the verified owner rather than acting as an intermediary.","Pause and verify the request independently before taking action."],
    ifAffected: ["If paid, contact your bank immediately with the transaction reference and preserve messages, account details and invoices; do not pay follow-up charges.","Pause and verify the request independently before taking action."],
    prevention: ["Urgency and a third-party account do not make a repair request genuine.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-007", title: "Spot fabricated family medical and personal emergencies", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["My online boyfriend says his mother abroad or in Nigeria urgently needs money","A man I met online says his mother needs hospital money and he cannot send it","My online partner wants me to pay his family member's emergency bill","He says a relative is stranded and I must send money immediately"],
    keywords: ["fake family emergency","mother hospital","medical bill","relative stranded"],
    summary: "A scammer may use a supposed mother's illness, accident or family emergency to trigger sympathy and urgent payment. The story and beneficiary may be fabricated or controlled by the scammer.",
    immediateActions: ["Pause. Do not send money or disclose financial details under pressure.","Pause and verify the request independently before taking action."],
    steps: ["Verify the emergency with the relative or institution using contact details found independently; request a bill that can be confirmed directly with the provider; do not rely on phone numbers supplied only by the requester.","Pause and verify the request independently before taking action."],
    ifAffected: ["If you paid, contact your bank or payment provider promptly and keep all evidence; seek support from a trusted person before responding to further requests.","Pause and verify the request independently before taking action."],
    prevention: ["Compassion is not a requirement to bypass verification or send money to an unverified third party.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-008", title: "Detect fake lawyer, agent and official fee requests", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["My online partner says his lawyer needs money to process his property papers","He wants me to pay a Nigerian lawyer or agent before he can transfer his house","A supposed overseas property owner says I must pay legal fees for his documents","His lawyer contacted me on WhatsApp demanding urgent money for a property matter"],
    keywords: ["fake lawyer","legal fees","property papers","agent fee","documentation charge"],
    summary: "A fraudster may impersonate a lawyer, estate agent or official to make a fabricated property transaction look legitimate. Legal language, letterheads and seals can be copied.",
    immediateActions: ["Do not pay the person who contacted you or rely on their supplied phone number.","Pause and verify the request independently before taking action."],
    steps: ["Find the lawyer's details independently and verify professional status with the appropriate Nigerian legal body; contact the law office through independently sourced details; obtain a written engagement letter and invoice; consult your own lawyer before signing or paying.","Pause and verify the request independently before taking action."],
    ifAffected: ["If you already paid, notify your bank and preserve the documents and communications; report suspected impersonation to the relevant professional body or authorities.","Pause and verify the request independently before taking action."],
    prevention: ["A lawyer's name or letterhead in a message does not authenticate the sender or the transaction.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-009", title: "Recognise excuses for being unable to transfer money", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["He says his bank account abroad is blocked so I should pay his Nigerian engineer first","My online partner claims he cannot make transfers because of banking restrictions","A wealthy man abroad says his card or bank is not working and asks me to pay for him","He keeps giving reasons why he cannot transfer money but wants me to send it"],
    keywords: ["cannot transfer","bank blocked","card problem","transfer excuse","pay on my behalf"],
    summary: "Repeated claims that a wealthy overseas partner cannot make a transfer may be designed to shift financial risk to the victim. The excuse can change whenever the victim asks for direct payment or verification.",
    immediateActions: ["Do not become the payer, borrower or money-transfer intermediary. Do not borrow to meet the request.","Pause and verify the request independently before taking action."],
    steps: ["Ask the person to resolve the issue directly with their bank or provider; verify any claimed restriction independently; refuse to receive or forward money from unknown people; do not share account credentials or use your account for their transactions.","Pause and verify the request independently before taking action."],
    ifAffected: ["If you have moved funds for them, stop and contact your bank's fraud team; explain the circumstances honestly and retain the full transaction trail.","Pause and verify the request independently before taking action."],
    prevention: ["If they own the asset and have the means they claim, they should resolve payments through their own verified channels.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-010", title: "Identify promised appreciation used to induce advance payments", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["He promised to refund my 200000 and add 500000 appreciation if I pay his engineer","My online boyfriend says he will repay me with extra money for helping him","A man abroad offers a large appreciation payment if I cover a small urgent bill","He says I should pay now and he will send back more money when his transfer clears"],
    keywords: ["appreciation payment","refund plus bonus","extra money","advance payment","reward"],
    summary: "A promised large refund, bonus or appreciation can make an urgent payment seem profitable. The promise is not evidence that the person has funds or intends to repay; it may be bait to increase the amount sent.",
    immediateActions: ["Do not pay because of a promised refund, bonus, commission or appreciation.","Pause and verify the request independently before taking action."],
    steps: ["Calculate the risk as if the entire amount could be lost; verify the underlying obligation independently; never borrow or use savings needed for essentials; do not accept a private loan or payment arrangement without independent advice.","Pause and verify the request independently before taking action."],
    ifAffected: ["If you paid, do not send more to recover the first payment; contact your bank quickly and preserve the promise and payment evidence.","Pause and verify the request independently before taking action."],
    prevention: ["A promised reward does not turn an unverified payment request into a safe transaction.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-011", title: "Recognise escalating payment demands after the first transfer", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["After I paid his engineer he now says his mother needs another urgent payment","My online partner keeps inventing new reasons to ask for more money","I paid for repairs but now they want clearance and transport fees too","Every time I send money another emergency or fee appears"],
    keywords: ["repeat payment demands","escalating fees","new emergency","more money","recovery payment"],
    summary: "Once a victim pays, a scammer may invent further emergencies or charges, using sunk-cost pressure and promises of repayment to extract more. The supposed engineer, lawyer or relative may be part of the same scheme.",
    immediateActions: ["Stop sending money immediately. Do not pay a fee to release a refund or recover earlier payments.","Pause and verify the request independently before taking action."],
    steps: ["Preserve a dated timeline of every request and transfer; independently verify each claimed beneficiary; tell a trusted person what happened; contact the bank or payment provider and ask about available fraud-reporting or recall options.","Pause and verify the request independently before taking action."],
    ifAffected: ["Report the accounts and preserve evidence; be cautious of anyone who later promises to recover the money for an upfront fee.","Pause and verify the request independently before taking action."],
    prevention: ["A new explanation after every payment is a reason to stop, not a reason to pay again.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  },
  {
    id: "ROM-012", title: "Spot fake MoneyGram and Western Union remittance proof", category: "romance",
    platforms: ["Dating and social platforms","WhatsApp","Facebook","SMS","Banking and remittance services"], threat: "relationship grooming and advance-payment fraud", risk: "high",
    phrases: ["He sent me a fake Western Union receipt and told me to go to the bank to collect money","My online boyfriend sent a MoneyGram transfer document but the bank cannot confirm it","Someone says they sent me money from abroad and wants me to pay a release fee","He sent a remittance screenshot and says I must pay tax or clearance before collection"],
    keywords: ["fake MoneyGram","fake Western Union","remittance receipt","money transfer proof","release fee"],
    summary: "A fraudster may send forged or altered remittance receipts, tracking screenshots or confirmation documents to convince the victim that repayment is already on its way. They may then demand taxes, clearance, conversion or release fees. A receipt image is not proof that funds are available.",
    immediateActions: ["Do not pay a release, tax, clearance or conversion fee to the sender or an intermediary. Do not share one-time codes or identity details through an unverified link.","Pause and verify the request independently before taking action."],
    steps: ["Check the transaction directly with the official MoneyGram or Western Union service using independently sourced official contact details or its official tracking process; do not rely on a screenshot or phone number sent by the requester; confirm availability with the receiving institution before travelling or making decisions.","Pause and verify the request independently before taking action."],
    ifAffected: ["If you paid a fee, contact your bank promptly and preserve the document, tracking reference, chats and account details; report suspected fake documents to the remittance provider.","Pause and verify the request independently before taking action."],
    prevention: ["Only the remittance provider's independently verified system can confirm a real, available transfer; screenshots and receipts can be forged.","Pause and verify the request independently before taking action."],
    lesson: "Trust, affection, family involvement, photographs, property claims and remittance receipts do not prove identity or ownership. Independently verify every claim and never pay urgent third-party requests or fees to release a promised refund."
  }
];
COACH_SCENARIOS.push(...ROMANCE_SCENARIOS);


const CROSS_BORDER_SCENARIOS: CoachScenario[] = [
  {
    id: "XBR-001", title: "Recognise unexpected overseas inheritance messages", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["A stranger abroad says I have inherited money from a person I do not know","Someone emailed me that a deceased foreign citizen left me an inheritance","A person online says I am entitled to a large inheritance from overseas","I received a message claiming an unknown relative abroad left me money"],
    keywords: ["unexpected inheritance","foreign inheritance","inheritance beneficiary","unknown deceased person"],
    summary: "Unexpected inheritance messages may invent a deceased benefactor, distant relative or unclaimed estate to make a stranger believe a large sum is waiting. The scammer then introduces lawyers, administrators or fees.",
    immediateActions: ["Do not pay a fee or provide identity or banking documents in response to an unsolicited inheritance notice.","Do not open attachments or follow links supplied in the message."],
    steps: ["Ask for the deceased person's full identity, estate jurisdiction and the legal basis for naming you as beneficiary.","Independently locate the relevant probate court, estate registry or law firm; do not use only contact details in the message.","Consult an independent lawyer qualified in the relevant jurisdiction before signing documents or paying costs.","Treat secrecy, urgency and guaranteed large payouts as warning signs."],
    ifAffected: ["If you paid, contact your bank or payment provider immediately and ask about recall or dispute options.","Preserve the message, attachments, sender details, payment instructions and all correspondence; report the account."],
    prevention: ["Be sceptical of inheritances from people you never knew or cannot connect to your family history.","Never pay an unsolicited person to unlock an unverified inheritance."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-002", title: "Detect fake next-of-kin and distant-relative claims", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["A foreign lawyer says my distant relative died and I am the next of kin","Someone claims a rich man abroad with my surname left me his estate","An online contact says we are related and I must claim a foreign estate","They say I was selected as next of kin because we share a family name"],
    keywords: ["next of kin scam","distant relative inheritance","shared surname","foreign estate"],
    summary: "Fraudsters may invent a family connection or exploit a shared surname to claim that the victim is next of kin to a wealthy deceased person. The supposed family link is used to create credibility before requests for documents and fees.",
    immediateActions: ["Do not send passport scans, birth certificates, family records or money until the claim is independently verified.","Do not rely on a shared surname, family tree screenshot or online contact's story."],
    steps: ["Ask for verifiable details of the deceased and the estate, including the jurisdiction and probate reference.","Check family relationships with relatives through known contact channels, without sharing sensitive records widely.","Verify the estate case with the relevant court or registry using independently sourced contact information.","Get advice from an independent lawyer rather than the lawyer introduced by the claimant."],
    ifAffected: ["If personal records were shared, contact the issuing authority where appropriate and monitor for identity misuse.","If money was sent, contact the bank promptly and preserve all records and communications."],
    prevention: ["Discuss unexpected family inheritance claims with trusted relatives before acting.","Keep birth, identity and family documents private and share them only when there is a verified legal need."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-003", title: "Spot advance fees for releasing a supposed inheritance", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["They say I must pay probate and clearance charges before receiving my inheritance","The inheritance agent wants money for tax before releasing my foreign funds","A lawyer says I need to pay a certificate fee to unlock my estate money","They keep asking for another fee before the inheritance can be transferred"],
    keywords: ["inheritance release fee","probate fee scam","estate clearance","tax before inheritance"],
    summary: "A fake inheritance may develop into repeated advance-fee demands labelled probate, tax, certificate, anti-money-laundering clearance or transfer charges. A new fee after each payment is a strong warning sign.",
    immediateActions: ["Stop payments until an independent professional verifies the estate, fee basis and recipient.","Do not borrow money or pay a supposed tax or clearance fee to a personal account."],
    steps: ["Ask for the exact legal basis, official invoice, receiving institution and estate reference for every claimed charge.","Verify taxes and court fees directly with the relevant authority using independently found contact details.","Have an independent lawyer review the documents and payment route.","Do not accept a promise that one final fee will guarantee release."],
    ifAffected: ["Contact your bank or payment provider promptly about payments already made.","Keep a timeline of every fee, beneficiary account, receipt and new explanation; report suspected fraud."],
    prevention: ["Treat repeated or escalating fees as a reason to stop and investigate.","Never assume an official-looking receipt proves that a government charge is genuine."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-004", title: "Recognise fake overseas investment invitations", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["Someone abroad promises guaranteed high returns if I invest with him","An online friend says he can put my money into a foreign investment scheme","A person I met online guarantees I will double my money through an overseas deal","They say I must send money abroad to join a private investment opportunity"],
    keywords: ["overseas investment scam","guaranteed returns","foreign investment","private investment invitation"],
    summary: "A scammer may use an overseas identity, wealth claims or a personal relationship to sell an investment with unrealistic or guaranteed returns. Fake dashboards and statements can make fabricated profits appear real.",
    immediateActions: ["Do not transfer funds or share wallet keys, banking credentials or identity documents.","Do not make decisions based on screenshots of profits or pressure to join quickly."],
    steps: ["Identify the exact legal entity, jurisdiction, product, custody arrangement and regulator.","Check authorisation directly with the relevant financial regulator using its official website, not links sent by the promoter.","Understand how returns are generated, how withdrawals work and what losses are possible.","Seek independent financial and legal advice before committing funds; avoid sending money to personal accounts."],
    ifAffected: ["Contact your bank or exchange immediately if funds were transferred and ask about fraud reporting or recovery options.","Preserve wallet addresses, transaction IDs, chats, platform URLs and account statements; beware of recovery-fee scams."],
    prevention: ["No legitimate investment can guarantee high returns without risk.","Never let romance, friendship or a claimed overseas lifestyle replace due diligence."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-005", title: "Identify romance-linked investment platform manipulation", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["My online boyfriend wants me to invest on a trading app he introduced","A woman I met online shows profits and says I should copy her crypto trades","My long-distance partner says we should invest together on his private platform","Someone I am dating online helps me make profits but says I must deposit more to withdraw"],
    keywords: ["romance investment scam","pig butchering","fake trading platform","relationship crypto investment"],
    summary: "A person who builds a romantic or social relationship may gradually introduce a fake trading or cryptocurrency platform, show fabricated gains and encourage larger deposits. Small early withdrawals may be used to build confidence before funds are blocked.",
    immediateActions: ["Stop deposits and do not pay extra tax, verification or liquidity fees to withdraw displayed profits.","Do not install remote-access software or share exchange credentials at the other person's request."],
    steps: ["Check whether the platform is registered and independently reviewed by recognised regulators; a polished website is not proof.","Test no further transactions and do not trust profits displayed only inside the platform.","Verify any claimed withdrawal independently with your bank or exchange.","Discuss the situation with a trusted person who is not connected to the promoter."],
    ifAffected: ["Contact your bank, card provider or crypto exchange immediately with transaction details.","Preserve platform URLs, wallet addresses, chat history, screenshots and transaction hashes; report impersonation and fraud.","Ignore anyone promising guaranteed recovery in exchange for an upfront fee."],
    prevention: ["Do not invest through platforms introduced by online romantic contacts without independent due diligence.","Be wary of coached trades, guaranteed returns and escalating deposits to unlock withdrawals."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-006", title: "Detect fake overseas travel sponsorship offers", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["My online partner says he will sponsor my trip abroad but I must pay processing fees","A stranger abroad promises to bring me overseas if I send money for sponsorship","Someone says a foreign company will sponsor my travel but I must pay an agent first","My online boyfriend says he has arranged my trip but needs money for travel documents"],
    keywords: ["travel sponsorship scam","overseas sponsor","travel processing fee","fake sponsor"],
    summary: "A fraudster may promise to sponsor travel, relocation or a visit abroad, then demand money for invitation letters, sponsorship registration, documentation or an agent. The sponsor, job or invitation may be fictitious.",
    immediateActions: ["Do not pay the promoter or agent before independently verifying the sponsor and application route.","Do not send passport scans or sensitive personal data through unverified chats."],
    steps: ["Verify the sponsor or host organisation through contact details independently obtained from its official website or registry.","Check visa and sponsorship requirements directly with the destination country's official immigration or embassy channels.","Confirm whether the sponsor is legally permitted and financially responsible for the claimed sponsorship.","Use an independently selected, appropriately authorised adviser if professional assistance is needed."],
    ifAffected: ["If passport or identity data was shared, seek guidance from the issuing authority and monitor for misuse.","If money was sent, contact your bank promptly and retain messages, receipts and agent details."],
    prevention: ["Do not confuse an invitation letter or screenshot with an approved visa or travel entitlement.","Be cautious of guaranteed visas, rushed deadlines and sponsors who require secret payments."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-007", title: "Recognise fake visa, embassy and immigration processing agents", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["An agent on WhatsApp says he can guarantee my visa if I pay him","Someone claims to work at an embassy and wants a processing fee to his account","A travel agent sent me a fake visa approval letter and asks for more money","They say an immigration officer can fast-track my visa for cash"],
    keywords: ["fake visa agent","embassy impersonation","immigration officer scam","guaranteed visa"],
    summary: "Scammers impersonate visa agents, embassy staff or immigration officers and promise guaranteed approval or special access. They may use forged letters, badges and appointment documents to demand payment.",
    immediateActions: ["Do not pay an individual claiming to be an official or send money to a personal account.","Do not rely on visa approval letters or appointment links received only through messaging apps."],
    steps: ["Find visa requirements and fee schedules on the destination government's official immigration or embassy website.","Verify any licensed adviser or travel agent through the relevant official register.","Contact the embassy or visa application centre using independently sourced details to check appointments and document status.","Pay official fees only through the official payment route stated by the relevant authority."],
    ifAffected: ["Contact your bank if you paid and preserve receipts, phone numbers, documents and messages.","If a passport or identity document is held by an agent, contact the issuing authority and appropriate local authorities for guidance."],
    prevention: ["No private agent can guarantee a visa decision made by immigration authorities.","Treat claims of insider access, bribery or guaranteed approval as serious warning signs."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-008", title: "Spot fake flight ticket and travel clearance payment demands", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["They sent me a flight booking but say I must pay a clearance fee before boarding","My sponsor says I need to pay airport security charges to release my ticket","An online partner says the airline needs extra money to validate my free ticket","A travel agent wants another payment for exit clearance after I bought my ticket"],
    keywords: ["fake flight ticket","airport clearance fee","ticket validation scam","travel release fee"],
    summary: "A fraudster may send a fabricated itinerary or booking screenshot and invent airline, airport, security or exit-clearance fees. Airline and airport charges should be verifiable directly with the carrier or relevant authority.",
    immediateActions: ["Do not pay extra fees to the person who sent the itinerary.","Do not assume a booking screenshot or PDF means a ticket has been issued."],
    steps: ["Check the booking reference directly with the airline using its official website or contact details.","Confirm the ticket status, passenger name, route and payment directly with the airline or authorised issuing agent.","Verify any claimed airport or government charge with the relevant official authority.","Do not share booking codes publicly because they may expose travel details."],
    ifAffected: ["Contact your bank or card provider about any suspicious payment.","Preserve the itinerary, booking reference, payment records and communications; report fraudulent agents."],
    prevention: ["Confirm ticket issuance directly with the airline before making onward plans.","Be sceptical of invented clearance, validation or release charges payable to an individual."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-009", title: "Recognise fake overseas parcel and gift customs-fee scams", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["A man abroad says he sent me a gift parcel but customs needs money","Someone says my overseas package is held until I pay import clearance","My online partner sent a parcel and a courier is demanding an urgent release fee","They say a gift box from abroad contains money and I must pay customs first"],
    keywords: ["parcel customs scam","gift parcel fee","courier release fee","fake package"],
    summary: "A scammer may claim to send a valuable gift, cash or personal effects from abroad, then a fake courier or customs contact demands duties, insurance, anti-terror clearance or release fees. The parcel may not exist.",
    immediateActions: ["Do not pay a courier or customs fee using payment details supplied only in the chat.","Do not click tracking links or provide identity documents to an unverified delivery contact."],
    steps: ["Ask for the recognised courier name and tracking number, then check it directly on the courier's official website.","Contact the courier through independently sourced contact details to confirm whether the parcel exists and what charges legally apply.","Verify any customs duty with the relevant official customs authority and use its approved payment channel.","Be especially cautious if the sender says the parcel contains cash, gold or valuables and asks for secrecy."],
    ifAffected: ["If money was sent, contact your bank promptly and preserve all tracking details and messages.","If identity documents or card details were shared, contact the relevant issuer or provider and secure affected accounts."],
    prevention: ["A real parcel should have independently verifiable tracking and a traceable courier record.","Do not pay invented insurance, diplomatic, anti-terror or release fees to private individuals."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-010", title: "Detect fake diplomatic pouch and special courier delivery stories", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["A courier says my partner sent money in a diplomatic bag that needs clearance","Someone says a diplomat is carrying my parcel and I must pay a release certificate","My online friend says cash is inside a diplomatic package and customs needs a fee","They claim a special courier has my foreign currency but I must pay to release it"],
    keywords: ["diplomatic pouch scam","diplomatic bag fee","special courier","cash parcel"],
    summary: "Fraudsters may invoke diplomatic immunity, embassy couriers or special government channels to make a fictitious parcel sound official. Demands for private release payments for a supposed diplomatic bag are a major warning sign.",
    immediateActions: ["Do not send money or identity documents to the courier or supposed official.","Do not travel to meet an unknown courier or visit an unfamiliar location alone."],
    steps: ["Understand that diplomatic bags are governed by official diplomatic procedures and are not a private parcel service for online acquaintances.","Verify any claimed embassy or government involvement directly through official contact channels.","Do not accept photographs of seals, badges or certificates as proof of a legitimate shipment.","Ask your own country's relevant authorities for guidance if someone claims a diplomatic parcel is addressed to you."],
    ifAffected: ["Preserve messages, names, phone numbers, documents and payment instructions.","Contact your bank promptly if you paid and report the impersonation to the platform and appropriate authorities."],
    prevention: ["Treat claims that cash or valuables are hidden in diplomatic luggage as highly suspicious.","Never pay a private person to unlock a supposed diplomatic pouch."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-011", title: "Spot fake overseas salary and allowance release fees", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["My online partner says his salary abroad is blocked until I pay a release fee","A foreign worker says I must pay tax before his allowance can be sent to me","Someone claims an overseas employer needs me to pay a certificate fee to release wages","My friend abroad says his company cannot pay him until I send money for clearance"],
    keywords: ["salary release fee","foreign allowance scam","blocked overseas wages","release certificate"],
    summary: "A scammer may claim that salary, military allowance, contract earnings or benefits are waiting abroad but cannot be released until the victim pays a tax, certificate, account activation or clearance fee. The claimed funds and employer may be fictitious.",
    immediateActions: ["Do not pay a fee to release another person's salary or allowance.","Do not provide your bank account to receive and forward unexplained funds."],
    steps: ["Ask the alleged worker to resolve payroll issues directly with their employer and bank.","Verify the employer independently through official company channels and do not use contacts supplied only by the requester.","Check any claimed tax or statutory deduction with the relevant authority; personal payments to an intermediary are not proof of compliance.","Never agree to move funds through your account for someone you have not independently verified."],
    ifAffected: ["If you paid, contact your bank immediately and preserve the request, beneficiary and transaction details.","If you received or forwarded funds, stop further transfers and explain the circumstances honestly to your bank."],
    prevention: ["Employers normally handle employee payroll and statutory deductions through established processes.","Do not pay to unlock another person's wages, allowance or contract money."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-012", title: "Recognise fake international bank transfer tax and clearance demands", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["They say an overseas transfer is waiting but I must pay a tax before it enters my account","A foreign bank officer wants a clearance fee to release money sent to me","Someone sent a transfer receipt and says I must pay anti money laundering charges to receive it","My online partner says the bank needs a beneficiary activation fee before sending his money"],
    keywords: ["international transfer release fee","fake bank officer","beneficiary activation fee","transfer tax scam"],
    summary: "A scammer may fabricate an international transfer and impersonate a bank officer, compliance department or intermediary to demand tax, anti-money-laundering clearance or beneficiary activation fees. Genuine transfer fees and taxes must be confirmed with the financial institution and relevant authority, not paid to a stranger.",
    immediateActions: ["Do not pay a supposed bank officer or intermediary based on a chat or receipt screenshot.","Contact your own bank using the number on your card or its official website."],
    steps: ["Ask your bank whether any incoming transfer actually exists and whether action is required from you.","Verify fees directly with the bank or licensed remittance provider through independently sourced channels.","Do not share OTPs, PINs, online banking passwords or remote access with anyone claiming to release funds.","Do not rely on emailed transfer confirmations or forged bank letters."],
    ifAffected: ["If you paid or disclosed credentials, contact your bank's fraud team immediately and secure your account.","Preserve receipts, reference numbers, messages, email headers and account details; report impersonation."],
    prevention: ["An incoming transfer screenshot is not proof that funds have cleared or are available.","Never pay a stranger to activate your bank account or unlock an unverified transfer."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  },
  {
    id: "XBR-013", title: "Verify fiancé and marriage-related visa or relocation agents", category: "cross-border",
    platforms: ["Email", "WhatsApp", "Social media", "Online remittance and travel services"], threat: "cross-border advance-fee and impersonation fraud", risk: "high",
    phrases: ["My online fiancé says I must pay an agent to process our marriage visa","Someone promises a spouse visa if I send money for a marriage certificate abroad","My long distance partner says his immigration lawyer needs a fee before I can join him","An agent says he can arrange a foreign marriage and residency papers for payment"],
    keywords: ["fiancé visa scam","marriage visa agent","spouse visa processing","relocation marriage fraud"],
    summary: "A person may use a promise of marriage or relocation to introduce a supposed immigration lawyer or marriage agent who demands fees for certificates, interviews or guaranteed residency. The relationship and agent may both be fabricated.",
    immediateActions: ["Do not pay an agent or sign documents before verifying the partner, legal process and professional.","Do not send original identity documents or intimate material as proof of commitment."],
    steps: ["Check the destination country's spouse or fiancé visa requirements directly with its official immigration authority.","Verify any lawyer or adviser independently and confirm their authority to practise in the relevant jurisdiction.","Confirm that the relationship and marriage documents meet the actual legal requirements; do not fabricate evidence.","Seek independent legal advice and keep control of your own application account and documents."],
    ifAffected: ["If identity documents were misused, contact the issuing authority and relevant immigration service for guidance.","If money was paid, contact your bank and preserve the agent's details, contracts and communications."],
    prevention: ["No agent can guarantee a visa or residency decision.","Do not let pressure to prove love or commitment override independent legal and financial checks."],
    lesson: "Verify the person, organisation, legal process and payment directly through independently sourced official channels. Never pay an unverified fee to unlock an inheritance, investment, trip, parcel, salary or international transfer."
  }
];
COACH_SCENARIOS.push(...CROSS_BORDER_SCENARIOS);


const PERSONA_FRAUD_SCENARIOS: CoachScenario[] = [
  {
    id: "PERS-001", title: "Verify people claiming to be deployed military personnel", category: "persona-fraud",
    platforms: ["Social media", "Dating apps", "WhatsApp", "Email"], threat: "military-personnel impersonation", risk: "high",
    phrases: ["An online soldier says he is deployed overseas and wants a relationship", "A military man abroad says he cannot video call because of deployment rules", "Someone using a soldier's uniform photo is asking me for money", "A person claiming to be in the army says he needs help from someone back home"],
    keywords: ["fake soldier", "deployed military romance", "military uniform profile", "army officer online"],
    summary: "A fraudster may copy a service member's photographs and invent a deployment story to build trust, explain limited contact or later request money. A uniform or service story does not establish identity.",
    immediateActions: ["Do not send money, gift cards, cryptocurrency, identity documents or account credentials.", "Do not pay for leave, a phone, a parcel, a mission clearance or permission to communicate."],
    steps: ["Ask for no sensitive information and do not rely on military ID images sent in chat.", "Verify any claimed identity through independently found official channels; do not use contact details supplied by the profile.", "Reverse-check profile photographs where possible and look for copied images or inconsistent histories.", "Treat claims that official military rules require a private payment as a warning sign."],
    ifAffected: ["Stop payments and preserve profile links, messages, phone numbers and receipts.", "Contact your bank or payment provider immediately if money was sent and report the account to the platform."],
    prevention: ["A genuine service member does not need an online stranger to pay personal leave or communication fees.", "Do not let a long-distance relationship replace independent identity checks."],
    lesson: "Verify claimed professional identities independently. Uniforms, titles, photographs and official-looking documents can be copied or fabricated."
  },
  {
    id: "PERS-002", title: "Spot fake overseas doctors and medical workers", category: "persona-fraud",
    platforms: ["Social media", "Dating apps", "WhatsApp", "Email"], threat: "medical-professional impersonation", risk: "high",
    phrases: ["A doctor working abroad says he needs me to pay for his hospital release", "Someone says she is a foreign nurse and needs money for an emergency", "My online doctor friend says hospital rules prevent him from accessing his salary", "A doctor I met online asks me to pay for medical clearance before he can travel"],
    keywords: ["fake doctor abroad", "overseas nurse scam", "hospital release fee", "medical worker impersonation"],
    summary: "A scammer may pose as a doctor, nurse or health worker overseas and use hospital emergencies, restricted access or unpaid wages to request money. The professional identity and emergency may be invented.",
    immediateActions: ["Do not pay hospital, release, clearance or travel fees for an unverified online contact.", "Do not send medical records, identity documents or banking credentials."],
    steps: ["Verify the person's claimed workplace through contact details independently sourced from the institution.", "Check professional registration with the relevant official regulator where appropriate.", "Contact the hospital using its published switchboard, not a number supplied in chat.", "Do not treat photographs in medical clothing or copied certificates as proof."],
    ifAffected: ["Stop contact and preserve messages, documents and payment details.", "Contact your bank promptly if you transferred money; report impersonation to the platform."],
    prevention: ["Real medical emergencies should be confirmed directly with the institution or family through independent channels.", "Do not pay a stranger's personal account to release a patient or worker."],
    lesson: "A professional title is a claim, not proof. Independently verify the person, institution and payment request."
  },
  {
    id: "PERS-003", title: "Check claims from overseas engineers and project contractors", category: "persona-fraud",
    platforms: ["Social media", "WhatsApp", "Email", "Professional networks"], threat: "engineering-contractor impersonation", risk: "high",
    phrases: ["An engineer on an overseas project says he needs money for site clearance", "Someone claiming to be an oil rig engineer asks me to pay for his work permit", "A foreign construction engineer says his company cannot release his wages", "An online contractor says I must pay a fee before he can leave a project site"],
    keywords: ["fake engineer", "overseas project worker", "rig engineer fee", "contractor impersonation"],
    summary: "A fraudster may claim to work on a remote construction, energy or engineering project and invent site restrictions, unpaid wages or emergency expenses to obtain money.",
    immediateActions: ["Do not pay site-release, work-permit, safety-certificate or salary-clearance fees for the contact.", "Do not receive or forward unexplained funds on their behalf."],
    steps: ["Verify the employer and project using official company contact information found independently.", "Ask the company to confirm the person's role through its formal public channels.", "Check professional credentials with the relevant regulator if the claimed role requires registration.", "Treat project photos, hard hats and access badges as unverified evidence."],
    ifAffected: ["Preserve messages, company names, documents and payment details.", "Contact your bank promptly if you paid and report the impersonating profile."],
    prevention: ["A real employer should handle staff payroll, site access and work permits through formal processes.", "Do not let technical jargon or impressive project photographs replace verification."],
    lesson: "Confirm employment and project claims with the organisation through independently sourced channels before acting."
  },
  {
    id: "PERS-004", title: "Recognise fake aid workers and humanitarian staff", category: "persona-fraud",
    platforms: ["Social media", "WhatsApp", "Email", "Donation platforms"], threat: "humanitarian-worker impersonation", risk: "high",
    phrases: ["A UN aid worker abroad says I must pay to receive humanitarian assistance", "Someone claiming to work for an NGO asks me to pay a registration fee", "A relief worker says a donation or grant is waiting after I pay processing", "An online humanitarian officer wants my bank details to release aid"],
    keywords: ["fake aid worker", "NGO staff impersonation", "humanitarian grant fee", "UN officer scam"],
    summary: "Scammers may impersonate aid agencies, charity staff or field workers to collect registration fees, personal data or supposed delivery charges. The organisation's name and logo can be copied.",
    immediateActions: ["Do not pay a fee to unlock aid, a grant or humanitarian supplies based on a private message.", "Do not share passwords, OTPs, PINs or full identity documents."],
    steps: ["Find the organisation's official website and contact it using independently sourced details.", "Check whether the programme and staff role are publicly confirmed by the organisation.", "Use only the organisation's published application and donation channels.", "Report copied logos, profiles and fake fundraising pages to the genuine organisation."],
    ifAffected: ["Contact your bank if you paid and preserve transaction and communication records.", "If you shared identity data, contact the relevant issuing authority and monitor for misuse."],
    prevention: ["Legitimate aid programmes publish eligibility and application procedures through official channels.", "Do not pay an individual to guarantee humanitarian assistance."],
    lesson: "Verify charity and aid claims directly with the named organisation. A logo, badge or sympathetic story is not authentication."
  },
  {
    id: "PERS-005", title: "Verify offshore oil, gas and maritime worker identities", category: "persona-fraud",
    platforms: ["Social media", "Dating apps", "WhatsApp", "Email"], threat: "offshore-worker impersonation", risk: "high",
    phrases: ["A man on an offshore oil rig says he cannot access his bank account", "Someone claiming to be a ship engineer needs money to leave the vessel", "An oil worker abroad says I must pay for helicopter transport from the rig", "A sailor I met online says his employer requires a private emergency payment"],
    keywords: ["offshore worker scam", "oil rig impersonation", "ship worker online", "maritime emergency fee"],
    summary: "A fraudster may pose as an offshore oil worker, seafarer or ship engineer and use limited connectivity, remote locations or employer restrictions to make unverifiable urgent requests.",
    immediateActions: ["Do not pay transport, vessel-release, safety or emergency fees to a private contact.", "Do not accept screenshots or worksite photographs as proof of identity."],
    steps: ["Verify the named employer or vessel operator through independently found official contacts.", "Check claimed maritime credentials with the relevant recognised authority where applicable.", "Ask the organisation to confirm the claimed emergency through its formal channels.", "Do not use links, phone numbers or email addresses supplied only by the requester."],
    ifAffected: ["Stop further payments and preserve the profile, vessel details and messages.", "Contact your bank promptly and report the profile to the platform."],
    prevention: ["Remote work conditions can be real, but they do not validate a private payment demand.", "Do not pay an online acquaintance to secure release from a vessel or worksite."],
    lesson: "Verify the employer, vessel and emergency independently before sending money or personal information."
  },
  {
    id: "PERS-006", title: "Check claims from overseas construction and ship crews", category: "persona-fraud",
    platforms: ["Social media", "WhatsApp", "Email"], threat: "construction and crew impersonation", risk: "high",
    phrases: ["A foreign ship crew member says his contract ends only after I pay a fee", "Someone on a construction project abroad asks me to pay for a travel permit", "A ship worker says the captain is holding his passport until a fee is paid", "An online crew member says he needs money for an emergency flight home"],
    keywords: ["ship crew scam", "construction worker abroad", "contract completion fee", "crew travel fee"],
    summary: "A scammer may invent a construction or maritime job and claim a captain, contractor or employer is withholding travel documents or wages until a private fee is paid.",
    immediateActions: ["Do not pay a supposed captain, agent or employer through a personal account.", "Do not send passport scans or banking credentials to resolve the claimed issue."],
    steps: ["Identify the actual employer, vessel operator or contractor independently.", "Contact the organisation through its published switchboard or official domain.", "Seek guidance from the relevant maritime, labour or consular authority if a genuine worker may be at risk.", "Do not accept a document image as proof that a contract or detention is real."],
    ifAffected: ["Preserve the demand, account details and all documents.", "Contact your bank if you paid and report the profile to the platform."],
    prevention: ["Employment contracts and travel arrangements should be confirmed with the real employer.", "Urgency and claims of withheld documents should trigger independent checks, not payment."],
    lesson: "Verify employment, vessel and travel claims with the responsible organisation or authority using contact details you find yourself."
  },
  {
    id: "PERS-007", title: "Detect people falsely claiming to be diplomats", category: "persona-fraud",
    platforms: ["Social media", "WhatsApp", "Email"], threat: "diplomatic identity impersonation", risk: "high",
    phrases: ["Someone says he is a diplomat abroad and needs me to pay a protocol fee", "An online contact claims to work at an embassy and asks for money", "A person with a diplomatic passport photo wants me to process a private payment", "A supposed embassy official says I must pay to approve a document"],
    keywords: ["fake diplomat", "embassy staff impersonation", "diplomatic passport scam", "protocol fee"],
    summary: "A scammer may use diplomatic titles, copied passport images or embassy terminology to make a private payment request appear official. This is distinct from genuine visa applications handled through formal channels.",
    immediateActions: ["Do not pay protocol, diplomatic clearance or document approval fees to a private individual.", "Do not send passport details or account credentials through an unsolicited chat."],
    steps: ["Find the embassy or foreign ministry's official contact details independently.", "Ask the institution whether the person and claimed process are genuine.", "Check published fee schedules and application routes on official government websites.", "Treat seals, badges and diplomatic passport images sent in chat as unverified."],
    ifAffected: ["Preserve messages and documents and report the impersonation to the genuine institution.", "Contact your bank promptly if you paid."],
    prevention: ["Official diplomatic services use identifiable institutional processes and published channels.", "A title or claimed diplomatic immunity does not justify a private transfer."],
    lesson: "Verify official status and fees directly with the embassy or government institution, never through the claimant's private contact details."
  },
  {
    id: "PERS-008", title: "Verify peacekeepers and private security contractors", category: "persona-fraud",
    platforms: ["Social media", "Dating apps", "WhatsApp", "Email"], threat: "peacekeeper and security-contractor impersonation", risk: "high",
    phrases: ["A peacekeeper deployed abroad says I must pay for his leave", "Someone claiming to be a security contractor needs money to exit a mission", "A UN soldier says a private fee is required before he can visit me", "An online security officer asks me to pay for mission clearance papers"],
    keywords: ["fake peacekeeper", "security contractor scam", "mission leave fee", "deployment clearance"],
    summary: "Fraudsters may impersonate peacekeepers or private security staff and invent leave, mission-exit or clearance charges to obtain money from online contacts.",
    immediateActions: ["Do not pay leave, mission-exit, clearance or travel fees for an unverified person.", "Do not share identity documents or financial credentials."],
    steps: ["Verify the claimed employer or mission through independently sourced official channels.", "Ask the organisation to confirm whether the person and process exist.", "Do not rely on military-style email addresses, certificates or uniform photographs supplied in chat.", "If a genuine safety concern is raised, contact the relevant organisation or authority directly."],
    ifAffected: ["Stop payments, save all evidence and report the profile.", "Contact your bank promptly if money was transferred."],
    prevention: ["A stranger online should not need you to finance official leave or mission administration.", "Pressure to prove affection or loyalty by paying is a warning sign."],
    lesson: "Independently authenticate security and mission claims. Never pay a private requester for supposed official clearance."
  },
  {
    id: "PERS-009", title: "Check identities of journalists and photographers working abroad", category: "persona-fraud",
    platforms: ["Social media", "Professional networks", "WhatsApp", "Email"], threat: "journalist and photographer impersonation", risk: "high",
    phrases: ["A foreign journalist says he needs money to leave a conflict zone", "Someone claiming to be a photographer abroad asks me to pay for equipment release", "An online reporter says customs is holding his camera and needs my help", "A journalist I met online says his employer cannot send him emergency funds"],
    keywords: ["fake journalist abroad", "photographer impersonation", "camera release fee", "reporter emergency scam"],
    summary: "A fraudster may pose as a foreign correspondent or photographer and use conflict-zone, assignment or equipment stories to request emergency money or personal information.",
    immediateActions: ["Do not pay equipment-release, travel or emergency fees to an unverified online contact.", "Do not disclose your banking details or receive funds on their behalf."],
    steps: ["Verify the person's employment or publication through its official website and independently found contact details.", "Check whether the claimed assignment or public reporting history is consistent.", "Contact the publication directly if it is named as the employer.", "Treat press cards, bylines and photographs as evidence to verify, not proof by themselves."],
    ifAffected: ["Preserve the account, messages, publication claims and payment details.", "Contact your bank if you paid and report the profile."],
    prevention: ["A genuine newsroom or employer should confirm staff and assignment matters through formal channels.", "Do not let dramatic conflict-zone stories rush a payment decision."],
    lesson: "Verify media employment and assignment claims with the publication using independently sourced contacts."
  },
  {
    id: "PERS-010", title: "Spot fake humanitarian-worker parcel and customs stories", category: "persona-fraud",
    platforms: ["Social media", "WhatsApp", "Email"], threat: "aid-worker persona and parcel advance-fee fraud", risk: "high",
    phrases: ["An aid worker abroad says he sent me a parcel that customs has detained", "Someone claiming to be a relief worker asks me to pay a courier fee for a gift", "A humanitarian officer says a diplomatic package is waiting for my clearance payment", "My online contact says his work organisation shipped valuables to me and I must pay customs"],
    keywords: ["aid worker parcel scam", "humanitarian package fee", "customs gift scam", "relief worker courier"],
    summary: "A fraudster may combine a humanitarian or aid-worker identity with a parcel story and demand customs, courier or diplomatic release fees. This may overlap with fake parcel schemes but the claimed professional identity is a key manipulation tactic.",
    immediateActions: ["Do not pay a private person or an unverified courier to release a supposed parcel.", "Do not share identity or banking information to prove eligibility."],
    steps: ["Request the courier's independently verifiable tracking number and identify the actual carrier.", "Contact the carrier through its official website or published phone number.", "Verify any customs duty directly with the relevant customs authority and official payment channel.", "Do not accept a diplomatic or NGO label as proof that the parcel exists."],
    ifAffected: ["Save tracking claims, receipts, messages and payment details.", "Contact your bank promptly if you paid and report the account."],
    prevention: ["Confirm the shipment with the named carrier independently before paying any legitimate assessed charge.", "Never pay an online acquaintance to unlock a mysterious package."],
    lesson: "Verify the sender, carrier and any official fee independently. A humanitarian title does not authenticate a parcel."
  },
  {
    id: "PERS-011", title: "Recognise stolen photographs and impersonated professionals", category: "persona-fraud",
    platforms: ["Social media", "Dating apps", "Professional networks", "Messaging apps"], threat: "identity and photograph impersonation", risk: "high",
    phrases: ["Someone is using a real doctor's photos with a different name online", "I found the same soldier's picture on several accounts with different names", "A professional says their photos and identity have been stolen", "The person I chat with has a profile photo that belongs to another worker"],
    keywords: ["stolen professional photos", "fake identity profile", "photo impersonation", "copied doctor soldier picture"],
    summary: "Fraudsters may steal photographs and biographies of real professionals to create convincing profiles. The person pictured may be a real individual who has no connection to the account contacting you.",
    immediateActions: ["Do not accuse or contact the person shown in the photograph based only on the image.", "Do not send money or sensitive data until the account holder's identity is independently confirmed."],
    steps: ["Compare profile history, names, employment claims and public professional records for inconsistencies.", "Use reverse-image search as a clue, not conclusive proof.", "Ask for a live, non-scripted verification that does not expose your own private information.", "Report impersonation to the platform and, where appropriate, alert the genuine person or organisation through official channels."],
    ifAffected: ["Save profile URLs and screenshots with dates before reporting.", "If money or identity data was shared, contact the bank or relevant issuing authority."],
    prevention: ["A genuine photograph proves only that an image exists, not who controls the account.", "Avoid sharing private images or documents as a reciprocal identity test."],
    lesson: "Authenticate the account holder, not merely the person depicted. Stolen photos and copied biographies are common impersonation tools."
  },
  {
    id: "PERS-012", title: "Reject fake emergency evacuation and professional release fees", category: "persona-fraud",
    platforms: ["Social media", "WhatsApp", "Email"], threat: "fabricated professional emergency advance-fee fraud", risk: "high",
    phrases: ["A doctor abroad says he needs money for emergency evacuation from his workplace", "A soldier says his family must pay for emergency leave after an accident", "An engineer claims insurance will pay me back after I fund his evacuation", "Someone says an overseas worker had an accident and I must pay a release fee"],
    keywords: ["emergency evacuation fee", "professional accident scam", "fake emergency leave", "worksite release payment"],
    summary: "A scammer may invent an accident, evacuation or urgent leave involving a supposed professional abroad and pressure contacts to pay a hospital, employer, insurer or agent. The emergency and payment channel may be fabricated.",
    immediateActions: ["Do not transfer money under pressure to an individual or an account supplied in chat.", "Do not pay an alleged insurer, employer or hospital until independently verified."],
    steps: ["Ask for the institution's name and independently locate its official contact details.", "Contact the hospital, employer, insurer or relevant authority directly to confirm the emergency and payment procedure.", "Verify the recipient account belongs to the institution before considering any legitimate charge.", "Do not rely on screenshots, voice notes or forwarded letters as confirmation."],
    ifAffected: ["Contact your bank immediately and request advice on stopping or tracing the payment.", "Preserve all evidence and report the impersonating account."],
    prevention: ["Urgency is not a substitute for verification, even when the story involves an accident.", "Do not accept promises of reimbursement or insurance payout as a reason to send money."],
    lesson: "Verify emergencies and payment instructions with the named institution through independently sourced channels before acting."
  }
];
COACH_SCENARIOS.push(...PERSONA_FRAUD_SCENARIOS);


const COMMUNITY_IMPERSONATION_SCENARIOS: CoachScenario[] = [
  {
    id: "COMM-001", title: "Verify unexpected money requests from religious leaders", category: "community-impersonation",
    platforms: ["WhatsApp", "Social media", "SMS", "Email"], threat: "religious-leader impersonation", risk: "high",
    phrases: ["Someone using my pastor's photo is asking members to send money privately", "A person claiming to be our imam sent me a new account number for donations", "An online message says our religious leader urgently needs me to transfer funds", "A church leader's account is requesting confidential financial help"],
    keywords: ["fake pastor account", "imam impersonation", "religious leader money request", "church account cloned"],
    summary: "A scammer may copy a religious leader's name, photograph or writing style and contact members with a private or urgent payment request. The real leader may have no knowledge of the message.",
    immediateActions: ["Do not transfer money to the new account or number yet.", "Verify the request with the leader or office using a contact method already known to the community."],
    steps: ["Call the established office number or speak to a trusted administrator in person.", "Confirm the exact purpose, amount and authorised payment destination.", "Warn other members through a trusted existing channel if the account is fake.", "Report the impersonating profile to the platform."],
    ifAffected: ["Contact your bank immediately and request help if you transferred money.", "Save the profile link, messages, account details and transaction receipt."],
    prevention: ["Agree on an official, published donation channel and a process for confirming changes.", "Treat urgent private requests and secrecy instructions as warning signs."],
    lesson: "Verify unexpected requests from trusted leaders through a second, previously established channel before sending money or information."
  },
  {
    id: "COMM-002", title: "Spot fake religious charity and benevolence collections", category: "community-impersonation",
    platforms: ["WhatsApp", "Social media", "Donation platforms", "Email"], threat: "religious-charity impersonation", risk: "high",
    phrases: ["A fake church charity page is collecting donations in the pastor's name", "Someone says they are collecting zakat for our mosque but gives a personal account", "An online ministry is asking me to donate to a relief project I cannot verify", "A person claims to represent our fellowship and requests emergency offerings"],
    keywords: ["fake church charity", "zakat collection scam", "ministry donation fraud", "religious relief fundraiser"],
    summary: "Fraudsters may exploit religious generosity by inventing a charity, copying a ministry's identity or diverting legitimate collections into personal accounts.",
    immediateActions: ["Pause the donation until the organisation and collection channel are confirmed.", "Do not share banking credentials, OTPs or card PINs with a fundraiser."],
    steps: ["Contact the named religious organisation using details from its established publications or official website.", "Confirm that the project, beneficiary and account are authorised.", "Ask for transparent information about how funds will be used.", "Use the organisation's verified payment channel rather than a link sent by an unknown collector."],
    ifAffected: ["Contact your bank or payment provider promptly if you paid.", "Preserve the fundraiser's page, messages, account details and receipts; alert the genuine organisation."],
    prevention: ["Keep a known list of authorised donation channels.", "A familiar logo, scripture quotation or religious title does not prove a fundraiser is genuine."],
    lesson: "Generosity should be paired with verification. Confirm the organisation, beneficiary and payment destination independently."
  },
  {
    id: "COMM-003", title: "Authenticate traditional rulers and community elders online", category: "community-impersonation",
    platforms: ["WhatsApp", "Social media", "SMS", "Email"], threat: "traditional-authority impersonation", risk: "high",
    phrases: ["Someone using our traditional ruler's name says I must pay a community fee", "A person claims to be a chief and asks me to send money for a palace matter", "An online account pretending to be an elder is requesting my personal details", "A supposed community leader sent new bank details for a village levy"],
    keywords: ["fake traditional ruler", "chief impersonation", "palace payment scam", "community elder fake account"],
    summary: "A fraudster may impersonate a traditional ruler, chief, elder or palace representative to make a private demand appear authoritative and difficult to question.",
    immediateActions: ["Do not pay or disclose personal information based only on the message.", "Confirm the request with the palace secretary or a recognised community office using a known contact."],
    steps: ["Check the request with more than one trusted community representative.", "Confirm the purpose, approved amount and official collection method.", "Do not rely on a profile photograph, title, voice note or forwarded letter alone.", "Warn the community through its established communication channel if impersonation is confirmed."],
    ifAffected: ["Contact your bank if money was sent and retain all evidence.", "Report the account to the platform and notify the genuine community office."],
    prevention: ["Publish official levy and donation procedures through trusted community channels.", "Allow members to verify unusual requests without pressure or intimidation."],
    lesson: "Respect for community institutions does not remove the need to authenticate payment requests and official instructions."
  },
  {
    id: "COMM-004", title: "Detect fake community association executives", category: "community-impersonation",
    platforms: ["WhatsApp groups", "Facebook", "SMS", "Email"], threat: "community-association impersonation", risk: "high",
    phrases: ["Someone pretending to be our town union chairman is collecting dues", "A person pretending to be our town union chairman is collecting dues", "A fake association secretary sent members a new account number", "An account claiming to be our landlord association executive wants an urgent levy", "A person says the community committee changed its payment instructions"],
    keywords: ["fake town union chairman", "association dues scam", "community levy account change", "fake secretary"],
    summary: "Scammers may impersonate association executives or committee members and announce new dues, levies, penalties or account details without authorisation.",
    immediateActions: ["Do not pay the newly supplied account until the executive confirms it.", "Do not post identity documents or member records in response to the message."],
    steps: ["Contact the chairperson or treasurer through a previously verified number.", "Confirm the decision in an established meeting record or official association notice.", "Verify the beneficiary name before payment.", "Ask administrators to remove impersonators and publish a correction."],
    ifAffected: ["Contact your bank quickly if you paid and preserve the message and transaction receipt.", "Notify the association so other members can be warned."],
    prevention: ["Use a consistent, documented payment process with dual approval for account changes.", "Never treat an unfamiliar group-admin announcement as sufficient authorisation."],
    lesson: "Confirm dues, levies and account changes with the genuine association executives through established channels."
  },
  {
    id: "COMM-005", title: "Verify funeral, condolence and bereavement fundraising appeals", category: "community-impersonation",
    platforms: ["WhatsApp", "Social media", "SMS", "Crowdfunding platforms"], threat: "bereavement fundraising impersonation", risk: "high",
    phrases: ["Someone is collecting funeral donations using a family's name without permission", "A message says a community member died and asks me to pay into a personal account", "A fake relative is requesting condolence money in a group chat", "A funeral contribution link appeared but the family has not confirmed it"],
    keywords: ["fake funeral donation", "bereavement scam", "condolence contribution fraud", "fake family fundraiser"],
    summary: "Scammers may exploit sympathy after a death or emergency by impersonating relatives, family representatives or community organisers and diverting contributions.",
    immediateActions: ["Verify the news and fundraiser with a known family contact before contributing.", "Do not forward unconfirmed death announcements or payment links."],
    steps: ["Contact a relative or recognised family representative using a number already saved.", "Confirm who is authorised to coordinate contributions and the correct beneficiary account.", "Check crowdfunding pages against the family's own announcement.", "Avoid sharing private family details or identity documents with unknown organisers."],
    ifAffected: ["Contact your bank or payment provider promptly if you paid.", "Preserve the link, profile, messages and receipt and alert the family."],
    prevention: ["Families and community groups should publish one clearly authorised contribution channel.", "Emotional urgency is a reason to verify carefully, not to skip checks."],
    lesson: "Confirm bereavement news and authorised fundraising arrangements directly with the family before donating."
  },
  {
    id: "COMM-006", title: "Identify fake scholarship and education sponsorship announcements from community leaders", category: "community-impersonation",
    platforms: ["WhatsApp", "Facebook", "SMS", "Email"], threat: "community scholarship impersonation", risk: "high",
    phrases: ["A fake town union chairman says students must pay to register for a scholarship", "Someone claims our chief is sponsoring students but asks for an application fee", "A community leader's name is being used to collect money for a bursary", "An online announcement promises a local scholarship after I submit my bank details"],
    keywords: ["fake community scholarship", "bursary registration fee", "chief scholarship scam", "town union education grant"],
    summary: "A fraudster may borrow the name of a respected community figure to advertise a false scholarship, collect application fees or harvest students' personal and banking information.",
    immediateActions: ["Do not pay an unverified registration or award-release fee.", "Do not submit passwords, OTPs or full banking credentials."],
    steps: ["Confirm the scholarship with the named community office or sponsor through independently sourced contacts.", "Check eligibility, deadlines and application steps in an official announcement.", "Verify the application website before uploading identity or school records.", "Ask whether any legitimate fee exists and obtain written confirmation from the actual sponsor."],
    ifAffected: ["Contact your bank if financial credentials or money were exposed.", "If identity documents were shared, contact the relevant issuing authority and monitor for misuse."],
    prevention: ["Publish scholarship announcements through official community channels.", "A leader's name or photograph on a flyer is not proof of sponsorship."],
    lesson: "Verify scholarship sponsors and application routes independently; never pay an unverified fee to secure an award."
  },
  {
    id: "COMM-007", title: "Recognise fake community food and emergency relief distribution", category: "community-impersonation",
    platforms: ["WhatsApp", "Facebook", "SMS", "Online forms"], threat: "community-relief impersonation", risk: "high",
    phrases: ["A fake community chairman says I must pay to register for free food support", "Someone claims to distribute relief materials for our town and wants my bank details", "A message says I have been selected for aid if I pay a delivery fee", "An online form using our community leader's name asks for my BVN to receive relief"],
    keywords: ["fake relief distribution", "food aid registration scam", "community palliative fee", "BVN relief grant"],
    summary: "Scammers may impersonate community officials to advertise food, cash or emergency relief, then demand registration or delivery payments or collect sensitive information.",
    immediateActions: ["Do not pay to claim an unverified relief benefit.", "Never provide your PIN, password, OTP or banking login; question requests for BVN or identity data."],
    steps: ["Confirm the programme with the named community office or distributing organisation.", "Ask for the official eligibility and distribution process.", "Verify forms and websites independently before submitting personal information.", "Do not use links from unsolicited messages when an official source can be located separately."],
    ifAffected: ["Contact your bank if credentials or financial information were disclosed.", "Preserve the form URL, messages and payment details and alert the genuine organisers."],
    prevention: ["Legitimate relief programmes should identify the responsible organisation and explain data use.", "Do not let scarcity or urgency pressure you into paying an unknown person."],
    lesson: "Verify the organiser, eligibility and data-collection process before applying for community assistance."
  },
  {
    id: "COMM-008", title: "Spot fake charity founders and community project representatives", category: "community-impersonation",
    platforms: ["Social media", "WhatsApp", "Email", "Crowdfunding platforms"], threat: "charity-founder impersonation", risk: "high",
    phrases: ["Someone is using a charity founder's name to ask donors for money privately", "A fake community foundation director wants donations sent to a personal wallet", "An account claims to represent a local NGO but the real founder denies it", "A person says they are collecting project funds on behalf of a foundation"],
    keywords: ["fake charity founder", "foundation director impersonation", "NGO donation diverted", "charity representative scam"],
    summary: "Fraudsters may impersonate a charity founder, project director or local foundation representative to divert donations or collect donor information outside the organisation's approved process.",
    immediateActions: ["Pause the donation and contact the foundation through its established public channel.", "Do not send donor lists, identity documents or account access to an unverified representative."],
    steps: ["Check the organisation's official website and public contact details independently.", "Ask the organisation to confirm the fundraiser, project and authorised beneficiary account.", "Where relevant, verify registration or governance information through the appropriate official registry.", "Use documented donation channels and request a receipt issued by the organisation."],
    ifAffected: ["Contact your bank or payment provider promptly if you paid.", "Notify the genuine foundation and preserve the impersonating account and payment evidence."],
    prevention: ["Foundations should publish authorised representatives and payment channels.", "Do not assume a familiar founder's name makes a new wallet or bank account legitimate."],
    lesson: "Authenticate the representative and donation destination with the real organisation before contributing."
  },
  {
    id: "COMM-009", title: "Verify local government and community programme representatives", category: "community-impersonation",
    platforms: ["WhatsApp", "SMS", "Social media", "Email"], threat: "local programme-official impersonation", risk: "high",
    phrases: ["Someone claims to be a local government official and asks me to pay to join a community programme", "A fake council representative says I must pay a processing fee for a public benefit", "An account using a councillor's photo asks residents for identity documents", "A person says they are registering households for a government project through WhatsApp"],
    keywords: ["fake local government official", "council programme fee", "public benefit registration scam", "councillor impersonation"],
    summary: "Scammers may impersonate local officials or programme coordinators to collect fees, identity data or political and financial information under the appearance of an official community exercise.",
    immediateActions: ["Do not pay or submit sensitive information until the programme is confirmed.", "Do not share OTPs, passwords or banking PINs with anyone claiming to register residents."],
    steps: ["Contact the relevant local government office using contact details independently obtained.", "Check whether the programme is publicly announced by the responsible agency.", "Verify the exact form, eligibility rules and any lawful fee directly with the office.", "Report copied official photographs or false notices to the institution."],
    ifAffected: ["Contact your bank if you paid or disclosed credentials.", "Preserve the message, form and profile and notify the genuine public office."],
    prevention: ["Public programmes should be traceable to a responsible agency and published process.", "A government logo or official-looking letterhead can be copied."],
    lesson: "Confirm public programmes and representatives directly with the responsible government office before paying or sharing data."
  },
  {
    id: "COMM-010", title: "Detect fake community security and neighbourhood-watch levies", category: "community-impersonation",
    platforms: ["WhatsApp groups", "SMS", "Social media", "Email"], threat: "neighbourhood-security committee impersonation", risk: "high",
    phrases: ["Someone pretending to be our vigilante coordinator is collecting security money", "A fake neighbourhood watch chairman sent a new account for monthly dues", "A person says residents must pay a security clearance fee to avoid trouble", "An unknown account is collecting money in the name of our community security team"],
    keywords: ["fake vigilante levy", "neighbourhood watch scam", "community security dues", "security committee impersonation"],
    summary: "A fraudster may impersonate a neighbourhood-watch coordinator or security committee to collect unauthorised levies, threaten residents or obtain personal details.",
    immediateActions: ["Do not pay an unverified account or respond to threats with money.", "If there is an immediate safety concern, contact the appropriate emergency service or trusted local authority."],
    steps: ["Confirm the levy with recognised community executives through an established contact.", "Ask for the written authorisation, purpose and approved payment process.", "Do not share household schedules, access codes or security arrangements with an unknown collector.", "Report threats or impersonation to the platform and appropriate authorities."],
    ifAffected: ["Preserve threats, account details and payment receipts.", "Contact your bank if you paid and seek help from appropriate local authorities if threatened."],
    prevention: ["Community security contributions should have transparent authorisation and accounting.", "No online collector should use intimidation to bypass verification."],
    lesson: "Verify community security requests through recognised leadership and protect sensitive household information."
  },
  {
    id: "COMM-011", title: "Recognise cloned community group administrators", category: "community-impersonation",
    platforms: ["WhatsApp", "Telegram", "Facebook groups"], threat: "community group-admin impersonation", risk: "high",
    phrases: ["Someone copied our WhatsApp group admin's profile and is messaging members privately", "A fake Telegram moderator says I must verify my account through a link", "A person claiming to be our town group administrator wants my OTP", "An unknown admin account is sending members a payment link"],
    keywords: ["fake group admin", "cloned moderator", "community admin OTP", "group administrator impersonation"],
    summary: "Scammers may copy an administrator's name and photo, then privately message members with malicious links, verification-code requests or fake payment instructions.",
    immediateActions: ["Do not share any OTP, password or recovery code.", "Verify the message with the real administrator through the existing group or another known channel."],
    steps: ["Check the group's actual administrator list using the app's built-in controls.", "Ask an established admin to confirm whether the private message is genuine.", "Do not sign in through links sent by the alleged moderator.", "Report and remove the cloned account through platform controls where possible."],
    ifAffected: ["If you shared a code, secure the affected account immediately and review active sessions.", "If you paid, contact your bank and preserve the impersonating profile and messages."],
    prevention: ["Admins should announce official account changes in the existing group.", "Never use a verification code to prove group membership to someone in a private chat."],
    lesson: "Authenticate group administrators inside the established group and never disclose account verification codes."
  },
  {
    id: "COMM-012", title: "Verify voice notes and deepfake messages from trusted community figures", category: "community-impersonation",
    platforms: ["WhatsApp", "Telegram", "Social media", "Phone calls"], threat: "synthetic voice and trusted-person impersonation", risk: "high",
    phrases: ["A voice note sounds exactly like our pastor asking for an urgent transfer", "Someone sent an audio message that sounds like our chairman requesting money", "A community elder called using a familiar voice but asked me to keep the payment secret", "A video of our leader announces a new account but the instruction seems unusual"],
    keywords: ["fake pastor voice note", "deepfake community leader", "cloned chairman voice", "AI voice payment scam"],
    summary: "A scammer may use edited audio, voice cloning or manipulated video to imitate a trusted leader and make urgent payment or information requests seem authentic.",
    immediateActions: ["Do not transfer money or disclose information based on the audio or video alone.", "Call the person back using a saved number or confirm in person with another trusted representative."],
    steps: ["Use a pre-agreed verification phrase or callback procedure for unusual requests.", "Confirm the amount, purpose and beneficiary through a separate established channel.", "Ask other authorised leaders to verify any new payment instructions.", "Report manipulated media to the platform and alert the genuine person."],
    ifAffected: ["Contact your bank promptly if you transferred money.", "Preserve the original audio or video, sender details, message link and transaction record."],
    prevention: ["Agree in advance that voice notes never authorise urgent account changes or large transfers on their own.", "Treat secrecy, urgency and refusal to accept a callback as warning signs."],
    lesson: "A familiar voice or face is not sufficient authentication. Verify unusual instructions through a separate trusted channel."
  }
];
COACH_SCENARIOS.push(...COMMUNITY_IMPERSONATION_SCENARIOS);


function normalise(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

const MATCH_STOP_WORDS = new Set([
  "about", "after", "again", "also", "and", "are", "because", "been", "before", "being",
  "but", "can", "could", "from", "have", "into", "just", "like", "made", "make", "many",
  "might", "more", "most", "much", "need", "not", "now", "onto", "only", "other", "our",
  "out", "over", "same", "said", "says", "send", "sent", "should", "some", "someone",
  "something", "than", "that", "their", "them", "then", "there", "these", "they", "this",
  "those", "through", "under", "until", "very", "want", "wants", "what", "when", "where",
  "which", "while", "will", "with", "would", "your", "you", "mine", "myself", "someone",
]);

export type CoachScenarioMatch = {
  scenario: CoachScenario;
  score: number;
  matchedTerms: string[];
  matchedPhrases: string[];
};

/**
 * Rank scenarios using multiple independent signals. Exact reviewed phrases remain
 * decisive; otherwise, distinct keyword/phrase terms must combine to reach threshold.
 */
export function matchCoachScenarioCandidates(message: string, limit = 3): CoachScenarioMatch[] {
  const query = normalise(message);
  if (query.length < 5) return [];
  const queryTokens = new Set(query.split(" ").filter((token) => token.length >= 3 && !MATCH_STOP_WORDS.has(token)));
  const ranked: CoachScenarioMatch[] = [];

  for (const scenario of COACH_SCENARIOS) {
    const phrases = scenario.phrases.map(normalise).filter((phrase) => phrase.length >= 8);
    const exactPhrases = phrases.filter((phrase) =>
      (" " + query + " ").includes(" " + phrase + " ") || query.includes(phrase),
    );
    const keywords = scenario.keywords.map(normalise).filter(Boolean);
    const exactKeywords = keywords.filter((keyword) =>
      (" " + query + " ").includes(" " + keyword + " "),
    );
    const scenarioTokens = new Set(
      [...scenario.title.split(" "), scenario.threat, ...keywords, ...phrases]
        .flatMap((value) => normalise(value).split(" "))
        .filter((token) => token.length >= 3 && !MATCH_STOP_WORDS.has(token)),
    );
    const matchedTerms = [...queryTokens].filter((token) => scenarioTokens.has(token));
    const matchedPhrases = exactPhrases;
    const overlapScore = matchedTerms.reduce((score, term) => {
      const inKeyword = keywords.some((keyword) => keyword.split(" ").includes(term));
      return score + (inKeyword ? 4 : 2);
    }, 0);
    const score = exactPhrases.length
      ? 100 + Math.max(...exactPhrases.map((phrase) => phrase.length))
      : exactKeywords.length * 14 + overlapScore;

    if (score >= 10 && (exactKeywords.length > 0 || matchedTerms.length >= 3 || exactPhrases.length > 0)) {
      ranked.push({ scenario, score, matchedTerms, matchedPhrases });
    }
  }

  return ranked.sort((a, b) => b.score - a.score || b.matchedTerms.length - a.matchedTerms.length)
    .slice(0, Math.max(1, Math.min(5, limit)));
}

/** Keep single-message matching conservative; multi-message patterns use conversation-context. */
export function matchCoachScenario(message: string): CoachScenario | null {
  const query = normalise(message);
  if (query.length < 5) return null;
  const matches = COACH_SCENARIOS.flatMap((scenario) =>
    scenario.phrases.map((phrase) => ({ scenario, phrase: normalise(phrase) })),
  ).filter(({ phrase }) => phrase.length >= 8 &&
    ((" " + query + " ").includes(" " + phrase + " ") || query.includes(phrase)));
  matches.sort((a, b) => b.phrase.length - a.phrase.length);
  return matches[0]?.scenario ?? null;
}
