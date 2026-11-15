"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Eye, Flag, LockKeyhole, ShieldCheck, Sparkles, Volume2, VolumeX, Zap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import styles from "./episode.module.css";
import generalStyles from "./general-experience.module.css";
import { playGameAmbience, playGameSound, setGameAudioEnabled, stopGameAmbience, unlockGameAudio } from "./general-game-audio";


type EpisodeSetting = { city: string; country: string; context: string; photo?: string; photoCredit?: string };

// Nigerian field settings establish a grounded story world without stereotyping any location.
type LocalActionChecklist = { title: string; steps: string[] };

const episodeOpeningScenes: Record<string, string> = {
  "the-friendly-stranger": "A new notification appears. Someone you do not know well has been messaging warmly, and now they want to take the conversation somewhere more private.",
  "the-urgency-game": "A message arrives with a deadline and a warning that you could lose something important if you wait.",
  "the-phishing-trap": "A familiar-looking service appears in your messages. Its notice sounds routine, but it wants you to follow a link before you have checked the sender.",
  "trust-me-im-from-your-bank": "Your phone rings. The caller sounds confident and says they are contacting you to protect your bank account.",
  "the-missing-otp": "Your phone lights up with a verification code you did not request. Moments later, someone asks you to send it to them.",
  "the-account-under-siege": "A security alert reports activity you do not recognise. Other messages begin arriving, and you need to separate useful signals from possible deception.",
  "the-payment-that-never-came": "At a Lagos shop, a customer turns a phone toward you and shows a transfer receipt. They are ready to leave with the goods.",
  "the-pos-switch": "A transaction is taking place at a busy counter. People are waiting, and you need to make sure the amount and recipient are correct.",
  "the-payment-link": "A payment request lands on your phone. The message looks polished and asks you to act before you have checked where the link leads.",
  "the-recovery-phrase": "Someone offers to help restore access to a crypto wallet. Before they can help, they insist that you provide the wallet's recovery phrase.",
  "the-device-is-the-door": "At a community workspace in Port Harcourt, you leave your phone on a shared table while stepping away. When you return, a notification shows that an account setting has changed.",
  "the-code-they-need": "In Accra, a message arrives with a sign-in code you did not request. A person claiming to be support says they need the code to stop an unauthorised login.",
  "the-session-hijack": "While checking messages in Nairobi, you notice an unfamiliar device in your account's active sessions. Your password still works, but you cannot explain the extra session.",
  "lock-it-down": "After spotting suspicious activity in an account, you need to secure access without following unexpected links or entering new credentials on a device you no longer trust."
};

