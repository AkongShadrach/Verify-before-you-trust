import type { SecureAccountTopic } from "./types";

export const bitwardenGuides = [
  {
    title: "Protect your Bitwarden master password",
    summary:
      "Your master password is the primary credential protecting your Bitwarden vault. Bitwarden cannot retrieve or reset it for you.",
    steps: [
      <>
        Create a <strong>long, strong and memorable master password</strong>.
      </>,
      <>
        Never reuse your Bitwarden master password for another account.
      </>,
      <>
        Do not share your master password with another person.
      </>,
      <>
        Avoid storing the master password in ordinary messages, email or
        unprotected notes.
      </>,
      <>
        Consider creating a secure <strong>master password hint</strong>.
      </>,
      <>
        Make sure you have a recovery plan before enabling additional
        authentication methods.
      </>,
    ],
    verify:
      "Confirm that your master password is unique, memorable and known only to you.",
  },

  {
    title: "Turn on two-step login",
    summary:
      "Bitwarden supports several two-step login methods. Adding a second authentication factor significantly strengthens the account beyond the master password alone.",
    steps: [
      <>
        Sign in to the <strong>Bitwarden web vault</strong>.
      </>,
      <>
        Open <strong>Settings → Security → Two-step login</strong>.
      </>,
      <>
        Review the available authentication methods.
      </>,
      <>
        Choose an appropriate method such as an
        <strong> authenticator app, passkey or security key</strong>.
      </>,
      <>
        Complete the setup and test the method.
      </>,
      <>
        Retrieve your <strong>Bitwarden recovery code immediately</strong>.
      </>,
    ],
    verify:
      "Confirm that two-step login works and that your recovery code is safely stored before relying on it.",
  },

  {
    title: "Save your Bitwarden recovery code",
    summary:
      "The recovery code can help you regain access if you lose your two-step login device. Bitwarden recommends retrieving it immediately after enabling two-step login.",
    steps: [
      <>
        Sign in to the <strong>Bitwarden web vault</strong>.
      </>,
      <>
        Open <strong>Settings → Security → Two-step login</strong>.
      </>,
      <>
        Select the option to <strong>view your recovery code</strong>.
      </>,
      <>
        Enter your master password when prompted.
      </>,
      <>
        Store the recovery code somewhere <strong>secure and private</strong>.
      </>,
      <>
        If you use the recovery code, obtain a new one afterward because the
        code changes when used.
      </>,
    ],
    verify:
      "Confirm that your recovery code is available to you without being exposed to someone else.",
  },

  {
    title: "Use an authenticator app",
    summary:
      "Bitwarden supports third-party authenticator apps for two-step login. This provides a separate authentication factor from your master password.",
    steps: [
      <>
        Open <strong>Settings → Security → Two-step login</strong>.
      </>,
      <>
        Locate the <strong>Authenticator App</strong> option.
      </>,
      <>
        Select <strong>Manage</strong>.
      </>,
      <>
        Scan the QR code using your authenticator app.
      </>,
      <>
        Enter the verification code shown by the authenticator.
      </>,
      <>
        Save your Bitwarden recovery code before leaving the setup process.
      </>,
    ],
    verify:
      "Sign out and test the authenticator method before assuming it is correctly configured.",
  },

  {
    title: "Consider a security key or passkey",
    summary:
      "Bitwarden supports strong two-step login options including security keys and passkeys on supported devices.",
    steps: [
      <>
        Use a compatible <strong>security key or passkey</strong>.
      </>,
      <>
        Open Bitwarden's <strong>Two-step login</strong> settings.
      </>,
      <>
        Select the appropriate authentication method.
      </>,
      <>
        Register the security key or passkey.
      </>,
      <>
        Give registered security keys recognizable names where available.
      </>,
      <>
        Keep a backup authentication method or recovery code available.
      </>,
    ],
    verify:
      "Confirm that your registered security key or passkey works before depending on it as your only second factor.",
  },

  {
    title: "Do not lose your second factor",
    summary:
      "Losing your authenticator phone, security key or other second factor can lock you out of Bitwarden if you have not prepared a recovery method.",
    steps: [
      <>
        Keep your <strong>recovery code</strong> somewhere safe.
      </>,
      <>
        Consider registering more than one compatible authentication method.
      </>,
      <>
        Keep a backup security key in a secure physical location if practical.
      </>,
      <>
        Do not keep your only recovery method on the same lost or stolen
        device.
      </>,
      <>
        Test your recovery arrangements before an emergency occurs.
      </>,
    ],
    verify:
      "Ask yourself: if my phone disappeared today, could I still access my Bitwarden vault?",
  },

  {
    title: "Protect your email account",
    summary:
      "Your Bitwarden email address can be involved in account verification and recovery-related activity, so it must be protected independently.",
    steps: [
      <>
        Use a strong and unique password for your email account.
      </>,
      <>
        Enable <strong>two-factor authentication</strong> on the email
        account.
      </>,
      <>
        Protect the recovery methods for your email account.
      </>,
      <>
        Watch for unexpected Bitwarden verification emails.
      </>,
      <>
        Never give an email verification code to an unexpected caller.
      </>,
    ],
    verify:
      "Confirm that someone who compromises your email would not automatically gain easy access to your Bitwarden recovery path.",
  },

  {
    title: "Review Bitwarden's new-device protection",
    summary:
      "Bitwarden provides additional verification for new devices when users are not using two-step login. Understand how your account behaves when a new device signs in.",
    steps: [
      <>
        Keep access to the email account associated with Bitwarden.
      </>,
      <>
        Be alert when a new-device verification email arrives unexpectedly.
      </>,
      <>
        Do not approve a new-device login that you did not initiate.
      </>,
      <>
        If you see an unexpected login attempt, secure your Bitwarden account
        immediately.
      </>,
      <>
        Prefer dedicated two-step login if you want stronger protection than
        email-based new-device verification alone.
      </>,
    ],
    verify:
      "Confirm that you would recognize an unexpected Bitwarden new-device verification request.",
  },

  {
    title: "Secure your Bitwarden browser extension",
    summary:
      "The Bitwarden browser extension can unlock and autofill sensitive credentials, making browser security part of your password-manager security.",
    steps: [
      <>
        Install Bitwarden only from an <strong>official source</strong>.
      </>,
      <>
        Keep your browser updated.
      </>,
      <>
        Keep the Bitwarden extension updated.
      </>,
      <>
        Lock the Bitwarden extension when you finish using a shared computer.
      </>,
      <>
        Never approve an unexpected browser prompt involving your vault.
      </>,
    ],
    verify:
      "Confirm that the browser and Bitwarden extension are installed on a device you control.",
  },

  {
    title: "Use vault timeout and locking",
    summary:
      "A password manager should not remain unnecessarily unlocked, particularly on a shared or portable device.",
    steps: [
      <>
        Open Bitwarden's <strong>vault timeout</strong> settings.
      </>,
      <>
        Choose a timeout appropriate for the device.
      </>,
      <>
        Prefer stricter locking on shared or portable computers.
      </>,
      <>
        Use biometric or PIN unlock only on a device that is itself securely
        protected.
      </>,
      <>
        Lock the vault manually whenever you step away from a shared device.
      </>,
    ],
    verify:
      "Confirm that an unattended device cannot leave your entire password vault exposed indefinitely.",
  },

  {
    title: "Review your vault regularly",
    summary:
      "A password manager becomes more valuable when it is kept clean, current and free of unnecessary credentials.",
    steps: [
      <>
        Review saved logins periodically.
      </>,
      <>
        Remove accounts you no longer use where appropriate.
      </>,
      <>
        Update old passwords after security incidents.
      </>,
      <>
        Look for <strong>reused or weak passwords</strong>.
      </>,
      <>
        Keep recovery information current.
      </>,
      <>
        Use Bitwarden's available security and data-breach reports where
        appropriate.
      </>,
    ],
    verify:
      "Confirm that your important credentials are current and that old or unnecessary access has been removed.",
  },

  {
    title: "Back up your vault safely",
    summary:
      "Bitwarden provides export options, including encrypted exports. Backups can help with recovery, but an exported vault is highly sensitive.",
    steps: [
      <>
        Review Bitwarden's <strong>export</strong> options.
      </>,
      <>
        Prefer an <strong>encrypted export</strong> when appropriate.
      </>,
      <>
        Store the backup in a secure location.
      </>,
      <>
        Do not leave an unencrypted vault export sitting in your Downloads
        folder.
      </>,
      <>
        Delete temporary unencrypted files after you have securely transferred
        or imported the information.
      </>,
    ],
    verify:
      "Confirm that a Bitwarden backup cannot be casually opened by someone who gains access to your computer.",
  },

  {
    title: "Set up Emergency Access",
    summary:
      "Eligible Bitwarden users can designate a trusted emergency contact who may request access to their vault during an emergency.",
    steps: [
      <>
        Open the Bitwarden web vault.
      </>,
      <>
        Go to <strong>Settings → Emergency access</strong>.
      </>,
      <>
        Add a person you genuinely trust as an
        <strong> emergency contact</strong>.
      </>,
      <>
        Choose the appropriate access level, such as
        <strong> View</strong> or <strong> Takeover</strong>, where available.
      </>,
      <>
        Agree on what should happen in a genuine emergency.
      </>,
      <>
        Review the arrangement periodically and remove contacts who should no
        longer have access.
      </>,
    ],
    verify:
      "Confirm that the person you selected is someone you would genuinely trust with access to your password vault.",
  },

  {
    title: "Understand View vs Takeover access",
    summary:
      "Bitwarden Emergency Access can provide different levels of access. Takeover access can allow the emergency contact to change the account's master password.",
    steps: [
      <>
        Choose <strong>View</strong> when limited vault visibility is the
        appropriate emergency arrangement.
      </>,
      <>
        Choose <strong>Takeover</strong> only when you understand the
        consequences.
      </>,
      <>
        Discuss the arrangement with your trusted contact before an emergency.
      </>,
      <>
        Review the configured waiting period.
      </>,
      <>
        Remove the emergency contact if circumstances change.
      </>,
    ],
    verify:
      "Confirm that your emergency contact's access level matches exactly what you intend them to receive.",
  },

  {
    title: "If you forget your master password",
    summary:
      "Bitwarden uses zero-knowledge encryption and cannot retrieve or reset your master password. Recovery therefore needs to be planned before the password is forgotten.",
    steps: [
      <>
        Confirm that you are using the correct <strong>Bitwarden server
        region</strong>.
      </>,
      <>
        Try another Bitwarden application or device where you may still be
        signed in.
      </>,
      <>
        Check whether you created a <strong>master password hint</strong>.
      </>,
      <>
        If configured, use <strong>Emergency Access</strong>.
      </>,
      <>
        If you are a member of an organization with account recovery enabled,
        contact the appropriate administrator.
      </>,
      <>
        Use only Bitwarden's official recovery options.
      </>,
    ],
    verify:
      "Do not pay an unknown person claiming they can 'reset' your Bitwarden master password.",
  },

  {
    title: "If you lose your two-step login device",
    summary:
      "Bitwarden's recovery code can help you regain access when you still know your master password but have lost the device used for two-step login.",
    steps: [
      <>
        Use your <strong>Bitwarden recovery code</strong> if you have it.
      </>,
      <>
        Sign in using your master password and follow the official recovery
        process.
      </>,
      <>
        Set up a new two-step login method.
      </>,
      <>
        Generate and safely store a <strong>new recovery code</strong>.
      </>,
      <>
        Review your account for any other security changes.
      </>,
    ],
    verify:
      "Confirm that your new second factor works and that a new recovery code has been stored safely.",
  },

  {
    title: "If your account may be compromised",
    summary:
      "Because Bitwarden may contain credentials for banking, email and other critical services, a suspected compromise should trigger a wider security review.",
    steps: [
      <>
        Move to a <strong>trusted device</strong> if the original device may
        be compromised.
      </>,
      <>
        Change your Bitwarden <strong>master password</strong> if you still
        have secure access.
      </>,
      <>
        Review and remove unrecognized devices or sessions where appropriate.
      </>,
      <>
        Review your two-step login methods.
      </>,
      <>
        Generate a new recovery code if appropriate.
      </>,
      <>
        Change passwords for your highest-value accounts, beginning with
        <strong> email, banking and identity accounts</strong>.
      </>,
      <>
        Review your vault for suspicious changes or newly added credentials.
      </>,
    ],
    verify:
      "Confirm that Bitwarden itself is secure and that the credentials stored inside it have been reviewed.",
  },
];

export const bitwardenTopics = bitwardenGuides.map((topic, index) => ({ ...topic, id: `bitwarden-${index+1}` })) as SecureAccountTopic[];
