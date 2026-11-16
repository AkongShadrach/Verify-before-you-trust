"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Volume2, VolumeX, ShieldCheck, RotateCcw, CheckCircle2, XCircle, Trophy, Zap, LockKeyhole, Target } from "lucide-react";
import styles from "./general-experience.module.css";
import { playGameAmbience, playGameSound, setGameAudioEnabled, stopGameAmbience, unlockGameAudio } from "./general-game-audio";

const GAME_AVATAR_KEY = "vbyt-game-avatar-v1";
const gameAvatars = [
  // Keep Akong first in selection order, using Alex's former portrait; Alex receives Akong's former portrait.
  { id: "akong", name: "Akong", style: "The Scam Defender", motto: "Spot the deception. Protect what matters.", image: "/character/akong.jpg", fullBodyImage: "/character/akong-fullbody.png" },
  { id: "alex", name: "Alex", style: "The Scam Spotter", motto: "Every red flag tells a story.", image: "/character/alex.jpg", fullBodyImage: "/character/alex-fullbody.png" },
  { id: "julia", name: "Julia", style: "The Cyber Guardian", motto: "Stay alert. Stay secure. Stay one step ahead.", image: "/character/julia.jpg", fullBodyImage: "/character/julia-fullbody.png" },
];


type Option = string | { label?: string; text?: string };
type Challenge = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  challenge_type: string;
  scenario_text: string | null;
  options: Option[] | null;
  base_xp: number;
  bonus_xp: number;
  mission_order: number;
  time_limit_seconds: number | null;
};
type Mission = {
  id: string;
  title: string;
  briefing: string | null;
  mission_number: number;
  campaign_id: string;
  challenge_count: number;
  completion_xp: number;
};
type Outcome = {
  correct: boolean;
  timed_out: boolean;
  xp_earned: number;
  mission_completion_xp?: number;
  explanation: string | null;
  current_level: number;
  current_streak: number;
  mission_completed: boolean;
  mission_score?: number;
  mission_total?: number;
  badges_awarded?: string[];
};

function optionText(option: Option) {
  if (typeof option === "string") return option;
  return option.label ?? option.text ?? "Answer";
}

type EvidenceClue = { id: string; number: string; title: string; prompt: string; detail: string };

const genericEvidenceClues: EvidenceClue[] = [
  { id: "source", number: "01", title: "Inspect the source", prompt: "Who is contacting you?", detail: "A familiar name, profile photo, logo, or caller ID can be copied. Verify the person through a separate channel you already trust." },
  { id: "pressure", number: "02", title: "Read the pressure", prompt: "Are they rushing or frightening you?", detail: "Urgency, secrecy, threats, and emotional pressure are tactics that can push people to act before checking." },
  { id: "request", number: "03", title: "Examine the request", prompt: "What do they want you to do?", detail: "Requests for money, OTPs, PINs, passwords, personal data, links, or account approvals deserve independent verification." },
];

const episodeEvidence: Record<string, EvidenceClue[]> = {
  "the-friendly-stranger": [
    { id: "identity", number: "01", title: "Check the identity", prompt: "Do you know who this person really is?", detail: "A convincing profile and friendly conversation do not prove identity. Verify through a trusted channel before sharing personal information." },
    { id: "personal", number: "02", title: "Protect personal details", prompt: "Are they asking questions that feel too personal?", detail: "Scammers may build rapport to collect details they can use for impersonation, password guessing, or manipulation." },
    { id: "favour", number: "03", title: "Question the favour", prompt: "Are they asking for money or access?", detail: "Unexpected financial help, codes, links, or account access requests should be independently verified, even when the person seems friendly." },
  ],
  "the-urgency-game": [
    { id: "deadline", number: "01", title: "Check the deadline", prompt: "Is the time limit independently confirmed?", detail: "Threats of immediate loss or account closure are common pressure tactics. Open the official app or website yourself to check." },
    { id: "sender", number: "02", title: "Verify the sender", prompt: "Does the sender's identity check out?", detail: "Display names and caller IDs can be spoofed. Use contact details from a source you already trust, not the message." },
    { id: "action", number: "03", title: "Inspect the demanded action", prompt: "What are you being pushed to do?", detail: "Pause before paying, sharing a code, opening a link, or approving access. Verify the claim independently first." },
  ],
  "the-phishing-trap": [
    { id: "sender", number: "01", title: "Inspect the sender", prompt: "Does the address or account really match?", detail: "Look closely for misspellings, unusual domains, and unexpected sender addresses. Display names and logos can be copied." },
    { id: "destination", number: "02", title: "Check the destination", prompt: "Where will the link actually take you?", detail: "Do not trust a link because it looks familiar. Avoid opening it and navigate to the official service using an address you find independently." },
    { id: "claim", number: "03", title: "Verify the claim", prompt: "Is there a real account problem?", detail: "Check account alerts inside the official app or website. Do not enter credentials through an unexpected message link." },
  ],
  "the-payment-that-never-came": [
    { id: "proof", number: "01", title: "Question the screenshot", prompt: "Is an image being used as proof?", detail: "Screenshots and payment notifications can be edited, delayed, or unrelated to your account. They are not proof that funds settled." },
    { id: "account", number: "02", title: "Check your own account", prompt: "Can you see the funds yourself?", detail: "Open your official bank or payment app directly and verify the transaction and available balance." },
    { id: "details", number: "03", title: "Match transaction details", prompt: "Do amount and reference details match?", detail: "Confirm the amount, recipient, transaction status, and reference in your own account before releasing goods or services." },
  ],
  "the-pos-switch": [
    { id: "amount", number: "01", title: "Confirm the amount", prompt: "Does the displayed amount match?", detail: "Check the amount on the terminal before authorising the transaction and keep your PIN private." },
    { id: "recipient", number: "02", title: "Check the destination", prompt: "Is the correct recipient selected?", detail: "Busy environments can distract people. Confirm the recipient or merchant details before proceeding." },
    { id: "status", number: "03", title: "Verify the final status", prompt: "Did the transaction actually succeed?", detail: "Check the transaction record or account notification through the appropriate official service. Do not rely only on someone's claim." },
  ],
  "trust-me-im-from-your-bank": [
    { id: "caller", number: "01", title: "Verify the caller", prompt: "Can you independently confirm the identity?", detail: "Caller ID and confident language do not prove that someone works for your bank. End the call and contact the bank through an official channel." },
    { id: "secret", number: "02", title: "Protect account secrets", prompt: "Are they asking for a PIN or OTP?", detail: "Never disclose your PIN, password, or one-time verification code to a caller, including someone claiming to be bank staff." },
    { id: "action", number: "03", title: "Question the action", prompt: "Are they asking you to approve or transfer?", detail: "Do not follow unexpected USSD instructions, transfer money, or approve access. Check with your bank independently." },
  ],
  "the-missing-otp": [
    { id: "unexpected", number: "01", title: "Notice the unexpected code", prompt: "Did you request this code?", detail: "A code you did not request may indicate someone is trying to sign in or reset an account." },
    { id: "requester", number: "02", title: "Question the requester", prompt: "Who wants you to forward the code?", detail: "A person claiming the code arrived by mistake may be trying to complete their own login or takeover attempt." },
    { id: "account", number: "03", title: "Secure the account", prompt: "Can you check activity directly?", detail: "Never share the code. Open the official service directly, review account activity, and change credentials if needed." },
  ],
  "the-account-under-siege": [
    { id: "alert", number: "01", title: "Verify the alert", prompt: "Is the login visible in the official account?", detail: "Avoid links in unexpected alerts. Open the service directly and review its security or recent-activity page." },
    { id: "device", number: "02", title: "Check the device and session", prompt: "Do you recognise this access?", detail: "Review unfamiliar devices, sessions, and locations. Revoke access you cannot verify." },
    { id: "recovery", number: "03", title: "Protect recovery options", prompt: "Could another account be exposed too?", detail: "Use unique passwords and multifactor authentication, and review recovery email addresses and phone numbers." },
  ],
  "the-payment-link": [
    { id: "destination", number: "01", title: "Inspect the payment destination", prompt: "Is the service or domain genuine?", detail: "Unexpected payment links can lead to imitation pages. Navigate to the service independently instead of using the supplied link." },
    { id: "recipient", number: "02", title: "Confirm the recipient", prompt: "Who will receive the money?", detail: "Check recipient details and payment purpose through a separate trusted channel before authorising anything." },
    { id: "pressure", number: "03", title: "Ignore artificial pressure", prompt: "Are they demanding immediate payment?", detail: "Urgency is not evidence. Pause and verify the request before entering payment details or approving a transaction." },
  ],
  "the-recovery-phrase": [
    { id: "requester", number: "01", title: "Identify who is asking", prompt: "Does anyone need your recovery phrase?", detail: "Legitimate support staff should not ask you to reveal a wallet recovery phrase or private key." },
    { id: "site", number: "02", title: "Verify the wallet interface", prompt: "Did you reach the official wallet service?", detail: "Fake support pages and wallet prompts can steal recovery phrases. Use the official app or a trusted bookmark." },
    { id: "consequence", number: "03", title: "Understand the consequence", prompt: "What access would the phrase grant?", detail: "Anyone who obtains the recovery phrase may control the wallet. Never type it into an unexpected website or share it with another person." },
  ],
  "the-device-is-the-door": [
    { id: "device-access", number: "01", title: "Check who can unlock it", prompt: "Could another person access your phone?", detail: "A shared or weak screen lock can expose messages, saved sessions, and recovery options. Use a strong lock and keep it private." },
    { id: "signed-in", number: "02", title: "Review signed-in accounts", prompt: "Which accounts remain open on the device?", detail: "A phone may keep email, banking, and social accounts signed in. From a trusted device, review sessions and revoke unfamiliar access." },
    { id: "recovery", number: "03", title: "Protect account recovery", prompt: "Could the phone reset other accounts?", detail: "Email and SMS access can help reset other accounts. Secure the device and review recovery methods on important services." },
  ],
  "the-code-they-need": [
    { id: "code-origin", number: "01", title: "Check why the code arrived", prompt: "Did you initiate this login or reset?", detail: "An unexpected code can mean someone is trying to access or recover an account. Do not assume it was sent by mistake." },
    { id: "requester", number: "02", title: "Question the requester", prompt: "Why does someone else need your code?", detail: "A person asking you to read or forward a code may be trying to complete their own login or recovery attempt." },
    { id: "account", number: "03", title: "Check the account directly", prompt: "Can you verify activity in the official service?", detail: "Keep the code private, open the service directly, and review recent activity. Secure the account if you did not initiate the action." },
  ],
  "the-session-hijack": [
    { id: "session", number: "01", title: "Inspect active sessions", prompt: "Do you recognise every signed-in device?", detail: "An attacker may use an already-authenticated session. Review devices and session activity inside the genuine service." },
    { id: "permissions", number: "02", title: "Review connected apps", prompt: "Does any app have access you did not approve?", detail: "Connected apps and access grants can retain permissions. Revoke anything unfamiliar or no longer needed." },
    { id: "revoke", number: "03", title: "Close unknown access", prompt: "Can you end sessions you do not trust?", detail: "Sign out unfamiliar sessions, change exposed credentials, and use multifactor authentication where available." },
  ],
  "lock-it-down": [
    { id: "trusted-device", number: "01", title: "Choose a trusted device", prompt: "Could the current device be compromised?", detail: "If you suspect a device is unsafe, avoid entering new credentials there. Use a trusted device to begin account recovery." },
    { id: "official-route", number: "02", title: "Use the official recovery route", prompt: "Are you following a verified process?", detail: "Avoid recovery links from unexpected messages. Navigate to the service yourself and follow its official account recovery instructions." },
    { id: "review", number: "03", title: "Review access after recovery", prompt: "Have unfamiliar sessions and recovery details been checked?", detail: "After regaining access, revoke unfamiliar sessions and check recovery email addresses, phone numbers, connected apps, and recent activity." },
  ],
};

