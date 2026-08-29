import { Hero, Card, Explain, Steps } from "@/components/ui";

 const facebookGuides = [
  {
    title: "Turn on two-factor authentication",
    summary:
      "Add another layer of protection so a stolen password is less likely to be enough to access your account.",
    steps: [
      <>Open Facebook and sign in normally.</>,
      <>Open <strong>Menu</strong>, then go to <strong>Settings & privacy</strong> and <strong>Settings</strong>.</>,
      <>Open <strong>Accounts Center</strong> if it is shown in your account settings.</>,
      <>Find <strong>Password and security</strong>.</>,
      <>Select <strong>Two-factor authentication</strong> and choose your Facebook account.</>,
      <>Choose an available <strong>authentication method</strong> and follow the instructions.</>,
      <>Complete the <strong>verification process</strong>.</>,
      <>Return to the <strong>two-factor authentication settings</strong> and confirm that your chosen method is active.</>,
    ],
    verify:
      "Your selected two-factor authentication method should be shown as enabled or active in your account security settings.",
  },

  {
    title: "Check who can see your posts",
    summary:
      "Control the audience for your future posts and review whether older posts are more public than you intended.",
    steps: [
      <>Open Facebook and go to <strong>Settings & privacy</strong>.</>,
      <>Open <strong>Settings</strong>.</>,
      <>Look for the <strong>Audience and visibility</strong> section.</>,
      <>Open the settings for <strong>Posts</strong>.</>,
      <>Review who can see your <strong>future posts</strong>.</>,
      <>Choose an <strong>audience</strong> that matches what you are comfortable sharing.</>,
      <>Review the available option for <strong>limiting the audience of older posts</strong> if you need it.</>,
      <>Before publishing something sensitive, check the <strong>audience selector</strong> on the post itself.</>,
    ],
    verify:
      "Before publishing a new post, confirm that the audience shown beside the post is the audience you intended.",
  },

  {
    title: "Review your personal information",
    summary:
      "Reduce unnecessary exposure of information such as your phone number, email address, birthday and other profile details.",
    steps: [
      <>Open your <strong>Facebook profile</strong>.</>,
      <>Review the information currently displayed on your profile.</>,
      <>Identify information that strangers do not need to see.</>,
      <>Use the available <strong>audience controls</strong> for individual profile details.</>,
      <>Review your <strong>contact information</strong> and remove or restrict information you no longer need to display.</>,
      <>Check the profile from a <strong>public-view</strong> or <strong>privacy-preview</strong> option when available.</>,
    ],
    verify:
      "View your profile as someone who is not your friend, where Facebook provides that option, and check what personal information remains visible.",
  },

  {
    title: "Control who can see your friends list",
    summary:
      "Your friends list can reveal relationships that scammers may use for impersonation or social engineering.",
    steps: [
      <>Open Facebook <strong>Settings & privacy</strong>.</>,
      <>Open <strong>Settings</strong>.</>,
      <>Find the <strong>audience or privacy settings</strong> related to how people find and contact you.</>,
      <>Locate the <strong>friends-list visibility setting</strong>.</>,
      <>Choose the <strong>audience</strong> you are comfortable with.</>,
      <>Review the setting again after saving the change.</>,
    ],
    verify:
      "Confirm that the selected audience matches the privacy level you intended for your friends list.",
  },

  {
    title: "Control tagging and timeline activity",
    summary:
      "Review how tags and other people's posts can appear on your profile.",
    steps: [
      <>Open Facebook <strong>Settings & privacy</strong>.</>,
      <>Open <strong>Settings</strong>.</>,
      <>Find the <strong>Profile and tagging</strong> settings.</>,
      <>Review who can <strong>post on your profile</strong>.</>,
      <>Review who can see <strong>posts you are tagged in</strong> on your profile.</>,
      <>Review the option for <strong>reviewing posts you are tagged in</strong> before they appear on your profile, where available.</>,
      <>Review <strong>tag-review settings</strong> and enable the controls that match your preference.</>,
    ],
    verify:
      "Check the Profile and tagging settings and confirm that the review controls you wanted are enabled.",
  },

  {
    title: "Check where your account is logged in",
    summary:
      "Review active sessions and investigate devices or locations you do not recognize.",
    steps: [
      <>Open Facebook <strong>Settings & privacy</strong>.</>,
      <>Open <strong>Settings</strong>.</>,
      <>Go to <strong>Accounts Center</strong> if it is available.</>,
      <>Open <strong>Password and security</strong>.</>,
      <>Find the section for <strong>where you are logged in</strong> or <strong>active sessions</strong>.</>,
      <>Review the listed <strong>devices and sessions</strong>.</>,
      <>If you recognize a session, leave it alone unless you want to sign out.</>,
      <>If you do not recognize a session, <strong>sign it out</strong> and investigate the account.</>,
    ],
    verify:
      "After signing out an unfamiliar session, return to the active-session list and confirm that it is no longer active.",
  },

  {
    title: "Review connected apps and websites",
    summary:
      "Third-party applications can have access to information from your Facebook account.",
    steps: [
      <>Open Facebook <strong>Settings & privacy</strong>.</>,
      <>Open <strong>Settings</strong>.</>,
      <>Look for the <strong>Apps and websites</strong> or <strong>connected-apps</strong> area.</>,
      <>Review applications and websites currently <strong>connected to your account</strong>.</>,
      <>Identify services you no longer use or do not recognize.</>,
      <>Remove <strong>access</strong> where appropriate.</>,
      <>Before removing access, consider whether you still use the service and whether it may affect your ability to sign in.</>,
    ],
    verify:
      "Return to the connected-app list and confirm that unnecessary or unwanted services no longer appear as connected.",
  },

  {
    title: "Review your recovery information",
    summary:
      "Make sure the email addresses and phone numbers associated with account recovery are still under your control.",
    steps: [
      <>Open your account settings and find the <strong>personal or account information</strong> section.</>,
      <>Review the <strong>email addresses</strong> associated with your account.</>,
      <>Review the <strong>phone numbers</strong> associated with your account.</>,
      <>Remove outdated <strong>contact information</strong> where appropriate.</>,
      <>Make sure important <strong>recovery methods</strong> belong to you and are still accessible.</>,
      <>Do not add a <strong>recovery method</strong> simply because someone contacting you tells you to.</>,
    ],
    verify:
      "Confirm that the recovery contact information belongs to you and that you can access it if Facebook requires verification.",
  },

  {
    title: "Review login and security alerts",
    summary:
      "Security notifications can help you notice unusual account activity sooner.",
    steps: [
      <>Open Facebook <strong>security settings</strong>.</>,
      <>Review the available <strong>login-alert</strong> or <strong>security-notification</strong> options.</>,
      <>Enable appropriate <strong>notifications</strong> where available.</>,
      <>Check recent <strong>security activity</strong> if Facebook provides it.</>,
      <>Investigate activity that you do not recognize.</>,
      <>If you find suspicious activity, stop treating it as a routine privacy setting and move to the <strong>recovery guidance</strong>.</>,
    ],
    verify:
      "Confirm that the security or login notification option you selected is active.",
  },
];

