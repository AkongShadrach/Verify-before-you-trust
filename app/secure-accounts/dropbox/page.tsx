import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const guides = [
  {
    title: "Protect your Dropbox password",
    summary:
      "Your Dropbox password is the first line of protection for your stored files. Make it strong, unique and private.",
    steps: [
      <>
        Sign in to your <strong>Dropbox account</strong>.
      </>,
      <>
        Open your account's <strong>Security</strong> settings.
      </>,
      <>
        Use a strong and unique password.
      </>,
      <>
        Never reuse your Dropbox password on another service.
      </>,
      <>
        Never share your password with someone claiming to be Dropbox
        support.
      </>,
    ],
    verify:
      "Confirm that your Dropbox password is unique and known only to you.",
  },

  {
    title: "Turn on two-step verification",
    summary:
      "Two-step verification adds another authentication factor so that your password alone is not enough to access the account.",
    steps: [
      <>
        Sign in to <strong>Dropbox.com</strong>.
      </>,
      <>
        Open your <strong>account settings</strong>.
      </>,
      <>
        Go to the <strong>Security</strong> section.
      </>,
      <>
        Find <strong>Two-step verification</strong>.
      </>,
      <>
        Choose an available method such as an authenticator app, security key
        or supported SMS method.
      </>,
      <>
        Complete the setup and test the sign-in process.
      </>,
    ],
    verify:
      "Confirm that two-step verification is enabled and that you can still access your chosen authentication method.",
  },

  {
    title: "Use an authenticator app",
    summary:
      "An authenticator app can generate verification codes without depending entirely on SMS messages.",
    steps: [
      <>
        Install a trusted <strong>authenticator app</strong>.
      </>,
      <>
        Open Dropbox's <strong>Security</strong> settings.
      </>,
      <>
        Select the two-step verification setup option.
      </>,
      <>
        Choose the authenticator-app method.
      </>,
      <>
        Scan the displayed QR code.
      </>,
      <>
        Enter the generated verification code to complete setup.
      </>,
    ],
    verify:
      "Test the authenticator before relying on it as your primary second factor.",
  },

  {
    title: "Consider a security key",
    summary:
      "A compatible security key can provide a strong authentication method that is resistant to many common phishing attacks.",
    steps: [
      <>
        Obtain a compatible <strong>security key</strong>.
      </>,
      <>
        Open Dropbox's <strong>Security</strong> settings.
      </>,
      <>
        Open the two-step verification controls.
      </>,
      <>
        Add the security key where supported.
      </>,
      <>
        Give the key a recognizable name if Dropbox provides that option.
      </>,
      <>
        Keep a backup authentication method available.
      </>,
    ],
    verify:
      "Test the security key before depending on it as your only second factor.",
  },

  {
    title: "Save your recovery codes",
    summary:
      "Recovery codes can help when you lose access to your normal two-step verification method.",
    steps: [
      <>
        Open Dropbox's <strong>Security</strong> settings.
      </>,
      <>
        Review your two-step verification settings.
      </>,
      <>
        Locate your available <strong>recovery codes</strong>.
      </>,
      <>
        Store them somewhere secure and private.
      </>,
      <>
        Do not leave them in an unprotected text file.
      </>,
      <>
        Do not send them to another person through chat or email.
      </>,
    ],
    verify:
      "Confirm that you can recover your account if your normal authentication device is lost.",
  },

  {
    title: "Review your connected devices",
    summary:
      "Computers and mobile devices connected to Dropbox may have access to synchronized files.",
    steps: [
      <>
        Open your Dropbox <strong>Security</strong> settings.
      </>,
      <>
        Review the devices associated with your account.
      </>,
      <>
        Identify devices you no longer own or recognize.
      </>,
      <>
        Remove or sign out devices that should no longer have access.
      </>,
      <>
        Pay special attention after selling, losing or giving away a device.
      </>,
    ],
    verify:
      "Every connected device should be one you recognize and still control.",
  },

  {
    title: "Review active web sessions",
    summary:
      "An active browser session can provide access to your Dropbox even if you are not actively using the service.",
    steps: [
      <>
        Open Dropbox's <strong>Security</strong> settings.
      </>,
      <>
        Review active web sessions.
      </>,
      <>
        Look for unfamiliar browsers, locations or devices.
      </>,
      <>
        Sign out sessions you do not recognize.
      </>,
      <>
        Investigate unexpected activity immediately.
      </>,
    ],
    verify:
      "Confirm that every active Dropbox session belongs to you.",
  },

  {
    title: "Review third-party apps",
    summary:
      "Applications connected to Dropbox may have permission to access account information or files.",
    steps: [
      <>
        Open Dropbox's <strong>Security</strong> or connected-app settings.
      </>,
      <>
        Review applications with access to your account.
      </>,
      <>
        Identify applications you no longer use.
      </>,
      <>
        Remove unnecessary access.
      </>,
      <>
        Investigate unfamiliar applications before trusting them.
      </>,
    ],
    verify:
      "Every application with Dropbox access should have a purpose you recognize.",
  },

  {
    title: "Review file and folder sharing",
    summary:
      "A file can be secure inside your account but exposed through a shared folder or link.",
    steps: [
      <>
        Open <strong>Dropbox</strong>.
      </>,
      <>
        Select an important file or folder.
      </>,
      <>
        Open its <strong>sharing settings</strong>.
      </>,
      <>
        Review everyone who has access.
      </>,
      <>
        Remove people who no longer need access.
      </>,
      <>
        Review the permissions assigned to each person.
      </>,
    ],
    verify:
      "Every person with access to an important file should still have a legitimate reason to access it.",
  },

  {
    title: "Be careful with shared links",
    summary:
      "A shared link can continue exposing information after the original reason for sharing has disappeared.",
    steps: [
      <>
        Review important shared links periodically.
      </>,
      <>
        Check who can access each link.
      </>,
      <>
        Use password protection or expiration options where available and
        appropriate.
      </>,
      <>
        Remove links that are no longer necessary.
      </>,
      <>
        Never assume that an obscure link is automatically private.
      </>,
    ],
    verify:
      "Confirm that every active shared link is intentional and still necessary.",
  },

  {
    title: "Give collaborators the minimum access",
    summary:
      "People who only need to read a document should not automatically receive permission to edit it.",
    steps: [
      <>
        Open the file or folder's <strong>sharing settings</strong>.
      </>,
      <>
        Review each collaborator's permissions.
      </>,
      <>
        Use view-only access when editing is unnecessary.
      </>,
      <>
        Give editing access only when collaboration requires it.
      </>,
      <>
        Remove access when the collaboration ends.
      </>,
    ],
    verify:
      "Every collaborator should have only the access needed to complete their task.",
  },

  {
    title: "Review shared folders",
    summary:
      "A shared folder can expose many files at once, making folder membership especially important.",
    steps: [
      <>
        Identify your most important shared folders.
      </>,
      <>
        Review the people and groups with access.
      </>,
      <>
        Remove people who no longer need access.
      </>,
      <>
        Check whether external collaborators still require access.
      </>,
      <>
        Review permissions again after a project ends.
      </>,
    ],
    verify:
      "Confirm that sensitive information is not stored inside an unnecessarily broad shared folder.",
  },

  {
    title: "Protect sensitive personal documents",
    summary:
      "Dropbox may contain passports, identity documents, financial records, certificates, photographs and work information.",
    steps: [
      <>
        Identify your most sensitive Dropbox files.
      </>,
      <>
        Place sensitive information in appropriately restricted folders.
      </>,
      <>
        Review sharing permissions.
      </>,
      <>
        Remove unnecessary duplicate documents.
      </>,
      <>
        Avoid uncontrolled sharing of identity or financial documents.
      </>,
    ],
    verify:
      "Know which files would cause the greatest harm if another person gained access to them.",
  },

  {
    title: "Secure computers that sync Dropbox",
    summary:
      "When Dropbox synchronizes files to a computer, those files also exist locally on that computer.",
    steps: [
      <>
        Review every computer where Dropbox is synchronized.
      </>,
      <>
        Use a strong <strong>computer login password</strong>.
      </>,
      <>
        Enable supported biometric or device-security features.
      </>,
      <>
        Keep the operating system and Dropbox application updated.
      </>,
      <>
        Remove Dropbox from computers you no longer control.
      </>,
    ],
    verify:
      "Remember that a synchronized Dropbox folder is also data stored locally on the computer.",
  },

  {
    title: "Secure Dropbox on your phone",
    summary:
      "A phone signed in to Dropbox can provide access to your cloud files.",
    steps: [
      <>
        Protect the phone with a strong <strong>screen lock</strong>.
      </>,
      <>
        Enable biometric protection where supported.
      </>,
      <>
        Keep the operating system updated.
      </>,
      <>
        Install Dropbox only from an official app store.
      </>,
      <>
        Review downloaded or offline files periodically.
      </>,
    ],
    verify:
      "Confirm that someone who finds your phone cannot immediately access your Dropbox files.",
  },

  {
    title: "Be careful with Dropbox phishing",
    summary:
      "Scammers can imitate Dropbox notifications and use fake sign-in pages to steal credentials.",
    steps: [
      <>
        Be suspicious of unexpected messages claiming your Dropbox account is
        <strong> locked or full</strong>.
      </>,
      <>
        Do not sign in through a suspicious link.
      </>,
      <>
        Check the actual website address before entering credentials.
      </>,
      <>
        Open Dropbox directly when checking your account.
      </>,
      <>
        Never give a verification code to an unexpected caller.
      </>,
    ],
    verify:
      "Verify the message and destination independently before signing in.",
  },

  {
    title: "Do not trust fake Dropbox support",
    summary:
      "Attackers may impersonate technical support and ask for passwords, verification codes or remote access.",
    steps: [
      <>
        Never give your <strong>Dropbox password</strong> to an unexpected
        support contact.
      </>,
      <>
        Never provide your two-step verification code to another person.
      </>,
      <>
        Do not install remote-control software because an unknown person tells
        you to.
      </>,
      <>
        Navigate to Dropbox's official website yourself when seeking support.
      </>,
      <>
        Treat pressure and urgency as warning signs.
      </>,
    ],
    verify:
      "A genuine security problem should not require you to surrender your password or authentication code to a stranger.",
  },

  {
    title: "Keep recovery information current",
    summary:
      "Recovery information becomes especially important when you lose access to your normal device or authentication method.",
    steps: [
      <>
        Review the email address associated with your Dropbox account.
      </>,
      <>
        Make sure you can still access the recovery information connected to
        your account.
      </>,
      <>
        Review your two-step verification recovery options.
      </>,
      <>
        Update outdated information.
      </>,
      <>
        Keep recovery information protected from other people.
      </>,
    ],
    verify:
      "Confirm that your recovery path still works before you actually need it.",
  },

  {
    title: "Use Dropbox recovery features",
    summary:
      "Dropbox provides tools that can help recover deleted or changed files, depending on your account and plan.",
    steps: [
      <>
        Learn where Dropbox's <strong>deleted-file recovery</strong> options
        are located.
      </>,
      <>
        Review <strong>version history</strong> for important files where
        available.
      </>,
      <>
        Act quickly after discovering unwanted changes.
      </>,
      <>
        For major incidents, review Dropbox's available account or file
        recovery options.
      </>,
      <>
        Do not assume recovery is unlimited or permanent.
      </>,
    ],
    verify:
      "Know your recovery options before a file is accidentally deleted or changed.",
  },

  {
    title: "Keep an independent backup",
    summary:
      "Cloud storage should not be the only place where irreplaceable information exists.",
    steps: [
      <>
        Identify documents and photographs you cannot afford to lose.
      </>,
      <>
        Keep another secure copy where appropriate.
      </>,
      <>
        Protect the backup with strong authentication.
      </>,
      <>
        Periodically verify that the backup can actually be opened.
      </>,
      <>
        Keep at least one backup separated from your primary Dropbox account.
      </>,
    ],
    verify:
      "Ask yourself: if my Dropbox account became unavailable today, would I still have a safe copy of my most important files?",
  },

  {
    title: "If your computer or phone is lost",
    summary:
      "A lost device may contain synchronized Dropbox files or an active Dropbox session.",
    steps: [
      <>
        Move to a <strong>trusted device</strong>.
      </>,
      <>
        Review your Dropbox security settings.
      </>,
      <>
        Sign out or remove the lost device where appropriate.
      </>,
      <>
        Review active web sessions.
      </>,
      <>
        Change your Dropbox password if you believe the device was accessed.
      </>,
      <>
        Review two-step verification.
      </>,
      <>
        Check whether sensitive files were stored locally on the device.
      </>,
    ],
    verify:
      "Treat a lost device containing synchronized Dropbox files as a cloud-security incident.",
  },

  {
    title: "If your Dropbox account may be compromised",
    summary:
      "A compromised Dropbox account can expose files, shared folders and sensitive documents, so respond quickly.",
    steps: [
      <>
        Move to a <strong>trusted device</strong>.
      </>,
      <>
        Change your Dropbox password.
      </>,
      <>
        Review two-step verification.
      </>,
      <>
        Review active sessions and connected devices.
      </>,
      <>
        Remove unfamiliar applications.
      </>,
      <>
        Review shared files and folders.
      </>,
      <>
        Review important files for unexpected changes.
      </>,
      <>
        Change passwords for other important accounts if Dropbox contained
        their credentials or recovery information.
      </>,
    ],
    verify:
      "Do not stop after changing your Dropbox password. Review the account, devices, applications and files.",
  },
];

