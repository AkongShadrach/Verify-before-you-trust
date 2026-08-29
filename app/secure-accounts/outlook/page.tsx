import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const microsoftGuides = [
  {
    title: "Turn on two-step verification",
    summary:
      "Add another layer of protection so a stolen password is less likely to be enough to access your Microsoft account.",
    steps: [
      <>
        Open your <strong>Microsoft account</strong> and sign in normally.
      </>,
      <>
        Go to <strong>Security</strong> in your Microsoft account.
      </>,
      <>
        Open <strong>Manage how I sign in</strong>.
      </>,
      <>
        Look for the available <strong>two-step verification</strong> or
        additional verification options.
      </>,
      <>
        Choose the available <strong>verification method</strong> you want to
        use.
      </>,
      <>
        Follow Microsoft's instructions to complete the <strong>setup</strong>.
      </>,
      <>
        If you use <strong>Microsoft Authenticator</strong>, complete the
        verification process in the app.
      </>,
      <>
        Return to the security settings and confirm that your additional
        <strong> verification protection</strong> is active.
      </>,
    ],
    verify:
      "Confirm that your Microsoft account shows the additional verification method as active before relying on two-step protection.",
  },

  {
    title: "Add more than one sign-in verification method",
    summary:
      "Keeping more than one legitimate way to verify your identity can make account recovery easier if one method becomes unavailable.",
    steps: [
      <>
        Open your Microsoft account <strong>Security</strong> settings.
      </>,
      <>
        Select <strong>Manage how I sign in</strong>.
      </>,
      <>
        Choose <strong>Add a new way to sign in or verify</strong>.
      </>,
      <>
        Review the <strong>verification methods</strong> Microsoft currently
        offers for your account.
      </>,
      <>
        Add a method that you personally control and can access.
      </>,
      <>
        Complete the <strong>verification process</strong>.
      </>,
      <>
        Review the list of available <strong>verification methods</strong>.
      </>,
      <>
        Remove outdated or inaccessible security information where
        appropriate.
      </>,
    ],
    verify:
      "Check that your important verification methods belong to you and that you can access them when Microsoft asks you to verify your identity.",
  },

  {
    title: "Set up Microsoft Authenticator when appropriate",
    summary:
      "Microsoft Authenticator can provide an additional way to verify sign-ins and can support passwordless account access.",
    steps: [
      <>
        Install <strong>Microsoft Authenticator</strong> through your device's
        legitimate app store.
      </>,
      <>
        Open your Microsoft account <strong>Security</strong> settings.
      </>,
      <>
        Go to <strong>Manage how I sign in</strong>.
      </>,
      <>
        Choose the option to add <strong>Microsoft Authenticator</strong> if it
        is available.
      </>,
      <>
        Follow Microsoft's instructions to connect the app to your account.
      </>,
      <>
        Complete the <strong>verification process</strong> using the
        Authenticator app.
      </>,
      <>
        Test the sign-in verification method when appropriate.
      </>,
      <>
        Keep your phone protected with a strong <strong>device lock</strong>
        and legitimate security updates.
      </>,
    ],
    verify:
      "Confirm that Microsoft Authenticator appears as an active verification method in your Microsoft account security settings.",
  },

  {
    title: "Review your recent account activity",
    summary:
      "Recent activity can help you notice unusual sign-ins, password changes, security changes or other activity you did not perform.",
    steps: [
      <>
        Open your Microsoft account <strong>Security</strong> page.
      </>,
      <>
        Select <strong>Review activity</strong> or open the
        <strong> Recent activity</strong> page.
      </>,
      <>
        Review the activity shown for your account.
      </>,
      <>
        Expand entries that you do not immediately recognize.
      </>,
      <>
        Check the <strong>date, location, device</strong> or access method
        shown.
      </>,
      <>
        If an unusual activity entry was not yours, use Microsoft's available
        option to report that it was <strong>not you</strong>.
      </>,
      <>
        If you find suspicious activity, follow Microsoft's
        <strong> security instructions</strong> rather than ignoring it.
      </>,
      <>
        If necessary, change your <strong>password</strong> and review your
        other security information.
      </>,
    ],
    verify:
      "You should be able to recognize the important recent account activity and investigate anything you did not initiate.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Microsoft account can provide access to Outlook, OneDrive, Microsoft 365 and other Microsoft services, so its password should not be reused elsewhere.",
    steps: [
      <>
        Open your Microsoft account <strong>Security</strong> settings.
      </>,
      <>
        Choose the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use on another important
        account.
      </>,
      <>
        Avoid passwords based on easily guessed <strong>personal
        information</strong>.
      </>,
      <>
        Store the password securely, preferably in a reputable
        <strong> password manager</strong>.
      </>,
      <>
        Never give your Microsoft <strong>password</strong> to someone claiming
        to be Microsoft support.
      </>,
      <>
        If you suspect that the password has been exposed, change it
        immediately.
      </>,
    ],
    verify:
      "Confirm that the new password has been accepted and that you can sign in normally using it.",
  },

  {
    title: "Review your security information",
    summary:
      "Keep the email addresses, phone numbers, authenticator methods and other security information connected to your account under your control.",
    steps: [
      <>
        Open your Microsoft account <strong>Security</strong> settings.
      </>,
      <>
        Go to <strong>Manage how I sign in</strong>.
      </>,
      <>
        Review the <strong>security and verification methods</strong> currently
        listed.
      </>,
      <>
        Check the <strong>email addresses</strong> and
        <strong> phone numbers</strong> shown.
      </>,
      <>
        Check whether <strong>Microsoft Authenticator</strong> or another
        authentication method is connected.
      </>,
      <>
        Remove or replace information that you no longer control where
        Microsoft provides that option.
      </>,
      <>
        Do not add a <strong>recovery or verification method</strong> because
        an unknown person tells you to.
      </>,
      <>
        If Microsoft warns that security information is being changed,
        investigate the change before continuing.
      </>,
    ],
    verify:
      "Confirm that every important security method belongs to you and that you can access it right now.",
  },

  {
    title: "Generate and protect a recovery code",
    summary:
      "A Microsoft account recovery code can help you regain access if you lose access to your usual verification methods.",
    steps: [
      <>
        Open your Microsoft account <strong>Security</strong> settings.
      </>,
      <>
        Go to <strong>Manage how I sign in</strong>.
      </>,
      <>
        Find the <strong>Recovery code</strong> section.
      </>,
      <>
        Choose the option to <strong>generate a new recovery code</strong>.
      </>,
      <>
        Store the recovery code somewhere safe and separate from the devices
        you normally use to sign in.
      </>,
      <>
        Do not send the <strong>recovery code</strong> to another person.
      </>,
      <>
        Do not post the recovery code in a message, email or public location.
      </>,
      <>
        Remember that generating a new recovery code makes the previous
        <strong> recovery code</strong> unusable.
      </>,
    ],
    verify:
      "Confirm that you know where your current recovery code is stored and that it is protected from unauthorized access.",
  },

  {
    title: "Review devices connected to your Microsoft account",
    summary:
      "Review devices associated with your Microsoft account and investigate devices you no longer use or do not recognize.",
    steps: [
      <>
        Open your <strong>Microsoft account</strong>.
      </>,
      <>
        Go to the <strong>Devices</strong> section of your account dashboard.
      </>,
      <>
        Review the devices associated with your account.
      </>,
      <>
        Check whether the devices shown belong to you.
      </>,
      <>
        Identify devices you no longer use.
      </>,
      <>
        Unlink or remove devices where Microsoft provides that option and
        where appropriate.
      </>,
      <>
        If you find a device you do not recognize, investigate your
        <strong> account security</strong> rather than ignoring it.
      </>,
      <>
        Secure the device itself with a strong <strong>device lock</strong>
        and current security updates.
      </>,
    ],
    verify:
      "Review the device list again and confirm that the devices associated with your account are ones you recognize and control.",
  },

  {
    title: "Review connected applications and permissions",
    summary:
      "Applications and services can receive permission to interact with your Microsoft account, so review access you no longer need.",
    steps: [
      <>
        Open your Microsoft account <strong>privacy or security settings</strong>.
      </>,
      <>
        Look for <strong>applications, services or permissions</strong>
        connected to your account.
      </>,
      <>
        Review the applications and services that have been granted access.
      </>,
      <>
        Identify anything you no longer use or do not recognize.
      </>,
      <>
        Review what <strong>access</strong> each service has before removing
        it.
      </>,
      <>
        Remove unnecessary access where Microsoft provides that option.
      </>,
      <>
        Do not approve access simply because an application asks you to do so
        urgently.
      </>,
    ],
    verify:
      "Review the connected applications again and confirm that the remaining services are ones you recognize and still need.",
  },

  {
    title: "Protect Outlook email from suspicious requests",
    summary:
      "Because Outlook can contain password-reset messages, financial information and private conversations, unexpected requests deserve careful verification.",
    steps: [
      <>
        Stop before responding to an unexpected request for
        <strong> money, passwords, codes or sensitive information</strong>.
      </>,
      <>
        Check the actual <strong>sender and message details</strong> rather
        than relying only on the display name.
      </>,
      <>
        Be cautious of messages claiming that your Microsoft account will be
        closed unless you act immediately.
      </>,
      <>
        Do not give anyone your <strong>password, verification code or
        recovery code</strong>.
      </>,
      <>
        Do not approve a <strong>sign-in request</strong> that you did not
        initiate.
      </>,
      <>
        Avoid opening suspicious links or attachments simply because the
        message appears to come from Microsoft.
      </>,
      <>
        Open your Microsoft account directly through a
        <strong> trusted route</strong> when you need to check your account.
      </>,
      <>
        Report suspicious messages using the available
        <strong> Outlook controls</strong>.
      </>,
    ],
    verify:
      "Before acting on an important Outlook message, confirm the request through a trusted channel instead of relying solely on the message itself.",
  },

  {
    title: "Review your account after suspicious activity",
    summary:
      "If you notice an unfamiliar sign-in, changed password, unexpected security information or other unusual activity, treat the account as potentially compromised.",
    steps: [
      <>
        Stop sending <strong>sensitive information</strong> while you
        investigate.
      </>,
      <>
        Open the Microsoft account <strong>Security</strong> page directly.
      </>,
      <>
        Review <strong>Recent activity</strong>.
      </>,
      <>
        Check your <strong>security and verification methods</strong>.
      </>,
      <>
        Review the <strong>devices</strong> associated with your account.
      </>,
      <>
        Change your <strong>password</strong> if you believe someone else may
        know it.
      </>,
      <>
        Secure any other important account that uses the same exposed
        password.
      </>,
      <>
        Use Microsoft's official <strong>account recovery</strong> or
        sign-in assistance if you cannot regain secure access.
      </>,
    ],
    verify:
      "Do not return to normal account use until you have reviewed the suspicious activity and confirmed that your security information and access methods are under your control.",
  },
];

