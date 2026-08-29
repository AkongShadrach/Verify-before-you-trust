import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const guides = [
  {
    title: "Protect your Apple Account password",
    summary:
      "Your Apple Account controls access to iCloud and other Apple services. A strong, unique password is the foundation of your iCloud security.",
    steps: [
      <>
        Open your <strong>Apple Account</strong> settings.
      </>,
      <>
        Use a strong and unique password.
      </>,
      <>
        Never reuse your Apple Account password on another website.
      </>,
      <>
        Never share your password with another person.
      </>,
      <>
        Be suspicious of messages asking you to confirm your Apple Account
        password through an unfamiliar link.
      </>,
    ],
    verify:
      "Confirm that your Apple Account password is unique and known only to you.",
  },

  {
    title: "Turn on two-factor authentication",
    summary:
      "Two-factor authentication helps prevent someone who knows your Apple Account password from signing in without access to a trusted device or trusted phone number.",
    steps: [
      <>
        Open <strong>Settings</strong> on your iPhone or iPad.
      </>,
      <>
        Tap your <strong>Apple Account</strong>.
      </>,
      <>
        Open <strong>Sign-In & Security</strong>.
      </>,
      <>
        Confirm that <strong>Two-Factor Authentication</strong> is enabled.
      </>,
      <>
        Review the trusted phone numbers associated with your account.
      </>,
    ],
    verify:
      "Confirm that two-factor authentication is enabled and that your trusted phone number is still under your control.",
  },

  {
    title: "Review trusted devices",
    summary:
      "Trusted Apple devices can be used to help verify your identity. A device you no longer control should not remain trusted.",
    steps: [
      <>
        Open your <strong>Apple Account</strong> settings.
      </>,
      <>
        Scroll through the list of devices associated with your account.
      </>,
      <>
        Identify devices you no longer own or recognize.
      </>,
      <>
        Select an unwanted device.
      </>,
      <>
        Remove it from your account when appropriate.
      </>,
      <>
        Investigate unfamiliar devices instead of ignoring them.
      </>,
    ],
    verify:
      "Every trusted device should be one you recognize and still control.",
  },

  {
    title: "Protect your trusted phone numbers",
    summary:
      "Trusted phone numbers can receive verification codes and help verify your identity. Losing control of one can therefore affect account security.",
    steps: [
      <>
        Open <strong>Apple Account → Sign-In & Security</strong>.
      </>,
      <>
        Review your <strong>trusted phone numbers</strong>.
      </>,
      <>
        Remove numbers you no longer control.
      </>,
      <>
        Keep your primary number protected by your mobile network provider.
      </>,
      <>
        If your SIM is lost or stolen, contact your network provider
        immediately.
      </>,
    ],
    verify:
      "Confirm that every trusted phone number belongs to you or is intentionally maintained as a recovery method.",
  },

  {
    title: "Set up an account recovery contact",
    summary:
      "Apple allows users to designate a trusted recovery contact who can help them regain access if they become locked out of their account.",
    steps: [
      <>
        Open <strong>Settings → Apple Account → Sign-In & Security</strong>.
      </>,
      <>
        Look for <strong>Account Recovery</strong>.
      </>,
      <>
        Select <strong>Add Recovery Contact</strong> where available.
      </>,
      <>
        Choose someone you genuinely trust.
      </>,
      <>
        Explain to the person what the recovery arrangement means.
      </>,
      <>
        Keep the recovery contact updated if circumstances change.
      </>,
    ],
    verify:
      "Confirm that your recovery contact is someone you would genuinely trust to help with account recovery.",
  },

  {
    title: "Understand the Recovery Key",
    summary:
      "Apple provides an optional Recovery Key that can strengthen account recovery, but losing both the key and access to your trusted devices can create a serious recovery problem.",
    steps: [
      <>
        Review <strong>Apple Account → Sign-In & Security → Recovery
        Key</strong>.
      </>,
      <>
        Understand what enabling a Recovery Key changes before turning it on.
      </>,
      <>
        Generate the key only when you have a secure plan for protecting it.
      </>,
      <>
        Store the Recovery Key somewhere physically secure.
      </>,
      <>
        Never send the Recovery Key to another person.
      </>,
      <>
        Do not keep your only copy on the same device you could lose.
      </>,
    ],
    verify:
      "Before relying on a Recovery Key, confirm that you can retrieve it during an emergency without exposing it.",
  },

  {
    title: "Consider Advanced Data Protection",
    summary:
      "Advanced Data Protection for iCloud provides end-to-end encryption for additional categories of iCloud data. It is an advanced option that requires a stronger recovery plan.",
    steps: [
      <>
        Make sure your Apple devices meet Apple's current software
        requirements.
      </>,
      <>
        Confirm that <strong>two-factor authentication</strong> is enabled.
      </>,
      <>
        Review your available <strong>account recovery options</strong>.
      </>,
      <>
        Open <strong>iCloud → Advanced Data Protection</strong>.
      </>,
      <>
        Read Apple's warnings and requirements before enabling it.
      </>,
      <>
        Choose a recovery contact or recovery key when required.
      </>,
    ],
    verify:
      "Do not enable Advanced Data Protection until you understand and have secured your recovery method.",
  },

  {
    title: "Understand what Advanced Data Protection changes",
    summary:
      "Advanced Data Protection increases protection for many iCloud categories, but it also means Apple cannot decrypt certain protected data for you.",
    steps: [
      <>
        Review which iCloud data categories receive end-to-end encryption.
      </>,
      <>
        Understand which categories remain protected differently.
      </>,
      <>
        Make sure your recovery arrangements are current.
      </>,
      <>
        Keep your trusted devices secure.
      </>,
      <>
        Do not enable the feature simply because someone online says you
        should.
      </>,
    ],
    verify:
      "Confirm that you understand the recovery consequences before enabling stronger end-to-end protection.",
  },

  {
    title: "Review iCloud Drive sharing",
    summary:
      "iCloud Drive files can be shared with other people. Review who has access to sensitive documents and folders.",
    steps: [
      <>
        Open the <strong>Files</strong> app or iCloud Drive.
      </>,
      <>
        Locate a shared file or folder.
      </>,
      <>
        Open its <strong>sharing options</strong>.
      </>,
      <>
        Review who currently has access.
      </>,
      <>
        Remove people who no longer need access.
      </>,
      <>
        Stop sharing files that no longer need to be shared.
      </>,
    ],
    verify:
      "Every person with access to an important iCloud Drive file should have a current reason to access it.",
  },

  {
    title: "Be careful with shared links",
    summary:
      "A shared iCloud file can remain accessible to people who received the link or invitation until sharing is changed.",
    steps: [
      <>
        Review the sharing settings of sensitive files.
      </>,
      <>
        Check who can access the file.
      </>,
      <>
        Review whether invited people can make changes.
      </>,
      <>
        Remove access when the project or purpose ends.
      </>,
      <>
        Avoid sharing sensitive documents through uncontrolled public links.
      </>,
    ],
    verify:
      "Confirm that a sensitive file is shared only with the people you intentionally selected.",
  },

  {
    title: "Use the right sharing permission",
    summary:
      "Do not give editing access when someone only needs to view a document.",
    steps: [
      <>
        Open the file's <strong>sharing settings</strong>.
      </>,
      <>
        Review each person's permission.
      </>,
      <>
        Give <strong>view-only</strong> access when editing is unnecessary.
      </>,
      <>
        Give editing access only when collaboration genuinely requires it.
      </>,
      <>
        Remove access after collaboration ends.
      </>,
    ],
    verify:
      "Every collaborator should have the minimum access required for the task.",
  },

  {
    title: "Protect sensitive iCloud data",
    summary:
      "iCloud can contain photographs, documents, backups, contacts, messages and other information that may reveal a great deal about you.",
    steps: [
      <>
        Identify your most sensitive iCloud data.
      </>,
      <>
        Review which devices can access it.
      </>,
      <>
        Review sharing permissions.
      </>,
      <>
        Avoid unnecessarily storing highly sensitive information on devices
        you do not fully control.
      </>,
      <>
        Use appropriate Apple security features for the sensitivity of your
        data.
      </>,
    ],
    verify:
      "Know which information in iCloud would cause the greatest harm if another person gained access to it.",
  },

  {
    title: "Protect your iPhone or iPad",
    summary:
      "A secure iCloud account can still be exposed through an unlocked or compromised Apple device.",
    steps: [
      <>
        Use a strong <strong>device passcode</strong>.
      </>,
      <>
        Keep iOS or iPadOS updated.
      </>,
      <>
        Use <strong>Face ID or Touch ID</strong> where supported.
      </>,
      <>
        Do not allow unknown people to register biometric access on your
        device.
      </>,
      <>
        Keep <strong>Find My</strong> enabled where appropriate.
      </>,
    ],
    verify:
      "Confirm that another person cannot simply pick up your unlocked device and access your iCloud information.",
  },

  {
    title: "Protect your Mac",
    summary:
      "A Mac signed in to iCloud can provide access to important files and account data.",
    steps: [
      <>
        Use a strong <strong>Mac login password</strong>.
      </>,
      <>
        Enable available biometric authentication such as
        <strong> Touch ID</strong>.
      </>,
      <>
        Keep macOS updated.
      </>,
      <>
        Enable <strong>Find My Mac</strong> where appropriate.
      </>,
      <>
        Do not leave your Mac unlocked in public or shared spaces.
      </>,
    ],
    verify:
      "Confirm that your Mac requires authentication before another person can access your iCloud data.",
  },

  {
    title: "Keep Find My enabled",
    summary:
      "Find My can help locate, lock or erase supported Apple devices if they are lost or stolen.",
    steps: [
      <>
        Open <strong>Settings → Apple Account → Find My</strong>.
      </>,
      <>
        Confirm that <strong>Find My iPhone</strong> or the appropriate device
        option is enabled.
      </>,
      <>
        Review available network and location options.
      </>,
      <>
        Make sure the feature remains enabled on your important Apple devices.
      </>,
    ],
    verify:
      "Confirm that your important Apple devices appear in Find My before you actually need the feature.",
  },

  {
    title: "Be careful with Apple Account phishing",
    summary:
      "Scammers frequently imitate Apple security alerts and create fake sign-in pages designed to steal Apple Account credentials.",
    steps: [
      <>
        Be suspicious of messages claiming your Apple Account is
        <strong> locked or about to be deleted</strong>.
      </>,
      <>
        Do not sign in through an unexpected link.
      </>,
      <>
        Check the actual website address before entering credentials.
      </>,
      <>
        Open Apple settings or Apple's official website yourself when
        checking account status.
      </>,
      <>
        Never give a verification code to a caller who unexpectedly asks for
        it.
      </>,
    ],
    verify:
      "Verify the alert independently before entering your Apple Account password or verification code.",
  },

  {
    title: "Do not share Apple verification codes",
    summary:
      "A verification code can help someone complete a sign-in or account action. Treat unexpected codes as a warning.",
    steps: [
      <>
        Never tell another person a verification code that appears on your
        trusted device.
      </>,
      <>
        If you did not initiate the sign-in, stop.
      </>,
      <>
        Review your Apple Account security activity.
      </>,
      <>
        Change your password if you believe someone has obtained it.
      </>,
      <>
        Contact Apple through an official support route when necessary.
      </>,
    ],
    verify:
      "An unexpected verification code should make you investigate, not give the code to the person requesting it.",
  },

  {
    title: "If your iPhone or iPad is stolen",
    summary:
      "A stolen Apple device can expose iCloud data if the attacker gains access to the device or account.",
    steps: [
      <>
        Use <strong>Find My</strong> from another trusted Apple device or
        Apple's official service.
      </>,
      <>
        Mark the device as <strong>Lost</strong> where appropriate.
      </>,
      <>
        Do not attempt to recover the device yourself if doing so would put
        you in danger.
      </>,
      <>
        Contact your mobile network provider if the SIM is involved.
      </>,
      <>
        Review your Apple Account's trusted devices.
      </>,
      <>
        Remove the stolen device from your account when appropriate and
        follow Apple's current guidance.
      </>,
    ],
    verify:
      "Confirm that the stolen device is secured through Find My and that your Apple Account remains under your control.",
  },

  {
    title: "If your Apple Account may be compromised",
    summary:
      "A compromised Apple Account can affect iCloud Drive, photos, backups, contacts and other Apple services at once.",
    steps: [
      <>
        Move to a <strong>trusted Apple device</strong>.
      </>,
      <>
        Change your Apple Account password.
      </>,
      <>
        Review <strong>trusted devices</strong>.
      </>,
      <>
        Review trusted phone numbers.
      </>,
      <>
        Check recent account-security activity.
      </>,
      <>
        Review recovery settings.
      </>,
      <>
        Check iCloud Drive sharing and other sensitive data-access settings.
      </>,
      <>
        Secure other accounts if your Apple Account contained their recovery
        information.
      </>,
    ],
    verify:
      "Do not stop after changing the password. Review devices, recovery methods and sensitive iCloud data.",
  },
];

