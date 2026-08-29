import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const okxGuides = [
  {
    title: "Use a strong, unique OKX password",
    summary:
      "Your OKX login password protects access to an account that may control valuable assets. Do not reuse your email or banking password.",
    steps: [
      <>
        Open <strong>OKX</strong> through the official app or website.
      </>,
      <>
        Open your <strong>Profile / Security</strong> settings.
      </>,
      <>
        Find <strong>Login password</strong> and choose the option to change
        it if necessary.
      </>,
      <>
        Create a strong password using a combination of
        <strong> uppercase and lowercase letters, numbers and symbols</strong>.
      </>,
      <>
        Make the password <strong>unique to OKX</strong>.
      </>,
      <>
        Store it in a trusted <strong>password manager</strong> rather than
        reusing it elsewhere.
      </>,
    ],
    verify:
      "Confirm that your OKX password is unique and is not reused for your email, banking or other important accounts.",
  },

  {
    title: "Enable authenticator-app 2FA",
    summary:
      "An authenticator app adds another verification layer to your OKX account and can be used for sensitive actions such as login and withdrawals.",
    steps: [
      <>
        Open the OKX app and go to <strong>Profile & Settings → Security</strong>,
        or open Security from your OKX account on the web.
      </>,
      <>
        Find <strong>Authenticator app</strong> under Authentication methods.
      </>,
      <>
        Start the setup and open your authenticator app.
      </>,
      <>
        Scan the QR code or enter the displayed
        <strong> setup key</strong> manually.
      </>,
      <>
        Enter the current <strong>6-digit verification code</strong> from the
        authenticator app.
      </>,
      <>
        Store the authenticator setup information securely so that changing
        devices does not leave you without a recovery path.
      </>,
    ],
    verify:
      "Sign in or perform a security check and confirm that OKX requests the authenticator verification when appropriate.",
  },

  {
    title: "Protect your account with a passkey",
    summary:
      "OKX supports FIDO passkeys, which can use device biometrics, a device PIN or a compatible physical security key.",
    steps: [
      <>
        Open <strong>Profile → Security</strong> on OKX.
      </>,
      <>
        Find <strong>Passkeys</strong> in the Security Center.
      </>,
      <>
        Select <strong>Set up</strong> or the option to enable a passkey.
      </>,
      <>
        Choose whether to create the passkey on your current device or use
        another compatible device or physical security key.
      </>,
      <>
        Complete the device's <strong>biometric or PIN verification</strong>.
      </>,
      <>
        Give the passkey a recognizable name so you can identify it later.
      </>,
    ],
    verify:
      "Return to the Passkeys section and confirm that the passkey belongs to a device or security key you recognize.",
  },

  {
    title: "Review your passkeys",
    summary:
      "A passkey you did not create can represent unauthorized access. Regularly review the passkeys associated with your account.",
    steps: [
      <>
        Open <strong>Profile & Settings → Security</strong>.
      </>,
      <>
        Open the <strong>Passkeys</strong> section.
      </>,
      <>
        Review every listed passkey.
      </>,
      <>
        Identify the device or security key associated with each one.
      </>,
      <>
        Remove any <strong>passkey you do not recognize</strong>.
      </>,
      <>
        If you discover an unauthorized passkey, change your password and
        review the rest of your security settings.
      </>,
    ],
    verify:
      "Every passkey shown in your OKX Security Center should correspond to a device or security key that you intentionally control.",
  },

  {
    title: "Create an anti-phishing code",
    summary:
      "An anti-phishing code can help you distinguish genuine OKX emails from phishing messages pretending to come from OKX.",
    steps: [
      <>
        Open your OKX <strong>Security</strong> settings.
      </>,
      <>
        Find <strong>Anti-phishing Code</strong> under Advanced Security.
      </>,
      <>
        Create a code that is <strong>not your password or PIN</strong>.
      </>,
      <>
        Complete the requested verification.
      </>,
      <>
        Remember the code and check for it in OKX emails that claim to be
        legitimate.
      </>,
      <>
        If a message claiming to be from OKX does not contain your expected
        anti-phishing code, <strong>do not trust the message or its links</strong>.
      </>,
    ],
    verify:
      "Confirm that your anti-phishing code is enabled and that you know what it should look like in legitimate OKX communications.",
  },

  {
    title: "Review linked devices",
    summary:
      "Device management helps you identify computers and phones that have accessed your OKX account.",
    steps: [
      <>
        Open <strong>Security</strong> in OKX.
      </>,
      <>
        Find <strong>Device Management / Linked Devices</strong>.
      </>,
      <>
        Review the devices listed.
      </>,
      <>
        Check whether the device names, locations and activity make sense.
      </>,
      <>
        Remove any <strong>device you do not recognize</strong>.
      </>,
      <>
        If you discover an unfamiliar device, change your password and review
        your authentication methods.
      </>,
    ],
    verify:
      "Every device with access to your OKX account should be recognizable and under your control.",
  },

  {
    title: "Review third-party authorizations and APIs",
    summary:
      "Third-party applications and APIs can create additional access paths to an exchange account. Remove authorizations you no longer need.",
    steps: [
      <>
        Open the relevant <strong>API or authorization management</strong>
        area in your OKX account.
      </>,
      <>
        Review the applications and API keys listed.
      </>,
      <>
        Identify every authorization that you actually created.
      </>,
      <>
        Delete <strong>unknown or unused API keys</strong>.
      </>,
      <>
        Do not create API permissions unless you understand exactly what the
        application will be allowed to do.
      </>,
      <>
        Keep trading or withdrawal permissions as restricted as your intended
        use allows.
      </>,
    ],
    verify:
      "Confirm that every API key and third-party authorization is intentional and still required.",
  },

  {
    title: "Enable withdrawal allowlisting",
    summary:
      "OKX's allowlist can restrict withdrawals to addresses saved in your address book. A new-address withdrawal lock can add another delay for newly added addresses.",
    steps: [
      <>
        Open <strong>Assets → Withdraw</strong> and select the cryptocurrency
        you want to manage.
      </>,
      <>
        Open the <strong>Address Book</strong>.
      </>,
      <>
        Open the address settings.
      </>,
      <>
        Enable <strong>Allowlist only</strong>.
      </>,
      <>
        Consider enabling the <strong>New address withdrawal lock</strong> if
        the option is available for your account.
      </>,
      <>
        Add only addresses that you have independently verified.
      </>,
      <>
        Review the address book regularly and remove unauthorized addresses.
      </>,
    ],
    verify:
      "Confirm that withdrawals are restricted to addresses you intentionally added and verified.",
  },

  {
    title: "Verify every withdrawal",
    summary:
      "A crypto withdrawal can be irreversible. Verify the recipient address, network, asset and amount before approving it.",
    steps: [
      <>
        Confirm the <strong>recipient address</strong> from a trusted source.
      </>,
      <>
        Verify that the <strong>network</strong> on OKX matches the network
        supported by the receiving wallet or exchange.
      </>,
      <>
        Confirm the <strong>asset</strong> being withdrawn.
      </>,
      <>
        Check the <strong>amount</strong> carefully.
      </>,
      <>
        Check whether the asset requires a <strong>memo or tag</strong>.
      </>,
      <>
        Review the withdrawal security verification before confirming.
      </>,
      <>
        For a high-value transfer, consider making a
        <strong> small test transaction</strong> first when practical.
      </>,
    ],
    verify:
      "Before confirming, independently verify the recipient, asset, network, amount and any required memo or tag.",
  },

  {
    title: "Secure your email and phone recovery channels",
    summary:
      "Your email address and phone number may be used as part of OKX authentication and recovery. They need their own strong protection.",
    steps: [
      <>
        Confirm that the <strong>email address</strong> connected to OKX is
        still yours.
      </>,
      <>
        Protect that email account with a <strong>unique password and MFA</strong>.
      </>,
      <>
        Confirm that the phone number linked to OKX is current and under your
        control.
      </>,
      <>
        Review the email account's <strong>active sessions and recovery
        methods</strong>.
      </>,
      <>
        Never give an OKX verification code to another person.
      </>,
      <>
        Treat unexpected password-reset or verification messages as possible
        signs of an attack.
      </>,
    ],
    verify:
      "Confirm that the email and phone channels connected to OKX are secure and accessible only to you.",
  },

  {
    title: "Use only official OKX apps and websites",
    summary:
      "Fake exchange websites and malicious applications can capture passwords, verification codes or other sensitive information.",
    steps: [
      <>
        Access OKX through the <strong>official website or official app
        store listing</strong>.
      </>,
      <>
        Avoid installing OKX applications from unofficial download links.
      </>,
      <>
        Do not trust an OKX link simply because it was sent through
        <strong> email, SMS, Telegram, WhatsApp or social media</strong>.
      </>,
      <>
        Check the domain carefully before entering credentials.
      </>,
      <>
        Never enter your OKX password or verification code into a page reached
        through an unexpected message.
      </>,
    ],
    verify:
      "Confirm that you are using the genuine OKX application or website before entering credentials.",
  },

  {
    title: "Protect your device",
    summary:
      "A secure exchange account can still be compromised if the phone or computer used to access it is infected or poorly protected.",
    steps: [
      <>
        Keep your phone or computer's <strong>operating system updated</strong>.
      </>,
      <>
        Install OKX only from an <strong>official source</strong>.
      </>,
      <>
        Keep your device protected by a strong <strong>screen lock</strong>.
      </>,
      <>
        Remove suspicious applications and browser extensions.
      </>,
      <>
        Be cautious with applications requesting unnecessary
        <strong> accessibility or device-control permissions</strong>.
      </>,
      <>
        Avoid performing important account recovery actions on a device you
        suspect may be compromised.
      </>,
    ],
    verify:
      "Confirm that the device you use for OKX is updated, locked and free from suspicious applications or extensions.",
  },

  {
    title: "Review your account after unusual activity",
    summary:
      "An unfamiliar login, device, passkey, API or withdrawal address should be treated as a security incident rather than an ordinary account check.",
    steps: [
      <>
        Stop performing unnecessary transactions on the affected account.
      </>,
      <>
        If possible, switch to a <strong>trusted device</strong>.
      </>,
      <>
        Change your <strong>OKX login password</strong>.
      </>,
      <>
        Review and remove <strong>unrecognized devices</strong>.
      </>,
      <>
        Review and remove <strong>unrecognized passkeys</strong>.
      </>,
      <>
        Review your <strong>API keys and third-party authorizations</strong>.
      </>,
      <>
        Review your <strong>withdrawal addresses</strong>.
      </>,
      <>
        If necessary, use OKX's official account-freezing or support process.
      </>,
      <>
        Preserve suspicious transaction details and other evidence before
        deleting anything.
      </>,
    ],
    verify:
      "Do not resume normal trading until you have identified and addressed the source of the suspicious activity.",
  },
];

