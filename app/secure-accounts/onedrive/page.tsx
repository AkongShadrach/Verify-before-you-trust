import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const guides = [
  {
    title: "Secure the Microsoft Account behind OneDrive",
    summary:
      "OneDrive access is tied to your Microsoft Account, so protecting the account itself is the first layer of file security.",
    steps: [
      <>
        Sign in to your <strong>Microsoft Account</strong>.
      </>,
      <>
        Open your account's <strong>Security</strong> settings.
      </>,
      <>
        Review your password and authentication methods.
      </>,
      <>
        Make sure your recovery information is current.
      </>,
      <>
        Remove security information or devices you no longer control.
      </>,
    ],
    verify:
      "Confirm that the Microsoft Account protecting OneDrive is secure before focusing on individual files.",
  },

  {
    title: "Turn on two-step verification",
    summary:
      "Two-step verification adds another layer of protection when someone attempts to sign in with your password.",
    steps: [
      <>
        Open your <strong>Microsoft Account</strong>.
      </>,
      <>
        Open <strong>Security</strong>.
      </>,
      <>
        Find the account's <strong>two-step verification</strong> settings.
      </>,
      <>
        Follow Microsoft's current setup instructions.
      </>,
      <>
        Choose an authentication method you can reliably access.
      </>,
      <>
        Test the sign-in process after setup.
      </>,
    ],
    verify:
      "Confirm that two-step verification works before relying on it to protect your OneDrive.",
  },

  {
    title: "Use Microsoft Authenticator where appropriate",
    summary:
      "Microsoft Authenticator can provide an additional authentication method for your Microsoft Account.",
    steps: [
      <>
        Install <strong>Microsoft Authenticator</strong> through an official
        app store.
      </>,
      <>
        Add your Microsoft Account to the authenticator.
      </>,
      <>
        Follow Microsoft's verification instructions.
      </>,
      <>
        Complete the setup.
      </>,
      <>
        Keep an alternative recovery method available.
      </>,
    ],
    verify:
      "Test authentication from another sign-in before assuming your authenticator is configured correctly.",
  },

  {
    title: "Consider passwordless sign-in",
    summary:
      "Microsoft supports passwordless authentication methods that can reduce reliance on traditional passwords.",
    steps: [
      <>
        Review your Microsoft Account's available
        <strong> passwordless authentication</strong> options.
      </>,
      <>
        Consider a <strong>passkey</strong> or supported authentication method
        on a device you control.
      </>,
      <>
        Protect the device with a strong screen lock.
      </>,
      <>
        Keep recovery methods available.
      </>,
    ],
    verify:
      "Only configure passwordless authentication on devices that you personally control and can recover.",
  },

  {
    title: "Review your Microsoft Account security activity",
    summary:
      "Unexpected sign-ins, password changes or security changes can indicate that someone is attempting to access your account.",
    steps: [
      <>
        Open your Microsoft Account's <strong>Security</strong> page.
      </>,
      <>
        Review your <strong>recent sign-in activity</strong>.
      </>,
      <>
        Look for unfamiliar locations, devices or sign-in attempts.
      </>,
      <>
        Investigate anything you do not recognize.
      </>,
      <>
        Secure the account immediately if you believe someone has gained
        access.
      </>,
    ],
    verify:
      "Do not dismiss an unfamiliar Microsoft sign-in simply because you do not immediately understand it.",
  },

  {
    title: "Review devices connected to your account",
    summary:
      "A computer, tablet or phone signed in to your Microsoft Account may provide access to OneDrive files.",
    steps: [
      <>
        Open your Microsoft Account's <strong>Devices</strong> area.
      </>,
      <>
        Review the devices listed.
      </>,
      <>
        Identify devices you no longer own or recognize.
      </>,
      <>
        Remove or secure old devices where appropriate.
      </>,
      <>
        Pay particular attention after selling, losing or giving away a
        device.
      </>,
    ],
    verify:
      "Every device with OneDrive access should be one you recognize and still control.",
  },

  {
    title: "Protect your OneDrive files with Personal Vault",
    summary:
      "Personal Vault provides an additional layer of authentication for especially sensitive files stored in OneDrive.",
    steps: [
      <>
        Open <strong>OneDrive</strong>.
      </>,
      <>
        Locate <strong>Personal Vault</strong>.
      </>,
      <>
        Complete the additional identity verification required by Microsoft.
      </>,
      <>
        Store your most sensitive documents inside Personal Vault when
        appropriate.
      </>,
      <>
        Allow Personal Vault to lock automatically when you finish using it.
      </>,
    ],
    verify:
      "Confirm that your most sensitive documents are behind the additional Personal Vault authentication layer.",
  },

  {
    title: "Store identity documents carefully",
    summary:
      "Passports, national identity documents, certificates, financial records and similar files can be valuable to criminals.",
    steps: [
      <>
        Identify sensitive documents in your OneDrive.
      </>,
      <>
        Move especially sensitive documents to
        <strong> Personal Vault</strong> where appropriate.
      </>,
      <>
        Review who has access to those documents.
      </>,
      <>
        Remove unnecessary duplicate copies.
      </>,
      <>
        Avoid sharing identity documents through uncontrolled links.
      </>,
    ],
    verify:
      "Know exactly where your most sensitive identity and financial documents are stored.",
  },

  {
    title: "Review OneDrive sharing permissions",
    summary:
      "A private file can become exposed when it is shared with the wrong person or when a broad sharing link remains active.",
    steps: [
      <>
        Open <strong>OneDrive</strong>.
      </>,
      <>
        Select an important file or folder.
      </>,
      <>
        Open its <strong>Share</strong> settings.
      </>,
      <>
        Review everyone who has access.
      </>,
      <>
        Remove people who no longer need access.
      </>,
      <>
        Review the permission level assigned to each person.
      </>,
    ],
    verify:
      "Every person with access to an important file should have a current reason to access it.",
  },

  {
    title: "Be careful with sharing links",
    summary:
      "Sharing links can make files available beyond the people you originally intended to receive them.",
    steps: [
      <>
        Open the file's <strong>sharing settings</strong>.
      </>,
      <>
        Review existing sharing links.
      </>,
      <>
        Check whether the link has an expiration date or access restriction
        where available.
      </>,
      <>
        Remove links that are no longer necessary.
      </>,
      <>
        Avoid broad link sharing for sensitive information.
      </>,
    ],
    verify:
      "Confirm that every active sharing link is intentional and still necessary.",
  },

  {
    title: "Give people the minimum access they need",
    summary:
      "Not everyone who needs to see a file needs permission to modify or delete it.",
    steps: [
      <>
        Open the file's <strong>Share</strong> settings.
      </>,
      <>
        Review each person's permission.
      </>,
      <>
        Give <strong>view-only access</strong> when editing is unnecessary.
      </>,
      <>
        Give edit permissions only when collaboration requires them.
      </>,
      <>
        Remove access after a project ends.
      </>,
    ],
    verify:
      "Every collaborator should have only the level of access required for their task.",
  },

  {
    title: "Review shared folders",
    summary:
      "A shared folder can expose many files at once, so its membership deserves regular review.",
    steps: [
      <>
        Identify your important shared folders.
      </>,
      <>
        Review the people and groups with access.
      </>,
      <>
        Check whether external people still need access.
      </>,
      <>
        Remove unnecessary collaborators.
      </>,
      <>
        Review the folder again after major project changes.
      </>,
    ],
    verify:
      "Confirm that sensitive files are not sitting inside a folder with unnecessarily broad access.",
  },

  {
    title: "Keep OneDrive synchronized devices secure",
    summary:
      "Files synchronized to a computer may be available locally even when you are not connected to the internet.",
    steps: [
      <>
        Review computers where OneDrive is synchronized.
      </>,
      <>
        Use a strong <strong>Windows or device login password</strong>.
      </>,
      <>
        Enable Windows Hello or another supported device-protection method.
      </>,
      <>
        Keep Windows and OneDrive updated.
      </>,
      <>
        Do not leave synchronized files on a computer you no longer control.
      </>,
    ],
    verify:
      "Remember that a synchronized OneDrive folder is also data stored on the device.",
  },

  {
    title: "Protect OneDrive on your phone",
    summary:
      "A phone signed in to OneDrive can provide access to your cloud files, especially when the device is unlocked.",
    steps: [
      <>
        Use a strong <strong>phone passcode</strong>.
      </>,
      <>
        Enable biometric protection where supported.
      </>,
      <>
        Keep the operating system updated.
      </>,
      <>
        Install OneDrive only through an official app store.
      </>,
      <>
        Review downloaded or offline files periodically.
      </>,
    ],
    verify:
      "Confirm that someone who finds your phone cannot immediately access your OneDrive.",
  },

  {
    title: "Watch for Microsoft phishing messages",
    summary:
      "Attackers frequently imitate Microsoft security alerts to steal passwords, authentication codes or session information.",
    steps: [
      <>
        Be suspicious of unexpected messages claiming your Microsoft Account
        is <strong>locked, suspended or expiring</strong>.
      </>,
      <>
        Do not sign in through a suspicious link.
      </>,
      <>
        Check the actual website address before entering credentials.
      </>,
      <>
        Open your Microsoft Account directly when checking security status.
      </>,
      <>
        Never give an authentication code to someone who unexpectedly asks
        for it.
      </>,
    ],
    verify:
      "Verify the alert independently before entering your Microsoft credentials.",
  },

  {
    title: "Review connected applications",
    summary:
      "Third-party applications can receive permissions to interact with Microsoft services. Remove access that is no longer needed.",
    steps: [
      <>
        Open your Microsoft Account's <strong>Privacy or Security</strong>
        settings.
      </>,
      <>
        Review connected applications and services.
      </>,
      <>
        Identify applications you no longer use.
      </>,
      <>
        Remove unnecessary permissions.
      </>,
      <>
        Investigate unfamiliar applications before trusting them.
      </>,
    ],
    verify:
      "Every application with access to your Microsoft Account should have a purpose you recognize.",
  },

  {
    title: "Understand OneDrive file recovery",
    summary:
      "OneDrive provides tools for recovering files after accidental deletion or other problems. Recovery is easier when you act quickly.",
    steps: [
      <>
        Check the <strong>OneDrive Recycle Bin</strong> when a file is
        accidentally deleted.
      </>,
      <>
        Review available version history for files that were changed
        incorrectly.
      </>,
      <>
        For broader incidents, review Microsoft's available
        <strong> OneDrive restore</strong> options.
      </>,
      <>
        Act quickly when you discover unwanted changes.
      </>,
    ],
    verify:
      "Know where OneDrive recovery tools are located before you need them.",
  },

  {
    title: "Prepare for ransomware",
    summary:
      "Ransomware can affect synchronized files on computers. OneDrive provides recovery features that can help restore files after an incident.",
    steps: [
      <>
        Keep Windows and security software updated.
      </>,
      <>
        Avoid opening unexpected attachments or links.
      </>,
      <>
        Do not install unknown software.
      </>,
      <>
        Keep important files protected by appropriate OneDrive recovery
        options.
      </>,
      <>
        If ransomware strikes, disconnect the affected device from networks
        when appropriate and begin incident response.
      </>,
      <>
        Do not automatically assume that paying an attacker will recover your
        files.
      </>,
    ],
    verify:
      "Your important files should have a recovery path that does not depend on trusting a criminal.",
  },

  {
    title: "Back up irreplaceable files",
    summary:
      "Cloud storage is valuable, but important information should not depend on one account or one provider alone.",
    steps: [
      <>
        Identify documents and photographs you cannot afford to lose.
      </>,
      <>
        Keep appropriate copies in another secure location.
      </>,
      <>
        Protect the backup with strong access controls.
      </>,
      <>
        Periodically verify that the backup can actually be opened.
      </>,
      <>
        Keep at least one backup separated from the primary account.
      </>,
    ],
    verify:
      "Ask yourself: if my OneDrive account became unavailable today, would I still have a safe copy of my most important files?",
  },

  {
    title: "If your Microsoft Account may be compromised",
    summary:
      "A compromised Microsoft Account can expose OneDrive as well as Outlook, contacts, Office documents and other Microsoft services.",
    steps: [
      <>
        Move to a <strong>trusted device</strong>.
      </>,
      <>
        Change your Microsoft Account password.
      </>,
      <>
        Review two-step verification.
      </>,
      <>
        Review recent sign-in activity.
      </>,
      <>
        Review connected devices.
      </>,
      <>
        Remove suspicious applications and permissions.
      </>,
      <>
        Review OneDrive sharing permissions.
      </>,
      <>
        Change passwords for other important accounts if their recovery
        information was exposed.
      </>,
    ],
    verify:
      "Do not stop after changing your Microsoft password. Review the entire account and the files it protects.",
  },

  {
    title: "If your computer or phone is lost",
    summary:
      "A lost device may contain synchronized OneDrive files or an active Microsoft session.",
    steps: [
      <>
        Use Microsoft's available device-security and account controls.
      </>,
      <>
        Review the lost device in your Microsoft Account.
      </>,
      <>
        Secure or remove the device where appropriate.
      </>,
      <>
        Change your Microsoft Account password if you believe the device was
        accessed.
      </>,
      <>
        Review recent sign-in activity.
      </>,
      <>
        Check whether sensitive OneDrive files were stored locally.
      </>,
    ],
    verify:
      "Treat a lost device containing synchronized files as a cloud-security incident.",
  },
];

