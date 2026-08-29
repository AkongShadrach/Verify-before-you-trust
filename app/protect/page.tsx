import { Hero, Card, Explain } from "@/components/ui";

const protectionAreas = [
  {
    title: "Passwords",
    summary:
      "Use unique, strong passwords and protect the credentials that matter most.",
    steps: [
      "Use a unique password for every important account.",
      "Avoid reusing passwords between email, banking, social media and other important services.",
      "Use a reputable password manager where appropriate.",
      "Change a password promptly if you believe it has been exposed.",
      "Never give your password to someone claiming to be support.",
    ],
  },

  {
    title: "Multi-factor authentication",
    summary:
      "Add another layer of protection so a stolen password is less likely to be enough.",
    steps: [
      "Enable MFA on your email, financial, cloud and other important accounts.",
      "Use a stronger MFA method where the service supports one.",
      "Keep backup codes or other legitimate recovery methods somewhere secure.",
      "Never approve an MFA request that you did not initiate.",
      "If unexpected MFA requests continue, investigate the account rather than approving them.",
    ],
  },

  {
    title: "Recovery methods",
    summary:
      "Make sure you can recover important accounts without giving control to someone else.",
    steps: [
      "Review the recovery email and phone number attached to important accounts.",
      "Make sure you still control every recovery method.",
      "Keep backup or recovery codes somewhere secure.",
      "Remove recovery methods that you no longer control.",
      "Never give recovery codes to another person, even if they claim to be support.",
    ],
  },

  {
    title: "Device security",
    summary:
      "Protect the phones and computers that give you access to important accounts.",
    steps: [
      "Keep your operating system and important applications updated.",
      "Use a strong screen lock on your phone and computer.",
      "Install applications from official or trusted sources.",
      "Avoid cracked software, unexpected APKs and suspicious downloads.",
      "Review installed applications and remove software you no longer need.",
    ],
  },

  {
    title: "Email security",
    summary:
      "Protect your email because it may be the recovery key to many other accounts.",
    steps: [
      "Use a unique password for your primary email account.",
      "Enable MFA.",
      "Review recovery methods periodically.",
      "Review active sessions and unfamiliar devices.",
      "Check for unexpected forwarding rules or account changes.",
      "Never share email passwords or authentication codes with another person.",
    ],
  },

  {
    title: "Phone & SIM security",
    summary:
      "Reduce the risk of losing access through a lost phone, stolen device or compromised SIM.",
    steps: [
      "Use a secure screen lock on your phone.",
      "Keep the device operating system updated.",
      "Enable the device's legitimate find-or-locate feature where available.",
      "Avoid installing applications from unknown sources.",
      "Protect your SIM and mobile account using the security options provided by your network provider.",
      "If your phone is lost or stolen, act quickly to secure important accounts and contact the appropriate provider.",
    ],
  },

  {
    title: "Financial security",
    summary:
      "Build verification into every payment and money movement decision.",
    steps: [
      "Enable transaction alerts where your bank or payment service provides them.",
      "Verify the beneficiary before sending money.",
      "Check the final amount before authorizing a transaction.",
      "Treat unexpected changes to bank details as high risk.",
      "Never disclose your PIN, OTP or banking authentication credentials to another person.",
      "Keep control of the transaction when using a POS or payment terminal.",
    ],
  },

  {
    title: "Privacy & personal information",
    summary:
      "Reduce unnecessary exposure of information that could be used for impersonation or social engineering.",
    steps: [
      "Review the privacy settings on important social-media accounts.",
      "Reduce unnecessary public exposure of personal information.",
      "Review application and website permissions.",
      "Only provide sensitive identity information when the requester and purpose have been independently verified.",
      "Remove unnecessary access to personal information where the service allows it.",
    ],
  },

  {
    title: "Online account sessions",
    summary:
      "Regularly check where your important accounts are currently signed in.",
    steps: [
      "Review active sessions on important accounts.",
      "Investigate devices or locations you do not recognize.",
      "Sign out unfamiliar sessions where the service allows it.",
      "Change the password if you believe an unknown session represents unauthorized access.",
      "Review MFA and recovery settings after securing the account.",
    ],
  },

  {
    title: "Crypto wallet protection",
    summary:
      "Protect self-custody wallets without mixing everyday account security with transaction troubleshooting.",
    steps: [
      "Keep recovery phrases and private keys completely secret.",
      "Never enter a recovery phrase into a website because someone instructed you to.",
      "Use legitimate wallet software and official distribution channels.",
      "Verify the network, asset, recipient address and amount before signing transactions.",
      "If you believe a recovery phrase or private key has been exposed, stop using the affected wallet and follow a trusted wallet recovery process.",
    ],
  },
];

export default function Protect() {
  return (
    <main>
      <Hero
        eyebrow="PROTECTION CENTER"
        title="Protect your accounts, devices and digital life."
      >
        Practical security actions you can take before something goes wrong.
        You do not need to be a cybersecurity expert to make meaningful
        improvements.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Protection starts with the things you control.</strong>

          <p>
            Strong security is built from small, repeatable habits. Protect the
            accounts, devices, payment methods and personal information that
            would cause the greatest harm if someone gained unauthorized
            access.
          </p>

          <p>
            Do not try to fix everything at once. Start with your most
            important accounts and work through the protection steps one area
            at a time.
          </p>

          <Explain term="What should I protect first?">
            Start with the accounts that could give someone access to your
            money, identity or other accounts. Your primary email account is
            often especially important because it may be used to recover other
            accounts.
          </Explain>

          <Explain term="What should I never share?">
            Never share passwords, OTPs, PINs, recovery codes, recovery
            phrases or private keys with another person, website or alleged
            support agent.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>PROTECT YOURSELF</small>

          <h2>Choose an area to improve.</h2>

          <p>
            Open an area below to see practical protection steps. Work through
            the steps that apply to you.
          </p>
        </div>

        <div className="grid">
          {protectionAreas.map((area) => (
            <Card title={area.title} key={area.title}>
              {area.summary}

              <Explain term="Click to see protection steps">
                <strong>Practical steps</strong>

                <ol>
                  {area.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>

                <p>
                  <strong>VERIFY BEFORE YOU TRUST.</strong>{" "}
                  When a security change involves access, money or sensitive
                  information, verify what you are changing before proceeding.
                </p>
              </Explain>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Want to know where your weaknesses are?</strong>

          <p>
            The Security Assessment checks your current security habits and
            identifies the areas that deserve the most attention.
          </p>

          <a className="button primary" href="/assessment">
            Run my Security Assessment →
          </a>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Something has already gone wrong?</strong>

          <p>
            If you believe an account, device or payment has already been
            compromised, do not treat it as a normal protection task. Stop and
            use the recovery guidance instead.
          </p>

          <a className="button secondary" href="/emergency">
            I need recovery help →
          </a>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Protect what matters most.</strong>

          <p>
            Security is not about making yourself impossible to attack. It is
            about reducing avoidable risk, protecting the things that matter
            most and knowing what to do when something changes.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}