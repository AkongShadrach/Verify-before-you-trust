import { Hero, Card, Steps } from "@/components/ui";

const samsungChecks = [
  {
    title: "Turn on two-step verification",
    summary:
      "Add another layer of protection so a stolen Samsung Account password is less likely to be enough to access your account.",
    steps: [
      <>
        Open <strong>Settings</strong> on your Galaxy phone or tablet.
      </>,
      <>
        Tap your <strong>Samsung account</strong> profile.
      </>,
      <>
        Open <strong>Security and privacy</strong> or{" "}
        <strong>Password and security</strong>, depending on your device.
      </>,
      <>
        Select <strong>Two-step verification</strong>.
      </>,
      <>
        Follow the instructions to verify your phone number.
      </>,
      <>
        Review the available verification methods, such as{" "}
        <strong>text message</strong>, an <strong>authenticator app</strong>{" "}
        or <strong>backup codes</strong>.
      </>,
      <>
        Complete the setup.
      </>,
      <>
        Return to <strong>Two-step verification</strong> and confirm that it
        is active.
      </>,
    ],
    verify:
      "Confirm that two-step verification is active and that at least one verification method you control is available.",
  },

  {
    title: "Review your trusted devices",
    summary:
      "Check which Galaxy devices can use trusted-device verification for your Samsung Account.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Tap your <strong>Samsung account</strong>.
      </>,
      <>
        Open <strong>Security and privacy</strong> or{" "}
        <strong>Password and security</strong>.
      </>,
      <>
        Open <strong>Two-step verification</strong>.
      </>,
      <>
        Look for <strong>Trusted devices</strong> or the available device
        management option.
      </>,
      <>
        Review the devices listed.
      </>,
      <>
        If you see a device you no longer use or do not recognize, remove it
        where Samsung provides that option.
      </>,
      <>
        Be prepared to sign in again on devices that remain yours if you remove
        trusted-device access.
      </>,
    ],
    verify:
      "Confirm that the trusted-device list contains only devices that you recognize and still control.",
  },

  {
    title: "Review recent account activity",
    summary:
      "Check for sign-ins, settings changes or other activity that you did not initiate.",
    steps: [
      <>
        Open your <strong>Samsung Account</strong>.
      </>,
      <>
        Open the <strong>Security</strong> section.
      </>,
      <>
        Find <strong>Recent account and activity</strong> or the equivalent
        security-activity area available on your account.
      </>,
      <>
        Review recent sign-ins and account activity.
      </>,
      <>
        Look for changes or actions you do not recognize.
      </>,
      <>
        If you find suspicious activity, stop the ordinary security check and
        move to the account-recovery process.
      </>,
    ],
    verify:
      "You should be able to recognize the important recent activity associated with your Samsung Account.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Samsung Account password should not be reused on another important account.",
    steps: [
      <>
        Open your <strong>Samsung Account</strong>.
      </>,
      <>
        Open <strong>Security</strong> or{" "}
        <strong>Password and security</strong>.
      </>,
      <>
        Select the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use anywhere else.
      </>,
      <>
        Store it securely, preferably in a reputable password manager.
      </>,
      <>
        Never give your Samsung Account password to someone claiming to be
        Samsung Support.
      </>,
    ],
    verify:
      "Confirm that the password has been changed successfully if you changed it, and sign in normally using the new password.",
  },

  {
    title: "Review your verification phone numbers",
    summary:
      "Your verification phone numbers can be important when Samsung needs to confirm that you are the account owner.",
    steps: [
      <>
        Open your <strong>Samsung Account</strong>.
      </>,
      <>
        Open <strong>Security</strong> or{" "}
        <strong>Password and security</strong>.
      </>,
      <>
        Open <strong>Two-step verification</strong>.
      </>,
      <>
        Find the <strong>phone number</strong> or verification-number setting.
      </>,
      <>
        Confirm that the number belongs to you and is still accessible.
      </>,
      <>
        Update an outdated number using Samsung's official process if
        necessary.
      </>,
      <>
        Never add another person's number because someone contacting you tells
        you to do so.
      </>,
    ],
    verify:
      "Confirm that the verification number belongs to you and that you can receive codes on it.",
  },

  {
    title: "Keep backup verification methods secure",
    summary:
      "Backup codes and authenticator methods can help you access your account when your usual verification method is unavailable.",
    steps: [
      <>
        Open <strong>Two-step verification</strong> in your Samsung Account.
      </>,
      <>
        Review the available <strong>backup codes</strong> or{" "}
        <strong>authenticator app</strong> options.
      </>,
      <>
        Store backup codes somewhere secure and separate from your phone.
      </>,
      <>
        If you use an authenticator app, make sure the device containing it is
        protected.
      </>,
      <>
        Never send a backup code to someone through a message or phone call.
      </>,
      <>
        If you believe a backup code has been exposed, replace or regenerate it
        where Samsung provides that option.
      </>,
    ],
    verify:
      "Confirm that your backup verification method is available to you and protected from other people.",
  },

  {
    title: "Review your recovery information",
    summary:
      "Make sure the email address and other recovery information associated with your Samsung Account are still under your control.",
    steps: [
      <>
        Open your <strong>Samsung Account</strong>.
      </>,
      <>
        Open your <strong>account information</strong> or profile settings.
      </>,
      <>
        Review the <strong>email address</strong> associated with the account.
      </>,
      <>
        Review available <strong>recovery information</strong>.
      </>,
      <>
        Confirm that you still control the information shown.
      </>,
      <>
        Update outdated information through Samsung's official account
        settings.
      </>,
      <>
        Never change recovery information simply because an unknown person
        tells you to.
      </>,
    ],
    verify:
      "Confirm that the recovery information belongs to you and that you can access it when needed.",
  },

  {
    title: "Review devices connected to your Samsung Account",
    summary:
      "Your Samsung Account can connect with Galaxy devices and services, so review the devices associated with it.",
    steps: [
      <>
        Open your <strong>Samsung Account</strong>.
      </>,
      <>
        Open the <strong>Devices</strong> section where available.
      </>,
      <>
        Review the Galaxy phones, tablets and other Samsung devices associated
        with your account.
      </>,
      <>
        Identify devices you no longer own, use or control.
      </>,
      <>
        Select an unfamiliar or old device and review the available management
        options.
      </>,
      <>
        Remove or sign out the device where Samsung provides that option and
        where appropriate.
      </>,
    ],
    verify:
      "Confirm that the devices associated with your Samsung Account are devices you recognize and still control.",
  },

  {
    title: "Review Samsung services using your account",
    summary:
      "Your Samsung Account can connect to services such as Samsung Cloud, Samsung Pass, SmartThings and Samsung Find.",
    steps: [
      <>
        Review the Samsung services you actively use with your{" "}
        <strong>Samsung Account</strong>.
      </>,
      <>
        Identify services you no longer use.
      </>,
      <>
        Review account activity or settings for services that contain
        important personal information.
      </>,
      <>
        Pay particular attention to services involving{" "}
        <strong>backups</strong>, <strong>passwords</strong>,{" "}
        <strong>device location</strong> or other sensitive information.
      </>,
      <>
        Remove or change access where Samsung provides an appropriate option.
      </>,
      <>
        Do not disable a service blindly if doing so could affect your backups,
        device-finding or other important protections.
      </>,
    ],
    verify:
      "Confirm that the Samsung services connected to your account are services you recognize and intentionally use.",
  },

  {
    title: "Keep your Galaxy device updated",
    summary:
      "Your Samsung Account is only as secure as the devices you use to access it.",
    steps: [
      <>
        Open <strong>Settings</strong> on your Galaxy device.
      </>,
      <>
        Open <strong>Software update</strong> or the available update section.
      </>,
      <>
        Check for available legitimate system updates.
      </>,
      <>
        Install updates through the device's official update process.
      </>,
      <>
        Do not install system updates from an unsolicited message, unknown
        website or suspicious file.
      </>,
      <>
        Restart the device if required and allow the update to complete.
      </>,
    ],
    verify:
      "Confirm that your Galaxy device is running the legitimate, current software available for your device.",
  },

  {
    title: "Protect your Galaxy device itself",
    summary:
      "A secure Samsung Account cannot fully protect you if another person can easily unlock your phone or tablet.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Lock screen</strong> or the available device-security
        settings.
      </>,
      <>
        Make sure a strong <strong>PIN</strong>, password or other supported
        screen lock is enabled.
      </>,
      <>
        Use <strong>fingerprint</strong> or other supported biometric security
        where appropriate.
      </>,
      <>
        Do not share your device PIN or password with someone simply because
        they claim to be helping you.
      </>,
      <>
        Keep the device with you and avoid leaving it unlocked where another
        person can easily access it.
      </>,
    ],
    verify:
      "Lock and unlock the device to confirm that your chosen screen-lock protection is active.",
  },

  {
    title: "Review your Samsung Account after suspicious activity",
    summary:
      "If you notice an unfamiliar sign-in, changed settings or another warning sign, stop normal activity and investigate first.",
    steps: [
      <>
        Do not send money or sensitive information while you investigate.
      </>,
      <>
        Review your <strong>Recent account and activity</strong>.
      </>,
      <>
        Check your <strong>Devices</strong>.
      </>,
      <>
        Review your <strong>Two-step verification</strong> settings.
      </>,
      <>
        Check your <strong>verification phone number</strong> and recovery
        information.
      </>,
      <>
        Change your password if you believe it may have been exposed.
      </>,
      <>
        Remove unfamiliar devices or trusted devices where appropriate.
      </>,
      <>
        If you cannot regain control, use Samsung's official{" "}
        <strong>account recovery</strong> and support process.
      </>,
    ],
    verify:
      "Do not return to normal account activity until the suspicious access or security issue has been properly investigated and addressed.",
  },
];

export default function SamsungSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR SAMSUNG ACCOUNT"
        title="Secure your Samsung Account."
      >
        Work through these settings one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Samsung Account may protect more than you realize.</strong>

          <p>
            It can connect your Galaxy devices to services such as Samsung
            Cloud, Samsung Pass, Samsung Find, SmartThings and other Samsung
            services.
          </p>

          <p>
            Start with the controls that would cause the greatest harm if
            someone else gained access.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>SAMSUNG ACCOUNT SECURITY</small>

          <h2>Work through these settings one at a time.</h2>

          <p>
            Open a section to see the practical steps. After making a change,
            use the verification point to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {samsungChecks.map((check) => (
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
    <strong>Samsung Account security is not a one-time task.</strong>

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