type LocalDecisionDebrief = { safer: string; risky: string };

const localDecisionDebriefs: Record<string, LocalDecisionDebrief> = {
  "the-friendly-stranger": {
    safer: "You kept control of your personal information and chose to verify the new contact independently before deepening trust.",
    risky: "Sharing personal details or acting on a stranger's request can enable impersonation, manipulation, or later fraud. Pause and verify identity through a separate trusted channel."
  },
  "the-urgency-game": {
    safer: "You resisted the deadline pressure and chose to check the claim through an official channel you reached yourself.",
    risky: "Acting under artificial pressure can lead to rushed payments, stolen credentials, or unsafe approvals. Stop and confirm the deadline independently."
  },
  "the-phishing-trap": {
    safer: "You avoided trusting the message at face value and chose a known official route to check the account.",
    risky: "Following an unverified link may expose passwords, payment details, or recovery codes. Close the page and open the service through its official app or a verified address."
  },
  "trust-me-im-from-your-bank": {
    safer: "You kept your credentials private and chose to contact the bank using independently verified contact details.",
    risky: "Sharing a PIN or OTP, or following unexpected USSD instructions, can put your funds at risk. End the call and contact your bank through an official channel."
  },
  "the-payment-that-never-came": {
    safer: "You checked your own account rather than relying on a screenshot, helping prevent goods from leaving before payment is confirmed.",
    risky: "A screenshot is not proof that funds have arrived. Check the transaction in your own official banking or payment app before releasing goods."
  },
  "the-pos-switch": {
    safer: "You checked the amount and recipient and protected your PIN before relying on the final transaction record.",
    risky: "A mismatch or rushed confirmation can send money to the wrong place or hide a failed transaction. Protect your PIN and verify the amount, recipient, and status."
  },
  "the-missing-otp": {
    safer: "You kept the unexpected verification code private and chose to review your account through the official service.",
    risky: "Forwarding an OTP can let someone complete a login or account reset as you. Never share the code; secure the account directly and review recent activity."
  },
  "the-account-under-siege": {
    safer: "You checked the alert in the official service and reviewed unfamiliar sessions instead of trusting an unexpected link.",
    risky: "Ignoring a genuine alert or following a fake alert link can leave an account exposed. Open the service directly, review sessions, and secure any unfamiliar access."
  },
  "the-payment-link": {
    safer: "You checked the destination and recipient independently before entering payment details or authorising a transfer.",
    risky: "A fake payment page can capture card or login details, while a misleading recipient can divert funds. Stop and verify through the official service."
  },
  "the-recovery-phrase": {
    safer: "You kept the wallet recovery phrase private and refused to disclose it to a supposed helper or website.",
    risky: "Anyone with the recovery phrase may gain control of the wallet. Never share or enter it on a support page; if exposed, seek trusted wallet-specific recovery guidance immediately."
  },
  "the-device-is-the-door": {
    safer: "You secured the device and checked which sensitive accounts it could access, reducing the chance that someone nearby could use an unlocked phone to reach private information.",
    risky: "An accessible phone may expose messages, recovery options, and signed-in accounts. Lock the device, review sessions from a trusted device, and secure accounts that may have been exposed."
  },
  "the-code-they-need": {
    safer: "You kept the authentication code private and checked the request through the service itself rather than trusting the person asking for it.",
    risky: "Sharing an authentication code can let someone complete a login or recovery attempt. Stop sharing codes and review account activity through the official service."
  },
  "the-session-hijack": {
    safer: "You reviewed active sessions and revoked access you could not recognise, helping prevent an unknown user from continuing to use an authenticated session.",
    risky: "An intruder may remain signed in even after a password change. Review active sessions, revoke unfamiliar access, and check connected apps and permissions."
  },
  "lock-it-down": {
    safer: "You verified the incident and used a trusted device to secure access in a deliberate order instead of reacting to an unverified message.",
    risky: "Rushed recovery steps or links on a compromised device can expose new credentials. Use a trusted device and follow the service's official recovery process."
  },
};


type BranchConsequence = { saferTitle: string; saferScene: string; riskyTitle: string; riskyScene: string };

// These are narrative consequences of the submitted answer, not changes to server-side challenge order.
const branchConsequences: Record<string, BranchConsequence> = {
  "the-friendly-stranger": {
    saferTitle: "Trust stays earned",
    saferScene: "You keep the conversation at a safe distance while you verify the person's identity. No private details or money leave your control.",
    riskyTitle: "The stranger learns more",
    riskyScene: "The conversation can escalate into requests for money, intimate material, or account details. Stop sharing, preserve suspicious messages, and verify the person's identity independently."
  },
  "the-urgency-game": {
    saferTitle: "The clock loses its power",
    saferScene: "You check the claim using the official service. The sender no longer controls the pace of your decision.",
    riskyTitle: "Pressure drives the next move",
    riskyScene: "A rushed click, payment, or approval may expose your account. Stop interacting with the message and check the service directly before taking another step."
  },
  "the-phishing-trap": {
    saferTitle: "You reach the real service",
    saferScene: "By using a trusted route, you avoid handing credentials to an imitation page and can assess the account safely.",
    riskyTitle: "The imitation gets an opening",
    riskyScene: "Credentials entered on a fake page may be captured. Do not continue there; open the genuine service independently and change exposed credentials."
  },
  "trust-me-im-from-your-bank": {
    saferTitle: "The caller loses control",
    saferScene: "You end the unsolicited call and contact the bank using verified details. Your PIN and OTP remain yours alone.",
    riskyTitle: "The caller gains leverage",
    riskyScene: "Disclosing a code or following a transfer instruction can expose funds. Contact the bank immediately through an official channel if you shared anything."
  },
  "the-payment-that-never-came": {
    saferTitle: "The goods stay protected",
    saferScene: "You wait for the transaction to appear in your own account. The screenshot alone does not persuade you to release the goods.",
    riskyTitle: "The sale moves ahead without proof",
    riskyScene: "If the transfer is fake or incomplete, goods may be lost without payment. Pause the handover and confirm the transaction through your own payment provider."
  },
  "the-pos-switch": {
    saferTitle: "The transaction stays in view",
    saferScene: "You check the amount, recipient, and final status while keeping your PIN private. You have a clearer record if anything looks wrong.",
    riskyTitle: "A mismatch can go unnoticed",
    riskyScene: "A rushed approval can hide an incorrect amount or destination. Check the transaction record promptly and contact your provider if anything does not match."
  },
  "the-missing-otp": {
    saferTitle: "The code stays yours",
    saferScene: "You do not forward the unexpected code. You open the service directly and check whether anyone has attempted to access your account.",
    riskyTitle: "A code can open the door",
    riskyScene: "Sharing the OTP may help someone complete a login or reset. Do not share further codes; secure the account through the official app or website."
  },
  "the-account-under-siege": {
    saferTitle: "You take control of account security",
    saferScene: "You review active sessions through the genuine service and remove access you do not recognise.",
    riskyTitle: "Unverified access remains a risk",
    riskyScene: "A suspicious session may remain active if the alert is ignored. Open the service directly, review sessions, and update credentials if compromise is suspected."
  },
  "the-payment-link": {
    saferTitle: "Payment waits for verification",
    saferScene: "You check the destination and recipient through an independent official route before paying.",
    riskyTitle: "The link gets an opening",
    riskyScene: "Entering details on an imitation page may expose payment or login information. Stop using the link and contact the service through its official channel."
  },
  "the-recovery-phrase": {
    saferTitle: "Your wallet remains under your control",
    saferScene: "You keep the recovery phrase private. A legitimate helper does not need you to reveal this secret.",
    riskyTitle: "Wallet control may be exposed",
    riskyScene: "If the phrase is shared, someone may take control of the wallet. Never share it; if it was exposed, use trusted wallet-specific guidance to protect remaining assets."
  },
  "the-device-is-the-door": {
    saferTitle: "The device becomes harder to misuse",
    saferScene: "You secure the phone and review its access to sensitive accounts, reducing the chance that casual or unauthorised access becomes an account compromise.",
    riskyTitle: "One unlocked device exposes more",
    riskyScene: "An accessible device may expose messages and account recovery routes. Lock it, review signed-in sessions from a trusted device, and secure affected accounts."
  },
  "the-code-they-need": {
    saferTitle: "Authentication stays in your hands",
    saferScene: "You refuse to hand over the code and verify the request through the service itself, keeping the account's authentication step under your control.",
    riskyTitle: "The code may complete the attack",
    riskyScene: "A shared code may let someone finish a login or recovery process. Stop sharing codes and review account activity through the official service."
  },
  "the-session-hijack": {
    saferTitle: "You close the unknown doorway",
    saferScene: "You review active sessions and revoke access you cannot verify, reducing the chance that an intruder can continue using an already-authenticated session.",
    riskyTitle: "The intruder may stay signed in",
    riskyScene: "Changing a password alone may not end every active session. Open the genuine service, revoke unfamiliar sessions, and review connected apps and access approvals."
  },
  "lock-it-down": {
    saferTitle: "You secure access in the right order",
    saferScene: "You verify the incident, use a trusted device, and prioritise access recovery and session review before returning to normal activity.",
    riskyTitle: "A rushed response can leave gaps",
    riskyScene: "Unverified links or changes on a compromised device can expose new credentials. Pause, use a trusted device, and follow the service's official recovery process."
  }
};

type EpisodeSetting = { city: string; country: string; context: string; photo?: string; photoCredit?: string };

// Nigerian field settings establish a grounded story world without stereotyping any location.
type LocalActionChecklist = { title: string; steps: string[] };

