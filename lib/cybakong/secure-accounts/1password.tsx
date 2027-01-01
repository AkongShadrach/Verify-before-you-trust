import type { SecureAccountTopic } from "./types";

const sourceGuides = [
  {
    title: "Protect your 1Password account password",
    summary:
      "Your 1Password account password protects access to your password vault. It should be strong, private and used only for 1Password.",
    steps: [
      <>
        Use a strong, memorable <strong>1Password account password</strong>.
      </>,
      <>
        Do not reuse it for your email, banking or social-media accounts.
      </>,
      <>
        Never send your account password to another person.
      </>,
      <>
        Do not store it in an ordinary message, note or email.
      </>,
      <>
        Be suspicious of anyone claiming to be 1Password Support and asking
        for your password.
      </>,
      <>
        If you believe the password has been exposed, change it as soon as
        possible.
      </>,
    ],
    verify:
      "Confirm that your 1Password account password is unique, private and not reused anywhere else.",
  },

  {
    title: "Protect your Secret Key",
    summary:
      "Your Secret Key works together with your 1Password account password to protect your account and encrypt your data. It is not the same thing as a backup code.",
    steps: [
      <>
        Treat your <strong>Secret Key</strong> as highly sensitive information.
      </>,
      <>
        Never post it online or send it to another person unnecessarily.
      </>,
      <>
        Do not confuse your Secret Key with your account password.
      </>,
      <>
        Do not assume 1Password can simply reset or recover a lost Secret Key.
      </>,
      <>
        Make sure you know where your Secret Key is stored.
      </>,
      <>
        Keep a current copy of your <strong>Emergency Kit</strong>.
      </>,
    ],
    verify:
      "Confirm that you can locate your Secret Key without exposing it to anyone else.",
  },

  {
    title: "Save your Emergency Kit",
    summary:
      "The 1Password Emergency Kit contains the information you may need to regain access to your account, including your Secret Key and a place for your account password.",
    steps: [
      <>
        Sign in to your <strong>1Password account</strong>.
      </>,
      <>
        Open your account management area.
      </>,
      <>
        Select the option to <strong>Save Emergency Kit</strong>.
      </>,
      <>
        Keep a printed copy somewhere physically secure.
      </>,
      <>
        Consider keeping a secure digital copy where you can access it during
        an emergency.
      </>,
      <>
        Never leave the Emergency Kit publicly accessible.
      </>,
    ],
    verify:
      "Confirm that you have a safe Emergency Kit and that another person cannot casually access it.",
  },

  {
    title: "Turn on two-factor authentication",
    summary:
      "Two-factor authentication adds another authentication layer to your 1Password account. 1Password currently supports authenticator apps and security keys.",
    steps: [
      <>
        Sign in to <strong>1Password.com</strong>.
      </>,
      <>
        Select your name in the top-right corner.
      </>,
      <>
        Select <strong>Manage Account</strong>.
      </>,
      <>
        Open <strong>More Actions → Manage Two-Factor Authentication</strong>.
      </>,
      <>
        Choose <strong>Set Up App</strong> if you are using an authenticator
        app.
      </>,
      <>
        Complete the verification process and safely store the backup
        information provided during setup.
      </>,
    ],
    verify:
      "Confirm that two-factor authentication is enabled and that you have a safe recovery method before signing out.",
  },

  {
    title: "Consider a security key",
    summary:
      "A hardware security key such as a compatible FIDO security key can provide a strong second factor for your 1Password account.",
    steps: [
      <>
        Obtain a compatible <strong>FIDO security key</strong>.
      </>,
      <>
        Sign in to <strong>1Password.com</strong>.
      </>,
      <>
        Open <strong>Manage Account</strong>.
      </>,
      <>
        Go to <strong>More Actions → Manage Two-Factor Authentication</strong>.
      </>,
      <>
        Select <strong>Add a Security Key</strong>.
      </>,
      <>
        Register the key and give it a recognizable name.
      </>,
      <>
        Keep a second security key in a secure location if practical.
      </>,
    ],
    verify:
      "Confirm that your security key works before relying on it as your primary second factor.",
  },

  {
    title: "Do not store 1Password's own 2FA code inside 1Password",
    summary:
      "1Password itself recommends using a different authenticator for the authentication code protecting your 1Password account.",
    steps: [
      <>
        Use a separate <strong>authenticator app</strong> for your 1Password
        account's authentication code.
      </>,
      <>
        Do not put the authentication code for your 1Password account into
        the same 1Password vault you are trying to protect.
      </>,
      <>
        Keep your authenticator backup information secure.
      </>,
      <>
        Make sure you have a recovery plan before losing access to your
        authenticator device.
      </>,
    ],
    verify:
      "Confirm that your 1Password account's second factor does not depend entirely on the same vault you are trying to protect.",
  },

  {
    title: "Protect your recovery information",
    summary:
      "Recovery information can restore access when normal sign-in fails. It must therefore be protected almost as carefully as the account itself.",
    steps: [
      <>
        Keep recovery information somewhere <strong>secure and private</strong>.
      </>,
      <>
        Do not send recovery information through social media or ordinary
        chat.
      </>,
      <>
        Do not give recovery information to an unexpected caller.
      </>,
      <>
        Make sure your recovery email account is itself protected.
      </>,
      <>
        Review your recovery arrangements periodically.
      </>,
    ],
    verify:
      "Confirm that your recovery method is available to you but not easily available to an attacker.",
  },

  {
    title: "Generate a recovery code when appropriate",
    summary:
      "1Password currently provides recovery codes that can be used to regain access when you cannot use your normal account credentials.",
    steps: [
      <>
        Sign in to <strong>1Password.com</strong>.
      </>,
      <>
        Open the account recovery options.
      </>,
      <>
        Generate a <strong>recovery code</strong> if the feature is available
        for your account.
      </>,
      <>
        Store the recovery code securely.
      </>,
      <>
        Do not keep the recovery code in an exposed text file or public cloud
        folder.
      </>,
      <>
        Treat it as sensitive recovery information.
      </>,
    ],
    verify:
      "Confirm that your recovery code is stored securely and that you know where to find it if an emergency occurs.",
  },

  {
    title: "Review authorized devices",
    summary:
      "A password manager contains the keys to many other accounts. Knowing which devices have access to it is therefore essential.",
    steps: [
      <>
        Sign in to your <strong>1Password account</strong>.
      </>,
      <>
        Review the computers and mobile devices associated with the account.
      </>,
      <>
        Identify devices you no longer own or recognize.
      </>,
      <>
        Remove or deauthorize devices that should no longer have access.
      </>,
      <>
        Pay particular attention after selling, giving away or losing a
        device.
      </>,
    ],
    verify:
      "Confirm that every device with access to your 1Password account is one you recognize and still control.",
  },

  {
    title: "Secure the 1Password browser extension",
    summary:
      "The browser extension can access and fill credentials, so your browser and extension environment are part of your security boundary.",
    steps: [
      <>
        Install the 1Password extension only from an
        <strong> official browser store or 1Password source</strong>.
      </>,
      <>
        Keep your browser updated.
      </>,
      <>
        Keep 1Password updated.
      </>,
      <>
        Be cautious when approving unexpected browser-extension prompts.
      </>,
      <>
        Lock 1Password when you are finished using a shared computer.
      </>,
    ],
    verify:
      "Confirm that your browser, 1Password extension and computer are all under your control.",
  },

  {
    title: "Protect shared vault items",
    summary:
      "Sharing a password with another person should not mean sharing your entire password vault.",
    steps: [
      <>
        Share only the <strong>specific item</strong> that another person
        actually needs.
      </>,
      <>
        Avoid putting unrelated credentials into a shared location.
      </>,
      <>
        Review who has access to shared vaults.
      </>,
      <>
        Remove access when a person no longer needs it.
      </>,
      <>
        Change credentials when appropriate after access has been revoked.
      </>,
    ],
    verify:
      "Confirm that each shared item is visible only to people who genuinely need access.",
  },

  {
    title: "Use 1Password to protect other accounts",
    summary:
      "A password manager is most useful when it helps you create unique credentials instead of encouraging password reuse.",
    steps: [
      <>
        Generate a different password for every important account.
      </>,
      <>
        Store the credentials in the correct 1Password vault.
      </>,
      <>
        Enable two-factor authentication on important services.
      </>,
      <>
        Store recovery information for those services where appropriate.
      </>,
      <>
        Review old or reused passwords periodically.
      </>,
    ],
    verify:
      "Confirm that your most important accounts no longer depend on one reused password.",
  },

  {
    title: "Be careful with one-time passwords",
    summary:
      "1Password can store one-time passwords for other services, but the authentication method protecting your own 1Password account should be kept separate.",
    steps: [
      <>
        Use 1Password to store OTPs for other services when appropriate.
      </>,
      <>
        Follow the security requirements of the service you are protecting.
      </>,
      <>
        For the 1Password account itself, use a separate authenticator app or
        compatible security key.
      </>,
      <>
        Never disclose a one-time password to an unexpected caller.
      </>,
    ],
    verify:
      "Confirm that you have not accidentally created a circular security setup around your 1Password account.",
  },

  {
    title: "If your device is lost or stolen",
    summary:
      "Losing a device containing 1Password does not automatically mean losing your vault, but you should immediately protect the account and the device.",
    steps: [
      <>
        Use your device manufacturer's <strong>Find My Device</strong> or
        remote-lock/erase feature where available.
      </>,
      <>
        Sign in to <strong>1Password.com</strong> from a trusted device.
      </>,
      <>
        Regenerate your <strong>Secret Key</strong> when appropriate.
      </>,
      <>
        Save your new <strong>Emergency Kit</strong>.
      </>,
      <>
        Deauthorize the lost or stolen device.
      </>,
      <>
        Review your account and other sensitive credentials for suspicious
        activity.
      </>,
    ],
    verify:
      "Confirm that the lost device can no longer be used as a trusted route into your 1Password account.",
  },

  {
    title: "If you forgot your account password",
    summary:
      "Do not assume that losing your 1Password account password is the same as losing your Secret Key. Use the official recovery process available for your account type.",
    steps: [
      <>
        Stop trying random passwords repeatedly.
      </>,
      <>
        Locate your <strong>Emergency Kit</strong> if you have one.
      </>,
      <>
        Check whether your account has an available
        <strong> recovery method</strong>.
      </>,
      <>
        Use only the official <strong>1Password recovery process</strong>.
      </>,
      <>
        If you are part of a family or team account, check whether an
        authorized organizer or administrator can help with account recovery.
      </>,
    ],
    verify:
      "Confirm that you are using 1Password's official recovery process rather than a third-party 'account recovery' service.",
  },

  {
    title: "If you believe your 1Password account is compromised",
    summary:
      "A suspected compromise should be treated seriously because a password manager may contain credentials for banking, email, social media and other critical services.",
    steps: [
      <>
        Stop using the suspected compromised device for sensitive account
        changes if possible.
      </>,
      <>
        Sign in from a <strong>trusted device</strong>.
      </>,
      <>
        Change your 1Password account password if appropriate.
      </>,
      <>
        Regenerate your <strong>Secret Key</strong> when appropriate.
      </>,
      <>
        Deauthorize devices you do not recognize.
      </>,
      <>
        Review your 1Password account and vault activity for anything
        suspicious.
      </>,
      <>
        Change the passwords of your most important accounts, starting with
        <strong> email, banking and identity accounts</strong>.
      </>,
    ],
    verify:
      "Confirm that the 1Password account has been secured and that your highest-value accounts have also been reviewed.",
  },
];

// Migrated directly from the general VBYT Secure Accounts guide.
export const onePasswordTopics: SecureAccountTopic[] = sourceGuides.map((guide, index) => ({
  ...guide,
  id: "1password-" + String(index + 1).padStart(2, "0"),
}));
