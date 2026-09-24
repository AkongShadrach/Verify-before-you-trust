"use client";

import { useEffect } from "react";
import { Hero, Card, Steps } from "@/components/ui";

const googleChecks = [
  {
    title: "Turn on 2-Step Verification",
    summary:
      "Add another layer of protection so a stolen Google Account password is less likely to be enough to access your account.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security & sign-in</strong>.
      </>,
      <>
        Under <strong>How you sign in to Google</strong>, select{" "}
        <strong>2-Step Verification</strong>.
      </>,
      <>
        Follow the instructions shown by Google to complete the setup.
      </>,
      <>
        Choose the verification methods available to you and appropriate for
        your account.
      </>,
      <>
        Save legitimate <strong>backup codes</strong> somewhere secure if
        Google provides them.
      </>,
      <>
        Complete the verification process.
      </>,
      <>
        Return to the security settings and confirm that{" "}
        <strong>2-Step Verification</strong> is active.
      </>,
    ],
    verify:
      "Confirm that 2-Step Verification is shown as active in your Google Account security settings.",
  },

  {
    title: "Review devices signed in to your account",
    summary:
      "Check the phones, computers and other devices that currently have access to your Google Account.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security & sign-in</strong>.
      </>,
      <>
        Find the section showing your <strong>devices</strong> or recent device
        activity.
      </>,
      <>
        Review every device currently associated with your account.
      </>,
      <>
        Check the device name and other activity information shown.
      </>,
      <>
        If you recognize the device and still use it, no action may be
        necessary.
      </>,
      <>
        If you do not recognize a device, select it and review the available
        security options.
      </>,
      <>
        Sign out of an unfamiliar device where appropriate.
      </>,
    ],
    verify:
      "Review the device list again and confirm that the devices with access are ones you recognize and control.",
  },

  {
    title: "Review recent security activity",
    summary:
      "Security activity can help you notice password changes, new sign-ins or other changes you did not make.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security & sign-in</strong>.
      </>,
      <>
        Look for <strong>Recent security activity</strong> or the available
        security activity section.
      </>,
      <>
        Review recent sign-ins, password changes and other security events.
      </>,
      <>
        Investigate activity that you do not recognize.
      </>,
      <>
        If something looks suspicious, stop treating it as a routine security
        check and move to the recovery process.
      </>,
    ],
    verify:
      "You should be able to recognize the important recent security activity associated with your account.",
  },

  {
    title: "Review your recovery information",
    summary:
      "Make sure the recovery email address and phone number connected to your Google Account are still under your control.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security & sign-in</strong>.
      </>,
      <>
        Find your <strong>recovery phone</strong> and{" "}
        <strong>recovery email</strong> information.
      </>,
      <>
        Check that the phone number still belongs to you.
      </>,
      <>
        Check that the recovery email address is still accessible to you.
      </>,
      <>
        Remove or update recovery information that you no longer control.
      </>,
      <>
        Never add a recovery method because someone contacting you tells you
        to do so.
      </>,
    ],
    verify:
      "Confirm that every recovery method belongs to you and that you can access it right now.",
  },

  {
    title: "Set up a passkey when appropriate",
    summary:
      "A passkey can use your device's security system, such as a fingerprint, face scan or screen lock, to help protect your Google Account.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security & sign-in</strong>.
      </>,
      <>
        Look for <strong>Passkeys</strong> or the available passkey setting.
      </>,
      <>
        Review the passkeys already associated with your account.
      </>,
      <>
        If a passkey is appropriate for you, choose the option to create or
        add one.
      </>,
      <>
        Follow the device authentication instructions.
      </>,
      <>
        Complete the setup using your device's supported security method.
      </>,
      <>
        Never approve a passkey or authentication request because an unknown
        person told you to.
      </>,
    ],
    verify:
      "Return to the passkey settings and confirm that the passkey you created is listed on your account.",
  },

  {
    title: "Review your password",
    summary:
      "Your Google Account password should be strong, unique and protected from reuse on other important accounts.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security & sign-in</strong>.
      </>,
      <>
        Find the <strong>Password</strong> setting.
      </>,
      <>
        Review when the password was last changed.
      </>,
      <>
        If you believe the password may have been exposed, choose the option
        to change it.
      </>,
      <>
        Create a strong password that you do not use on another important
        account.
      </>,
      <>
        Store the password securely, preferably in a reputable password
        manager.
      </>,
      <>
        Never give your Google Account password to someone claiming to provide
        technical support.
      </>,
    ],
    verify:
      "Confirm that your password has been changed successfully if you changed it, and make sure you can sign in normally.",
  },

  {
    title: "Review connected apps and services",
    summary:
      "Third-party apps can receive access to parts of your Google Account when you authorize them.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Open the area for <strong>Security & sign-in</strong> or connected
        services.
      </>,
      <>
        Find your <strong>third-party connections</strong> or linked apps.
      </>,
      <>
        Review the applications and services that currently have access.
      </>,
      <>
        Identify anything you no longer use or do not recognize.
      </>,
      <>
        Review what information or permissions each service has been given.
      </>,
      <>
        Remove access where appropriate.
      </>,
      <>
        Before removing access, consider whether you still use the service and
        whether doing so may affect its features.
      </>,
    ],
    verify:
      "Review the connected-app list again and confirm that only services you recognize and still need remain connected.",
  },

  {
    title: "Review Sign in with Google connections",
    summary:
      "Check the apps and websites where you use your Google Account to sign in.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Find the section for <strong>Sign in with Google</strong> or linked
        apps.
      </>,
      <>
        Review the applications and websites listed.
      </>,
      <>
        Identify services you no longer use or do not recognize.
      </>,
      <>
        Review the information and permissions associated with each connection.
      </>,
      <>
        Remove access where appropriate.
      </>,
      <>
        Do not enter your Google Account password directly into an unfamiliar
        third-party website.
      </>,
    ],
    verify:
      "Confirm that the Sign in with Google connections remaining on your account are services you recognize and intentionally use.",
  },

  {
    title: "Run a Google Security Checkup",
    summary:
      "Google's Security Checkup can identify account-security recommendations that need your attention.",
    steps: [
      <>
        Sign in to your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security & sign-in</strong>.
      </>,
      <>
        Look for <strong>Security Checkup</strong> or{" "}
        <strong>Recommended actions</strong>.
      </>,
      <>
        Review each recommendation carefully.
      </>,
      <>
        Complete the actions that are relevant to your account.
      </>,
      <>
        Do not ignore a warning simply because you do not recognize the
        cybersecurity term being used.
      </>,
      <>
        Return to the Security Checkup after making changes and review the
        remaining recommendations.
      </>,
    ],
    verify:
      "Confirm that the important Security Checkup recommendations have been reviewed and that urgent issues have been addressed.",
  },

  {
    title: "Review your security notifications",
    summary:
      "Security notifications can help you notice suspicious activity affecting your Google Account.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security & sign-in</strong>.
      </>,
      <>
        Review the available <strong>security notifications</strong> and
        recent alerts.
      </>,
      <>
        Investigate notifications about sign-ins, password changes or other
        security events you did not initiate.
      </>,
      <>
        If you receive an unexpected sign-in request, do not approve it.
      </>,
      <>
        If the notification indicates possible compromise, move to the account
        recovery process instead of continuing with ordinary settings changes.
      </>,
    ],
    verify:
      "Confirm that you recognize the important security notifications and have investigated anything unexpected.",
  },

  {
    title: "Protect the Google Account on your phone",
    summary:
      "A secure Google Account also depends on protecting the phone or device that can access it.",
    steps: [
      <>
        Make sure your phone has a strong <strong>screen lock</strong>.
      </>,
      <>
        Use the device's supported <strong>biometric security</strong> where
        appropriate.
      </>,
      <>
        Keep your phone's operating system and security updates current.
      </>,
      <>
        Do not leave your phone unlocked where another person can easily access
        your account.
      </>,
      <>
        Review the Google Account devices periodically.
      </>,
      <>
        If your phone is lost or stolen, use a trusted device to secure your
        Google Account and review the affected device immediately.
      </>,
    ],
    verify:
      "Confirm that your phone has an active screen lock, current security updates and no unfamiliar access to your Google Account.",
  },

  {
    title: "Review your Google Account after suspicious activity",
    summary:
      "If you notice an unfamiliar login, changed recovery information or another warning sign, stop normal activity and investigate first.",
    steps: [
      <>
        Do not send sensitive information while you investigate.
      </>,
      <>
        Review your <strong>recent security activity</strong>.
      </>,
      <>
        Review your <strong>devices</strong>.
      </>,
      <>
        Check your <strong>recovery information</strong>.
      </>,
      <>
        Review your <strong>2-Step Verification</strong> settings.
      </>,
      <>
        Check your connected apps and services.
      </>,
      <>
        Change your password if you believe it may have been exposed.
      </>,
      <>
        If you believe someone has gained access to your account, use Google's
        official account-recovery process.
      </>,
    ],
    verify:
      "Do not return to normal account activity until the suspicious access or security issue has been properly investigated and addressed.",
  },
];

