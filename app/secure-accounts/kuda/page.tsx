import { Hero, Card, Steps } from "@/components/ui";

const kudaChecks = [
  {
    title: "Protect your six-digit sign-in PIN",
    summary:
      "Your Kuda sign-in PIN protects access to the app. Keep it private and make sure nobody else can see or guess it.",
    steps: [
      <>
        Open the official <strong>Kuda app</strong>.
      </>,
      <>
        Review your current <strong>sign-in PIN</strong>.
      </>,
      <>
        Never share your PIN with another person.
      </>,
      <>
        Do not use an obvious PIN that someone who knows you could easily
        guess.
      </>,
      <>
        Shield your screen when entering your PIN around other people.
      </>,
      <>
        If you believe someone knows your PIN, change it through Kuda's
        official security settings.
      </>,
    ],
    verify:
      "Confirm that your sign-in PIN is known only to you and that nobody can easily observe or guess it.",
  },

  {
    title: "Protect your transaction PIN",
    summary:
      "Your transaction PIN authorizes financial activity and should be different from credentials you use elsewhere.",
    steps: [
      <>
        Open Kuda and tap your <strong>Profile Picture</strong>.
      </>,
      <>
        Tap <strong>Security</strong>.
      </>,
      <>
        Select <strong>Transaction PIN</strong>.
      </>,
      <>
        If you need to change it, choose how to receive the verification code.
      </>,
      <>
        Enter the <strong>OTP</strong> sent to your verified contact method.
      </>,
      <>
        Create a new transaction PIN and confirm it.
      </>,
      <>
        Tap <strong>Save</strong>.
      </>,
      <>
        Never share the transaction PIN with anyone, including someone
        claiming to be Kuda support.
      </>,
    ],
    verify:
      "Confirm that your new transaction PIN has been saved and that only you know it.",
  },

  {
    title: "Use fingerprint or Face ID",
    summary:
      "Kuda supports biometric authentication on compatible devices for signing in and authorising transactions.",
    steps: [
      <>
        Open the official <strong>Kuda app</strong>.
      </>,
      <>
        Open the available <strong>Security</strong> settings.
      </>,
      <>
        Look for the <strong>Fingerprint or Face ID</strong> option.
      </>,
      <>
        Enable the feature if your device supports it.
      </>,
      <>
        Complete the device authentication setup.
      </>,
      <>
        Test signing in or authorising a supported action with your biometric
        security.
      </>,
      <>
        Make sure only your own biometric information is registered on the
        device.
      </>,
    ],
    verify:
      "Confirm that biometric authentication is active and that nobody else's fingerprint or face is registered on your device.",
  },

  {
    title: "Set up a passkey when available",
    summary:
      "A passkey can add another secure way to authenticate your Kuda account without relying only on a password.",
    steps: [
      <>
        Open the official <strong>Kuda app</strong>.
      </>,
      <>
        Open your <strong>Security</strong> settings.
      </>,
      <>
        Look for the <strong>Passkeys</strong> option.
      </>,
      <>
        If available, choose the option to create or set up a passkey.
      </>,
      <>
        Follow the device authentication instructions.
      </>,
      <>
        Complete the setup using your device's supported security method.
      </>,
      <>
        Return to the passkey settings and confirm that the passkey has been
        added successfully.
      </>,
    ],
    verify:
      "Confirm that the passkey is listed as active and that it belongs to a device you control.",
  },

  {
    title: "Understand Safety Mode",
    summary:
      "Kuda's Safety Mode can add an extra OTP step when your account is accessed from a new device.",
    steps: [
      <>
        Understand that <strong>Safety Mode</strong> can activate when you sign
        in from a new phone or tablet.
      </>,
      <>
        During Safety Mode, Kuda may require an <strong>OTP</strong> after your
        PIN or fingerprint for certain actions.
      </>,
      <>
        Pay close attention to what you are authorising before entering the
        OTP.
      </>,
      <>
        Never give the OTP to another person.
      </>,
      <>
        If you did not initiate the action that triggered the code, stop and
        investigate.
      </>,
      <>
        Remember that Safety Mode is a temporary protection and does not
        replace your normal account-security habits.
      </>,
    ],
    verify:
      "When Safety Mode appears, confirm that every action requiring verification was initiated by you.",
  },

  {
    title: "Verify an unsaved beneficiary before transferring money",
    summary:
      "Kuda gives you an opportunity to confirm a new beneficiary because completed transfers can be very difficult to reverse.",
    steps: [
      <>
        Stop before confirming the transfer to an <strong>unsaved
        beneficiary</strong>.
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
        If someone sent you the details through WhatsApp, SMS, social media or
        a phone call, verify them through another trusted channel.
      </>,
      <>
        Do not let urgency or pressure make you skip the confirmation.
      </>,
      <>
        Approve the transfer only when every important detail is correct.
      </>,
    ],
    verify:
      "Before confirming the transfer, make sure the recipient, account number and amount are exactly what you intended.",
  },

  {
    title: "Review transaction alerts",
    summary:
      "Real-time transaction notifications can help you notice unauthorized activity sooner.",
    steps: [
      <>
        Keep your Kuda app notifications enabled where appropriate.
      </>,
      <>
        Keep access to the <strong>email address</strong> connected to your
        Kuda account.
      </>,
      <>
        Pay attention to transaction notifications.
      </>,
      <>
        Investigate any transaction you do not recognize.
      </>,
      <>
        Do not assume an unexpected debit is harmless.
      </>,
      <>
        Contact Kuda immediately if you suspect a transaction was not
        authorised by you.
      </>,
    ],
    verify:
      "Confirm that you can receive and notice Kuda's transaction alerts and that recent transactions are ones you recognize.",
  },

  {
    title: "Protect your Kuda Card",
    summary:
      "Your physical or virtual card needs its own protection in addition to your Kuda account security.",
    steps: [
      <>
        Open <strong>Cards</strong> in the Kuda app.
      </>,
      <>
        Review the cards associated with your account.
      </>,
      <>
        Confirm that every card shown is one you recognize.
      </>,
      <>
        Never share your <strong>card PIN, CVV or full card number</strong>.
      </>,
      <>
        Review recent card activity.
      </>,
      <>
        If your card is missing or you suspect it has been stolen, use Kuda's
        available <strong>card controls</strong> to block or cancel it.
      </>,
    ],
    verify:
      "Confirm that your active cards are ones you recognize and that no unfamiliar card activity remains unexplained.",
  },

  {
    title: "Control where your Kuda Card can be used",
    summary:
      "Kuda lets you manage card channels such as POS, online and ATM transactions.",
    steps: [
      <>
        Open the Kuda app and tap <strong>Cards</strong>.
      </>,
      <>
        Select <strong>Manage Card</strong>.
      </>,
      <>
        Select <strong>Manage Channels</strong>.
      </>,
      <>
        Review the available channels, such as <strong>POS, ATM, Online or
        Contactless Payments</strong>.
      </>,
      <>
        Turn off channels you do not need where the available controls allow
        it.
      </>,
      <>
        Set appropriate daily spending limits where available.
      </>,
      <>
        Tap <strong>Save</strong>.
      </>,
    ],
    verify:
      "Confirm that your card channels and spending limits match the way you actually use your card.",
  },

  {
    title: "Protect your virtual card",
    summary:
      "A virtual card is still a financial credential. Protect its details just as carefully as a physical card.",
    steps: [
      <>
        Open <strong>Cards</strong> in the Kuda app.
      </>,
      <>
        Select your virtual card.
      </>,
      <>
        Use Kuda's available <strong>PIN, fingerprint or Face ID</strong>
        protection when accessing sensitive card details.
      </>,
      <>
        Never send your full card number, CVV or authentication information to
        another person.
      </>,
      <>
        Only enter card details on websites or services you have independently
        verified.
      </>,
      <>
        Review virtual-card transactions regularly.
      </>,
    ],
    verify:
      "Confirm that your virtual card details are protected and that recent online transactions are ones you recognize.",
  },

  {
    title: "Protect your registered email",
    summary:
      "Your email address receives important Kuda updates, alerts and security notifications.",
    steps: [
      <>
        Open your Kuda <strong>Profile</strong>.
      </>,
      <>
        Review the email address associated with your account.
      </>,
      <>
        Confirm that you still control the email account.
      </>,
      <>
        Protect the email account with a strong, unique password.
      </>,
      <>
        Enable <strong>multi-factor authentication</strong> on the email
        account where available.
      </>,
      <>
        If you change the email address, complete Kuda's verification process
        using the official app.
      </>,
    ],
    verify:
      "Confirm that your registered email belongs to you and that you can access it right now.",
  },

  {
    title: "Protect your phone and SIM",
    summary:
      "Your phone and mobile number can become important parts of account access and verification.",
    steps: [
      <>
        Use a strong <strong>screen lock</strong> on your phone.
      </>,
      <>
        Use fingerprint or Face ID where appropriate.
      </>,
      <>
        Keep your operating system updated.
      </>,
      <>
        Keep your registered <strong>SIM</strong> under your control.
      </>,
      <>
        Investigate unexplained loss of mobile service.
      </>,
      <>
        Never hand your SIM to someone claiming they need it to fix your Kuda
        account.
      </>,
      <>
        If your phone or SIM is lost, secure your Kuda account immediately.
      </>,
    ],
    verify:
      "Confirm that your phone, SIM and device lock are under your control before using Kuda for sensitive financial activity.",
  },

  {
    title: "Beware of fake Kuda messages and support",
    summary:
      "Kuda warns users about messages, emails and calls asking for confidential information or money.",
    steps: [
      <>
        Be cautious about unexpected <strong>Kuda support</strong> messages.
      </>,
      <>
        Never share your <strong>password or PIN</strong> with someone claiming
        to be Kuda support.
      </>,
      <>
        Treat unexpected OTP requests as suspicious.
      </>,
      <>
        Be suspicious of messages asking you to pay money to receive a Kuda
        overdraft or other benefit.
      </>,
      <>
        Do not click unexpected links.
      </>,
      <>
        If you are unsure whether a message is genuine, contact Kuda directly
        through the official app or verified support channel.
      </>,
    ],
    verify:
      "Confirm unexpected Kuda communications independently before taking any action or providing any information.",
  },

  {
    title: "Protect yourself from fake transaction alerts",
    summary:
      "A screenshot, SMS or message claiming that someone paid you is not enough proof that money reached your account.",
    steps: [
      <>
        Do not release goods or services solely because someone shows you a
        <strong> payment screenshot</strong>.
      </>,
      <>
        Open your Kuda app directly.
      </>,
      <>
        Check your <strong>actual transaction history</strong>.
      </>,
      <>
        Confirm that the money has actually been credited to your account.
      </>,
      <>
        Check the amount and transaction details.
      </>,
      <>
        If the payment is not reflected in your account, stop and investigate
        before releasing the goods or service.
      </>,
    ],
    verify:
      "Confirm the payment inside your own Kuda account rather than trusting a screenshot or message from another person.",
  },

  {
    title: "Know what to do if your account is blocked",
    summary:
      "Kuda may temporarily restrict an account when activity appears unusual. A block does not automatically mean your money is lost.",
    steps: [
      <>
        Do not panic or create another account simply because access is
        temporarily restricted.
      </>,
      <>
        Read the message Kuda sends about the restriction.
      </>,
      <>
        Follow the instructions provided by Kuda.
      </>,
      <>
        If Kuda asks you to contact Support, use the official channel.
      </>,
      <>
        If you completed a legitimate sign-in from a new device, follow Kuda's
        official instructions for removing the restriction.
      </>,
      <>
        Never pay an unknown person to "unlock" your Kuda account.
      </>,
    ],
    verify:
      "Confirm that you are following instructions received through an official Kuda channel before attempting to restore access.",
  },

  {
    title: "Block your account if someone may have access",
    summary:
      "If you think someone has access to your Kuda account, blocking the account can restrict outgoing transactions while you investigate.",
    steps: [
      <>
        Open the Kuda app if you still have access.
      </>,
      <>
        Tap your <strong>Profile Picture</strong>.
      </>,
      <>
        Tap your <strong>Account Name</strong>.
      </>,
      <>
        Select <strong>Block Account</strong>.
      </>,
      <>
        Follow the on-screen instructions.
      </>,
      <>
        If your phone is lost or stolen and you cannot access the app, use
        Kuda's official <strong>Self Help Page</strong> from another trusted
        device.
      </>,
      <>
        Contact Kuda Support immediately after blocking the account.
      </>,
    ],
    verify:
      "Confirm that your account has been blocked and that Kuda Support has been informed if you suspect unauthorized access.",
  },

  {
    title: "Know what to do if your phone is lost or stolen",
    summary:
      "Kuda provides a way to temporarily block your account from another trusted device when you cannot access the app.",
    steps: [
      <>
        Use another <strong>trusted device</strong>.
      </>,
      <>
        Open Kuda's official <strong>Self Help Page</strong>.
      </>,
      <>
        Select <strong>Block My Account</strong>.
      </>,
      <>
        Sign in and select the affected Kuda account.
      </>,
      <>
        Select <strong>Continue</strong>.
      </>,
      <>
        Select <strong>Block Account</strong>.
      </>,
      <>
        Contact your mobile network provider to secure your SIM.
      </>,
      <>
        Contact Kuda Support and report the lost or stolen phone.
      </>,
    ],
    verify:
      "Confirm that the Kuda account has been temporarily blocked and that your SIM and phone-access risks have also been addressed.",
  },

  {
    title: "Recover your Kuda account safely",
    summary:
      "Kuda provides an identity-verification process for recovering an existing account when you no longer have access to some account details.",
    steps: [
      <>
        Open the official <strong>Kuda app</strong>.
      </>,
      <>
        Sign in using the available profile information.
      </>,
      <>
        Select <strong>Verify Your Identity</strong> when prompted.
      </>,
      <>
        Complete the relevant account-purpose stage.
      </>,
      <>
        Add your <strong>BVN</strong> when Kuda requests it as part of the
        recovery process.
      </>,
      <>
        Follow the identity-verification instructions shown by Kuda.
      </>,
      <>
        If you do not have access to the existing email, follow Kuda's
        additional phone-number, date-of-birth, OTP and video-selfie
        instructions where applicable.
      </>,
    ],
    verify:
      "Complete account recovery only through Kuda's official app and verification process.",
  },

  {
    title: "Review suspicious transactions immediately",
    summary:
      "If you suspect a scam or unauthorized transaction, act quickly instead of waiting to see what happens.",
    steps: [
      <>
        Stop making additional transfers while you investigate.
      </>,
      <>
        Review your <strong>transaction history</strong>.
      </>,
      <>
        Check for unfamiliar payments, transfers or card transactions.
      </>,
      <>
        Preserve <strong>screenshots, transaction details and messages</strong>
        as evidence.
      </>,
      <>
        Block your account if you believe someone has access to it.
      </>,
      <>
        Contact Kuda immediately through the <strong>app, official phone or
        email support</strong>.
      </>,
      <>
        Do not post sensitive transaction details publicly on social media.
      </>,
    ],
    verify:
      "Confirm that Kuda has received your report and that your account has been secured while the issue is investigated.",
  },
];

export default function KudaSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR KUDA ACCOUNT"
        title="Secure your Kuda Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Kuda Account protects your money and financial activity.</strong>

          <p>
            Kuda uses several layers of protection, including separate PINs,
            biometrics, transaction alerts, card controls and additional
            verification for certain activities.
          </p>

          <p>
            Your security still depends on protecting your{" "}
            <strong>phone, SIM, PINs, password, card details and transaction
            decisions</strong>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>KUDA ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Kuda features can change between app versions, devices and account
            situations. Use the settings shown in your own official Kuda app
            and verify each protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {kudaChecks.map((check) => (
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
    <strong>Kuda security is not a one-time task.</strong>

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