export default function OneDriveSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR ONEDRIVE"
        title="Protect the files connected to your Microsoft Account."
      >
        OneDrive can contain your documents, photographs, work files,
        financial records and personal information. Secure the Microsoft
        Account behind OneDrive, protect sensitive files with Personal Vault,
        control sharing and prepare for lost devices and file recovery.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            OneDrive security starts with your Microsoft Account.
          </strong>

          <p>
            Your Microsoft Account controls access to OneDrive. That means
            password security, two-step verification, trusted devices and
            recovery information all form part of your cloud-storage security.
          </p>

          <Explain term="What is Personal Vault?">
            Personal Vault is a protected area inside OneDrive that requires
            additional identity verification before sensitive files can be
            accessed.
          </Explain>

          <Explain term="What is two-step verification?">
            Two-step verification adds another authentication method after
            your password, making it harder for someone with only your
            password to access your Microsoft Account.
          </Explain>

          <Explain term="Why does device security matter?">
            OneDrive files may be synchronized or downloaded to phones and
            computers. Someone who gains access to an unlocked or compromised
            device may therefore gain access to local copies of your files.
          </Explain>

          <Explain term="What is OneDrive ransomware recovery?">
            Microsoft provides OneDrive recovery features that can help users
            restore files after unwanted changes or ransomware incidents.
            The exact recovery options depend on the account and service
            configuration.
          </Explain>

          <Explain term="Does cloud storage replace backups?">
            Not completely. For information you cannot afford to lose, keep
            an additional secure backup rather than depending entirely on one
            cloud account.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>ONEDRIVE SECURITY</small>

          <h2>
            Secure the account, the files, the sharing and the devices.
          </h2>

          <p>
            Work through these checks one at a time. Start with your Microsoft
            Account, then protect sensitive files, sharing permissions and the
            devices that synchronize your OneDrive.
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
    <strong>OneDrive security is not a one-time task.</strong>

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