const localActionChecklists: Record<string, LocalActionChecklist> = {
  "the-friendly-stranger": { title: "Before you trust a new online contact", steps: ["Keep your address, financial details, passwords, and verification codes private.", "Verify identity through a separate channel if the person makes an important claim.", "Do not send money or intimate material because of pressure, affection, or promises."] },
  "the-urgency-game": { title: "When a message says act now", steps: ["Pause; do not use the message's link or phone number to verify its claim.", "Open the official app or type a trusted website address yourself.", "Ask a trusted person or official support channel to confirm the deadline before paying or approving anything."] },
  "the-phishing-trap": { title: "Before opening an unexpected link", steps: ["Check the full sender address and destination without signing in.", "Open the service through its official app or a known bookmark instead.", "If you entered a password, change it from the genuine site and review active sessions."] },
  "trust-me-im-from-your-bank": { title: "When someone calls claiming to be your bank", steps: ["Never disclose your PIN, password, or OTP to the caller.", "End the unsolicited call; use the number on your card or the bank's official app.", "If you shared details, contact the bank immediately to secure the account and review transactions."] },
  "the-payment-that-never-came": { title: "Before releasing goods after a transfer", steps: ["Open your own banking or payment app directly.", "Confirm the transaction status, amount, and recipient in your account history.", "If the funds are missing or pending, hold the goods and contact your provider through official support."] },
  "the-pos-switch": { title: "Before confirming a POS transaction", steps: ["Check the amount and recipient on the terminal before approving.", "Cover the keypad and never share your PIN with anyone.", "Keep the receipt and verify the final transaction status through your own bank or payment service."] },
  "the-missing-otp": { title: "When an unexpected OTP arrives", steps: ["Never forward the code, even if someone says it arrived by mistake.", "Open the relevant service directly and review recent account activity.", "If you did not initiate the action, change your password and contact official support."] },
  "the-account-under-siege": { title: "When an account security alert arrives", steps: ["Do not use the alert's link; open the service directly.", "Review recent logins and sign out unfamiliar sessions.", "Change exposed credentials, enable multifactor authentication, and check recovery options."] },
  "the-payment-link": { title: "Before paying through a link", steps: ["Inspect the destination and do not enter details on an unexpected page.", "Confirm the recipient and reason for payment through a separate trusted channel.", "Open the provider's official app or website yourself and verify the transaction there."] },
  "the-recovery-phrase": { title: "Protect your crypto recovery phrase", steps: ["Never share the phrase or enter it into a support chat or website.", "Use only your genuine wallet app and trusted wallet-provider guidance.", "If the phrase was exposed, treat the wallet as compromised and seek trusted, wallet-specific steps to protect remaining assets."] },
  "the-device-is-the-door": { title: "When your phone may be exposed", steps: ["Lock the device and change its screen lock if someone may know it.", "From a trusted device, review important account sessions and sign out unfamiliar access.", "Secure exposed accounts and review recovery details and multifactor authentication."] },
  "the-code-they-need": { title: "When someone asks for an authentication code", steps: ["Never share an OTP or login/recovery code with another person.", "Open the relevant service directly and review recent account activity.", "If you shared a code, secure the account immediately and contact official support."] },
  "the-session-hijack": { title: "When you suspect a session has been hijacked", steps: ["Open the service using its official app or a trusted address.", "Revoke unfamiliar sessions and review connected apps or access approvals.", "Change exposed credentials and enable multifactor authentication where available."] },
  "lock-it-down": { title: "Responding to a possible account compromise", steps: ["Use a trusted device and avoid recovery links in unexpected messages.", "Follow the service's official recovery steps and revoke unfamiliar sessions.", "Review recovery email/phone details, connected apps, and recent transactions or activity."] },
  "the-suspicious-login": { title: "When you receive an unexpected login alert", steps: ["Do not use the alert's link; open the service through its official app or a known address.", "Review recent sign-ins and unfamiliar devices in the account's own security page.", "If activity is suspicious, revoke unknown sessions, secure credentials and recovery options, and contact official support."] },
  "follow-the-digital-trail": { title: "When investigating digital activity", steps: ["Preserve original records and note timestamps and where each record came from.", "Separate what the records show from assumptions or forwarded accusations.", "Use official account records and verified reporting channels; do not publicly accuse someone without reliable evidence."] },
  "preserve-the-evidence": { title: "Preserving digital evidence safely", steps: ["Keep the original message or record when safe and capture sender details, timestamps, and relevant context.", "Do not click suspicious links or interact with a potentially malicious app; use a trusted device if needed.", "Share only necessary information through verified support or appropriate authorities, never in public groups."] },
  "contain-the-breach": { title: "When an account may be compromised", steps: ["Use a trusted device and access the service through its official app or known address.", "Revoke unfamiliar sessions, secure credentials and recovery methods, and review connected apps.", "Contact your bank or service provider promptly through a verified channel if money or access is at risk."] },
  "the-incident-report": { title: "Writing a useful incident report", steps: ["Record the timeline, evidence sources, known impact, and response actions accurately.", "Clearly label assumptions and unknowns; do not accuse a person without reliable evidence.", "Document recovery checks and assign follow-up actions while protecting personal and security-sensitive information."] },
};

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

function getChallengeEvidence(challenge: Challenge | null, slug: string): EvidenceClue[] {
  if (!challenge) return getEpisodeEvidence(slug);

  // Keep evidence tied to this challenge, including legacy records with no
  // scenario text. Tailor the investigation prompts when the threat is clear.
  const scenario = challenge.scenario_text?.trim() || challenge.description?.trim() || challenge.title.trim();
  const signal = `${challenge.title} ${scenario}`.toLowerCase();
  const base: EvidenceClue[] = [
    {
      id: "challenge-scenario",
      number: "01",
      title: "Read this challenge's scenario",
      prompt: challenge.title,
      detail: scenario,
    },
    {
      id: "challenge-risk",
      number: "02",
      title: "Identify the specific risk",
      prompt: challenge.description?.trim() || challenge.title,
      detail: `Focus on the risk described in this challenge: ${scenario} Separate observable facts from assumptions.`,
    },
    {
      id: "challenge-verification",
      number: "03",
      title: "Choose a verification step",
      prompt: "What can you check independently before acting?",
      detail: "Use a trusted source or channel separate from the original claim. Do not rely only on pressure, appearances, or proof supplied by the requester.",
    },
  ];

  if (/otp|one.time|verification code|authentication code|sign.in code|recovery code/.test(signal)) {
    base[1] = { ...base[1], title: "Check why the code was issued", detail: "An unexpected code may mean someone initiated a sign-in or recovery attempt. Check whether you requested it, and never share it with another person." };
    base[2] = { ...base[2], title: "Check the account directly", detail: "Open the genuine service yourself and review recent activity. Keep the code private and secure the account if you did not initiate the request." };
  } else if (/payment|transfer|bank|pos|recipient|funds|invoice|transaction/.test(signal)) {
    base[1] = { ...base[1], title: "Verify transaction details", detail: "Check the amount, recipient, reference, and final status in your own official banking or payment service. Screenshots or another person's claim are not proof of settled funds." };
    base[2] = { ...base[2], title: "Confirm before authorising or releasing", detail: "Verify the payment through an independent official channel. If the details or status are unclear, pause rather than approving the transfer or releasing goods." };
  } else if (/phish|link|website|url|domain|login page|sign.in page/.test(signal)) {
    base[1] = { ...base[1], title: "Inspect the sender and destination", detail: "A familiar logo or display name does not prove a page is genuine. Check the destination carefully without entering credentials or payment details." };
    base[2] = { ...base[2], title: "Reach the service independently", detail: "Open the official app or use a known, trusted address rather than the supplied link. Check the claim inside the genuine service." };
  } else if (/password|passphrase|recovery phrase|private key|crypto wallet|seed phrase/.test(signal)) {
    base[1] = { ...base[1], title: "Identify the secret being requested", detail: "Passwords, private keys, seed phrases, and recovery phrases can grant access. Treat requests to disclose them as high risk." };
    base[2] = { ...base[2], title: "Use the genuine service or wallet", detail: "Do not reveal the secret to a person or enter it into an unexpected page. Reach the official wallet or service independently and follow trusted recovery guidance." };
  } else if (/account|session|device|phone|login|security alert|access/.test(signal)) {
    base[1] = { ...base[1], title: "Check what access may be exposed", detail: "Review the actual account, device, session, or alert described in this challenge. Do not assume an unexpected message is genuine." };
    base[2] = { ...base[2], title: "Verify and secure access directly", detail: "Open the genuine service yourself, review recent activity and unfamiliar sessions, and use a trusted device for recovery if compromise is suspected." };
  }
  return base;
}

function getEpisodeEvidence(slug: string): EvidenceClue[] {
  const configuredClues = episodeEvidence[slug];
  if (configuredClues?.length) return configuredClues;

  // Every episode with a story profile gets evidence grounded in its own scenario,
  // rather than silently reusing clues about unrelated threats (for example, OTPs
  // in an APK-installation episode).
  const story = episodeStoryProfiles[slug];
  if (story) {
    return [
      {
        id: "scenario-signal",
        number: "01",
        title: "Inspect the scenario",
        prompt: story.lines[0],
        detail: `${story.lines[0]} Look for observable details that support or contradict the claim before taking action.`,
      },
      {
        id: "risk-indicator",
        number: "02",
        title: "Identify the risk indicator",
        prompt: story.lines[1],
        detail: `${story.lines[1]} Consider how this detail could be used to mislead you, expose information, or cause harm in this specific situation.`,
      },
      {
        id: "verification-step",
        number: "03",
        title: "Verify before acting",
        prompt: story.lines[2],
        detail: story.takeaway,
      },
    ];
  }

  // For legacy episodes without a hand-authored profile, derive neutral evidence
  // prompts from that episode's own opening scene/context instead of borrowing
  // clues about unrelated threats from the generic OTP/password set.
  const scenario = episodeOpeningScenes[slug];
  const context = episodeSettings[slug]?.context || scenario || "This situation contains a claim or request that needs checking.";
  const opening = scenario || context;
  return [
    {
      id: "scenario-signal",
      number: "01",
      title: "Inspect what is actually happening",
      prompt: opening,
      detail: `${opening} Separate what you can observe from what someone is asking you to believe.`,
    },
    {
      id: "risk-indicator",
      number: "02",
      title: "Identify the specific risk",
      prompt: context,
      detail: `${context} Identify what could go wrong if you act before checking the facts.`,
    },
    {
      id: "independent-check",
      number: "03",
      title: "Verify before acting",
      prompt: "What can you confirm independently?",
      detail: "Use a trusted source or channel separate from the original claim. Do not rely on pressure, appearances, or the requester's own proof alone.",
    },
  ];
}

function getChallengeActionChecklist(challenge: Challenge | null, slug: string, challengeCount: number): LocalActionChecklist | undefined {
  // Hand-authored episode guidance remains authoritative for single-challenge episodes.
  if (challengeCount === 1 && localActionChecklists[slug]) return localActionChecklists[slug];
  if (!challenge) return undefined;

  const title = challenge.title.trim() || "this challenge";
  const scenarioText = `${challenge.title} ${challenge.scenario_text || ""} ${challenge.description || ""}`.toLowerCase();

  // Use concrete, threat-matched steps for common challenge types, including
  // multi-challenge episodes; fall back to safe universal steps when uncertain.
  if (/otp|one.time|verification code|authentication code|sign.in code|recovery code/.test(scenarioText)) {
    return { title: `Before sharing a code in “${title}”`, steps: [
      "Never read, forward, or paste a login, one-time, or recovery code to another person.",
      "Open the relevant service directly and check whether you initiated the sign-in or recovery attempt.",
      "If you shared the code or see activity you did not initiate, secure the account through its official recovery process."
    ] };
  }
  if (/payment|transfer|bank|pos transaction|recipient|funds|invoice|wallet transaction/.test(scenarioText)) {
    return { title: `Before authorising a payment in “${title}”`, steps: [
      "Confirm the recipient, amount, and purpose using details you verify independently.",
      "Check the transaction in your own official banking or payment app; do not rely only on screenshots or another person's claim.",
      "If details do not match or the status is unclear, pause the payment and contact the provider through an official channel."
    ] };
  }
  if (/link|phish|website|url|login page|sign in page|domain/.test(scenarioText)) {
    return { title: `Before using a link in “${title}”`, steps: [
      "Do not enter credentials or payment details on an unexpected page.",
      "Reach the service through its official app, a known bookmark, or an address you verify independently.",
      "If you already entered sensitive details, secure the account through the genuine service and review recent activity."
    ] };
  }
  if (/password|passphrase|recovery phrase|private key|crypto wallet|seed phrase/.test(scenarioText)) {
    return { title: `Before sharing secrets in “${title}”`, steps: [
      "Keep passwords, private keys, recovery phrases, and backup codes private—even from people claiming to be support.",
      "Use only the genuine service or wallet interface reached independently.",
      "If a secret was exposed, treat the related account or wallet as at risk and follow official, service-specific recovery guidance."
    ] };
  }
  if (/account|session|device|phone|login|logged in|security alert|access/.test(scenarioText)) {
    return { title: `Before restoring access in “${title}”`, steps: [
      "Open the service directly rather than following unexpected recovery or security-alert links.",
      "Review recent activity, active sessions, recovery details, and connected apps; revoke access you do not recognise.",
      "Use a trusted device and the service's official recovery process if you suspect an account or device is compromised."
    ] };
  }

  return {
    title: `Before acting on “${title}”`,
    steps: [
      "Pause and identify the exact claim, request, or action this challenge presents. Separate what you observed from what someone wants you to believe.",
      "Verify the claim through an official source or trusted channel you reach independently—not through details supplied only by the requester.",
      "If you have already acted, stop further risky activity and use the affected service's official support or recovery process to check and secure what may be exposed."
    ],
  };
}

