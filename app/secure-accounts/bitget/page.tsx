import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const bitgetGuides = [
  {
    title: "Use a strong, unique Bitget password",
    summary:
      "Your Bitget login password protects access to an account that may control valuable assets. Never reuse it on another important service.",
    steps: [
      <>
        Open <strong>Bitget</strong> through the official app or website.
      </>,
      <>
        Open your <strong>Security</strong> settings.
      </>,
      <>
        Find the option for your <strong>login password</strong>.
      </>,
      <>
        Create a strong password using a combination of
        <strong> uppercase and lowercase letters, numbers and symbols</strong>.
      </>,
      <>
        Make the password <strong>unique to Bitget</strong>.
      </>,
      <>
        Store it in a trusted <strong>password manager</strong> rather than
        reusing it elsewhere.
      </>,
    ],
    verify:
      "Confirm that your Bitget password is unique and is not reused for your email, banking or other important accounts.",
  },

  {
    title: "Enable Google Authenticator",
    summary:
      "Bitget recommends Google Authenticator as a stronger authentication method than relying only on SMS verification.",
    steps: [
      <>
        Open your Bitget account and enter <strong>Security</strong>.
      </>,
      <>
        Find <strong>Google Authenticator</strong> and select
        <strong> Configure</strong>.
      </>,
      <>
        Open the Google Authenticator app on your phone.
      </>,
      <>
        Scan the QR code displayed by Bitget or manually enter the
        <strong> setup key</strong>.
      </>,
      <>
        Enter the current <strong>6-digit authenticator code</strong>.
      </>,
      <>
        Complete any additional Bitget verification requested during setup.
      </>,
      <>
        Store the authenticator <strong>backup key securely offline</strong>.
      </>,
    ],
    verify:
      "Return to Bitget Security and confirm that Google Authenticator is shown as enabled.",
  },

  {
    title: "Protect your account with a passkey",
    summary:
      "Bitget supports passkeys as an additional authentication method and recommends them alongside Google Authenticator.",
    steps: [
      <>
        First confirm that <strong>Google Authenticator</strong> is already
        configured.
      </>,
      <>
        Open <strong>Security</strong> in Bitget.
      </>,
      <>
        Find <strong>Passkey</strong> and select Configure.
      </>,
      <>
        Follow the device prompts to create the passkey.
      </>,
      <>
        Depending on your device, verify using your
        <strong> fingerprint, face recognition, device PIN or security key</strong>.
      </>,
      <>
        Give the passkey a recognizable name if Bitget provides that option.
      </>,
    ],
    verify:
      "Confirm that the passkey shown in Bitget belongs to a device or security key that you personally control.",
  },

  {
    title: "Set an anti-phishing code",
    summary:
      "Bitget's anti-phishing code helps you distinguish genuine Bitget emails and messages from phishing communications.",
    steps: [
      <>
        Open <strong>Profile → Security</strong>.
      </>,
      <>
        Find <strong>Anti-Phishing Code</strong>.
      </>,
      <>
        Create a unique code that you can recognize.
      </>,
      <>
        Complete the requested security verification.
      </>,
      <>
        Remember what your code looks like.
      </>,
      <>
        Check for the correct code when you receive Bitget communications.
      </>,
      <>
        If an alleged Bitget message is missing your expected code or shows
        the wrong code, <strong>stop interacting with it</strong>.
      </>,
    ],
    verify:
      "Confirm that your anti-phishing code is enabled and that you know what the correct code should look like.",
  },

  {
    title: "Set a Fund Code",
    summary:
      "The Fund Code provides an additional layer of protection for transactions and payments on Bitget.",
    steps: [
      <>
        Open <strong>Security</strong> in your Bitget account.
      </>,
      <>
        Find the <strong>Fund Code</strong> option.
      </>,
      <>
        Create a code that is <strong>different from your login password</strong>.
      </>,
      <>
        Avoid using your banking PIN, birthday or other easily guessed
        information.
      </>,
      <>
        Complete Bitget's security verification.
      </>,
      <>
        Store the code securely and never give it to another person.
      </>,
    ],
    verify:
      "Confirm that the Fund Code is enabled and that it is different from your Bitget login password.",
  },

  {
    title: "Enable withdrawal whitelist protection",
    summary:
      "A withdrawal whitelist limits withdrawals to addresses that you have intentionally approved.",
    steps: [
      <>
        Open the <strong>withdrawal address management</strong> area in Bitget.
      </>,
      <>
        Review the addresses currently saved.
      </>,
      <>
        Remove addresses you no longer recognize or need.
      </>,
      <>
        Enable the <strong>Withdrawal Whitelist</strong> if available for your
        account.
      </>,
      <>
        Add only addresses that you have independently verified.
      </>,
      <>
        Never add a destination simply because someone sent it to you in a
        message.
      </>,
    ],
    verify:
      "Confirm that withdrawals are restricted to addresses you intentionally added and verified.",
  },

  {
    title: "Enable cross-device withdrawal verification",
    summary:
      "Bitget can require withdrawal-address confirmation from your mobile device when you initiate a withdrawal on the website.",
    steps: [
      <>
        Open your Bitget <strong>Security</strong> settings.
      </>,
      <>
        Find <strong>Cross-Device Withdrawal Verification</strong>.
      </>,
      <>
        Enable the feature if it is available for your account.
      </>,
      <>
        When prompted during a website withdrawal, use the
        <strong> Bitget mobile app</strong> to verify the withdrawal address.
      </>,
      <>
        Do not approve a withdrawal on your phone if you did not initiate it.
      </>,
    ],
    verify:
      "Confirm that a website withdrawal requires the additional device verification when the feature is enabled.",
  },

  {
    title: "Keep withdrawal cancellation protection enabled",
    summary:
      "Bitget provides a withdrawal-cancellation feature that can allow you to cancel a withdrawal shortly after initiating it.",
    steps: [
      <>
        Open your Bitget <strong>Security</strong> settings.
      </>,
      <>
        Locate the withdrawal security controls.
      </>,
      <>
        Confirm that the <strong>Cancel Withdrawals</strong> protection is
        enabled where available.
      </>,
      <>
        Understand the cancellation window before relying on it as a safety
        measure.
      </>,
      <>
        Remember that cancellation is an additional protection, not a reason
        to stop verifying withdrawals before confirming them.
      </>,
    ],
    verify:
      "Confirm that the withdrawal cancellation feature is enabled and understand the time available to cancel a withdrawal.",
  },

  {
    title: "Verify every withdrawal",
    summary:
      "Crypto withdrawals can be irreversible. Always verify the destination, asset, network and amount before confirming.",
    steps: [
      <>
        Confirm the <strong>recipient address</strong> from a trusted source.
      </>,
      <>
        Verify the <strong>asset</strong> you are sending.
      </>,
      <>
        Verify the <strong>network</strong> selected on Bitget.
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
        Review all withdrawal-security prompts before confirming.
      </>,
      <>
        For a high-value transfer, consider a
        <strong> small test transaction</strong> first when practical.
      </>,
    ],
    verify:
      "Before approving the withdrawal, independently verify the recipient, asset, network, amount and any required memo or tag.",
  },

  {
    title: "Review your email and phone security",
    summary:
      "Your email address and phone number can form part of the authentication chain around your Bitget account.",
    steps: [
      <>
        Confirm that the <strong>email address</strong> linked to Bitget is
        still yours.
      </>,
      <>
        Protect that email account with a <strong>unique password and MFA</strong>.
      </>,
      <>
        Confirm that your linked <strong>phone number</strong> is current.
      </>,
      <>
        Review the email account's active sessions and recovery methods.
      </>,
      <>
        Never give a Bitget verification code to another person.
      </>,
      <>
        Treat unexpected password-reset or verification messages as
        potentially suspicious.
      </>,
    ],
    verify:
      "Confirm that the email and phone channels connected to Bitget are secure and under your control.",
  },

  {
    title: "Protect your Bitget account from phishing",
    summary:
      "Fake Bitget websites, fake support agents, malicious QR codes and phishing links can steal credentials or verification information.",
    steps: [
      <>
        Do not click Bitget links from <strong>unexpected messages</strong>.
      </>,
      <>
        Do not scan QR codes received from unknown people or unofficial
        websites.
      </>,
      <>
        Check the website domain carefully before entering credentials.
      </>,
      <>
        Use Bitget's <strong>official verification channel</strong> when you
        are unsure whether a website or communication is genuine.
      </>,
      <>
        Never give your <strong>password, 2FA code, Fund Code or private
        key</strong> to someone claiming to be Bitget Support.
      </>,
      <>
        Remember that a message appearing to come from Bitget can still be
        fraudulent.
      </>,
    ],
    verify:
      "Before entering credentials or approving a transaction, independently verify that you are using an official Bitget channel.",
  },

  {
    title: "Review connected devices and account activity",
    summary:
      "Regularly reviewing account activity can help you detect access you do not recognize.",
    steps: [
      <>
        Open your Bitget <strong>Security</strong> settings.
      </>,
      <>
        Review the available <strong>device, login and activity information</strong>.
      </>,
      <>
        Look for devices or sessions that you do not recognize.
      </>,
      <>
        Remove or sign out unfamiliar access where Bitget provides the option.
      </>,
      <>
        If something looks suspicious, change your password and review your
        authentication methods.
      </>,
    ],
    verify:
      "Every device or login activity associated with your Bitget account should be explainable and under your control.",
  },

  {
    title: "Protect your phone and computer",
    summary:
      "Strong Bitget settings cannot fully protect an account if the device used to access it is compromised.",
    steps: [
      <>
        Keep your operating system <strong>updated</strong>.
      </>,
      <>
        Install Bitget only from an <strong>official source</strong>.
      </>,
      <>
        Use a strong <strong>screen lock</strong> on your phone or computer.
      </>,
      <>
        Remove suspicious applications and browser extensions.
      </>,
      <>
        Be cautious with applications requesting unnecessary
        <strong> accessibility or device-control permissions</strong>.
      </>,
      <>
        Avoid sensitive account recovery actions on a device you suspect may
        be compromised.
      </>,
    ],
    verify:
      "Confirm that the device you use for Bitget is updated, locked and free from suspicious software.",
  },

  {
    title: "Understand security holds after changing settings",
    summary:
      "Bitget may temporarily restrict payments, withdrawals or P2P activity after certain security changes. This is a security measure, not necessarily an account problem.",
    steps: [
      <>
        Before changing a major security control, check whether Bitget warns
        about a <strong>temporary withdrawal or payment restriction</strong>.
      </>,
      <>
        Changing the login password may trigger a
        <strong> 24-hour restriction</strong>.
      </>,
      <>
        Changing or disabling the Fund Code may also trigger a
        <strong> 24-hour restriction</strong>.
      </>,
      <>
        Changing Google Authenticator can temporarily disable
        <strong> withdrawals and P2P trading</strong>.
      </>,
      <>
        Do not repeatedly change security settings because you think the
        temporary restriction means the setup failed.
      </>,
      <>
        Wait for the stated security period to expire and then verify the
        account again.
      </>,
    ],
    verify:
      "After a security change, confirm the new setting is active and understand any temporary restrictions before attempting another change.",
  },

  {
    title: "Secure the account after suspicious activity",
    summary:
      "An unfamiliar login, device, withdrawal address or security change should be treated as a possible compromise.",
    steps: [
      <>
        Stop unnecessary trading and withdrawals.
      </>,
      <>
        Move to a <strong>trusted device</strong> if possible.
      </>,
      <>
        Change your <strong>Bitget password</strong>.
      </>,
      <>
        Review and remove unfamiliar <strong>devices or sessions</strong>.
      </>,
      <>
        Review your <strong>Google Authenticator and passkey</strong> settings.
      </>,
      <>
        Review your <strong>withdrawal whitelist and saved addresses</strong>.
      </>,
      <>
        Review your <strong>Fund Code and anti-phishing code</strong>.
      </>,
      <>
        Preserve suspicious transaction information and other evidence.
      </>,
      <>
        Use only Bitget's <strong>official support channel</strong> for help.
      </>,
    ],
    verify:
      "Do not return to normal activity until you have identified and addressed the source of the suspicious access.",
  },
];