export default function DropboxSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR DROPBOX"
        title="Protect the files you carry everywhere."
      >
        Dropbox can contain personal documents, photographs, financial
        records, work files and other information you cannot afford to expose
        or lose. Secure the account, devices, sharing permissions and recovery
        options that protect those files.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            Cloud security is more than a password.
          </strong>

          <p>
            A secure Dropbox account also requires protected devices, careful
            sharing permissions, strong two-step verification and a recovery
            plan for when something goes wrong.
          </p>

          <Explain term="What is two-step verification?">
            Two-step verification adds another authentication method after
            your password, making it harder for someone who only knows your
            password to access your account.
          </Explain>

          <Explain term="What is a recovery code?">
            A recovery code is a backup method that can help you regain access
            when you cannot use your normal two-step verification method.
          </Explain>

          <Explain term="What is a shared link?">
            A shared link provides another way for people to access a file or
            folder. Its permissions should be reviewed just like direct
            sharing.
          </Explain>

          <Explain term="Why does my computer matter if my files are in the cloud?">
            Dropbox can synchronize files to your computer. That means a copy
            of the file may exist locally, so the computer's login security
            becomes part of your Dropbox security.
          </Explain>

          <Explain term="Does Dropbox replace backups?">
            Not completely. Dropbox has file-recovery features, but
            irreplaceable information should have an additional secure backup
            where appropriate.
          </Explain>

          <Explain term="What if my phone or computer is stolen?">
            Secure the Dropbox account from another trusted device, review
            active sessions and connected devices, remove the lost device
            where appropriate and change your password if you believe the
            device was accessed.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>DROPBOX SECURITY</small>

          <h2>
            Secure the account, the files, the sharing and the devices.
          </h2>

          <p>
            Work through these checks one at a time. Start with authentication,
            then review devices, file sharing and recovery.
          </p>
        </div>

        <div className="grid">
          {guides.map((guide) => (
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
    <strong>Dropbox security is not a one-time task.</strong>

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