export default function ICloudSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR ICLOUD"
        title="Protect the cloud that follows you across your Apple devices."
      >
        iCloud can hold photographs, documents, backups, contacts and other
        personal information. Protect the Apple Account behind iCloud, secure
        your trusted devices and review who can access your shared files.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            iCloud security starts with your Apple Account.
          </strong>

          <p>
            Your Apple Account controls access to iCloud and other Apple
            services. Strong authentication, trusted devices and a reliable
            recovery plan are therefore essential.
          </p>

          <Explain term="What is a trusted device?">
            A trusted device is an Apple device that Apple recognizes as
            belonging to you and can use as part of account verification.
          </Explain>

          <Explain term="What is a trusted phone number?">
            A trusted phone number is a number Apple can use to help verify
            your identity, including sending verification codes.
          </Explain>

          <Explain term="What is a Recovery Contact?">
            A Recovery Contact is a trusted person who can help you regain
            access to your Apple Account if you become locked out.
          </Explain>

          <Explain term="What is a Recovery Key?">
            A Recovery Key is an optional security credential that can help
            with account recovery. It must be stored safely because losing
            both the key and your normal trusted access can make recovery much
            harder.
          </Explain>

          <Explain term="What is Advanced Data Protection?">
            Advanced Data Protection is an optional iCloud security feature
            that enables end-to-end encryption for additional categories of
            iCloud data. Because Apple cannot decrypt certain protected data,
            your recovery arrangements become especially important.
          </Explain>

          <Explain term="Does Advanced Data Protection protect everything in iCloud?">
            No. It expands end-to-end encryption to additional categories,
            but not every type of iCloud data is protected in exactly the same
            way. Review Apple's current list before enabling it.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>ICLOUD SECURITY</small>

          <h2>
            Secure the account, the devices, the recovery methods and the
            files.
          </h2>

          <p>
            Work through these checks one at a time. Strong iCloud security
            depends on both your Apple Account and the physical devices that
            access it.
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
    <strong>iCloud security is not a one-time task.</strong>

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