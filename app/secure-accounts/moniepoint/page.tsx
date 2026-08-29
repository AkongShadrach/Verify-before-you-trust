import { Hero, Card, Steps } from "@/components/ui";

const moniepointChecks = [
  {
    title: "Turn on Multi-Factor Authentication",
    summary:
      "Add another verification layer so a password or other single credential is less likely to be enough to authorize a sensitive transaction.",
    steps: [
      <>
        Open the official <strong>Moniepoint app or web dashboard</strong>.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Security and Privacy</strong>.
      </>,
      <>
        Find the <strong>biometrics</strong> or Multi-Factor Authentication
        setting.
      </>,
      <>
        Turn on the available <strong>biometric authentication</strong> option
        if your device supports it.
      </>,
      <>
        Complete the required face or fingerprint verification.
      </>,
      <>
        If biometric authentication is not available, follow Moniepoint's
        instructions for setting up an <strong>authenticator app</strong>.
      </>,
      <>
        Complete the setup and activate the protection.
      </>,
    ],
    verify:
      "Return to Security and Privacy and confirm that your selected MFA protection is active.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Moniepoint password should be difficult to guess and should not be reused on another important account.",
    steps: [
      <>
        Open your Moniepoint <strong>Security</strong> settings.
      </>,
      <>
        Find the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use elsewhere.
      </>,
      <>
        Avoid predictable information such as your name, birthday or phone
        number.
      </>,
      <>
        Store the password securely, preferably in a reputable password
        manager.
      </>,
      <>
        Never give your password to someone claiming to be Moniepoint support.
      </>,
    ],
    verify:
      "Confirm that the password change was successful and that you can sign in normally using the new password.",
  },

  {
    title: "Protect your transaction PIN",
    summary:
      "Your PIN authorizes sensitive financial actions. Treat it as a secret that belongs only to you.",
    steps: [
      <>
        Never share your <strong>PIN</strong> with another person.
      </>,
      <>
        Do not give your PIN to someone claiming to be Moniepoint support.
      </>,
      <>
        Shield your screen when entering your PIN around other people.
      </>,
      <>
        Do not write your PIN somewhere another person can easily find it.
      </>,
      <>
        If you believe your PIN has been exposed, change it immediately using
        Moniepoint's official process.
      </>,
      <>
        If you use Moniepoint USSD, use the official <strong>*5573#</strong>{" "}
        channel for supported PIN-management functions.
      </>,
    ],
    verify:
      "Confirm that nobody else knows your PIN and that you know how to change or reset it if necessary.",
  },

  {
    title: "Protect your OTP and verification codes",
    summary:
      "Verification codes can be part of account recovery and transaction security. Never use one to approve something you did not initiate.",
    steps: [
      <>
        Never give an unexpected <strong>OTP</strong> to a caller or message
        sender.
      </>,
      <>
        Do not send verification codes through <strong>WhatsApp, SMS or social
        media</strong>.
      </>,
      <>
        If a code arrives for an action you did not start, stop and
        investigate.
      </>,
      <>
        Do not enter a verification code simply because someone says they are
        helping you.
      </>,
      <>
        If you are unsure why a code arrived, open Moniepoint directly and
        investigate.
      </>,
      <>
        Contact Moniepoint through an official support channel if you suspect
        an attempted takeover.
      </>,
    ],
    verify:
      "Confirm that every verification code you approve relates to an action you personally initiated.",
  },

  {
    title: "Verify recipients before transferring money",
    summary:
      "A familiar name or urgent request does not prove that a transfer is safe.",
    steps: [
      <>
        Stop before approving the transfer.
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
        call, verify it through a separate trusted channel.
      </>,
      <>
        Do not allow urgency or pressure to replace verification.
      </>,
      <>
        Enter your PIN or approve MFA only after checking the final details.
      </>,
    ],
    verify:
      "Before authorizing the transfer, confirm that the recipient, account number and amount are exactly what you intended.",
  },

  {
    title: "Review your transaction history",
    summary:
      "Regularly checking your account makes unfamiliar transfers, withdrawals and payments easier to notice.",
    steps: [
      <>
        Open your <strong>Moniepoint app or dashboard</strong>.
      </>,
      <>
        Open your <strong>transaction history</strong>.
      </>,
      <>
        Review recent transfers, payments and other financial activity.
      </>,
      <>
        Look for transactions you do not remember making.
      </>,
      <>
        Check the amount and recipient for important transactions.
      </>,
      <>
        Preserve the <strong>transaction receipt and reference details</strong>
        if you find something suspicious.
      </>,
    ],
    verify:
      "Confirm that important transactions in your recent history were authorized by you.",
  },

  {
    title: "Secure your Moniepoint card",
    summary:
      "If you use a Moniepoint card, protect the card and its transaction activity separately from your account login.",
    steps: [
      <>
        Open the <strong>Cards</strong> section in the Moniepoint app.
      </>,
      <>
        Review the cards associated with your account.
      </>,
      <>
        Confirm that every card shown is one you recognize.
      </>,
      <>
        Review recent <strong>card transactions</strong>.
      </>,
      <>
        If you notice suspicious card activity, use the app to{" "}
        <strong>block the card</strong> immediately.
      </>,
      <>
        Contact Moniepoint Support and report the suspicious transaction.
      </>,
      <>
        Preserve any <strong>screenshots or transaction evidence</strong>.
      </>,
    ],
    verify:
      "Confirm that your active cards are ones you recognize and that no unfamiliar card transactions remain unexplained.",
  },

  {
    title: "Secure your POS terminal",
    summary:
      "For business users, POS security is part of account security. Terminal credentials and transaction records must be protected.",
    steps: [
      <>
        Keep your <strong>POS terminal</strong> under the control of authorized
        staff.
      </>,
      <>
        Do not share terminal credentials with unauthorized people.
      </>,
      <>
        Train attendants to verify transactions carefully.
      </>,
      <>
        Review receipts and transaction references.
      </>,
      <>
        Investigate unusual transactions immediately.
      </>,
      <>
        Change relevant credentials when staff access changes or when
        credentials may have been exposed.
      </>,
      <>
        Report suspected POS fraud promptly to Moniepoint's Fraud Desk or
        official support.
      </>,
    ],
    verify:
      "Confirm that only authorized staff can access the POS terminal and that suspicious transactions can be traced through their transaction details.",
  },

  {
    title: "Secure your USSD access",
    summary:
      "USSD can provide access to important financial functions even when you do not have internet access, so protect it carefully.",
    steps: [
      <>
        Use only Moniepoint's official <strong>*5573#</strong> USSD channel.
      </>,
      <>
        Never enter your PIN into a USSD flow started by someone else.
      </>,
      <>
        Do not give your PIN to another person to perform a transaction for
        you.
      </>,
      <>
        Learn the official <strong>Emergency Menu</strong> process before you
        need it.
      </>,
      <>
        If your phone is stolen, use Moniepoint's supported{" "}
        <strong>*5573*911#</strong> emergency process to stop debit
        transactions where appropriate.
      </>,
    ],
    verify:
      "Confirm that you know the official Moniepoint USSD and emergency-security process before an emergency occurs.",
  },

  {
    title: "Protect your phone and registered SIM",
    summary:
      "Your phone and registered mobile number can be closely connected to account access and verification.",
    steps: [
      <>
        Enable a strong <strong>screen lock</strong>.
      </>,
      <>
        Use supported <strong>biometric security</strong> on your device.
      </>,
      <>
        Keep your operating system updated.
      </>,
      <>
        Install Moniepoint only from a legitimate app store or official
        distribution channel.
      </>,
      <>
        Keep your registered <strong>SIM</strong> under your control.
      </>,
      <>
        Investigate sudden unexplained loss of mobile service.
      </>,
      <>
        If your phone or SIM is lost, contact Moniepoint and your mobile
        network provider immediately.
      </>,
    ],
    verify:
      "Confirm that your phone, SIM and device lock are under your control before using the account for sensitive financial activity.",
  },

  {
    title: "Know what to do if your phone is stolen",
    summary:
      "Moniepoint provides an emergency USSD process that can be used even from another phone to help stop debit transactions.",
    steps: [
      <>
        Ask a trusted person to use another phone if your own phone is
        unavailable.
      </>,
      <>
        Dial <strong>*5573*911#</strong>.
      </>,
      <>
        Select <strong>Stop Debit Transactions</strong>.
      </>,
      <>
        Choose the option for <strong>For Others</strong> when using another
        person's phone.
      </>,
      <>
        Enter your phone number or account number as requested.
      </>,
      <>
        Follow the verification instructions shown by Moniepoint.
      </>,
      <>
        Contact Moniepoint Support immediately after securing the account.
      </>,
      <>
        Contact your mobile network provider to secure your SIM.
      </>,
    ],
    verify:
      "Confirm that debit transactions have been stopped and that Moniepoint Support has been informed about the stolen phone.",
  },

  {
    title: "Recognize fake Moniepoint support",
    summary:
      "Scammers may impersonate Moniepoint staff and use urgent account problems to obtain your credentials or money.",
    steps: [
      <>
        Be cautious when someone unexpectedly claims to be a{" "}
        <strong>Moniepoint representative</strong>.
      </>,
      <>
        Never provide your <strong>password or PIN</strong> to someone offering
        support.
      </>,
      <>
        Treat unexpected OTP requests as suspicious.
      </>,
      <>
        Never install remote-access software because an unexpected caller tells
        you to.
      </>,
      <>
        Do not transfer money to another account because someone claims it is
        necessary to protect your funds.
      </>,
      <>
        End the conversation and contact Moniepoint through an official support
        channel.
      </>,
    ],
    verify:
      "Confirm unexpected support requests independently before taking action on your Moniepoint account.",
  },

  {
    title: "Avoid fake Moniepoint websites and apps",
    summary:
      "Fake login pages and applications can steal your credentials and verification information.",
    steps: [
      <>
        Use the official <strong>Moniepoint app</strong> from a legitimate app
        store.
      </>,
      <>
        When using the web, navigate to Moniepoint through a trusted bookmark
        or official source.
      </>,
      <>
        Do not sign in through an unexpected link sent by SMS, WhatsApp, email
        or social media.
      </>,
      <>
        Do not install an APK sent to you unexpectedly.
      </>,
      <>
        Check the website address carefully before entering credentials.
      </>,
      <>
        If something looks suspicious, close the page and access Moniepoint
        directly.
      </>,
    ],
    verify:
      "Before entering credentials, confirm that you are using a legitimate Moniepoint app or official website.",
  },

  {
    title: "Review business account access",
    summary:
      "Business users should know which staff members can access financial information and perform transactions.",
    steps: [
      <>
        Open your Moniepoint <strong>Business Manager</strong> where available.
      </>,
      <>
        Review the people or profiles with access to the business account.
      </>,
      <>
        Confirm that each authorized person still needs access.
      </>,
      <>
        Remove or update access when a staff member leaves or changes role.
      </>,
      <>
        Do not share one person's login credentials among multiple staff
        members.
      </>,
      <>
        Review account activity after changes in staff access.
      </>,
    ],
    verify:
      "Confirm that only current, authorized staff members can access your business account and perform financial actions.",
  },

  {
    title: "Know what to do after an unauthorized transaction",
    summary:
      "Act quickly when you discover a transaction you did not authorize. Prompt reporting gives the investigation a better chance of succeeding.",
    steps: [
      <>
        Stop making additional transfers while you investigate.
      </>,
      <>
        Immediately change your <strong>password</strong>.
      </>,
      <>
        If your authorization PIN may have been exposed, change the{" "}
        <strong>PIN</strong> as well.
      </>,
      <>
        Preserve the <strong>transaction receipt, reference and screenshots</strong>.
      </>,
      <>
        Contact <strong>Moniepoint Support</strong> through the app or official
        support channel.
      </>,
      <>
        Provide the transaction details and explain exactly what happened.
      </>,
      <>
        If the issue involves a fraudulent transfer, follow Moniepoint's
        instructions regarding a possible <strong>recall</strong>.
      </>,
      <>
        Do not assume recovery is guaranteed; act as quickly as possible.
      </>,
    ],
    verify:
      "Confirm that your password and authorization PIN have been secured and that Moniepoint has received the unauthorized-transaction report.",
  },

  {
    title: "Know what to do after a suspicious web login",
    summary:
      "If your Moniepoint web credentials may have been exposed, secure the account before continuing normal activity.",
    steps: [
      <>
        Stop using the affected web session.
      </>,
      <>
        Change your <strong>password</strong> immediately.
      </>,
      <>
        Review your account for <strong>unauthorized transactions</strong>.
      </>,
      <>
        Sign out from shared or unfamiliar devices where appropriate.
      </>,
      <>
        Contact Moniepoint Support or the Fraud Desk.
      </>,
      <>
        Provide details of the suspicious activity.
      </>,
      <>
        Preserve screenshots or other evidence.
      </>,
    ],
    verify:
      "Confirm that the password has been changed and that Moniepoint Support has been informed about the suspicious web activity.",
  },
];

export default function MoniepointSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR MONIEPOINT ACCOUNT"
        title="Secure your Moniepoint Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Moniepoint Account may control more than one financial channel.</strong>

          <p>
            Depending on how you use Moniepoint, your account may connect you to
            personal banking, business banking, cards, POS transactions and
            USSD services.
          </p>

          <p>
            That means your security routine should protect not just your
            password, but also your <strong>PIN, phone, SIM, device, staff
            access and transaction decisions</strong>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>MONIEPOINT ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Moniepoint features can vary by account type and device. Use the
            security settings shown in your own official Moniepoint app or
            dashboard and verify each protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {moniepointChecks.map((check) => (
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
    <strong>Moniepoint security is not a one-time task.</strong>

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