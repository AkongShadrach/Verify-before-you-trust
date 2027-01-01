export type CoachScenarioRisk = "low" | "caution" | "high";

export type CoachScenario = {
  id: string;
  title: string;
  category: "messaging" | "sms" | "email";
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


type ExtraScenarioRow = [string, string, CoachScenario["category"], string[], string, CoachScenarioRisk, string[], string, string[], string[], string[], string[], string];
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
 ];
const EXTRA_SCENARIOS: CoachScenario[] = EXTRA_SCENARIO_ROWS.map(([id, title, category, platforms, threat, risk, phrases, summary, immediateActions, steps, ifAffected, prevention, lesson]) => ({ id, title, category, platforms, threat, risk, phrases, keywords: phrases.flatMap((phrase) => phrase.toLowerCase().split(/\\s+/).filter((word) => word.length > 3)), summary, immediateActions, steps, ifAffected, prevention, lesson }));
COACH_SCENARIOS.push(...EXTRA_SCENARIOS);

function normalise(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

/** Match strong, reviewed user-expression variants to one canonical scenario. */
export function matchCoachScenario(message: string): CoachScenario | null {
  const query = normalise(message);
  if (query.length < 5) return null;

  const matches = COACH_SCENARIOS.flatMap((scenario) =>
    scenario.phrases.map((phrase) => ({ scenario, phrase: normalise(phrase) })),
  ).filter(({ phrase }) => phrase.length >= 8 && ((" " + query + " ").includes(" " + phrase + " ") || query.includes(phrase)));

  matches.sort((a, b) => b.phrase.length - a.phrase.length);
  return matches[0]?.scenario ?? null;
}
