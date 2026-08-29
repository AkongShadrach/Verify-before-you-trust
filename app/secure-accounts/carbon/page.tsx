import { Hero, Card, Steps } from "@/components/ui";

const carbonChecks = [
  {
    title: "Protect your 6-digit Login PIN",
    summary:
      "Your Login PIN protects access to your Carbon account. Keep it private and never give it to another person.",
    steps: [
      <>
        Open the official <strong>Carbon app</strong>.
      </>,
      <>
        Use your <strong>6-digit Login PIN</strong> to sign in.
      </>,
      <>
        Never share your Login PIN with another person.
      </>,
      <>
        Do not use an obvious PIN that someone who knows you could easily
        guess.
      </>,
      <>
        Shield your screen when entering your PIN around other people.
      </>,
      <>
        If you believe your Login PIN has been exposed, use Carbon's official
        PIN-reset process.
      </>,
    ],
    verify:
      "Confirm that your 6-digit Login PIN is known only to you and that nobody can easily observe or guess it.",
  },

  {
    title: "Protect your 4-digit Transaction PIN",
    summary:
      "Carbon uses a separate 4-digit Transaction PIN to authorize transactions. Keep it different from your Login PIN.",
    steps: [
      <>
        Open the Carbon app and sign in with your <strong>6-digit Login
        PIN</strong>.
      </>,
      <>
        Tap <strong>Accounts</strong> at the bottom of the screen.
      </>,
      <>
        Tap <strong>Security Settings</strong>.
      </>,
      <>
        Select <strong>Change Transaction PIN</strong>.
      </>,
      <>
        Enter your <strong>6-digit Login PIN</strong> to verify your identity.
      </>,
      <>
        Enter the OTP sent by Carbon through the available verification
        channel.
      </>,
      <>
        Reset or create your <strong>4-digit Transaction PIN</strong>.
      </>,
      <>
        Never give the Transaction PIN to anyone, including someone claiming
        to be Carbon support.
      </>,
    ],
    verify:
      "Confirm that your 4-digit Transaction PIN is active and known only to you.",
  },

  {
    title: "Never share your OTP",
    summary:
      "Carbon specifically warns users never to disclose OTPs or verification codes to another person.",
    steps: [
      <>
        Treat every <strong>OTP</strong> as confidential.
      </>,
      <>
        Never read an OTP to an unexpected caller.
      </>,
      <>
        Never send an OTP through <strong>WhatsApp, SMS, email or social
        media</strong>.
      </>,
      <>
        If an OTP arrives for an action you did not initiate, stop and
        investigate.
      </>,
      <>
        Do not enter a verification code simply because someone says they are
        helping you.
      </>,
      <>
        If you suspect someone is trying to access your account, secure the
        account immediately.
      </>,
    ],
    verify:
      "Confirm that every OTP you use relates to an action you personally initiated.",
  },

  {
    title: "Keep the Carbon app updated",
    summary:
      "Carbon's current recovery guidance recommends updating the app to the latest version before resetting security credentials.",
    steps: [
      <>
        Open your device's legitimate <strong>App Store or Play Store</strong>.
      </>,
      <>
        Search for <strong>Carbon</strong>.
      </>,
      <>
        Check whether an update is available.
      </>,
      <>
        Install the update through the legitimate app store.
      </>,
      <>
        Do not install a Carbon update from an unsolicited APK or unknown
        website.
      </>,
      <>
        Open Carbon again after updating and confirm that the app works
        normally.
      </>,
    ],
    verify:
      "Confirm that you are using the current legitimate Carbon app rather than an unofficial copy.",
  },

  {
    title: "Protect your phone and SIM",
    summary:
      "Your phone number is closely connected to Carbon's verification and account-recovery process.",
    steps: [
      <>
        Use a strong <strong>screen lock</strong> on your phone.
      </>,
      <>
        Use fingerprint or Face ID where appropriate.
      </>,
      <>
        Keep your phone's operating system updated.
      </>,
      <>
        Keep your registered <strong>SIM</strong> under your control.
      </>,
      <>
        Investigate unexplained loss of mobile service.
      </>,
      <>
        Never hand your SIM to someone claiming they need it to fix your
        Carbon account.
      </>,
      <>
        If your phone or SIM is lost, contact Carbon through its official
        support channel.
      </>,
    ],
    verify:
      "Confirm that your phone, SIM and device lock remain under your control.",
  },

  {
    title: "Verify beneficiaries before sending money",
    summary:
      "A familiar name or urgent request does not prove that a transfer is safe.",
    steps: [
      <>
        Stop before confirming the transfer.
      </>,
      <>
        Check the <strong>recipient name</strong>.
      </>,
      <>
        Check the <strong>account number</strong>.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        If the request came through WhatsApp, SMS, social media or a phone
        call, verify it through another trusted channel.
      </>,
      <>
        Do not let urgency or pressure make you skip verification.
      </>,
      <>
        Enter your Transaction PIN only after confirming the final details.
      </>,
    ],
    verify:
      "Before authorizing a transfer, confirm that the recipient, account number and amount are exactly what you intended.",
  },

  {
    title: "Review your transaction history",
    summary:
      "Carbon records transactions in your account history and assigns a reference number to each transaction.",
    steps: [
      <>
        Sign in to your Carbon account.
      </>,
      <>
        Open your <strong>transaction history</strong>.
      </>,
      <>
        Review recent payments, transfers and other financial activity.
      </>,
      <>
        Check the <strong>date, amount and recipient</strong> of unfamiliar
        transactions.
      </>,
      <>
        Record the transaction's <strong>reference number</strong> if you need
        to report it.
      </>,
      <>
        Do not assume an unfamiliar transaction is legitimate simply because
        it appears in your history.
      </>,
    ],
    verify:
      "Confirm that the important transactions in your recent Carbon history were authorized by you.",
  },

  {
    title: "Protect your linked debit card",
    summary:
      "If you have linked a debit card to Carbon, protect its details just as carefully as your Carbon credentials.",
    steps: [
      <>
        Use only a legitimate <strong>Visa or Mastercard</strong> when Carbon
        requires a supported card.
      </>,
      <>
        Never share your <strong>debit-card PIN</strong>.
      </>,
      <>
        Never send your full card details to someone claiming to be Carbon
        support.
      </>,
      <>
        Never share the OTP used for a card-related verification.
      </>,
      <>
        Review your bank account and card activity if you suspect your card
        details were exposed.
      </>,
      <>
        Contact Carbon and the card-issuing bank through official channels if
        suspicious activity occurs.
      </>,
    ],
    verify:
      "Confirm that your linked card belongs to you and that you have not disclosed its PIN, full details or OTP.",
  },

  {
    title: "Beware of fake Carbon support",
    summary:
      "Carbon explicitly says it will not ask for your password, full card details or OTP. Treat such requests as a warning sign.",
    steps: [
      <>
        Be cautious when someone unexpectedly claims to be a{" "}
        <strong>Carbon representative</strong>.
      </>,
      <>
        Never provide your <strong>password, Login PIN or Transaction PIN</strong>.
      </>,
      <>
        Never provide an <strong>OTP</strong>.
      </>,
      <>
        Never provide your full card details.
      </>,
      <>
        Do not allow an unknown person to control your phone remotely.
      </>,
      <>
        Do not transfer money because someone claims it is necessary to secure
        your Carbon account.
      </>,
      <>
        End the conversation and contact Carbon through an official support
        channel.
      </>,
    ],
    verify:
      "Confirm unexpected support requests independently before taking action on your Carbon account.",
  },

  {
    title: "Avoid fake Carbon apps and websites",
    summary:
      "Fake applications and websites can capture your login credentials, PINs and verification information.",
    steps: [
      <>
        Download Carbon only from a <strong>legitimate app store</strong> or
        official Carbon distribution channel.
      </>,
      <>
        Do not install an APK sent to you unexpectedly.
      </>,
      <>
        Do not sign in through an unfamiliar link.
      </>,
      <>
        Be especially cautious with links received through{" "}
        <strong>WhatsApp, SMS, email or social media</strong>.
      </>,
      <>
        If you need Carbon support, open the official app or website directly.
      </>,
      <>
        Never enter your credentials into a page simply because it displays
        the Carbon logo.
      </>,
    ],
    verify:
      "Confirm that you are using an official Carbon app or website before entering any credentials.",
  },

  {
    title: "Do not trust fake transaction screenshots",
    summary:
      "A screenshot or message claiming that someone has paid you is not proof that money reached your Carbon account.",
    steps: [
      <>
        Do not release goods or services based only on a{" "}
        <strong>payment screenshot</strong>.
      </>,
      <>
        Open Carbon directly.
      </>,
      <>
        Check your <strong>transaction history</strong>.
      </>,
      <>
        Confirm that the payment is actually reflected in your account.
      </>,
      <>
        Check the amount and transaction reference where available.
      </>,
      <>
        If the payment does not appear in your account, stop and investigate
        before releasing anything.
      </>,
    ],
    verify:
      "Confirm the payment inside your own Carbon account rather than trusting a screenshot or message from another person.",
  },

  {
    title: "Reset your Login PIN safely",
    summary:
      "Carbon provides an official recovery process when you forget or need to reset your 6-digit Login PIN.",
    steps: [
      <>
        Update the Carbon app to the latest version.
      </>,
      <>
        Open Carbon and select <strong>Forgot PIN</strong> if the option is
        shown.
      </>,
      <>
        Enter your registered <strong>phone number and date of birth</strong>.
      </>,
      <>
        Answer your <strong>security question</strong>.
      </>,
      <>
        Enter the OTP sent to your registered phone number and email.
      </>,
      <>
        Create and confirm your new <strong>6-digit Login PIN</strong>.
      </>,
      <>
        If the process fails, contact Carbon Support and explain exactly where
        you became stuck.
      </>,
    ],
    verify:
      "Confirm that you can sign in normally using your new 6-digit Login PIN.",
  },

  {
    title: "Recover your account after losing your phone number",
    summary:
      "Carbon's current recovery guidance requires the new phone number to be linked to your BVN before Carbon can update it.",
    steps: [
      <>
        Contact your <strong>bank</strong> and link your new active phone
        number to your BVN.
      </>,
      <>
        Wait for the BVN information to be updated.
      </>,
      <>
        Contact Carbon through its official support channel.
      </>,
      <>
        Request a <strong>Phone Number Change</strong>.
      </>,
      <>
        Provide your new active phone number as requested by Carbon.
      </>,
      <>
        Complete any additional verification Carbon requires.
      </>,
    ],
    verify:
      "Confirm that your new phone number has been officially updated with Carbon before relying on it for account recovery.",
  },

  {
    title: "Temporarily block your account after suspected fraud",
    summary:
      "Carbon provides a web-based process for temporarily deactivating an account when you suspect unauthorized activity.",
    steps: [
      <>
        Stop making transactions while you investigate.
      </>,
      <>
        Open Carbon's official account portal directly.
      </>,
      <>
        Select <strong>Suspicious Activity</strong>.
      </>,
      <>
        Enter the phone number linked to your Carbon account.
      </>,
      <>
        Provide the reason for blocking the account.
      </>,
      <>
        Enter the OTP sent to your phone.
      </>,
      <>
        Submit the request to deactivate the account.
      </>,
      <>
        Contact Carbon Support and report what happened.
      </>,
    ],
    verify:
      "Confirm that the account has been deactivated and that Carbon Support has received your fraud report.",
  },

  {
    title: "Report an unauthorized transaction",
    summary:
      "Carbon asks customers to review the transaction details and provide specific information when reporting suspected fraud.",
    steps: [
      <>
        Review the transaction <strong>date and amount</strong>.
      </>,
      <>
        Check the <strong>recipient's name</strong> where available.
      </>,
      <>
        Record the transaction's <strong>reference number</strong>.
      </>,
      <>
        Explain how you discovered the suspicious transaction.
      </>,
      <>
        Preserve relevant <strong>screenshots or messages</strong>.
      </>,
      <>
        Secure your account by changing your Login PIN if necessary.
      </>,
      <>
        Contact Carbon through its official support channel.
      </>,
      <>
        Follow Carbon's instructions during the investigation.
      </>,
    ],
    verify:
      "Confirm that Carbon has received your report and that you have preserved the transaction information needed for the investigation.",
  },

  {
    title: "Keep your recovery information accessible",
    summary:
      "Carbon's recovery process can depend on your registered phone number, email, date of birth, security question and OTP access.",
    steps: [
      <>
        Confirm that your registered <strong>phone number</strong> is active.
      </>,
      <>
        Confirm that you can access the <strong>email address</strong>
        associated with your account.
      </>,
      <>
        Remember your <strong>security-question answer</strong>.
      </>,
      <>
        Do not give recovery information to another person.
      </>,
      <>
        If your phone number changes, follow Carbon's official phone-number
        update process.
      </>,
      <>
        Keep your email account protected with a strong password and
        multi-factor authentication where available.
      </>,
    ],
    verify:
      "Confirm that you can access the phone and email channels Carbon may use when you need to verify or recover your account.",
  },
];

export default function CarbonSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR CARBON ACCOUNT"
        title="Secure your Carbon Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Carbon Account protects more than your login.</strong>

          <p>
            Carbon can connect you to payments, transfers, cards and other
            financial services. Protecting the account therefore means
            protecting your credentials, device, phone number and transaction
            decisions.
          </p>

          <p>
            Carbon currently uses two distinct security codes: a{" "}
            <strong>6-digit Login PIN</strong> and a{" "}
            <strong>4-digit Transaction PIN</strong>. Keep both private and
            never give either one to another person.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>CARBON ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Carbon features can change between app versions and account
            situations. Use the settings shown in your own official Carbon app
            and verify each protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {carbonChecks.map((check) => (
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
    <strong>Carbon security is not a one-time task.</strong>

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