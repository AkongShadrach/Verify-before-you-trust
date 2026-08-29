import { Hero, Card, Explain, Steps } from "@/components/ui";

export default function SecureX() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR X ACCOUNT"
        title="Secure your X"
      >
        Work through these settings one at a time. After making a change,
        verify that the protection is actually active.
      </Hero>

      <section className="section">
        <div className="section-heading">
          <small>X ACCOUNT SECURITY</small>

          <h2>Protect your account before something goes wrong.</h2>

          <p>
            Your X account can contain personal information, messages,
            contacts and other activity. Review the important security
            settings regularly and do not wait until something looks wrong.
          </p>
        </div>

        <div className="grid">
          <Card title="Turn on two-factor authentication">
            Add another layer of protection so a stolen password is less
            likely to be enough to access your account.

            <Steps>
              <ol>
                <li>
                  Open X and sign in to your account.
                </li>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Open <strong>Security and account access</strong>.
                </li>
                <li>
                  Select <strong>Security</strong>.
                </li>
                <li>
                  Open <strong>Two-factor authentication</strong>.
                </li>
                <li>
                  Choose an available method such as an authentication app,
                  text message or security key.
                </li>
                <li>
                  Follow the instructions to complete the setup.
                </li>
                <li>
                  Save your backup code somewhere secure if X provides one.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Return to the two-factor
                authentication settings and confirm that your selected method
                is shown as active.
              </p>
            </Steps>
          </Card>

          <Card title="Use a strong, unique password">
            Your X password should be different from the passwords you use for
            your email and other important accounts.

            <Steps>
              <ol>
                <li>
                  Open X and sign in normally.
                </li>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Go to the account or password settings.
                </li>
                <li>
                  Choose the option to change your password.
                </li>
                <li>
                  Create a strong password that you do not use anywhere else.
                </li>
                <li>
                  Save it securely in a reputable password manager if
                  appropriate.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Never give your X password to
                someone claiming that they can verify your account, increase
                your followers or recover your account.
              </p>
            </Steps>
          </Card>

          <Card title="Turn on password reset protection">
            Add an additional check when someone attempts to reset your
            password.

            <Steps>
              <ol>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Open the account security settings.
                </li>
                <li>
                  Look for <strong>Password reset protection</strong>.
                </li>
                <li>
                  Turn the protection on if it is available for your account.
                </li>
                <li>
                  Follow any instructions X provides to confirm your email
                  address or phone number.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Check that password reset protection
                remains enabled after you leave and return to the setting.
              </p>
            </Steps>
          </Card>

          <Card title="Check active login sessions">
            Review the devices and sessions currently connected to your X
            account.

            <Steps>
              <ol>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Open <strong>Security and account access</strong>.
                </li>
                <li>
                  Open <strong>Apps and sessions</strong>.
                </li>
                <li>
                  Review the sessions listed under your active sessions.
                </li>
                <li>
                  Check the location, device and activity information where
                  available.
                </li>
                <li>
                  If you find a session you do not recognize, log it out.
                </li>
                <li>
                  If necessary, choose the option to log out of other active
                  sessions.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Do not assume an unfamiliar session
                is harmless. If you cannot explain it, secure the account
                before continuing.
              </p>
            </Steps>
          </Card>

          <Card title="Review connected applications">
            Third-party applications can have permission to use parts of your
            X account.

            <Steps>
              <ol>
                <li>
                  Open <strong>Settings and privacy</strong>.
                </li>
                <li>
                  Go to <strong>Security and account access</strong>.
                </li>
                <li>
                  Open <strong>Apps and sessions</strong>.
                </li>
                <li>
                  Review the applications connected to your X account.
                </li>
                <li>
                  Check what permissions each application has.
                </li>
                <li>
                  Revoke access for applications you no longer use.
                </li>
                <li>
                  Revoke access for applications you do not recognize.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Be especially careful with services
                that ask for your X password directly. Where possible, use
                X's official authorization process instead of giving your
                password to another service.
              </p>
            </Steps>
          </Card>

          <Card title="Check new and suspicious login alerts">
            Login alerts can help you notice when someone accesses your
            account from a new or suspicious device.

            <Steps>
              <ol>
                <li>
                  Review recent notifications and security messages from X.
                </li>
                <li>
                  Look for alerts about new or unusual logins.
                </li>
                <li>
                  Confirm whether the device and activity were yours.
                </li>
                <li>
                  If you do not recognize the login, change your password.
                </li>
                <li>
                  Review active sessions and remove unfamiliar sessions.
                </li>
                <li>
                  Review connected applications for anything suspicious.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Treat an unexpected login alert as a
                signal to investigate, not as a notification to ignore.
              </p>
            </Steps>
          </Card>

          <Card title="Protect the email connected to X">
            Whoever controls the email account connected to X may have an
            important role in account recovery.

            <Steps>
              <ol>
                <li>
                  Check which email address is connected to your X account.
                </li>
                <li>
                  Confirm that you still control that email account.
                </li>
                <li>
                  Make sure the email account has a strong, unique password.
                </li>
                <li>
                  Turn on multi-factor authentication for the email account.
                </li>
                <li>
                  Review the email account for unfamiliar recovery methods or
                  login sessions.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Securing X while leaving the
                connected email account exposed can leave an important recovery
                path vulnerable.
              </p>
            </Steps>
          </Card>

          <Card title="Be careful with links and fake X login pages">
            Attackers may create convincing pages that look like X in order to
            steal your login information.

            <Steps>
              <ol>
                <li>
                  Be suspicious of unexpected messages asking you to log in.
                </li>
                <li>
                  Do not enter your password into a page reached through a
                  suspicious link.
                </li>
                <li>
                  Before signing in, check that you are on the legitimate X
                  website or official application.
                </li>
                <li>
                  Be especially cautious of messages promising verification,
                  followers, money or account recovery.
                </li>
                <li>
                  If you are unsure, open X directly instead of following the
                  message's link.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> A familiar-looking logo or message
                does not prove that the page is genuine.
              </p>
            </Steps>
          </Card>

          <Card title="Review account recovery information">
            Make sure the recovery information connected to your X account is
            still under your control.

            <Steps>
              <ol>
                <li>
                  Open your X account settings.
                </li>
                <li>
                  Review the email address associated with the account.
                </li>
                <li>
                  Review the phone number associated with the account, if one
                  is present.
                </li>
                <li>
                  Confirm that you still control these recovery methods.
                </li>
                <li>
                  Update information you no longer control.
                </li>
                <li>
                  Never add another person's email address or phone number as
                  a recovery method because they claim to be helping you.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Your recovery information should
                belong to you and remain accessible to you.
              </p>
            </Steps>
          </Card>

          <Card title="Do not give your credentials to third parties">
            Be particularly careful with people or services promising
            followers, verification, money or account recovery.

            <Steps>
              <ol>
                <li>
                  Never give your X password to another person.
                </li>
                <li>
                  Never give your two-factor authentication code to someone
                  else.
                </li>
                <li>
                  Do not provide backup codes to someone offering to help.
                </li>
                <li>
                  Do not install unknown software because someone claims it is
                  required to verify your account.
                </li>
                <li>
                  If an application needs access to X, review its permissions
                  carefully before authorizing it.
                </li>
              </ol>

              <p>
                <strong>VERIFY:</strong> Someone who knows your password or
                authentication code may be able to take control of your
                account.
              </p>
            </Steps>
          </Card>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Before you finish, check the important settings again.</strong>

          <p>
            Security is not just about turning something on. Confirm that your
            password, two-factor authentication, recovery information, active
            sessions and connected applications are all under your control.
          </p>

          <Explain term="What should I never share?">
            Never give anyone your password, two-factor authentication code,
            backup code or other confidential account credentials. Someone
            claiming to be X support does not automatically make the request
            legitimate.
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
    <strong>X security is not a one-time task.</strong>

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