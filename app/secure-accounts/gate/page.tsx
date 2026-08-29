import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const gateGuides = [
  {
    title: "Use a strong, unique Gate password",
    summary:
      "Your Gate login password protects access to an account that may control valuable assets. Never reuse it on another important service.",
    steps: [
      <>
        Open <strong>Gate</strong> through the official app or website.
      </>,
      <>
        Open your <strong>Security Settings</strong>.
      </>,
      <>
        Find the option for your <strong>Login Password</strong>.
      </>,
      <>
        Create a strong password using a combination of
        <strong> uppercase and lowercase letters, numbers and symbols</strong>.
      </>,
      <>
        Make the password <strong>unique to Gate</strong>.
      </>,
      <>
        Store it in a trusted <strong>password manager</strong>.
      </>,
    ],
    verify:
      "Confirm that your Gate password is unique and is not reused for your email, banking or other important accounts.",
  },

  {
    title: "Enable two-step verification",
    summary:
      "Gate supports additional authentication for account access and sensitive actions. Use an authenticator-based method where available.",
    steps: [
      <>
        Open your Gate account and go to <strong>Security Settings</strong>.
      </>,
      <>
        Find the available <strong>two-step verification</strong> or
        authenticator setting.
      </>,
      <>
        If using Google Authenticator, open the authenticator app on your
        phone.
      </>,
      <>
        Scan the QR code displayed by Gate or enter the
        <strong> setup key</strong> manually.
      </>,
      <>
        Enter the current <strong>verification code</strong>.
      </>,
      <>
        Complete any additional Gate verification requested during setup.
      </>,
      <>
        Store the authenticator recovery information securely in case you
        change devices.
      </>,
    ],
    verify:
      "Return to Gate Security Settings and confirm that two-step verification is enabled.",
  },

  {
    title: "Set a strong Fund Password",
    summary:
      "Gate uses a separate Fund Password for sensitive financial operations. It should not be the same as your login password.",
    steps: [
      <>
        Open <strong>Security Settings</strong>.
      </>,
      <>
        Find <strong>Fund Password</strong>.
      </>,
      <>
        Create a strong password that is
        <strong> different from your login password</strong>.
      </>,
      <>
        Avoid using your banking PIN, birthday or another easily guessed
        number.
      </>,
      <>
        Store the Fund Password securely.
      </>,
      <>
        Never give it to someone claiming to be Gate Support.
      </>,
    ],
    verify:
      "Confirm that your Fund Password is enabled and different from your Gate login password.",
  },

  {
    title: "Set an anti-phishing code",
    summary:
      "Gate's anti-phishing code helps you identify genuine Gate communications and distinguish them from phishing messages.",
    steps: [
      <>
        Open <strong>Security Settings</strong>.
      </>,
      <>
        Find <strong>Anti-Phishing Code</strong>.
      </>,
      <>
        Select the option to turn it on.
      </>,
      <>
        Create a unique code that you can recognize.
      </>,
      <>
        Complete the requested <strong>authentication verification</strong>.
      </>,
      <>
        Remember what your code looks like.
      </>,
      <>
        Check the code when you receive Gate communications that claim to be
        legitimate.
      </>,
      <>
        If the code is missing or incorrect, <strong>stop interacting with
        the message</strong>.
      </>,
    ],
    verify:
      "Confirm that your anti-phishing code is enabled and that you know exactly what the correct code should look like.",
  },

  {
    title: "Review security logs",
    summary:
      "Gate provides security logs that can help you identify recent account-security changes and suspicious activity.",
    steps: [
      <>
        Open <strong>Account Settings → Security Settings</strong>.
      </>,
      <>
        Find <strong>Security Logs</strong>.
      </>,
      <>
        Review recent security-related activity.
      </>,
      <>
        Look for changes you do not recognize, such as password or
        authentication changes.
      </>,
      <>
        Check the <strong>date and time</strong> of suspicious activity.
      </>,
      <>
        If something is unfamiliar, change your password and investigate the
        account before continuing normal activity.
      </>,
    ],
    verify:
      "Confirm that the recent security activity matches actions you personally performed.",
  },

  {
    title: "Enable withdrawal address protection",
    summary:
      "Gate's address-book and trusted-address controls can reduce the risk of withdrawing funds to an unauthorized destination.",
    steps: [
      <>
        Open <strong>Assets → Withdraw</strong>.
      </>,
      <>
        Select the cryptocurrency you intend to withdraw.
      </>,
      <>
        Choose <strong>On-chain Withdrawal</strong>.
      </>,
      <>
        Open <strong>Manage Addresses / Address Book</strong>.
      </>,
      <>
        Review existing withdrawal addresses.
      </>,
      <>
        Delete addresses you do not recognize or no longer need.
      </>,
      <>
        Add only addresses that you have independently verified.
      </>,
      <>
        Use trusted-address or verification-free settings only for addresses
        you are absolutely certain you control.
      </>,
    ],
    verify:
      "Confirm that every saved withdrawal address belongs to a destination you intentionally control.",
  },

  {
    title: "Be careful with trusted addresses",
    summary:
      "Gate's trusted-address feature can bypass some normal verification steps for future withdrawals. Convenience should never replace verification.",
    steps: [
      <>
        Open your <strong>Address Book</strong>.
      </>,
      <>
        Review every address marked as <strong>trusted</strong>.
      </>,
      <>
        Confirm the <strong>coin and network</strong> for each address.
      </>,
      <>
        Confirm that each address belongs to you or to an intentionally
        verified destination.
      </>,
      <>
        Remove any trusted address you no longer need.
      </>,
      <>
        Do not mark an address as trusted merely because someone sent it to you
        in a message.
      </>,
    ],
    verify:
      "Every trusted address should be one you independently verified and intentionally approved.",
  },

  {
    title: "Verify every withdrawal",
    summary:
      "Crypto withdrawals can be irreversible. Verify the recipient, asset, network, amount and any required memo or tag before confirming.",
    steps: [
      <>
        Confirm the <strong>recipient address</strong> from a trusted source.
      </>,
      <>
        Verify the <strong>asset</strong>.
      </>,
      <>
        Verify the <strong>network</strong> selected on Gate.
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
        Review all security prompts before confirming.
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
    title: "Understand Gate's 24-hour withdrawal protection",
    summary:
      "Gate may temporarily restrict withdrawals after security settings are changed. This is designed to give the account owner time to react if an attacker changed the settings.",
    steps: [
      <>
        Understand that changing or resetting certain
        <strong> security settings</strong> can trigger a withdrawal restriction.
      </>,
      <>
        Gate currently states that withdrawals may be disabled for
        <strong> 24 hours</strong> after certain security changes.
      </>,
      <>
        If you see a 24-hour withdrawal restriction after changing your own
        security settings, do not repeatedly change them.
      </>,
      <>
        Check your <strong>Security Logs</strong> to confirm when the change
        occurred.
      </>,
      <>
        Wait for the security period to expire before attempting the
        withdrawal again.
      </>,
      <>
        If the change was not made by you, treat the restriction as a possible
        warning that someone else accessed your account.
      </>,
    ],
    verify:
      "Confirm that the security change was intentional and understand when the withdrawal restriction should expire.",
  },

  {
    title: "Secure your email and phone",
    summary:
      "Your email address and phone number form part of your account-security chain and need their own protection.",
    steps: [
      <>
        Confirm that the <strong>email address</strong> linked to Gate is still
        yours.
      </>,
      <>
        Protect the email account with a <strong>unique password and MFA</strong>.
      </>,
      <>
        Confirm that your linked <strong>phone number</strong> is current.
      </>,
      <>
        Review your email account's active sessions and recovery methods.
      </>,
      <>
        Never give a Gate verification code to another person.
      </>,
      <>
        Treat unexpected password-reset or verification messages as possible
        warning signs.
      </>,
    ],
    verify:
      "Confirm that the email and phone channels connected to Gate are secure and under your control.",
  },

  {
    title: "Protect yourself from fake Gate support",
    summary:
      "Gate warns about scammers impersonating staff, claiming accounts are at risk and directing users to malicious links or private transfers.",
    steps: [
      <>
        Be suspicious of anyone who contacts you unexpectedly claiming to be
        <strong> Gate Support</strong>.
      </>,
      <>
        Never give them your <strong>password, Fund Password, verification
        codes or GateCodes</strong>.
      </>,
      <>
        Never install an application because someone claiming to be Gate
        Support tells you to.
      </>,
      <>
        Never transfer assets to a supposed
        <strong> secure, recovery or risk-control wallet</strong>.
      </>,
      <>
        Do not click links that claim your account will be closed or frozen
        unless you act immediately.
      </>,
      <>
        Open Gate yourself through the official website or app instead.
      </>,
    ],
    verify:
      "If someone approaches you about a supposed Gate security problem, independently open Gate rather than following their instructions.",
  },

  {
    title: "Verify Gate websites and messages",
    summary:
      "Phishing websites can look almost identical to a real exchange. Verify the domain before entering credentials.",
    steps: [
      <>
        Do not trust a Gate link simply because it arrived through
        <strong> email, SMS, Telegram, WhatsApp, Discord or social media</strong>.
      </>,
      <>
        Check the <strong>browser address bar</strong> carefully.
      </>,
      <>
        Look for unusual spelling, extra words or suspicious domains.
      </>,
      <>
        When in doubt, open Gate by entering the official address yourself.
      </>,
      <>
        Use Gate's <strong>official verification resources</strong> if you
        need to check a suspicious domain, email address or communication.
      </>,
    ],
    verify:
      "Confirm the Gate domain independently before entering your password or authentication code.",
  },

  {
    title: "Protect your device",
    summary:
      "Exchange security settings cannot fully protect an account if the device used to access it is compromised.",
    steps: [
      <>
        Keep your phone or computer's <strong>operating system updated</strong>.
      </>,
      <>
        Install Gate only from an <strong>official source</strong>.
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
      "Confirm that the device used for Gate is updated, locked and free from suspicious software.",
  },

  {
    title: "Secure the account after suspicious activity",
    summary:
      "An unfamiliar login, security change, withdrawal address or transaction should be treated as a potential account compromise.",
    steps: [
      <>
        Stop unnecessary trading and withdrawals.
      </>,
      <>
        Move to a <strong>trusted device</strong> if possible.
      </>,
      <>
        Change your <strong>Gate login password</strong>.
      </>,
      <>
        Change your <strong>Fund Password</strong> if you suspect it was exposed.
      </>,
      <>
        Review <strong>Security Logs</strong>.
      </>,
      <>
        Review your <strong>authentication settings</strong>.
      </>,
      <>
        Review and remove suspicious <strong>withdrawal addresses</strong>.
      </>,
      <>
        Preserve suspicious transaction hashes, addresses and other evidence.
      </>,
      <>
        Contact Gate through its <strong>official support channel</strong>.
      </>,
    ],
    verify:
      "Do not resume normal activity until you have identified and addressed the source of the suspicious access.",
  },
];

export default function GateSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR GATE ACCOUNT"
        title="Protect the exchange account before putting serious value into it."
      >
        Gate provides multiple layers of account and asset protection,
        including two-step verification, a Fund Password, anti-phishing
        protection, security logs and withdrawal-address controls.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Gate exchange security is different from wallet security.</strong>

          <p>
            This guide covers your <strong>Gate exchange account</strong>.
            A separate self-custody wallet has a different security model and
            may involve recovery phrases or private keys.
          </p>

          <p>
            Never give anyone your password, Fund Password, verification code,
            recovery phrase or private key.
          </p>

          <Explain term="What should I never share?">
            Never share your Gate password, Fund Password, SMS or email
            verification code, authenticator code, GateCode, recovery phrase
            or private key. Gate states that its staff will not ask for these
            secrets.
          </Explain>

          <Explain term="What is an anti-phishing code?">
            Gate's anti-phishing code is a personalized code you create in
            your security settings. Genuine Gate communications can display
            the code so you can distinguish them from phishing messages.
          </Explain>

          <Explain term="What is a trusted withdrawal address?">
            A trusted address is an address saved in Gate's address book that
            may be configured to skip some verification steps on future
            withdrawals. This makes the address especially important to verify
            before marking it as trusted.
          </Explain>

          <Explain term="Why can't I withdraw after changing a security setting?">
            Gate may temporarily disable withdrawals for 24 hours after
            certain security changes. This is an account-protection measure
            designed to give the legitimate account owner time to react if the
            change was unauthorized.
          </Explain>

          <Explain term="What if someone says my Gate account is at high risk?">
            Stop. This is a common scam pattern. Do not follow their links,
            install software, disclose security codes or transfer funds to a
            supposed security or recovery wallet. Open Gate independently and
            use its official support channel.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>GATE EXCHANGE SECURITY</small>

          <h2>Build the security layers before you need them.</h2>

          <p>
            Work through the controls one at a time. After changing a setting,
            verify that the protection is actually active.
          </p>
        </div>

        <div className="grid">
          {gateGuides.map((guide) => (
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
    <strong>Gate.io security is not a one-time task.</strong>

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