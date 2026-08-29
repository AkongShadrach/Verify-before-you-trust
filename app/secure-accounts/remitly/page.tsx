import { Hero, Card, Steps } from "@/components/ui";

const remitlyChecks = [
  {
    title: "Turn on two-factor authentication",
    summary:
      "Add another layer of protection so a stolen password is less likely to be enough to access your Remitly account.",
    steps: [
      <>
        Open the official <strong>Remitly app</strong> or website.
      </>,
      <>
        Sign in normally.
      </>,
      <>
        Open your <strong>account or security settings</strong>.
      </>,
      <>
        Look for <strong>Two-factor authentication</strong> or the available
        security-verification option.
      </>,
      <>
        Follow the instructions shown by Remitly.
      </>,
      <>
        If Remitly offers verification through your mobile phone or an
        authenticator app, complete the setup.
      </>,
      <>
        Complete the verification process.
      </>,
    ],
    verify:
      "Confirm that two-factor authentication or the available additional verification method is active on your Remitly account.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Remitly password should be unique and should not be reused on another important account.",
    steps: [
      <>
        Open your <strong>account or security settings</strong>.
      </>,
      <>
        Find the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use anywhere else.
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
        Never give your password to someone claiming to be Remitly support.
      </>,
    ],
    verify:
      "Confirm that the password was changed successfully and that you can sign in normally using the new password.",
  },

  {
    title: "Protect your phone and verification number",
    summary:
      "Your mobile phone can be part of Remitly's identity-verification process, so protect both the device and number you use.",
    steps: [
      <>
        Use a strong <strong>screen lock</strong>.
      </>,
      <>
        Use fingerprint or Face ID where appropriate.
      </>,
      <>
        Keep your phone's operating system updated.
      </>,
      <>
        Keep the mobile number associated with your Remitly account under your
        control.
      </>,
      <>
        Investigate unexplained loss of mobile service.
      </>,
      <>
        If your phone or SIM is lost, contact your mobile network provider and
        Remitly through official channels.
      </>,
    ],
    verify:
      "Confirm that your phone and the mobile number used for Remitly verification remain under your control.",
  },

  {
    title: "Protect verification codes",
    summary:
      "A verification code can help prove that you are the person accessing the account. Never use one to approve something you did not initiate.",
    steps: [
      <>
        Treat every <strong>OTP or verification code</strong> as confidential.
      </>,
      <>
        Never read a code to an unexpected caller.
      </>,
      <>
        Never send a verification code through <strong>WhatsApp, SMS or social
        media</strong>.
      </>,
      <>
        If a code arrives when you are not signing in or performing an action,
        stop and investigate.
      </>,
      <>
        Do not enter a code simply because someone says they are helping you.
      </>,
      <>
        Contact Remitly through an official channel if you suspect an attempted
        account takeover.
      </>,
    ],
    verify:
      "Confirm that every verification code you use relates to an action you personally initiated.",
  },

  {
    title: "Verify the recipient before sending money",
    summary:
      "A transfer to the wrong person can be difficult to recover, so verify the recipient before confirming.",
    steps: [
      <>
        Stop before approving the transfer.
      </>,
      <>
        Check the <strong>recipient's name</strong>.
      </>,
      <>
        Check the <strong>destination account or pickup details</strong>.
      </>,
      <>
        Check the <strong>amount and currency</strong>.
      </>,
      <>
        If the request came through WhatsApp, SMS, social media or a phone
        call, verify it through another trusted channel.
      </>,
      <>
        If someone claims to be a relative or friend in an emergency, call
        them through a number you already know rather than relying on the
        message.
      </>,
      <>
        Approve the transfer only after every important detail matches what you
        intended.
      </>,
    ],
    verify:
      "Before sending money, confirm the recipient, destination, amount and currency independently.",
  },

  {
    title: "Review the final transfer details",
    summary:
      "Do not rush through the final confirmation screen simply because you have sent money to the same person before.",
    steps: [
      <>
        Stop on the final <strong>transfer-review screen</strong>.
      </>,
      <>
        Read the recipient details carefully.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        Check the <strong>currency</strong>.
      </>,
      <>
        Review the delivery method and destination.
      </>,
      <>
        Check the expected delivery information shown by Remitly.
      </>,
      <>
        Cancel and investigate if anything does not match your intention.
      </>,
    ],
    verify:
      "Confirm that every important transfer detail matches what you intended before completing the transaction.",
  },

  {
    title: "Check your transfer status",
    summary:
      "Do not rely on a recipient's message or screenshot alone to determine whether a transfer was successfully delivered.",
    steps: [
      <>
        Open the official <strong>Remitly app</strong> or website.
      </>,
      <>
        Open your <strong>transfer history</strong>.
      </>,
      <>
        Select the relevant transfer.
      </>,
      <>
        Review the current <strong>transfer status</strong>.
      </>,
      <>
        Check the amount, recipient and delivery details.
      </>,
      <>
        If the status is unclear, contact Remitly through official support
        before sending the money again.
      </>,
    ],
    verify:
      "Confirm the transfer status inside your own Remitly account rather than relying only on a message or screenshot.",
  },

  {
    title: "Be careful with urgent family requests",
    summary:
      "Scammers can impersonate relatives or friends and use emergencies to pressure you into sending money immediately.",
    steps: [
      <>
        Stop when someone suddenly asks for <strong>urgent money</strong>.
      </>,
      <>
        Do not assume the request is genuine because the person's name or
        profile looks familiar.
      </>,
      <>
        Call the person through a <strong>trusted number you already
        have</strong>.
      </>,
      <>
        Ask a question that a genuine person would be able to answer.
      </>,
      <>
        Verify the destination account or pickup information independently.
      </>,
      <>
        Never let emotional pressure replace verification.
      </>,
    ],
    verify:
      "Confirm the identity of the person requesting money through a separate trusted channel before sending the transfer.",
  },

  {
    title: "Recognize fake Remitly support",
    summary:
      "Scammers may impersonate Remitly representatives to obtain personal information, payment details or account access.",
    steps: [
      <>
        Be cautious when someone unexpectedly claims to be{" "}
        <strong>Remitly support</strong>.
      </>,
      <>
        Never provide your <strong>password or payment information</strong>
        because an unexpected person asks for it.
      </>,
      <>
        Never give an OTP or verification code to an unexpected caller or
        message sender.
      </>,
      <>
        Do not allow an unknown person to control your device remotely.
      </>,
      <>
        Do not transfer money because someone says it is necessary to "secure"
        or "unlock" your account.
      </>,
      <>
        End the conversation and contact Remitly through an official channel.
      </>,
    ],
    verify:
      "Confirm unexpected support requests independently before taking action on your Remitly account.",
  },

  {
    title: "Verify Remitly messages and WhatsApp contacts",
    summary:
      "A message claiming to be from Remitly should be independently verified before you provide information or take action.",
    steps: [
      <>
        Be cautious about unexpected <strong>WhatsApp messages</strong> claiming
        to be from Remitly.
      </>,
      <>
        Compare the sender with Remitly's current official communication
        information.
      </>,
      <>
        Do not provide sensitive personal or financial information to an
        unexpected WhatsApp contact.
      </>,
      <>
        Do not click suspicious links.
      </>,
      <>
        If the message asks you to make an unusual payment or transfer, stop
        and verify it independently.
      </>,
      <>
        Use Remitly's official app or website instead of following an
        unexpected message link.
      </>,
    ],
    verify:
      "Confirm the identity of the Remitly contact through an official source before responding or sharing information.",
  },

  {
    title: "Avoid fake Remitly websites",
    summary:
      "Phishing websites can imitate Remitly and attempt to capture your login or payment information.",
    steps: [
      <>
        Open Remitly through the <strong>official app</strong> or a trusted
        bookmark.
      </>,
      <>
        Be cautious with unexpected login links received by email, SMS or
        social media.
      </>,
      <>
        Check the website address before entering credentials.
      </>,
      <>
        Look for unusual spellings, unfamiliar domains or suspicious redirects.
      </>,
      <>
        Never enter your password or payment information on a page you have
        not independently verified.
      </>,
      <>
        If something looks wrong, close the page and access Remitly directly.
      </>,
    ],
    verify:
      "Before signing in, confirm that you are using the legitimate Remitly app or website.",
  },

  {
    title: "Protect your payment method",
    summary:
      "The bank account, debit card or other payment method you use to fund a transfer needs its own protection.",
    steps: [
      <>
        Use only a <strong>payment method you control</strong>.
      </>,
      <>
        Never send your full card details to someone claiming to be Remitly
        support.
      </>,
      <>
        Protect your bank or card account with its own strong security
        controls.
      </>,
      <>
        Review bank or card activity after making an important transfer.
      </>,
      <>
        If you suspect your payment method has been compromised, contact the
        issuing bank or provider immediately.
      </>,
      <>
        Contact Remitly as well if the issue affects a Remitly transfer.
      </>,
    ],
    verify:
      "Confirm that the payment method used for Remitly belongs to you and that recent funding activity is legitimate.",
  },

  {
    title: "Protect your identity information",
    summary:
      "International money transfers may require identity verification. Share documents only through legitimate Remitly channels.",
    steps: [
      <>
        Complete identity verification only through the official{" "}
        <strong>Remitly app or website</strong>.
      </>,
      <>
        Be cautious if someone unexpectedly asks you to send an identity
        document through WhatsApp or social media.
      </>,
      <>
        Check why the information is being requested before providing it.
      </>,
      <>
        Never send identity documents to an unknown person claiming to be a
        Remitly agent.
      </>,
      <>
        Keep copies of important identity documents secure.
      </>,
    ],
    verify:
      "Confirm that identity information is being submitted through a legitimate Remitly verification process.",
  },

  {
    title: "Be careful with fake jobs, prizes and loans",
    summary:
      "Scammers may use attractive offers to persuade people to send money through a transfer service.",
    steps: [
      <>
        Be suspicious of a <strong>guaranteed job, prize, loan or investment
        return</strong>.
      </>,
      <>
        Do not send money simply to receive a prize.
      </>,
      <>
        Do not pay an unexpected "processing fee" without independently
        verifying the organization.
      </>,
      <>
        Do not send money to someone you cannot verify.
      </>,
      <>
        Search for the organization independently rather than trusting the
        contact information provided by the person.
      </>,
      <>
        Stop if the person creates urgency or threatens a consequence for
        delaying.
      </>,
    ],
    verify:
      "Confirm the legitimacy of the offer and recipient independently before sending any money.",
  },

  {
    title: "Keep your device and Remitly app updated",
    summary:
      "Your financial security depends partly on the security of the device and software you use to access Remitly.",
    steps: [
      <>
        Open your device's legitimate <strong>app store</strong>.
      </>,
      <>
        Search for <strong>Remitly</strong>.
      </>,
      <>
        Install legitimate app updates when available.
      </>,
      <>
        Keep your phone's <strong>operating system</strong> updated.
      </>,
      <>
        Do not install a Remitly update from an unsolicited APK or unknown
        website.
      </>,
      <>
        Avoid using a device you believe is infected or compromised for
        sensitive financial activity.
      </>,
    ],
    verify:
      "Confirm that your Remitly app and device are receiving legitimate security updates.",
  },

  {
    title: "Know what to do if your phone is lost",
    summary:
      "A lost phone can expose the device used for Remitly authentication and account access.",
    steps: [
      <>
        Lock or remotely secure the lost device if your device platform
        supports it.
      </>,
      <>
        Contact your <strong>mobile network provider</strong> if your SIM is
        also lost.
      </>,
      <>
        Contact Remitly through its official support channel.
      </>,
      <>
        Tell Remitly that your phone may no longer be under your control.
      </>,
      <>
        Review recent account activity for anything unfamiliar.
      </>,
      <>
        Change your password if you believe your credentials may have been
        exposed.
      </>,
    ],
    verify:
      "Confirm that your lost device and mobile number have been secured and that Remitly has been informed if account access may be at risk.",
  },

  {
    title: "Report suspicious activity immediately",
    summary:
      "Remitly advises customers to contact it as soon as possible when they suspect fraud, unauthorized use or a compromised account.",
    steps: [
      <>
        Stop sending additional money while you investigate.
      </>,
      <>
        Open the official <strong>Remitly Help Center</strong> or app.
      </>,
      <>
        Contact Remitly through the available <strong>official support
        channel</strong>.
      </>,
      <>
        Explain what happened and provide the relevant transfer details.
      </>,
      <>
        Preserve <strong>screenshots, receipts, messages, phone numbers and
        email addresses</strong>.
      </>,
      <>
        If a phishing email claims to be from Remitly, follow Remitly's current
        reporting instructions.
      </>,
      <>
        If you have lost money to a scam, also report it to the appropriate
        local authorities and notify your bank or payment provider where
        relevant.
      </>,
    ],
    verify:
      "Confirm that Remitly has received your fraud report and that you have preserved the evidence needed to investigate it.",
  },

  {
    title: "Do not assume a scam transfer can be recovered",
    summary:
      "Money sent to a scammer may not be recoverable, so prevention and immediate reporting are critical.",
    steps: [
      <>
        Stop communication with the suspected scammer.
      </>,
      <>
        Do not send additional money because the scammer promises a refund.
      </>,
      <>
        Contact <strong>Remitly immediately</strong>.
      </>,
      <>
        Notify your bank or payment provider if your funding method was also
        involved.
      </>,
      <>
        Preserve all relevant evidence.
      </>,
      <>
        Report the scam to the appropriate authorities.
      </>,
      <>
        Be cautious of anyone who contacts you afterward promising to recover
        your money for an upfront fee.
      </>,
    ],
    verify:
      "Confirm that the transfer has been reported and that you have not sent additional money to the scammer or a supposed recovery agent.",
  },
];

export default function RemitlySecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR REMITLY ACCOUNT"
        title="Secure your Remitly Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Remitly Account moves real money across borders.</strong>

          <p>
            That makes account security important not only for your login, but
            also for the recipient details, payment method, phone, identity
            information and transfer decisions connected to your account.
          </p>

          <p>
            Remitly currently describes protections including{" "}
            <strong>two-factor authentication, encryption, fraud monitoring and
            account alerts</strong>. Your own verification habits remain an
            essential part of protecting each transfer.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REMITLY ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Remitly features can vary by country, device and account situation.
            Use the security options shown in your own official Remitly app or
            website and verify each protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {remitlyChecks.map((check) => (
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
    <strong>Remitly security is not a one-time task.</strong>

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