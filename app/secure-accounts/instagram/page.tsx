import Link from "next/link";
import { Hero, Explain, Steps, BackToSecureAccounts } from "@/components/ui";

const instagramChecks = [
  {
    title: "Turn on two-factor authentication",
    summary:
      "Add another layer of protection so a stolen password is less likely to be enough to access your Instagram account.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Tap the <strong>menu button (☰)</strong>.</>,
      <>Open <strong>Accounts Center</strong>.</>,
      <>Open <strong>Password and security</strong>.</>,
      <>Select <strong>Two-factor authentication</strong>.</>,
      <>Choose your <strong>Instagram account</strong>.</>,
      <>Select an available authentication method and follow the instructions.</>,
      <>Complete the verification process and save any legitimate backup or recovery information that Instagram provides.</>,
    ],
    verify:
      "Return to the two-factor authentication settings and confirm that it shows as enabled for your Instagram account.",
  },

  {
    title: "Check where your Instagram is logged in",
    summary:
      "Review the devices and sessions that currently have access to your account.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Tap the <strong>menu button (☰)</strong>.</>,
      <>Open <strong>Accounts Center</strong>.</>,
      <>Open <strong>Password and security</strong>.</>,
      <>Look for the section showing where you are logged in or your active sessions.</>,
      <>Select your <strong>Instagram account</strong> if more than one account is listed.</>,
      <>Review the devices, locations or sessions shown.</>,
      <>If you see a device or session you do not recognize, investigate it before trusting it.</>,
      <>Sign out of an unfamiliar session if you are confident that it is not yours.</>,
    ],
    verify:
      "Check the active-session list again and make sure the devices that remain are ones you recognize and control.",
  },

  {
    title: "Turn on login or security alerts",
    summary:
      "Security notifications can help you notice unusual activity sooner.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Tap the <strong>menu button (☰)</strong>.</>,
      <>Open <strong>Accounts Center</strong>.</>,
      <>Open <strong>Password and security</strong>.</>,
      <>Look for <strong>security alerts</strong>, <strong>login alerts</strong> or recent security activity.</>,
      <>Review the available notification options.</>,
      <>Enable the appropriate alerts for your account.</>,
    ],
    verify:
      "Confirm that the relevant security notification option is enabled.",
  },

  {
    title: "Review your recovery information",
    summary:
      "Make sure the email address and phone number used to recover your account are still under your control.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Open the <strong>menu (☰)</strong>.</>,
      <>Go to <strong>Accounts Center</strong>.</>,
      <>Review your <strong>personal details</strong> or contact information.</>,
      <>Check the <strong>email address</strong> associated with your account.</>,
      <>Check the <strong>phone number</strong> associated with your account.</>,
      <>Remove or replace recovery information you no longer control.</>,
      <>Make sure you can actually access the email address and phone number you keep.</>,
    ],
    verify:
      "Confirm that every recovery method belongs to you and that you can access it right now.",
  },

  {
    title: "Use a strong, unique password",
    summary:
      "Your Instagram password should not be reused on another important account.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Open the <strong>menu (☰)</strong>.</>,
      <>Go to <strong>Accounts Center</strong>.</>,
      <>Open <strong>Password and security</strong>.</>,
      <>Choose the option to <strong>change your password</strong>.</>,
      <>Create a strong password that you do not use anywhere else.</>,
      <>Store the password securely, preferably in a reputable password manager.</>,
      <>Do not share the password with anyone claiming to be <strong>Instagram support</strong>.</>,
    ],
    verify:
      "Confirm that the password has been changed successfully and that you can sign in normally using the new password.",
  },

  {
    title: "Make your account private if appropriate",
    summary:
      "A private account gives you more control over who can see your posts and follow you.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Tap the <strong>menu button (☰)</strong>.</>,
      <>Open <strong>Settings and activity</strong> or the relevant privacy settings.</>,
      <>Open <strong>Account privacy</strong>.</>,
      <>Review whether your account is currently public or private.</>,
      <>If a private account is appropriate for you, turn on <strong>Private account</strong>.</>,
      <>Review your followers and remove accounts you no longer want following you.</>,
    ],
    verify:
      "Check the account privacy setting and confirm that it matches the level of visibility you actually want.",
  },

  {
    title: "Control who can message you",
    summary:
      "Reduce unwanted contact and make it harder for suspicious accounts to reach you through messages.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Tap the <strong>menu button (☰)</strong>.</>,
      <>Open <strong>Settings and activity</strong>.</>,
      <>Look for <strong>Messages and story replies</strong> or the messaging controls available on your account.</>,
      <>Review who can send you message requests.</>,
      <>Review controls for people you do not follow.</>,
      <>Choose the settings that match the level of contact you are comfortable receiving.</>,
    ],
    verify:
      "Review the messaging controls and make sure unwanted or unfamiliar accounts cannot contact you more easily than you intended.",
  },

  {
    title: "Control tags and mentions",
    summary:
      "Reduce the chance of unwanted posts, tags or mentions appearing around your account.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Tap the <strong>menu button (☰)</strong>.</>,
      <>Open <strong>Settings and activity</strong>.</>,
      <>Find <strong>Tags and mentions</strong>.</>,
      <>Review who can tag you.</>,
      <>Review who can mention you.</>,
      <>Choose the most appropriate options for your account.</>,
      <>If available, enable manual approval for tags so you can review them before they appear on your profile.</>,
    ],
    verify:
      "Confirm that your tag and mention settings match who you actually want interacting with your profile.",
  },

  {
    title: "Review connected apps and websites",
    summary:
      "Third-party services connected to Instagram may have access to account information or functions.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Tap the <strong>menu button (☰)</strong>.</>,
      <>Open <strong>Accounts Center</strong> or the relevant security/privacy settings.</>,
      <>Look for <strong>Apps and websites</strong>, connected apps or a similar option.</>,
      <>Review the services that currently have access.</>,
      <>Identify anything you no longer use or do not recognize.</>,
      <>Remove access where appropriate.</>,
      <>Be especially careful with services you do not remember authorizing.</>,
    ],
    verify:
      "After removing unnecessary access, review the connected-services list again and confirm that only services you recognize remain.",
  },

  {
    title: "Review your security information",
    summary:
      "Regularly checking recent security activity can help you notice changes that you did not make.",
    steps: [
      <>Open <strong>Instagram</strong> and go to your <strong>profile</strong>.</>,
      <>Open the <strong>menu (☰)</strong>.</>,
      <>Go to <strong>Accounts Center</strong>.</>,
      <>Open <strong>Password and security</strong>.</>,
      <>Review recent security activity or security information available for your account.</>,
      <>Look for password changes, login activity or other changes you do not recognize.</>,
      <>If something looks suspicious, stop making ordinary settings changes and treat the account as potentially compromised.</>,
    ],
    verify:
      "You should be able to recognize the important recent security activity associated with your account.",
  },
];
export default function InstagramSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR INSTAGRAM"
        title="Secure your Instagram"
      >
        Work through these settings one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Instagram security is something you should review regularly.</strong>

          <p>
            Your Instagram account can contain personal information,
            conversations, photographs, connections and other information that
            you may not want strangers to access.
          </p>

          <p>
            Work through the settings below in a calm, deliberate way. You do
            not have to change everything at once.
          </p>

          <Explain term="What should I never share?">
            Never give anyone your Instagram password, one-time password,
            authentication code, recovery code or other security secret.
            Someone claiming to be Instagram support should not need these
            secrets from you.
          </Explain>

          <Explain term="What if I find a login I do not recognize?">
            Stop before making unnecessary changes. Preserve the relevant
            information, secure the account through trusted settings and treat
            the situation as a possible account compromise if you cannot
            explain the activity.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>INSTAGRAM SECURITY CHECKLIST</small>

          <h2>Work through these settings one at a time.</h2>

          <p>
            Open each section to see the practical steps. After making a
            change, use the verification point to confirm that the protection
            is actually active.
          </p>
        </div>

        <div className="grid">
          {instagramChecks.map((check) => (
            <article className="card" key={check.title}>
              <h3>{check.title}</h3>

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
            </article>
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
    <strong>Instagram security is not a one-time task.</strong>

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