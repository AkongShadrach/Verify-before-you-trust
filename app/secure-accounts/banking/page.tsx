import { Hero, Card, Steps } from "@/components/ui";

const bankingChecks = [
  {
    title: "Protect your banking app login",
    summary:
      "Make sure the credentials and authentication methods used to access your banking app are protected from other people.",
    steps: [
      <>
        Open your bank's <strong>official mobile banking app</strong>.
      </>,
      <>
        Review the available <strong>security settings</strong>.
      </>,
      <>
        Make sure your banking-app password or login credentials are not shared
        with anyone.
      </>,
      <>
        Use a strong password or passcode where your bank provides one.
      </>,
      <>
        Do not save your banking password where another person can easily
        access it.
      </>,
      <>
        Never give your banking-app password to someone claiming to be from
        your bank.
      </>,
    ],
    verify:
      "Confirm that your banking-app login credentials are private, under your control and protected by the available security options.",
  },

  {
    title: "Turn on available security controls",
    summary:
      "Use the authentication and security features provided by your bank to add protection to your account.",
    steps: [
      <>
        Open your bank's <strong>official mobile banking app</strong>.
      </>,
      <>
        Open <strong>Settings</strong>, <strong>Security</strong> or the
        equivalent security section available on your bank's app.
      </>,
      <>
        Review the available <strong>biometric authentication</strong>,
        <strong> transaction authentication</strong> or other security
        controls.
      </>,
      <>
        Enable appropriate protections that you understand and can safely use.
      </>,
      <>
        Follow the bank's instructions to complete the setup.
      </>,
      <>
        Never approve a security change because someone contacted you
        unexpectedly and told you to do it.
      </>,
    ],
    verify:
      "Return to the security settings and confirm that the protection you enabled is shown as active.",
  },

  {
    title: "Protect your transaction PIN",
    summary:
      "Your transaction PIN can authorize financial activity, so treat it as a secret.",
    steps: [
      <>
        Never share your <strong>transaction PIN</strong> with another person.
      </>,
      <>
        Do not write your PIN where someone who finds your phone, card or
        wallet can easily discover it.
      </>,
      <>
        Shield the keypad when entering your PIN at a <strong>POS</strong>,
        ATM or other physical terminal.
      </>,
      <>
        Be aware of people standing close enough to watch you enter your PIN.
      </>,
      <>
        If you believe someone has seen or obtained your PIN, contact your bank
        through its <strong>official channel</strong> immediately.
      </>,
      <>
        Change the PIN through the bank's legitimate process if the bank
        provides that option.
      </>,
    ],
    verify:
      "Confirm that nobody else knows your transaction PIN and that you know how to change or report it if it becomes compromised.",
  },

  {
    title: "Protect your OTPs and authorization codes",
    summary:
      "One-time passwords and transaction authorization codes can be used to approve sensitive actions.",
    steps: [
      <>
        Treat every <strong>OTP</strong> or authorization code as secret.
      </>,
      <>
        Read the message carefully before entering or approving a code.
      </>,
      <>
        Check what transaction or action the code is actually authorizing when
        the message provides that information.
      </>,
      <>
        Never give an OTP to someone who calls, messages or emails you.
      </>,
      <>
        If you receive an unexpected OTP, do not share it and investigate why
        it was generated.
      </>,
      <>
        Contact your bank through an <strong>official channel</strong> if an
        unexpected authorization request continues.
      </>,
    ],
    verify:
      "Confirm that you understand what a code is authorizing before entering or approving it.",
  },

  {
    title: "Review transaction notifications",
    summary:
      "Transaction alerts can help you notice unauthorized activity quickly.",
    steps: [
      <>
        Open your bank's <strong>official app</strong>.
      </>,
      <>
        Review the available <strong>transaction alerts</strong> or
        notification settings.
      </>,
      <>
        Enable appropriate notifications where available.
      </>,
      <>
        Make sure your phone number or other notification destination is still
        under your control.
      </>,
      <>
        Pay attention to alerts for transactions you did not initiate.
      </>,
      <>
        If you receive an unexpected transaction alert, do not ignore it.
      </>,
    ],
    verify:
      "Confirm that your bank's available transaction notifications are active and reaching a device or channel you control.",
  },

  {
    title: "Review beneficiaries and saved recipients",
    summary:
      "Fraudsters may try to add or manipulate beneficiaries before money is transferred.",
    steps: [
      <>
        Open your bank's <strong>official mobile banking app</strong>.
      </>,
      <>
        Open the section for <strong>beneficiaries</strong>, saved recipients or
        transfer recipients.
      </>,
      <>
        Review the names and account details currently saved.
      </>,
      <>
        Remove recipients you no longer need where appropriate.
      </>,
      <>
        Investigate any beneficiary you do not recognize.
      </>,
      <>
        Before transferring money, independently verify the{" "}
        <strong>beneficiary name, account number and amount</strong>.
      </>,
      <>
        Do not rely only on a screenshot, forwarded message or caller's
        instructions.
      </>,
    ],
    verify:
      "Before confirming a transfer, verify the final beneficiary and amount on your bank's own transaction screen.",
  },

  {
    title: "Review transaction limits",
    summary:
      "Appropriate transaction limits can reduce the amount that can be moved if your account or device is compromised.",
    steps: [
      <>
        Open your bank's <strong>official app</strong>.
      </>,
      <>
        Look for <strong>transaction limits</strong>, transfer limits or the
        equivalent setting.
      </>,
      <>
        Review the limits currently available on your account.
      </>,
      <>
        Consider whether the limits are appropriate for your normal banking
        needs.
      </>,
      <>
        If your bank allows you to adjust them, choose limits that balance
        convenience and security.
      </>,
      <>
        Do not increase a transaction limit simply because someone contacting
        you tells you that it is required to receive money.
      </>,
    ],
    verify:
      "Confirm that your transaction limits are appropriate for your normal needs and were not changed unexpectedly.",
  },

  {
    title: "Secure the phone used for banking",
    summary:
      "A banking app can be exposed if another person can easily unlock the phone that contains it.",
    steps: [
      <>
        Make sure your phone has a strong <strong>screen lock</strong>.
      </>,
      <>
        Use supported <strong>biometric security</strong> where appropriate.
      </>,
      <>
        Keep your phone's operating system and security updates current.
      </>,
      <>
        Do not leave your banking app open and unattended where another person
        can access it.
      </>,
      <>
        Do not install banking apps from links sent through unsolicited
        messages.
      </>,
      <>
        Install your bank's app only through a legitimate app store or the
        bank's official distribution channel.
      </>,
    ],
    verify:
      "Lock your phone and confirm that your screen-lock protection is active before relying on the banking app for sensitive transactions.",
  },

  {
    title: "Watch for fake bank messages and calls",
    summary:
      "Scammers may impersonate banks and create urgency to make you reveal information or authorize transactions.",
    steps: [
      <>
        Stop when a message or caller creates <strong>urgency</strong> around
        your bank account.
      </>,
      <>
        Do not trust a caller simply because they know your name, account
        details or other personal information.
      </>,
      <>
        Never provide your <strong>PIN, OTP, password, token or authorization
        code</strong> to an unsolicited caller.
      </>,
      <>
        Do not click banking links sent through unexpected SMS, WhatsApp,
        email or social-media messages.
      </>,
      <>
        End the conversation if you are pressured to act immediately.
      </>,
      <>
        Contact the bank through a <strong>trusted official channel</strong>
        that you obtained independently.
      </>,
    ],
    verify:
      "Before acting on a banking request, verify it through a trusted channel that you already know belongs to your bank.",
  },

  {
    title: "Verify transfers before you approve them",
    summary:
      "A legitimate-looking request can still lead to a fraudulent transfer if the beneficiary or amount is wrong.",
    steps: [
      <>
        Stop before confirming the transaction.
      </>,
      <>
        Check the <strong>beneficiary name</strong>.
      </>,
      <>
        Check the <strong>account number</strong>.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        Check the transaction description or reference where applicable.
      </>,
      <>
        If the request came through WhatsApp, SMS, email or social media, verify
        the request through a separate trusted channel.
      </>,
      <>
        Do not let urgency prevent you from checking the final transaction
        details.
      </>,
      <>
        Only approve the transaction when the details match what you intended.
      </>,
    ],
    verify:
      "Before entering your PIN or authorization code, confirm that the final transaction details shown by your bank are exactly what you intended.",
  },

  {
    title: "Know what to do after a suspicious transaction",
    summary:
      "If money leaves your account unexpectedly or you authorize a payment because of deception, act quickly.",
    steps: [
      <>
        Stop sending additional money.
      </>,
      <>
        Do not continue communicating with the suspected scammer while trying
        to resolve the problem.
      </>,
      <>
        Preserve <strong>transaction references, screenshots, messages and
        other evidence</strong>.
      </>,
      <>
        Contact your bank immediately through its{" "}
        <strong>official fraud-reporting or customer-support channel</strong>.
      </>,
      <>
        Tell the bank clearly what happened and provide the relevant transaction
        details.
      </>,
      <>
        Ask the bank what protective action should be taken on the account,
        card or affected channel.
      </>,
      <>
        If the incident involves a fraudulent transfer, report it as soon as
        possible rather than waiting.
      </>,
    ],
    verify:
      "Obtain and keep the bank's complaint or case reference and follow the bank's instructions for the investigation.",
  },

  {
    title: "Know what to do if your phone or card is lost",
    summary:
      "A lost phone or payment card can create financial risk if it is not secured quickly.",
    steps: [
      <>
        If your <strong>bank card</strong> is lost or stolen, contact the bank
        immediately through its official channel.
      </>,
      <>
        Ask the bank about <strong>blocking or securing the card</strong>.
      </>,
      <>
        If your phone is lost or stolen, contact your mobile network provider
        where appropriate to secure your mobile number.
      </>,
      <>
        Use a trusted device to review and secure your banking accounts.
      </>,
      <>
        Change relevant passwords if you believe the lost device may have
        exposed them.
      </>,
      <>
        Review recent banking activity for transactions you did not initiate.
      </>,
      <>
        Do not wait until the next day if you believe someone may have access
        to your banking credentials.
      </>,
    ],
    verify:
      "Confirm with your bank and, where relevant, your mobile network provider that the affected card, account or number has been secured.",
  },

  {
    title: "Review your banking security periodically",
    summary:
      "Banking security is not a one-time task. Review the controls after major changes or suspicious events.",
    steps: [
      <>
        Review your <strong>banking-app security settings</strong>.
      </>,
      <>
        Review your <strong>transaction notifications</strong>.
      </>,
      <>
        Review your <strong>beneficiaries</strong> and saved recipients.
      </>,
      <>
        Review your <strong>transaction limits</strong>.
      </>,
      <>
        Check that your registered phone number and other contact information
        are still correct.
      </>,
      <>
        Review recent transactions for anything unfamiliar.
      </>,
      <>
        Repeat these checks after changing phones, passwords or other
        important account details.
      </>,
    ],
    verify:
      "Confirm that your important banking security controls still match your current situation and normal banking needs.",
  },
];

export default function BankingSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR BANKING"
        title="Secure your Nigerian banking accounts."
      >
        Practical security guidance for mobile banking, transfers, cards, PINs,
        OTPs and the devices you use to access your money.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your bank should never need your secrets.</strong>

          <p>
            Never give an unsolicited caller, message sender or supposed
            support agent your <strong>PIN, OTP, password, token or
            authorization code</strong>.
          </p>

          <p>
            When money is involved, slow down. Verify the beneficiary, account
            number and final amount through your bank's own channel before
            approving a transaction.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>NIGERIAN BANKING SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Banking apps differ from one bank to another. These guides focus on
            the security principle and the type of setting to look for rather
            than pretending every bank uses the same menu.
          </p>
        </div>

        <div className="grid">
          {bankingChecks.map((check) => (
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
    <strong>Banking Account security is not a one-time task.</strong>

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