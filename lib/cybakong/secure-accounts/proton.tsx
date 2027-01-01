import type { SecureAccountTopic } from "./types";

export const protonGuides = [
  {
    title: "Turn on two-factor authentication",
    summary:
      "Add another layer of protection so a stolen Proton password is less likely to be enough to access your account.",
    steps: [
      <>
        Sign in to your <strong>Proton Account</strong>.
      </>,
      <>
        Open <strong>Settings</strong> and then select
        <strong> All settings</strong>.
      </>,
      <>
        Select <strong>Account and password</strong> from the sidebar.
      </>,
      <>
        Scroll to <strong>Two-factor authentication</strong>.
      </>,
      <>
        Turn on <strong>Authenticator app</strong> 2FA if you want to use an
        authenticator app.
      </>,
      <>
        Follow Proton's instructions to pair your
        <strong> authenticator app</strong>.
      </>,
      <>
        Enter the verification code from the authenticator app when Proton
        asks you to confirm the setup.
      </>,
      <>
        Save the <strong>2FA recovery codes</strong> Proton provides and store
        them somewhere secure.
      </>,
    ],
    verify:
      "Return to Two-factor authentication and confirm that your authenticator app protection is enabled.",
  },

  {
    title: "Add a security key when appropriate",
    summary:
      "A physical U2F or FIDO2 security key provides strong protection against phishing and can be used as a second factor when signing in.",
    steps: [
      <>
        Open your Proton Account <strong>Settings</strong> and select
        <strong> All settings</strong>.
      </>,
      <>
        Select <strong>Account and password</strong>.
      </>,
      <>
        Scroll to <strong>Two-factor authentication</strong>.
      </>,
      <>
        Turn on the <strong>Security Key</strong> option.
      </>,
      <>
        Insert or connect your compatible <strong>U2F or FIDO2 security
        key</strong>.
      </>,
      <>
        Follow the browser's instructions and touch or activate the security
        key when prompted.
      </>,
      <>
        Give the key a recognizable name so you know which physical key it is.
      </>,
      <>
        If appropriate, add a second security key so losing one key does not
        automatically leave you without this authentication method.
      </>,
    ],
    verify:
      "Confirm that your security key appears under the registered security keys in your Proton Account.",
  },

  {
    title: "Protect your recovery phrase",
    summary:
      "Proton's recovery phrase can reset your password and recover access to encrypted account data, making it one of the most important secrets associated with your account.",
    steps: [
      <>
        Open your Proton Account <strong>Settings</strong>.
      </>,
      <>
        Select <strong>Recovery</strong> from the sidebar.
      </>,
      <>
        Look for the <strong>Recovery phrase</strong> option.
      </>,
      <>
        Enable or generate the <strong>12-word recovery phrase</strong> if
        Proton shows it as unavailable.
      </>,
      <>
        Write it down or store it using a secure method recommended for
        protecting highly sensitive recovery information.
      </>,
      <>
        Keep the recovery phrase separate from your normal password.
      </>,
      <>
        Never send the recovery phrase through email, WhatsApp, social media or
        an unsolicited support conversation.
      </>,
      <>
        Never enter the recovery phrase into a website unless you have
        independently verified that you are using Proton's legitimate account
        recovery process.
      </>,
    ],
    verify:
      "Confirm that your current recovery phrase is stored securely and that nobody else has access to it.",
  },

  {
    title: "Set up additional recovery methods",
    summary:
      "Proton recommends using multiple recovery methods because different methods can serve different recovery purposes.",
    steps: [
      <>
        Open your Proton Account <strong>Settings</strong>.
      </>,
      <>
        Select <strong>Recovery</strong> from the sidebar.
      </>,
      <>
        Review the <strong>account safety review</strong> shown for your
        account.
      </>,
      <>
        Review the available <strong>password reset</strong> recovery methods.
      </>,
      <>
        Review the available <strong>data recovery</strong> methods.
      </>,
      <>
        Consider enabling a recovery method that you personally control, such
        as a <strong>recovery email</strong> or phone number, where appropriate.
      </>,
      <>
        Consider enabling an additional <strong>data recovery method</strong>
        if available to you.
      </>,
      <>
        Do not rely on a single recovery method for an account containing
        important encrypted data.
      </>,
    ],
    verify:
      "Review the Recovery section and confirm that you have at least one practical password-reset method and one method that can recover your encrypted data.",
  },

  {
    title: "Review your recovery email and phone",
    summary:
      "Recovery contact methods can help with password recovery, but they should always remain under your direct control.",
    steps: [
      <>
        Open your Proton Account <strong>Settings</strong>.
      </>,
      <>
        Select <strong>Recovery</strong>.
      </>,
      <>
        Review the <strong>recovery email address</strong> if one is enabled.
      </>,
      <>
        Review the <strong>recovery phone number</strong> if one is enabled.
      </>,
      <>
        Confirm that each recovery method belongs to you.
      </>,
      <>
        Confirm that you can currently access the recovery email or phone.
      </>,
      <>
        Remove or replace outdated recovery information using Proton's
        available settings.
      </>,
      <>
        Never add a recovery method because an unknown person tells you to.
      </>,
    ],
    verify:
      "Confirm that every recovery contact belongs to you and is currently accessible.",
  },

  {
    title: "Review your active sessions",
    summary:
      "Proton lets you review account sessions and log out devices that you no longer trust or recognize.",
    steps: [
      <>
        Open your Proton Account <strong>Settings</strong>.
      </>,
      <>
        Open the account security or <strong>Sessions</strong> area available
        in your settings.
      </>,
      <>
        Review the devices and sessions associated with your account.
      </>,
      <>
        Look for sessions you do not recognize.
      </>,
      <>
        Investigate unfamiliar activity before assuming that it is safe.
      </>,
      <>
        Log out of a session that you know is no longer needed or that you have
        confirmed is not yours.
      </>,
      <>
        If you discover suspicious activity, review your
        <strong> password and 2FA</strong> settings as well.
      </>,
    ],
    verify:
      "Review your sessions again and confirm that the remaining active sessions are devices you recognize and control.",
  },

  {
    title: "Review authentication logs",
    summary:
      "Authentication logs can help you investigate account activity and notice sign-ins or authentication events you did not initiate.",
    steps: [
      <>
        Open your Proton Account <strong>Settings</strong>.
      </>,
      <>
        Find the available <strong>authentication logs</strong> or account
        security activity.
      </>,
      <>
        Review recent authentication events.
      </>,
      <>
        Look for activity that does not match your normal sign-in behavior.
      </>,
      <>
        Pay attention to unfamiliar devices, locations or unusual sign-in
        events where Proton provides that information.
      </>,
      <>
        If something looks suspicious, investigate it before continuing normal
        account activity.
      </>,
      <>
        Change your <strong>password</strong> and review your
        <strong> 2FA and recovery methods</strong> if you believe someone else
        accessed the account.
      </>,
    ],
    verify:
      "You should be able to recognize the important authentication activity associated with your account.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Proton Account can provide access to multiple Proton services, so its password should be strong and unique.",
    steps: [
      <>
        Open your Proton Account <strong>Settings</strong>.
      </>,
      <>
        Select <strong>Account and password</strong>.
      </>,
      <>
        Choose the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use on another important
        account.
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
        Never give your Proton <strong>password</strong> to someone claiming
        to be Proton support.
      </>,
    ],
    verify:
      "Confirm that the new password has been accepted and that you can sign in normally using it.",
  },

  {
    title: "Review your connected Proton services",
    summary:
      "Your Proton Account can be shared across services such as Mail, Calendar, Drive, VPN, Pass and other Proton products.",
    steps: [
      <>
        Sign in to your <strong>Proton Account</strong>.
      </>,
      <>
        Review the Proton services you currently use.
      </>,
      <>
        Check whether your account is signed in on devices you no longer use.
      </>,
      <>
        Review your active <strong>sessions</strong>.
      </>,
      <>
        Sign out of devices or sessions that you no longer need.
      </>,
      <>
        If you stop using a Proton service, make sure you understand whether
        your account remains active across other Proton services.
      </>,
    ],
    verify:
      "Confirm that the Proton services and sessions associated with your account are ones you recognize and still use.",
  },

  {
    title: "Protect your Proton Mail messages",
    summary:
      "Treat sensitive messages, attachments and account information as private data that should not be exposed through unnecessary sharing or forwarding.",
    steps: [
      <>
        Review messages containing <strong>passwords, financial information,
        recovery codes or private documents</strong>.
      </>,
      <>
        Avoid sending passwords or recovery secrets through ordinary email.
      </>,
      <>
        Be careful when forwarding sensitive messages to another address.
      </>,
      <>
        Before opening a sensitive attachment, verify that the sender and
        request are legitimate.
      </>,
      <>
        Do not follow urgent security instructions from an email without
        independently verifying the request.
      </>,
      <>
        Use Proton's available security and privacy controls when sending
        information that requires additional protection.
      </>,
    ],
    verify:
      "Before sharing sensitive information through Proton Mail, confirm that the recipient and reason for sharing are legitimate.",
  },

  {
    title: "Never expose your Proton encryption keys",
    summary:
      "Proton Mail uses encryption keys to protect messages. Private keys are sensitive credentials and should never be shared with another person.",
    steps: [
      <>
        Remember that your <strong>private encryption key</strong> is secret.
      </>,
      <>
        Do not send your private key to someone claiming to be Proton support.
      </>,
      <>
        Do not upload your private key to an unknown website or service.
      </>,
      <>
        Be careful when downloading or managing advanced
        <strong> encryption-key</strong> settings.
      </>,
      <>
        If you believe a private key has been exposed, stop and review
        Proton's official key-management and security guidance.
      </>,
    ],
    verify:
      "Confirm that your private encryption keys remain under your control and have not been shared with an untrusted person or service.",
  },

  {
    title: "Secure your account after suspicious activity",
    summary:
      "If you discover an unfamiliar session, unexpected authentication event, changed recovery information or other unusual activity, treat the account as potentially compromised.",
    steps: [
      <>
        Stop sending <strong>sensitive information</strong> while you
        investigate.
      </>,
      <>
        Open your Proton Account <strong>Settings</strong>.
      </>,
      <>
        Review your <strong>active sessions</strong>.
      </>,
      <>
        Review your <strong>authentication logs</strong>.
      </>,
      <>
        Review your <strong>2FA settings</strong>.
      </>,
      <>
        Review your <strong>recovery methods</strong>.
      </>,
      <>
        Change your <strong>password</strong> if you believe it may have been
        exposed.
      </>,
      <>
        If you lose access to your 2FA device, use your
        <strong> 2FA recovery code</strong> or another legitimate recovery
        method rather than asking an unknown person for help.
      </>,
      <>
        If you cannot safely recover the account, use Proton's official
        <strong> account recovery</strong> guidance.
      </>,
    ],
    verify:
      "Do not return to normal account use until you have reviewed the suspicious activity and confirmed that your password, 2FA and recovery methods are under your control.",
  },
];

export const protonTopics = protonGuides.map((topic, index) => ({ ...topic, id: `proton-${index + 1}` })) as SecureAccountTopic[];
