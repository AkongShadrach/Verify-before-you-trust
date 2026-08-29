import { Hero, Card, Steps, Explain } from "@/components/ui";

const whatsappGuides = [
  {
  title: "Turn on two-step verification",
  summary:
    "Add another layer of protection so a stolen verification code is less likely to be enough to access your WhatsApp account.",
  steps: [
    <>Open WhatsApp and go to <strong>Settings</strong>.</>,
    <>Open <strong>Account</strong> or the <strong>security section</strong> available on your version of WhatsApp.</>,
    <>Select <strong>Two-step verification</strong>.</>,
    <>Choose to <strong>enable two-step verification</strong>.</>,
    <>Create a <strong>PIN</strong> and follow the instructions shown by WhatsApp.</>,
    <>Add a <strong>recovery email</strong> if WhatsApp offers the option.</>,
    <>Complete the <strong>verification process</strong>.</>,
    <>Return to the setting and confirm that <strong>two-step verification is active</strong>.</>,
  ],
},

{
  title: "Check your linked devices",
  summary:
    "Review computers, browsers and other devices connected to your WhatsApp account and remove anything you do not recognize.",
  steps: [
    <>Open WhatsApp on your <strong>primary phone</strong>.</>,
    <>Open <strong>Linked devices</strong>.</>,
    <>Review every device currently <strong>connected to your account</strong>.</>,
    <>Check the <strong>device name</strong> and the <strong>last activity information</strong> shown.</>,
    <>If you recognize the device and still use it, no action may be necessary.</>,
    <>If you do not recognize a device, <strong>select it</strong>.</>,
    <>Choose <strong>Log out</strong>.</>,
    <>Check the <strong>Linked devices</strong> list again to confirm that the unfamiliar device has been removed.</>,
  ],
},

{
  title: "Review who can add you to groups",
  summary:
    "Reduce unwanted group invitations and avoid being added to groups you never intended to join.",
  steps: [
    <>Open WhatsApp.</>,
    <>Go to <strong>Settings</strong>.</>,
    <>Open <strong>Privacy</strong>.</>,
    <>Find the <strong>Groups privacy setting</strong>.</>,
    <>Review who is allowed to <strong>add you to groups</strong>.</>,
    <>Choose the option that gives you an appropriate level of <strong>control</strong>.</>,
    <>Review the setting again if your contacts or circumstances change.</>,
    <>If you are added to a suspicious group, do not interact with <strong>suspicious links</strong> or <strong>payment requests</strong>.</>,
  ],
},

{
  title: "Review your profile privacy",
  summary:
    "Control how much personal information is visible to other WhatsApp users.",
  steps: [
    <>Open WhatsApp and go to <strong>Settings</strong>.</>,
    <>Open <strong>Privacy</strong>.</>,
    <>Review who can see your <strong>profile photo</strong>.</>,
    <>Review who can see your <strong>About information</strong>.</>,
    <>Review who can see your <strong>last seen and online information</strong>.</>,
    <>Choose privacy settings appropriate for the information you share.</>,
    <>Avoid displaying <strong>unnecessary personal information</strong>.</>,
    <>Remember that privacy settings should be reviewed periodically.</>,
  ],
},

{
  title: "Review your Status privacy",
  summary:
    "Control who can see the photos, videos and other information you publish through WhatsApp Status.",
  steps: [
    <>Open WhatsApp.</>,
    <>Open the <strong>Updates</strong> or <strong>Status</strong> area.</>,
    <>Open the <strong>Status privacy</strong> option.</>,
    <>Review who can see your <strong>Status updates</strong>.</>,
    <>Choose the audience deliberately rather than automatically sharing everything with everyone.</>,
    <>Before posting, check whether the image or information reveals your <strong>location</strong>, <strong>routine</strong>, <strong>workplace</strong>, <strong>school</strong>, <strong>travel plans</strong> or other sensitive details.</>,
    <>Remember that people who can see your Status may still <strong>capture or share</strong> what they see.</>,
  ],
},

{
  title: "Protect WhatsApp with app lock",
  summary:
    "Add another barrier against someone opening WhatsApp when they have access to your device.",
  steps: [
    <>Open WhatsApp.</>,
    <>Go to <strong>Settings</strong>.</>,
    <>Open <strong>Privacy</strong>.</>,
    <>Look for <strong>App lock</strong> or the available <strong>device-lock option</strong>.</>,
    <>Enable the feature if it is available on your device.</>,
    <>Follow the instructions to use your device's <strong>biometric security</strong>, <strong>password</strong> or other supported authentication method.</>,
    <>Choose an appropriate <strong>automatic lock period</strong> where the option is available.</>,
    <>Test the lock after enabling it.</>,
  ],
},

{
  title: "Set up a passkey when available",
  summary:
    "A passkey can connect WhatsApp authentication to the security system already protecting your device.",
  steps: [
    <>Open WhatsApp and go to <strong>Settings</strong>.</>,
    <>Open <strong>Account</strong> or the <strong>security settings</strong> available on your version.</>,
    <>Look for <strong>Passkeys</strong>.</>,
    <>If the feature is available, choose the option to <strong>create or set up a passkey</strong>.</>,
    <>Follow the <strong>device authentication instructions</strong>.</>,
    <>Complete the setup using your device's supported security method.</>,
    <>Return to the <strong>passkey setting</strong> and confirm that it has been successfully added.</>,
    <>Never create a passkey or approve an authentication request because an <strong>unknown person</strong> told you to.</>,
  ],
},

{
  title: "Keep WhatsApp and your phone updated",
  summary:
    "Updates can contain security fixes, compatibility improvements and protection against known problems.",
  steps: [
    <>Open your device's <strong>legitimate app store</strong>.</>,
    <>Search for <strong>WhatsApp</strong>.</>,
    <>Check whether an <strong>update</strong> is available.</>,
    <>Install updates only through the <strong>legitimate app store</strong> or <strong>official WhatsApp distribution channel</strong>.</>,
    <>Do not install a WhatsApp update from an <strong>unsolicited message</strong>, <strong>unknown website</strong> or <strong>suspicious APK</strong>.</>,
    <>Also check that your phone's <strong>operating system</strong> is receiving legitimate security updates.</>,
    <>After updating, open WhatsApp normally and confirm that your <strong>account and conversations</strong> are still accessible.</>,
  ],
},

{
  title: "Review suspicious messages and contacts",
  summary:
    "Treat unexpected requests for money, codes, personal information or urgent action as something to verify before responding.",
  steps: [
    <>Stop before replying to an <strong>unexpected request</strong>.</>,
    <>Check who actually sent the message.</>,
    <>Be cautious if the person claims to be a <strong>friend</strong>, <strong>family member</strong>, <strong>company representative</strong> or <strong>public figure</strong>.</>,
    <>Do not share <strong>OTPs</strong>, <strong>verification codes</strong>, <strong>PINs</strong>, <strong>passwords</strong> or <strong>recovery information</strong>.</>,
    <>Do not open <strong>suspicious links</strong> simply because the sender appears familiar.</>,
    <>Verify important requests through a <strong>trusted channel</strong> you already know.</>,
    <>If the account appears suspicious, <strong>block</strong> or <strong>report</strong> it using WhatsApp's available controls.</>,
    <>Keep evidence such as <strong>screenshots</strong> if the situation may need to be reported.</>,
  ],
},

{
  title: "Protect sensitive conversations",
  summary:
    "Use WhatsApp's available privacy features when particular conversations require additional protection.",
  steps: [
    <>Identify conversations containing information that would cause harm if exposed.</>,
    <>Open the <strong>relevant conversation</strong>.</>,
    <>Check whether <strong>Chat Lock</strong> is available on your version of WhatsApp.</>,
    <>Enable the feature if appropriate.</>,
    <>Follow the instructions to create or use the required <strong>authentication</strong> or <strong>secret code</strong>.</>,
    <>Check how <strong>notifications</strong> for protected chats are displayed.</>,
    <>Do not assume <strong>Chat Lock</strong> protects the entire WhatsApp account.</>,
    <>Continue protecting the <strong>phone</strong>, <strong>WhatsApp account</strong> and <strong>linked devices</strong> separately.</>,
  ],
},

{
  title: "Review your account after suspicious activity",
  summary:
    "If something unusual has happened, stop normal activity and check your account before continuing.",
  steps: [
    <>Do not send <strong>money</strong> or <strong>sensitive information</strong> while you are investigating.</>,
    <>Check your <strong>Linked devices</strong>.</>,
    <>Review your <strong>two-step verification</strong> settings.</>,
    <>Check whether your <strong>account</strong> or <strong>recovery information</strong> has changed unexpectedly.</>,
    <>Look for messages or activity you did not initiate.</>,
    <>Secure your <strong>phone</strong> if someone else may have accessed it.</>,
    <>Use WhatsApp's <strong>official account-recovery guidance</strong> if you believe the account has been compromised.</>,
    <>If the problem involves another account or financial service, <strong>secure that service separately</strong> as well.</>,
  ],
},
];

