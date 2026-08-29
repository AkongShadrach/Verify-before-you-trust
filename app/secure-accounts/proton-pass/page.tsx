import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const guides = [
  {
    title: "Protect your Proton account password",
    summary:
      "Your Proton account protects Proton Pass and potentially other Proton services. Start with a strong, unique password.",
    steps: [
      <>
        Use a <strong>long and unique password</strong> for your Proton
        account.
      </>,
      <>
        Never reuse your Proton password on another website.
      </>,
      <>
        Do not share your password with anyone.
      </>,
      <>
        Avoid saving the password in ordinary notes, messages or email.
      </>,
      <>
        Consider using Proton Pass itself to generate and store strong
        passwords for other accounts.
      </>,
    ],
    verify:
      "Confirm that your Proton password is unique and that nobody else knows it.",
  },

  {
    title: "Turn on two-factor authentication",
    summary:
      "Two-factor authentication adds another verification step so that a stolen password alone is not enough to sign in.",
    steps: [
      <>
        Sign in to your <strong>Proton Account</strong>.
      </>,
      <>
        Open <strong>Settings → Account and password</strong>.
      </>,
      <>
        Find <strong>Two-factor authentication</strong>.
      </>,
      <>
        Choose an available method such as an
        <strong> authenticator app or security key</strong>.
      </>,
      <>
        Complete the verification process.
      </>,
      <>
        Store your recovery information somewhere safe.
      </>,
    ],
    verify:
      "Sign out and test your second factor so you know it actually works.",
  },

  {
    title: "Protect your 2FA recovery method",
    summary:
      "A second factor protects your account, but losing it without a recovery method can create another problem.",
    steps: [
      <>
        Review the <strong>recovery methods</strong> available on your Proton
        account.
      </>,
      <>
        Make sure your recovery email or phone number is still accessible.
      </>,
      <>
        If Proton provides a recovery phrase or code for your configured
        method, store it securely.
      </>,
      <>
        Never send your recovery code to another person.
      </>,
      <>
        Do not keep your only recovery method on the same phone you use for
        authentication.
      </>,
    ],
    verify:
      "Ask yourself: if I lost my phone today, could I still recover my Proton account?",
  },

  {
    title: "Use a security key or passkey",
    summary:
      "Passkeys and hardware security keys can provide strong phishing-resistant authentication on supported devices.",
    steps: [
      <>
        Use a compatible <strong>passkey or security key</strong>.
      </>,
      <>
        Open your Proton account security settings.
      </>,
      <>
        Add the passkey or security key as an authentication method.
      </>,
      <>
        Give registered keys recognizable names where available.
      </>,
      <>
        Keep a backup authentication method if practical.
      </>,
    ],
    verify:
      "Test the new authentication method before depending on it as your only way to sign in.",
  },

  {
    title: "Use a unique password for every account",
    summary:
      "The purpose of a password manager is not simply to store passwords. It should help you stop reusing the same password everywhere.",
    steps: [
      <>
        Open a saved login in <strong>Proton Pass</strong>.
      </>,
      <>
        Replace weak or reused passwords with strong unique passwords.
      </>,
      <>
        Use the built-in password generator where appropriate.
      </>,
      <>
        Never use your Proton account password for another service.
      </>,
      <>
        Prioritize email, banking, cryptocurrency and social-media accounts.
      </>,
    ],
    verify:
      "Confirm that a breach at one website would not give an attacker the password for another important account.",
  },

  {
    title: "Turn on password health checks",
    summary:
      "Proton Pass can identify weak and reused passwords so you can work through the accounts that need attention.",
    steps: [
      <>
        Open your <strong>Proton Pass vault</strong>.
      </>,
      <>
        Review available <strong>password health or security alerts</strong>.
      </>,
      <>
        Identify passwords that are weak or reused.
      </>,
      <>
        Change the highest-risk passwords first.
      </>,
      <>
        Generate unique replacements instead of creating another similar
        password.
      </>,
    ],
    verify:
      "Your important accounts should not depend on weak or repeated passwords.",
  },

  {
    title: "Use hide-my-email aliases",
    summary:
      "A Proton Pass hide-my-email alias lets you sign up for a service without exposing your real email address.",
    steps: [
      <>
        When creating a new online account, consider using a
        <strong> hide-my-email alias</strong>.
      </>,
      <>
        Generate the alias through Proton Pass.
      </>,
      <>
        Use the alias instead of your primary email address.
      </>,
      <>
        Save the login and alias together in Proton Pass.
      </>,
      <>
        If the service starts sending unwanted messages or the alias becomes
        compromised, disable or delete it when appropriate.
      </>,
    ],
    verify:
      "Confirm that your real email address is not unnecessarily exposed to every website you use.",
  },

  {
    title: "Do not confuse aliases with passwords",
    summary:
      "An email alias protects your email identity. It does not replace a strong password or two-factor authentication.",
    steps: [
      <>
        Use a unique alias where it provides a privacy benefit.
      </>,
      <>
        Generate a unique password for the account.
      </>,
      <>
        Enable two-factor authentication on the service whenever available.
      </>,
      <>
        Store the login, alias and recovery information securely.
      </>,
    ],
    verify:
      "Remember: an alias hides your real email address, but it does not by itself secure the account.",
  },

  {
    title: "Secure the Proton Pass browser extension",
    summary:
      "The browser extension can autofill passwords and other sensitive information, so browser security is part of password-manager security.",
    steps: [
      <>
        Install Proton Pass only from an <strong>official Proton source</strong>
        or supported browser store.
      </>,
      <>
        Keep your browser updated.
      </>,
      <>
        Keep the Proton Pass extension updated.
      </>,
      <>
        Be cautious when allowing autofill on unfamiliar websites.
      </>,
      <>
        Lock Proton Pass when using a shared or public computer.
      </>,
    ],
    verify:
      "Confirm that the Proton Pass extension is installed only on devices and browsers you trust.",
  },

  {
    title: "Protect autofill",
    summary:
      "Autofill is convenient, but entering credentials into the wrong website can expose them to a phishing attack.",
    steps: [
      <>
        Check the <strong>website address</strong> before accepting autofill.
      </>,
      <>
        Be especially careful with banking, cryptocurrency and email logins.
      </>,
      <>
        Do not blindly accept autofill on a website reached through an
        unexpected message.
      </>,
      <>
        If a login page looks unusual, stop and verify the website first.
      </>,
    ],
    verify:
      "Verify the actual domain before allowing Proton Pass to fill sensitive credentials.",
  },

  {
    title: "Protect your vault on shared devices",
    summary:
      "A password manager can expose many accounts at once if its vault is left unlocked on a device other people can access.",
    steps: [
      <>
        Avoid using your full password vault on public computers.
      </>,
      <>
        Lock Proton Pass when you step away.
      </>,
      <>
        Use device-level PIN, password or biometric protection.
      </>,
      <>
        Sign out of shared devices when finished.
      </>,
      <>
        Never save your master credentials in a browser or device you do not
        control.
      </>,
    ],
    verify:
      "An unattended computer should not provide unrestricted access to your password vault.",
  },

  {
    title: "Protect saved credit-card information",
    summary:
      "Proton Pass can store sensitive information beyond passwords. Treat saved payment information as highly sensitive.",
    steps: [
      <>
        Store payment information only when there is a genuine reason to do
        so.
      </>,
      <>
        Keep the Proton account itself strongly protected.
      </>,
      <>
        Do not share vault contents casually.
      </>,
      <>
        Review saved payment information periodically.
      </>,
      <>
        Remove information you no longer need to keep.
      </>,
    ],
    verify:
      "Confirm that sensitive payment information is protected by the same strong security controls as your passwords.",
  },

  {
    title: "Review shared vault access",
    summary:
      "If you share credentials with family, colleagues or another trusted person, make sure the sharing arrangement is intentional.",
    steps: [
      <>
        Review who can access shared vaults or items.
      </>,
      <>
        Remove people who no longer need access.
      </>,
      <>
        Avoid sharing credentials through ordinary chat messages.
      </>,
      <>
        Use Proton's supported secure-sharing features when available.
      </>,
      <>
        Review shared access after a person leaves a team or organization.
      </>,
    ],
    verify:
      "Every person who can access a shared credential should still have a legitimate reason to have it.",
  },

  {
    title: "Review your Proton account security",
    summary:
      "Proton Pass depends on the security of the wider Proton account. Review the account itself rather than protecting only the vault.",
    steps: [
      <>
        Review your <strong>Proton account security settings</strong>.
      </>,
      <>
        Check your two-factor authentication configuration.
      </>,
      <>
        Review recovery information.
      </>,
      <>
        Review active sessions or security activity where available.
      </>,
      <>
        Remove or secure anything you do not recognize.
      </>,
    ],
    verify:
      "Do not ignore the Proton account simply because your passwords are stored inside Proton Pass.",
  },

  {
    title: "If your Proton account may be compromised",
    summary:
      "Because Proton Pass may contain credentials for many other services, a suspected compromise should trigger a wider security response.",
    steps: [
      <>
        Move to a <strong>trusted device</strong> if the original device may
        be compromised.
      </>,
      <>
        Change your Proton account password.
      </>,
      <>
        Secure or reconfigure your two-factor authentication.
      </>,
      <>
        Review account sessions and security activity.
      </>,
      <>
        Review your Proton Pass vault for suspicious changes.
      </>,
      <>
        Change passwords for your highest-value accounts, starting with
        <strong> email, banking and financial accounts</strong>.
      </>,
      <>
        Disable compromised email aliases where appropriate.
      </>,
    ],
    verify:
      "Do not stop after changing the Proton password. Review the accounts whose credentials were stored in Proton Pass.",
  },

  {
    title: "If you lose your phone",
    summary:
      "A lost phone can affect your authenticator, Proton Pass access and email aliases. Treat the loss as a security event.",
    steps: [
      <>
        Use another trusted device to secure your Proton account.
      </>,
      <>
        Review your active sessions.
      </>,
      <>
        Remove access from the lost device where appropriate.
      </>,
      <>
        Replace or reconfigure your lost authentication method.
      </>,
      <>
        Confirm that your recovery methods still work.
      </>,
      <>
        If the phone contained other sensitive apps, secure those accounts
        too.
      </>,
    ],
    verify:
      "Confirm that losing the phone has not left an attacker with an active authenticated session.",
  },

  {
    title: "Review your email aliases regularly",
    summary:
      "Aliases can reduce exposure of your real email address, but old aliases can accumulate over time.",
    steps: [
      <>
        Review your existing aliases periodically.
      </>,
      <>
        Identify aliases connected to services you no longer use.
      </>,
      <>
        Disable unnecessary aliases.
      </>,
      <>
        Delete aliases only when you are certain you no longer need them.
      </>,
      <>
        Keep important aliases documented inside your secure vault.
      </>,
    ],
    verify:
      "Your alias list should contain only addresses you intentionally maintain.",
  },

  {
    title: "Do not trust fake Proton support",
    summary:
      "Attackers may impersonate Proton support and ask for passwords, recovery codes or authentication codes.",
    steps: [
      <>
        Never give your <strong>password</strong> to someone claiming to be
        support.
      </>,
      <>
        Never send a <strong>2FA code or recovery code</strong> to another
        person.
      </>,
      <>
        Be suspicious of unexpected requests to install remote-access
        software.
      </>,
      <>
        Navigate to Proton's official website yourself rather than using a
        suspicious support link.
      </>,
      <>
        If someone pressures you to act immediately, stop and verify first.
      </>,
    ],
    verify:
      "Remember: an urgent request for your password or authentication code is a reason to stop, not a reason to comply.",
  },
];

