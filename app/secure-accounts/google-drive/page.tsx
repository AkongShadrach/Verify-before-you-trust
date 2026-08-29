import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const guides = [
  {
    title: "Secure the Google Account behind Drive",
    summary:
      "Google Drive is protected by your Google Account, so the first step is securing the account that controls access to your files.",
    steps: [
      <>
        Sign in to your <strong>Google Account</strong>.
      </>,
      <>
        Open <strong>Security</strong>.
      </>,
      <>
        Review your account security recommendations.
      </>,
      <>
        Make sure your Google Account password is strong and unique.
      </>,
      <>
        Remove security methods or devices you no longer control.
      </>,
    ],
    verify:
      "Confirm that your Google Account itself is secure before protecting individual Drive files.",
  },

  {
    title: "Turn on 2-Step Verification",
    summary:
      "2-Step Verification adds another layer of protection when someone tries to sign in with your password.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Select <strong>Security</strong>.
      </>,
      <>
        Find <strong>2-Step Verification</strong>.
      </>,
      <>
        Follow Google's setup instructions.
      </>,
      <>
        Choose an authentication method appropriate for your devices.
      </>,
      <>
        Complete the setup and test the sign-in process.
      </>,
    ],
    verify:
      "Do not assume 2-Step Verification is working until you have successfully tested it.",
  },

  {
    title: "Use a passkey when appropriate",
    summary:
      "Passkeys can provide strong protection against many phishing attacks and can be used instead of traditional passwords in supported sign-in flows.",
    steps: [
      <>
        Open your <strong>Google Account security settings</strong>.
      </>,
      <>
        Locate the section for <strong>Passkeys</strong>.
      </>,
      <>
        Create a passkey on a device you personally control.
      </>,
      <>
        Protect the device with a secure PIN, password or biometric method.
      </>,
      <>
        Keep another recovery method available.
      </>,
    ],
    verify:
      "Only create passkeys on devices you trust and personally control.",
  },

  {
    title: "Run Google's Security Checkup",
    summary:
      "Security Checkup helps you review important Google Account security settings and identify areas that need attention.",
    steps: [
      <>
        Open your <strong>Google Account</strong>.
      </>,
      <>
        Go to the <strong>Security</strong> section.
      </>,
      <>
        Open <strong>Security Checkup</strong>.
      </>,
      <>
        Review recent security activity.
      </>,
      <>
        Review your sign-in methods and recovery information.
      </>,
      <>
        Resolve warnings you do not recognize.
      </>,
    ],
    verify:
      "Do not dismiss a security warning simply because you are unsure what it means.",
  },

  {
    title: "Review devices signed in to Google",
    summary:
      "An old phone, lost laptop or forgotten browser session can continue to represent a security risk.",
    steps: [
      <>
        Open your Google Account's <strong>Security</strong> page.
      </>,
      <>
        Find <strong>Your devices</strong>.
      </>,
      <>
        Review every listed phone, tablet and computer.
      </>,
      <>
        Select a device you no longer own or recognize.
      </>,
      <>
        Sign it out where appropriate.
      </>,
      <>
        Investigate unfamiliar devices instead of ignoring them.
      </>,
    ],
    verify:
      "Every device with access to your Drive should be a device you recognize and control.",
  },

  {
    title: "Review recent security activity",
    summary:
      "Unexpected sign-ins, password changes or recovery changes can indicate that someone has gained access to your Google Account.",
    steps: [
      <>
        Open <strong>Google Account → Security</strong>.
      </>,
      <>
        Review <strong>Recent security activity</strong>.
      </>,
      <>
        Look for unfamiliar sign-ins or security changes.
      </>,
      <>
        If something is not yours, secure the account immediately.
      </>,
      <>
        Change your password and review 2-Step Verification if necessary.
      </>,
    ],
    verify:
      "Do not approve or ignore an activity notification you did not initiate.",
  },

  {
    title: "Check Drive sharing permissions",
    summary:
      "A file can be perfectly secure inside your account and still be exposed because it was shared with the wrong person.",
    steps: [
      <>
        Open <strong>Google Drive</strong>.
      </>,
      <>
        Select a sensitive file or folder.
      </>,
      <>
        Click <strong>Share</strong>.
      </>,
      <>
        Review everyone listed under people and groups with access.
      </>,
      <>
        Remove people who no longer need access.
      </>,
      <>
        Confirm each person's role is appropriate.
      </>,
    ],
    verify:
      "Every person with access should have a legitimate reason to have it.",
  },

  {
    title: "Prefer Restricted sharing",
    summary:
      "Restricted access is safer for sensitive documents because only people who have been explicitly granted access can open them.",
    steps: [
      <>
        Select the file or folder.
      </>,
      <>
        Click <strong>Share</strong>.
      </>,
      <>
        Find <strong>General access</strong>.
      </>,
      <>
        Choose <strong>Restricted</strong>.
      </>,
      <>
        Add only the specific people who need access.
      </>,
    ],
    verify:
      "Confirm that sensitive documents are not accidentally available to anyone with a link.",
  },

  {
    title: "Be careful with 'Anyone with the link'",
    summary:
      "Anyone who has a link may be able to access a file when link sharing is enabled, depending on the permission settings.",
    steps: [
      <>
        Open the file's <strong>Share</strong> settings.
      </>,
      <>
        Check <strong>General access</strong>.
      </>,
      <>
        If you see <strong>Anyone with the link</strong>, decide whether that
        access is genuinely necessary.
      </>,
      <>
        Change sensitive files back to <strong>Restricted</strong> when broad
        access is no longer needed.
      </>,
      <>
        Review old links periodically.
      </>,
    ],
    verify:
      "Never assume a private file is private simply because the link is difficult to guess.",
  },

  {
    title: "Choose the correct sharing role",
    summary:
      "Google Drive can give people different levels of access. Do not give editing rights when viewing is all someone needs.",
    steps: [
      <>
        Open the file's <strong>Share</strong> settings.
      </>,
      <>
        Review each person's role.
      </>,
      <>
        Use <strong>Viewer</strong> when someone only needs to read the file.
      </>,
      <>
        Use <strong>Commenter</strong> only when comments are genuinely
        required.
      </>,
      <>
        Give <strong>Editor</strong> access only when the person needs to
        change the file.
      </>,
    ],
    verify:
      "Give every person the lowest permission level that allows them to do their legitimate job.",
  },

  {
    title: "Review shared folders",
    summary:
      "Folder permissions can affect many files at once. A shared folder therefore deserves more attention than an individual document.",
    steps: [
      <>
        Review your important shared folders.
      </>,
      <>
        Open the folder's <strong>Share</strong> settings.
      </>,
      <>
        Review everyone who has access.
      </>,
      <>
        Check whether the folder is restricted or broadly shared.
      </>,
      <>
        Remove unnecessary users.
      </>,
      <>
        Remember that files inside a shared folder can inherit its access.
      </>,
    ],
    verify:
      "Before placing sensitive files in a shared folder, understand who can access that folder.",
  },

  {
    title: "Audit old shared files",
    summary:
      "Files shared months or years ago can remain accessible long after the original reason for sharing has disappeared.",
    steps: [
      <>
        Search Drive for files you have shared.
      </>,
      <>
        Prioritize documents containing identity, financial, employment or
        private information.
      </>,
      <>
        Open the <strong>Share</strong> settings.
      </>,
      <>
        Remove people who no longer need access.
      </>,
      <>
        Disable unnecessary link sharing.
      </>,
    ],
    verify:
      "An old share should not remain active simply because nobody remembered to remove it.",
  },

  {
    title: "Protect sensitive personal documents",
    summary:
      "Your Drive may contain passports, identity documents, certificates, bank records, photographs and other information that criminals can abuse.",
    steps: [
      <>
        Identify your most sensitive Drive folders.
      </>,
      <>
        Review who can access them.
      </>,
      <>
        Avoid unnecessary public or link-based sharing.
      </>,
      <>
        Remove duplicate copies you no longer need.
      </>,
      <>
        Consider storing highly sensitive documents in a dedicated restricted
        folder.
      </>,
    ],
    verify:
      "Treat identity documents and financial records as high-value information.",
  },

  {
    title: "Secure Drive on your phone",
    summary:
      "If your phone can open Google Drive, someone who gains access to the unlocked phone may also gain access to your files.",
    steps: [
      <>
        Protect the phone with a strong <strong>screen lock</strong>.
      </>,
      <>
        Keep the operating system updated.
      </>,
      <>
        Install Google Drive only from an official app store.
      </>,
      <>
        Avoid leaving sensitive files downloaded unnecessarily.
      </>,
      <>
        Enable device-finding and remote security features where available.
      </>,
    ],
    verify:
      "Your phone should require authentication before someone can freely access your Drive.",
  },

  {
    title: "Be careful with offline files",
    summary:
      "Google says that files made available offline are stored on the device. That means offline access introduces another place where your data must be protected.",
    steps: [
      <>
        Review which sensitive files are available offline.
      </>,
      <>
        Remove offline copies you no longer need.
      </>,
      <>
        Protect the device with a strong screen lock.
      </>,
      <>
        Avoid enabling offline access on a shared computer.
      </>,
      <>
        Secure lost devices immediately.
      </>,
    ],
    verify:
      "Remember that a file stored offline is also data stored on that device.",
  },

  {
    title: "Review third-party app access",
    summary:
      "Applications connected to your Google Account can receive permissions that affect your data. Remove access you no longer need.",
    steps: [
      <>
        Open your <strong>Google Account security settings</strong>.
      </>,
      <>
        Review apps and services connected to your account.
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
      "Every connected application should have a purpose you recognize.",
  },

  {
    title: "Watch for phishing messages about Drive",
    summary:
      "Attackers often use shared-document notifications and fake Google sign-in pages to steal credentials.",
    steps: [
      <>
        Do not sign in through an unexpected link simply because it says
        <strong> Google Drive</strong>.
      </>,
      <>
        Check the actual website address before entering your password.
      </>,
      <>
        Be suspicious of urgent messages claiming a document will be deleted
        unless you sign in.
      </>,
      <>
        Open Google Drive directly when possible instead of following the
        message link.
      </>,
      <>
        Never give a verification code to someone who asks for it.
      </>,
    ],
    verify:
      "Verify the sender, the message and the destination before opening a sensitive shared document.",
  },

  {
    title: "Protect shared documents from accidental exposure",
    summary:
      "A document can become exposed when someone changes its sharing settings or places it inside a broadly shared folder.",
    steps: [
      <>
        Review important documents after collaborators make major changes.
      </>,
      <>
        Keep sensitive files in appropriately restricted folders.
      </>,
      <>
        Avoid giving unnecessary Editor permissions.
      </>,
      <>
        Review link-sharing settings after collaborative projects end.
      </>,
      <>
        Remove external collaborators when their work is complete.
      </>,
    ],
    verify:
      "A document's security should survive ordinary collaboration mistakes.",
  },

  {
    title: "Understand Google's encryption",
    summary:
      "Google states that Drive files are encrypted in transit and at rest. Some Google Workspace organizations can additionally use client-side encryption.",
    steps: [
      <>
        Understand that standard Drive encryption protects data while it is
        being transmitted and stored.
      </>,
      <>
        If you use Google Workspace, ask your administrator whether
        <strong> client-side encryption</strong> is available.
      </>,
      <>
        Understand that client-side encryption has additional requirements
        and limitations.
      </>,
      <>
        Do not assume that encryption eliminates the need for careful sharing
        permissions.
      </>,
    ],
    verify:
      "Encryption protects data, but it does not prevent you from intentionally sharing a file with the wrong person.",
  },

  {
    title: "Back up important files",
    summary:
      "Cloud storage should not be your only copy of irreplaceable information.",
    steps: [
      <>
        Identify documents and photographs you cannot afford to lose.
      </>,
      <>
        Keep appropriate backups in another secure location.
      </>,
      <>
        Protect the backup with strong access controls.
      </>,
      <>
        Periodically verify that important backups can actually be opened.
      </>,
      <>
        Avoid keeping the only backup on the same device as the original
        files.
      </>,
    ],
    verify:
      "For important information, ask: if my Drive account disappeared today, do I have another safe copy?",
  },

  {
    title: "If your Google Account may be compromised",
    summary:
      "A compromised Google Account can expose much more than Drive, including Gmail, contacts, photos and other Google services.",
    steps: [
      <>
        Move to a <strong>trusted device</strong>.
      </>,
      <>
        Change your Google Account password.
      </>,
      <>
        Review and secure <strong>2-Step Verification</strong>.
      </>,
      <>
        Review recent security activity.
      </>,
      <>
        Review signed-in devices and remove unfamiliar ones.
      </>,
      <>
        Review third-party app access.
      </>,
      <>
        Inspect Drive sharing permissions for sensitive files.
      </>,
      <>
        Change passwords for other critical accounts if they may have been
        exposed through your Google Account.
      </>,
    ],
    verify:
      "Do not stop after changing your Google password. Review the entire security chain.",
  },

  {
    title: "If your phone or laptop is lost",
    summary:
      "A lost device may contain offline Drive files or an active Google session.",
    steps: [
      <>
        Use Google's device-security tools from another trusted device.
      </>,
      <>
        Review the lost device in your Google Account.
      </>,
      <>
        Sign out or secure the device where appropriate.
      </>,
      <>
        Change your Google Account password if you believe the device was
        accessed.
      </>,
      <>
        Review recent security activity.
      </>,
      <>
        Check whether sensitive files were stored offline on the device.
      </>,
    ],
    verify:
      "Treat a lost device with an active Google session as a security event, not merely a lost piece of hardware.",
  },
];

