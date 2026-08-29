import { Hero, Card, Steps } from "@/components/ui";

const payoneerChecks = [
  {
    title: "Turn on two-step verification",
    summary:
      "Add another layer of protection so a stolen Payoneer password is less likely to be enough to access your account.",
    steps: [
      <>
        Open the official <strong>Payoneer app</strong> or website and sign in
        normally.
      </>,
      <>
        Open your <strong>profile</strong>.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Security settings</strong>.
      </>,
      <>
        Select <strong>Two-step verification</strong>.
      </>,
      <>
        Review the available verification methods.
      </>,
      <>
        Where available, consider using the <strong>Payoneer mobile app</strong>
        to approve secured actions.
      </>,
      <>
        Follow the instructions shown by Payoneer and complete the setup.
      </>,
    ],
    verify:
      "Return to Two-step verification and confirm that your chosen protection method is active.",
  },

  {
    title: "Use mobile-app approval when available",
    summary:
      "Payoneer's mobile-app verification can require you to approve secured actions directly from the Payoneer app.",
    steps: [
      <>
        Make sure you have the official <strong>Payoneer mobile app</strong>
        installed.
      </>,
      <>
        Sign in to the app.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Security settings</strong>.
      </>,
      <>
        Select <strong>Two-step verification</strong>.
      </>,
      <>
        If available, choose <strong>Use mobile app to approve actions</strong>.
      </>,
      <>
        Follow Payoneer's instructions to complete activation.
      </>,
      <>
        When a secured action produces an approval request, check what you are
        being asked to approve before accepting it.
      </>,
    ],
    verify:
      "Confirm that mobile-app approval is active and that you can recognize the action being requested before approving it.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Payoneer password should be unique and protected from anyone trying to obtain it.",
    steps: [
      <>
        Open your Payoneer <strong>Security settings</strong>.
      </>,
      <>
        Find the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use on another important
        account.
      </>,
      <>
        Avoid predictable information such as birthdays, names or simple
        number patterns.
      </>,
      <>
        Store the password securely, preferably in a reputable password
        manager.
      </>,
      <>
        Never send your password through <strong>email, chat or social
        media</strong>.
      </>,
    ],
    verify:
      "Confirm that the password change was successful and that you can sign in normally using the new password.",
  },

  {
    title: "Review your verification methods",
    summary:
      "Make sure the phone number, authenticator or mobile device used for verification is still under your control.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Security settings</strong>.
      </>,
      <>
        Open <strong>Two-step verification</strong>.
      </>,
      <>
        Review the verification method currently associated with your account.
      </>,
      <>
        Check that the <strong>phone number</strong> receiving verification
        information is still yours.
      </>,
      <>
        If you use an authenticator app, confirm that you still control the
        device containing it.
      </>,
      <>
        Update outdated verification information using Payoneer's official
        process.
      </>,
    ],
    verify:
      "Confirm that every active verification method belongs to you and remains accessible.",
  },

  {
    title: "Protect your registered email address",
    summary:
      "Your email account can be an important part of your Payoneer account security and recovery.",
    steps: [
      <>
        Review the <strong>email address</strong> registered with Payoneer.
      </>,
      <>
        Confirm that you still control the email account.
      </>,
      <>
        Use a strong, unique password for the email account.
      </>,
      <>
        Enable <strong>multi-factor authentication</strong> on the email
        account where available.
      </>,
      <>
        Review recent activity on the email account for anything unfamiliar.
      </>,
      <>
        If your email account is compromised, secure it immediately and
        consider whether your Payoneer account may also be at risk.
      </>,
    ],
    verify:
      "Confirm that you can access your registered email account and that its own security protections are active.",
  },

  {
    title: "Review your account information",
    summary:
      "Keep your important personal and contact information accurate and under your control.",
    steps: [
      <>
        Open your Payoneer <strong>profile</strong>.
      </>,
      <>
        Review your <strong>personal information</strong>.
      </>,
      <>
        Check your <strong>email address</strong>.
      </>,
      <>
        Check your <strong>phone number</strong>.
      </>,
      <>
        Review other important account information shown by Payoneer.
      </>,
      <>
        Investigate any change you do not recognize.
      </>,
      <>
        Never change important account information because an unknown person
        tells you to do so.
      </>,
    ],
    verify:
      "Confirm that your important Payoneer account information is accurate and belongs to you.",
  },

  {
    title: "Review your Payoneer card",
    summary:
      "If you use a Payoneer card, protect the card separately from the online account.",
    steps: [
      <>
        Open the <strong>Cards</strong> section in the Payoneer app or account.
      </>,
      <>
        Review the cards associated with your account.
      </>,
      <>
        Confirm that every card shown is one you recognize.
      </>,
      <>
        Review recent <strong>card activity</strong>.
      </>,
      <>
        Never send your full card number through <strong>email, SMS or social
        media</strong>.
      </>,
      <>
        Never write your <strong>PIN</strong> on the card.
      </>,
      <>
        If your card is lost or stolen, report it to Payoneer immediately.
      </>,
    ],
    verify:
      "Confirm that the cards and recent card activity associated with your account are ones you recognize.",
  },

  {
    title: "Protect your card PIN",
    summary:
      "Your card PIN is a secret and should never be given to another person.",
    steps: [
      <>
        Never share your <strong>card PIN</strong>.
      </>,
      <>
        Do not write the PIN on the card.
      </>,
      <>
        Do not keep the PIN written beside the card.
      </>,
      <>
        Shield the keypad when entering your PIN at an <strong>ATM or
        POS</strong>.
      </>,
      <>
        Be aware of people standing close enough to observe your PIN.
      </>,
      <>
        If you believe someone has obtained your PIN, contact Payoneer through
        its <strong>official support channel</strong>.
      </>,
    ],
    verify:
      "Confirm that nobody else knows your card PIN and that you know how to report it if it becomes compromised.",
  },

  {
    title: "Verify payments before sending money",
    summary:
      "Before sending money, independently verify the recipient and every important transaction detail.",
    steps: [
      <>
        Stop before approving the payment.
      </>,
      <>
        Check the <strong>recipient name</strong>.
      </>,
      <>
        Check the <strong>payment details</strong>.
      </>,
      <>
        Check the <strong>amount and currency</strong>.
      </>,
      <>
        Review any payment reference or description.
      </>,
      <>
        If the request came through WhatsApp, email, SMS or social media,
        verify it through a separate trusted channel.
      </>,
      <>
        Do not let urgency or pressure prevent you from checking the final
        details.
      </>,
      <>
        Approve the payment only when everything matches what you intended.
      </>,
    ],
    verify:
      "Before approving the payment, confirm that the recipient, amount, currency and purpose are exactly what you intended.",
  },

  {
    title: "Watch for fake Payoneer websites",
    summary:
      "Phishing websites can look almost identical to legitimate Payoneer pages and may steal your credentials.",
    steps: [
      <>
        Be cautious with unexpected <strong>Payoneer login links</strong>.
      </>,
      <>
        Check the website address before entering credentials.
      </>,
      <>
        Look for spelling errors, strange words or unfamiliar domains.
      </>,
      <>
        Remember that Payoneer's official domain is{" "}
        <strong>payoneer.com</strong>.
      </>,
      <>
        Consider using a trusted bookmark or the official Payoneer app instead
        of following an unexpected login link.
      </>,
      <>
        Do not enter your password or verification information on a page you
        have not independently verified.
      </>,
    ],
    verify:
      "Before signing in, confirm that you are using the official Payoneer app or legitimate Payoneer website.",
  },

  {
    title: "Recognize fake Payoneer messages",
    summary:
      "Scammers may impersonate Payoneer through email, SMS, social media or other channels.",
    steps: [
      <>
        Be suspicious of messages demanding <strong>immediate action</strong>.
      </>,
      <>
        Do not click unexpected links.
      </>,
      <>
        Do not download unexpected attachments.
      </>,
      <>
        Never send your <strong>password, username or full card
        information</strong> through email, SMS or social media.
      </>,
      <>
        Be cautious if someone asks for an <strong>OTP</strong> or verification
        code.
      </>,
      <>
        Open Payoneer directly through the official app or a trusted bookmark
        instead of using the message's link.
      </>,
      <>
        Report suspicious communications through Payoneer's official support
        process.
      </>,
    ],
    verify:
      "Confirm account problems by signing in directly to Payoneer rather than trusting links or instructions from an unexpected message.",
  },

  {
    title: "Review security notifications",
    summary:
      "Payoneer can send notifications about account changes and unusual activity, helping you notice problems sooner.",
    steps: [
      <>
        Keep access to your registered <strong>email address</strong>.
      </>,
      <>
        Pay attention to notifications about <strong>account changes or
        transactions</strong>.
      </>,
      <>
        Read unexpected security notifications carefully.
      </>,
      <>
        If you receive a notification about an action you did not perform,
        investigate it immediately.
      </>,
      <>
        Do not assume an unexpected notification is harmless.
      </>,
      <>
        Contact Payoneer through its <strong>official support channel</strong>
        if you do not recognize the activity.
      </>,
    ],
    verify:
      "Confirm that important Payoneer security and transaction notifications can reach a contact method you control.",
  },

  {
    title: "Keep your device and browser updated",
    summary:
      "Your Payoneer account depends partly on the security of the device and browser you use to access it.",
    steps: [
      <>
        Install legitimate updates for your device's <strong>operating
        system</strong>.
      </>,
      <>
        Keep your web browser updated.
      </>,
      <>
        Install the official <strong>Payoneer mobile app</strong> only from a
        legitimate app store.
      </>,
      <>
        Use reputable security software where appropriate.
      </>,
      <>
        Avoid accessing sensitive financial accounts from devices you believe
        are infected or compromised.
      </>,
      <>
        Do not root or jailbreak a device that you use for sensitive financial
        activity.
      </>,
    ],
    verify:
      "Confirm that your device, browser and Payoneer app are receiving legitimate security updates.",
  },

  {
    title: "Be careful on public Wi-Fi",
    summary:
      "Public networks can increase the risk of exposing sensitive financial activity.",
    steps: [
      <>
        Avoid conducting sensitive Payoneer transactions on an{" "}
        <strong>untrusted public network</strong> when possible.
      </>,
      <>
        Prefer a trusted mobile connection or trusted Wi-Fi network.
      </>,
      <>
        Never ignore a browser security warning simply to access your account.
      </>,
      <>
        Make sure you are using the legitimate <strong>Payoneer
        website</strong>.
      </>,
      <>
        Sign out when you finish using Payoneer on a shared or public
        computer.
      </>,
    ],
    verify:
      "Before performing sensitive financial activity, confirm that you are using a trusted connection and legitimate Payoneer site or app.",
  },

  {
    title: "Know what to do if your card is lost or stolen",
    summary:
      "A lost Payoneer card should be reported quickly to reduce the risk of unauthorized use.",
    steps: [
      <>
        Treat a lost or stolen <strong>Payoneer card</strong> as a security
        issue.
      </>,
      <>
        Contact Payoneer immediately through its <strong>official support
        channel</strong>.
      </>,
      <>
        Ask about securing or replacing the affected card.
      </>,
      <>
        Review recent card activity for transactions you do not recognize.
      </>,
      <>
        If you suspect the card details were exposed, tell Payoneer when
        reporting the incident.
      </>,
    ],
    verify:
      "Confirm that Payoneer has recorded the lost or stolen card and follow the instructions provided for securing it.",
  },

  {
    title: "Know what to do after suspicious account activity",
    summary:
      "If you suspect that someone accessed your Payoneer account, stop normal activity and secure it immediately.",
    steps: [
      <>
        Stop approving additional payments or withdrawals.
      </>,
      <>
        Review recent <strong>account activity</strong>.
      </>,
      <>
        Review recent <strong>card activity</strong> if you use a Payoneer
        card.
      </>,
      <>
        Check your <strong>account information</strong> for unexpected
        changes.
      </>,
      <>
        Contact Payoneer immediately through its <strong>official support
        channel</strong>.
      </>,
      <>
        Change your <strong>password</strong> if you believe it may have been
        exposed.
      </>,
      <>
        Review and strengthen your <strong>two-step verification</strong>.
      </>,
      <>
        Preserve <strong>screenshots, transaction references, messages and
        other evidence</strong>.
      </>,
    ],
    verify:
      "Do not return to normal financial activity until the suspicious access or transaction has been investigated and the account has been secured.",
  },

  {
    title: "Report phishing and suspicious communications",
    summary:
      "Reporting suspicious messages can help protect both your account and other users.",
    steps: [
      <>
        Do not click links in the suspicious message.
      </>,
      <>
        Do not reply with your <strong>password, username, OTP or card
        information</strong>.
      </>,
      <>
        Preserve the suspicious message as evidence.
      </>,
      <>
        Use Payoneer's official <strong>support or reporting process</strong>.
      </>,
      <>
        If you receive a suspicious email, follow Payoneer's current reporting
        instructions rather than replying to the sender.
      </>,
      <>
        If money or account access is at risk, contact Payoneer immediately.
      </>,
    ],
    verify:
      "Confirm that the suspicious communication has been reported through an official Payoneer channel and that you have not disclosed your security secrets.",
  },
];

export default function PayoneerSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR PAYONEER ACCOUNT"
        title="Secure your Payoneer Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Payoneer Account protects more than a login.</strong>

          <p>
            It can connect you to international payments, cards, personal
            information and financial activity.
          </p>

          <p>
            Payoneer uses multiple security layers, including{" "}
            <strong>two-step verification</strong>, fraud monitoring and
            adaptive authentication. Your own security habits are still an
            important part of protecting the account.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>PAYONEER ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Payoneer features can vary by account, device and location. Use the
            security settings shown in your own Payoneer app or account and
            verify each protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {payoneerChecks.map((check) => (
            <Card title={check.title} key={check.title}>
              <p>{check.summary}</p>

              <Steps label="Click to see protection steps">
                <h4>Step-by-step</h4>

                <ol>
                  {check.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>

                <p>
                  <strong>VERIFY:</strong> {check.verify}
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
    <strong>Payoneer security is not a one-time task.</strong>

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