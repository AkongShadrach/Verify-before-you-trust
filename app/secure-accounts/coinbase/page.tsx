import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const coinbaseGuides = [
  {
    title: "Use a strong, unique password",
    summary:
      "Your Coinbase password protects access to your account, personal information and crypto assets.",
    steps: [
      <>
        Sign in to your <strong>Coinbase account</strong>.
      </>,
      <>
        Open your <strong>Security</strong> settings.
      </>,
      <>
        Find the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use on another important
        account.
      </>,
      <>
        Use a long, random password where possible and store it in a
        <strong> reputable password manager</strong>.
      </>,
      <>
        Never share your <strong>Coinbase password</strong> with another
        person.
      </>,
    ],
    verify:
      "Confirm that the new password has been accepted and that you can sign in normally with it.",
  },

  {
    title: "Upgrade your two-step verification",
    summary:
      "Coinbase requires 2-step verification and supports stronger methods such as security keys, passkeys and authenticator apps.",
    steps: [
      <>
        Sign in to Coinbase from a <strong>trusted device</strong>.
      </>,
      <>
        Open <strong>Settings → Security</strong>.
      </>,
      <>
        Open the <strong>2-step verification</strong> settings.
      </>,
      <>
        Review the authentication methods available to your account.
      </>,
      <>
        Prefer a <strong>security key</strong> or
        <strong> passkey</strong> where appropriate.
      </>,
      <>
        An <strong>authenticator app</strong> is another strong option if a
        security key or passkey is not suitable for you.
      </>,
      <>
        Keep a secure backup authentication method so you do not lose access
        if your primary method becomes unavailable.
      </>,
      <>
        Treat <strong>SMS</strong> as a weaker option because phone-number
        attacks such as SIM swapping can affect SMS-based authentication.
      </>,
    ],
    verify:
      "Return to your 2-step verification settings and confirm that your strongest intended authentication method is active.",
  },

  {
    title: "Set up a passkey",
    summary:
      "A passkey uses cryptographic authentication tied to your device or passkey manager and can reduce reliance on traditional passwords.",
    steps: [
      <>
        Sign in to your <strong>Coinbase account</strong>.
      </>,
      <>
        Open your <strong>Security</strong> settings.
      </>,
      <>
        Open <strong>2-step verification</strong>.
      </>,
      <>
        Find <strong>Passkey</strong> under the available methods.
      </>,
      <>
        Select <strong>Add Passkey</strong>.
      </>,
      <>
        Follow your device's authentication instructions.
      </>,
      <>
        Use your device's approved <strong>PIN, fingerprint, face
        authentication or security key</strong> when prompted.
      </>,
      <>
        If your passkey is synced through a trusted password manager or
        platform account, make sure that account itself is strongly protected.
      </>,
    ],
    verify:
      "Confirm that the passkey appears among your active Coinbase authentication methods.",
  },

  {
    title: "Use an authenticator app",
    summary:
      "A TOTP authenticator app generates time-based verification codes without relying on SMS delivery.",
    steps: [
      <>
        Install a reputable <strong>authenticator app</strong> on your trusted
        device.
      </>,
      <>
        Sign in to Coinbase using a <strong>trusted browser</strong>.
      </>,
      <>
        Open <strong>Security → 2-step verification</strong>.
      </>,
      <>
        Select <strong>Authenticator App</strong>.
      </>,
      <>
        Follow Coinbase's instructions to connect the authenticator app.
      </>,
      <>
        Enter the generated <strong>verification code</strong>.
      </>,
      <>
        Store any recovery information Coinbase provides in a secure location.
      </>,
      <>
        Do not photograph or send your authenticator setup secret to another
        person.
      </>,
    ],
    verify:
      "Trigger a Coinbase verification challenge and confirm that the authenticator app produces the required code.",
  },

  {
    title: "Consider a security key",
    summary:
      "A physical security key can provide stronger protection against many phishing attacks because the attacker normally needs the physical key.",
    steps: [
      <>
        Obtain a compatible <strong>FIDO/WebAuthn security key</strong>.
      </>,
      <>
        Sign in to Coinbase from a trusted browser.
      </>,
      <>
        Open <strong>Security → 2-step verification</strong>.
      </>,
      <>
        Select <strong>Security Key</strong>.
      </>,
      <>
        Follow the prompts to register the physical key.
      </>,
      <>
        Give the key a recognizable name if Coinbase provides that option.
      </>,
      <>
        Consider keeping a <strong>second trusted security key</strong> as a
        backup if this is your primary authentication method.
      </>,
    ],
    verify:
      "Confirm that your security key appears as a registered authentication method and that you recognize it.",
  },

  {
    title: "Enable mobile PIN or biometric protection",
    summary:
      "The Coinbase mobile app can use your device's PIN or biometric authentication to add another layer of protection.",
    steps: [
      <>
        Open the <strong>Coinbase mobile app</strong>.
      </>,
      <>
        Open your <strong>profile or account settings</strong>.
      </>,
      <>
        Go to the <strong>Security</strong> section.
      </>,
      <>
        Find <strong>Require PIN / Face ID</strong> or the equivalent security
        option shown on your device.
      </>,
      <>
        Enable the protection.
      </>,
      <>
        Allow the Coinbase app to use your device's
        <strong> fingerprint or Face ID</strong> if you choose biometric
        authentication.
      </>,
      <>
        Use a strong device screen lock as the underlying protection.
      </>,
    ],
    verify:
      "Close and reopen the Coinbase app and confirm that the configured PIN or biometric authentication is required.",
  },

  {
    title: "Review active sessions and devices",
    summary:
      "Coinbase allows you to review active sessions, authorized applications, web sessions and confirmed devices.",
    steps: [
      <>
        Open your <strong>Coinbase Security</strong> settings.
      </>,
      <>
        Find the section showing your <strong>account activity, devices or
        sessions</strong>.
      </>,
      <>
        Review your active <strong>mobile applications</strong>.
      </>,
      <>
        Review active <strong>web sessions</strong>.
      </>,
      <>
        Review <strong>confirmed devices</strong>.
      </>,
      <>
        Check the available timestamps and device information.
      </>,
      <>
        If you find something you do not recognize, revoke its access.
      </>,
      <>
        If the activity suggests unauthorized access, change both your
        <strong>Coinbase password and email password</strong>.
      </>,
    ],
    verify:
      "Confirm that every remaining session, application and device belongs to you and is still necessary.",
  },

  {
    title: "Enable withdrawal address allowlisting",
    summary:
      "Allowlisting restricts crypto withdrawals to addresses that you have intentionally added to your Coinbase address book.",
    steps: [
      <>
        Sign in to <strong>Coinbase.com</strong>.
      </>,
      <>
        Open your <strong>Settings</strong>.
      </>,
      <>
        Find the <strong>Allow list</strong> or address-book security setting.
      </>,
      <>
        Turn on <strong>Allowlisting</strong>.
      </>,
      <>
        Complete the required <strong>2-step verification</strong>.
      </>,
      <>
        Add only wallet addresses that you have independently verified.
      </>,
      <>
        Select the correct <strong>currency</strong> and enter the intended
        wallet address.
      </>,
      <>
        Give the address a recognizable <strong>nickname</strong>.
      </>,
      <>
        Remember that Coinbase currently applies a security waiting period
        before a newly added address becomes available for sends.
      </>,
    ],
    verify:
      "Review the Allow list and confirm that every approved address belongs to a wallet or destination you intentionally added.",
  },

  {
    title: "Verify the wallet address before sending",
    summary:
      "Crypto transfers can be irreversible. Verify the destination and network before approving a transaction.",
    steps: [
      <>
        Open the <strong>Send</strong> function in Coinbase.
      </>,
      <>
        Select the <strong>asset</strong> you intend to send.
      </>,
      <>
        Enter or select the recipient's <strong>wallet address</strong>.
      </>,
      <>
        Check the <strong>network</strong> carefully.
      </>,
      <>
        Confirm that the receiving wallet supports that exact network.
      </>,
      <>
        Compare the beginning and ending characters of the destination address
        with the address you independently verified.
      </>,
      <>
        Check the <strong>amount</strong> before confirming.
      </>,
      <>
        Never change a saved address because someone suddenly sends you a
        message claiming the address has changed.
      </>,
    ],
    verify:
      "Before confirming the transaction, independently verify the recipient, asset, network and amount.",
  },

  {
    title: "Protect your Coinbase email account",
    summary:
      "Coinbase uses email for device confirmation, important alerts and support communication, so your email account is part of your Coinbase security boundary.",
    steps: [
      <>
        Identify the <strong>email address</strong> connected to Coinbase.
      </>,
      <>
        Enable strong <strong>2FA</strong> on that email account.
      </>,
      <>
        Review the email account's <strong>active sessions and devices</strong>.
      </>,
      <>
        Review email <strong>forwarding rules and filters</strong>.
      </>,
      <>
        Remove forwarding addresses or rules you did not create.
      </>,
      <>
        Review your email account's <strong>recovery phone numbers and email
        addresses</strong>.
      </>,
      <>
        Never give Coinbase email access to someone claiming to be
        <strong> Coinbase Support</strong>.
      </>,
    ],
    verify:
      "Confirm that your email account is secure, that no unauthorized forwarding rule exists and that its recovery methods are under your control.",
  },

  {
    title: "Set up trusted contacts carefully",
    summary:
      "Coinbase allows eligible users to designate trusted contacts for account-recovery approvals. Choose these people extremely carefully.",
    steps: [
      <>
        Open your Coinbase <strong>2-step verification</strong> settings.
      </>,
      <>
        Find <strong>Trusted Contacts</strong> if the feature is available to
        your account.
      </>,
      <>
        Choose only people you <strong>personally know and trust</strong>.
      </>,
      <>
        Add the required number of trusted contact email addresses.
      </>,
      <>
        Send the invitations through Coinbase's official setup.
      </>,
      <>
        Explain to your trusted contacts that they should never give an
        unsolicited person a recovery approval or code.
      </>,
      <>
        Never add someone simply because they claim to be
        <strong> Coinbase Support</strong>.
      </>,
    ],
    verify:
      "Confirm that every trusted contact is someone you personally know, trust and can reach independently.",
  },

  {
    title: "Recognize fake Coinbase support",
    summary:
      "Fake support scams are a major threat because attackers may try to convince you to reveal credentials or transfer crypto.",
    steps: [
      <>
        Never give a supposed support agent your <strong>password</strong>.
      </>,
      <>
        Never provide your <strong>2FA code</strong>.
      </>,
      <>
        Never give someone access to your <strong>email account</strong>.
      </>,
      <>
        Never install <strong>remote-access software</strong> because someone
        claiming to be Coinbase Support asks you to.
      </>,
      <>
        Never send crypto to a supposed <strong>secure or recovery wallet</strong>
        because a stranger tells you to.
      </>,
      <>
        Do not trust phone numbers found in random search results,
        advertisements, social media or forums.
      </>,
      <>
        Open Coinbase through a <strong>trusted bookmark</strong> and use its
        official Help Center instead.
      </>,
    ],
    verify:
      "Before acting on a support request, independently open Coinbase through a trusted route and confirm the issue through official support.",
  },

  {
    title: "Secure your account after suspicious activity",
    summary:
      "If you discover an unauthorized session, application, device, withdrawal or security change, treat the account as potentially compromised.",
    steps: [
      <>
        Stop approving <strong>withdrawals or security changes</strong>.
      </>,
      <>
        Open Coinbase directly through a <strong>trusted route</strong>.
      </>,
      <>
        Change your <strong>Coinbase password</strong>.
      </>,
      <>
        Change your <strong>email password</strong> as well if unauthorized
        access is suspected.
      </>,
      <>
        Review and revoke unfamiliar <strong>sessions, applications and
        devices</strong>.
      </>,
      <>
        Review your <strong>2-step verification methods</strong>.
      </>,
      <>
        Review your <strong>withdrawal allowlist</strong>.
      </>,
      <>
        Review your <strong>phone number</strong> and recovery information.
      </>,
      <>
        Check for unauthorized transactions and preserve the relevant
        <strong> transaction details</strong>.
      </>,
      <>
        Contact Coinbase through its <strong>official support channel</strong>
        if you need assistance.
      </>,
    ],
    verify:
      "Do not resume normal transactions until your password, email, authentication methods, devices and withdrawal settings are under your control.",
  },
];