export default function GoogleSecurity() {
  useEffect(() => {
    if (window.location.hash !== "#recovery-information") return;

    const frame = window.requestAnimationFrame(() => {
      const section = document.getElementById("recovery-information");
      const details = section?.querySelector("details") as HTMLDetailsElement | null;

      if (!section || !details) return;

      details.open = true;

      const headerOffset = 92;
      const top =
        section.getBoundingClientRect().top +
        window.scrollY -
        headerOffset;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR GOOGLE ACCOUNT"
        title="Secure your Google Account."
      >
        Work through these settings one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Google Account may protect more than you realize.</strong>

          <p>
            It may be connected to email, files, photos, passwords, devices and
            other services. Securing it can therefore protect much more than
            one login.
          </p>

          <p>
            Start with the controls that would cause the greatest harm if
            someone else gained access.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>GOOGLE ACCOUNT SECURITY</small>

          <h2>Work through these settings one at a time.</h2>

          <p>
            Open a section to see the practical steps. After making a change,
            use the verification point to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {googleChecks.map((check) => (
            <div
              key={check.title}
              id={
                check.title === "Review your recovery information"
                  ? "recovery-information"
                  : undefined
              }
            >
              <Card title={check.title}>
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
            </div>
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
    <strong>Gooogle Account security is not a one-time task.</strong>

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