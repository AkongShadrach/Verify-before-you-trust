import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const mexcGuides = [
  {
    title: "Use a strong, unique MEXC password",
    summary:
      "Your MEXC password protects access to an account that may control valuable assets. Never reuse it on another important service.",
    steps: [
      <>
        Open <strong>MEXC</strong> through the official app or website.
      </>,
      <>
        Open your <strong>Security</strong> settings.
      </>,
      <>
        Find the option to manage your <strong>login password</strong>.
      </>,
      <>
        Create a strong password using a combination of
        <strong> uppercase and lowercase letters, numbers and symbols</strong>.
      </>,
      <>
        Make the password <strong>unique to MEXC</strong>.
      </>,
      <>
        Store it in a trusted <strong>password manager</strong>.
      </>,
    ],
    verify:
      "Confirm that your MEXC password is unique and is not reused for your email, banking or other important accounts.",
  },

  {
    title: "Enable Google Authenticator",
    summary:
      "MEXC supports Google Authenticator as an additional authentication factor for account and withdrawal security.",
    steps: [
      <>
        Open your MEXC account and go to <strong>Security</strong>.
      </>,
      <>
        Find <strong>Google Authenticator</strong>.
      </>,
      <>
        Start the setup process.
      </>,
      <>
        Open Google Authenticator on your phone.
      </>,
      <>
        Scan the QR code displayed by MEXC or enter the
        <strong> setup key</strong> manually.
      </>,
      <>
        Enter the current <strong>6-digit authenticator code</strong>.
      </>,
      <>
        Store the setup or recovery information securely in case you need to
        migrate the authenticator to another device.
      </>,
    ],
    verify:
      "Return to MEXC Security and confirm that Google Authenticator is shown as enabled.",
  },

  {
    title: "Set up a passkey",
    summary:
      "MEXC currently supports passkeys for account login and withdrawals. Passkeys can use your device's biometrics, PIN or screen lock.",
    steps: [
      <>
        Open the <strong>MEXC Security</strong> settings.
      </>,
      <>
        Find <strong>Passkeys</strong>.
      </>,
      <>
        Select the option to <strong>Create or Add a Passkey</strong>.
      </>,
      <>
        Follow the security prompt on your device.
      </>,
      <>
        Complete verification using your
        <strong> fingerprint, face recognition, device PIN or screen lock</strong>.
      </>,
      <>
        Give the passkey a recognizable name if MEXC provides that option.
      </>,
    ],
    verify:
      "Confirm that the passkey listed in MEXC belongs to a device you personally control.",
  },

  {
    title: "Review and remove unknown passkeys",
    summary:
      "A passkey is stored on a device. An unfamiliar passkey should therefore be treated as a potential unauthorized access path.",
    steps: [
      <>
        Open <strong>Security → Passkeys</strong>.
      </>,
      <>
        Review every passkey associated with your account.
      </>,
      <>
        Identify the device associated with each passkey.
      </>,
      <>
        Remove any <strong>passkey you do not recognize</strong>.
      </>,
      <>
        If you find an unauthorized passkey, change your password and review
        your other security settings.
      </>,
    ],
    verify:
      "Every passkey listed should correspond to a device or security key that you intentionally control.",
  },

  {
    title: "Set an anti-phishing code",
    summary:
      "MEXC's anti-phishing code helps you distinguish legitimate MEXC communications from phishing messages pretending to be from MEXC.",
    steps: [
      <>
        Open the MEXC <strong>Security</strong> settings.
      </>,
      <>
        Find <strong>Anti-Phishing Code</strong>.
      </>,
      <>
        Create a unique code that is easy for you to recognize.
      </>,
      <>
        Complete the requested security verification.
      </>,
      <>
        Remember what your code looks like.
      </>,
      <>
        Check the code in future MEXC emails that claim to be official.
      </>,
      <>
        If the code is missing or does not match, <strong>do not click links or
        provide information</strong>.
      </>,
    ],
    verify:
      "Confirm that your anti-phishing code is enabled and that you know the correct code.",
  },

  {
    title: "Enable withdrawal whitelist",
    summary:
      "MEXC's whitelist-only withdrawal setting restricts withdrawals to addresses that you have intentionally added to your whitelist.",
    steps: [
      <>
        Open <strong>Asset Security Settings</strong> or the withdrawal
        security settings.
      </>,
      <>
        Open the <strong>Withdrawal Whitelist</strong> settings.
      </>,
      <>
        Review the addresses already saved.
      </>,
      <>
        Remove addresses that you do not recognize or no longer need.
      </>,
      <>
        Enable <strong>Whitelist-only withdrawals</strong>.
      </>,
      <>
        Add only addresses that you have independently verified.
      </>,
      <>
        Never add a withdrawal address simply because someone sent it to you
        in a message.
      </>,
    ],
    verify:
      "Confirm that withdrawals are restricted to addresses you intentionally added and verified.",
  },

  {
    title: "Keep the whitelist security restriction enabled",
    summary:
      "MEXC provides a security restriction that can impose a waiting period before newly added withdrawal addresses can receive funds.",
    steps: [
      <>
        Open your <strong>Withdrawal Whitelist</strong> settings.
      </>,
      <>
        Locate the <strong>Whitelist Security Restriction</strong> option.
      </>,
      <>
        Enable the restriction where available.
      </>,
      <>
        Understand that newly added addresses may require a
        <strong> 24-hour waiting period</strong> before withdrawals can be made.
      </>,
      <>
        Do not disable the restriction simply because it delays a withdrawal.
      </>,
    ],
    verify:
      "Confirm that the whitelist security restriction remains enabled after you finish configuring withdrawal protection.",
  },

  {
    title: "Use withdrawal protection",
    summary:
      "MEXC's current withdrawal settings include Withdrawal Protection, which can automatically reject on-chain withdrawals during a configured lock period.",
    steps: [
      <>
        Open <strong>Security → Asset Security Settings</strong>.
      </>,
      <>
        Find <strong>Withdrawal Protection</strong>.
      </>,
      <>
        Select an appropriate <strong>lock period</strong>.
      </>,
      <>
        Review the effect of the setting before confirming it.
      </>,
      <>
        Enable the protection and complete the required security verification.
      </>,
      <>
        If MEXC provides an <strong>Unlock Early</strong> option, understand the
        implications before enabling it.
      </>,
    ],
    verify:
      "Confirm that Withdrawal Protection is enabled and that you understand when withdrawals will be permitted.",
  },

  {
    title: "Verify every withdrawal",
    summary:
      "Crypto withdrawals can be irreversible. Always verify the recipient, asset, network, amount and any required memo or tag.",
    steps: [
      <>
        Confirm the <strong>recipient address</strong> from a trusted source.
      </>,
      <>
        Verify the <strong>asset</strong>.
      </>,
      <>
        Verify the <strong>network</strong> selected on MEXC.
      </>,
      <>
        Confirm that the receiving wallet or exchange supports that exact
        network.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        Check whether the destination requires a
        <strong> memo or tag</strong>.
      </>,
      <>
        Review all security prompts before confirming the withdrawal.
      </>,
      <>
        For a high-value transfer, consider a
        <strong> small test transaction</strong> first when practical.
      </>,
    ],
    verify:
      "Before confirming, independently verify the recipient, asset, network, amount and any required memo or tag.",
  },

  {
    title: "Review recent login history",
    summary:
      "MEXC recommends checking recent login activity so unfamiliar devices, IP addresses or login times can be identified.",
    steps: [
      <>
        Open your MEXC <strong>Security</strong> or account activity area.
      </>,
      <>
        Find <strong>recent login history</strong>.
      </>,
      <>
        Review the listed devices, IP addresses and login times.
      </>,
      <>
        Look for activity you cannot explain.
      </>,
      <>
        Remove or sign out unfamiliar devices where MEXC provides that option.
      </>,
      <>
        If you see suspicious activity, change your password and review your
        authentication methods.
      </>,
    ],
    verify:
      "Every recent login should correspond to activity you recognize and a device you control.",
  },

  {
    title: "Secure your email and phone",
    summary:
      "The email address and phone number connected to MEXC form part of your account-security chain and need their own protection.",
    steps: [
      <>
        Confirm that the <strong>email address</strong> linked to MEXC is still
        yours.
      </>,
      <>
        Protect the email account with a <strong>unique password and MFA</strong>.
      </>,
      <>
        Confirm that your linked <strong>phone number</strong> is current.
      </>,
      <>
        Review the email account's active sessions and recovery methods.
      </>,
      <>
        Never give an MEXC verification code to another person.
      </>,
      <>
        Treat unexpected password-reset or verification messages as possible
        warning signs.
      </>,
    ],
    verify:
      "Confirm that the email and phone channels connected to MEXC are secure and under your control.",
  },

  {
    title: "Protect MEXC from phishing",
    summary:
      "Fake MEXC websites, messages and support agents can attempt to steal passwords, verification codes or other account information.",
    steps: [
      <>
        Access MEXC through the <strong>official website or official app</strong>.
      </>,
      <>
        Avoid entering credentials after clicking an unexpected email or
        social-media link.
      </>,
      <>
        Be suspicious of messages received through
        <strong> Telegram, WhatsApp, Discord, X or email</strong>.
      </>,
      <>
        Verify the domain carefully before logging in.
      </>,
      <>
        Use MEXC's <strong>official verification resources</strong> if you are
        unsure whether a communication is genuine.
      </>,
      <>
        Never give your <strong>password, 2FA code, verification code or
        private key</strong> to someone claiming to be MEXC Support.
      </>,
    ],
    verify:
      "Confirm that you reached MEXC independently through an official channel before entering credentials.",
  },

  {
    title: "Secure MEXC API keys",
    summary:
      "API keys can create another access path into an exchange account. Only create them when necessary and restrict their permissions.",
    steps: [
      <>
        Open your MEXC <strong>API management</strong> settings.
      </>,
      <>
        Review all existing API keys.
      </>,
      <>
        Delete <strong>unused or unfamiliar API keys</strong>.
      </>,
      <>
        Give an API only the permissions it actually needs.
      </>,
      <>
        Where supported, restrict API access using
        <strong> IP address whitelisting</strong>.
      </>,
      <>
        Never share an API secret with an unknown person or application.
      </>,
      <>
        Rotate or replace API credentials when they may have been exposed.
      </>,
    ],
    verify:
      "Confirm that every API key is intentional, necessary and restricted to the minimum permissions required.",
  },

  {
    title: "Protect the device you use for MEXC",
    summary:
      "Exchange security settings cannot fully protect an account if the phone or computer used to access it is compromised.",
    steps: [
      <>
        Keep your phone or computer's <strong>operating system updated</strong>.
      </>,
      <>
        Install MEXC only from an <strong>official source</strong>.
      </>,
      <>
        Use a strong <strong>screen lock</strong>.
      </>,
      <>
        Remove suspicious applications and browser extensions.
      </>,
      <>
        Be cautious with software requesting unnecessary
        <strong> accessibility or device-control permissions</strong>.
      </>,
      <>
        Avoid sensitive account recovery actions on a device you suspect may
        be compromised.
      </>,
    ],
    verify:
      "Confirm that the device used for MEXC is updated, locked and free from suspicious software.",
  },

  {
    title: "Secure the account after suspicious activity",
    summary:
      "An unfamiliar login, passkey, withdrawal address, API key or transaction should be treated as a potential account compromise.",
    steps: [
      <>
        Stop unnecessary trading and withdrawals.
      </>,
      <>
        Move to a <strong>trusted device</strong> if possible.
      </>,
      <>
        Change your <strong>MEXC password</strong>.
      </>,
      <>
        Review recent <strong>login history</strong>.
      </>,
      <>
        Remove unfamiliar <strong>passkeys or devices</strong>.
      </>,
      <>
        Review your <strong>withdrawal whitelist</strong>.
      </>,
      <>
        Review and remove suspicious <strong>API keys</strong>.
      </>,
      <>
        Review your <strong>email and phone security</strong>.
      </>,
      <>
        Preserve suspicious transaction hashes, addresses and login details.
      </>,
      <>
        Use only <strong>official MEXC support</strong> for assistance.
      </>,
    ],
    verify:
      "Do not resume normal activity until you have identified and addressed the source of the suspicious access.",
  },
];

