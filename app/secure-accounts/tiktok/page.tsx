import { Hero, Card, Explain, Steps } from "@/components/ui";

export default function SecureTikTok() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR TIKTOK"
        title="Secure your TikTok"
      >
        Work through these settings one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section">
        <div className="section-heading">
          <small>TIKTOK ACCOUNT SECURITY</small>

          <h2>Protect your account before something goes wrong.</h2>

          <p>
            Your TikTok account can contain personal information, messages,
            videos, contacts and other account activity. A few important
            security and privacy checks can make unauthorized access harder.
          </p>
        </div>

        <div className="grid">
          <Card title="Turn on two-step verification">
            Add another layer of protection so a stolen password is less likely
            to be enough to access your account.

            <Steps>
              <ol>
                <li>Open TikTok and sign in normally.</li>
                <li>
                  Tap <strong>Profile</strong> at the bottom of the screen.
                </li>
                <li>
                  Tap the <strong>Menu ☰</strong> button at the top.
                </li>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Look for <strong>Security & permissions</strong>.
                </li>
                <li>
                  Open the available <strong>2-step verification</strong>{" "}
                  options.
                </li>
                <li>
                  Choose the verification methods TikTok makes available to
                  you and complete the setup.
                </li>
                <li>
                  Sign out and verify that the additional verification is
                  requested when appropriate.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Do not assume two-step verification is
                active simply because you started the setup. Confirm that the
                security setting shows as enabled.
              </p>
            </Steps>
          </Card>

          <Card title="Review devices using your account">
            Check the phones and other devices that are currently signed in or
            have recently accessed your TikTok account.

            <Steps>
              <ol>
                <li>Open TikTok and go to your profile.</li>
                <li>Tap the <strong>Menu ☰</strong> button.</li>
                <li>Open <strong>Settings and privacy</strong>.</li>
                <li>
                  Go to the account's security or device-management area.
                </li>
                <li>
                  Review the devices listed as having access to your account.
                </li>
                <li>
                  Investigate any device you do not recognize.
                </li>
                <li>
                  Remove unfamiliar access where TikTok gives you that option.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> If you find a device you do not
                recognize, do not ignore it. Change your password and review
                your other security settings.
              </p>
            </Steps>
          </Card>

          <Card title="Review your security alerts">
            Security alerts can help you notice unusual or suspicious activity
            affecting your account.

            <Steps>
              <ol>
                <li>Open TikTok and tap <strong>Profile</strong>.</li>
                <li>Tap the <strong>Menu ☰</strong> button.</li>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Open <strong>Security & permissions</strong>.
                </li>
                <li>
                  Select <strong>Security alerts</strong>.
                </li>
                <li>
                  Review recent alerts and investigate anything you do not
                  recognize.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> An unexpected security alert should
                not be dismissed automatically. Check what happened before
                continuing to use the account normally.
              </p>
            </Steps>
          </Card>

          <Card title="Use a strong, unique password">
            Your TikTok password should not be reused on other important
            accounts.

            <Steps>
              <ol>
                <li>Open TikTok and go to your profile.</li>
                <li>Open the <strong>Menu ☰</strong>.</li>
                <li>
                  Go to <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Open <strong>Account</strong> and then the password option.
                </li>
                <li>
                  Create a strong password that you do not use elsewhere.
                </li>
                <li>
                  Save it securely, preferably in a reputable password
                  manager.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Never give your TikTok password to
                someone claiming to be TikTok support.
              </p>
            </Steps>
          </Card>

          <Card title="Control who can see your content">
            Review whether your account and posts are being shared with a
            wider audience than you intended.

            <Steps>
              <ol>
                <li>Open TikTok and go to your profile.</li>
                <li>Tap the <strong>Menu ☰</strong> button.</li>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Open the <strong>Privacy</strong> section.
                </li>
                <li>
                  Review whether your account is public or private.
                </li>
                <li>
                  Review the audience options available for your posts and
                  other content.
                </li>
                <li>
                  Choose settings that match how much you actually want to
                  share.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Check your profile from a
                perspective that represents someone who does not already have
                access to your account.
              </p>
            </Steps>
          </Card>

          <Card title="Review direct-message and interaction settings">
            Reduce unwanted contact and limit how other users can interact
            with your account.

            <Steps>
              <ol>
                <li>Open TikTok and go to your profile.</li>
                <li>Tap the <strong>Menu ☰</strong> button.</li>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Open the <strong>Privacy</strong> section.
                </li>
                <li>
                  Review your direct-message settings.
                </li>
                <li>
                  Review who can comment, mention or otherwise interact with
                  your content where those controls are available.
                </li>
                <li>
                  Choose the least-exposing setting that still works for you.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Do not accept unexpected messages,
                links or requests simply because they appear inside TikTok.
              </p>
            </Steps>
          </Card>

          <Card title="Review connected applications">
            Third-party services connected to TikTok may have access to
            information from your account.

            <Steps>
              <ol>
                <li>Open TikTok and go to your profile.</li>
                <li>Tap the <strong>Menu ☰</strong> button.</li>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Look for the section covering connected or third-party
                  applications.
                </li>
                <li>
                  Review every application that currently has access.
                </li>
                <li>
                  Remove applications you no longer use or do not recognize.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> If you cannot identify why an
                application has access, investigate it before leaving the
                connection active.
              </p>
            </Steps>
          </Card>

          <Card title="Protect your recovery information">
            Your email address and phone number can be important to recovering
            access to your account.

            <Steps>
              <ol>
                <li>Open TikTok and go to your profile.</li>
                <li>Tap the <strong>Menu ☰</strong> button.</li>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Review the email address and phone number associated with the
                  account.
                </li>
                <li>
                  Make sure you still control every recovery method listed.
                </li>
                <li>
                  Remove or update recovery information you no longer control.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Never allow another person to add
                their email address or phone number to your account as a
                supposed "recovery" method.
              </p>
            </Steps>
          </Card>

          <Card title="Watch for phishing and fake TikTok support">
            Attackers may pretend to be TikTok support and ask for passwords,
            verification codes or other sensitive information.

            <Steps>
              <ol>
                <li>
                  Treat unexpected messages asking for login information as
                  suspicious.
                </li>
                <li>
                  Do not give anyone your password or verification codes.
                </li>
                <li>
                  Do not enter your TikTok credentials into a suspicious
                  website.
                </li>
                <li>
                  Verify links before opening them.
                </li>
                <li>
                  Be especially cautious of offers promising free followers,
                  likes, coins or other rewards.
                </li>
                <li>
                  If something looks suspicious, use TikTok's official
                  reporting or support process instead.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> After making the change, return to
                  the relevant Tiktok setting and confirm that the protection
                  is actually active.
              </p>
            </Steps>
          </Card>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Before you finish, check the important settings again.</strong>

          <p>
            Security is not just about turning something on. Confirm that the
            settings you changed are actually active and that the recovery
            information and connected devices still belong to you.
          </p>

          <Explain term="What should I never share?">
            Never give anyone your password, verification code, PIN, recovery
            code or other confidential account credentials. Someone claiming
            to be support does not automatically make the request legitimate.
          </Explain>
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
    <strong>Tiktok security is not a one-time task.</strong>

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