export default function CoinbaseSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR COINBASE ACCOUNT"
        title="Protect your exchange account, identity and crypto."
      >
        A Coinbase account can provide access to crypto assets, personal
        information and transactions. Protect the account itself before
        focusing on convenience or trading.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with authentication, then protect withdrawals.</strong>

          <p>
            Coinbase requires <strong>2-step verification</strong>, but you can
            strengthen it with methods such as a security key, passkey or
            authenticator app.
          </p>

          <p>
            After securing sign-in, review your <strong>devices, sessions,
            applications and withdrawal addresses</strong>. Crypto transfers
            can be difficult or impossible to reverse.
          </p>

          <Explain term="What should I never share?">
            Never give anyone your Coinbase password, 2-step verification
            code, passkey credentials, authenticator secret, email access or
            other authentication information. Coinbase says its employees will
            not ask for these secrets.
          </Explain>

          <Explain term="Why is SMS not the strongest 2FA option?">
            SMS depends on control of your phone number. Attacks such as SIM
            swapping or phone-number porting can allow an attacker to receive
            SMS codes. Coinbase recommends stronger methods such as security
            keys, passkeys and authenticator apps.
          </Explain>

          <Explain term="What if someone says they can recover my crypto?">
            Treat this as a major warning sign. Never send crypto, passwords,
            2FA codes or remote access to someone who claims they can recover
            your account or funds. Use Coinbase's official support process.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>COINBASE ACCOUNT SECURITY</small>

          <h2>Protect access, devices and withdrawals.</h2>

          <p>
            Work through these checks one at a time. After each important
            change, use the VERIFY section to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {coinbaseGuides.map((guide) => (
            <Card title={guide.title} key={guide.title}>
              <p>{guide.summary}</p>

              <Steps>
                <h4>
                  <strong>Step-by-step</strong>
                </h4>

                <ol>
                  {guide.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>

                <p>
                  <strong>VERIFY:</strong> {guide.verify}
                </p>
              </Steps>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow closing-stack">
  <div className="callout">
    <strong>Something does not look right?</strong>

    <p>
      If you find an unfamiliar login, changed recovery information,
      unexpected security alerts or another sign that someone may have
      accessed your account, stop the normal security check and move to
      the recovery process.
    </p>

    <a className="button primary" href="/emergency">
      I think my account is compromised →
    </a>
  </div>

  <div className="result">
    <strong>Still need help?</strong>

    <p>
      If you have worked through the relevant settings and something
      still looks wrong, do not give your security secrets to someone
      promising to fix the account. Use the service's official support
      and recovery resources for service-specific account problems.
    </p>

    <p>
      For broader cybersecurity problems, you can also use the
      professional assistance pathway on this platform.
    </p>

    <a className="button secondary" href="/consultancy">
      Need Professional Help? →
    </a>
  </div>

  <div className="result">
    <strong>Coinbase security is not a one-time task.</strong>

    <p>
      Review important account settings periodically, especially after a
      password change, device change, suspicious message or unexpected
      login alert.
    </p>

    <p>
      <strong>VERIFY BEFORE YOU TRUST.</strong>
    </p>

    <a className="button secondary" href="/secure-accounts">
      ← Back to Secure Your Accounts
    </a>
  </div>
</section>
</main>
  );
}