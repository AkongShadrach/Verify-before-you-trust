import { Hero, Card, Steps } from "@/components/ui";

const ussdChecks = [
  {
    title: "Use only your bank's official USSD code",
    summary:
      "Do not dial a USSD code simply because someone sent it to you in a message or told you over the phone.",
    steps: [
      <>
        Find your bank's <strong>official USSD code</strong> from a trusted
        source.
      </>,
      <>
        Use your bank's official website, official app, card documentation or
        another trusted bank-provided source to confirm the code.
      </>,
      <>
        Save the verified code somewhere convenient if you use USSD regularly.
      </>,
      <>
        Be cautious if someone suddenly sends you a different code through
        <strong> WhatsApp, SMS or social media</strong>.
      </>,
      <>
        Do not dial a code simply because someone says your account will be
        blocked if you do not.
      </>,
      <>
        If you are unsure, contact your bank through its{" "}
        <strong>official customer-service channel</strong>.
      </>,
    ],
    verify:
      "Before using USSD, confirm that the code you are about to dial came from a trusted official source belonging to your bank.",
  },

  {
    title: "Protect your USSD PIN",
    summary:
      "Your USSD PIN is a security secret. Treat it with the same care as other banking credentials.",
    steps: [
      <>
        Never share your <strong>USSD PIN</strong> with another person.
      </>,
      <>
        Do not tell anyone your PIN over a phone call, WhatsApp message or
        face-to-face conversation.
      </>,
      <>
        Shield your phone screen when entering your PIN around other people.
      </>,
      <>
        Do not write your PIN somewhere that another person can easily find.
      </>,
      <>
        If you believe someone has seen or obtained your PIN, contact your bank
        through an <strong>official channel</strong>.
      </>,
      <>
        Change or reset the PIN using your bank's legitimate process if
        necessary.
      </>,
    ],
    verify:
      "Confirm that nobody else knows your USSD PIN and that you know how to change or report it if it becomes compromised.",
  },

  {
    title: "Verify the transaction before approving it",
    summary:
      "USSD makes transactions convenient, but convenience should never replace verification.",
    steps: [
      <>
        Start the transaction only after you know exactly what you intend to
        do.
      </>,
      <>
        Check the <strong>beneficiary name</strong> shown by your bank where
        available.
      </>,
      <>
        Check the <strong>account number</strong>.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        Check any transaction description or reference shown.
      </>,
      <>
        If the request came from another person, verify the request through a
        separate trusted channel.
      </>,
      <>
        Do not allow urgency to prevent you from checking the final details.
      </>,
      <>
        Only enter your <strong>PIN</strong> when the transaction details are
        correct and you genuinely intend to authorize it.
      </>,
    ],
    verify:
      "Before entering your PIN, confirm that the final transaction details match exactly what you intended.",
  },

  {
    title: "Never give your PIN or OTP to a caller",
    summary:
      "A person can sound convincing and still be a scammer. Your banking secrets remain yours.",
    steps: [
      <>
        Stop if someone calls claiming to be your <strong>bank</strong> and
        asks for your PIN.
      </>,
      <>
        Never provide your <strong>USSD PIN</strong>, OTP, password, token or
        authorization code.
      </>,
      <>
        Do not read an SMS verification code to a caller.
      </>,
      <>
        Do not follow USSD instructions simply because a caller claims they are
        trying to protect your account.
      </>,
      <>
        End the call if you feel pressured.
      </>,
      <>
        Contact your bank using a <strong>trusted official number</strong> or
        channel that you obtained independently.
      </>,
    ],
    verify:
      "If someone asks for a banking secret, stop and verify the request independently instead of continuing the conversation.",
  },

  {
    title: "Be careful with USSD instructions sent by message",
    summary:
      "Scammers can use SMS, WhatsApp and social media to convince people to dial codes or authorize transactions.",
    steps: [
      <>
        Treat unexpected USSD instructions as <strong>unverified</strong>.
      </>,
      <>
        Check who sent the message.
      </>,
      <>
        Do not assume that a familiar name or profile means the request is
        legitimate.
      </>,
      <>
        Be especially cautious if the message creates <strong>urgency</strong>
        or threatens account closure.
      </>,
      <>
        Do not dial a code because someone says it will unlock, upgrade,
        reverse or secure your account.
      </>,
      <>
        Verify the instruction through your bank's official channel.
      </>,
    ],
    verify:
      "Only follow a USSD instruction after independently confirming that the instruction and code are legitimate.",
  },

  {
    title: "Be careful when using another person's phone",
    summary:
      "USSD transactions can expose sensitive banking information if another person has access to the phone or watches what you enter.",
    steps: [
      <>
        Whenever possible, use <strong>your own phone</strong> for banking.
      </>,
      <>
        Avoid performing sensitive banking transactions on a phone you do not
        control.
      </>,
      <>
        If you must use another device in an emergency, be especially careful
        about what appears on the screen.
      </>,
      <>
        Shield your <strong>PIN</strong> when entering it.
      </>,
      <>
        Do not allow another person to enter your PIN for you.
      </>,
      <>
        End the session normally when the transaction is complete.
      </>,
    ],
    verify:
      "Confirm that you are using a device you trust and that nobody else has seen your PIN or transaction information.",
  },

  {
    title: "Check the transaction confirmation",
    summary:
      "A transaction should not be considered complete simply because you entered a USSD code.",
    steps: [
      <>
        Wait for the <strong>transaction confirmation</strong> from your bank.
      </>,
      <>
        Review the amount and transaction status shown.
      </>,
      <>
        Keep the <strong>transaction reference</strong> if one is provided.
      </>,
      <>
        Check your bank's SMS, app notification or account balance where
        appropriate.
      </>,
      <>
        If the transaction fails, do not immediately repeat it without checking
        whether the first attempt was actually processed.
      </>,
      <>
        If the status is unclear, contact your bank through its{" "}
        <strong>official support channel</strong>.
      </>,
    ],
    verify:
      "Confirm the final transaction status through your bank's own confirmation or account records.",
  },

  {
    title: "Do not repeat a transaction blindly",
    summary:
      "A failed-looking USSD session does not always mean that no transaction occurred.",
    steps: [
      <>
        If USSD displays an <strong>error or timeout</strong>, stop before
        immediately trying again.
      </>,
      <>
        Check for an SMS or other transaction notification.
      </>,
      <>
        Check your account balance or transaction history through a trusted
        banking channel.
      </>,
      <>
        Look for a transaction reference or debit confirmation.
      </>,
      <>
        If you cannot determine whether the transaction succeeded, contact your
        bank before attempting the transaction again.
      </>,
    ],
    verify:
      "Confirm whether the original transaction succeeded or failed before attempting the same transaction again.",
  },

  {
    title: "Secure your SIM and phone number",
    summary:
      "Your mobile number may be connected to banking notifications and authentication, so protect access to it.",
    steps: [
      <>
        Keep your <strong>SIM card</strong> under your control.
      </>,
      <>
        Protect your phone with a strong <strong>screen lock</strong>.
      </>,
      <>
        Do not give your SIM or phone to someone simply because they claim to
        need it for a banking problem.
      </>,
      <>
        Pay attention if your phone suddenly loses network service without an
        obvious reason.
      </>,
      <>
        If you suspect your SIM or number has been compromised, contact your
        mobile network provider and bank through their{" "}
        <strong>official channels</strong>.
      </>,
    ],
    verify:
      "Confirm that your SIM, phone and mobile number remain under your control and that unexpected loss of service has been investigated.",
  },

  {
    title: "Protect your phone from unauthorized access",
    summary:
      "USSD security also depends on protecting the physical device used to access your bank.",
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
        Do not leave your phone unlocked around people you do not trust.
      </>,
      <>
        Do not install suspicious applications that request unnecessary access
        to your SMS, phone or financial information.
      </>,
      <>
        Review unusual applications or permissions if something about your
        phone changes unexpectedly.
      </>,
    ],
    verify:
      "Lock your phone and confirm that the security protection is active before using USSD for sensitive transactions.",
  },

  {
    title: "Know what to do after a suspicious USSD transaction",
    summary:
      "If money leaves your account unexpectedly or you were deceived into authorizing a transaction, act quickly.",
    steps: [
      <>
        Stop making additional transactions while you investigate.
      </>,
      <>
        Preserve <strong>transaction references, SMS messages, screenshots and
        other evidence</strong>.
      </>,
      <>
        Contact your bank immediately through its{" "}
        <strong>official fraud-reporting or customer-service channel</strong>.
      </>,
      <>
        Explain what happened clearly and provide the transaction details.
      </>,
      <>
        Ask the bank what protective action should be taken on your account.
      </>,
      <>
        If you believe your PIN or other credentials were exposed, tell the
        bank so they can advise you on securing the affected channel.
      </>,
      <>
        Do not continue negotiating with the suspected scammer while waiting
        for the bank's response.
      </>,
    ],
    verify:
      "Obtain and keep the bank's complaint or case reference and follow the bank's instructions for the investigation.",
  },

  {
    title: "Secure USSD after losing your phone or SIM",
    summary:
      "A lost phone or compromised SIM can create additional banking risk and should be addressed quickly.",
    steps: [
      <>
        Contact your <strong>mobile network provider</strong> through its
        official channel if your phone or SIM is lost.
      </>,
      <>
        Ask about securing or replacing the affected SIM where appropriate.
      </>,
      <>
        Contact your <strong>bank</strong> immediately through its official
        channel.
      </>,
      <>
        Tell the bank that your phone or SIM has been lost or may have been
        compromised.
      </>,
      <>
        Ask what steps the bank recommends for securing your USSD and other
        electronic banking channels.
      </>,
      <>
        Review recent account activity for transactions you did not initiate.
      </>,
    ],
    verify:
      "Confirm with your bank and mobile network provider that the affected phone, SIM or banking access has been secured.",
  },

  {
    title: "Review your USSD security periodically",
    summary:
      "USSD security is not a one-time task. Review your habits and banking protections regularly.",
    steps: [
      <>
        Confirm that you still know your bank's <strong>official USSD
        code</strong>.
      </>,
      <>
        Review your <strong>transaction notifications</strong>.
      </>,
      <>
        Check recent transactions for anything unfamiliar.
      </>,
      <>
        Review your transaction limits where your bank provides that option.
      </>,
      <>
        Confirm that your mobile number and SIM remain under your control.
      </>,
      <>
        Review your phone's <strong>screen-lock and security settings</strong>.
      </>,
      <>
        Repeat these checks after changing phones, changing SIMs or noticing
        suspicious activity.
      </>,
    ],
    verify:
      "Confirm that your USSD access, phone, SIM and banking security controls still match your current situation.",
  },
];

export default function USSDSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR USSD BANKING"
        title="Secure your USSD banking."
      >
        Practical protection for PINs, USSD transactions, mobile numbers,
        transfers and the phones you use to access your money.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>USSD is convenient. That does not mean you should rush.</strong>

          <p>
            Before authorizing a transaction, confirm the{" "}
            <strong>beneficiary, account number and amount</strong>. The CBN's
            consumer guidance specifically emphasizes protecting PINs,
            promptly reporting fraud and confirming transaction details and
            recipients before authorization.
          </p>

          <p>
            Most importantly, never give your <strong>PIN, OTP, password,
            token or authorization code</strong> to someone who contacts you
            unexpectedly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>USSD SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            USSD menus differ between banks. These guides focus on safe
            banking behaviour and the security controls you should look for
            rather than pretending every bank uses the same steps.
          </p>
        </div>

        <div className="grid">
          {ussdChecks.map((check) => (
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
    <strong>Ussd security is not a one-time task.</strong>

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