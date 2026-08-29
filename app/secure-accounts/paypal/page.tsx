import { Hero, Card, Steps } from "@/components/ui";

const paypalChecks = [
  {
    title: "Turn on two-step verification",
    summary:
      "Add another layer of protection so a stolen PayPal password is less likely to be enough to access your account.",
    steps: [
      <>
        Open PayPal in a <strong>web browser</strong> and sign in normally.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Security</strong>.
      </>,
      <>
        Find <strong>2-step verification</strong>.
      </>,
      <>
        Select <strong>Set Up</strong>.
      </>,
      <>
        Choose an available verification method and follow PayPal's
        instructions.
      </>,
      <>
        Complete the verification process.
      </>,
      <>
        Return to the security settings and confirm that{" "}
        <strong>2-step verification</strong> is active.
      </>,
    ],
    verify:
      "Confirm that 2-step verification is shown as active in your PayPal security settings.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your PayPal password should be unique and should not be reused on another important account.",
    steps: [
      <>
        Open PayPal and go to <strong>Settings</strong>.
      </>,
      <>
        Open the available <strong>Security</strong> settings.
      </>,
      <>
        Find the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use anywhere else.
      </>,
      <>
        Avoid using easily guessed personal information such as your birthday,
        name or phone number.
      </>,
      <>
        Store the password securely, preferably in a reputable password
        manager.
      </>,
      <>
        Never give your PayPal password to someone claiming to be PayPal
        support.
      </>,
    ],
    verify:
      "Confirm that the password has been changed successfully if you changed it, and sign in normally using the new password.",
  },

  {
    title: "Review your remembered devices and logins",
    summary:
      "Check the devices and browsers PayPal remembers for account access and remove anything you do not recognize.",
    steps: [
      <>
        Open PayPal in a <strong>web browser</strong>.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Select <strong>Security</strong>.
      </>,
      <>
        Look for <strong>Manage your logins</strong> or the available
        remembered-device setting.
      </>,
      <>
        Review the devices or browsers listed.
      </>,
      <>
        If you recognize a device and still use it, no action may be
        necessary.
      </>,
      <>
        If you do not recognize a device, select it and review the available
        removal option.
      </>,
      <>
        Remove an unfamiliar remembered device where appropriate.
      </>,
    ],
    verify:
      "Review the remembered-device list again and confirm that the devices or browsers remaining are ones you recognize and control.",
  },

  {
    title: "Create a passkey when available",
    summary:
      "A passkey can let you sign in using your device's existing security, such as a fingerprint, face scan or device passcode.",
    steps: [
      <>
        Open your <strong>PayPal account</strong>.
      </>,
      <>
        Open the available <strong>Security</strong> settings.
      </>,
      <>
        Look for <strong>Passkeys</strong> or the available passkey option.
      </>,
      <>
        If the feature is available on your device, choose the option to
        create a passkey.
      </>,
      <>
        Follow the device authentication instructions.
      </>,
      <>
        Complete the setup using your device's supported security method.
      </>,
      <>
        Return to the passkey setting and confirm that the passkey was added
        successfully.
      </>,
      <>
        Never approve an authentication request because an unknown person told
        you to do so.
      </>,
    ],
    verify:
      "Confirm that the passkey you created is listed in your PayPal security settings.",
  },

  {
    title: "Review your email address and phone number",
    summary:
      "Keep the contact information used to access and recover your PayPal account under your control.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Review the <strong>email addresses</strong> associated with your PayPal
        account.
      </>,
      <>
        Review the <strong>phone numbers</strong> associated with your account.
      </>,
      <>
        Confirm that the information belongs to you and is still accessible.
      </>,
      <>
        Remove outdated information where appropriate.
      </>,
      <>
        Never add another person's email address or phone number because an
        unknown person tells you to.
      </>,
    ],
    verify:
      "Confirm that your important PayPal contact and recovery information belongs to you and remains accessible.",
  },

  {
    title: "Review your payment methods",
    summary:
      "Check the cards and bank accounts connected to PayPal and remove anything you no longer use or recognize.",
    steps: [
      <>
        Open your PayPal <strong>Wallet</strong>.
      </>,
      <>
        Review the <strong>cards</strong> linked to your account.
      </>,
      <>
        Review the <strong>bank accounts</strong> linked to your account.
      </>,
      <>
        Identify any payment method you do not recognize.
      </>,
      <>
        Remove payment methods you no longer need where appropriate.
      </>,
      <>
        If you discover an unfamiliar payment method, treat it as a possible
        account-security issue.
      </>,
      <>
        Contact PayPal through its <strong>official support channel</strong> if
        you cannot safely resolve the issue yourself.
      </>,
    ],
    verify:
      "Confirm that every payment method connected to your PayPal account is one you recognize and intentionally use.",
  },

  {
    title: "Review automatic payments",
    summary:
      "Automatic payments can continue charging a linked payment method, so review the merchants and subscriptions you have authorized.",
    steps: [
      <>
        Open your PayPal account.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Find the area for <strong>Payments</strong> or automatic payments.
      </>,
      <>
        Review the merchants and services with permission to charge your
        PayPal account.
      </>,
      <>
        Identify subscriptions or merchants you no longer recognize or use.
      </>,
      <>
        Review the available option to <strong>cancel</strong> an automatic
        payment where appropriate.
      </>,
      <>
        Do not cancel an unfamiliar payment blindly if you first need to
        investigate a possible account compromise.
      </>,
    ],
    verify:
      "Confirm that the automatic payments remaining on your account are merchants or services you recognize and intentionally authorized.",
  },

  {
    title: "Review your PayPal activity",
    summary:
      "Regularly checking your transactions can help you notice payments, transfers or other activity you did not initiate.",
    steps: [
      <>
        Open your PayPal account.
      </>,
      <>
        Open <strong>Activity</strong>.
      </>,
      <>
        Review recent payments and other account activity.
      </>,
      <>
        Check the <strong>amount</strong>, recipient or merchant for important
        transactions.
      </>,
      <>
        Investigate any transaction you do not recognize.
      </>,
      <>
        If something is suspicious, preserve the relevant transaction details
        before contacting PayPal.
      </>,
    ],
    verify:
      "Confirm that the recent transactions in your PayPal activity are ones you recognize and authorized.",
  },

  {
    title: "Verify payments before sending money",
    summary:
      "A convincing request can still be fraudulent. Verify the recipient and amount before confirming a PayPal payment.",
    steps: [
      <>
        Stop before confirming the payment.
      </>,
      <>
        Check the <strong>recipient</strong>.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        Review the payment description or other transaction details.
      </>,
      <>
        If the request came through WhatsApp, email, SMS or social media, verify
        the request through a separate trusted channel.
      </>,
      <>
        Do not allow urgency or pressure to replace verification.
      </>,
      <>
        Confirm the final details inside PayPal before approving the payment.
      </>,
    ],
    verify:
      "Before confirming a payment, make sure the recipient, amount and purpose match exactly what you intended.",
  },

  {
    title: "Recognize fake PayPal messages",
    summary:
      "Scammers may impersonate PayPal to steal passwords, codes, payment information or money.",
    steps: [
      <>
        Be cautious with unexpected messages claiming there is a problem with
        your <strong>PayPal account</strong>.
      </>,
      <>
        Do not click a suspicious link simply because the message uses the
        PayPal name or logo.
      </>,
      <>
        Do not call a phone number provided in a suspicious message.
      </>,
      <>
        Do not download unexpected attachments.
      </>,
      <>
        Never provide your <strong>password, verification code or sensitive
        account information</strong> to someone contacting you unexpectedly.
      </>,
      <>
        Open PayPal directly through a trusted browser or the official app
        instead.
      </>,
      <>
        Check your account activity there rather than trusting the message.
      </>,
    ],
    verify:
      "Confirm account problems by signing in to PayPal directly rather than using links or phone numbers supplied by an unexpected message.",
  },

  {
    title: "Verify that a payment was actually received",
    summary:
      "Do not rely on screenshots, emails or messages claiming that someone has paid you.",
    steps: [
      <>
        Open PayPal directly.
      </>,
      <>
        Open <strong>Activity</strong>.
      </>,
      <>
        Look for the payment in your actual PayPal account.
      </>,
      <>
        Check the <strong>payment status</strong>.
      </>,
      <>
        Confirm the amount and sender.
      </>,
      <>
        Do not ship goods or provide a service based only on a payment email or
        screenshot.
      </>,
      <>
        If the payment does not appear in your PayPal account, treat the claim
        as unverified.
      </>,
    ],
    verify:
      "Only treat a payment as received after confirming it inside your actual PayPal account.",
  },

  {
    title: "Know what to do after suspicious activity",
    summary:
      "If you discover unauthorized activity, stop normal use and secure the account before continuing.",
    steps: [
      <>
        Stop sending or approving additional payments.
      </>,
      <>
        Review your <strong>Activity</strong>.
      </>,
      <>
        Review your <strong>remembered devices and logins</strong>.
      </>,
      <>
        Check your <strong>payment methods</strong>.
      </>,
      <>
        Review your <strong>automatic payments</strong>.
      </>,
      <>
        Change your <strong>password</strong> if you believe it may have been
        exposed.
      </>,
      <>
        Contact PayPal through its <strong>official Security Center or Help
        Center</strong> and report the suspected fraud.
      </>,
      <>
        Keep transaction references, screenshots and other evidence that may
        help with the investigation.
      </>,
    ],
    verify:
      "Obtain or retain the relevant PayPal case or report information and follow PayPal's instructions for securing the account.",
  },
];

export default function PayPalSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR PAYPAL ACCOUNT"
        title="Secure your PayPal Account."
      >
        Work through these settings one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your PayPal Account may protect more than you realize.</strong>

          <p>
            It can be connected to payment cards, bank accounts, subscriptions
            and other financial activity. Protecting the account therefore
            means protecting more than one login.
          </p>

          <p>
            When money is involved, slow down. Verify the recipient, amount and
            transaction details before approving anything.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>PAYPAL ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Open a section to see the practical steps. After making a change,
            use the verification point to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {paypalChecks.map((check) => (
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
    <strong>Paypal security is not a one-time task.</strong>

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