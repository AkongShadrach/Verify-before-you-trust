"use client";

import { useCallback, useEffect, useState } from "react";
import { getChallengeEvidence } from "@/lib/pi-adventure/evidence-content";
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

type EpisodeStoryProfile = {
  headings: [string, string, string, string];
  lines: [string, string, string, string];
  takeaway: string;
};

const episodeStoryProfiles: Record<string, EpisodeStoryProfile> = {
  "the-friendly-stranger": {
    headings: ["A stranger opens the conversation.", "Trust is being built quickly.", "Small requests can test your boundaries.", "Choose what earns your trust."],
    lines: ["In Lagos, you meet someone through social media who quickly wants to move the conversation into private messages.", "After building rapport, the person asks for personal details and hints that they urgently need a small favour.", "A familiar profile photo and warm conversation do not prove identity or make the request safe.", "Your objective: protect personal information, set boundaries, and verify claims through an independent channel."],
    takeaway: "Friendliness is not proof of identity. Keep personal details private, question unusual requests, and verify a person's claims independently."
  },
  "the-urgency-game": {
    headings: ["A deadline appears.", "Pressure changes your thinking.", "The clock is part of the trap.", "Take back control of the decision."],
    lines: ["In Abuja, a message claims you must confirm an opportunity or resolve an account issue before the end of the day.", "The sender warns that you will lose access or miss out unless you click a link immediately.", "The deadline has not been independently confirmed; fear of loss may be driving the request.", "Your objective: pause, open the relevant official service yourself, and verify the claim before acting."],
    takeaway: "Urgency is a tactic, not evidence. Pause and verify independently before sending money, sharing codes, or opening links."
  },
  "the-phishing-trap": {
    headings: ["The message looks official.", "The details tell another story.", "A link is not proof of safety.", "Inspect before you click."],
    lines: ["In Ibadan, you receive a message using familiar branding and claiming that your online account needs attention.", "The message urges you to follow a link, but the sender and full destination have not been verified.", "A copied logo or convincing page can hide a lookalike website designed to collect your login details.", "Your objective: avoid the message link and reach the service through its official app or an independently verified address."],
    takeaway: "A familiar logo or urgent warning can be copied. Check the sender and destination, and use an official channel you find independently."
  },
  "trust-me-im-from-your-bank": {
    headings: ["A caller claims to be your bank.", "Confidence does not prove identity.", "Your security codes stay yours.", "Verify the caller independently."],
    lines: ["In Port Harcourt, you receive an unexpected call from someone claiming to be from your bank's fraud team.", "The caller says your account is at risk and asks you to act while they stay on the line.", "They may request an OTP, PIN, password, or unfamiliar USSD action; these are serious warning signs.", "Your objective: end the call and contact your bank through an independently verified official channel."],
    takeaway: "Caller ID, logos, and confident language do not establish identity. Never disclose PINs or OTPs; contact your bank using independently verified details."
  },
  "the-missing-otp": {
    headings: ["A code arrives unexpectedly.", "Someone asks you to forward it.", "That code may unlock your account.", "Keep the code private."],
    lines: ["A login or verification code arrives even though you did not request one.", "A person then claims the code was sent by mistake and asks you to share it.", "The request may be an attempt to complete an account takeover.", "Your objective: refuse to share the code and check your account through its official service."],
    takeaway: "Never share an OTP or verification code. An unexpected code can signal an attempted login, so review account activity and secure access independently."
  },
  "the-account-under-siege": {
    headings: ["An account warning appears.", "One password may protect many doors.", "Recovery choices matter.", "Secure the account at its source."],
    lines: ["You receive an alert about a login you do not recognise.", "A reused password or compromised credential may put more than one account at risk.", "You need to separate genuine account signals from follow-up messages designed to exploit the alert.", "Your objective: verify the alert through the official service and strengthen affected account access."],
    takeaway: "Use unique passwords and multifactor authentication. Verify security alerts directly in the official account, not through links in unexpected messages."
  },
  "the-device-is-the-door": {
    headings: ["Your phone holds the keys.", "One device can connect many accounts.", "Physical access is digital access.", "Protect the doorway."],
    lines: ["Your phone contains messages, payment apps, recovery channels, and personal information.", "A lost, borrowed, or unlocked device can expose more than the device itself.", "Screen locks, updates, app permissions, and account sessions all affect the risk.", "Your objective: identify the most important protections and reduce access to sensitive accounts."],
    takeaway: "Secure your device with a strong screen lock, updates, careful app permissions, and account protections. A phone is often the recovery key to many services."
  },
  "the-code-they-need": {
    headings: ["A verification code is requested.", "The request changes the risk.", "A code can complete a takeover.", "Keep authentication in your control."],
    lines: ["A person or message asks you to read out or forward a login code.", "They may claim to be support, a friend, or someone fixing a technical problem.", "The code is intended to prove control of an account, so giving it away can defeat that protection.", "Your objective: reject the request and verify the situation through the service itself."],
    takeaway: "Treat authentication codes like keys. Do not share them with callers, supposed support agents, or anyone who contacts you unexpectedly."
  },
  "the-session-hijack": {
    headings: ["You are already signed in.", "An open session can be stolen.", "A password is not the only target.", "Check and protect active sessions."],
    lines: ["You notice an unfamiliar prompt or activity while your account is already open.", "Some attacks aim to capture a session or trick you into approving access, rather than guessing a password.", "Untrusted downloads, deceptive pages, and unexpected approval requests can put an active session at risk.", "Your objective: review active sessions, revoke unfamiliar access, and use trusted security steps."],
    takeaway: "Protect active sessions as well as passwords. Revoke unknown sessions, avoid untrusted downloads, and review unexpected access approvals."
  },
  "lock-it-down": {
    headings: ["Several warning signs converge.", "Protect the account and the device.", "Act in the right order.", "Finish with stronger defenses."],
    lines: ["A series of account and device warning signs now needs a coordinated response.", "You must decide what to verify first, what access to revoke, and how to avoid a second scam.", "Rushed changes on an untrusted device can expose new credentials or destroy useful context.", "Your objective: verify the incident, secure trusted access, and leave the account harder to compromise."],
    takeaway: "When an account may be compromised, use a trusted device, verify through official channels, secure access, and review sessions and recovery options."
  },
  "the-payment-that-never-came": {
    headings: ["A customer says the payment is complete.", "A screenshot is not settlement.", "Check the account, not the claim.", "Verify before releasing the goods."],
    lines: ["In a Lagos shop, a customer shows a transfer screenshot and asks to collect the goods immediately.", "The screenshot looks convincing, but it may be edited, delayed, or refer to another transaction.", "The reliable evidence is the transaction record in your own official bank or payment app—not the customer's screen.", "Your objective: confirm the funds and transaction details in your own account before releasing the goods."],
    takeaway: "Do not rely on screenshots or messages as proof of payment. Confirm the transaction in your own official account before releasing goods or services."
  },
  "the-pos-switch": {
    headings: ["A POS transaction feels routine.", "A small switch can redirect the money.", "Watch the amount and destination.", "Confirm the transaction yourself."],
    lines: ["In Calabar, you are paying a merchant or handling a customer transaction at a busy point-of-sale counter.", "Queues and distractions can draw attention away from the amount, recipient, or transaction status.", "Never share your PIN or assume a screen message alone proves the correct transaction was completed.", "Your objective: confirm the amount and recipient, protect your PIN, and check the final transaction record."],
    takeaway: "At a POS terminal, confirm the amount and recipient, protect your PIN, and check the final transaction status through the appropriate account or receipt."
  },
  "the-payment-link": {
    headings: ["A payment link arrives.", "The destination may be disguised.", "A secure-looking page can still deceive.", "Verify the destination first."],
    lines: ["Someone sends a link to collect a payment, refund, delivery fee, or account charge.", "The message may imitate a familiar service while sending you to a different domain.", "Entering card details, passwords, or OTPs on the wrong page can expose your account.", "Your objective: verify the request and destination before entering sensitive information or paying."],
    takeaway: "Do not trust a payment link just because it looks polished. Verify the request and domain independently, and never disclose banking PINs or OTPs."
  },
  "the-investment-hook": {
    headings: ["An opportunity promises fast returns.", "Guarantees are a warning sign.", "Pressure can replace due diligence.", "Check before you commit money."],
    lines: ["An investment pitch promises unusually high or guaranteed returns.", "The promoter may use testimonials, screenshots, or a limited-time offer to build confidence.", "Those claims do not establish licensing, legitimacy, or the ability to withdraw funds.", "Your objective: independently check the provider, risks, and terms before committing money."],
    takeaway: "Guaranteed profits and pressure to recruit or pay quickly are warning signs. Independently verify the provider and never invest money you cannot afford to lose."
  },
  "follow-the-money": {
    headings: ["Several payment clues appear.", "Each record tells only part of the story.", "Verify the trail before acting.", "Make a decision supported by evidence."],
    lines: ["A suspicious financial situation includes messages, payment claims, and transaction references.", "No single screenshot or confident explanation may tell the full story.", "You need to compare independent records and avoid sending more money to recover a supposed loss.", "Your objective: establish what the evidence supports and choose the safest next step."],
    takeaway: "Compare transaction records with independent evidence. Do not pay extra fees to unlock refunds or recover funds without verifying the provider through official channels."
  },
  "the-document-request": {
    headings: ["A request for your identity arrives.", "The reason deserves scrutiny.", "Sensitive data can be reused.", "Verify the need before sharing."],
    lines: ["A message asks you to send an identity document or personal identification number to complete a routine process.", "The requester may use official language, but you still need to establish who will receive the data and why it is necessary.", "Identity documents and national identification details can be misused for impersonation or fraud.", "Your objective: independently verify the organisation and share only information that is genuinely required through a trusted channel."],
    takeaway: "Treat NIN, BVN, identity documents, and personal records as sensitive. Verify the organisation, purpose, and channel before sharing, and disclose only what is necessary."
  },
  "the-digital-trail": {
    headings: ["Small details begin to connect.", "Public clues can reveal a pattern.", "Context changes what a detail means.", "Limit what strangers can assemble."],
    lines: ["A stranger seems to know details about your routine, contacts, or interests.", "Those clues may have been gathered from posts, profiles, comments, and public records over time.", "Individually harmless details can combine into a useful profile for impersonation or targeted scams.", "Your objective: identify exposed information and reduce what an unknown person can learn about you."],
    takeaway: "Review public profiles and old posts from the perspective of a stranger. Remove unnecessary exposure and avoid publishing information that reveals routines, recovery details, or security answers."
  },
  "the-verification-trap": {
    headings: ["A routine check asks for more.", "Verification can be impersonated.", "The requested data may be the real target.", "Check through a separate channel."],
    lines: ["A service claims that your identity or account must be verified immediately.", "The request asks for information or documents that seem excessive for the stated purpose.", "Attackers can imitate a legitimate verification process to collect data or authentication secrets.", "Your objective: contact the service through an independently located official channel and confirm exactly what is required."],
    takeaway: "A request labelled verification is not automatically legitimate. Confirm the request independently and never disclose passwords, PINs, or OTPs as proof of identity."
  },
  "the-impersonation-file": {
    headings: ["Someone appears to be you.", "Personal details make the story convincing.", "A familiar profile is not proof.", "Verify the person behind the account."],
    lines: ["A message or profile uses your name, photo, workplace, or other details to appear genuine.", "The impersonator may contact friends, colleagues, or services and ask for money or access.", "Copied personal information can make a false identity look convincing without proving who controls it.", "Your objective: preserve relevant evidence, warn affected contacts through trusted channels, and report the impersonation to the platform."],
    takeaway: "If someone impersonates you, preserve URLs and timestamps, report the profile, and alert affected contacts using a separate trusted channel. Do not engage with suspicious requests."
  },
  "protect-your-identity": {
    headings: ["The clues form a personal profile.", "Reduce the information exposed.", "Secure the accounts tied to you.", "Make identity protection routine."],
    lines: ["Several small exposures could now be combined to impersonate you or target your accounts.", "You need to decide what to remove, what to secure, and which suspicious requests deserve a response.", "Protecting identity includes account security, careful disclosure, and monitoring for misuse.", "Your objective: reduce unnecessary exposure and establish practical habits that protect your identity over time."],
    takeaway: "Limit personal data sharing, use unique passwords and multifactor authentication, and act quickly if you suspect identity misuse. Verify any recovery or reporting service independently."
  },
  "the-download-you-didnt-verify": {
    headings: ["A useful app appears outside the store.", "The installer asks for trust first.", "Malware can imitate legitimate tools.", "Verify before installing."],
    lines: ["A message offers an APK or installer that promises a prize, delivery update, banking fix, or urgent service.", "The sender asks you to install it and grant permissions before you can verify the source.", "An untrusted app can steal information, intercept activity, or misuse device access.", "Your objective: refuse the unverified install and obtain software only from a trusted official source."],
    takeaway: "Do not install APKs from unsolicited messages or unknown websites. Verify the publisher and source, keep device protections enabled, and review permissions before installing."
  },
  "permissions-with-a-price": {
    headings: ["An app asks for broad access.", "The permission does not fit the job.", "Excess access increases exposure.", "Grant only what is necessary."],
    lines: ["A simple app requests access to contacts, messages, accessibility, files, or other sensitive functions.", "Some permissions may be unrelated to the feature the app claims to provide.", "Excessive access can expose data or allow misuse if the app is malicious or compromised.", "Your objective: evaluate the permission against the app's real purpose and deny access that is not necessary."],
    takeaway: "Review permissions in context. Deny unnecessary access, remove suspicious apps, and revisit permissions periodically rather than accepting every prompt."
  },
  "the-lost-phone": {
    headings: ["Your phone is missing.", "Your accounts may still be exposed.", "Act through trusted recovery tools.", "Protect access while you search."],
    lines: ["You realise your phone is lost, and it may contain messages, payment apps, and account sessions.", "Waiting can give someone time to access sensitive information, especially if the device was unlocked.", "You need to secure your accounts and SIM while using official device-finding and recovery services.", "Your objective: protect account access, contact your mobile provider where appropriate, and use trusted tools to locate or secure the device."],
    takeaway: "Use official device-finding tools, lock or erase a missing device when appropriate, secure important accounts, and contact your mobile provider if your SIM may be at risk."
  },
  "the-connection-trap": {
    headings: ["A connection offers quick convenience.", "The accessory or network is unknown.", "Data can travel through the wrong path.", "Choose a trusted connection."],
    lines: ["You are offered a public Wi-Fi network, unfamiliar cable, or charging point while away from home.", "The name or appearance does not prove that the connection is safe.", "A hostile network or accessory may expose traffic or attempt unwanted data access.", "Your objective: use a trusted connection and avoid sensitive activity on connections you cannot verify."],
    takeaway: "Prefer trusted networks and your own charger or power adapter. Avoid sensitive account activity on unknown Wi-Fi, and disable unnecessary sharing and automatic connection features."
  },
  "when-the-phone-turns-strange": {
    headings: ["Your phone starts behaving differently.", "One symptom is not a diagnosis.", "Check before making risky changes.", "Respond safely and methodically."],
    lines: ["Your phone shows unusual pop-ups, unfamiliar apps, unexpected data use, or account alerts.", "Some symptoms have ordinary causes, but a combination of unexplained changes deserves investigation.", "Randomly installing cleaner apps or following unsolicited support instructions can make the problem worse.", "Your objective: preserve relevant details, review trusted device settings, remove suspicious access, and seek official support when needed."],
    takeaway: "Investigate unusual device behaviour calmly. Review installed apps and permissions, update the system, secure accounts from a trusted device, and use official support rather than unknown repair links."
  }
  ,
  "the-link-looks-right": {
    headings: ["A familiar link appears.", "Appearances can be copied.", "Inspect the destination first.", "Trust the verified address."],
    lines: ["A message arrives with a link that looks like a service you use every day.", "Scammers can imitate logos, page layouts, and familiar words while sending you to a different destination.", "Pause before opening it. Check the full domain through a trusted route, and avoid signing in from an unexpected message.", "Your objective: reach the service by typing its known address or using its official app, then check for the claimed alert there."],
    takeaway: "A familiar-looking link is not proof of safety. Verify the domain independently and access important accounts through a known, trusted route."
  },
  "the-domain-check": {
    headings: ["One letter changes the destination.", "Read beyond the brand name.", "Use an independent route.", "Verify before you sign in."],
    lines: ["A website name resembles a trusted bank or delivery company, but something feels slightly different.", "Lookalike domains may add words, swap characters, or use an unfamiliar ending to appear legitimate.", "Do not rely on the logo or padlock alone. Compare the domain with the address published by the organisation through an independent source.", "Your objective: leave the suspicious page and open the official service using a saved bookmark or verified address."],
    takeaway: "Check the complete domain, not just the brand name. HTTPS protects the connection to a site; it does not prove the site is genuine."
  },
  "the-browser-warning": {
    headings: ["Your browser raises an alert.", "The warning is there for a reason.", "Do not force your way through.", "Choose the safer route."],
    lines: ["A page you were sent to displays a browser warning about security or a potentially deceptive site.", "An attacker may pressure you to ignore the warning, claiming it is just a temporary problem.", "Do not enter passwords, payment details, or recovery codes, and do not bypass the warning just to complete the task.", "Your objective: close the page and contact the organisation through its official app, known address, or verified support channel."],
    takeaway: "Treat browser security warnings seriously. Stop, close the page, and verify the destination independently instead of bypassing the alert."
  },
  "the-qr-detour": {
    headings: ["A QR code promises convenience.", "The destination stays hidden at first.", "Preview before proceeding.", "Verify the service yourself."],
    lines: ["A poster, package, or message asks you to scan a QR code to pay, claim a prize, or resolve an account issue.", "A QR code can conceal a malicious or misleading destination just as an ordinary link can.", "Preview the destination before opening it. Be especially cautious if it asks for urgent payment, credentials, or an app download.", "Your objective: confirm the request with the organisation and use its official website or app rather than an unverified QR destination."],
    takeaway: "QR codes are links in another form. Preview the address, question unexpected payment requests, and verify through a trusted channel."
  },
  "the-safe-connection": {
    headings: ["You need to connect while away.", "Convenience can expose sensitive activity.", "Choose a trusted connection.", "Protect the account as well."],
    lines: ["You are in a public place and need to check email or make an important transaction.", "An unfamiliar Wi-Fi network may be operated by someone trying to observe or redirect your activity.", "Prefer mobile data or a trusted network for sensitive actions. Avoid unexpected network sign-in pages and keep your device updated.", "Your objective: use a trusted connection, access the service through its official app or address, and enable multifactor authentication."],
    takeaway: "Use trusted connectivity for sensitive activity. HTTPS and multifactor authentication help, but they do not make every public network or pop-up trustworthy."
  },
  "the-wallet-door": {
    headings: ["Your wallet is the doorway.", "The wrong approval can be costly.", "Inspect the request carefully.", "Keep control of your assets."],
    lines: ["A crypto site asks you to connect your wallet before you can view a reward or complete a transaction.", "Connecting a wallet is not the same as sending funds, but follow-up signature or token approval requests can grant meaningful permissions.", "Confirm the website independently and read what the wallet is asking you to sign. Never share your recovery phrase with a site or support agent.", "Your objective: reject unclear requests and use the wallet's trusted interface to review permissions and transaction details."],
    takeaway: "Verify crypto sites and inspect every signature or approval. A recovery phrase must remain private; legitimate support does not need it."
  },
  "the-recovery-phrase": {
    headings: ["Someone offers to restore your wallet.", "They ask for your recovery phrase.", "That phrase controls access.", "Keep it offline and private."],
    lines: ["A message claims your wallet will be frozen unless you validate it by entering your recovery phrase.", "Anyone who obtains the phrase may be able to take control of the wallet and its assets.", "Do not type the phrase into a website, share it in chat, or send it to supposed support staff.", "Your objective: dismiss the request, use the wallet's official documentation, and secure the phrase in a private offline location."],
    takeaway: "Never disclose a wallet recovery phrase. Treat requests to enter or send it online as a critical warning sign."
  },
  "the-approval-trap": {
    headings: ["A transaction asks for approval.", "The wording may hide broad access.", "Read before signing.", "Revoke access when appropriate."],
    lines: ["A decentralised application asks you to approve a token or sign a message to continue.", "Some approvals can allow a contract to move tokens later; a signature may also have consequences beyond a simple login.", "Check the asset, amount, spender, network, and purpose using trusted wallet details. Reject anything you cannot explain.", "Your objective: approve only what is necessary and review existing token permissions through a reputable, independently verified tool."],
    takeaway: "Do not sign blindly. Understand the spender and scope of an approval, limit permissions where possible, and review or revoke unnecessary access."
  },
  "the-network-switch": {
    headings: ["The network selection looks familiar.", "A wrong network can mislead you.", "Check every transaction detail.", "Confirm before sending."],
    lines: ["A crypto transfer screen offers multiple networks and a recipient address.", "Choosing an incompatible network or a fake network prompt can cause delays, confusion, or irreversible loss.", "Confirm the recipient, asset, network, and fees with the recipient through a trusted channel. Do not trust a copied address without checking it.", "Your objective: verify all details and, when appropriate, make a small test transfer before sending a larger amount."],
    takeaway: "Crypto transfers may be irreversible. Verify the recipient address, asset, network, and fees before confirming."
  },
  "the-irreversible-choice": {
    headings: ["The transfer is ready to send.", "There may be no undo button.", "Slow down the final check.", "Only confirm when certain."],
    lines: ["Someone pressures you to send crypto immediately to unlock an investment, avoid a penalty, or recover funds.", "Urgency is a common manipulation tactic, and blockchain transfers generally cannot be reversed by a bank-style dispute.", "Stop and independently verify the person, platform, wallet address, and reason for payment. Do not send more money to recover a supposed loss.", "Your objective: refuse the pressure, consult a trusted person if uncertain, and confirm only a legitimate transfer you fully understand."],
    takeaway: "Treat urgency around crypto payments as a warning. Verify independently and remember that confirmed transfers are often irreversible."
  },
  "the-first-response": {
    headings: ["You suspect an account is compromised.", "Act from a trusted device.", "Contain access first.", "Keep a clear record."],
    lines: ["An unfamiliar login alert or activity suggests someone may have accessed your account.", "Panic can lead to clicking fake support links or deleting useful evidence.", "Use a trusted device and the official service to secure the account, change the password, end unknown sessions, and strengthen multifactor authentication.", "Your objective: record the alert details and time, secure related accounts, and contact official support if access or money is at risk."],
    takeaway: "Respond calmly from a trusted device. Secure access, terminate unknown sessions, preserve relevant alerts, and use official support channels."
  },
  "contain-the-damage": {
    headings: ["Suspicious activity is still happening.", "Limit further access safely.", "Secure connected accounts.", "Escalate without delay."],
    lines: ["You discover suspicious activity spreading across email, social accounts, or financial services.", "A compromised email account can be used to reset passwords elsewhere, so connected accounts may also be at risk.", "From a trusted device, secure the primary email first where appropriate, end unfamiliar sessions, revoke suspicious app access, and notify your bank quickly if transactions are involved.", "Your objective: limit further damage, avoid interacting with the attacker, and follow the affected providers' official recovery steps."],
    takeaway: "Contain a suspected compromise by securing key accounts, ending unknown sessions, reviewing app access, and alerting financial providers promptly when needed."
  },
  "secure-the-account": {
    headings: ["Access is back in your hands.", "Make the recovery last.", "Remove hidden persistence.", "Strengthen the account."],
    lines: ["You have regained access, but that does not guarantee an attacker has lost every route back in.", "Unknown sessions, recovery details, forwarding rules, linked apps, or changed contact information may preserve access.", "Review account recovery methods, logged-in devices, forwarding settings, connected applications, and recent security events.", "Your objective: set a unique password, enable multifactor authentication, update recovery details, and save backup codes securely."],
    takeaway: "After recovery, review sessions, recovery options, forwarding rules, and connected apps. Use a unique password and multifactor authentication."
  },
  "the-evidence-trail": {
    headings: ["The incident leaves clues.", "Preserve before you clean up.", "Record facts, not guesses.", "Share evidence securely."],
    lines: ["You need to explain what happened to a service provider, bank, employer, or investigator.", "Deleting messages, resetting devices too early, or editing screenshots can remove context needed to understand the incident.", "Keep original messages, timestamps, transaction references, alerts, and relevant screenshots. Do not forward suspicious links by opening them or alter original records.", "Your objective: store copies securely, note what you observed and when, and provide them only to the appropriate official support or response team."],
    takeaway: "Preserve original evidence and timelines, distinguish observations from assumptions, and share records only through appropriate secure channels."
  },
  "back-from-the-breach": {
    headings: ["Recovery is more than a new password.", "Check what changed during the incident.", "Rebuild trust step by step.", "Turn the lesson into protection."],
    lines: ["The immediate threat appears contained, and you are ready to return to normal activity.", "An attacker may have changed recovery settings, accessed sensitive data, or used the account to contact other people.", "Review account activity, notify affected contacts when appropriate, check financial records, and follow official guidance for any exposed personal data.", "Your objective: document the incident, close remaining access paths, and adopt safeguards that reduce the chance of a repeat."],
    takeaway: "After an incident, verify recovery settings and recent activity, notify affected parties where necessary, preserve records, and improve safeguards."
  },
  "the-invoice-trap": {
    headings: ["An invoice arrives unexpectedly.", "Familiar details can be copied.", "Confirm the payment change.", "Protect the business funds."],
    lines: ["Your business receives an invoice or a notice that a supplier's bank details have changed.", "A convincing logo, correct names, or a familiar email thread does not prove the request is genuine.", "Verify the invoice and any changed account details using a known phone number or established contact, not the contact details in the new message.", "Your objective: pause payment until the supplier independently confirms the change and follow your organisation's payment approval process."],
    takeaway: "Independently confirm new invoices and bank-detail changes through a previously trusted contact channel before sending money."
  },
  "the-executive-impersonation": {
    headings: ["A senior person makes an urgent request.", "Authority can be used as pressure.", "Follow the same controls.", "Verify before acting."],
    lines: ["A message that appears to come from a director asks you to make a confidential or urgent payment.", "Attackers may imitate executives and discourage questions by invoking rank, secrecy, or a deadline.", "Do not bypass approval procedures. Verify the request through a separate, established channel and involve the appropriate colleague when required.", "Your objective: confirm the requester's identity and purpose before sharing sensitive information or authorising a transaction."],
    takeaway: "Urgency and seniority are not proof of identity. Keep payment controls in place and verify unusual requests independently."
  },
  "the-shared-account": {
    headings: ["A team shares one login.", "Convenience hides responsibility.", "Give each person accountable access.", "Review access regularly."],
    lines: ["Several staff members use the same account because it seems easier than managing individual access.", "Shared credentials make it difficult to identify actions, remove one person's access, or spot misuse.", "Where possible, create named user accounts, apply least-privilege permissions, enable multifactor authentication, and use an approved password manager for credentials that must be shared.", "Your objective: replace unnecessary shared logins with accountable access and promptly remove access that is no longer needed."],
    takeaway: "Prefer individual accounts, least-privilege access, multifactor authentication, and regular access reviews over shared passwords."
  },
  "the-data-exit": {
    headings: ["A file is about to leave the team.", "Small transfers can expose sensitive data.", "Check destination and permission.", "Share only what is necessary."],
    lines: ["A colleague or external contact asks you to send a customer list, payroll sheet, or internal document to a new destination.", "The request may be legitimate, mistaken, or an attempt to move confidential information outside approved systems.", "Confirm the recipient and business purpose, use an approved sharing method, check access settings, and remove unnecessary personal or confidential details.", "Your objective: share the minimum necessary information with an authorised recipient and follow your organisation's data-handling policy."],
    takeaway: "Before sharing business data, verify the recipient and purpose, minimise the information, and use approved access-controlled channels."
  },
  "the-business-under-attack": {
    headings: ["Several warning signs appear together.", "Coordinate instead of improvising.", "Protect people and operations.", "Learn from the incident."],
    lines: ["Staff report suspicious emails, account alerts, or unusual requests around the same time.", "Treating each report in isolation may delay a coordinated response or cause evidence to be lost.", "Report the signs through the organisation's established incident channel, avoid forwarding dangerous links, and follow the response lead's instructions.", "Your objective: contain the incident safely, preserve relevant records, communicate through trusted channels, and document lessons for improvement."],
    takeaway: "Coordinate incident response, preserve evidence, use trusted communications, and follow established business continuity and reporting procedures."
  },
  "the-oversharing-habit": {
    headings: ["A harmless post reveals more than expected.", "Details can combine into a profile.", "Pause before publishing.", "Share with intention."],
    lines: ["A public post reveals your birthday, workplace, travel plans, or the names of people close to you.", "Separate details can be combined to guess security answers, impersonate you, or target you with believable scams.", "Review the audience and remove details that are not needed. Avoid posting live travel plans, identity documents, or account-recovery clues.", "Your objective: share deliberately, limit the audience, and keep private information out of public posts."],
    takeaway: "Think about how public details can be combined. Limit audiences and avoid sharing identity or account-recovery information unnecessarily."
  },
  "the-app-data-grab": {
    headings: ["An app asks for broad permissions.", "Access should match its purpose.", "Review what it can reach.", "Keep only what makes sense."],
    lines: ["A simple app requests access to contacts, location, microphone, photos, or other data unrelated to its main function.", "Excessive permissions can expose personal information, even when an app's appearance seems ordinary.", "Check the developer and privacy information, deny permissions that are not necessary, and install apps only from trusted sources.", "Your objective: remove unnecessary access and uninstall apps you do not trust or no longer use."],
    takeaway: "Grant only permissions that are necessary for an app's purpose, review them periodically, and remove apps you no longer trust."
  },
  "the-public-profile": {
    headings: ["Your profile is open to everyone.", "Public details invite targeted contact.", "Review visibility settings.", "Keep sensitive details private."],
    lines: ["Your social profile reveals your phone number, routine, workplace, family links, or other identifying information.", "Scammers can use public details to impersonate people you know or make fraudulent messages seem credible.", "Review profile visibility, friend or follower lists, tagging settings, and contact information. Remove details strangers do not need to know.", "Your objective: reduce unnecessary exposure while keeping the information you genuinely want public."],
    takeaway: "Review profile and contact visibility, limit unnecessary personal details, and be cautious with unexpected messages that cite public information."
  },
  "the-data-broker": {
    headings: ["A service knows details about you.", "Information may travel between services.", "Limit unnecessary collection.", "Use your rights and settings."],
    lines: ["You discover that a people-search site or online service lists personal details you did not expect to be public.", "Information can be collected from public records, apps, websites, and other sources, then combined or republished.", "Review the service's privacy and removal process, tighten account settings, and avoid giving additional information to unverified sites that promise instant removal.", "Your objective: document the exposure, use legitimate opt-out or removal routes where available, and reduce future data sharing."],
    takeaway: "Use legitimate privacy controls and removal processes where available, and be wary of services that demand more sensitive data to fix an exposure."
  },
  "the-privacy-reset": {
    headings: ["It is time to review your digital footprint.", "Small settings make a difference.", "Start with the highest risks.", "Make privacy a routine."],
    lines: ["You want to reduce what apps, accounts, and strangers can learn about you online.", "Privacy is not one switch; account visibility, app permissions, location access, and old accounts all matter.", "Review public profiles, location permissions, connected apps, active sessions, and unused accounts. Strengthen important accounts with unique passwords and multifactor authentication.", "Your objective: make a short review routine and revisit it whenever you install an app, change a device, or notice unexpected activity."],
    takeaway: "Build a regular privacy check: review sharing, permissions, sessions, connected apps, and unused accounts."
  },
  "the-first-impression": {
    headings: ["A message looks professional.", "Polish is easy to imitate.", "Check the source, not the style.", "Verify the claim independently."],
    lines: ["You receive a polished message offering a job, grant, prize, delivery, or account update.", "Professional language, logos, and testimonials can be copied; they are not proof that the sender or offer is genuine.", "Check the sender and domain, look for independent confirmation, and be cautious if the offer demands fees, credentials, or personal documents immediately.", "Your objective: verify the organisation through a trusted independent source before responding or sharing information."],
    takeaway: "Judge a message by verifiable evidence, not appearance. Independently confirm the organisation and be wary of upfront fees or urgent data requests."
  },
  "the-money-moment": {
    headings: ["The request reaches your wallet.", "Pressure can rush a costly choice.", "Pause and check the facts.", "Pay only after verification."],
    lines: ["Someone asks you to pay a fee to unlock a prize, secure a job, receive a grant, or recover lost money.", "Fraudsters often create urgency or promise a larger payout to make the first payment feel harmless.", "Verify the offer and organisation independently, speak with a trusted person, and never share a PIN, OTP, or banking password to receive funds.", "Your objective: refuse unexplained upfront payments and confirm every payment request before authorising it."],
    takeaway: "Verify the offer before paying. Do not disclose PINs or OTPs, and be suspicious of fees demanded to release prizes, jobs, grants, or recovered funds."
  },
  "the-access-point": {
    headings: ["Someone asks for access.", "Access can expose more than one file.", "Confirm identity and necessity.", "Grant the minimum required."],
    lines: ["A person asks for a login code, account invitation, remote access, or permission to view a file.", "A small-looking access request can expose an entire account, device, or organisation.", "Confirm the person's identity and reason through a trusted channel. Never share one-time codes or passwords, and use limited, revocable permissions when access is legitimate.", "Your objective: grant only necessary access to verified people and review or remove it when the task ends."],
    takeaway: "Verify who is asking and why. Never share authentication codes, and use the least access needed with a clear end point."
  },
  "the-identity-test": {
    headings: ["A stranger claims to be someone you know.", "Names and photos can be copied.", "Use a second channel.", "Confirm before sharing."],
    lines: ["A familiar name or profile asks for money, sensitive documents, or urgent help.", "An account may be impersonated or compromised even when the profile picture and conversation history look real.", "Contact the person using a previously known number or another established channel. Ask a question that does not reveal private information, and do not rely solely on the incoming account.", "Your objective: confirm the person's identity independently before sending money, codes, or personal information."],
    takeaway: "Verify unexpected requests for money or sensitive information through a separate, previously trusted channel."
  },
  "the-recovery-choice": {
    headings: ["You need to recover an account.", "Fake recovery help can worsen the loss.", "Use the official process.", "Secure the account afterward."],
    lines: ["You are locked out of an account and find a message offering quick recovery for a fee or asking for your verification code.", "Impersonated support services often target people at their most vulnerable and may steal more information or money.", "Start from the service's official app or typed address. Never give support agents your password, OTP, or wallet recovery phrase.", "Your objective: complete the official recovery process, review sessions and recovery details afterward, and report suspicious recovery offers."],
    takeaway: "Recover accounts only through official channels. Never pay unverified recovery agents or disclose passwords, OTPs, or wallet recovery phrases."
  },
  "the-suspicious-login": {
    headings: ["An alert arrives.", "Check the account itself.", "Signals need context.", "Secure what the evidence supports."],
    lines: ["You receive an unexpected sign-in alert and need to establish whether it reflects real account activity.", "The alert's link and the sender's appearance are not proof that the message is genuine.", "Check the service's own security history, assess unfamiliar devices carefully, and remember that IP-based locations can be approximate.", "Your objective: verify the alert independently, protect account access, and avoid accusations unsupported by evidence."],
    takeaway: "Open the official service independently, review its security records, and treat location clues as context rather than proof of identity."
  },
  "follow-the-digital-trail": {
    headings: ["The records form a timeline.", "Check where each detail came from.", "Facts are not the same as theories.", "Reach a supported conclusion."],
    lines: ["Several alerts and account changes appear close together, and you need to reconstruct the sequence.", "Official account records, forwarded screenshots, and personal suspicions do not carry the same evidential weight.", "Preserve original records, record timestamps accurately, and separate observed facts from interpretations.", "Your objective: build a careful timeline and state only what the available evidence supports."],
    takeaway: "Preserve original records, compare independent signals, and clearly label unverified claims. A timeline can support investigation without proving who was responsible."
  },
  "preserve-the-evidence": {
    headings: ["A suspicious event needs documenting.", "Keep the original context.", "Protect people as well as records.", "Preserve and report safely."],
    lines: ["A suspicious message, transaction, or device event may need to be reported to the relevant provider.", "Screenshots can help, but original messages, timestamps, sender details, and transaction references may provide important context.", "Do not click suspicious links or expose sensitive records in public groups; use a separate trusted device if the affected device may be compromised.", "Your objective: preserve relevant facts securely and share them only through verified reporting channels."],
    takeaway: "Keep original records when safe, note timestamps and references accurately, avoid interacting with suspicious links or apps, and share evidence only with verified support or appropriate authorities."
  },
  "contain-the-breach": {
    headings: ["Warning signs suggest possible compromise.", "Stop further unauthorised access.", "Recover from a trusted device.", "Confirm the account is secure."],
    lines: ["An unfamiliar sign-in or unauthorised transaction suggests an account may be compromised.", "Use the service's official app or a known address instead of links in unexpected alerts.", "From a trusted device, revoke unfamiliar sessions, secure credentials and recovery settings, and contact the provider through a verified channel when money or access is at risk.", "Your objective: limit further damage and verify that sessions, recovery methods, and connected apps are secure."],
    takeaway: "Use a trusted device and official channels, revoke unknown sessions, secure recovery settings, and contact the bank or provider promptly if financial activity is unauthorised."
  },
  "the-incident-report": {
    headings: ["Build the record from facts.", "Order the events.", "Mark what remains unknown.", "Turn findings into safer practice."],
    lines: ["You need to document a suspected account or device incident for a responsible support team or organisation.", "Timestamps, record sources, actions taken, and known impact help others understand what happened.", "Separate confirmed observations from assumptions, avoid unsupported accusations, and protect credentials and personal information.", "Your objective: produce a clear timeline, document containment and recovery, and identify follow-up actions without overstating certainty."],
    takeaway: "A useful incident report records scope, timeline, evidence sources, actions, known impact, and unresolved questions. Use findings to improve controls and assign follow-up actions."
  },
};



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
  const preDecisionEvidence = getChallengeEvidence(challenge || null);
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
  const inspectedClueCount = challenge ? preDecisionEvidence.filter((item) => evidence[`${challenge.id}:${item.key}`]).length : 0;
  const preDecisionComplete = inspectedClueCount === preDecisionEvidence.length;
  const isLast = current === challenges.length - 1;
  const avatars = [
    { id: "akong", name: "Akong", role: "The Scam Defender", motto: "Spot the deception. Protect what matters.", image: "/character/akong.jpg", fullBodyImage: "/character/akong-fullbody.png" },
    { id: "alex", name: "Alex", role: "The Scam Spotter", motto: "Every red flag tells a story.", image: "/character/alex.jpg", fullBodyImage: "/character/alex-fullbody.png" },
    { id: "julia", name: "Julia", role: "The Cyber Guardian", motto: "Stay alert. Stay secure. Stay one step ahead.", image: "/character/julia.jpg", fullBodyImage: "/character/julia-fullbody.png" },
  ];
  const selectedAvatar = avatars.find((avatar) => avatar.id === avatarId) || avatars[0];
  const episodeStory = episodeStoryProfiles[missionSlug] ?? null;
  const openingHeadings = episodeStory?.headings ?? [
    mission?.title ?? "Your next security decision",
    "The situation develops.",
    "Examine the evidence before you act.",
    "Your mission begins now.",
  ];
  const openingLines = episodeStory?.lines ?? [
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
            <section className={generalStyles.completeScene}>
              <div className={generalStyles.completionAtmosphere} aria-hidden="true"><span /><span /><span /><i /><i /><b /><b /></div>
              <div className={generalStyles.completionStatus}><span className={generalStyles.completionStatusDot} /> FIELD REPORT · EPISODE <span>RUN COMPLETE</span></div>
              <div className={generalStyles.completeBadge}><ShieldCheck size={34}/></div>
              <p className={generalStyles.kicker}>EPISODE COMPLETED</p>
              <h1>You completed {mission.title}.</h1>
              <p className={generalStyles.completeLead}>Your decisions and investigation have been recorded against your Pi identity. Your reward is part of your unified Pioneer progression.</p>
              <div className={generalStyles.completionMilestone}><span className={generalStyles.completionMilestoneIcon}>✓</span><div><strong>FIELD OBJECTIVE RECORDED</strong><p>The episode is complete. Review the incident reconstruction and investigation results below to reinforce what you learned.</p></div></div>
              <div className={generalStyles.finalStats}>
                <div><strong>{String((complete.completion as Record<string, unknown> | undefined)?.xpAwarded ?? 0)}</strong><span>XP awarded</span></div>
                <div><strong>{answeredCount}/{challenges.length}</strong><span>Decisions recorded</span></div>
                <div><strong>{progress}%</strong><span>Episode progress</span></div>
              </div>
              <div className={generalStyles.completionProgress}><div><span>EPISODE COMPLETION</span><strong>{progress}%</strong></div><div className={generalStyles.completionProgressTrack} role="progressbar" aria-label="Episode completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{width:`${progress}%`}} /></div></div>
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
              <section className={generalStyles.nextObjective} aria-label="Next step in your security adventure">
                <div className={generalStyles.nextObjectiveIcon}><ArrowRight size={21}/></div>
                <div className={generalStyles.nextObjectiveCopy}><span>NEXT OBJECTIVE</span><strong>Return to Adventure library</strong><p>Choose the next episode available to your Pioneer profile.</p></div>
                <Link href="/pi/dashboard/adventure" className={generalStyles.nextObjectiveLink}>OPEN <ArrowRight size={16}/></Link>
              </section>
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
                    <h1>{openingHeadings[storyStep]}</h1>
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

                <section className={generalStyles.evidenceScan} aria-labelledby="evidence-scan-title">
                  <div className={generalStyles.evidenceScanHeader}>
                    <div>
                      <span className={generalStyles.evidenceEyebrow}>FIELD INVESTIGATION · CHALLENGE {current + 1}</span>
                      <h2 id="evidence-scan-title">Investigate this scenario first</h2>
                      <p>Inspect clues tied to <strong>{challenge.title}</strong>. Each challenge has its own evidence; verify the details before making your decision.</p>
                    </div>
                    <span className={generalStyles.evidenceCounter}>{inspectedClueCount}/{preDecisionEvidence.length} clues</span>
                  </div>
                  <div className={generalStyles.evidenceClueGrid}>
                    {preDecisionEvidence.map((clue) => {
                      const inspected = !!evidence[`${challenge.id}:${clue.key}`];
                      return <button key={clue.key} type="button" className={`${generalStyles.evidenceClue} ${inspected ? generalStyles.evidenceClueInspected : ""}`} aria-label={`${clue.title}. ${inspected ? "Evidence inspected." : "Inspect this evidence clue."}`} aria-expanded={inspected} aria-controls={`evidence-detail-${challenge.id}-${clue.key}`} onClick={() => inspectEvidence(clue.key)} disabled={attemptStatus !== "in_progress" || busy || inspected}>
                        <span className={generalStyles.evidenceClueTop}><span className={generalStyles.evidenceNumber}>{clue.number}</span><span className={generalStyles.evidenceStatus}>{inspected ? "INSPECTED ✓" : "TAP TO INSPECT"}</span></span>
                        <strong>{clue.title}</strong><span className={generalStyles.evidencePrompt}>{clue.prompt}</span>
                        <span id={`evidence-detail-${challenge.id}-${clue.key}`} className={generalStyles.evidenceDetail} role="status" aria-live="polite" hidden={!inspected}>{clue.detail}</span>
                      </button>;
                    })}
                  </div>
                  <div className={generalStyles.evidenceProgressTrack} role="progressbar" aria-label="Evidence investigation progress" aria-valuemin={0} aria-valuemax={preDecisionEvidence.length} aria-valuenow={inspectedClueCount} aria-valuetext={`${inspectedClueCount} of ${preDecisionEvidence.length} clues inspected`}>
                    <span style={{ width: `${(inspectedClueCount / preDecisionEvidence.length) * 100}%` }} />
                  </div>
                  <div className={generalStyles.evidenceProgressMeta}><span>{preDecisionComplete ? "INVESTIGATION COMPLETE" : "INVESTIGATION PROGRESS"}</span><strong>{inspectedClueCount} OF {preDecisionEvidence.length} CLUES</strong></div>
                  <p className={generalStyles.evidenceInstruction} role="status">{preDecisionComplete ? "Evidence scan complete. You can now make your decision." : "Inspect every clue to unlock your decision."}</p>
                </section>
                <div className={styles.choiceHeading}><span>WHAT WOULD YOU DO?</span><small>Choose the safest response</small></div>
                <div className={styles.choices}>
                  {challenge.options.map((option, index) => (
                    <button key={index} disabled={attemptStatus !== "in_progress" || !!savedAnswer || busy || !preDecisionComplete} onClick={() => setSelected(index)} className={savedAnswer?.selectedIndex === index ? styles.choiceSaved : selected === index ? styles.choiceSelected : styles.choice}>
                      <span>{String.fromCharCode(65 + index)}</span><b>{typeof option === "string" ? option : option.label}</b>{savedAnswer?.selectedIndex === index && <CheckCircle2 size={17}/>}
                    </button>
                  ))}
                </div>
                {savedAnswer ? (
                  <div className={generalStyles.outcomeScene}>
                    <div className={generalStyles.outcomeAtmosphere} aria-hidden="true"><span /><span /><span /><i /><i /><b /><b /><b /></div>
                    <div className={generalStyles.outcomeHUD} aria-hidden="true">
                      <span className={generalStyles.hudRadar}>◉</span>
                      <span>THREAT ANALYSIS <small>LIVE DEBRIEF</small></span>
                      <span className={savedAnswer.isCorrect ? generalStyles.hudSafe : generalStyles.hudRisk}>● {savedAnswer.isCorrect ? "RISK CONTAINED" : "RISK DETECTED"}</span>
                      <span className={generalStyles.hudSweep} />
                    </div>
                    <section className={`${generalStyles.decisionFeedback} ${savedAnswer.isCorrect ? "" : generalStyles.feedbackRisk}`} aria-live="polite" aria-atomic="true">
                      <span className={generalStyles.feedbackSignal}>{savedAnswer.isCorrect ? "✓" : "!"}</span>
                      <div className={generalStyles.feedbackCopy}>
                        <span>{savedAnswer.isCorrect ? "DECISION CONFIRMED" : "SECURITY REVIEW"}</span>
                        <strong>{savedAnswer.isCorrect ? "You spotted the safer move." : "Review the signal you missed."}</strong>
                        <small>{savedAnswer.selectedIndex !== null && challenge.options[savedAnswer.selectedIndex] ? `Your choice: ${typeof challenge.options[savedAnswer.selectedIndex] === "string" ? challenge.options[savedAnswer.selectedIndex] : challenge.options[savedAnswer.selectedIndex].label}` : "Your response has been recorded."}</small>
                      </div>
                      <div className={generalStyles.feedbackXp}><span>RISK</span><strong>{savedAnswer.riskScore}/100</strong></div>
                    </section>
                    <div className={`${generalStyles.outcomeIcon} ${savedAnswer.isCorrect ? generalStyles.outcomeSafe : generalStyles.outcomeWarning}`}>{savedAnswer.isCorrect ? <CheckCircle2 size={32}/> : <Flag size={32}/>}</div>
                    <p className={generalStyles.kicker}>{savedAnswer.isCorrect ? "GOOD INSTINCT" : "CONSEQUENCE"}</p>
                    <h1>{savedAnswer.isCorrect ? "You made the safer decision." : "That decision created risk."}</h1>
                    <div className={generalStyles.lessonCard}><div className={generalStyles.lessonLabel}>SECURITY INSIGHT</div><p>{savedAnswer.explanation}</p></div>
                    <section className={generalStyles.evidenceRecap} aria-label="Evidence reviewed for this challenge">
                      <div className={generalStyles.evidenceRecapHeading}><span>CHALLENGE INVESTIGATION RECAP</span><strong><CheckCircle2 size={15}/> {preDecisionEvidence.length} CLUES REVIEWED</strong></div>
                      <h2>Evidence relevant to this decision</h2>
                      <ul>{preDecisionEvidence.map((clue) => <li key={clue.key}><span aria-hidden="true">{clue.number}</span><div><strong>{clue.title}</strong><small>{clue.prompt}</small><p>{clue.detail}</p></div></li>)}</ul>
                    </section>
                    <section className={`${generalStyles.branchConsequence} ${savedAnswer.isCorrect ? generalStyles.branchSafer : generalStyles.branchRisky}`} aria-live="polite" aria-label="Story consequence">
                      <span className={generalStyles.branchEyebrow}>YOUR CHOICE · STORY CONSEQUENCE</span>
                      <h2>{savedAnswer.branch?.title || (savedAnswer.isCorrect ? "Controlled path" : "Exposure path")}</h2>
                      <p>{savedAnswer.branch?.scene || savedAnswer.consequence}</p>
                      <small>{savedAnswer.isCorrect ? "SAFER PATH" : "RISK PATH"} · Risk {savedAnswer.riskDelta > 0 ? "+" : ""}{savedAnswer.riskDelta} · Current risk {savedAnswer.riskScore}/100</small>
                    </section>
                    {savedAnswer.warningSigns.length > 0 && <div className={generalStyles.localDebrief}><span>WARNING SIGNS TO REMEMBER</span><ul>{savedAnswer.warningSigns.map((sign) => <li key={sign}>{sign}</li>)}</ul></div>}
                    {savedAnswer.branch && <div className={styles.branchEvidence}>
                      <span className={styles.kicker}>BRANCH: {savedAnswer.branch.title}</span>
                      <p>{savedAnswer.branch.scene}</p>
                      <b>FOLLOW-UP EVIDENCE</b>
                      <div className={styles.branchEvidenceList}>{savedAnswer.branch.followUpEvidence.map((item) => <div key={item.key}><strong>{item.title}</strong><span>{item.detail}</span><button type="button" disabled={attemptStatus !== "in_progress" || busy || !!evidence[`${challenge.id}:${item.key}`]} onClick={() => inspectEvidence(item.key)}>{evidence[`${challenge.id}:${item.key}`] ? "Evidence recorded" : "Record evidence"}</button></div>)}</div>
                    </div>}
                    <div className={generalStyles.outcomeActions}><button className={generalStyles.primaryButton} onClick={() => { if (isLast) finishEpisode(); else { setCurrent((value) => value + 1); setSelected(null); } }} disabled={attemptStatus !== "in_progress" || busy}>
                      {isLast ? "Complete episode" : "Continue challenge"} <ArrowRight size={18}/>
                    </button></div>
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