export default function GoogleDriveSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR GOOGLE DRIVE"
        title="Protect the files you cannot afford to lose."
      >
        Google Drive can hold your documents, photographs, identity records,
        financial information, work files and backups. Securing Drive means
        securing the Google Account behind it, controlling who can access your
        files and protecting the devices where those files are stored.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            Your Google Account is the key to your Drive.
          </strong>

          <p>
            Google says Drive encrypts files in transit and at rest. But
            encryption does not stop an account owner from accidentally
            sharing a sensitive document with the wrong person.
          </p>

          <Explain term="What is Google Drive?">
            Google Drive is Google's cloud storage service. You can store
            files and folders online and access them from supported devices.
          </Explain>

          <Explain term="What does Restricted mean?">
            Restricted sharing means only people who have been given access
            can open the file or folder.
          </Explain>

          <Explain term="What does Anyone with the link mean?">
            It means the file or folder can be accessed by anyone who has the
            link, subject to the sharing permissions you configure.
          </Explain>

          <Explain term="What is 2-Step Verification?">
            It adds another authentication step after your password, making
            it harder for someone who only knows your password to access your
            Google Account.
          </Explain>

          <Explain term="What happens when I make a file available offline?">
            Google says offline Drive files are stored on your device. That
            means the security of the device becomes part of the security of
            the file.
          </Explain>

          <Explain term="Does encryption make sharing safe?">
            No. Encryption protects the data while it is transmitted and
            stored, but you can still intentionally or accidentally give
            another person access to a file.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>GOOGLE DRIVE SECURITY</small>

          <h2>
            Secure the account, the files, the sharing and the devices.
          </h2>

          <p>
            Work through these checks one at a time. Start with your Google
            Account, then move into Drive permissions and the devices that
            access your files.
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
    <strong>Google Drive security is not a one-time task.</strong>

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