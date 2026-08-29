import { Hero, Card, Steps } from "@/components/ui";

const chipperChecks = [
  {
    title: "Protect your 4-digit security PIN",
    summary:
      "Your Chipper PIN protects access to your account. Choose a strong PIN and never share it with another person.",
    steps: [
      <>
        Open the official <strong>Chipper Cash app</strong>.
      </>,
      <>
        Use your <strong>4-digit security PIN</strong> to access your account.
      </>,
      <>
        Avoid simple combinations such as <strong>0000</strong> or{" "}
        <strong>1234</strong>.
      </>,
      <>
        Do not use a PIN that someone who knows you could easily guess.
      </>,
      <>
        Shield your screen when entering your PIN around other people.
      </>,
      <>
        Never write your PIN somewhere another person can easily find it.
      </>,
      <>
        If you believe your PIN has been exposed, use Chipper's official PIN
        reset process.
      </>,
    ],
    verify:
      "Confirm that your PIN is known only to you and is not an obvious combination.",
  },

  {
    title: "Protect your login OTP",
    summary:
      "Chipper uses verification codes during login. Treat every OTP or 6-digit verification code as confidential.",
    steps: [
      <>
        Treat every <strong>OTP or 6-digit verification code</strong> as
        private.
      </>,
      <>
        Never give the code to another person.
      </>,
      <>
        Never send the code through <strong>WhatsApp, SMS, social media or
        email</strong>.
      </>,
      <>
        If you receive a login code when you are not trying to sign in, stop
        and investigate.
      </>,
      <>
        Do not enter a code because an unexpected caller says they need it to
        verify your account.
      </>,
      <>
        Contact Chipper through its official support channel if you suspect an
        attempted account takeover.
      </>,
    ],
    verify:
      "Confirm that every OTP you use relates to a login or verification action you personally initiated.",
  },

  {
    title: "Add and protect a recovery email",
    summary:
      "Chipper currently allows a valid email address to provide an alternative channel for receiving login verification codes.",
    steps: [
      <>
        Open <strong>Profile</strong>.
      </>,
      <>
        Select <strong>Personal</strong>.
      </>,
      <>
        Select <strong>Add Email</strong>.
      </>,
      <>
        Enter an email address that belongs to you.
      </>,
      <>
        Tap <strong>Next</strong>.
      </>,
      <>
        Enter the 6-digit OTP sent to that email.
      </>,
      <>
        Protect that email account with a strong password and{" "}
        <strong>multi-factor authentication</strong> where available.
      </>,
    ],
    verify:
      "Confirm that the email address is successfully added and that you can access it.",
  },

  {
    title: "Protect your phone and SIM",
    summary:
      "Your phone number can be used for login verification, so protecting your SIM is an important part of protecting Chipper.",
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
        Keep your Chipper-registered <strong>SIM</strong> under your control.
      </>,
      <>
        Investigate unexplained loss of mobile service.
      </>,
      <>
        Never give your SIM to someone claiming they need it to fix your
        Chipper account.
      </>,
      <>
        If you lose access to the number, contact your telecom provider first
        about a SIM replacement where possible.
      </>,
    ],
    verify:
      "Confirm that your phone and the SIM associated with your Chipper login remain under your control.",
  },

  {
    title: "Turn on biometric protection",
    summary:
      "Biometric protection can add a convenient layer of device-based security when supported by your phone.",
    steps: [
      <>
        Open <strong>Profile</strong>.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Look for the available <strong>Face ID, fingerprint or biometric</strong>
        option.
      </>,
      <>
        Enable the feature if your device supports it.
      </>,
      <>
        Complete your phone's biometric authentication.
      </>,
      <>
        Make sure only your own biometric information is registered on the
        device.
      </>,
    ],
    verify:
      "Confirm that biometric protection is active and that nobody else's fingerprint or face is registered on your phone.",
  },

  {
    title: "Verify your Nigerian account",
    summary:
      "Chipper currently requires Nigerian users to complete identity verification using BVN and NIN before they can fully transact.",
    steps: [
      <>
        Open the Chipper app and go to <strong>Profile</strong>.
      </>,
      <>
        Scroll down and select <strong>Get Verified</strong>.
      </>,
      <>
        Complete the <strong>selfie check</strong> using the instructions shown.
      </>,
      <>
        Enter your <strong>BVN</strong>.
      </>,
      <>
        Enter your <strong>NIN</strong>.
      </>,
      <>
        Verify your phone number using the available OTP method.
      </>,
      <>
        Submit the verification information and track the status shown in the
        app.
      </>,
    ],
    verify:
      "Confirm that your Profile shows your Chipper account as verified before relying on the account for transactions.",
  },

  {
    title: "Verify recipients before sending money",
    summary:
      "A familiar name or urgent request does not prove that a transfer is safe.",
    steps: [
      <>
        Stop before approving the transfer.
      </>,
      <>
        Check the <strong>recipient's name or Chipper tag</strong>.
      </>,
      <>
        Check the destination details carefully.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        If the request came through WhatsApp, SMS, social media or a phone
        call, verify it through another trusted channel.
      </>,
      <>
        Call the person using a number you already know if the request involves
        an emergency or unusual payment.
      </>,
      <>
        Approve the transfer only after the important details match your
        intention.
      </>,
    ],
    verify:
      "Confirm the recipient and amount independently before authorizing the transaction.",
  },

  {
    title: "Review your transaction activity",
    summary:
      "Regularly checking your account can help you notice payments or transfers you did not authorize.",
    steps: [
      <>
        Open the official <strong>Chipper Cash app</strong>.
      </>,
      <>
        Review your recent <strong>transactions</strong>.
      </>,
      <>
        Check the recipient and amount for important transfers.
      </>,
      <>
        Look for transactions you do not remember making.
      </>,
      <>
        Preserve the <strong>transaction details and screenshots</strong> if
        something appears suspicious.
      </>,
      <>
        Report suspicious activity through Chipper's official support
        channel.
      </>,
    ],
    verify:
      "Confirm that the important recent transactions in your Chipper account were authorized by you.",
  },

  {
    title: "Protect your Chipper Card",
    summary:
      "If you use a Chipper Card, protect the card, its credentials and its transaction activity separately from your account login.",
    steps: [
      <>
        Open the <strong>Cards</strong> section of the Chipper app where
        available.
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
        Review recent card transactions.
      </>,
      <>
        If your card is lost or stolen, use the available card controls or
        contact Chipper through an official support channel.
      </>,
    ],
    verify:
      "Confirm that every active card belongs to you and that recent card activity is legitimate.",
  },

  {
    title: "Do not trust unsolicited Chipper support",
    summary:
      "Chipper says its support team responds to customer requests through official channels. An unexpected offer of help should be treated with suspicion.",
    steps: [
      <>
        Be cautious when someone unexpectedly claims to be{" "}
        <strong>Chipper Cash support</strong>.
      </>,
      <>
        Never provide your <strong>PIN, password or OTP</strong>.
      </>,
      <>
        Never send money because someone says payment is required to unlock,
        verify or upgrade your account.
      </>,
      <>
        Do not allow an unknown person to control your phone remotely.
      </>,
      <>
        Do not follow unexpected links sent by supposed support agents.
      </>,
      <>
        Open Chipper directly and use the <strong>in-app support</strong>
        feature instead.
      </>,
    ],
    verify:
      "Confirm unexpected support requests through Chipper's official in-app or verified support channels before taking action.",
  },

  {
    title: "Watch out for fake promotions and offers",
    summary:
      "Scammers may use fake loans, referral bonuses, giveaways or other attractive offers to persuade you to send money or disclose account information.",
    steps: [
      <>
        Be suspicious of an unsolicited <strong>loan, giveaway, prize or
        referral offer</strong>.
      </>,
      <>
        Never pay money simply to receive a Chipper service, loan or bonus.
      </>,
      <>
        Do not share your PIN, password or OTP to qualify for an offer.
      </>,
      <>
        Verify the promotion through Chipper's official channels.
      </>,
      <>
        If you are contacted through social media, check whether the account
        is the official verified Chipper account.
      </>,
      <>
        If the offer creates urgency, stop and verify before acting.
      </>,
    ],
    verify:
      "Confirm the legitimacy of any promotion through an official Chipper source before sending money or sharing information.",
  },

  {
    title: "Avoid suspicious links",
    summary:
      "Phishing links sent through messages, email or social media can lead to account theft or identity theft.",
    steps: [
      <>
        Do not click unexpected <strong>Chipper links</strong>.
      </>,
      <>
        Be especially cautious with links received through WhatsApp, SMS,
        email or social media.
      </>,
      <>
        If you need Chipper, open the official app directly.
      </>,
      <>
        Do not enter your PIN or OTP into an unfamiliar webpage.
      </>,
      <>
        Do not download an APK sent to you unexpectedly.
      </>,
      <>
        Report suspicious messages to Chipper through an official support
        channel.
      </>,
    ],
    verify:
      "Confirm that you are using the official Chipper app or a legitimate Chipper source before entering sensitive information.",
  },

  {
    title: "Add a backup phone number carefully",
    summary:
      "Chipper allows users to add another login phone number. Treat this as a security-sensitive change.",
    steps: [
      <>
        Open <strong>Profile</strong>.
      </>,
      <>
        Select <strong>Personal</strong>.
      </>,
      <>
        Select <strong>Add Phone</strong>.
      </>,
      <>
        Enter your Chipper <strong>PIN</strong> to authorize the change.
      </>,
      <>
        Enter the new phone number.
      </>,
      <>
        Select the available verification method.
      </>,
      <>
        Enter the 6-digit OTP sent to the new number.
      </>,
      <>
        Confirm that the number has been added successfully.
      </>,
    ],
    verify:
      "Confirm that the added phone number belongs to you and that you still control the SIM receiving the verification code.",
  },

  {
    title: "Know what to do if you lose your phone number",
    summary:
      "Chipper's current guidance recommends trying to replace the SIM first. If that is not possible, support can help with an alternative recovery route.",
    steps: [
      <>
        Contact your <strong>telecom provider</strong> and request a SIM
        replacement.
      </>,
      <>
        If the SIM replacement succeeds, secure the new SIM and keep it under
        your control.
      </>,
      <>
        If you cannot replace the SIM, contact Chipper through official
        support.
      </>,
      <>
        Provide the information Chipper requests for account recovery.
      </>,
      <>
        If asked for identity verification, share only the information
        requested through the official support channel.
      </>,
      <>
        Never share your <strong>full BVN or full identity number</strong> in
        an unsolicited message.
      </>,
    ],
    verify:
      "Confirm that you have regained a secure login route to your existing Chipper account rather than accidentally creating a new account.",
  },

  {
    title: "Do not accidentally create a second account",
    summary:
      "If your old account appears to have disappeared after changing your login details, you may have accidentally accessed a different account.",
    steps: [
      <>
        Check your <strong>Chipper tag</strong> on the Profile page.
      </>,
      <>
        Compare it with the tag from your original account.
      </>,
      <>
        Check the phone number or email address you used to log in.
      </>,
      <>
        If the account number or balance looks different, stop making
        transactions.
      </>,
      <>
        Do not assume that a new account is your old account.
      </>,
      <>
        Contact Chipper Support and provide the identifying information they
        request.
      </>,
    ],
    verify:
      "Confirm that the Chipper tag, account details and balance belong to your original account before continuing to transact.",
  },

  {
    title: "Know what to do if Chipper locks your account",
    summary:
      "Chipper may lock an account when it detects activity that could put the account or its funds at risk.",
    steps: [
      <>
        Do not panic or create another account.
      </>,
      <>
        Read the message shown by Chipper.
      </>,
      <>
        Check whether Chipper has requested additional information.
      </>,
      <>
        If you previously reported suspicious activity, respond through the
        same official support conversation where possible.
      </>,
      <>
        If you did not request the lock, contact Chipper Support through the
        official app.
      </>,
      <>
        Provide your <strong>Chipper tag, phone number or email</strong> and
        the relevant error information when requested.
      </>,
    ],
    verify:
      "Confirm that you are working with Chipper's official support process rather than someone claiming they can unlock the account for payment.",
  },

  {
    title: "Report suspicious activity immediately",
    summary:
      "Chipper maintains an anti-fraud process and asks customers to report suspicious messages, transactions and account activity.",
    steps: [
      <>
        Stop making additional transactions while you investigate.
      </>,
      <>
        Preserve <strong>screenshots, transaction details and suspicious
        messages</strong>.
      </>,
      <>
        Open Chipper and use the official <strong>in-app support</strong>
        channel.
      </>,
      <>
        Explain exactly what happened.
      </>,
      <>
        Provide the relevant transaction or account details requested by
        support.
      </>,
      <>
        If your PIN or OTP may have been exposed, secure the account
        immediately.
      </>,
      <>
        Follow Chipper's instructions while the matter is investigated.
      </>,
    ],
    verify:
      "Confirm that Chipper has received your report and that your account has been secured while the issue is investigated.",
  },

  {
    title: "Keep your Chipper app updated",
    summary:
      "Chipper's current support guidance recommends using the latest version of the app for account verification and OTP troubleshooting.",
    steps: [
      <>
        Open the legitimate <strong>Google Play Store or App Store</strong>.
      </>,
      <>
        Search for <strong>Chipper Cash</strong>.
      </>,
      <>
        Check whether an update is available.
      </>,
      <>
        Install the update through the legitimate app store.
      </>,
      <>
        Do not install a Chipper update from an unsolicited APK or unknown
        website.
      </>,
      <>
        Reopen the app after updating and confirm that your account is still
        accessible.
      </>,
    ],
    verify:
      "Confirm that you are using the current legitimate Chipper Cash application.",
  },
];

export default function ChipperCashSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR CHIPPER CASH ACCOUNT"
        title="Secure your Chipper Cash Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Chipper Cash Account can connect you to real money.</strong>

          <p>
            Chipper Cash supports services including local and cross-border
            payments, cards, airtime and data, bill payments and other
            financial services.
          </p>

          <p>
            Protect the account itself, but also protect the{" "}
            <strong>PIN, OTP, phone, SIM, identity information and transfer
            decisions</strong> connected to it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>CHIPPER CASH ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Chipper features can vary by country, device and account situation.
            Use the settings shown in your own official Chipper Cash app and
            verify each protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {chipperChecks.map((check) => (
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
    <strong>Chipper Cash security is not a one-time task.</strong>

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