export default function ProtonPassSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR PROTON PASS ACCOUNT"
        title="Protect the vault that protects your identity."
      >
        Proton Pass can store passwords, passkeys, payment information and
        other sensitive data. It can also help protect your real email address
        with hide-my-email aliases. Secure the vault before trusting it with
        the keys to your digital life.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            Protect the Proton account first.
          </strong>

          <p>
            Proton Pass uses end-to-end encryption for sensitive vault data,
            meaning the security of your account credentials, authentication
            methods and recovery arrangements matters enormously.
          </p>

          <Explain term="What is Proton Pass?">
            Proton Pass is a password manager that can store logins,
            passwords, passkeys, notes and other sensitive information. It
            also provides hide-my-email aliases that can keep your real email
            address private.
          </Explain>

          <Explain term="What is a hide-my-email alias?">
            It is a randomly generated email address that can forward messages
            to your real mailbox without exposing your real address to the
            website or service you signed up for.
          </Explain>

          <Explain term="What is two-factor authentication?">
            Two-factor authentication requires another verification method in
            addition to your password, such as an authenticator app or
            security key.
          </Explain>

          <Explain term="What is a passkey?">
            A passkey is a modern authentication credential that can use your
            device's security features instead of requiring you to type a
            traditional password.
          </Explain>

          <Explain term="Does an email alias replace 2FA?">
            No. An alias protects your email identity. You should still use a
            strong unique password and two-factor authentication when the
            service supports it.
          </Explain>

          <Explain term="What if I lose my phone?">
            Use another trusted device to secure your Proton account, review
            active sessions and replace or reconfigure authentication methods
            that depended on the lost phone.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>PROTON PASS SECURITY</small>

          <h2>
            Secure the password manager before trusting it with everything
            else.
          </h2>

          <p>
            Work through these checks one at a time. You do not need to
            understand every technical term first.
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
    <strong>Proton Pass security is not a one-time task.</strong>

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