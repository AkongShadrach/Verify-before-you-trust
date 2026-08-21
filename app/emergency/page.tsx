import { Hero, Card, Explain } from "@/components/ui";

const emergencies = [
  [
    "I think I've been scammed",
    "Stop additional payments, preserve evidence, contact the relevant institution through an official channel and watch for recovery scams.",
  ],
  [
    "My account may be compromised",
    "Use a trusted device, change credentials, revoke unfamiliar sessions and review recovery settings.",
  ],
  [
    "My email is compromised",
    "Secure your email first, inspect forwarding and filter rules, revoke unfamiliar sessions and review important accounts connected to the email.",
  ],
  [
    "My WhatsApp is compromised",
    "Use official recovery, review linked devices, warn contacts and never share recovery codes.",
  ],
  [
    "My phone is lost or stolen",
    "Lock or locate it, contact your carrier, protect financial and identity accounts and preserve the IMEI.",
  ],
  [
    "OTP or password exposed",
    "Treat the credential as compromised and secure the affected service through its official channel.",
  ],
  [
    "I clicked a suspicious link",
    "Stop entering information. If you entered credentials or sensitive information, secure the affected account through its official recovery process.",
  ],
  [
    "Crypto wallet concern",
    "Never give anyone your recovery phrase. Verify the address, network and on-chain record independently before taking further action.",
  ],
];

export default function Emergency() {
  return (
    <main>
      <Hero
        eyebrow="SECURITY EMERGENCY CENTER"
        title="When something has already gone wrong."
      >
        STOP → PRESERVE → SECURE → REPORT → VERIFY → RECOVER → ESCALATE.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <b>First rule: do not panic.</b>

          <p>
            When something goes wrong, rushing can make the situation worse.
            Stop the immediate action, preserve evidence and verify what
            happened before taking the next step.
          </p>

          <p>
            Do not send additional money, passwords, OTPs, recovery codes or
            recovery phrases to anyone claiming they can help you recover your
            account or funds.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>CHOOSE YOUR SITUATION</small>
          <h2>What happened?</h2>
          <p>
            Select the situation closest to what you are experiencing and
            follow the immediate response guidance.
          </p>
        </div>

        <div className="grid">
          {emergencies.map(([title, description]) => (
            <Card
              title={title}
              href="/consultancy"
              key={title}
            >
              {description}
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <Explain term="Why this matters">
          Attackers may create a second scam after the first incident by
          pretending to be recovery agents, bank representatives, support
          staff or investigators. Verify anyone offering help through an
          independent official channel.
        </Explain>

        <div className="result">
          <b>Need further help?</b>

          <p>
            If the situation is not covered here, use the consultancy channel
            for further guidance. Do not provide passwords, OTPs, recovery
            phrases or other authentication secrets when asking for help.
          </p>
        </div>

        <p>
          <strong>VERIFY BEFORE YOU TRUST.</strong>
        </p>
      </section>
    </main>
  );
}