export default function OutlookSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR OUTLOOK / MICROSOFT ACCOUNT"
        title="Protect the account behind your Outlook email."
      >
        Your Microsoft account can provide access to Outlook, OneDrive,
        Microsoft 365 and other Microsoft services. Protect the account itself,
        not just the inbox.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with account access.</strong>

          <p>
            Your Outlook inbox may contain password-reset messages, private
            conversations, documents and information that can help someone
            access your other accounts.
          </p>

          <p>
            These checks focus on the Microsoft account that controls your
            Outlook access. Microsoft may use slightly different wording or
            offer different verification methods depending on your account and
            device.
          </p>

          <Explain term="What should I never share?">
            Never give anyone your Microsoft password, verification code,
            recovery code or authentication approval. Legitimate support
            should not require you to reveal these secrets.
          </Explain>

          <Explain term="Personal Microsoft account or work/school account?">
            This guide is primarily for personal Microsoft accounts used with
            Outlook.com or Hotmail. Work and school accounts may use different
            security controls managed by an organization.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>MICROSOFT ACCOUNT SECURITY</small>

          <h2>Protect the account, not just the inbox.</h2>

          <p>
            Work through these checks one at a time. After making an important
            change, use the VERIFY section to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {microsoftGuides.map((guide) => (
            <Card title={guide.title} key={guide.title}>
              <p>{guide.summary}</p>

              <Steps>
                <h4>
                  <strong>Step-by-step</strong>
                </h4>

                <ol>
                  {guide.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>

                <p>
                  <strong>VERIFY:</strong> {guide.verify}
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
    <strong>Outlook security is not a one-time task.</strong>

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