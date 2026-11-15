export type AdventureBranch = {
  id: "controlled" | "exposed";
  title: string;
  scene: string;
  consequence: string;
  followUpEvidence: { key: string; title: string; detail: string }[];
};

const BRANCHES: Record<string, { controlled: AdventureBranch; exposed: AdventureBranch }> = {
  "m08-login": {
    controlled: {
      id: "controlled", title: "You verify through a trusted route",
      scene: "You open the service independently instead of following the notification link. The account dashboard confirms an unfamiliar sign-in that needs containment.",
      consequence: "You avoided the untrusted link and kept your credentials away from the suspicious message.",
      followUpEvidence: [
        { key: "login-location", title: "Sign-in activity", detail: "An access record is unfamiliar. Record its time, approximate location and device label before taking action." },
        { key: "login-alert-source", title: "Alert source", detail: "The notification itself is not proof. Compare it with the alert shown inside the service reached through your trusted route." },
      ],
    },
    exposed: {
      id: "exposed", title: "The suspicious route increased exposure",
      scene: "The choice did not establish whether the alert was genuine. Treat the message route as untrusted and move to the service independently before entering any more information.",
      consequence: "The risky route may expose credentials or session information. Stop interacting with the message and verify independently.",
      followUpEvidence: [
        { key: "message-route", title: "Message route", detail: "Preserve the sender details and destination address without opening the link again." },
        { key: "credential-safety", title: "Credential safety", detail: "If credentials were entered, use a trusted device and route to change them and review active sessions." },
      ],
    },
  },
  "m08-session-review": {
    controlled: {
      id: "controlled", title: "Unknown access is isolated",
      scene: "The session list contains an access record you cannot explain. You can now revoke that session and review other active sessions.",
      consequence: "Reviewing active sessions helps remove an intruder's existing access rather than merely changing what appears on the profile.",
      followUpEvidence: [
        { key: "session-record", title: "Session record", detail: "Note the device, browser, approximate location and last-active time of the unfamiliar session." },
        { key: "session-revocation", title: "Access control", detail: "Revoke the unfamiliar session, then confirm that only recognised devices remain." },
      ],
    },
    exposed: {
      id: "exposed", title: "The unfamiliar session remains a concern",
      scene: "The account still may have an active unauthorised session. Return through the trusted account settings and inspect every active session.",
      consequence: "Leaving unknown access unchecked gives an intruder more time to use the account.",
      followUpEvidence: [
        { key: "session-inventory", title: "Session inventory", detail: "Build a list of active devices and identify anything you do not recognise." },
        { key: "session-containment", title: "Contain access", detail: "Revoke suspicious sessions and secure the account from a trusted device." },
      ],
    },
  },
  "m08-security-email": {
    controlled: {
      id: "controlled", title: "The account confirms the change",
      scene: "The service's own account page shows the change details. You can distinguish a genuine account event from claims made only in an email.",
      consequence: "Independent verification prevents an email link from becoming the authority for account recovery.",
      followUpEvidence: [
        { key: "change-history", title: "Change history", detail: "Record what changed, when it changed and whether you initiated it." },
        { key: "recovery-options", title: "Recovery settings", detail: "Check recovery email, phone number and multi-factor settings for unauthorised changes." },
      ],
    },
    exposed: {
      id: "exposed", title: "The email cannot be trusted as proof",
      scene: "The email route has not verified the account event. Stop using its links and inspect the account through the official app or a known address.",
      consequence: "Following an unverified email can lead to credential theft or a fake recovery flow.",
      followUpEvidence: [
        { key: "email-sender", title: "Sender details", detail: "Preserve the sender address and message headers for later review." },
        { key: "account-change-check", title: "Account change check", detail: "Independently inspect account history and recovery settings for changes you did not make." },
      ],
    },
  },
  "m08-fraud-alert": {
    controlled: {
      id: "controlled", title: "The financial institution is engaged",
      scene: "You contact the institution using a verified channel. The transaction reference and time are available for a formal dispute or fraud report.",
      consequence: "Prompt reporting through an official channel gives the institution a chance to restrict further loss and investigate.",
      followUpEvidence: [
        { key: "transaction-reference", title: "Transaction record", detail: "Preserve the transaction reference, amount, date, time and recipient details." },
        { key: "official-report", title: "Official report", detail: "Record the institution's case reference and the time you reported the transaction." },
      ],
    },
    exposed: {
      id: "exposed", title: "Further loss must be prevented",
      scene: "Do not confront an unknown recipient or send more money. Contact the financial institution immediately using its official app, card or published contact route.",
      consequence: "Delaying official reporting or sending more money can increase the loss and make evidence harder to preserve.",
      followUpEvidence: [
        { key: "loss-record", title: "Loss details", detail: "Capture the amount, transaction reference, timestamp and any recipient identifier." },
        { key: "account-protection", title: "Account protection", detail: "Ask the institution to secure the affected account or payment instrument and document its response." },
      ],
    },
  },
  "m08-device-alert": {
    controlled: {
      id: "controlled", title: "The device is checked safely",
      scene: "You inspect device access through trusted account controls. An unfamiliar device can be investigated without approving it.",
      consequence: "Verifying device access before approval reduces the chance of granting an attacker persistent access.",
      followUpEvidence: [
        { key: "device-details", title: "Device details", detail: "Record the device name, type, approximate location and last access time." },
        { key: "device-access", title: "Device access", detail: "Remove devices you cannot verify and review account recovery and multi-factor settings." },
      ],
    },
    exposed: {
      id: "exposed", title: "Unverified device access remains risky",
      scene: "An unfamiliar device should not be approved. Use a trusted device to review the account's recognised devices and revoke unknown access.",
      consequence: "Approving an unknown device can extend an attacker's access to the account.",
      followUpEvidence: [
        { key: "unknown-device", title: "Unknown device", detail: "Preserve the device label and alert details before removing access." },
        { key: "trusted-recovery", title: "Trusted recovery", detail: "Use the service's official security controls to revoke access and strengthen recovery settings." },
      ],
    },
  },
};

export function getAdventureBranch(challengeSlug: string, isCorrect: boolean): AdventureBranch | null {
  const branches = BRANCHES[challengeSlug];
  return branches ? (isCorrect ? branches.controlled : branches.exposed) : null;
}

export function getAdventureEvidence(challengeSlug: string, path: "controlled" | "exposed", evidenceKey: string) {
  const branches = BRANCHES[challengeSlug];
  if (!branches) return null;
  return branches[path].followUpEvidence.find((item) => item.key === evidenceKey) ?? null;
}
