import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const binanceGuides = [
  {
    title: "Use a strong, unique password",
    summary:
      "Your Binance password protects access to your exchange account and the assets connected to it.",
    steps: [
      <>
        Sign in to your <strong>Binance account</strong>.
      </>,
      <>
        Open your profile and go to <strong>Security</strong>.
      </>,
      <>
        Find the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use on another account.
      </>,
      <>
        Avoid passwords based on your <strong>name, birthday, phone number or
        other easily guessed information</strong>.
      </>,
      <>
        Store the password securely, preferably in a reputable
        <strong> password manager</strong>.
      </>,
      <>
        Never give your Binance <strong>password</strong> to another person.
      </>,
    ],
    verify:
      "Confirm that the new password has been accepted and that you can sign in normally with it.",
  },

  {
    title: "Enable strong two-factor authentication",
    summary:
      "2FA adds another verification layer when you sign in or perform sensitive actions. Binance supports several 2FA methods.",
    steps: [
      <>
        Open your Binance <strong>Security</strong> settings.
      </>,
      <>
        Find <strong>Two-factor authentication</strong>.
      </>,
      <>
        Review the available authentication methods.
      </>,
      <>
        Prefer an <strong>authenticator app</strong> or compatible
        <strong> hardware security key</strong> where available.
      </>,
      <>
        Follow Binance's instructions to connect your chosen authentication
        method.
      </>,
      <>
        Complete the required <strong>verification code or security-key
        confirmation</strong>.
      </>,
      <>
        If Binance provides a backup or recovery key, store it somewhere
        secure and separate from your normal login credentials.
      </>,
    ],
    verify:
      "Return to Security and confirm that your chosen 2FA method is enabled.",
  },

  {
    title: "Consider a hardware security key",
    summary:
      "A physical security key provides strong protection against many remote phishing attacks because the attacker normally needs the physical key.",
    steps: [
      <>
        Open your Binance <strong>Security</strong> settings.
      </>,
      <>
        Find the available <strong>security key</strong> or authentication-key
        option.
      </>,
      <>
        Connect a compatible <strong>U2F/FIDO security key</strong>.
      </>,
      <>
        Follow the on-screen instructions.
      </>,
      <>
        Touch or activate the security key when prompted.
      </>,
      <>
        Give the registered key a recognizable name if Binance allows you to
        label it.
      </>,
      <>
        If you use a security key as an important recovery method, consider
        keeping a second trusted key in a secure location.
      </>,
    ],
    verify:
      "Confirm that the security key appears as a registered authentication method and that you recognize it.",
  },

  {
    title: "Set an anti-phishing code",
    summary:
      "Binance's anti-phishing code helps you distinguish genuine Binance communications from fake messages pretending to be Binance.",
    steps: [
      <>
        Open your Binance <strong>Security</strong> settings.
      </>,
      <>
        Find <strong>Anti-Phishing Code</strong>.
      </>,
      <>
        Choose the option to <strong>set your anti-phishing code</strong>.
      </>,
      <>
        Create a unique code that is difficult for another person to guess.
      </>,
      <>
        Do not use your <strong>password, PIN or other security secret</strong>
        as the code.
      </>,
      <>
        Confirm the change using your configured
        <strong> authentication method</strong>.
      </>,
      <>
        Remember that the code is meant to help you recognize legitimate
        Binance communications.
      </>,
    ],
    verify:
      "Check a genuine Binance security communication and confirm that it contains the anti-phishing code you configured.",
  },

  {
    title: "Review authorized devices and account activity",
    summary:
      "Regularly reviewing devices and recent activity can help you detect unauthorized access before it becomes a larger problem.",
    steps: [
      <>
        Open your Binance <strong>Security</strong> settings.
      </>,
      <>
        Find <strong>Device Management</strong> or the available device and
        activity section.
      </>,
      <>
        Review the devices currently authorized to access your account.
      </>,
      <>
        Review recent <strong>login activity, IP addresses and timestamps</strong>
        where Binance provides them.
      </>,
      <>
        Investigate anything you do not recognize.
      </>,
      <>
        Remove or sign out an <strong>unrecognized device</strong>.
      </>,
      <>
        If you believe the account has been compromised, secure the account
        immediately rather than continuing normal trading activity.
      </>,
    ],
    verify:
      "Confirm that every authorized device and recent login activity belongs to you.",
  },

  {
    title: "Enable withdrawal address whitelisting",
    summary:
      "Withdrawal address whitelisting restricts outgoing crypto transfers to addresses you have approved.",
    steps: [
      <>
        Open your Binance <strong>Security</strong> settings.
      </>,
      <>
        Find <strong>Withdrawal Whitelist</strong> or the available
        <strong> Address Management</strong> settings.
      </>,
      <>
        Enable the <strong>withdrawal address whitelist</strong> if it suits
        the way you use Binance.
      </>,
      <>
        Add only wallet addresses that you have independently verified.
      </>,
      <>
        Give each approved address a recognizable <strong>label</strong>.
      </>,
      <>
        Confirm the address and network carefully before approving it.
      </>,
      <>
        Remember that adding an address may involve a
        <strong>security waiting period</strong> before it can be used.
      </>,
    ],
    verify:
      "Review the whitelist and confirm that every approved withdrawal address belongs to a wallet or destination you intentionally added.",
  },

  {
    title: "Verify the network before withdrawing crypto",
    summary:
      "Choosing the wrong blockchain network can result in funds being sent incorrectly or becoming difficult or impossible to recover.",
    steps: [
      <>
        Open <strong>Assets</strong> and choose the crypto you intend to
        withdraw.
      </>,
      <>
        Select <strong>Withdraw</strong>.
      </>,
      <>
        Enter or paste the recipient's <strong>wallet address</strong>.
      </>,
      <>
        Check the <strong>network</strong> selected by Binance.
      </>,
      <>
        Confirm that the receiving wallet supports that exact network.
      </>,
      <>
        Compare the first and last characters of the destination address with
        the address you intended to use.
      </>,
      <>
        Check the <strong>amount, network and destination</strong> again before
        submitting the withdrawal.
      </>,
      <>
        Never rely only on an address copied from an unexpected message.
      </>,
    ],
    verify:
      "Before confirming a withdrawal, independently verify the recipient, network and amount.",
  },

  {
    title: "Protect your withdrawal addresses",
    summary:
      "A crypto address is not enough by itself. You also need to verify the network, recipient and intended transaction before approving a transfer.",
    steps: [
      <>
        Save frequently used addresses only after independently verifying
        them.
      </>,
      <>
        Use a clear <strong>address label</strong> so you know exactly who or
        what the address belongs to.
      </>,
      <>
        Do not change a saved address because someone sends you a message
        claiming the old address is no longer valid.
      </>,
      <>
        When adding a new address, verify it through a
        <strong> trusted independent channel</strong>.
      </>,
      <>
        If Binance provides a security delay for a new withdrawal address,
        treat that delay as a protection rather than trying to bypass it.
      </>,
      <>
        Review your <strong>withdrawal whitelist</strong> periodically.
      </>,
    ],
    verify:
      "Confirm that each saved withdrawal address is still correct, necessary and controlled by the intended recipient.",
  },

  {
    title: "Secure Binance API keys",
    summary:
      "API keys can give applications access to your Binance account. Give them only the permissions they actually need.",
    steps: [
      <>
        Open <strong>API Management</strong> in your Binance account.
      </>,
      <>
        Review all existing <strong>API keys</strong>.
      </>,
      <>
        Identify keys you no longer use.
      </>,
      <>
        Delete or disable unnecessary keys.
      </>,
      <>
        Give each remaining key the <strong>minimum permissions</strong>
        required for its purpose.
      </>,
      <>
        Avoid enabling <strong>withdrawal permissions</strong> unless they are
        genuinely necessary.
      </>,
      <>
        Use <strong>IP restrictions</strong> for API keys where your setup
        supports a stable trusted IP address.
      </>,
      <>
        Never publish API keys or secret keys in source code, screenshots,
        messages or public repositories.
      </>,
    ],
    verify:
      "Confirm that every active API key has a legitimate purpose, minimum permissions and appropriate access restrictions.",
  },

  {
    title: "Protect P2P transactions",
    summary:
      "P2P transactions introduce additional social-engineering and payment risks, so verify the counterparty and payment evidence carefully.",
    steps: [
      <>
        Use Binance's official <strong>P2P</strong> marketplace rather than
        moving the transaction to an unknown platform because someone asks you
        to.
      </>,
      <>
        Review the counterparty's <strong>profile, completion information and
        transaction history</strong> where Binance displays them.
      </>,
      <>
        Keep communication within the appropriate
        <strong> Binance P2P process</strong>.
      </>,
      <>
        Never release crypto simply because someone sends you a
        <strong> screenshot</strong> claiming that payment was completed.
      </>,
      <>
        Confirm the actual payment in your own bank or payment account.
      </>,
      <>
        Do not allow another person to pressure you into releasing assets
        before you have independently confirmed the payment.
      </>,
    ],
    verify:
      "Release crypto only after you independently confirm the actual payment in the receiving account.",
  },

  {
    title: "Recognize Binance phishing",
    summary:
      "Attackers may impersonate Binance through email, SMS, social media, fake websites and fake support accounts.",
    steps: [
      <>
        Do not click an unexpected <strong>Binance login link</strong>.
      </>,
      <>
        Open Binance through your saved bookmark or another trusted route.
      </>,
      <>
        Check the <strong>website address</strong> carefully before entering
        credentials.
      </>,
      <>
        Look for your configured <strong>anti-phishing code</strong> in genuine
        Binance communications.
      </>,
      <>
        Never give anyone your <strong>password, 2FA code, API secret or
        recovery information</strong>.
      </>,
      <>
        Be suspicious of anyone promising to recover lost crypto or asking you
        to transfer assets to a supposed <strong>secure wallet</strong>.
      </>,
      <>
        Treat urgent requests involving withdrawals or account verification as
        suspicious until independently verified.
      </>,
    ],
    verify:
      "Before entering credentials or approving a transaction, independently confirm that you are using Binance's legitimate service.",
  },

  {
    title: "Secure your account after suspicious activity",
    summary:
      "If you discover an unfamiliar device, login, API key, withdrawal address or other warning sign, treat the account as potentially compromised.",
    steps: [
      <>
        Stop approving <strong>withdrawals or security changes</strong>.
      </>,
      <>
        Open Binance directly and go to <strong>Security</strong>.
      </>,
      <>
        Review <strong>authorized devices and recent account activity</strong>.
      </>,
      <>
        Remove unfamiliar <strong>devices</strong>.
      </>,
      <>
        Review and revoke unfamiliar <strong>API keys</strong>.
      </>,
      <>
        Review <strong>withdrawal addresses</strong> and whitelist settings.
      </>,
      <>
        Change your <strong>password</strong>.
      </>,
      <>
        Review and strengthen your <strong>2FA</strong>.
      </>,
      <>
        Check your <strong>email account</strong> because email access may be
        involved in Binance security confirmations.
      </>,
      <>
        If funds have moved without your authorization, preserve transaction
        information and contact Binance through its official support process.
      </>,
    ],
    verify:
      "Do not resume normal trading or withdrawals until your devices, password, 2FA, API keys and withdrawal settings are under your control.",
  },
];