const episodeSettings: Record<string, EpisodeSetting> = {
  "the-friendly-stranger": { city: "Lagos", country: "Nigeria", context: "A social connection begins online and quickly turns into a request for personal information or help.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-urgency-game": { city: "Abuja", country: "Nigeria", context: "A message claims an important opportunity or account will disappear unless you act immediately.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "the-phishing-trap": { city: "Ibadan", country: "Nigeria", context: "A message imitates a familiar online service and asks you to follow a link.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Skyline%2C%20Modern%20Ibadan.jpg?width=1800", photoCredit: "Ibadan skyline · Babyspagetti1 · CC BY-SA 4.0" },
  "trust-me-im-from-your-bank": { city: "Port Harcourt", country: "Nigeria", context: "An unsolicited caller claims to be protecting your bank account and pushes you to take action.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "the-missing-otp": { city: "Enugu", country: "Nigeria", context: "An unexpected verification code arrives, followed by a request to forward it.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Enugu%20Zenith%20bank%20Roundabout.jpg?width=1800", photoCredit: "Enugu Zenith Bank Roundabout · MikeJanetta · CC BY 4.0" },
  "the-payment-that-never-came": { city: "Lagos", country: "Nigeria", context: "A customer presents a payment screenshot and wants to collect goods before the funds are confirmed.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-pos-switch": { city: "Calabar", country: "Nigeria", context: "A busy point-of-sale transaction requires careful checks of the amount, recipient, and final status.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Calabar%20City%20Entrance%2C%20Cross%20River%20state.jpg?width=1800", photoCredit: "Calabar city entrance · Hadassah Photostorie group · CC BY-SA 4.0" },
  "the-payment-link": { city: "Kano", country: "Nigeria", context: "A payment link arrives with a request to pay quickly; the destination and recipient need independent checks.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Kwankwasiyya%20flyover%2C%20Kano%20State%2010.jpg?width=1800", photoCredit: "Kwankwasiyya flyover, Kano · Anasskoko · CC BY-SA 4.0" },
  "the-recovery-phrase": { city: "Accra", country: "Ghana", context: "A crypto wallet user is approached by someone claiming they need a recovery phrase to help.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/World%20Trade%20Center%20Accra%20Ghana.jpg?width=1800", photoCredit: "World Trade Center, Accra · Amuzujoe · CC BY-SA 4.0" },
  "the-account-under-siege": { city: "Nairobi", country: "Kenya", context: "An account security alert needs to be checked through the service itself, not an unexpected link.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Nairobiskyline.jpg?width=1800", photoCredit: "Nairobi skyline · Will Ochieng’ · CC BY 4.0" },
  "the-device-is-the-door": { city: "Port Harcourt", country: "Nigeria", context: "A phone left accessible in a shared space may expose signed-in accounts and recovery methods.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "the-code-they-need": { city: "Accra", country: "Ghana", context: "An unexpected sign-in code is followed by a request to disclose it to someone claiming to be support.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/World%20Trade%20Center%20Accra%20Ghana.jpg?width=1800", photoCredit: "World Trade Center, Accra · Amuzujoe · CC BY-SA 4.0" },
  "the-session-hijack": { city: "Nairobi", country: "Kenya", context: "An unfamiliar active session may indicate that someone has access to an account without the owner's knowledge.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Nairobiskyline.jpg?width=1800", photoCredit: "Nairobi skyline · Will Ochieng’ · CC BY 4.0" },
  "lock-it-down": { city: "Abuja", country: "Nigeria", context: "A suspected account compromise requires a careful recovery process through trusted devices and official service channels.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "the-suspicious-login": { city: "Lagos", country: "Nigeria", context: "Unexpected sign-in alerts and account security records need independent verification.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "follow-the-digital-trail": { city: "Abuja", country: "Nigeria", context: "A sequence of account records must be compared carefully without assuming who caused the activity.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "preserve-the-evidence": { city: "Port Harcourt", country: "Nigeria", context: "Suspicious messages, transactions, and device events need safe, accurate preservation.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "contain-the-breach": { city: "Kano", country: "Nigeria", context: "Possible account compromise requires safe containment and recovery through trusted channels.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Kwankwasiyya%20flyover%2C%20Kano%20State%2010.jpg?width=1800", photoCredit: "Kwankwasiyya flyover, Kano · Anasskoko · CC BY-SA 4.0" },
  "the-incident-report": { city: "Enugu", country: "Nigeria", context: "An incident report must separate confirmed facts from assumptions and document follow-up actions.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Enugu%20Zenith%20bank%20Roundabout.jpg?width=1800", photoCredit: "Enugu Zenith Bank Roundabout · MikeJanetta · CC BY 4.0" },
  "the-investment-hook": { city: "Lagos", country: "Nigeria", context: "An investment offer promises unusually strong returns and asks for money before the opportunity is independently verified.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "follow-the-money": { city: "Abuja", country: "Nigeria", context: "A suspicious financial trail needs to be checked against transaction records and trusted sources.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "the-document-request": { city: "Abuja", country: "Nigeria", context: "A request for identity documents must be verified before sensitive personal information is shared.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "the-digital-trail": { city: "Lagos", country: "Nigeria", context: "Digital traces and account activity need careful interpretation before conclusions are drawn.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-verification-trap": { city: "Port Harcourt", country: "Nigeria", context: "A request framed as routine verification asks for information that could expose an account.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "the-impersonation-file": { city: "Enugu", country: "Nigeria", context: "A person appears to represent a trusted individual or organisation, but the identity must be checked independently.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Enugu%20Zenith%20bank%20Roundabout.jpg?width=1800", photoCredit: "Enugu Zenith Bank Roundabout · MikeJanetta · CC BY 4.0" },
  "protect-your-identity": { city: "Abuja", country: "Nigeria", context: "Personal identifiers and account details need protection against impersonation and misuse.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "the-download-you-didnt-verify": { city: "Lagos", country: "Nigeria", context: "An unexpected download may contain harmful software and should be checked before it is opened.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "permissions-with-a-price": { city: "Accra", country: "Ghana", context: "An app requests access that may be unnecessary for its stated purpose.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/World%20Trade%20Center%20Accra%20Ghana.jpg?width=1800", photoCredit: "World Trade Center, Accra · Amuzujoe · CC BY-SA 4.0" },
  "the-lost-phone": { city: "Port Harcourt", country: "Nigeria", context: "A missing phone may expose signed-in accounts, saved sessions, and recovery channels.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "the-connection-trap": { city: "Kano", country: "Nigeria", context: "A connection or network prompt may expose traffic or credentials if the network is not trustworthy.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Kwankwasiyya%20flyover%2C%20Kano%20State%2010.jpg?width=1800", photoCredit: "Kwankwasiyya flyover, Kano · Anasskoko · CC BY-SA 4.0" },
  "when-the-phone-turns-strange": { city: "Enugu", country: "Nigeria", context: "Unusual device behaviour requires careful checks for unsafe apps, settings, or account access.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Enugu%20Zenith%20bank%20Roundabout.jpg?width=1800", photoCredit: "Enugu Zenith Bank Roundabout · MikeJanetta · CC BY 4.0" },
  "the-link-looks-right": { city: "Lagos", country: "Nigeria", context: "A convincing link must be checked carefully because lookalike destinations can imitate genuine services.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-domain-check": { city: "Abuja", country: "Nigeria", context: "A domain name may imitate a trusted organisation and needs independent inspection.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "the-browser-warning": { city: "Accra", country: "Ghana", context: "A browser security warning should be investigated rather than bypassed for convenience.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/World%20Trade%20Center%20Accra%20Ghana.jpg?width=1800", photoCredit: "World Trade Center, Accra · Amuzujoe · CC BY-SA 4.0" },
  "the-qr-detour": { city: "Port Harcourt", country: "Nigeria", context: "A QR code redirects to a destination that should be inspected before credentials or payment details are entered.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "the-safe-connection": { city: "Nairobi", country: "Kenya", context: "A secure connection requires checking the network and destination instead of trusting appearances alone.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Nairobiskyline.jpg?width=1800", photoCredit: "Nairobi skyline · Will Ochieng’ · CC BY 4.0" },
  "the-wallet-door": { city: "Accra", country: "Ghana", context: "A crypto wallet access request must be checked without revealing secrets or approving unexpected transactions.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/World%20Trade%20Center%20Accra%20Ghana.jpg?width=1800", photoCredit: "World Trade Center, Accra · Amuzujoe · CC BY-SA 4.0" },
  "the-approval-trap": { city: "Lagos", country: "Nigeria", context: "An unexpected wallet or account approval could grant access or authorise an unwanted action.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-network-switch": { city: "Nairobi", country: "Kenya", context: "A network change may affect where traffic is routed and which connection can be trusted.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Nairobiskyline.jpg?width=1800", photoCredit: "Nairobi skyline · Will Ochieng’ · CC BY 4.0" },
  "the-irreversible-choice": { city: "Accra", country: "Ghana", context: "A high-impact digital asset transaction needs independent verification before approval.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/World%20Trade%20Center%20Accra%20Ghana.jpg?width=1800", photoCredit: "World Trade Center, Accra · Amuzujoe · CC BY-SA 4.0" },
  "the-first-response": { city: "Port Harcourt", country: "Nigeria", context: "The first response to a suspected compromise should prioritise containment and trusted verification.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "contain-the-damage": { city: "Abuja", country: "Nigeria", context: "A suspected incident requires measured containment to reduce further access or loss.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "secure-the-account": { city: "Lagos", country: "Nigeria", context: "An account may need its sessions, credentials, and recovery options secured through official channels.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-evidence-trail": { city: "Enugu", country: "Nigeria", context: "Records and digital evidence should be preserved accurately without altering the original material.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Enugu%20Zenith%20bank%20Roundabout.jpg?width=1800", photoCredit: "Enugu Zenith Bank Roundabout · MikeJanetta · CC BY 4.0" },
  "back-from-the-breach": { city: "Nairobi", country: "Kenya", context: "Recovery after a breach requires verified account control and checks for lingering access.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Nairobiskyline.jpg?width=1800", photoCredit: "Nairobi skyline · Will Ochieng’ · CC BY 4.0" },
  "the-invoice-trap": { city: "Lagos", country: "Nigeria", context: "An invoice or payment change must be independently confirmed before funds are sent.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-executive-impersonation": { city: "Abuja", country: "Nigeria", context: "A message appearing to come from an executive requests an action that requires independent confirmation.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "the-shared-account": { city: "Port Harcourt", country: "Nigeria", context: "Shared account access creates accountability and security risks when permissions are not controlled.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "the-data-exit": { city: "Accra", country: "Ghana", context: "A potential data transfer or departure needs checking against authorised access and handling rules.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/World%20Trade%20Center%20Accra%20Ghana.jpg?width=1800", photoCredit: "World Trade Center, Accra · Amuzujoe · CC BY-SA 4.0" },
  "the-business-under-attack": { city: "Nairobi", country: "Kenya", context: "A business faces suspicious activity and must verify the incident while protecting essential systems.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Nairobiskyline.jpg?width=1800", photoCredit: "Nairobi skyline · Will Ochieng’ · CC BY 4.0" },
  "the-oversharing-habit": { city: "Lagos", country: "Nigeria", context: "Publicly shared personal details can be combined to impersonate someone or target them.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-app-data-grab": { city: "Accra", country: "Ghana", context: "An app's data request should be checked against its purpose and the permissions it genuinely needs.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/World%20Trade%20Center%20Accra%20Ghana.jpg?width=1800", photoCredit: "World Trade Center, Accra · Amuzujoe · CC BY-SA 4.0" },
  "the-public-profile": { city: "Abuja", country: "Nigeria", context: "A public profile may reveal personal information that could be used for targeting or impersonation.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
  "the-data-broker": { city: "Lagos", country: "Nigeria", context: "Personal data may be collected or shared beyond what a person expects, requiring privacy checks.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Lagos%20skyline%20with%20marina.jpg?width=1800", photoCredit: "Lagos Marina skyline · kopee15 · Public Domain Mark" },
  "the-privacy-reset": { city: "Port Harcourt", country: "Nigeria", context: "Privacy settings and account visibility need a deliberate review to reduce unnecessary exposure.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "the-first-impression": { city: "Calabar", country: "Nigeria", context: "A convincing first impression is not proof of identity; important claims still need verification.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Calabar%20City%20Entrance%2C%20Cross%20River%20state.jpg?width=1800", photoCredit: "Calabar city entrance · Hadassah Photostorie group · CC BY-SA 4.0" },
  "the-money-moment": { city: "Kano", country: "Nigeria", context: "A money request needs independent checks of the recipient, amount, and reason before payment.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Kwankwasiyya%20flyover%2C%20Kano%20State%2010.jpg?width=1800", photoCredit: "Kwankwasiyya flyover, Kano · Anasskoko · CC BY-SA 4.0" },
  "the-access-point": { city: "Port Harcourt", country: "Nigeria", context: "A request for access or a login approval must be verified before granting control.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20skyscraper%20at%20Aba%20Roads%2C%20Port%20Harcourt%2C%20Rivers%20State.jpg?width=1800", photoCredit: "Aba Road skyscraper, Port Harcourt · Andikan Efiok Eduok · CC BY-SA 4.0" },
  "the-identity-test": { city: "Enugu", country: "Nigeria", context: "Identity claims should be checked using a trusted channel separate from the original request.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Enugu%20Zenith%20bank%20Roundabout.jpg?width=1800", photoCredit: "Enugu Zenith Bank Roundabout · MikeJanetta · CC BY 4.0" },
  "the-recovery-choice": { city: "Abuja", country: "Nigeria", context: "A recovery request should use official service procedures and must not expose codes or secrets.", photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Central%20business%20district%2C%20Abuja.jpg?width=1800", photoCredit: "Central business district, Abuja · Brogonee · CC BY-SA 4.0" },
};

const PRE_DECISION_EVIDENCE = [
  { key: "source-check", number: "01", title: "Verify the source", prompt: "Who is behind this request?", detail: "A familiar name, profile, logo, phone number or account handle can be copied. Treat the identity as unverified until you confirm it through a separate channel you already trust." },
  { key: "request-check", number: "02", title: "Examine the request", prompt: "What are they asking you to do?", detail: "Identify the exact action being requested: payment, transfer, login, approval, link visit, personal information, OTP, PIN, password or wallet secret. Never provide a secret or approve access just because someone asks." },
  { key: "pressure-check", number: "03", title: "Look for pressure and warning signs", prompt: "Are urgency, secrecy or fear being used?", detail: "Threats, rushed deadlines, emotional pressure and instructions to keep the request secret can interfere with careful judgement. Pause and verify the claim independently before acting." },
] as const;

type Choice = string | { label: string };
type Challenge = {
  id: string; slug: string; title: string; description: string | null;
  challenge_type: string; difficulty: string; scenario_text: string;
  options: Choice[]; explanation?: string | null; warning_signs?: string[] | null;
  mission_order: number; time_limit_seconds: number | null;
};
type Mission = {
  id: string; slug: string; title: string; briefing: string | null;
  objective: string | null; challenge_count: number; completion_xp: number;
};
type SavedEvent = { event_key: string; event_type: string; option_id: string | null; payload: Record<string, unknown> | null };
type BranchDetail = { id: "controlled" | "exposed"; title: string; scene: string; consequence: string; followUpEvidence: { key: string; title: string; detail: string }[] };
type AnswerFeedback = { isCorrect: boolean; explanation: string; warningSigns: string[]; selectedIndex: number | null; riskScore: number; riskDelta: number; consequence: string; path: "controlled" | "exposed"; branch?: BranchDetail | null };
type PioneerProgress = { total_xp: number; current_level: number };

async function readJson(response: Response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

export default function CyberTrustAdventureEpisodePage() {
  const params = useParams<{ missionSlug: string }>();
  const missionSlug = params.missionSlug;
  const [mission, setMission] = useState<Mission | null>(null);
  const [campaignTitle, setCampaignTitle] = useState("");
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [attemptId, setAttemptId] = useState("");
  const [attemptStatus, setAttemptStatus] = useState<"in_progress" | "completed" | "unknown">("unknown");
  const [answers, setAnswers] = useState<Record<string, AnswerFeedback>>({});
  const [evidence, setEvidence] = useState<Record<string, boolean>>({});
  const [current, setCurrent] = useState(0);
  const [riskScore, setRiskScore] = useState(30);
  const [selected, setSelected] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState<Record<string, unknown> | null>(null);
  const [investigationScore, setInvestigationScore] = useState<Record<string, unknown> | null>(null);
  const [incidentReview, setIncidentReview] = useState<Record<string, unknown> | null>(null);
  const [restored, setRestored] = useState(false);
  const [pioneerProgress, setPioneerProgress] = useState<PioneerProgress | null>(null);
  const [showOpening, setShowOpening] = useState(true);
  const [openingStage, setOpeningStage] = useState<"identity" | "story">("identity");
  const [avatarId, setAvatarId] = useState("akong");
  const [storyStep, setStoryStep] = useState(0);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    setGameAudioEnabled(soundOn);
    if (!soundOn) { stopGameAmbience(); return; }
    playGameAmbience(showOpening ? "cinematic" : "gameplay");
  }, [soundOn, showOpening]);

  useEffect(() => () => stopGameAmbience(), []);

  useEffect(() => {
    try {
      const savedAvatar = window.localStorage.getItem("vbyt-game-avatar-v1");
      if (savedAvatar === "akong" || savedAvatar === "alex" || savedAvatar === "julia") setAvatarId(savedAvatar);
    } catch {
      // Character selection remains available when local storage is disabled.
    }
  }, []);

  const refreshPioneerProgress = useCallback(async () => {
    try {
      const response = await fetch("/api/pi/auth", { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      if (data.authenticated && data.progress && Number.isFinite(data.progress.total_xp) && Number.isFinite(data.progress.current_level)) {
        setPioneerProgress({ total_xp: data.progress.total_xp, current_level: data.progress.current_level });
      }
    } catch {
      // The completed episode remains valid even if the optional progress refresh is unavailable.
    }
  }, []);

  const answeredCount = Object.keys(answers).length;
  const challenge = challenges[current];
  const progress = challenges.length ? Math.round((answeredCount / challenges.length) * 100) : 0;

  const restoreEvents = useCallback((events: SavedEvent[], rows: Challenge[]) => {
    const restoredAnswers: Record<string, AnswerFeedback> = {};
    const restoredEvidence: Record<string, boolean> = {};
    for (const event of events) {
      const payload = event.payload || {};
      const challengeId = typeof payload.challenge_id === "string" ? payload.challenge_id : "";
      if (!challengeId) continue;
      if (event.event_type === "decision" && payload.source === "cybertrust_adventure") {
        const index = Number(payload.selected_index ?? event.option_id);
        const row = rows.find((item) => item.id === challengeId);
        if (row) restoredAnswers[challengeId] = {
          isCorrect: payload.is_correct === true,
          explanation: typeof payload.explanation_snapshot === "string"
            ? payload.explanation_snapshot : row.explanation || "Your previously saved decision is restored.",
          warningSigns: Array.isArray(payload.warning_signs_snapshot)
            ? payload.warning_signs_snapshot.filter((item): item is string => typeof item === "string")
            : Array.isArray(row.warning_signs) ? row.warning_signs : [],
          selectedIndex: Number.isInteger(index) ? index : null,
          riskScore: Number.isInteger(payload.risk_after) ? Number(payload.risk_after) : 30,
          riskDelta: Number.isInteger(payload.risk_delta) ? Number(payload.risk_delta) : 0,
          consequence: typeof payload.consequence === "string" ? payload.consequence : "Your saved decision has been restored.",
          path: payload.is_correct === true ? "controlled" : "exposed",
          branch: payload.branch && typeof payload.branch === "object" ? payload.branch as BranchDetail : null,
        };
      }
      if (event.event_type === "evidence_step" && payload.source === "cybertrust_adventure" &&
        typeof payload.step_key === "string") {
        restoredEvidence[`${challengeId}:${payload.step_key}`] = true;
      }
    }
    setAnswers(restoredAnswers);
    const savedDecisions = events.filter((event) => event.event_type === "decision" && event.payload?.source === "cybertrust_adventure");
    const lastSavedDecision = savedDecisions[savedDecisions.length - 1];
    const savedRisk = Number(lastSavedDecision?.payload?.risk_after);
    setRiskScore(Number.isInteger(savedRisk) ? Math.max(0, Math.min(100, savedRisk)) : 30);
    setEvidence(restoredEvidence);
    const firstUnanswered = rows.findIndex((row) => !restoredAnswers[row.id]);
    setCurrent(firstUnanswered === -1 ? Math.max(0, rows.length - 1) : firstUnanswered);
    setRestored(true);
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch(`/api/pi/adventure/episodes/${encodeURIComponent(missionSlug)}`, { credentials: "same-origin", cache: "no-store" });
        const episode = await readJson(response);
        if (!active) return;
        let episodeChallenges = episode.challenges || [];
        setMission(episode.mission);
        setCampaignTitle(episode.campaign?.title || "CyberTrust Adventure");
        setChallenges(episodeChallenges);
        // Historical completed episodes bypass the start RPC and remain strictly read-only.
        let attempt: { id: string; status: string };
        if (episode.completedAttempt?.id && episode.completedAttempt?.status === "completed") {
          attempt = episode.completedAttempt;
        } else {
          const startResponse = await fetch("/api/pi/adventure/attempts", {
            method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ missionSlug }),
          });
          const started = await readJson(startResponse);
          if (!active) return;
          attempt = started.attempt;
          episodeChallenges = started.challenges || episodeChallenges;
          setMission(started.mission || episode.mission);
          setCampaignTitle(started.campaign?.title || episode.campaign?.title || "CyberTrust Adventure");
          setChallenges(episodeChallenges);
        }
        setAttemptId(attempt.id);
        const eventResponse = await fetch(`/api/pi/adventure/attempts/${attempt.id}/events`, { credentials: "same-origin", cache: "no-store" });
        const saved = await readJson(eventResponse);
        if (!active) return;
        restoreEvents(saved.events || [], episodeChallenges);
        const authoritativeStatus = saved.attempt?.status === "completed" || attempt.status === "completed"
          ? "completed" : "in_progress";
        setAttemptStatus(authoritativeStatus);
        if (authoritativeStatus === "completed") {
          // Completed attempts are locked; retrieve their report without reopening the investigation.
          const reportResponse = await fetch(`/api/pi/adventure/attempts/${attempt.id}/complete`, {
            method: "POST", credentials: "same-origin",
          });
          const report = await readJson(reportResponse);
          if (!active) return;
          setComplete(report);
          setShowOpening(false);
          setInvestigationScore(report.investigationScore || null);
          setIncidentReview(report.incidentReview || null);
          await refreshPioneerProgress();
        }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : "The episode could not be loaded.");
      }
    }
    if (missionSlug) load();
    return () => { active = false; };
  }, [missionSlug, restoreEvents, refreshPioneerProgress]);

  const submitAnswer = async () => {
    if (!challenge || selected === null || !attemptId || attemptStatus !== "in_progress" || complete || answers[challenge.id]) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/answers`, {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: challenge.id, selectedIndex: selected }),
      });
      const result = await readJson(response);
      setAnswers((old) => ({ ...old, [challenge.id]: result.answer }));
      playGameSound(result.answer?.isCorrect ? "correct" : "incorrect");
      if (Number.isInteger(result.answer?.riskScore)) setRiskScore(result.answer.riskScore);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your answer could not be saved.");
    } finally { setBusy(false); }
  };

  const inspectEvidence = async (stepKey: string) => {
    if (!attemptId || !challenge || attemptStatus !== "in_progress" || complete || evidence[`${challenge.id}:${stepKey}`]) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/events`, {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: challenge.id, action: "opened", stepKey }),
      });
      await readJson(response);
      setEvidence((old) => ({ ...old, [`${challenge.id}:${stepKey}`]: true }));
      playGameSound("unlock");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The evidence step could not be saved.");
    } finally { setBusy(false); }
  };

  const finishEpisode = async () => {
    if (!attemptId || attemptStatus !== "in_progress" || complete) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/complete`, {
        method: "POST", credentials: "same-origin",
      });
      const result = await readJson(response);
      setComplete(result);
      playGameSound("complete");
      setInvestigationScore(result.investigationScore || null);
      setIncidentReview(result.incidentReview || null);
      await refreshPioneerProgress();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The episode could not be completed.");
    } finally { setBusy(false); }
  };

  const savedAnswer = challenge ? answers[challenge.id] : undefined;
  const inspectedClueCount = challenge ? PRE_DECISION_EVIDENCE.filter((item) => evidence[`${challenge.id}:${item.key}`]).length : 0;
  const preDecisionComplete = inspectedClueCount === PRE_DECISION_EVIDENCE.length;
  const isLast = current === challenges.length - 1;
  const avatars = [
    { id: "akong", name: "Akong", role: "The Scam Defender", motto: "Spot the deception. Protect what matters.", image: "/character/akong.jpg", fullBodyImage: "/character/akong-fullbody.png" },
    { id: "alex", name: "Alex", role: "The Scam Spotter", motto: "Every red flag tells a story.", image: "/character/alex.jpg", fullBodyImage: "/character/alex-fullbody.png" },
    { id: "julia", name: "Julia", role: "The Cyber Guardian", motto: "Stay alert. Stay secure. Stay one step ahead.", image: "/character/julia.jpg", fullBodyImage: "/character/julia-fullbody.png" },
  ];
  const selectedAvatar = avatars.find((avatar) => avatar.id === avatarId) || avatars[0];
  const openingLines = [
    mission?.briefing || "A new situation needs your attention. Slow down and establish what is really happening.",
    challenge?.scenario_text || mission?.objective || "Examine the available details before deciding what to do.",
    "The details matter. Inspect the scene, identify warning signs and separate evidence from assumptions.",
    mission?.objective || "Your objective: investigate carefully, make safe decisions and protect what matters.",
  ];

  if (error && !mission) return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area"><div className={styles.loadError}><h1>Adventure unavailable</h1><p>{error}</p><Link href="/pi/dashboard/adventure">Return to story library</Link></div></section></main>;
  if (!mission || !challenges.length || !restored) return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area"><div className={styles.loading}><Sparkles/><h2>Preparing your story…</h2><p>Loading your episode and restoring saved progress.</p></div></section></main>;

  return (
    <main className="ct-dashboard-app">
      <CyberTrustNavigation/>
      <section className="ct-main-area">
        <header className={styles.topbar}>
          <Link href="/pi/dashboard/adventure"><ArrowLeft size={16}/> Story library</Link>
          <span><ShieldCheck size={15}/> PIONEER ADVENTURE</span>
          <button type="button" className={styles.soundToggle} onClick={() => { if (!soundOn) unlockGameAudio(); else setGameAudioEnabled(false); setSoundOn((value) => !value); }} aria-pressed={soundOn} aria-label={soundOn ? "Turn sound off" : "Turn sound on"}>{soundOn ? <Volume2 size={17}/> : <VolumeX size={17}/>} {soundOn ? "Sound on" : "Sound off"}</button>
        </header>
        <div className={styles.wrap}>
          <section className={styles.briefing}>
            <div className={styles.briefingCopy}>
              <span className={styles.kicker}>{campaignTitle.toUpperCase()} · FIELD EPISODE</span>
              <h1>{mission.title}</h1>
              <p>{mission.briefing || mission.objective}</p>
              <div className={styles.objective}><Flag size={17}/><div><b>YOUR OBJECTIVE</b><span>{mission.objective || "Investigate carefully, make safe decisions and protect what matters."}</span></div></div>
            </div>
            <div className={styles.briefingMark}><div><ShieldCheck size={48}/></div><span>STOP · VERIFY · STAY SAFE</span></div>
          </section>

          <section className={styles.riskPanel}>
            <div><span>LIVE SITUATION RISK</span><strong>{riskScore} / 100</strong></div>
            <div className={styles.riskTrack}><span style={{ width: `${riskScore}%` }} /></div>
            <small>{riskScore < 30 ? "Risk is being contained. Keep verifying." : riskScore < 60 ? "Some exposure remains. Choose carefully." : "Elevated exposure. Prioritise containment and trusted recovery."}</small>
          </section>
          <section className={styles.progressPanel}>
            <div><span>EPISODE PROGRESS</span><strong>{answeredCount} / {challenges.length} decisions</strong></div>
            <div className={styles.progressTrack}><span style={{ width: `${progress}%` }}/></div>
            <small>{progress}% complete · Your decisions are saved to your Pi Pioneer profile</small>
          </section>

          {complete ? (
            <section className={styles.completion}>
              <div className={styles.completeIcon}><CheckCircle2 size={42}/></div>
              <span className={styles.kicker}>MISSION ACCOMPLISHED</span>
              <h2>You completed this episode.</h2>
              <p>Your decisions have been recorded. Your reward is part of your unified Pioneer progression.</p>
              <div className={styles.xpAward}><Zap size={20}/><strong>{String((complete.completion as Record<string, unknown> | undefined)?.xpAwarded ?? 0)}</strong><span>XP AWARDED</span></div>
              {pioneerProgress && <div className={styles.pioneerBalance}><span>UPDATED PIONEER PROGRESSION</span><strong>Level {pioneerProgress.current_level}</strong><b>{pioneerProgress.total_xp.toLocaleString()} total XP</b></div>}
              {incidentReview && <section className={styles.incidentReview}>
                <span className={styles.kicker}>INCIDENT RECONSTRUCTION</span>
                <p>{String(incidentReview.summary || "")}</p>
                <div className={styles.incidentStats}><span>{String(incidentReview.evidenceCount ?? 0)} evidence items recorded</span><span>{String(incidentReview.inspectedScenes ?? 0)} scenes inspected</span><span>Final risk: {String(incidentReview.finalRisk ?? 0)}/100</span></div>
                <div className={styles.incidentTimeline}>
                  {((incidentReview.timeline || []) as Record<string, unknown>[]).map((item, index) => <article key={String(item.order ?? index)}>
                    <span className={styles.timelineNumber}>{String(index + 1).padStart(2, "0")}</span>
                    <div><b>{String(item.title || "Investigation step")}</b>
                      <small className={item.isCorrect ? styles.timelineGood : styles.timelineWarn}>{item.isCorrect ? "SAFER DECISION" : "EXPOSURE INCREASED"}</small>
                      <p><strong>Your action:</strong> {String(item.selectedAnswer || "")}</p>
                      {typeof item.consequence === "string" && <p><strong>Consequence:</strong> {item.consequence}</p>}
                      {typeof item.explanation === "string" && <p><strong>Lesson:</strong> {item.explanation}</p>}
                      {Array.isArray(item.evidence) && item.evidence.length > 0 && <ul>{(item.evidence as {title:string;detail:string}[]).map((e) => <li key={e.title}><b>{e.title}:</b> {e.detail}</li>)}</ul>}
                      {Number.isInteger(item.riskBefore) && <small>Risk movement: {String(item.riskBefore)} → {String(item.riskAfter)}</small>}
                    </div>
                  </article>)}
                </div>
                {Array.isArray(incidentReview.missedWarningSigns) && incidentReview.missedWarningSigns.length > 0 && <div className={styles.missedWarnings}>
                  <b>WARNING SIGNS TO REVISIT</b>
                  <ul>{(incidentReview.missedWarningSigns as {stage:string;warning:string}[]).map((item,index)=><li key={index}><strong>{item.stage}:</strong> {item.warning}</li>)}</ul>
                </div>}
              </section>}
              {investigationScore && <section className={styles.debriefScore}>
                <span className={styles.kicker}>INVESTIGATION PERFORMANCE</span>
                <div className={styles.scoreHeadline}><strong>{String(investigationScore.total ?? 0)}<small>/100</small></strong><span>{String(investigationScore.grade ?? "Completed")}</span></div>
                <p>Your score reflects decision quality, evidence collection, investigation discipline and risk containment.</p>
                <div className={styles.scoreRows}>
                  {Object.entries((investigationScore.breakdown || {}) as Record<string, Record<string, unknown>>).map(([key, item]) => <div key={key}><span>{key === "decisionQuality" ? "Decision quality" : key === "evidenceCollection" ? "Evidence collection" : key === "investigationDiscipline" ? "Investigation discipline" : "Risk containment"}</span><b>{String(item.score ?? 0)} / {String(item.max ?? 0)}</b></div>)}
                </div>
              </section>}
              <Link href="/pi/dashboard/adventure">Return to Adventure library <ArrowRight size={16}/></Link>
            </section>
          ) : showOpening ? (
            <section className={generalStyles.stage}>
              <div className={generalStyles.sceneGlow} aria-hidden="true" />
              <div className={generalStyles.sceneGrid} aria-hidden="true" />
              {openingStage === "identity" ? (
                <div className={generalStyles.avatarPicker}>
                  <p className={generalStyles.kicker}>YOUR IN-GAME IDENTITY</p>
                  <h1>Choose the face that represents you.</h1>
                  <p className={generalStyles.avatarIntro}>Choose your cyber identity before entering this episode. Your Pi identity and saved progress remain unchanged.</p>
                  <div className={generalStyles.avatarGrid}>
                    {avatars.map((avatar) => (
                      <button key={avatar.id} type="button" className={`${generalStyles.avatarOption} ${avatarId === avatar.id ? generalStyles.avatarOptionSelected : ""}`} onClick={() => { setAvatarId(avatar.id); try { window.localStorage.setItem("vbyt-game-avatar-v1", avatar.id); } catch {} }} aria-pressed={avatarId === avatar.id}>
                        <span className={generalStyles.avatarPortrait} style={{ backgroundImage: `url("${avatar.image}")` }} />
                        <span className={generalStyles.avatarName}>{avatar.name}</span><span className={generalStyles.avatarStyle}>{avatar.role}</span>
                        <span className={generalStyles.avatarMotto}>“{avatar.motto}”</span>
                        {avatarId === avatar.id && <span className={generalStyles.avatarChosen}>SELECTED</span>}
                      </button>
                    ))}
                  </div>
                  <button type="button" className={generalStyles.primaryButton} onClick={() => { unlockGameAudio(); playGameSound("startEpisode"); setOpeningStage("story"); setStoryStep(0); }}>Use this character <ArrowRight size={18}/></button>
                  <p className={generalStyles.avatarNote}>You can change your game identity later.</p>
                </div>
              ) : (
                <div className={generalStyles.introScene}>
                  {episodeSettings[missionSlug]?.photo && <section className={generalStyles.locationPhoto} aria-label={`Location photograph: ${episodeSettings[missionSlug].city}, ${episodeSettings[missionSlug].country}`}>
                    <div className={generalStyles.locationPhotoImage} style={{ backgroundImage: `url("${episodeSettings[missionSlug].photo}")` }} role="img" aria-label={`Photograph of ${episodeSettings[missionSlug].city}, ${episodeSettings[missionSlug].country}`} />
                    <div className={generalStyles.locationPhotoShade} />
                    <div className={generalStyles.locationPhotoCaption}><span className={generalStyles.locationPhotoEyebrow}>EPISODE LOCATION</span><strong>{episodeSettings[missionSlug].city}, {episodeSettings[missionSlug].country}</strong><p>{episodeSettings[missionSlug].context}</p><small>{episodeSettings[missionSlug].photoCredit}</small></div>
                  </section>}
                  <div className={generalStyles.photoScene}>
                    <div className={generalStyles.sceneDivider} aria-hidden="true" />
                    <div className={generalStyles.photoPanel + " " + generalStyles.scammerPanel}>
                      <div className={generalStyles.personPhoto} style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049405160-9b800f5645f5?auto=format&fit=crop&fm=jpg&q=85&w=1200)" }} role="img" aria-label="Hooded anonymous figure representing an unverified contact" />
                      <span className={generalStyles.maskHood} aria-hidden="true" /><span className={generalStyles.hackerLaptop} aria-hidden="true"><span /></span>
                      <span className={generalStyles.characterLabel}>UNKNOWN CONTACT</span><span className={generalStyles.scammerFlag}>UNVERIFIED</span>
                    </div>
                    <div className={generalStyles.photoDivider} aria-hidden="true" />
                    <div className={generalStyles.photoPanel + " " + generalStyles.playerCharacterPanel}>
                      <div className={generalStyles.personPhoto + " " + generalStyles.fullBodyPersonPhoto} style={{ backgroundImage: `url("${selectedAvatar.fullBodyImage}")` }} role="img" aria-label={`Full-body character: ${selectedAvatar.name}`} />
                      <span className={generalStyles.characterLabel}>YOU · {selectedAvatar.name.toUpperCase()}</span><span className={generalStyles.playerIdentity}>{selectedAvatar.role}</span>
                    </div>
                  </div>
                  <div className={generalStyles.storyText} aria-live="polite">
                    <p className={generalStyles.kicker}>{campaignTitle.toUpperCase()} · FIELD BRIEFING</p>
                    <p className={generalStyles.fictionalStoryLabel}>FICTIONAL ADVENTURE <span aria-hidden="true">·</span> REAL-WORLD SECURITY LESSONS</p>
                    {episodeSettings[missionSlug] && <div className={generalStyles.fieldSetting}><span className={generalStyles.fieldSettingPin} aria-hidden="true">●</span><span><strong>ADVENTURE LOCATION · {episodeSettings[missionSlug].city.toUpperCase()}, {episodeSettings[missionSlug].country.toUpperCase()}</strong><small>{episodeSettings[missionSlug].context}</small></span></div>}
                    {episodeOpeningScenes[missionSlug] && <div className={generalStyles.openingScene}><span className={generalStyles.openingSceneLabel}>SCENE OPENS</span><p>{episodeOpeningScenes[missionSlug]}</p></div>}
                    <h1>{storyStep === 0 ? mission?.title : storyStep === 1 ? "The situation develops." : storyStep === 2 ? "Look beyond the first impression." : "Your mission begins now."}</h1>
                    <p className={generalStyles.storyLine}>{openingLines[storyStep]}</p>
                    <div className={generalStyles.introNavigator} aria-label="Introduction navigation">
                      <button type="button" className={generalStyles.introNavArrow} onClick={() => setStoryStep((value) => Math.max(0, value - 1))} disabled={storyStep === 0} aria-label="Previous introduction section"><ArrowLeft size={21}/><span>BACK</span></button>
                      <div className={generalStyles.lineProgress} role="group" aria-label={`Introduction section ${storyStep + 1} of ${openingLines.length}`}>{openingLines.map((_, index) => <button key={index} type="button" className={`${generalStyles.lineSegment} ${index <= storyStep ? generalStyles.lineActive : ""}`} aria-label={`Go to introduction section ${index + 1}`} onClick={() => setStoryStep(index)} />)}</div>
                      <button type="button" className={generalStyles.introNavArrow} onClick={() => setStoryStep((value) => Math.min(openingLines.length - 1, value + 1))} disabled={storyStep >= openingLines.length - 1} aria-label="Next introduction section"><span>NEXT</span><ArrowRight size={21}/></button>
                    </div>
                    <p className={generalStyles.introNavHint}>Use BACK and NEXT to move through the story, or tap a segment to jump to it.</p>
                  </div>
                  <div className={generalStyles.introActions}>
                    <button className={generalStyles.skipButton} onClick={() => setOpeningStage("identity")}>Change identity</button>
                    {storyStep === openingLines.length - 1 && <button className={generalStyles.primaryButton} onClick={() => { unlockGameAudio(); playGameSound("enterChallenge"); setShowOpening(false); }}>Enter episode <ArrowRight size={18}/></button>}
                  </div>
                </div>
              )}
            </section>
          ) : (
            <section className={styles.playArea}>
              <aside className={styles.stageRail}>
                <span className={styles.kicker}>MISSION PATH</span>
                {challenges.map((item, index) => (
                  <button key={item.id} className={index === current ? styles.stageActive : answers[item.id] ? styles.stageDone : styles.stage} onClick={() => { setCurrent(index); setSelected(null); }}>
                    <span>{answers[item.id] ? <CheckCircle2 size={16}/> : String(index + 1).padStart(2, "0")}</span><b>{item.title}</b>
                  </button>
                ))}
                <div className={styles.railHint}><LockKeyhole size={14}/> Your progress is linked to your Pi identity.</div>
              </aside>
              <article className={styles.challengePanel}>
                <div className={styles.challengeHeader}>
                  <div><span className={styles.kicker}>DECISION {String(current + 1).padStart(2, "0")} / {String(challenges.length).padStart(2, "0")}</span><h2>{challenge.title}</h2></div>
                  <span className={styles.difficulty}>{challenge.difficulty}</span>
                </div>
                {challenge.description && <p className={styles.challengeDescription}>{challenge.description}</p>}
                {current > 0 && answers[challenges[current - 1]?.id]?.branch && <div className={styles.branchCarry}><span className={styles.kicker}>YOUR PREVIOUS DECISION SHAPED THIS SCENE</span><p>{answers[challenges[current - 1].id].branch?.scene}</p></div>}
                <div className={styles.scene}><span>THE SITUATION</span><p>{challenge.scenario_text}</p></div>

                <div className={styles.evidenceBlock}>
                  <div className={styles.evidenceTitle}><Eye size={17}/><b>INVESTIGATE BEFORE YOU DECIDE</b></div>
                  <p>Inspect all three clues. Each inspection is saved to your Pi-linked episode so you can return without losing progress.</p>
                  <div className={styles.investigationProgress}>
                    <span>{inspectedClueCount} OF {PRE_DECISION_EVIDENCE.length} CLUES INSPECTED</span>
                    <div><i style={{ width: `${(inspectedClueCount / PRE_DECISION_EVIDENCE.length) * 100}%` }}/></div>
                  </div>
                  <div className={styles.preDecisionClues}>
                    {PRE_DECISION_EVIDENCE.map((item) => {
                      const isInspected = !!evidence[`${challenge.id}:${item.key}`];
                      return <article key={item.key} className={isInspected ? styles.clueInspected : styles.clueCard}>
                        <div><span>{item.number}</span><section><strong>{item.title}</strong><small>{item.prompt}</small></section></div>
                        {isInspected && <p>{item.detail}</p>}
                        <button type="button" disabled={attemptStatus !== "in_progress" || busy || isInspected} onClick={() => inspectEvidence(item.key)}>
                          {isInspected ? <><CheckCircle2 size={14}/> Inspected and saved</> : busy ? "Saving…" : "Inspect clue"}
                        </button>
                      </article>;
                    })}
                  </div>
                  {!preDecisionComplete && <p className={styles.investigationLock}><LockKeyhole size={14}/> Inspect all three clues to unlock your decision.</p>}
                  {preDecisionComplete && <p className={styles.investigationReady}><CheckCircle2 size={14}/> Investigation complete. Your decision is now unlocked.</p>}
                </div>
                <div className={styles.choiceHeading}><span>WHAT WOULD YOU DO?</span><small>Choose the safest response</small></div>
                <div className={styles.choices}>
                  {challenge.options.map((option, index) => (
                    <button key={index} disabled={attemptStatus !== "in_progress" || !!savedAnswer || busy || !preDecisionComplete} onClick={() => setSelected(index)} className={savedAnswer?.selectedIndex === index ? styles.choiceSaved : selected === index ? styles.choiceSelected : styles.choice}>
                      <span>{String.fromCharCode(65 + index)}</span><b>{typeof option === "string" ? option : option.label}</b>{savedAnswer?.selectedIndex === index && <CheckCircle2 size={17}/>}
                    </button>
                  ))}
                </div>
                {savedAnswer ? (
                  <div className={savedAnswer.isCorrect ? styles.feedbackGood : styles.feedbackWarn}>
                    <div className={styles.branchOutcome}>
                      <span>{savedAnswer.isCorrect ? "CONTROLLED PATH" : "EXPOSURE PATH"}</span>
                      <b>{savedAnswer.consequence}</b>
                      <small>Risk {savedAnswer.riskDelta > 0 ? "+" : ""}{savedAnswer.riskDelta} · Current risk {savedAnswer.riskScore}/100</small>
                    </div>
                    <div><b>{savedAnswer.isCorrect ? "A strong decision." : "There was a safer option."}</b><span>{savedAnswer.explanation}</span></div>
                    {savedAnswer.warningSigns.length > 0 && <ul>{savedAnswer.warningSigns.map((sign) => <li key={sign}>{sign}</li>)}</ul>}
                    {savedAnswer.branch && <div className={styles.branchEvidence}>
                      <span className={styles.kicker}>BRANCH: {savedAnswer.branch.title}</span>
                      <p>{savedAnswer.branch.scene}</p>
                      <b>FOLLOW-UP EVIDENCE</b>
                      <div className={styles.branchEvidenceList}>{savedAnswer.branch.followUpEvidence.map((item) => <div key={item.key}><strong>{item.title}</strong><span>{item.detail}</span><button type="button" disabled={attemptStatus !== "in_progress" || busy || !!evidence[`${challenge.id}:${item.key}`]} onClick={() => inspectEvidence(item.key)}>{evidence[`${challenge.id}:${item.key}`] ? "Evidence recorded" : "Record evidence"}</button></div>)}</div>
                    </div>}
                    <button onClick={() => { if (isLast) finishEpisode(); else { setCurrent((value) => value + 1); setSelected(null); } }} disabled={attemptStatus !== "in_progress" || busy}>
                      {isLast ? "Complete episode" : "Continue to next decision"} <ArrowRight size={16}/>
                    </button>
                  </div>
                ) : (
                  <button className={styles.submit} disabled={attemptStatus !== "in_progress" || selected === null || busy || !preDecisionComplete} onClick={submitAnswer}>
                    {busy ? "Saving your decision…" : "Confirm decision"} <ChevronRight size={17}/>
                  </button>
                )}
                {error && <p className={styles.inlineError} role="alert">{error}</p>}
                <div className={styles.challengeFoot}><Volume2 size={14}/> Take your time. Verify before you trust.</div>
              </article>
            </section>
          )}
          <footer className={styles.footer}>CYBERTRUST ADVENTURE <span>STOP. VERIFY. STAY SAFE.</span></footer>
        </div>
      </section>
    </main>
  );
}
