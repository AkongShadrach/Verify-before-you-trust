import type { SecureAccountTopic } from "./types";

export const yahooGuides = [
  {
    title: "Turn on 2-step verification",
    summary:
      "Add another layer of protection so a stolen Yahoo password is less likely to be enough to access your account.",
    steps: [
      <>
        Sign in to your <strong>Yahoo account</strong>.
      </>,
      <>
        Open the <strong>Yahoo Account Security</strong> page.
      </>,
      <>
        Find <strong>Ways of signing in</strong>.
      </>,
      <>
        Select <strong>2-step verification</strong>.
      </>,
      <>
        Choose an available verification method, such as a
        <strong> phone, authenticator app or other supported method</strong>.
      </>,
      <>
        Follow Yahoo's instructions to complete the
        <strong> verification setup</strong>.
      </>,
      <>
        Complete the verification test if Yahoo asks you to confirm the new
        method.
      </>,
      <>
        Return to <strong>Account Security</strong> and confirm that
        <strong> 2-step verification</strong> is active.
      </>,
    ],
    verify:
      "Confirm that 2-step verification is shown as enabled before relying on it to protect new sign-ins.",
  },

  {
    title: "Keep your recovery information current",
    summary:
      "Your recovery phone number and alternate email can help you regain access when you forget your password or cannot sign in.",
    steps: [
      <>
        Open your Yahoo <strong>Account Security</strong> page.
      </>,
      <>
        Review the <strong>recovery information</strong> associated with your
        account.
      </>,
      <>
        Check the <strong>recovery phone number</strong>.
      </>,
      <>
        Check the <strong>alternate or recovery email address</strong>.
      </>,
      <>
        Make sure each recovery method belongs to you and is currently
        accessible.
      </>,
      <>
        Replace information you no longer control using Yahoo's available
        account settings.
      </>,
      <>
        Never add a recovery method because an unknown person tells you to.
      </>,
    ],
    verify:
      "Confirm that every recovery method belongs to you and that you can access it right now.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Yahoo password protects access to your email and other Yahoo services, so it should not be reused on other important accounts.",
    steps: [
      <>
        Open your Yahoo <strong>Account Security</strong> page.
      </>,
      <>
        Under <strong>Ways of signing in</strong>, find the
        <strong> Password</strong> option.
      </>,
      <>
        Choose the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use anywhere else.
      </>,
      <>
        Avoid passwords based on easily guessed
        <strong> personal information</strong>.
      </>,
      <>
        Store the password securely, preferably in a reputable
        <strong> password manager</strong>.
      </>,
      <>
        Never give your Yahoo <strong>password</strong> to someone claiming to
        be Yahoo support.
      </>,
    ],
    verify:
      "Confirm that the new password has been accepted and that you can sign in normally using it.",
  },

  {
    title: "Review current sign-ins",
    summary:
      "Review the devices currently signed in to your Yahoo account and remove access you do not recognize.",
    steps: [
      <>
        Open the <strong>Yahoo Account Security</strong> page.
      </>,
      <>
        Find the <strong>Current sign-ins</strong> section.
      </>,
      <>
        Review the devices currently signed in to your account.
      </>,
      <>
        Check the device information and activity shown for each session.
      </>,
      <>
        Investigate any device or session that you do not recognize.
      </>,
      <>
        If a device is old, unused or definitely not yours, select it and
        choose <strong>Sign out</strong>.
      </>,
      <>
        If you discover suspicious activity, change your
        <strong> password</strong> and review your other security settings.
      </>,
    ],
    verify:
      "Review Current sign-ins again and confirm that the remaining devices are ones you recognize and control.",
  },

  {
    title: "Review recent account activity",
    summary:
      "Yahoo records important security changes and activity so you can investigate changes you did not make.",
    steps: [
      <>
        Open your Yahoo <strong>Account Security</strong> page.
      </>,
      <>
        Find <strong>Recent account activity</strong>.
      </>,
      <>
        Review the recent changes and security events shown.
      </>,
      <>
        Look for changes involving your
        <strong> password, phone number, email address or sign-in activity</strong>.
      </>,
      <>
        Pay particular attention to changes you do not remember making.
      </>,
      <>
        If an activity was not yours, follow Yahoo's available security
        instructions.
      </>,
      <>
        If necessary, change your <strong>password</strong> and review your
        recovery information.
      </>,
    ],
    verify:
      "You should be able to recognize the important recent security activity associated with your account.",
  },

  {
    title: "Review connected apps and services",
    summary:
      "Third-party applications can connect to Yahoo through account permissions or app passwords. Remove access you no longer need.",
    steps: [
      <>
        Open your Yahoo <strong>Account Security</strong> page.
      </>,
      <>
        Find <strong>External connections</strong>.
      </>,
      <>
        Review the applications and services connected to your account.
      </>,
      <>
        Identify anything you no longer use or do not recognize.
      </>,
      <>
        Review the access method used by each connected service.
      </>,
      <>
        If an application uses an <strong>app password</strong> and you no
        longer need it, remove that app password.
      </>,
      <>
        Do not approve or maintain access simply because an application asks
        you to do so urgently.
      </>,
    ],
    verify:
      "Review External connections again and confirm that only services you recognize and still need remain connected.",
  },

  {
    title: "Protect app passwords",
    summary:
      "Some third-party applications may use Yahoo app passwords instead of your normal Yahoo password. Treat them as sensitive credentials.",
    steps: [
      <>
        Open your Yahoo <strong>Account Security</strong> page.
      </>,
      <>
        Find the section for <strong>External connections</strong> or
        <strong> app passwords</strong>.
      </>,
      <>
        Review the app passwords currently associated with your account.
      </>,
      <>
        Identify app passwords belonging to applications you no longer use.
      </>,
      <>
        Remove an unnecessary app password using Yahoo's
        <strong> delete or remove</strong> option.
      </>,
      <>
        If you see an app password you do not recognize, treat it as
        <strong> suspicious</strong>.
      </>,
      <>
        Change your main <strong>Yahoo password</strong> if you believe
        someone else may have accessed the account.
      </>,
    ],
    verify:
      "Confirm that every remaining app password belongs to an application you recognize and still use.",
  },

  {
    title: "Consider a passkey when available",
    summary:
      "Passkeys can provide passwordless sign-in using authentication built into your device, such as a fingerprint, face recognition or device unlock code.",
    steps: [
      <>
        Open your Yahoo <strong>Account Security</strong> page.
      </>,
      <>
        Look under <strong>Ways of signing in</strong> for
        <strong> passkey</strong> options.
      </>,
      <>
        If passkeys are available for your account and device, choose the
        option to <strong>add a passkey</strong>.
      </>,
      <>
        Follow Yahoo's instructions and complete the device's
        <strong> biometric or device-unlock verification</strong>.
      </>,
      <>
        Give the passkey a recognizable name if Yahoo asks you to identify the
        device.
      </>,
      <>
        Keep the device itself protected with a strong
        <strong> screen lock</strong>.
      </>,
    ],
    verify:
      "Confirm that the passkey appears as an active sign-in method and that you recognize the device associated with it.",
  },

  {
    title: "Review important Yahoo Mail settings",
    summary:
      "An attacker who gains access to your mailbox may change forwarding, filters or other mail settings to hide messages or redirect information.",
    steps: [
      <>
        Open <strong>Yahoo Mail</strong> and review your mail settings.
      </>,
      <>
        Check for unfamiliar <strong>email filters</strong>.
      </>,
      <>
        Check your <strong>forwarding or auto-forwarding</strong> settings.
      </>,
      <>
        Review the <strong>reply-to address</strong> and send-only addresses
        where available.
      </>,
      <>
        Check your <strong>vacation response</strong> or automatic replies.
      </>,
      <>
        Review your <strong>email signature</strong> and sending information.
      </>,
      <>
        If you find a setting you did not create, remove or correct it.
      </>,
      <>
        If several settings were changed without your knowledge, treat the
        account as potentially <strong>compromised</strong>.
      </>,
    ],
    verify:
      "Confirm that your important Yahoo Mail settings match the way you intentionally configured the account.",
  },

  {
    title: "Be careful with Yahoo verification requests",
    summary:
      "Verification codes and account-approval requests are security controls. Someone who obtains them may be able to bypass other protections.",
    steps: [
      <>
        Never give your Yahoo <strong>verification code</strong> to another
        person.
      </>,
      <>
        Do not approve a sign-in or verification request that you did not
        initiate.
      </>,
      <>
        Be suspicious of messages asking you to provide a
        <strong> code, password or recovery information</strong>.
      </>,
      <>
        Do not trust a message simply because it uses Yahoo branding or your
        name.
      </>,
      <>
        Open Yahoo directly through a <strong>trusted route</strong> when you
        need to check your account.
      </>,
      <>
        Remember that Yahoo says it will not ask for your password through
        <strong> email or phone calls</strong>.
      </>,
    ],
    verify:
      "Before approving a verification request or sharing information, confirm that you personally initiated the sign-in or account action.",
  },

  {
    title: "Secure your account after suspicious activity",
    summary:
      "If you discover an unfamiliar sign-in, changed recovery information, unknown app connection or altered mail setting, treat the account as potentially compromised.",
    steps: [
      <>
        Stop sending <strong>sensitive information</strong> while you
        investigate.
      </>,
      <>
        Open the Yahoo <strong>Account Security</strong> page directly.
      </>,
      <>
        Review <strong>Current sign-ins</strong>.
      </>,
      <>
        Review <strong>Recent account activity</strong>.
      </>,
      <>
        Review your <strong>recovery information</strong>.
      </>,
      <>
        Review <strong>External connections</strong> and remove anything
        unfamiliar.
      </>,
      <>
        Delete unfamiliar <strong>app passwords</strong>.
      </>,
      <>
        Change your <strong>Yahoo password</strong> if you believe it may have
        been exposed.
      </>,
      <>
        Check Yahoo Mail for changed <strong>forwarding, filters or other mail
        settings</strong>.
      </>,
      <>
        If you cannot regain secure access, use Yahoo's official
        <strong> Sign-in Helper</strong>.
      </>,
    ],
    verify:
      "Do not return to normal account use until you have reviewed the suspicious activity and confirmed that your account, recovery methods and connected services are under your control.",
  },
];

export const yahooTopics = yahooGuides.map((topic, index) => ({ ...topic, id: `yahoo-${index + 1}` })) as SecureAccountTopic[];
