import { Hero, Card, Steps } from "@/components/ui";

const palmPayChecks = [
  {
    title: "Protect your transaction PIN",
    summary:
      "Your PalmPay PIN helps authorize sensitive financial actions. Treat it as a secret that belongs only to you.",
    steps: [
      <>
        Open the official <strong>PalmPay app</strong>.
      </>,
      <>
        Never share your <strong>transaction PIN</strong> with another person.
      </>,
      <>
        Never give your PIN to someone claiming to be PalmPay customer
        service.
      </>,
      <>
        Shield your screen when entering your PIN around other people.
      </>,
      <>
        Do not write your PIN where another person can easily find it.
      </>,
      <>
        If you believe your PIN has been exposed, use PalmPay's official
        security process to change or secure it.
      </>,
    ],
    verify:
      "Confirm that nobody else knows your transaction PIN and that you know how to secure it if you believe it has been exposed.",
  },

  {
    title: "Protect your PalmPay login",
    summary:
      "Keep your PalmPay credentials private and use only legitimate PalmPay channels to access your account.",
    steps: [
      <>
        Use the official <strong>PalmPay app</strong> obtained from a legitimate
        app store.
      </>,
      <>
        Keep your phone protected with a strong <strong>screen lock</strong>.
      </>,
      <>
        Do not share your PalmPay password or other login credentials.
      </>,
      <>
        Never enter your credentials into an unfamiliar website reached through
        an unexpected message.
      </>,
      <>
        If you believe your credentials have been exposed, secure them through
        PalmPay's official account-security process.
      </>,
    ],
    verify:
      "Confirm that your PalmPay credentials are known only to you and that you access the account through a legitimate PalmPay channel.",
  },

  {
    title: "Protect your OTP and verification codes",
    summary:
      "A verification code can authorize sensitive activity. Treat unexpected codes as a warning rather than something to give another person.",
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
        If you receive a code for an action you did not start, do not approve
        the action.
      </>,
      <>
        Be especially cautious if someone claims the code is needed to
        "verify", "upgrade" or "secure" your account.
      </>,
      <>
        If you are unsure why a code arrived, open the official PalmPay app
        directly and investigate.
      </>,
      <>
        Contact PalmPay through its official support channel if you suspect an
        attempted takeover.
      </>,
    ],
    verify:
      "Confirm that every verification code you approve relates to an action you personally initiated.",
  },

  {
    title: "Verify the recipient before sending money",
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
        Check the <strong>account number or phone number</strong>.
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
        Enter your PIN only after checking the final transaction details.
      </>,
    ],
    verify:
      "Before authorizing the transfer, confirm that the recipient and amount are exactly what you intended.",
  },

  {
    title: "Check your transaction confirmation",
    summary:
      "Use PalmPay's transaction records and receipts to confirm what actually happened instead of relying on screenshots or messages.",
    steps: [
      <>
        Wait for the <strong>transaction result</strong> shown by PalmPay.
      </>,
      <>
        Check the <strong>amount</strong> and recipient.
      </>,
      <>
        Review the transaction status.
      </>,
      <>
        Keep the <strong>Transaction ID</strong> when one is provided.
      </>,
      <>
        Check your transaction history if the result is unclear.
      </>,
      <>
        If you cannot determine whether a transaction succeeded, contact
        PalmPay through its official support channel before repeating it.
      </>,
    ],
    verify:
      "Confirm the final transaction status inside your PalmPay account before assuming money was sent or received.",
  },

  {
    title: "Review your transaction history",
    summary:
      "Regularly checking your account makes unfamiliar transfers, withdrawals and payments easier to notice.",
    steps: [
      <>
        Open the official <strong>PalmPay app</strong>.
      </>,
      <>
        Open your <strong>transaction history</strong>.
      </>,
      <>
        Review recent transfers, payments, withdrawals and other activity.
      </>,
      <>
        Look for transactions you do not remember making.
      </>,
      <>
        Check the amount and recipient for important transactions.
      </>,
      <>
        Preserve the <strong>Transaction ID</strong> if you find something
        suspicious.
      </>,
    ],
    verify:
      "Confirm that the important transactions in your recent PalmPay history were authorized by you.",
  },

  {
    title: "Protect your phone",
    summary:
      "Your phone is part of your financial security. Protect it before relying on PalmPay's account protections.",
    steps: [
      <>
        Enable a strong <strong>screen lock</strong>.
      </>,
      <>
        Use supported <strong>biometric security</strong> where appropriate.
      </>,
      <>
        Keep your phone's operating system updated.
      </>,
      <>
        Install applications only from legitimate sources.
      </>,
      <>
        Do not leave your phone unlocked around people you do not trust.
      </>,
      <>
        Review unfamiliar applications or permissions if your phone behaves
        unexpectedly.
      </>,
    ],
    verify:
      "Lock your phone and confirm that your device security is active before using PalmPay for sensitive transactions.",
  },

  {
    title: "Protect your SIM and mobile number",
    summary:
      "Your mobile number can be closely connected to financial-account verification and recovery.",
    steps: [
      <>
        Keep your <strong>SIM card</strong> under your control.
      </>,
      <>
        Never hand your SIM to someone claiming to be fixing your PalmPay
        account.
      </>,
      <>
        Pay attention if your phone suddenly loses network service without an
        obvious reason.
      </>,
      <>
        If your phone or SIM is lost, contact your mobile network provider
        through its official channel.
      </>,
      <>
        Contact PalmPay if you believe the loss could affect your account
        security.
      </>,
    ],
    verify:
      "Confirm that your SIM and mobile number remain under your control and investigate unexpected loss of service.",
  },

  {
    title: "Review your account information",
    summary:
      "Keep important account information accurate and investigate changes you did not make.",
    steps: [
      <>
        Open your PalmPay <strong>profile or account settings</strong>.
      </>,
      <>
        Review the personal information associated with the account.
      </>,
      <>
        Check your <strong>mobile number</strong>.
      </>,
      <>
        Review other important account details shown by PalmPay.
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
      "Confirm that your important PalmPay account information is accurate and belongs to you.",
  },

  {
    title: "Use biometric or facial security when available",
    summary:
      "PalmPay supports additional authentication layers, including biometric or facial verification on supported accounts and devices.",
    steps: [
      <>
        Open the official <strong>PalmPay app</strong>.
      </>,
      <>
        Open the available <strong>Security</strong> or account-protection
        settings.
      </>,
      <>
        Look for supported <strong>biometric or facial verification</strong>
        options.
      </>,
      <>
        Enable the feature if it is available and appropriate for your device.
      </>,
      <>
        Make sure only your own biometric information is registered on the
        device.
      </>,
      <>
        Test the protection after enabling it.
      </>,
    ],
    verify:
      "Confirm that the biometric or facial security feature is active and that only your authorized biometric information is registered.",
  },

  {
    title: "Review your PalmPay card",
    summary:
      "If you use a PalmPay card, protect the card separately from your PalmPay login.",
    steps: [
      <>
        Open the <strong>Card</strong> section in the official PalmPay app.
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
        If your card is lost or stolen, use PalmPay's available{" "}
        <strong>card controls</strong> to secure it where supported.
      </>,
      <>
        Contact PalmPay through its official support channel if you suspect
        unauthorized card activity.
      </>,
    ],
    verify:
      "Confirm that the cards associated with your account are ones you recognize and that recent card activity is legitimate.",
  },

  {
    title: "Use spending and account controls",
    summary:
      "Available account and card controls can help limit exposure if something goes wrong.",
    steps: [
      <>
        Open the official <strong>PalmPay app</strong>.
      </>,
      <>
        Review the available <strong>account and card controls</strong>.
      </>,
      <>
        Look for available spending or transaction-limit options.
      </>,
      <>
        Consider whether the limits match the way you actually use the
        account.
      </>,
      <>
        Review card controls and available freeze or security options where
        applicable.
      </>,
      <>
        Recheck the controls after saving your changes.
      </>,
    ],
    verify:
      "Confirm that your available account and card controls reflect the level of financial exposure you are comfortable with.",
  },

  {
    title: "Beware of fake PalmPay support",
    summary:
      "Scammers can impersonate customer-service representatives and use urgent account problems to obtain your secrets or money.",
    steps: [
      <>
        Be cautious when someone unexpectedly claims to be a{" "}
        <strong>PalmPay representative</strong>.
      </>,
      <>
        Never provide your <strong>password or PIN</strong> to someone claiming
        to be customer support.
      </>,
      <>
        Treat unexpected OTP requests as suspicious.
      </>,
      <>
        Do not allow an unknown person to control your phone remotely.
      </>,
      <>
        Do not install an application because an unexpected caller tells you
        to.
      </>,
      <>
        Do not transfer money to another account because someone says it is
        necessary to protect your PalmPay balance.
      </>,
      <>
        End the conversation and contact PalmPay through a trusted official
        channel.
      </>,
    ],
    verify:
      "Confirm unexpected support requests independently before taking any action on your PalmPay account.",
  },

  {
    title: "Avoid fake PalmPay websites and apps",
    summary:
      "Fake apps and websites can imitate legitimate financial services and steal credentials or verification information.",
    steps: [
      <>
        Download PalmPay only through a <strong>legitimate app store</strong>
        or official PalmPay distribution channel.
      </>,
      <>
        Do not install an APK sent to you unexpectedly.
      </>,
      <>
        Do not enter your PalmPay credentials into an unfamiliar website.
      </>,
      <>
        Be especially cautious with links received through{" "}
        <strong>WhatsApp, SMS, email or social media</strong>.
      </>,
      <>
        Do not assume that a PalmPay logo proves a website or app is
        legitimate.
      </>,
      <>
        If you are unsure, close the page and open the official PalmPay app
        directly.
      </>,
    ],
    verify:
      "Confirm that the PalmPay app or website you are using came from an official and trusted source.",
  },

  {
    title: "Be careful with payment requests and QR codes",
    summary:
      "A payment request can look legitimate while sending money to the wrong person.",
    steps: [
      <>
        Stop before approving an unexpected <strong>payment request</strong>.
      </>,
      <>
        Check who will receive the money.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        Do not scan an unfamiliar QR code simply because someone says it will
        help you receive money.
      </>,
      <>
        If someone claims you must pay a fee before receiving money, verify the
        claim independently.
      </>,
      <>
        Never enter your PIN until you are certain you want to authorize the
        transaction.
      </>,
    ],
    verify:
      "Confirm that the payment request, recipient and amount are legitimate before authorizing the transaction.",
  },

  {
    title: "Be careful with investment and high-return offers",
    summary:
      "Unexpected investment promises can be used to pressure people into sending money or revealing account information.",
    steps: [
      <>
        Be cautious of offers promising <strong>guaranteed or unusually high
        returns</strong>.
      </>,
      <>
        Do not send money simply because someone promises quick profit.
      </>,
      <>
        Be cautious with investment offers promoted through{" "}
        <strong>WhatsApp, social media or private groups</strong>.
      </>,
      <>
        Verify the company and service independently before sending money.
      </>,
      <>
        Do not share your PalmPay credentials with an investment promoter.
      </>,
      <>
        If an offer creates urgency, stop and verify before acting.
      </>,
    ],
    verify:
      "Before sending money to an investment opportunity, independently verify the company, platform and terms.",
  },

  {
    title: "Keep the PalmPay app and phone updated",
    summary:
      "Your financial security depends partly on the security of the app and device you use to access your account.",
    steps: [
      <>
        Open your device's legitimate <strong>app store</strong>.
      </>,
      <>
        Search for <strong>PalmPay</strong>.
      </>,
      <>
        Install legitimate updates when available.
      </>,
      <>
        Keep your phone's <strong>operating system</strong> updated.
      </>,
      <>
        Do not install PalmPay updates from unsolicited links or unknown
        websites.
      </>,
      <>
        If PalmPay warns that your device has a security problem, investigate
        before continuing sensitive financial activity.
      </>,
    ],
    verify:
      "Confirm that your PalmPay app and device are receiving legitimate security updates.",
  },

  {
    title: "Know what to do if your phone is lost",
    summary:
      "A lost phone can create financial risk when it contains an active PalmPay account.",
    steps: [
      <>
        Contact your <strong>mobile network provider</strong> through its
        official channel.
      </>,
      <>
        Secure or replace the affected SIM where appropriate.
      </>,
      <>
        Contact <strong>PalmPay</strong> through its official support channel.
      </>,
      <>
        Tell PalmPay that your phone has been lost or may have been accessed by
        someone else.
      </>,
      <>
        Review recent transaction activity for anything unfamiliar.
      </>,
      <>
        Follow PalmPay's instructions for securing your account.
      </>,
    ],
    verify:
      "Confirm with your mobile network provider and PalmPay that the lost phone and affected account access have been secured.",
  },

  {
    title: "Know what to do after suspicious activity",
    summary:
      "If you see an unfamiliar transaction, unexpected account change or other warning sign, stop normal activity and investigate.",
    steps: [
      <>
        Do not make additional transfers while you investigate.
      </>,
      <>
        Review your <strong>transaction history</strong>.
      </>,
      <>
        Check whether your account information or security details have
        changed.
      </>,
      <>
        If you suspect your PIN or credentials were exposed, secure them using
        PalmPay's official process.
      </>,
      <>
        Preserve <strong>screenshots, transaction IDs and suspicious
        messages</strong>.
      </>,
      <>
        Contact PalmPay through its <strong>official customer-service or fraud
        channel</strong>.
      </>,
      <>
        If money was stolen or you were defrauded, consider reporting the
        incident to the appropriate authorities.
      </>,
    ],
    verify:
      "Keep the PalmPay complaint or case information and follow the instructions provided for securing and investigating the account.",
  },
];

export default function PalmPaySecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR PALMPAY ACCOUNT"
        title="Secure your PalmPay Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your PalmPay Account protects your money and financial activity.</strong>

          <p>
            That means protecting the account also means protecting your phone,
            SIM, PIN, OTPs, payment information and the decisions you make
            before approving transactions.
          </p>

          <p>
            PalmPay says it uses multiple authentication layers, fraud
            monitoring, account and card controls, and 24/7 in-app incident
            reporting. Your own verification habits remain an important part
            of staying protected.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>PALMPAY ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            PalmPay features can change between app versions and account
            types. Use the settings shown in your own official PalmPay app and
            verify each protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {palmPayChecks.map((check) => (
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
    <strong>Palmpay security is not a one-time task.</strong>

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