export default function FacebookSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR ACCOUNTS • FACEBOOK"
        title="Protect your Facebook account. Control your information."
      >
        Follow the steps below to strengthen account security, reduce
        unnecessary exposure and review who or what has access to your
        Facebook account.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Privacy and security are connected—but they are not the same.</strong>

          <p>
            Privacy settings help control who can see information about you.
            Security settings help protect who can access your account.
          </p>

          <p>
            Work through both. A private profile is not enough if someone else
            can still sign in to the account.
          </p>

          <Explain term="Why start with two-factor authentication?">
            A strong password is important, but adding another authentication
            factor can make account takeover more difficult when a password is
            exposed.
          </Explain>

          <Explain term="What should I never share?">
            Never give another person your Facebook password, one-time
            authentication code, recovery code or other account secret.
            Legitimate support should not require you to hand over these
            credentials.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>FACEBOOK SECURITY CHECKLIST</small>

          <h2>Work through these settings one at a time.</h2>

          <p>
            Open a section to see the practical steps. After making a change,
            use the verification point to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {facebookGuides.map((guide) => (
            <Card title={guide.title} key={guide.title}>
              {guide.summary}

              <Steps label="Click to see protection steps">
                <strong>Step-by-step</strong>

                <ol>
                  {guide.steps.map((step, index) => (
  <li key={index}>{step}</li>
))}
                </ol>

                <div className="result">
                  <strong>VERIFY</strong>

                  <p>{guide.verify}</p>
                </div>

                <p>
                  <strong>Important:</strong> Facebook may change the location
                  or wording of settings over time. If your screen looks
                  different, use Facebook's official settings and help
                  resources rather than following an instruction from an
                  unknown person.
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
    <strong>Facebook security is not a one-time task.</strong>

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