export default function WhatsAppSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR ACCOUNT • WHATSAPP"
        title="Secure your WhatsApp before someone else does."
      >
        Work through these settings one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with account access.</strong>

          <p>
            Your WhatsApp account can contain conversations, contacts,
            photographs, documents and other personal information. Protect the
            account itself before worrying about individual messages.
          </p>

          <p>
            Never give another person your WhatsApp verification code,
            two-step verification PIN, password or other authentication secret
            because they claim to be support, a friend, a family member or
            another trusted person.
          </p>

          <Explain term="What should I do if someone asks for my WhatsApp code?">
            Stop immediately. Do not share the code. Verify the request through
            a trusted channel and review your linked devices and security
            settings if you believe someone may be attempting to access your
            account.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WHATSAPP SECURITY</small>

          <h2>Work through these settings one at a time.</h2>

          <p>
            Open a section to see the practical steps. You do not need to
            change every setting at once. Start with the protections that would
            have the greatest impact on your account.
          </p>
        </div>

        <div className="grid">
          {whatsappGuides.map((guide) => (
            <Card title={guide.title} key={guide.title}>
              {guide.summary}

              <Steps>
                <strong>Step-by-step</strong>

                <ol>
  {guide.steps.map((step, index) => (
    <li key={index}>{step}</li>
  ))}
</ol>

                <p>
                  <strong>VERIFY:</strong> After making the change, return to
                  the relevant WhatsApp setting and confirm that the protection
                  is actually active.
                </p>
              </Steps>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Never hand over your account to someone offering help.</strong>

          <p>
            No legitimate helper should need your WhatsApp verification code,
            two-step verification PIN, password or other authentication secret.
            If someone asks for one, stop and verify who you are dealing with.
          </p>

          <p>
            If you believe your WhatsApp account has already been compromised,
            stop making unnecessary changes and use the official account
            recovery process.
          </p>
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
    <strong>Whatsapp security is not a one-time task.</strong>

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