export default function OkxSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR OKX ACCOUNT"
        title="Protect the exchange account before you protect the assets."
      >
        OKX provides multiple account-security controls, including
        authenticator-app verification, passkeys, anti-phishing protection,
        device management and withdrawal allowlisting. Use the checks below
        to strengthen your account before relying on it for valuable assets.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Crypto exchange security is different from wallet security.</strong>

          <p>
            Your OKX exchange account uses login credentials and authentication
            methods. Your separate OKX Web3 wallet can involve its own
            recovery phrase or private keys.
          </p>

          <p>
            Never confuse the two security models, and never give your
            <strong> password, verification code, recovery phrase or private
            key</strong> to someone claiming to be support.
          </p>

          <Explain term="What should I never share?">
            Never share your OKX password, 2FA code, verification code,
            recovery credentials or private key. Treat unexpected requests for
            these secrets as suspicious.
          </Explain>

          <Explain term="What is an anti-phishing code?">
            An anti-phishing code is a code you create in OKX that can appear
            in legitimate OKX email communications. It helps you distinguish
            genuine messages from phishing messages pretending to be from OKX.
          </Explain>

          <Explain term="What is a withdrawal allowlist?">
            An allowlist restricts withdrawals to addresses saved in your OKX
            address book. OKX also provides a new-address withdrawal lock that
            can delay withdrawals to newly added addresses when enabled.
          </Explain>

          <Explain term="What if I see an unfamiliar device or passkey?">
            Treat it as a possible compromise. Remove the unauthorized access,
            change your password and review the rest of your security controls
            before continuing normal activity.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>OKX EXCHANGE SECURITY</small>

          <h2>Work through the security controls one at a time.</h2>

          <p>
            Do not simply turn features on without verifying them. After each
            change, confirm that the protection is actually active.
          </p>
        </div>

        <div className="grid">
          {okxGuides.map((guide) => (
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
    <strong>Okx security is not a one-time task.</strong>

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