export default function MexcSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR MEXC ACCOUNT"
        title="Build multiple layers of protection around your exchange account."
      >
        MEXC provides several security controls, including Google
        Authenticator, passkeys, anti-phishing protection, withdrawal
        whitelisting and withdrawal protection. Work through the controls
        below and verify each one after setup.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>MEXC exchange security is different from wallet security.</strong>

          <p>
            This guide covers your <strong>MEXC exchange account</strong>. A
            separate self-custody wallet has a different security model and
            may involve recovery phrases or private keys.
          </p>

          <p>
            Never give anyone your password, verification code, authenticator
            code, recovery phrase or private key.
          </p>

          <Explain term="What should I never share?">
            Never share your MEXC password, Google Authenticator code,
            verification code, recovery phrase or private key. Legitimate
            support should not require these secrets.
          </Explain>

          <Explain term="What is an anti-phishing code?">
            MEXC's anti-phishing code is a personalized identifier that you
            create in your account. Official MEXC emails can display your code,
            helping you identify phishing messages that impersonate MEXC.
          </Explain>

          <Explain term="What is withdrawal whitelist protection?">
            When whitelist-only withdrawals are enabled, MEXC restricts
            withdrawals to addresses that you have added to your whitelist.
            MEXC also provides a whitelist security restriction that can impose
            a 24-hour waiting period for newly added addresses.
          </Explain>

          <Explain term="What is Withdrawal Protection?">
            MEXC's current Withdrawal Protection setting can automatically
            reject on-chain withdrawals during a configured lock period. It is
            an additional layer of protection around withdrawals.
          </Explain>

          <Explain term="What if I find an unfamiliar login or passkey?">
            Treat it as a possible compromise. Secure the account from a
            trusted device, change your password, remove unauthorized access
            and review your withdrawal and API settings.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>MEXC EXCHANGE SECURITY</small>

          <h2>Secure the account before putting serious value into it.</h2>

          <p>
            Work through the controls one at a time. After changing a setting,
            confirm that the protection is actually active.
          </p>
        </div>

        <div className="grid">
          {mexcGuides.map((guide) => (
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
    <strong>Mexc security is not a one-time task.</strong>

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