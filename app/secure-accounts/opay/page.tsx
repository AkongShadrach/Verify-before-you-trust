import { Hero, Card, Steps } from "@/components/ui";

const opayChecks = [
  {
    title: "Protect your OPay payment PIN",
    summary:
      "Your payment PIN is a critical authorization credential. Keep it private and never give it to another person.",
    steps: [
      <>
        Open the official <strong>OPay app</strong>.
      </>,
      <>
        Open the available <strong>Security</strong> or account settings.
      </>,
      <>
        Review the security options associated with your payment account.
      </>,
      <>
        Make sure your <strong>payment PIN</strong> is known only to you.
      </>,
      <>
        Avoid obvious PIN combinations that someone who knows you could guess.
      </>,
      <>
        Shield your screen when entering your PIN around other people.
      </>,
      <>
        If you believe your PIN has been exposed, use OPay's official
        recovery or PIN-reset process.
      </>,
    ],
    verify:
      "Confirm that your payment PIN is private, difficult to guess and known only to you.",
  },

  {
    title: "Protect your OTP and verification codes",
    summary:
      "Treat every OTP or verification code as confidential. An unexpected request for your code is a warning sign.",
    steps: [
      <>
        Treat every <strong>OTP or verification code</strong> as private.
      </>,
      <>
        Never read an OTP to an unexpected caller.
      </>,
      <>
        Never send an OTP through <strong>WhatsApp, SMS or social media</strong>.
      </>,
      <>
        If a code arrives when you are not signing in or performing an action,
        stop and investigate.
      </>,
      <>
        Do not enter a verification code because someone says they are helping
        you.
      </>,
      <>
        Contact OPay through an official support channel if you suspect an
        attempted account takeover.
      </>,
    ],
    verify:
      "Confirm that every verification code you use relates to an action you personally initiated.",
  },

  {
    title: "Protect your phone and SIM",
    summary:
      "Your phone can provide access to your OPay account and verification messages, so protect both the device and SIM.",
    steps: [
      <>
        Use a strong <strong>screen lock</strong> on your phone.
      </>,
      <>
        Use fingerprint or Face ID where supported.
      </>,
      <>
        Keep your phone's operating system updated.
      </>,
      <>
        Keep your OPay-registered <strong>SIM</strong> under your control.
      </>,
      <>
        Investigate unexplained loss of mobile service.
      </>,
      <>
        Never give your SIM to someone claiming they need it to fix your OPay
        account.
      </>,
      <>
        If your phone is lost or stolen, secure the device and contact OPay
        through its official support channel.
      </>,
    ],
    verify:
      "Confirm that your phone, SIM and device lock remain under your control.",
  },

  {
    title: "Use biometric protection when available",
    summary:
      "Device-based biometric protection can add another barrier against someone opening your OPay account on your phone.",
    steps: [
      <>
        Open the official <strong>OPay app</strong>.
      </>,
      <>
        Open the available <strong>Security</strong> settings.
      </>,
      <>
        Look for fingerprint, Face ID or another supported biometric option.
      </>,
      <>
        Enable the feature if it is available on your device and account.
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
      "Confirm that biometric protection is active and that nobody else's biometric information is registered on your phone.",
  },

  {
    title: "Verify your account information",
    summary:
      "Keep the personal and identity information connected to your OPay account accurate and under your control.",
    steps: [
      <>
        Open your <strong>Profile</strong> or account information area.
      </>,
      <>
        Review the name and contact information shown.
      </>,
      <>
        Check the phone number associated with your account.
      </>,
      <>
        Review any identity or verification information requested by OPay.
      </>,
      <>
        Do not submit identity information through an unexpected WhatsApp
        message, social-media account or unfamiliar website.
      </>,
      <>
        Complete identity verification only through the official OPay app or
        legitimate OPay channel.
      </>,
    ],
    verify:
      "Confirm that the information attached to your OPay account belongs to you and remains under your control.",
  },

  {
    title: "Verify the recipient before transferring money",
    summary:
      "A familiar name or urgent request does not prove that a transfer is safe.",
    steps: [
      <>
        Stop before confirming the transfer.
      </>,
      <>
        Check the <strong>recipient's name</strong>.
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
        If someone claims to be a relative or friend in an emergency, call
        them using a number you already know.
      </>,
      <>
        Enter your payment PIN only after the final details are correct.
      </>,
    ],
    verify:
      "Confirm the recipient, account number and amount independently before authorizing the transfer.",
  },

  {
    title: "Review the final amount carefully",
    summary:
      "A changed amount can turn an ordinary payment into a major financial loss.",
    steps: [
      <>
        Stop on the final <strong>confirmation screen</strong>.
      </>,
      <>
        Read the amount carefully.
      </>,
      <>
        Check the recipient details again.
      </>,
      <>
        Pay attention to extra zeros or an amount different from what you
        originally intended.
      </>,
      <>
        Do not allow another person to rush you through the confirmation.
      </>,
      <>
        Cancel the transaction if anything looks different.
      </>,
    ],
    verify:
      "Confirm that the final amount displayed is exactly the amount you intended to send.",
  },

  {
    title: "Do not trust payment screenshots",
    summary:
      "A screenshot or message claiming that money has been sent is not proof that the payment reached your OPay account.",
    steps: [
      <>
        Do not release goods or services based only on a{" "}
        <strong>payment screenshot</strong>.
      </>,
      <>
        Open the official OPay app.
      </>,
      <>
        Check your <strong>transaction history or balance</strong>.
      </>,
      <>
        Confirm that the payment actually appears in your account.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        If the money is not reflected in your account, stop and investigate
        before releasing anything.
      </>,
    ],
    verify:
      "Confirm the payment inside your own OPay account rather than trusting a screenshot or message.",
  },

  {
    title: "Check transaction status",
    summary:
      "OPay's payment systems distinguish between successful, pending, failed, cancelled and other transaction states. Do not assume that an initiated payment is successful.",
    steps: [
      <>
        Open the official <strong>OPay app</strong>.
      </>,
      <>
        Open your <strong>transaction history</strong>.
      </>,
      <>
        Select the transaction you want to investigate.
      </>,
      <>
        Review its current <strong>status</strong>.
      </>,
      <>
        Check the amount and recipient details.
      </>,
      <>
        If a transaction is still pending, do not automatically send another
        payment simply because someone says the first one failed.
      </>,
      <>
        Contact OPay through an official channel if the status remains unclear.
      </>,
    ],
    verify:
      "Confirm the actual transaction status inside OPay before treating the payment as successful or attempting another payment.",
  },

  {
    title: "Review your transaction history",
    summary:
      "Regular checks can help you identify transfers, payments or withdrawals that you did not authorize.",
    steps: [
      <>
        Open the official <strong>OPay app</strong>.
      </>,
      <>
        Open your <strong>transaction history</strong>.
      </>,
      <>
        Review recent transfers, payments and withdrawals.
      </>,
      <>
        Check unfamiliar amounts and recipients.
      </>,
      <>
        Preserve <strong>screenshots and transaction references</strong> if
        something appears suspicious.
      </>,
      <>
        Report suspicious activity through OPay's official support channel.
      </>,
    ],
    verify:
      "Confirm that the important recent transactions in your OPay account were authorized by you.",
  },

  {
    title: "Protect your OPay card",
    summary:
      "If you use an OPay debit card, protect its credentials and monitor card activity separately from your app login.",
    steps: [
      <>
        Open the <strong>Cards</strong> section of the official OPay app.
      </>,
      <>
        Review the cards associated with your account.
      </>,
      <>
        Confirm that every active card is one you recognize.
      </>,
      <>
        Never share your <strong>card PIN, CVV or full card number</strong>.
      </>,
      <>
        Review recent card transactions.
      </>,
      <>
        If your card is lost or stolen, use the available card controls or
        contact OPay through an official support channel.
      </>,
    ],
    verify:
      "Confirm that every active OPay card belongs to you and that recent card activity is legitimate.",
  },

  {
    title: "Be careful with OPay customer-care contacts",
    summary:
      "Scammers may impersonate financial-service representatives and ask for PINs, OTPs, passwords or money.",
    steps: [
      <>
        Be cautious when someone unexpectedly claims to be{" "}
        <strong>OPay customer service</strong>.
      </>,
      <>
        Never provide your <strong>payment PIN</strong>.
      </>,
      <>
        Never provide an <strong>OTP</strong> to an unexpected caller or
        message sender.
      </>,
      <>
        Never transfer money because someone says it is necessary to secure or
        unlock your account.
      </>,
      <>
        Do not allow an unknown person to control your phone remotely.
      </>,
      <>
        End the conversation and contact OPay through its official support
        channel.
      </>,
    ],
    verify:
      "Confirm unexpected customer-care requests independently through OPay's verified support channels.",
  },

  {
    title: "Avoid fake OPay links and websites",
    summary:
      "Phishing pages can imitate OPay and attempt to steal your login details, PIN or verification information.",
    steps: [
      <>
        Open OPay through the <strong>official app</strong>.
      </>,
      <>
        Be cautious with unexpected links received through WhatsApp, SMS,
        email or social media.
      </>,
      <>
        Do not enter your password, PIN or OTP into an unfamiliar website.
      </>,
      <>
        Do not install an OPay APK from an unsolicited link.
      </>,
      <>
        If a message threatens account closure or promises a reward for
        clicking a link, stop and verify it independently.
      </>,
      <>
        Use OPay's official support channels when you need assistance.
      </>,
    ],
    verify:
      "Confirm that you are using the legitimate OPay app or official website before entering sensitive information.",
  },

  {
    title: "Be careful with fake rewards and promotions",
    summary:
      "Fake bonuses, giveaways and referral rewards can be used to trick people into clicking malicious links or sharing account information.",
    steps: [
      <>
        Be suspicious of unexpected <strong>cashback, giveaway or reward</strong>
        messages.
      </>,
      <>
        Do not provide your PIN or OTP to claim a promotion.
      </>,
      <>
        Do not pay an unexpected fee to receive a supposed OPay reward.
      </>,
      <>
        Verify promotions through OPay's official channels.
      </>,
      <>
        Do not click a promotional link simply because it contains the OPay
        name or logo.
      </>,
      <>
        Stop if the offer creates urgency or demands secrecy.
      </>,
    ],
    verify:
      "Confirm the promotion through an official OPay source before sending money or sharing information.",
  },

  {
    title: "Protect your OPay business or POS credentials",
    summary:
      "Business and POS users have additional credentials and transaction responsibilities that should be protected separately.",
    steps: [
      <>
        Give access only to <strong>authorized staff</strong>.
      </>,
      <>
        Do not share one person's account credentials with everyone operating a
        POS or business account.
      </>,
      <>
        Protect POS devices with the available security controls.
      </>,
      <>
        Keep staff from writing transaction credentials where customers can
        see them.
      </>,
      <>
        Review business transactions regularly.
      </>,
      <>
        Remove access when a staff member leaves or no longer needs it.
      </>,
    ],
    verify:
      "Confirm that only authorized people can access your OPay business or POS account and that transaction activity is being reviewed.",
  },

  {
    title: "Protect OPay API credentials",
    summary:
      "For businesses using OPay integrations, API credentials can authorize payment requests and must be treated as sensitive secrets.",
    steps: [
      <>
        Keep your OPay <strong>client authentication key</strong> and other
        private credentials on your server.
      </>,
      <>
        Never place secret credentials in public frontend code.
      </>,
      <>
        Never commit secret keys to a public GitHub repository.
      </>,
      <>
        Store credentials using <strong>environment variables or a secrets
        manager</strong>.
      </>,
      <>
        Restrict access to developers and systems that actually need it.
      </>,
      <>
        If a secret credential is exposed, rotate or replace it using OPay's
        official developer process.
      </>,
    ],
    verify:
      "Confirm that private OPay API credentials are not exposed in browser code, public repositories or public messages.",
  },

  {
    title: "Protect OPay webhooks and payment integrations",
    summary:
      "Businesses using OPay payment integrations should protect their server and verify payment status before treating a transaction as complete.",
    steps: [
      <>
        Keep your <strong>webhook endpoint</strong> on infrastructure you
        control.
      </>,
      <>
        Use <strong>HTTPS</strong> for your payment integration.
      </>,
      <>
        Keep your server and application dependencies updated.
      </>,
      <>
        Do not expose API credentials in client-side code.
      </>,
      <>
        Verify transaction status through your trusted backend process.
      </>,
      <>
        Review webhook configuration whenever your infrastructure changes.
      </>,
    ],
    verify:
      "Confirm that your OPay payment integration is using secure server-side credentials and that transaction status is verified before fulfillment.",
  },

  {
    title: "Know what to do after losing your phone",
    summary:
      "A lost phone can expose access to your OPay account, OTPs and other sensitive financial information.",
    steps: [
      <>
        Use your device's official <strong>Find My Device</strong> or
        equivalent service to lock or secure the phone where available.
      </>,
      <>
        Contact your mobile network provider if your SIM is also lost.
      </>,
      <>
        Contact OPay through an official support channel.
      </>,
      <>
        Tell OPay that your device may no longer be under your control.
      </>,
      <>
        Review recent account activity when you regain access.
      </>,
      <>
        Change your security credentials if you believe they may have been
        exposed.
      </>,
    ],
    verify:
      "Confirm that the lost device and SIM have been secured and that OPay has been informed if account access may be at risk.",
  },

  {
    title: "Report an unauthorized transaction",
    summary:
      "If money moves from your OPay account without your authorization, treat it as a security incident and report it promptly.",
    steps: [
      <>
        Stop making additional transactions while you investigate.
      </>,
      <>
        Open your OPay <strong>transaction history</strong>.
      </>,
      <>
        Record the <strong>amount, recipient, date and transaction reference</strong>
        where available.
      </>,
      <>
        Preserve screenshots and relevant messages.
      </>,
      <>
        Secure your account by changing the relevant credentials if necessary.
      </>,
      <>
        Contact OPay through its <strong>official customer-service channel</strong>.
      </>,
      <>
        Follow the instructions provided during the investigation.
      </>,
    ],
    verify:
      "Confirm that OPay has received your unauthorized-transaction report and that you have preserved the relevant evidence.",
  },

  {
    title: "Do not send money to a supposed recovery agent",
    summary:
      "After a scam, another person may promise to recover your money for an upfront payment. This can become a second scam.",
    steps: [
      <>
        Stop communicating with the suspected scammer.
      </>,
      <>
        Do not pay an unknown person to "recover" your funds.
      </>,
      <>
        Do not give anyone your <strong>PIN, OTP or password</strong> during a
        supposed recovery process.
      </>,
      <>
        Contact OPay directly through its official support channel.
      </>,
      <>
        Preserve the original messages, phone numbers and transaction
        information.
      </>,
      <>
        Report the matter to the appropriate authorities where necessary.
      </>,
    ],
    verify:
      "Confirm that you are dealing directly with OPay or another legitimate authority rather than an unsolicited recovery agent.",
  },
];

export default function OPaySecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR OPAY ACCOUNT"
        title="Secure your OPay Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your OPay Account can move real money.</strong>

          <p>
            OPay can be used for transfers, payments, cards and other financial
            services. Protecting the account therefore means protecting your
            phone, SIM, PIN, OTPs, payment decisions and transaction history.
          </p>

          <p>
            If you also operate an OPay business or POS service, protect the
            additional staff access, devices and payment-integration
            credentials separately.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>OPAY ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            OPay features can vary by device, account type and app version.
            Use the security options shown in your own official OPay app and
            verify each protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {opayChecks.map((check) => (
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
    <strong>Facebook security is not a one-time task.</strong>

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