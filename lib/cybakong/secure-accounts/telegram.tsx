import type { SecureAccountTopic } from "./types";

const sourceGuides = [
  {
    title: "Turn on two-step verification",
    summary:
      "Add an additional password so a login code alone is not enough to access your Telegram account.",
    steps: [
      <>
        Open <strong>Telegram</strong>.
      </>,
      <>
        Go to <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Privacy and Security</strong>.
      </>,
      <>
        Select <strong>Two-Step Verification</strong>.
      </>,
      <>
        Choose the option to <strong>set an additional password</strong>.
      </>,
      <>
        Create a strong password that you do not reuse on another important
        account.
      </>,
      <>
        Add a <strong>recovery email</strong> if Telegram offers or recommends
        the option during setup.
      </>,
      <>
        Complete the setup and store the password securely.
      </>,
    ],
    verify:
      "Return to Privacy and Security and confirm that Two-Step Verification is enabled.",
  },

  {
    title: "Set a strong Telegram passcode",
    summary:
      "A Telegram app passcode helps protect your conversations when someone has physical access to your unlocked device.",
    steps: [
      <>
        Open <strong>Telegram</strong>.
      </>,
      <>
        Go to <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Privacy and Security</strong>.
      </>,
      <>
        Find <strong>Passcode Lock</strong>.
      </>,
      <>
        Choose <strong>Enable Passcode</strong>.
      </>,
      <>
        Create a strong passcode that another person cannot easily guess.
      </>,
      <>
        Set an appropriate <strong>automatic lock</strong> period if Telegram
        provides the option.
      </>,
      <>
        Use the app's lock control whenever you leave your device unattended.
      </>,
    ],
    verify:
      "Lock Telegram and confirm that the app requires your configured passcode or supported device authentication before showing your chats.",
  },

  {
    title: "Review your active sessions",
    summary:
      "Telegram can remain signed in on multiple devices, so regularly review the devices that have access to your account.",
    steps: [
      <>
        Open <strong>Telegram</strong>.
      </>,
      <>
        Go to <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Devices</strong>.
      </>,
      <>
        Review the devices and sessions currently connected to your account.
      </>,
      <>
        Check the device names, locations and activity information shown.
      </>,
      <>
        If you recognize a device and still use it, no action may be
        necessary.
      </>,
      <>
        If you do not recognize a session, select it and choose
        <strong> Terminate Session</strong>.
      </>,
      <>
        If you are unsure about several sessions, use Telegram's available
        option to <strong>terminate other sessions</strong> after securing the
        account.
      </>,
    ],
    verify:
      "Return to Devices and confirm that the remaining sessions are devices you recognize and control.",
  },

  {
    title: "Set up a passkey when available",
    summary:
      "A Telegram passkey can provide another way to sign in using your device's PIN, fingerprint or face authentication.",
    steps: [
      <>
        Open <strong>Telegram</strong>.
      </>,
      <>
        Go to <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Privacy and Security</strong>.
      </>,
      <>
        Find <strong>Passkeys</strong>.
      </>,
      <>
        If the feature is available, choose the option to
        <strong> create or add a passkey</strong>.
      </>,
      <>
        Follow your device's <strong>PIN or biometric authentication</strong>
        instructions.
      </>,
      <>
        Review the passkey information Telegram displays, including the
        device associated with it.
      </>,
    ],
    verify:
      "Confirm that the passkey appears in Telegram's Passkeys section and that you recognize the device associated with it.",
  },

  {
    title: "Protect your Telegram recovery email",
    summary:
      "A recovery email can help you regain access to your two-step verification password, so the email account itself must be protected.",
    steps: [
      <>
        Open <strong>Telegram</strong>.
      </>,
      <>
        Go to <strong>Settings</strong> and then
        <strong> Privacy and Security</strong>.
      </>,
      <>
        Open <strong>Two-Step Verification</strong>.
      </>,
      <>
        Review the <strong>recovery email</strong> associated with the
        protection.
      </>,
      <>
        Confirm that the email address belongs to you.
      </>,
      <>
        Confirm that you can currently access the email account.
      </>,
      <>
        Protect that email account with a strong password and
        <strong> two-factor authentication</strong> where available.
      </>,
      <>
        Never give your recovery email password or verification code to
        someone claiming to help with Telegram.
      </>,
    ],
    verify:
      "Confirm that the recovery email belongs to you, is accessible and is itself protected against unauthorized access.",
  },

  {
    title: "Review who can see your phone number",
    summary:
      "Your phone number is closely connected to your Telegram identity, so control how widely it is visible.",
    steps: [
      <>
        Open <strong>Telegram</strong>.
      </>,
      <>
        Go to <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Privacy and Security</strong>.
      </>,
      <>
        Select <strong>Phone Number</strong>.
      </>,
      <>
        Review who can see your phone number.
      </>,
      <>
        Choose the privacy option that matches the level of exposure you are
        comfortable with.
      </>,
      <>
        Review the related setting for who can find you by your phone number.
      </>,
      <>
        Save or confirm the changes if Telegram asks you to do so.
      </>,
    ],
    verify:
      "Review the Phone Number privacy settings again and confirm that the selected audience matches what you intended.",
  },

  {
    title: "Control who can add you to groups and channels",
    summary:
      "Limiting who can add you to groups and channels can reduce unwanted contact and exposure to suspicious content.",
    steps: [
      <>
        Open <strong>Telegram</strong>.
      </>,
      <>
        Go to <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Privacy and Security</strong>.
      </>,
      <>
        Find <strong>Groups & Channels</strong>.
      </>,
      <>
        Review who can add you to groups and channels.
      </>,
      <>
        Choose the audience that gives you an appropriate level of control.
      </>,
      <>
        Review any available exceptions or additional privacy controls.
      </>,
    ],
    verify:
      "Confirm that the Groups & Channels privacy setting matches who you actually want to be able to add you.",
  },

  {
    title: "Protect sensitive conversations",
    summary:
      "For information that requires stronger privacy, Telegram provides Secret Chats with additional protections that ordinary cloud chats do not provide.",
    steps: [
      <>
        Identify conversations containing particularly
        <strong> sensitive information</strong>.
      </>,
      <>
        When appropriate, start a <strong>Secret Chat</strong> with the
        intended contact.
      </>,
      <>
        Confirm that you are using Telegram's official Secret Chat feature
        rather than assuming every ordinary chat has the same properties.
      </>,
      <>
        Consider using a <strong>self-destruct timer</strong> for information
        that should not remain available indefinitely.
      </>,
      <>
        Remember that physical access to an unlocked device can still expose
        information displayed on that device.
      </>,
      <>
        Keep your <strong>Telegram passcode</strong> and device lock enabled.
      </>,
    ],
    verify:
      "Before sharing highly sensitive information, confirm that you are using the appropriate Telegram privacy feature and that your device itself is protected.",
  },

  {
    title: "Be careful with Telegram login codes",
    summary:
      "Telegram login codes are security credentials. Anyone who obtains a legitimate login code may be able to continue an account-access attempt.",
    steps: [
      <>
        Never share a Telegram <strong>login code</strong> with another
        person.
      </>,
      <>
        Do not approve a login request that you did not initiate.
      </>,
      <>
        Remember that Telegram may deliver your account login code through the
        verified <strong>Telegram</strong> chat on another connected device.
      </>,
      <>
        Treat unexpected login codes as a reason to investigate rather than
        as something to forward to another person.
      </>,
      <>
        If you believe someone is trying to access your account, review
        <strong> Devices</strong> and enable or confirm
        <strong> Two-Step Verification</strong>.
      </>,
    ],
    verify:
      "If you receive an unexpected login code, confirm that you did not initiate the login and review your active sessions.",
  },

  {
    title: "Secure Telegram after a stolen phone",
    summary:
      "If your phone is stolen, protect the Telegram account immediately and prevent the old device from remaining an active session.",
    steps: [
      <>
        If you still have Telegram access on another device, open
        <strong> Settings → Privacy and Security</strong>.
      </>,
      <>
        Confirm or enable <strong>Two-Step Verification</strong>.
      </>,
      <>
        Open <strong>Devices</strong> or
        <strong> Privacy & Security → Active Sessions</strong>.
      </>,
      <>
        Find the session belonging to the stolen phone.
      </>,
      <>
        Choose <strong>Terminate Session</strong> for the stolen device.
      </>,
      <>
        Contact your mobile provider and ask them to <strong>block the old
        SIM</strong> and issue a replacement with your number.
      </>,
      <>
        Protect the replacement SIM and your phone with appropriate
        <strong> device security</strong>.
      </>,
      <>
        If you are changing your phone number, update your Telegram number
        through the legitimate <strong>Telegram settings</strong>.
      </>,
    ],
    verify:
      "Confirm that the stolen device no longer appears as an active Telegram session and that your phone number and account protections are under your control.",
  },

  {
    title: "Secure your account after suspicious activity",
    summary:
      "If you discover an unfamiliar device, unexpected login or other unusual activity, treat the account as potentially compromised.",
    steps: [
      <>
        Stop sending <strong>sensitive information</strong> while you
        investigate.
      </>,
      <>
        Open <strong>Settings → Privacy and Security</strong>.
      </>,
      <>
        Review <strong>Devices</strong> or
        <strong> Active Sessions</strong>.
      </>,
      <>
        Terminate unfamiliar or unauthorized sessions.
      </>,
      <>
        Check <strong>Two-Step Verification</strong>.
      </>,
      <>
        Review your <strong>recovery email</strong>.
      </>,
      <>
        Check your <strong>Passkeys</strong> if you use them.
      </>,
      <>
        Change your <strong>two-step verification password</strong> if you
        believe it may have been exposed.
      </>,
      <>
        Secure your mobile number and SIM if you suspect a phone or SIM
        compromise.
      </>,
      <>
        If you cannot safely regain control, use Telegram's official support
        and recovery guidance rather than giving your credentials to someone
        offering to help.
      </>,
    ],
    verify:
      "Do not return to normal account use until you have reviewed your sessions and confirmed that your account's authentication and recovery methods are under your control.",
  },
];

// Migrated directly from the general VBYT Secure Accounts guide.
export const telegramTopics: SecureAccountTopic[] = sourceGuides.map((guide, index) => ({
  ...guide,
  id: "telegram-" + String(index + 1).padStart(2, "0"),
}));
