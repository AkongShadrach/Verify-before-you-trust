import { Hero, Card, Steps } from "@/components/ui";

const appleChecks = [
  {
    title: "Turn on two-factor authentication",
    summary:
      "Add another layer of protection so a stolen Apple Account password is less likely to be enough to access your account.",
    steps: [
      <>
        Open <strong>Settings</strong> on your iPhone or iPad.
      </>,
      <>
        Tap <strong>your name</strong> at the top.
      </>,
      <>
        Open <strong>Sign-In & Security</strong>.
      </>,
      <>
        Find <strong>Two-Factor Authentication</strong>.
      </>,
      <>
        Follow the instructions shown by Apple to complete the setup if it is
        not already enabled.
      </>,
      <>
        Make sure you have access to at least one{" "}
        <strong>trusted phone number</strong>.
      </>,
      <>
        Complete the verification process.
      </>,
      <>
        Return to <strong>Sign-In & Security</strong> and confirm that
        two-factor authentication is active.
      </>,
    ],
    verify:
      "Confirm that two-factor authentication is shown as active for your Apple Account.",
  },

  {
    title: "Review your trusted devices",
    summary:
      "Check the iPhones, iPads, Macs and other Apple devices connected to your account.",
    steps: [
      <>
        Open <strong>Settings</strong> on your Apple device.
      </>,
      <>
        Tap <strong>your name</strong>.
      </>,
      <>
        Scroll through the list of devices connected to your Apple Account.
      </>,
      <>
        Select each device you recognize and review the information shown.
      </>,
      <>
        If you see a device you no longer use, consider removing it from your
        account.
      </>,
      <>
        If you see a device you do not recognize, treat it as a possible
        security issue.
      </>,
      <>
        Select the unfamiliar device and review the available{" "}
        <strong>Remove from Account</strong> option.
      </>,
      <>
        If the device may have been involved in unauthorized access, move to
        the account-recovery process rather than simply ignoring it.
      </>,
    ],
    verify:
      "Review the device list again and confirm that the devices connected to your Apple Account are ones you recognize and control.",
  },

  {
    title: "Review your trusted phone numbers",
    summary:
      "Trusted phone numbers can receive verification codes used to confirm your identity.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Tap <strong>your name</strong>.
      </>,
      <>
        Open <strong>Sign-In & Security</strong>.
      </>,
      <>
        Review the available <strong>trusted phone numbers</strong>.
      </>,
      <>
        Confirm that the numbers belong to you and are still accessible.
      </>,
      <>
        Remove outdated numbers where appropriate.
      </>,
      <>
        Add another trusted number only when you understand why it is needed
        and you control it.
      </>,
    ],
    verify:
      "Confirm that every trusted phone number listed for your Apple Account belongs to you and can receive verification codes.",
  },

  {
    title: "Set up an account recovery contact",
    summary:
      "A recovery contact can help you regain access if you forget your password or become locked out of your Apple Account.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Tap <strong>your name</strong>.
      </>,
      <>
        Open <strong>Sign-In & Security</strong>.
      </>,
      <>
        Select <strong>Recovery Contacts</strong>.
      </>,
      <>
        Choose <strong>Add Recovery Contact</strong>.
      </>,
      <>
        Select someone you know and genuinely trust.
      </>,
      <>
        Follow the instructions to send and complete the invitation.
      </>,
      <>
        Make sure the person understands that they should only provide a
        recovery code directly to you if you need help recovering your account.
      </>,
    ],
    verify:
      "Return to Recovery Contacts and confirm that the person you selected has been successfully added.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Apple Account password should not be reused on another important account.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Tap <strong>your name</strong>.
      </>,
      <>
        Open <strong>Sign-In & Security</strong>.
      </>,
      <>
        Select <strong>Change Password</strong>.
      </>,
      <>
        Create a strong password that you do not use anywhere else.
      </>,
      <>
        Store the password securely, preferably in a reputable password
        manager.
      </>,
      <>
        Never give your Apple Account password to someone claiming to be Apple
        Support.
      </>,
    ],
    verify:
      "Confirm that the password has been changed successfully if you changed it, and sign in normally using the new password.",
  },

  {
    title: "Protect your Apple devices with a passcode",
    summary:
      "Your Apple Account is closely connected to the devices you use to access it, so the device itself must also be protected.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Face ID & Passcode</strong> or{" "}
        <strong>Touch ID & Passcode</strong>, depending on your device.
      </>,
      <>
        Make sure a strong <strong>device passcode</strong> is enabled.
      </>,
      <>
        Use <strong>Face ID</strong> or <strong>Touch ID</strong> where
        appropriate.
      </>,
      <>
        Do not share your device passcode with someone simply because they
        claim they need to help you.
      </>,
      <>
        Keep your device's operating system updated with legitimate Apple
        security updates.
      </>,
    ],
    verify:
      "Lock and unlock the device to confirm that your chosen passcode or biometric protection is active.",
  },

  {
    title: "Review your account security information",
    summary:
      "Keep your Apple Account contact and security information current so you can respond to important security events.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Tap <strong>your name</strong>.
      </>,
      <>
        Open <strong>Sign-In & Security</strong>.
      </>,
      <>
        Review your <strong>email addresses</strong> and account contact
        information.
      </>,
      <>
        Check that the information is current and under your control.
      </>,
      <>
        Update outdated information where appropriate.
      </>,
      <>
        Do not change important security information because someone contacting
        you tells you to.
      </>,
    ],
    verify:
      "Confirm that the important account and security information belongs to you and is still accessible.",
  },

  {
    title: "Review Sign in with Apple",
    summary:
      "Check the apps and websites where you have used your Apple Account to sign in.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Tap <strong>your name</strong>.
      </>,
      <>
        Look for <strong>Sign in with Apple</strong> or the available account
        connection settings.
      </>,
      <>
        Review the apps and websites connected to your Apple Account.
      </>,
      <>
        Identify services you no longer use or do not recognize.
      </>,
      <>
        Review the information you shared with each service.
      </>,
      <>
        Stop using or remove access to connections you no longer need where
        Apple provides that option.
      </>,
      <>
        Be cautious before removing a connection if it is still used to access
        an important account.
      </>,
    ],
    verify:
      "Confirm that the Sign in with Apple connections remaining are services you recognize and intentionally use.",
  },

  {
    title: "Review account notifications and security alerts",
    summary:
      "Apple can notify you when important account changes or sign-ins occur.",
    steps: [
      <>
        Pay attention to unexpected <strong>Apple Account</strong> sign-in
        notifications.
      </>,
      <>
        Review notifications about password changes or other important account
        changes.
      </>,
      <>
        If a sign-in notification is yours, verify the request before
        continuing.
      </>,
      <>
        If you receive an unexpected sign-in request, do not approve it.
      </>,
      <>
        Never give an unexpected caller or message the verification code shown
        on your device.
      </>,
      <>
        If you notice suspicious activity, stop the normal security check and
        move to account recovery.
      </>,
    ],
    verify:
      "Make sure you recognize the important recent Apple Account security notifications and investigate anything unexpected.",
  },

  {
    title: "Review devices after losing or replacing one",
    summary:
      "Old or missing devices can remain connected to an Apple Account if they are not properly removed.",
    steps: [
      <>
        Open <strong>Settings</strong> and tap <strong>your name</strong>.
      </>,
      <>
        Review the list of devices connected to your Apple Account.
      </>,
      <>
        Identify devices you no longer own, use or control.
      </>,
      <>
        Select an old or missing device.
      </>,
      <>
        Review the available <strong>Remove from Account</strong> option.
      </>,
      <>
        If a device was stolen or lost, use <strong>Find My</strong> and the
        appropriate device-security options rather than simply assuming the
        account is safe.
      </>,
      <>
        Change your Apple Account password if you believe the missing device
        may have exposed your account.
      </>,
    ],
    verify:
      "Confirm that devices you no longer own or control are no longer unnecessarily connected to your Apple Account.",
  },

  {
    title: "Review your Apple Account after suspicious activity",
    summary:
      "If you notice an unfamiliar device, changed security information or another warning sign, stop normal activity and investigate first.",
    steps: [
      <>
        Do not share passwords, verification codes, device passcodes or other
        security information while investigating.
      </>,
      <>
        Review your <strong>trusted devices</strong>.
      </>,
      <>
        Review your <strong>trusted phone numbers</strong>.
      </>,
      <>
        Check your <strong>Sign-In & Security</strong> settings.
      </>,
      <>
        Review recent account notifications and unexpected sign-ins.
      </>,
      <>
        Change your password if you believe it may have been exposed.
      </>,
      <>
        Remove unfamiliar devices where appropriate.
      </>,
      <>
        If you cannot regain control of the account, use Apple's official
        <strong> account recovery</strong> process.
      </>,
    ],
    verify:
      "Do not return to normal account activity until the suspicious access or security issue has been properly investigated and addressed.",
  },
];

export default function AppleSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR APPLE ACCOUNT"
        title="Secure your Apple Account."
      >
        Work through these settings one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Apple Account may protect more than you realize.</strong>

          <p>
            It can connect your devices to services such as iCloud, the App
            Store, Messages, FaceTime and other Apple services. Securing it can
            therefore protect much more than one login.
          </p>

          <p>
            Start with the controls that would cause the greatest harm if
            someone else gained access.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>APPLE ACCOUNT SECURITY</small>

          <h2>Work through these settings one at a time.</h2>

          <p>
            Open a section to see the practical steps. After making a change,
            use the verification point to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {appleChecks.map((check) => (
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
    <strong>Apple Account security is not a one-time task.</strong>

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