function getChallengeSecurityInsight(challenge: Challenge | null, explanation?: string | null): string {
  const suppliedExplanation = explanation?.trim();
  if (suppliedExplanation) return suppliedExplanation;

  // Keep the fallback tied to the active challenge even when the evaluator
  // did not return an explanation; never substitute a lesson from another threat.
  const title = challenge?.title?.trim();
  return title
    ? `For “${title},” verify the specific claim or action through a trusted, independent source before proceeding.`
    : "Verify the specific claim or action through a trusted, independent source before proceeding.";
}

function getChallengeConsequence(challenge: Challenge | null, correct: boolean): string {
  if (!challenge) {
    return correct
      ? "The safer decision reduces exposure, but continue to verify before taking further action."
      : "The risk may remain unresolved. Pause further action and verify the situation independently.";
  }

  const scenario = `${challenge.title} ${challenge.scenario_text || ""} ${challenge.description || ""}`.toLowerCase();
  if (/otp|one.time|verification code|authentication code|recovery code/.test(scenario)) {
    return correct
      ? "Keeping the code private blocks this request from using your verification step; check the account directly for activity you did not initiate."
      : "Sharing or mishandling a code may let someone complete a sign-in or recovery attempt; keep it private and review account activity.";
  }
  if (/payment|transfer|bank|pos|recipient|funds|invoice/.test(scenario)) {
    return correct
      ? "Checking the transaction independently helps prevent an unauthorised, misdirected, or unconfirmed payment from being treated as complete."
      : "Acting before confirming the recipient, amount, and status may lead to financial loss; pause and check through your own official payment service.";
  }
  if (/link|phish|website|url|login page|domain/.test(scenario)) {
    return correct
      ? "Avoiding the unverified page reduces the chance of exposing credentials or payment details; reach the service independently."
      : "Using an unverified page may expose sensitive information; stop entering details and open the genuine service directly.";
  }
  if (/password|passphrase|recovery phrase|private key|crypto wallet|seed phrase/.test(scenario)) {
    return correct
      ? "Keeping the secret private helps preserve control of the account or wallet; use only the genuine service or wallet interface."
      : "Exposing a password or wallet recovery secret can put access or assets at risk; follow trusted, service-specific recovery guidance.";
  }
  if (/account|session|device|phone|login|security alert|access/.test(scenario)) {
    return correct
      ? "Checking access through the genuine service helps you identify and close suspicious activity without trusting an unexpected message."
      : "Unverified access or recovery actions may leave an intruder connected; use a trusted device to review sessions and secure the account.";
  }
  return correct
    ? "Your decision reduces the risk in this situation. Keep verifying important claims through a trusted, independent source."
    : "This choice may leave the risk unresolved. Pause before proceeding and verify the claim through a trusted, independent source.";
}

function getChallengeDecisionDebrief(challenge: Challenge | null, slug: string, correct: boolean, explanation?: string | null): string {
  const story = episodeStoryProfiles[slug];
  const scenario = challenge?.scenario_text?.trim() || challenge?.description?.trim() || challenge?.title?.trim();
  // Prefer the evaluator explanation; otherwise use the active challenge's security insight.
  const lesson = getChallengeSecurityInsight(challenge, explanation) || (!challenge ? story?.takeaway : undefined) || "Verify the specific claim independently before acting.";
  if (correct) {
    return scenario
      ? `For “${challenge?.title ?? "this challenge"},” your decision addressed the risk in the scenario: ${scenario} Key lesson: ${lesson}`
      : `You chose the safer response for this challenge. ${lesson}`;
  }
  return scenario
    ? `In “${challenge?.title ?? "this challenge"},” the risk remains because of this situation: ${scenario} Reconsider the evidence and use an independent verification step. Key lesson: ${lesson}`
    : `The risk in this challenge may remain unresolved. Recheck the evidence and verify independently. ${lesson}`;
}

function getLocalDecisionDebrief(slug: string): LocalDecisionDebrief | undefined {
  const configured = localDecisionDebriefs[slug];
  if (configured) return configured;

  // Keep the decision feedback present for profiled episodes, even when they
  // do not yet have hand-authored debrief copy. Use that episode's own lesson,
  // never a generic OTP/password lesson from another scenario.
  const story = episodeStoryProfiles[slug];
  if (!story) return undefined;

  return {
    safer: `You chose the safer path for this situation. ${story.takeaway}`,
    risky: `This choice may leave the scenario's risk unresolved. ${story.takeaway}`,
  };
}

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