export default function BinanceSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR BINANCE ACCOUNT"
        title="Protect the exchange account that protects your crypto."
      >
        Binance accounts can provide access to trading, deposits, withdrawals,
        P2P transactions and other crypto services. Protect the account before
        focusing on convenience.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with account access, then protect withdrawals.</strong>

          <p>
            A compromised exchange account can expose funds quickly. Start with
            your <strong>password, 2FA and authorized devices</strong>, then
            protect withdrawal addresses and connected applications.
          </p>

          <p>
            Crypto transactions can be difficult or impossible to reverse.
            Always verify the <strong>recipient, network and amount</strong>
            before approving a transaction.
          </p>

          <Explain term="What should I never share?">
            Never give anyone your Binance password, 2FA code, API secret,
            recovery information or other authentication credentials. Binance
            support should not require you to reveal these secrets.
          </Explain>

          <Explain term="Why is email security important for Binance?">
            Binance uses email for important account and withdrawal security
            processes. If someone controls your email account, they may be in a
            stronger position to interfere with security confirmations. Protect
            your email account with the same seriousness as your Binance
            account.
          </Explain>

          <Explain term="What if someone says they can recover my crypto?">
            Be extremely cautious. Never send crypto, passwords, private keys or
            recovery information to someone claiming they can recover your
            funds. Use Binance's official support channels instead.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>BINANCE ACCOUNT SECURITY</small>

          <h2>Protect access, withdrawals and connected services.</h2>

          <p>
            Work through these checks one at a time. After each important
            change, use the VERIFY section to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {binanceGuides.map((guide) => (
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
    <strong>Binance security is not a one-time task.</strong>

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