export default function BitgetSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR BITGET ACCOUNT"
        title="Build multiple layers of protection around your exchange account."
      >
        Bitget provides several security controls that work together. Start
        with strong authentication, then add anti-phishing protection,
        withdrawal controls and device security.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Bitget exchange security is not the same as Bitget Wallet security.</strong>

          <p>
            This guide covers your <strong>Bitget exchange account</strong>.
            We will create a separate Bitget Wallet guide for self-custody
            assets and wallet credentials.
          </p>

          <p>
            Never give anyone your password, verification code, Fund Code,
            authenticator code, private key or recovery phrase.
          </p>

          <Explain term="What should I never share?">
            Never share your Bitget password, Google Authenticator code,
            verification code, Fund Code, private key or recovery phrase.
            Someone claiming to be support does not need these secrets to
            legitimately help you.
          </Explain>

          <Explain term="What is the anti-phishing code?">
            Bitget's anti-phishing code is a unique identifier you configure
            in your security settings. Bitget says it can appear in official
            emails and SMS messages, helping you distinguish legitimate
            communications from phishing attempts.
          </Explain>

          <Explain term="Why did Bitget temporarily restrict my withdrawals?">
            Certain security changes can trigger a temporary security hold.
            For example, Bitget states that changing the login password, Fund
            Code or Google Authenticator can temporarily restrict financial
            functions. This is designed to protect the account after sensitive
            security changes.
          </Explain>

          <Explain term="What if someone contacts me claiming to be Bitget Support?">
            Do not give them your security secrets. Stop communicating through
            the unsolicited channel and independently open the official Bitget
            app or website to contact support.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>BITGET EXCHANGE SECURITY</small>

          <h2>Secure the account before putting serious value into it.</h2>

          <p>
            Work through the controls below one at a time. After changing a
            setting, verify that the protection is actually active.
          </p>
        </div>

        <div className="grid">
          {bitgetGuides.map((guide) => (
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
    <strong>Bitget security is not a one-time task.</strong>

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