import { Hero, Card } from "@/components/ui";

export default function Tools() {
  return (
    <main>
      <Hero
        eyebrow="SECURITY TOOLS"
        title="Practical tools for the decision in front of you."
      >
        Use the right tool, understand what it tells you, and verify the result
        before taking a high-impact action.
      </Hero>

      <section className="section">
        <div className="grid">
          <Card
            title="Scam Analyzer"
            href="/analyzer"
          >
            Analyze suspicious messages, requests, offers, and conversations
            for common warning signs.
          </Card>

          <Card
            title="Website / Link Checker"
            href="/link-checker"
          >
            Inspect a suspicious link or website and learn what to verify
            before opening, signing in, or making a payment.
          </Card>

          <Card
            title="Personal Security Check"
            href="/assessment"
          >
            Review your everyday security habits across accounts, devices,
            communication, payments, and recovery.
          </Card>

          <Card
            title="Simulation Lab"
            href="/simulations"
          >
            Practice realistic security situations and learn how to respond
            safely before facing them in real life.
          </Card>

          <Card
            title="Emergency Center"
            href="/emergency"
          >
            Get first-response guidance when something has already gone wrong,
            such as a compromised account, scam, stolen phone, or exposed
            information.
          </Card>

          <Card
            title="Crypto Security Center"
            href="/crypto"
          >
            Work through wallet, transaction, network, recovery phrase, and
            other common crypto security problems.
          </Card>
        </div>
      </section>

      <section className="section narrow">
        <div className="sim">
          <h2>Before you use a tool</h2>

          <p>
            Security tools can help you make better decisions, but they should
            not replace verification. When money, credentials, recovery
            information, or access to an important account is involved, pause
            and verify through an independent and trusted channel.
          </p>

          <div className="feedback">
            <strong>VERIFY BEFORE YOU TRUST.</strong>
            <br />
            Use the tool. Understand the result. Then verify before you act.
          </div>
        </div>
      </section>
    </main>
  );
}