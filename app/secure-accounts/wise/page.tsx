import { Hero, Card, Steps } from "@/components/ui";

const wiseChecks = [
  {
    title: "Turn on strong two-step verification",
    summary:
      "Add another layer of protection so a stolen Wise password is less likely to be enough to access your account.",
    steps: [
      <>
        Open Wise and sign in normally.
      </>,
      <>
        Open your <strong>profile</strong> or initials.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Select <strong>Security and privacy</strong>.
      </>,
      <>
        Open <strong>2-step verification</strong>.
      </>,
      <>
        Select <strong>Edit default</strong> and review the available
        verification methods.
      </>,
      <>
        Choose a strong method such as a <strong>passkey</strong> or
        <strong> Wise app approval</strong> where available.
      </>,
      <>
        Complete the verification process and confirm the method is active.
      </>,
    ],
    verify:
      "Return to 2-step verification and confirm that your chosen security method is active.",
  },

  {
    title: "Set up a passkey",
    summary:
      "Passkeys can let you use your device's fingerprint, face recognition, PIN or other supported authentication instead of typing a password.",
    steps: [
      <>
        Open your Wise account.
      </>,
      <>
        Open your <strong>profile</strong> or initials.
      </>,
      <>
        Select <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Security and privacy</strong>.
      </>,
      <>
        Select <strong>2-step verification</strong>.
      </>,
      <>
        Open <strong>Passkeys</strong>.
      </>,
      <>
        Select the option to <strong>add a passkey</strong>.
      </>,
      <>
        Confirm that it is you using your existing verification method.
      </>,
      <>
        Follow the browser or device instructions to complete the setup.
      </>,
    ],
    verify:
      "Return to Passkeys and confirm that your new passkey appears in the list.",
  },

  {
    title: "Review your password",
    summary:
      "Your Wise password should be strong, unique and protected from anyone who may try to obtain it.",
    steps: [
      <>
        Open your Wise <strong>Security and privacy</strong> settings.
      </>,
      <>
        Find the option to <strong>change your password</strong>.
      </>,
      <>
        Create a strong password that you do not use on another important
        account.
      </>,
      <>
        Avoid easily guessed personal information.
      </>,
      <>
        Store the password securely, preferably in a reputable password
        manager.
      </>,
      <>
        Never give your Wise password to someone claiming to be Wise support.
      </>,
    ],
    verify:
      "Confirm that the password change was successful and that you can sign in normally using the new password.",
  },

  {
    title: "Review your 2-step verification methods",
    summary:
      "Keep your verification methods current so you can still secure your account when your phone, SIM or device changes.",
    steps: [
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Open <strong>Security and privacy</strong>.
      </>,
      <>
        Select <strong>2-step verification</strong>.
      </>,
      <>
        Review every verification method currently available.
      </>,
      <>
        Check whether the <strong>Wise app</strong>,{" "}
        <strong>passkey</strong>, authenticator or other method is still under
        your control.
      </>,
      <>
        Remove or replace a method you no longer control where Wise provides
        that option.
      </>,
      <>
        Make sure you have an alternative method available before removing an
        important verification method.
      </>,
    ],
    verify:
      "Confirm that your active 2-step verification methods are accessible to you and no longer depend on a device or method you have lost.",
  },

  {
    title: "Review devices and sign out everywhere when necessary",
    summary:
      "If you suspect another device has access to your Wise account, remove access before continuing normal activity.",
    steps: [
      <>
        Open your Wise <strong>profile</strong> or initials.
      </>,
      <>
        Open <strong>Settings</strong>.
      </>,
      <>
        Select <strong>Security and privacy</strong>.
      </>,
      <>
        Look for the option to <strong>Log out everywhere</strong>.
      </>,
      <>
        If you suspect unauthorized access, use the option to log out of all
        devices.
      </>,
      <>
        Sign back in using your email, password and 2-step verification.
      </>,
      <>
        Change your password after securing the sessions if you believe it may
        have been exposed.
      </>,
    ],
    verify:
      "Confirm that you can sign in again securely and that unknown sessions can no longer access your account.",
  },

  {
    title: "Protect your email account",
    summary:
      "Your Wise account can depend on your registered email address for important security and recovery actions.",
    steps: [
      <>
        Confirm that the <strong>email address</strong> registered with Wise
        still belongs to you.
      </>,
      <>
        Make sure the email account itself has a strong, unique password.
      </>,
      <>
        Enable <strong>multi-factor authentication</strong> on the email
        account where available.
      </>,
      <>
        Review recent email-account activity for unfamiliar access.
      </>,
      <>
        Never give someone access to your email simply because they claim to
        be helping with Wise.
      </>,
      <>
        If your email account is compromised, secure it immediately and
        contact Wise if the compromise may affect your Wise account.
      </>,
    ],
    verify:
      "Confirm that you can access your registered email account and that its own security protections are active.",
  },

  {
    title: "Verify the website or app before signing in",
    summary:
      "Fake Wise login pages can steal passwords and 2-step verification information.",
    steps: [
      <>
        Use the official <strong>Wise app</strong> downloaded from a legitimate
        app store.
      </>,
      <>
        If using a browser, navigate to <strong>wise.com</strong> directly
        rather than following an unexpected login link.
      </>,
      <>
        Be cautious with links received through <strong>SMS, email, WhatsApp
        or social media</strong>.
      </>,
      <>
        Do not enter your Wise password or verification information into a
        website whose address you have not independently verified.
      </>,
      <>
        Be cautious of sponsored search results or advertisements that imitate
        Wise.
      </>,
      <>
        If you are unsure, close the page and open Wise through your normal
        trusted method.
      </>,
    ],
    verify:
      "Before entering credentials, confirm that you are using the legitimate Wise app or the official wise.com website.",
  },

  {
    title: "Verify recipients before sending money",
    summary:
      "A legitimate-looking transfer request can still send your money to a scammer.",
    steps: [
      <>
        Stop before confirming the transfer.
      </>,
      <>
        Check the <strong>recipient</strong>.
      </>,
      <>
        Check the <strong>account details</strong>.
      </>,
      <>
        Check the <strong>amount and currency</strong>.
      </>,
      <>
        Review any warning Wise displays about the transfer.
      </>,
      <>
        If the request came through WhatsApp, email, SMS or social media,
        verify it through a separate trusted channel.
      </>,
      <>
        Do not continue simply because the sender says the transfer is
        urgent.
      </>,
      <>
        If you are unsure about the recipient, stop and investigate before
        sending.
      </>,
    ],
    verify:
      "Before approving the transfer, confirm that the recipient, account details, amount and currency are exactly what you intended.",
  },

  {
    title: "Take Wise scam warnings seriously",
    summary:
      "Wise may display warnings when a transfer has characteristics associated with scams.",
    steps: [
      <>
        Stop when Wise displays a <strong>scam warning</strong>.
      </>,
      <>
        Read the warning carefully before continuing.
      </>,
      <>
        Ask yourself whether you independently know and trust the recipient.
      </>,
      <>
        Verify the person or business through a separate trusted channel.
      </>,
      <>
        Do not allow pressure, urgency or promises of profit to override the
        warning.
      </>,
      <>
        If you remain unsure, <strong>cancel the transfer</strong> and
        investigate before sending money.
      </>,
    ],
    verify:
      "Do not proceed with a warned transfer until you have independently verified the recipient and reason for payment.",
  },

  {
    title: "Be careful with Wise impersonation calls",
    summary:
      "Scammers may pretend to be Wise employees and try to make you move money, approve transactions or reveal sensitive information.",
    steps: [
      <>
        Treat an unexpected call claiming to be from <strong>Wise</strong> as
        something to verify.
      </>,
      <>
        Check whether Wise displays the appropriate in-app call verification
        notification when applicable.
      </>,
      <>
        Never move your money to another account because a caller tells you
        that it is necessary to protect it.
      </>,
      <>
        Never approve a payment or transfer because someone claiming to be
        Wise instructs you to do so.
      </>,
      <>
        Never install <strong>remote-access software</strong> because a caller
        tells you to.
      </>,
      <>
        Never share your <strong>PIN, password, verification code or personal
        information</strong> with an unsolicited caller.
      </>,
      <>
        If something feels wrong, end the call and contact Wise through its
        official support channel.
      </>,
    ],
    verify:
      "Do not act on an unexpected Wise call until you have independently verified that the communication is legitimate.",
  },

  {
    title: "Review your Wise card security",
    summary:
      "If you use a Wise card, protect it separately from your Wise account login.",
    steps: [
      <>
        Open the Wise app and review your <strong>Card</strong> section.
      </>,
      <>
        Check the cards currently associated with your account.
      </>,
      <>
        Make sure you recognize the cards shown.
      </>,
      <>
        Review recent card transactions for anything unfamiliar.
      </>,
      <>
        If your card is lost or stolen, use Wise's available{" "}
        <strong>card-freezing</strong> controls where appropriate.
      </>,
      <>
        Contact Wise through its official support process if you believe the
        card has been used without permission.
      </>,
    ],
    verify:
      "Confirm that the cards associated with your account are ones you recognize and that no unfamiliar card activity is present.",
  },

  {
    title: "Keep the Wise app and device updated",
    summary:
      "Security protections can depend on your app, browser and operating system being maintained.",
    steps: [
      <>
        Open your device's legitimate <strong>app store</strong>.
      </>,
      <>
        Search for the <strong>Wise app</strong>.
      </>,
      <>
        Install available legitimate updates.
      </>,
      <>
        Keep your phone's <strong>operating system</strong> updated.
      </>,
      <>
        If you use Wise in a browser, keep the browser updated.
      </>,
      <>
        Do not install Wise updates from unsolicited links or unknown
        websites.
      </>,
    ],
    verify:
      "Confirm that your Wise app, browser and device are receiving legitimate security updates.",
  },

  {
    title: "Secure a rooted or jailbroken device",
    summary:
      "A modified device can weaken security protections and expose the Wise account and other sensitive accounts.",
    steps: [
      <>
        Pay attention if Wise warns that your device has a{" "}
        <strong>security issue</strong>.
      </>,
      <>
        Determine whether the device has been <strong>rooted</strong> on
        Android or <strong>jailbroken</strong> on iOS.
      </>,
      <>
        Do not ignore a security warning simply because the Wise app still
        opens.
      </>,
      <>
        Restore the device's normal security configuration using the
        appropriate official device-recovery process.
      </>,
      <>
        If you did not modify the device yourself, investigate why its security
        features were changed.
      </>,
      <>
        Avoid using a compromised or modified device for sensitive financial
        activity until its security has been restored.
      </>,
    ],
    verify:
      "Confirm that the device's security protections have been restored before continuing sensitive Wise activity.",
  },

  {
    title: "Know what to do after suspicious activity",
    summary:
      "If you notice an unfamiliar transfer, login, device or lost phone, act quickly rather than continuing normal activity.",
    steps: [
      <>
        Stop sending or approving additional transfers.
      </>,
      <>
        If you can still sign in, open <strong>Settings</strong> and{" "}
        <strong>Security and privacy</strong>.
      </>,
      <>
        Use <strong>Secure your account</strong> if you believe the account may
        be compromised.
      </>,
      <>
        This can log you out everywhere, cancel pending transfers and suspend
        Wise cards while the account is secured.
      </>,
      <>
        Change your <strong>password</strong> when Wise asks you to reset it.
      </>,
      <>
        Confirm that <strong>2-step verification</strong> is enabled and
        updated.
      </>,
      <>
        Contact Wise immediately through its official support process if you
        believe money or account access is at risk.
      </>,
      <>
        Keep transaction references, screenshots and other evidence.
      </>,
    ],
    verify:
      "Do not return to normal activity until the suspicious access or transaction has been investigated and the account has been secured.",
  },

  {
    title: "Report a scam or unauthorized transfer",
    summary:
      "If you sent money to a scammer or discover a transfer you did not authorize, report it quickly.",
    steps: [
      <>
        Open your Wise account and review the affected{" "}
        <strong>transaction</strong>.
      </>,
      <>
        If you believe you authorized a transfer to a scammer, report it to
        Wise as soon as possible.
      </>,
      <>
        If a payment was made without your permission, contact Wise
        immediately.
      </>,
      <>
        Use Wise's official <strong>fraud-reporting or support process</strong>.
      </>,
      <>
        Provide the transaction details and explain exactly what happened.
      </>,
      <>
        Preserve <strong>screenshots, messages, transaction references and
        other evidence</strong>.
      </>,
      <>
        Consider reporting the incident to the appropriate local authorities
        where appropriate.
      </>,
    ],
    verify:
      "Keep the Wise case or report information and follow Wise's instructions for the investigation.",
  },
];

export default function WiseSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR WISE ACCOUNT"
        title="Secure your Wise Account."
      >
        Work through these protections one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your Wise Account protects more than a login.</strong>

          <p>
            It can be connected to transfers, cards, recipients, personal
            information and other financial activity.
          </p>

          <p>
            Wise also provides a dedicated <strong>Secure your account</strong>
            feature for situations where you suspect your account has been
            compromised.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WISE ACCOUNT SECURITY</small>

          <h2>Work through these protections one at a time.</h2>

          <p>
            Wise features can vary by account, device and location. Use the
            security area shown in your own Wise app or account and verify each
            protection after setting it up.
          </p>
        </div>

        <div className="grid">
          {wiseChecks.map((check) => (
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
    <strong>Wise security is not a one-time task.</strong>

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