export default function InteractiveExperiencePage() {
  const params = useParams<{ missionSlug: string }>();
  const [stage, setStage] = useState<"avatar" | "intro" | "investigation" | "decision" | "outcome" | "complete" | "signin">("avatar");
  const [avatarId, setAvatarId] = useState("akong");
  const [missionSlug, setMissionSlug] = useState("the-friendly-stranger");
  const [lineIndex, setLineIndex] = useState(0);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [mission, setMission] = useState<Mission | null>(null);
  const [seasonNumber, setSeasonNumber] = useState(1);
  const [seasonTitle, setSeasonTitle] = useState("The Art of Deception");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [inspectedEvidence, setInspectedEvidence] = useState<Set<string>>(new Set());
  const [investigationComplete, setInvestigationComplete] = useState(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [challengeStartedAt, setChallengeStartedAt] = useState<string | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sessionXp, setSessionXp] = useState(0);
  const [correctIds, setCorrectIds] = useState<Set<string>>(new Set());
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());
  const [lastResult, setLastResult] = useState<Outcome | null>(null);
  const [retryMode, setRetryMode] = useState(false);
  const [replayMode, setReplayMode] = useState(false);
  const [episodeChallengeCount, setEpisodeChallengeCount] = useState(0);
  const [retryOriginal, setRetryOriginal] = useState<{ challenges: Challenge[]; correctIds: string[]; answeredIds: string[]; xp: number } | null>(null);

  useEffect(() => {
    setGameAudioEnabled(soundOn);
    if (!soundOn) {
      stopGameAmbience();
      return;
    }

    if (stage === "avatar" || stage === "intro") {
      playGameAmbience("cinematic");
    } else if (stage === "investigation" || stage === "decision" || stage === "outcome" || stage === "complete" || stage === "signin") {
      playGameAmbience("gameplay");
    } else {
      stopGameAmbience();
    }
  }, [soundOn, stage]);

  // Stop audio only when the player leaves this experience route, not whenever
  // a question or feedback screen changes.
  useEffect(() => () => stopGameAmbience(), []);

  useEffect(() => {
    if (!soundOn) return;
    if (stage === "outcome" && outcome) {
      playGameSound(outcome.correct ? "correct" : "incorrect");
      if ((outcome.xp_earned ?? 0) + (outcome.mission_completion_xp ?? 0) > 0) {
        const rewardTimer = window.setTimeout(() => playGameSound("xp"), 280);
        return () => window.clearTimeout(rewardTimer);
      }
    }
    if (stage === "complete") playGameSound("complete");
  }, [soundOn, stage, outcome]);

  // Stage changes should always begin at the top, including Enter Episode.
  // Blur the clicked control and repeat after layout so browser focus restoration
  // cannot pull the player back down toward the footer.
  useLayoutEffect(() => {
    if (stage !== "decision" && stage !== "outcome" && stage !== "complete" && stage !== "intro" && stage !== "signin") return;
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
    return () => window.cancelAnimationFrame(frame);
  }, [stage, outcome]);

  useEffect(() => {
    let active = true;
    async function loadMission() {
      try {
        const requestedMissionSlug = params.missionSlug;
        if (!requestedMissionSlug) throw new Error("The episode identifier is missing.");
        setMissionSlug(requestedMissionSlug);
        setLoading(true);
        setError("");
        setMission(null);
        setChallenges([]);
        setCurrentIndex(0);
        setSelectedIndex(null);
        setInspectedEvidence(new Set());
        setInvestigationComplete(false);
        setAttemptId(null);
        setChallengeStartedAt(null);
        setSecondsRemaining(null);
        setOutcome(null);
        setLastResult(null);
        setSessionXp(0);
        setCorrectIds(new Set());
        setAnsweredIds(new Set());
        setRetryMode(false);
        setReplayMode(false);
        setRetryOriginal(null);

        const episodeResponse = await fetch(`/api/pi/adventure/episodes/${encodeURIComponent(requestedMissionSlug)}`, {
          credentials: "same-origin", cache: "no-store",
        });
        const episode = await episodeResponse.json().catch(() => ({}));
        if (!episodeResponse.ok) throw new Error(episode.error ?? "Unable to load this CyberTrust episode.");
        if (!active) return;

        let episodeChallenges = Array.isArray(episode.challenges) ? episode.challenges as Challenge[] : [];
        const totalEpisodeChallenges = episodeChallenges.length;
        setEpisodeChallengeCount(totalEpisodeChallenges);
        let attempt = episode.completedAttempt as { id: string; status: string } | null;
        let episodeMission = episode.mission as Mission;
        if (!attempt || attempt.status !== "completed") {
          const startResponse = await fetch("/api/pi/adventure/attempts", {
            method: "POST", credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ missionSlug: requestedMissionSlug }),
          });
          const started = await startResponse.json().catch(() => ({}));
          if (!startResponse.ok) throw new Error(started.error ?? "Unable to start this CyberTrust episode.");
          attempt = started.attempt;
          episodeChallenges = Array.isArray(started.challenges) ? started.challenges as Challenge[] : episodeChallenges;
          const attemptMetadata = (attempt as { metadata?: Record<string, unknown> }).metadata || {};
          if (attemptMetadata.retry_only === true) {
            try {
              const savedRetry = sessionStorage.getItem(`cybertrust-retry-result:${requestedMissionSlug}`);
              const original = savedRetry ? JSON.parse(savedRetry) as { challenges?: Challenge[]; correctIds?: string[]; answeredIds?: string[]; xp?: number } : null;
              if (original && Array.isArray(original.challenges) && Array.isArray(original.correctIds) && Array.isArray(original.answeredIds)) {
                setRetryOriginal({ challenges: original.challenges, correctIds: original.correctIds, answeredIds: original.answeredIds, xp: Number(original.xp) || 0 });
                setCorrectIds(new Set(original.correctIds));
                setAnsweredIds(new Set(original.answeredIds));
                setSessionXp(Math.max(0, Number(original.xp) || 0));
                setRetryMode(true);
              }
            } catch { /* A missing local display snapshot must not block the server-backed retry. */ }
          }
          episodeMission = (started.mission || episodeMission) as Mission;
        }
        if (!attempt?.id) throw new Error("The CyberTrust attempt could not be confirmed.");
        if (!episodeChallenges.length) throw new Error("This episode has no active challenges.");

        setMission(episodeMission);
        setChallenges(episodeChallenges);
        setSeasonTitle(episode.campaign?.title || "CyberTrust Adventure");
        setSeasonNumber(1);
        setAttemptId(attempt.id);
        setSignedIn(true);

        const eventsResponse = await fetch(`/api/pi/adventure/attempts/${attempt.id}/events`, {
          credentials: "same-origin", cache: "no-store",
        });
        const saved = await eventsResponse.json().catch(() => ({}));
        if (!eventsResponse.ok) throw new Error(saved.error ?? "Unable to restore CyberTrust progress.");
        if (!active) return;

        const challengeIds = new Set(episodeChallenges.map((item) => item.id));
        const answered = new Set<string>();
        const correct = new Set<string>();
        const evidenceByChallenge = new Map<string, Set<string>>();
        for (const event of (saved.events || []) as Array<{event_type:string; payload?:Record<string,unknown>}>) {
          const payload = event.payload || {};
          const challengeId = typeof payload.challenge_id === "string" ? payload.challenge_id : "";
          if (!challengeId || !challengeIds.has(challengeId) ||
            payload.source !== "cybertrust_adventure" || payload.mission_id !== episodeMission.id) continue;
          if (event.event_type === "decision") {
            answered.add(challengeId);
            if (payload.is_correct === true) correct.add(challengeId);
          }
          if (event.event_type === "evidence_step" && typeof payload.step_key === "string") {
            const keys = evidenceByChallenge.get(challengeId) ?? new Set<string>();
            keys.add(payload.step_key);
            evidenceByChallenge.set(challengeId, keys);
          }
        }
        let restoredAnswered = answered;
        let restoredCorrect = correct;
        const activeMetadata = (attempt as { metadata?: Record<string, unknown> }).metadata || {};
        if (activeMetadata.retry_only === true) {
          try {
            const savedRetry = sessionStorage.getItem(`cybertrust-retry-result:${requestedMissionSlug}`);
            const original = savedRetry ? JSON.parse(savedRetry) as { answeredIds?: string[]; correctIds?: string[] } : null;
            if (original) {
              restoredAnswered = new Set([...answered, ...(original.answeredIds || [])]);
              restoredCorrect = new Set([...correct, ...(original.correctIds || [])]);
            }
          } catch { /* Continue with the server-restored retry events. */ }
        }
        setAnsweredIds(restoredAnswered);
        setCorrectIds(restoredCorrect);
        const firstUnanswered = episodeChallenges.findIndex((item) => !answered.has(item.id));
        const nextIndex = firstUnanswered >= 0 ? firstUnanswered : Math.max(0, episodeChallenges.length - 1);
        const nextChallenge = episodeChallenges[nextIndex];
        const restoredEvidence = evidenceByChallenge.get(nextChallenge?.id ?? "") ?? new Set<string>();
        const requiredClues = getChallengeEvidence(nextChallenge ?? null, requestedMissionSlug);
        setInspectedEvidence(restoredEvidence);
        // Count only the required investigation clues, not optional branch evidence.
        setInvestigationComplete(requiredClues.length > 0 && requiredClues.every((clue) => restoredEvidence.has(clue.id)));
        setCurrentIndex(nextIndex);
        if (attempt.status === "completed" || answered.size === episodeChallenges.length) {
          const reportResponse = await fetch(`/api/pi/adventure/attempts/${attempt.id}/complete`, {
            method: "POST", credentials: "same-origin", cache: "no-store",
          });
          const reportPayload = await reportResponse.json().catch(() => ({}));
          if (!reportResponse.ok) throw new Error(reportPayload.error ?? "Unable to restore the completed episode report.");
          if (!active) return;
          setSessionXp(Math.max(0, Number(reportPayload.completion?.xp_awarded ?? reportPayload.completion?.xpAwarded ?? 0)));
          setStage("complete");
        } else {
          setStage("investigation");
        }
      } catch (loadError) {
        if (active) {
          setSignedIn(false);
          setError(loadError instanceof Error ? loadError.message : "Unable to load this mission.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadMission();
    return () => { active = false; };
  }, [params.missionSlug]);

  const selectedAvatar = gameAvatars.find((avatar) => avatar.id === avatarId) ?? gameAvatars[0];
  const urgencyMission = missionSlug === "the-urgency-game";
  const phishingMission = missionSlug === "the-phishing-trap";
  const bankImpersonationMission = missionSlug === "trust-me-im-from-your-bank";
  const otpMission = missionSlug === "the-missing-otp";
  const missionLabel = mission?.title?.toUpperCase() ?? "YOUR NEXT EPISODE";
  const missionNumberLabel = mission ? String(mission.mission_number).padStart(2, "0") : "01";
  const episodeStory = episodeStoryProfiles[missionSlug] ?? null;
  const introHeading = episodeStory
    ? episodeStory.headings[Math.min(lineIndex, episodeStory.headings.length - 1)]
    : urgencyMission
      ? (lineIndex === 0 ? "A deadline appears." : lineIndex === 1 ? "Pressure changes your thinking." : lineIndex === 2 ? "The clock is part of the trap." : "Your decisions matter.")
      : phishingMission
        ? (lineIndex === 0 ? "It looks official." : lineIndex === 1 ? "Details reveal the trap." : lineIndex === 2 ? "The link is the lure." : "Your decisions matter.")
        : bankImpersonationMission
          ? (lineIndex === 0 ? "The caller claims authority." : lineIndex === 1 ? "A bank logo proves nothing." : lineIndex === 2 ? "Your codes belong to you." : "Verify the person, not the claim.")
          : otpMission
            ? (lineIndex === 0 ? "A code arrives unexpectedly." : lineIndex === 1 ? "Someone asks you to share it." : lineIndex === 2 ? "That code can unlock your account." : "Keep the code private.")
            : lineIndex === 0
              ? (challenges[0]?.title ?? mission?.title ?? "Your next security decision")
              : lineIndex === 1
                ? (mission?.title ?? seasonTitle)
                : lineIndex === 2
                  ? "Examine the evidence before you act."
                  : "Your decisions matter.";
  const missionTakeaway = episodeStory?.takeaway ?? (urgencyMission
    ? "Urgency is a tactic. Slow down, verify independently, and never let a deadline make the decision for you."
    : phishingMission
      ? "A message can look official and still be dangerous. Inspect the details and verify through an independently found official channel."
      : bankImpersonationMission
        ? "A bank's name, logo, or caller ID does not prove identity. End unsolicited calls and contact the institution using an official channel you find independently."
        : otpMission
          ? "Never share an OTP or registration code with another person. If a code arrives unexpectedly, secure the account and check activity through the official service."
          : (mission?.briefing?.trim() || "Pause before acting, examine the evidence, and verify through an independently found official channel. Do not share codes, money, or sensitive information until you have confirmed who is asking and why."));
  const introLines = episodeStory?.lines ?? (urgencyMission
    ? [
        "A message arrives with an offer that expires today.",
        "The sender wants you to act before you have time to think.",
        "A deadline, a payment request, and fear of missing out begin to stack up.",
        "Your mission: slow the pressure down and verify before you act.",
      ]
    : phishingMission
      ? [
          "A message looks official. That is exactly why you should look closer.",
          "A familiar logo, a convincing warning, and a link are designed to earn your trust.",
          "The danger is hidden in the details the sender hopes you will ignore.",
          "Your mission: inspect the message, verify the source, and never trust the link by default.",
        ]
      : bankImpersonationMission
        ? [
            "An incoming call claims to be from your bank's security team.",
            "The caller sounds confident and says urgent action is needed to protect your account.",
            "They may ask for an OTP, PIN, or USSD action to take control of the situation.",
            "Your mission: refuse to share secrets and verify through a trusted official channel.",
          ]
        : otpMission
          ? [
              "A login code arrives even though you did not request one.",
              "Soon after, someone says the code was sent by mistake and asks you to forward it.",
              "The code may be the final step in an attempt to take over your account.",
              "Your mission: keep the code private and secure your account independently.",
            ]
          : [
              `Episode ${missionNumberLabel}: ${mission?.title ?? "Your next security challenge"}.`,
              mission?.briefing?.trim() || `${seasonTitle} will test how you respond to a suspicious situation.`,
              challenges[0]?.scenario_text?.trim() || `Your first challenge is ${challenges[0]?.title ?? "to identify the warning signs"}. Examine the details before you decide.`,
              `Your objective: complete ${mission?.title ?? "this episode"} by making evidence-based security decisions.`,
            ]);
  const currentChallenge = challenges[currentIndex] ?? null;
  const currentScenarioText = currentChallenge?.scenario_text?.trim() || currentChallenge?.description?.trim() || currentChallenge?.title || "";
  const currentOptions = (currentChallenge?.options ?? []).map(optionText);

  useEffect(() => {
    if ((stage !== "decision" && stage !== "investigation") || !attemptId || !challengeStartedAt || !currentChallenge?.time_limit_seconds) {
      return;
    }
    const limitSeconds = currentChallenge.time_limit_seconds;
    const updateRemaining = () => {
      const elapsed = (Date.now() - new Date(challengeStartedAt).getTime()) / 1000;
      setSecondsRemaining(Math.max(0, Math.ceil(limitSeconds - elapsed)));
    };
    updateRemaining();
    const timer = window.setInterval(updateRemaining, 250);
    return () => window.clearInterval(timer);
  }, [stage, attemptId, challengeStartedAt, currentChallenge?.id, currentChallenge?.time_limit_seconds]);

  const formattedTime = secondsRemaining === null ? null : `${Math.floor(secondsRemaining / 60).toString().padStart(2, "0")}:${(secondsRemaining % 60).toString().padStart(2, "0")}`;
  const isLast = currentIndex === challenges.length - 1;
  const allCorrect = episodeChallengeCount > 0 && correctIds.size >= episodeChallengeCount;
  const allAnswered = episodeChallengeCount > 0 && answeredIds.size >= episodeChallengeCount;

  const currentEvidence = getChallengeEvidence(currentChallenge, missionSlug);
  const currentActionChecklist = getChallengeActionChecklist(currentChallenge, missionSlug, challenges.length);
  const evidenceClueCount = currentEvidence.length;

  const inspectEvidence = (clueId: string) => {
    if (inspectedEvidence.has(clueId) || !attemptId || !currentChallenge || submitting) return;

    // Reveal the clue immediately. Persist it in the background so a slow
    // mobile connection never holds the investigation screen behind a request.
    const challengeId = currentChallenge.id;
    const savedAttemptId = attemptId;
    const next = new Set(inspectedEvidence);
    next.add(clueId);
    setInspectedEvidence(next);
    setError("");
    if (next.size >= evidenceClueCount) {
      setInvestigationComplete(true);
      playGameSound("complete");
    } else {
      playGameSound("unlock");
    }

    void fetch(`/api/pi/adventure/attempts/${savedAttemptId}/events`, {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ challengeId, action: "opened", stepKey: clueId }),
    }).then(async (response) => {
      if (response.ok) return;
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload.error ?? "Unable to save this investigation step.");
    }).catch((inspectionError) => {
      // Do not silently treat an unsaved clue as persisted. Restore its state
      // only while the player is still investigating the same challenge.
      if (currentChallenge?.id === challengeId) {
        setInspectedEvidence((previous) => {
          const restored = new Set(previous);
          restored.delete(clueId);
          return restored;
        });
        setInvestigationComplete(false);
      }
      setError(inspectionError instanceof Error ? inspectionError.message : "Unable to save this investigation step.");
    });
  };

  const chooseAvatar = (id: string) => {
    setInspectedEvidence(new Set());
    setInvestigationComplete(false);
    setAvatarId(id);
    try { window.localStorage.setItem(GAME_AVATAR_KEY, id); } catch {}
    setLineIndex(0);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setOutcome(null);
    setError("");
    setGameAudioEnabled(soundOn);
    // Keep the cinematic intro soundtrack continuous from avatar selection
    // into the story introduction. Do not interrupt it with an episode stinger.
    setStage("intro");
  };

  const beginDecision = () => {
    if (!signedIn) {
      setStage("signin");
      return;
    }
    if (!replayMode && (allCorrect || (challenges.length > 0 && answeredIds.size >= challenges.length))) {
      setStage("complete");
      return;
    }
    setError("");
    setSelectedIndex(null);
    setOutcome(null);
    playGameSound("enterChallenge");
    setStage("decision");
  };

  async function startPiReplay() {
    if (!missionSlug || !allAnswered || submitting || starting) return;
    try {
      sessionStorage.setItem(`cybertrust-retry-result:${missionSlug}`, JSON.stringify({
        challenges,
        correctIds: [...correctIds],
        answeredIds: [...answeredIds],
        xp: sessionXp,
      }));
    } catch { /* Retry can still proceed; only the combined display snapshot is unavailable. */ }
    setStarting(true);
    setError("");
    try {
      const response = await fetch("/api/pi/adventure/attempts", {
        method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ missionSlug, retry: true }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Unable to start a fresh CyberTrust replay.");
      // The newly-created attempt has its own immutable event history. Reloading
      // lets the normal loader restore that new attempt without touching the old report.
      window.location.reload();
    } catch (replayError) {
      setError(replayError instanceof Error ? replayError.message : "Unable to start a fresh replay.");
      setStarting(false);
    }
  }

  async function startChallengeFor(challenge: Challenge) {
    if (starting || submitting) return false;
    if (!signedIn || !attemptId) {
      setError("Your Pi session could not be verified. Please sign in again.");
      setStage("signin");
      return false;
    }
    setStarting(true);
    setError("");
    try {
      // Start time is recorded by the Pi server; the browser clock is display-only.
      const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/start`, {
        method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: challenge.id }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Unable to start this timed challenge.");
      setChallengeStartedAt(payload.startedAt || new Date().toISOString());
      setSecondsRemaining(Number.isInteger(payload.timeLimitSeconds) ? payload.timeLimitSeconds : challenge.time_limit_seconds ?? null);
      return true;
    } catch (startError) {
      setError(startError instanceof Error ? startError.message : "Unable to enter this challenge.");
      return false;
    } finally {
      setStarting(false);
    }
  }

  async function startChallenge() {
    if (!currentChallenge) return;
    await startChallengeFor(currentChallenge);
  }

  async function submitAnswer() {
    if (!currentChallenge || !attemptId || selectedIndex === null || submitting || outcome) return;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/answers`, {
        method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: currentChallenge.id, selectedIndex }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Unable to save your CyberTrust decision.");
      const answer = payload.answer || {};
      const result: Outcome = {
        correct: answer.isCorrect === true,
        timed_out: answer.timedOut === true,
        // Show the challenge reward from the saved episode snapshot. Actual
        // Pi XP credit remains controlled by the existing completion RPC.
        xp_earned: Number.isInteger(answer.xpEarned) ? Math.max(0, answer.xpEarned) : 0,
        mission_completion_xp: 0,
        explanation: typeof answer.explanation === "string" ? answer.explanation : null,
        current_level: 1,
        current_streak: 0,
        mission_completed: false,
      };
      setOutcome(result);
      setLastResult(result);
      setStage("outcome");
      setAnsweredIds((previous) => new Set(previous).add(currentChallenge.id));
      if (result.correct) setCorrectIds((previous) => new Set(previous).add(currentChallenge.id));
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit your decision.");
    } finally {
      setSubmitting(false);
    }
  }

  async function completePiEpisode() {
    if (!attemptId) throw new Error("The CyberTrust attempt is missing.");
    const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/complete`, {
      method: "POST", credentials: "same-origin",
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error ?? "Unable to complete this CyberTrust episode.");
    if (!retryMode) setSessionXp(Math.max(0, Number(payload.completion?.xp_awarded ?? payload.completion?.xpAwarded ?? 0)));
    return payload;
  }

  async function continueMission() {
    if (!currentChallenge || !outcome) return;
    if (retryMode && isLast) {
      if (retryOriginal) {
        const passed = new Set(correctIds);
        passed.add(currentChallenge.id);
        const answered = new Set(answeredIds);
        answered.add(currentChallenge.id);
        setChallenges(retryOriginal.challenges);
        setCorrectIds(passed);
        setAnsweredIds(answered);
        setSessionXp(retryOriginal.xp);
        setRetryMode(false);
        try { sessionStorage.removeItem(`cybertrust-retry-result:${missionSlug}`); } catch {}
      }
      setStage("complete");
      return;
    }
    if (outcome.mission_completed || isLast) {
      setSubmitting(true);
      setError("");
      try {
        await completePiEpisode();
        setStage("complete");
      } catch (completionError) {
        setError(completionError instanceof Error ? completionError.message : "Unable to complete this episode.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const nextIndex = retryMode
      ? challenges.findIndex((item, index) => index > currentIndex && !correctIds.has(item.id))
      : currentIndex + 1;

    if (nextIndex < 0) {
      setRetryMode(false);
      setStage("complete");
      return;
    }
    const nextChallenge = challenges[nextIndex];
    if (!nextChallenge) {
      setStage("complete");
      return;
    }

    setCurrentIndex(nextIndex);
    setChallengeStartedAt(null);
    setSecondsRemaining(null);
    setSelectedIndex(null);
    setInspectedEvidence(new Set());
    setInvestigationComplete(false);
    setOutcome(null);
    setError("");
    // Every challenge must pass through its own evidence scan before the
    // timer starts. Do not open the decision screen or create an attempt here.
    setStage("investigation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function retryMission() {
    const missedChallengeIds = challenges.filter((item) => !correctIds.has(item.id)).map((item) => item.id);
    if (!missionSlug || missedChallengeIds.length === 0 || starting || submitting) {
      if (missedChallengeIds.length === 0) setStage("complete");
      return;
    }

    // A completed episode attempt cannot accept new investigation events.
    // Create a separate retry-only attempt containing just missed challenges.
    // Its frozen completion reward is zero; the completion RPC also prevents
    // duplicate XP because this scenario already has a completed first attempt.
    setStarting(true);
    setError("");
    try {
      const response = await fetch("/api/pi/adventure/attempts", {
        method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ missionSlug, retry: true, retryChallengeIds: missedChallengeIds }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Unable to start the missed-challenge retry.");
      if (!payload.attempt?.id || !Array.isArray(payload.challenges) || payload.challenges.length !== missedChallengeIds.length) {
        throw new Error("The missed-challenge retry was created, but its challenge list could not be confirmed.");
      }
      // Keep the original episode totals and earned XP in memory. Only switch
      // the active attempt/challenge list to the missed challenges.
      setAttemptId(payload.attempt.id);
      setChallenges(payload.challenges as Challenge[]);
      setRetryMode(true);
      setCurrentIndex(0);
      setSelectedIndex(null);
      setInspectedEvidence(new Set());
      setInvestigationComplete(false);
      setChallengeStartedAt(null);
      setSecondsRemaining(null);
      setOutcome(null);
      setError("");
      setStage("investigation");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (retryError) {
      setError(retryError instanceof Error ? retryError.message : "Unable to start the missed-challenge retry.");
      setStarting(false);
    }
  }

  function restartStory() {
    // Replaying a completed episode should launch the actual game again.
    // Existing challenge/mission records remain intact, and the API prevents duplicate XP.
    setReplayMode(true);
    setRetryMode(false);
    setInspectedEvidence(new Set());
    setInvestigationComplete(false);
    setLineIndex(0);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setOutcome(null);
    setLastResult(null);
    setSessionXp(0);
    setError("");
    setStage("intro");
  }

  if (loading) {
    return <main className={styles.page}><section className={styles.stage}><div className={styles.completeScene}><p className={styles.kicker}>LOADING MISSION</p><h1>Preparing your story...</h1></div></section></main>;
  }

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/pi/dashboard/adventure" className={styles.back}><ArrowLeft size={16} /> Mission Center</Link>
        <div className={styles.brand}><span className={styles.brandIcon}><ShieldCheck size={19} /></span><span>CyberTrust<small>INTERACTIVE CYBER ADVENTURE</small></span></div>
        <button className={styles.soundButton} onClick={() => { if (!soundOn) unlockGameAudio(); else setGameAudioEnabled(false); setSoundOn((value) => !value); }} aria-pressed={soundOn} title={soundOn ? "Sound on" : "Sound off"}>{soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}<span>{soundOn ? "Sound on" : "Sound off"}</span></button>
      </header>

      <section className={styles.stage}>
        <div className={styles.sceneGlow} aria-hidden="true" />
        <div className={styles.sceneGrid} aria-hidden="true" />
        <div className={styles.missionTag}><span className={styles.liveDot} /> SEASON {String(seasonNumber).padStart(2, "0")} · {seasonTitle.toUpperCase()} <b>EPISODE {missionNumberLabel}</b></div>

        {error && !mission && <div className={styles.completeScene}><p className={styles.kicker}>MISSION UNAVAILABLE</p><h1>We could not load the mission.</h1><p className={styles.completeLead}>{error}</p><Link href="/pi/dashboard/adventure" className={styles.primaryButton}>Return to Mission Center <ArrowRight size={18}/></Link></div>}

        {mission && stage === "avatar" && (
          <div className={styles.avatarPicker}>
            <p className={styles.kicker}>YOUR IN-GAME IDENTITY</p>
            <h1>Choose the face that represents you.</h1>
            <p className={styles.avatarIntro}>Choose your cyber identity before entering {missionLabel}. This character is separate from your account profile and stays on this device.</p>
            {episodeSettings[missionSlug] && <div className={styles.fieldSetting}><span className={styles.fieldSettingPin} aria-hidden="true">●</span><span><strong>ADVENTURE LOCATION · {episodeSettings[missionSlug].city.toUpperCase()}, {episodeSettings[missionSlug].country.toUpperCase()}</strong><small>{episodeSettings[missionSlug].context}</small></span></div>}
            <div className={styles.avatarGrid}>
              {gameAvatars.map((avatar) => (
                <button key={avatar.id} type="button" className={`${styles.avatarOption} ${avatarId === avatar.id ? styles.avatarOptionSelected : ""}`} onClick={() => setAvatarId(avatar.id)} aria-pressed={avatarId === avatar.id}>
                  <span className={styles.avatarPortrait} style={{ backgroundImage: `url(${avatar.image})` }} />
                  <span className={styles.avatarName}>{avatar.name}</span><span className={styles.avatarStyle}>{avatar.style}</span>
                  <span className={styles.avatarMotto}>“{avatar.motto}”</span>
                  {avatarId === avatar.id && <span className={styles.avatarChosen}>SELECTED</span>}
                </button>
              ))}
            </div>
            <button type="button" className={styles.primaryButton} onClick={() => chooseAvatar(avatarId)}>Use this character <ArrowRight size={18} /></button>
            <p className={styles.avatarNote}>You can change your game identity later.</p>
          </div>
        )}

        {mission && stage === "intro" && (
          <div className={styles.introScene}>
            {episodeSettings[missionSlug]?.photo && <section className={styles.locationPhoto} aria-label={`Location photograph: ${episodeSettings[missionSlug].city}, ${episodeSettings[missionSlug].country}`}>
              <div className={styles.locationPhotoImage} style={{ backgroundImage: `url("${episodeSettings[missionSlug].photo}")` }} role="img" aria-label={`Photograph of ${episodeSettings[missionSlug].city}, ${episodeSettings[missionSlug].country}`} />
              <div className={styles.locationPhotoShade} />
              <div className={styles.locationPhotoCaption}><span className={styles.locationPhotoEyebrow}>EPISODE LOCATION</span><strong>{episodeSettings[missionSlug].city}, {episodeSettings[missionSlug].country}</strong><p>{episodeSettings[missionSlug].context}</p><small>{episodeSettings[missionSlug].photoCredit}</small></div>
            </section>}
            <div className={styles.photoScene}>
              <div className={`${styles.photoPanel} ${styles.scammerPanel}`}>
                <div className={`${styles.personPhoto} ${styles.scammerPhoto}`} style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049405160-9b800f5645f5?auto=format&fit=crop&fm=jpg&q=85&w=1200)" }} role="img" aria-label="Hooded anonymous figure representing an unverified contact" />
                <span className={styles.maskHood} aria-hidden="true" /><span className={styles.hackerLaptop} aria-hidden="true"><span /></span>
                <span className={styles.characterLabel}>UNKNOWN CONTACT</span><span className={styles.scammerFlag}>UNVERIFIED</span>
              </div>
              <div className={styles.photoDivider} aria-hidden="true" />
              <div className={`${styles.photoPanel} ${styles.playerCharacterPanel}`}><div className={`${styles.personPhoto} ${styles.fullBodyPersonPhoto}`} style={{ backgroundImage: `url(${selectedAvatar.fullBodyImage})` }} role="img" aria-label={`Full-body character: ${selectedAvatar.name}`} /><span className={styles.characterLabel}>YOU · {selectedAvatar.name.toUpperCase()}</span><span className={styles.playerIdentity}>{selectedAvatar.style}</span></div>
            </div>
            <div className={styles.storyText} aria-live="polite">
              <p className={styles.kicker}>{missionLabel}</p>
              <p className={styles.fictionalStoryLabel}>FICTIONAL ADVENTURE <span aria-hidden="true">·</span> REAL-WORLD SECURITY LESSONS</p>
              {episodeSettings[missionSlug] && <div className={styles.fieldSetting}><span className={styles.fieldSettingPin} aria-hidden="true">●</span><span><strong>ADVENTURE LOCATION · {episodeSettings[missionSlug].city.toUpperCase()}, {episodeSettings[missionSlug].country.toUpperCase()}</strong><small>{episodeSettings[missionSlug].context}</small></span></div>}
              {episodeOpeningScenes[missionSlug] && <div className={styles.openingScene}><span className={styles.openingSceneLabel}>SCENE OPENS</span><p>{episodeOpeningScenes[missionSlug]}</p></div>}
              <h1>{introHeading}</h1>
              <p className={styles.storyLine}>{introLines[Math.min(lineIndex, introLines.length - 1)]}</p>
              <div className={styles.introNavigator} aria-label="Introduction navigation"><button type="button" className={styles.introNavArrow} onClick={() => setLineIndex((value) => Math.max(0, value - 1))} disabled={lineIndex === 0} aria-label="Previous introduction section"><ArrowLeft size={21} /><span>BACK</span></button><div className={styles.lineProgress} role="group" aria-label={`Introduction section ${lineIndex + 1} of ${introLines.length}`}>{introLines.map((_, i) => <button key={i} type="button" className={`${styles.lineSegment} ${i <= lineIndex ? styles.lineActive : ""}`} aria-label={`Go to introduction section ${i + 1} of ${introLines.length}`} aria-current={i === lineIndex ? "step" : undefined} onClick={() => setLineIndex(i)} />)}</div><button type="button" className={styles.introNavArrow} onClick={() => setLineIndex((value) => Math.min(introLines.length - 1, value + 1))} disabled={lineIndex >= introLines.length - 1} aria-label="Next introduction section"><span>NEXT</span><ArrowRight size={21} /></button></div><p className={styles.introNavHint}>Use BACK and NEXT to move through the story, or tap a segment to jump to it.</p>
            </div>
            <div className={styles.introActions}>
              <button className={styles.skipButton} onClick={() => setStage("avatar")}><RotateCcw size={15} /> Change identity</button>
              <button className={styles.skipButton} onClick={beginDecision}>Skip introduction <ArrowRight size={16} /></button>
              {lineIndex >= introLines.length - 1 && <button className={styles.primaryButton} onClick={beginDecision}>Enter Episode {missionNumberLabel} <ArrowRight size={18} /></button>}
            </div>
          </div>
        )}

        {mission && stage === "signin" && (
          <div className={styles.completeScene}>
            <div className={styles.completeBadge}><LockKeyhole size={32}/></div><p className={styles.kicker}>SAVE YOUR JOURNEY</p>
            <h1>Sign in to enter Episode {missionNumberLabel}.</h1>
            <p className={styles.completeLead}>Sign in with Pi Network to save your investigation, decisions, and CyberTrust progression.</p>
            <div className={styles.outcomeActions}><Link href={`/pi?next=${encodeURIComponent(`/pi/dashboard/adventure/${missionSlug}`)}`} className={styles.primaryButton}>Sign in to continue <ArrowRight size={18}/></Link><button className={styles.secondaryButton} onClick={() => setStage("intro")}>Back to story</button></div>
          </div>
        )}

        {mission && (stage === "decision" || stage === "investigation") && currentChallenge && (
          <div className={styles.decisionScene}>
            <div className={styles.chapter}><span>EPISODE {missionNumberLabel} · {missionLabel}</span><span>{String(currentIndex + 1).padStart(2, "0")} / {String(challenges.length).padStart(2, "0")}</span></div>
            {challengeStartedAt && currentChallenge.time_limit_seconds !== null && currentChallenge.time_limit_seconds > 0 && formattedTime !== null && (
              <div className={`${styles.timerBar} ${secondsRemaining !== null && secondsRemaining <= 10 ? styles.timerUrgent : ""} ${secondsRemaining === 0 ? styles.timerExpired : ""}`} role="timer" aria-label={`Time remaining: ${formattedTime}`}>
                <span className={styles.timerLabel}>TIME REMAINING</span><strong>{formattedTime}</strong>
                <span className={styles.timerTrack} aria-hidden="true"><span style={{ width: `${Math.min(100, (Math.max(0, secondsRemaining ?? 0) / currentChallenge.time_limit_seconds) * 100)}%` }} /></span>
                {secondsRemaining === 0 && <span className={styles.timerNotice} role="status">Time expired. Submit your decision to record the outcome.</span>}
              </div>
            )}
            <div className={styles.missionProgress}><span style={{ width: `${((currentIndex + 1) / challenges.length) * 100}%` }} /></div>
            {episodeSettings[missionSlug] && <aside className={styles.fieldBriefing} aria-label="Local scenario briefing"><div className={styles.fieldBriefingContent}><div className={styles.fieldBriefingCopy}><div className={styles.fieldBriefingTop}><span>FIELD BRIEFING</span><strong>{episodeSettings[missionSlug].city.toUpperCase()}, {episodeSettings[missionSlug].country.toUpperCase()}</strong></div><p>{episodeSettings[missionSlug].context}</p></div>{episodeSettings[missionSlug].photo && <div className={styles.fieldBriefingPhoto} style={{ backgroundImage: `url("${episodeSettings[missionSlug].photo}")` }} role="img" aria-label={`Location photograph: ${episodeSettings[missionSlug].city}, ${episodeSettings[missionSlug].country}`} />}</div></aside>}
            {challengeStartedAt && <div className={styles.messageCard}>
              <div className={styles.messageAvatar} role="img" aria-label="Unverified contact profile" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049405160-9b800f5645f5?auto=format&fit=crop&fm=jpg&q=85&w=240)" }} />
              <div className={styles.messageMeta}><strong>{currentChallenge.title}</strong><span>Episode {missionNumberLabel} · Challenge {currentIndex + 1}</span></div><span className={styles.messageBadge}>LIVE CHALLENGE</span>
              <p>{currentScenarioText}</p>
              <div className={styles.messageFooter}><span>{currentChallenge.scenario_text?.trim() ? "Scenario loaded from Mission Center" : "Challenge context"}</span><span className={styles.typingDots}><i /><i /><i /></span></div>
            </div>}
            {challengeStartedAt && currentChallenge.time_limit_seconds !== null && currentChallenge.time_limit_seconds > 0 && formattedTime !== null && (
              <div className={[styles.timerBar, styles.timerBarSticky, secondsRemaining !== null && secondsRemaining <= 10 ? styles.timerUrgent : "", secondsRemaining === 0 ? styles.timerExpired : ""].filter(Boolean).join(" ")} role="timer" aria-label={`Time remaining while choosing: ${formattedTime}`}>
                <span className={styles.timerLabel}>TIME REMAINING</span><strong>{formattedTime}</strong>
                <span className={styles.timerTrack} aria-hidden="true"><span style={{ width: `${Math.min(100, (Math.max(0, secondsRemaining ?? 0) / currentChallenge.time_limit_seconds) * 100)}%` }} /></span>
                {secondsRemaining === 0 && <span className={styles.timerNotice} role="status">Time expired. Submit your decision to record the outcome.</span>}
              </div>
            )}
            {challengeStartedAt && <div className={styles.question}><span className={styles.kicker}>YOUR DECISION</span><h1>{currentChallenge.title}</h1>{currentChallenge.description && <p>{currentChallenge.description}</p>}</div>}
            {!challengeStartedAt ? (
              <>
                <section className={styles.evidenceScan} aria-labelledby="evidence-scan-title">
                    <div className={styles.evidenceScanHeader}>
                      <div><span className={styles.evidenceEyebrow}>FIELD INVESTIGATION · CHALLENGE {currentIndex + 1}</span><h2 id="evidence-scan-title">Investigate this scenario first</h2><p>Inspect clues tied to <strong>{currentChallenge.title}</strong>. Each challenge has its own evidence; verify the details before making your decision.</p></div>
                      <span className={styles.evidenceCounter}>{Math.min(inspectedEvidence.size, evidenceClueCount)}/{evidenceClueCount} clues</span>
                    </div>
                    <div className={styles.evidenceClueGrid}>
                      {currentEvidence.map((clue) => {
                        const inspected = inspectedEvidence.has(clue.id);
                        return <button key={clue.id} type="button" className={`${styles.evidenceClue} ${inspected ? styles.evidenceClueInspected : ""}`} aria-label={`${clue.title}. ${inspected ? "Evidence inspected." : "Inspect this evidence clue."}`} aria-expanded={inspected} aria-controls={`evidence-detail-${clue.id}`} onClick={() => inspectEvidence(clue.id)}>
                          <span className={styles.evidenceClueTop}><span className={styles.evidenceNumber}>{clue.number}</span><span className={styles.evidenceStatus}>{inspected ? "INSPECTED ✓" : "TAP TO INSPECT"}</span></span>
                          <strong>{clue.title}</strong><span className={styles.evidencePrompt}>{clue.prompt}</span>
                          <span id={`evidence-detail-${clue.id}`} className={styles.evidenceDetail} role="status" aria-live="polite" hidden={!inspected}>{clue.detail}</span>
                        </button>;
                      })}
                    </div>
                    <div className={styles.evidenceProgressTrack} role="progressbar" aria-label="Evidence investigation progress" aria-valuemin={0} aria-valuemax={evidenceClueCount} aria-valuenow={Math.min(inspectedEvidence.size, evidenceClueCount)} aria-valuetext={`${Math.min(inspectedEvidence.size, evidenceClueCount)} of ${evidenceClueCount} clues inspected`}>
                      <span style={{ width: `${(Math.min(inspectedEvidence.size, evidenceClueCount) / evidenceClueCount) * 100}%` }} />
                    </div>
                    <div className={styles.evidenceProgressMeta}><span>{investigationComplete ? "INVESTIGATION COMPLETE" : "INVESTIGATION PROGRESS"}</span><strong>{Math.min(inspectedEvidence.size, evidenceClueCount)} OF {evidenceClueCount} CLUES</strong></div>
                    <p className={styles.evidenceInstruction} role="status">{investigationComplete ? "Evidence scan complete. You can now enter the challenge." : "Inspect every clue to unlock the challenge."}</p>
                  </section>
                <div className={styles.outcomeActions}><button className={styles.primaryButton} onClick={() => void startChallenge()} disabled={starting || !investigationComplete}>{starting ? "Preparing challenge..." : !investigationComplete ? `Inspect ${evidenceClueCount} clues to continue` : "Begin Challenge"} <ArrowRight size={18}/></button></div>
              </>
            ) : (
              <>
                <div className={styles.choiceList}>{currentOptions.map((option, index) => <button key={`${currentChallenge.id}-${index}`} type="button" className={`${styles.choice} ${selectedIndex === index ? styles.choiceSelected : ""}`} disabled={submitting} onClick={() => setSelectedIndex(index)}><span className={styles.choiceLetter}>{String.fromCharCode(65 + index)}</span><span>{option}</span><span className={styles.choiceArrow}><ArrowRight size={17}/></span></button>)}</div>
                <button className={styles.primaryButton} disabled={selectedIndex === null || submitting} onClick={() => void submitAnswer()}>{submitting ? "Submitting decision..." : "Submit my decision"} <ShieldCheck size={18}/></button>
              </>
            )}
            {error && <div className={styles.lessonCard} role="alert"><p>{error}</p></div>}
          </div>
        )}

        {mission && stage === "outcome" && currentChallenge && outcome && (
          <div className={styles.outcomeScene}>
            <div className={styles.outcomeAtmosphere} aria-hidden="true"><span /><span /><span /><i /><i /><b /><b /><b /></div>
            <div className={styles.outcomeHUD} aria-hidden="true"><span className={styles.hudRadar}>◉</span><span>THREAT ANALYSIS <small>LIVE DEBRIEF</small></span><span className={outcome.correct ? styles.hudSafe : styles.hudRisk}>● {outcome.correct ? "RISK CONTAINED" : "RISK DETECTED"}</span><span className={styles.hudSweep} /></div>
            <section className={`${styles.decisionFeedback} ${outcome.correct ? styles.feedbackCorrect : styles.feedbackRisk}`} aria-live="polite" aria-atomic="true">
              <span className={styles.feedbackSignal}>{outcome.correct ? "✓" : "!"}</span>
              <div className={styles.feedbackCopy}><span>{outcome.correct ? "DECISION CONFIRMED" : outcome.timed_out ? "DECISION WINDOW CLOSED" : "SECURITY REVIEW"}</span><strong>{outcome.correct ? "You spotted the safer move." : "Review the signal you missed."}</strong><small>{selectedIndex !== null && currentOptions[selectedIndex] ? `Your choice: ${optionText(currentOptions[selectedIndex])}` : "Your response has been recorded."}</small></div>
              <div className={styles.feedbackXp}><span>CHALLENGE XP</span><strong>+{outcome.xp_earned}</strong></div>
            </section>
            <div className={`${styles.outcomeIcon} ${outcome.correct ? styles.outcomeSafe : styles.outcomeWarning}`}>{outcome.correct ? <CheckCircle2 size={32}/> : <XCircle size={32}/>}</div>
            <p className={styles.kicker}>{outcome.timed_out ? "TIME EXPIRED" : outcome.correct ? "GOOD INSTINCT" : "CONSEQUENCE"}</p>
            <h1>{outcome.correct ? "You made the safer decision." : "That decision created risk."}</h1>
            <div className={styles.lessonCard}><div className={styles.lessonLabel}>SECURITY INSIGHT</div><p>{getChallengeSecurityInsight(currentChallenge, outcome.explanation)}</p></div>
            <section className={styles.evidenceRecap} aria-label="Evidence reviewed for this challenge">
              <div className={styles.evidenceRecapHeading}><span>CHALLENGE INVESTIGATION RECAP</span><strong><CheckCircle2 size={15} /> {currentEvidence.length} CLUES REVIEWED</strong></div>
              <h2>Evidence relevant to this decision</h2>
              <ul>{currentEvidence.map((clue) => <li key={clue.id}><span aria-hidden="true">{clue.number}</span><div><strong>{clue.title}</strong><small>{clue.prompt}</small><p>{clue.detail}</p></div></li>)}</ul>
            </section>
            <div className={styles.localDebrief}><span>{outcome.correct ? "CHALLENGE DEBRIEF" : "RISK TO ADDRESS"}</span><p>{getChallengeDecisionDebrief(currentChallenge, missionSlug, outcome.correct, outcome.explanation)}</p></div>
            {branchConsequences[missionSlug] && challenges.length === 1 && <section className={`${styles.branchConsequence} ${outcome.correct ? styles.branchSafer : styles.branchRisky}`} aria-live="polite" aria-label="Story consequence">
              <span className={styles.branchEyebrow}>YOUR CHOICE · STORY CONSEQUENCE</span>
              <h2>{outcome.correct ? branchConsequences[missionSlug].saferTitle : branchConsequences[missionSlug].riskyTitle}</h2>
              <p>{outcome.correct ? branchConsequences[missionSlug].saferScene : branchConsequences[missionSlug].riskyScene}</p>
              <small>{outcome.correct ? "SAFER PATH" : "RISK PATH"} · Your next challenge remains available either way.</small>
            </section>}
            {challenges.length > 1 && <section className={`${styles.branchConsequence} ${outcome.correct ? styles.branchSafer : styles.branchRisky}`} aria-live="polite" aria-label="Challenge outcome">
              <span className={styles.branchEyebrow}>CHALLENGE {currentIndex + 1} · DECISION OUTCOME</span>
              <h2>{outcome.correct ? "This decision reduced the risk." : "This decision left a risk to address."}</h2>
              <p>{getChallengeConsequence(currentChallenge, outcome.correct)}</p>
              <small>{outcome.correct ? "SAFER DECISION" : "RISK TO REVIEW"} · Feedback reflects this challenge's recorded result.</small>
            </section>}
            {currentActionChecklist && <section className={styles.actionChecklist} aria-label="Practical safety checklist"><div className={styles.actionChecklistLabel}>TAKE THIS INTO REAL LIFE</div><h2>{currentActionChecklist.title}</h2><ol>{currentActionChecklist.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol></section>}
            <div className={styles.reward}><span className={styles.rewardMark}>{outcome.xp_earned > 0 ? "✦" : "◈"}</span><div><strong>{outcome.xp_earned > 0 ? `+${outcome.xp_earned} challenge XP` : "No challenge XP earned"}</strong><small>Challenge {currentIndex + 1} of {challenges.length} · This is the reward assigned to this challenge. Pi XP is credited through the existing episode-completion process · {outcome.correct ? "Correct decision" : "Learning opportunity"}</small></div></div>
            <div className={styles.outcomeActions}><button className={styles.primaryButton} onClick={continueMission}>{outcome.mission_completed || isLast ? "View episode result" : "Continue challenge"} <ArrowRight size={18}/></button></div>
          </div>
        )}

        {mission && stage === "complete" && (
          <div className={styles.completeScene}>
            <div className={styles.completionAtmosphere} aria-hidden="true"><span /><span /><span /><i /><i /><b /><b /></div>
            <div className={styles.completionStatus}><span className={styles.completionStatusDot} /> FIELD REPORT · EPISODE {missionNumberLabel} <span>{allCorrect ? "PERFECT RUN" : allAnswered ? "RUN COMPLETE" : "PROGRESS SAVED"}</span></div>
            <div className={styles.completeBadge}>{allCorrect ? <Trophy size={34}/> : <ShieldCheck size={34}/>}</div>
            <p className={styles.kicker}>{allAnswered ? (allCorrect ? "EPISODE MASTERED" : "EPISODE COMPLETED") : "EPISODE RESULT"}</p>
            <h1>{allAnswered ? (allCorrect ? `You mastered ${mission?.title ?? "the mission"}.` : `You completed ${mission?.title ?? "the mission"}.`) : "Your run is complete. Keep learning."}</h1>
            <p className={styles.completeLead}>{allCorrect ? (urgencyMission ? "You slowed the pressure down, recognized manufactured deadlines, and verified before acting." : phishingMission ? "You examined suspicious messages, treated links as untrusted, and verified through independent official channels." : bankImpersonationMission ? "You challenged claims of banking authority, kept account secrets private, and verified independently." : otpMission ? "You protected verification codes and chose official account-security steps instead of sharing secrets." : "You verified before trusting, protected the money, avoided suspicious links, and chose a safer way to report the threat.") : allAnswered ? "Your answers have been recorded and the next episode can be unlocked. Review the security insights, and retry any missed challenges whenever you are ready." : "Your decisions have been recorded. Review what you missed, then retry from the first challenge you have not yet passed."}</p>
            <div className={styles.completionMilestone}><span className={styles.completionMilestoneIcon}>{allCorrect ? "✦" : allAnswered ? "✓" : "↗"}</span><div><strong>{allCorrect ? "ALL SIGNALS VERIFIED" : allAnswered ? "FIELD OBJECTIVE RECORDED" : "YOUR PROGRESS IS ON RECORD"}</strong><p>{allCorrect ? "Every challenge passed. Your judgement held under pressure." : allAnswered ? "The episode is complete. Use the lessons to sharpen your next run." : "You have a clear route back to the challenges that need another look."}</p></div></div>
            <div className={styles.finalStats}><div><strong>{sessionXp}</strong><span>XP earned this run</span></div><div><strong>{correctIds.size}/{episodeChallengeCount}</strong><span>Challenges passed</span></div><div><strong>{episodeChallengeCount ? Math.round((correctIds.size / episodeChallengeCount) * 100) : 0}%</strong><span>Mission accuracy</span></div></div>
            <div className={styles.completionProgress}><div><span>CHALLENGE CLEAR RATE</span><strong>{challenges.length ? Math.round((correctIds.size / challenges.length) * 100) : 0}%</strong></div><div className={styles.completionProgressTrack} role="progressbar" aria-label="Challenges passed in this episode" aria-valuemin={0} aria-valuemax={episodeChallengeCount} aria-valuenow={correctIds.size}><span style={{width:`${episodeChallengeCount ? Math.min(100, correctIds.size / episodeChallengeCount * 100) : 0}%`}} /></div></div>
            <div className={styles.missionTakeaway}><span className={styles.lessonLabel}>EPISODE TAKEAWAY</span><p>{missionTakeaway}</p></div>
            {error && <div className={styles.lessonCard} role="alert"><p>{error}</p></div>}
            <section className={styles.nextObjective} aria-label="Next step in your security adventure">
              <div className={styles.nextObjectiveIcon}>{allAnswered ? <ArrowRight size={21}/> : <Target size={21}/>}</div>
              <div className={styles.nextObjectiveCopy}>
                <span>{allAnswered ? "NEXT OBJECTIVE" : "RECOMMENDED NEXT STEP"}</span>
                <strong>{allAnswered ? "Return to Mission Center" : "Strengthen your field skills"}</strong>
                <p>{allAnswered ? "See your current episode status and continue with the next episode available to your profile. Season unlock rules still apply." : "Retry the challenges you missed, review the security takeaway, and improve your result."}</p>
              </div>
              {allAnswered && <Link href="/pi/dashboard/adventure" className={styles.nextObjectiveLink} aria-label="Open Mission Center to continue your adventure">OPEN <ArrowRight size={16}/></Link>}
            </section>
            <div className={styles.outcomeActions}>
              {allAnswered && !allCorrect && <button type="button" className={styles.secondaryButton} onClick={retryMission} disabled={submitting || starting}><RotateCcw size={16}/> Retry missed challenges</button>}
              {allAnswered && <button type="button" className={styles.primaryButton} onClick={() => void startPiReplay()} disabled={starting}>{starting ? "Starting fresh replay..." : "Replay episode"} <ArrowRight size={18}/></button>}
              <Link href="/pi/dashboard" className={styles.secondaryButton}>Security Hub</Link>
            </div>
            <p className={styles.prototypeNote}>Your decisions and episode reward are recorded against your Pi identity. Your selected game identity is stored on this device.</p>
          </div>
        )}
      </section>
      <footer className={styles.footer}><span>TRAIN YOUR INSTINCTS. VERIFY BEFORE YOU TRUST.</span><span>EPISODE {missionNumberLabel} · PROGRESS SAVED TO YOUR PI IDENTITY</span></footer>
    </main>
  );
}
