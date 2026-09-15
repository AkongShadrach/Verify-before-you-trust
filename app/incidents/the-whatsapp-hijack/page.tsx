import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleHelp, TriangleAlert } from "lucide-react";

const facts = [
  "The Ogun State Police Command reported the case in January 2025.",
  "Police said suspects gained access to a WhatsApp account belonging to a senior police officer.",
  "Messages were then sent to the account owner's family and contacts requesting urgent financial assistance.",
  "Police reported that the contacts were deceived into transferring more than ₦1.1 million to a Moniepoint account.",
  "Police said several mobile phones were recovered during the investigation.",
];

const hypotheses = [
  "Police reporting said the suspects used a Gmail account to bypass WhatsApp's one-time-password protection; the exact technical sequence is not independently established in the surviving public report.",
  "The case demonstrates that once an account is taken over, trust in the account owner's identity can become the attacker's strongest social-engineering tool.",
];

const redFlags = [
  "An urgent money request arrived through a familiar person's account.",
  "The request relied on speed and emotion rather than normal verification.",
  "The recipient was expected to trust the account instead of confirming through another channel.",
  "A transfer destination should have been independently verified before money was sent.",
];

export default function WhatsAppHijackPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="eyebrow">CASE 002 • ACCOUNT TAKEOVER • SOCIAL ENGINEERING</div>
        <h1>The WhatsApp Hijack</h1>
        <p style={{ color: "#0b4f71", fontWeight: 900, fontSize: "clamp(1.05rem, 2.2vw, 1.35rem)", lineHeight: 1.4 }}>
          When a trusted contact becomes the scam channel
        </p>
        <div style={{ marginTop: "14px", color: "#8a5a00", fontSize: ".78rem", fontWeight: 900, letterSpacing: ".025em" }}>
          ACCOUNT TAKEOVER • SOCIAL ENGINEERING • PAYMENT FRAUD
        </div>
        <div style={{ marginTop: "18px", display: "inline-flex", padding: "9px 13px", border: "1px solid var(--line)", borderRadius: "999px", background: "var(--white)", color: "var(--muted)", fontSize: ".78rem", fontWeight: 850 }}>
          REPORTED: JANUARY 2025 • OGUN STATE, NIGERIA
        </div>
      </section>

      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="card" style={{ borderTop: "4px solid #f4b400", padding: "30px" }}>
          <div className="eyebrow">CASE STATUS</div>
          <h2 style={{ marginTop: "10px" }}>Publicly reported police case</h2>
          <p style={{ maxWidth: "820px", lineHeight: 1.75 }}>
            This case is based on a January 2025 report about an alleged WhatsApp account takeover in Ogun State. The incident is presented for awareness; details of the underlying technical compromise should not be treated as independently established beyond what authorities publicly reported.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">ATTACK CHAIN</div><h2>Compromise → impersonation → urgent payment.</h2></div><p>The technical compromise mattered, but the social-engineering step made the stolen account valuable.</p></div>
        <div className="grid">
          {["Trusted WhatsApp account", "Account access obtained", "Urgent money request", "Contacts trust the message", "Funds transferred", "Fraud discovered"].map((step, index) => (
            <div className="card" key={step} style={{ position: "relative" }}>
              <div className="eyebrow">STEP {String(index + 1).padStart(2, "0")}</div><h3>{step}</h3>
              {index < 5 && <span aria-hidden="true" style={{ position: "absolute", right: "18px", top: "18px", color: "#b87a00", fontWeight: 900 }}>→</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">FACTS FIRST</div><h2>What the public report says.</h2></div><p>These points are attributed to the Ogun State Police Command's reported investigation.</p></div>
        <div className="card"><ul style={{ lineHeight: 1.9 }}>{facts.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>

      <section className="section">
        <div className="grid">
          <div className="card" style={{ borderTop: "3px solid #2f8f62" }}><CheckCircle2 size={23} style={{ marginBottom: "12px" }} /><div className="eyebrow">WHAT TO DO</div><h3>Verify the person, not just the account.</h3><p>If a familiar contact suddenly requests money, call the person using a number you already know. Do not rely only on the compromised account.</p></div>
          <div className="card" style={{ borderTop: "3px solid #b87a00" }}><CircleHelp size={23} style={{ marginBottom: "12px" }} /><div className="eyebrow">TECHNICAL LIMIT</div><h3>The public report does not give a complete forensic chain.</h3><p>Do not turn a reported bypass method into a universal explanation for every WhatsApp takeover. The exact compromise path must be established case by case.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">RED FLAGS</div><h2>Signals worth stopping for.</h2></div><p>Urgency is not proof of authenticity.</p></div>
        <div className="grid">{redFlags.map((x) => <div className="card" key={x}><TriangleAlert size={21} style={{ color: "#b87a00", marginBottom: "12px" }} /><p style={{ margin: 0, lineHeight: 1.65 }}>{x}</p></div>)}</div>
      </section>

      <section className="section">
        <div className="card" style={{ background: "#080b09", color: "#f5f3ed", border: "1px solid #292f2b" }}>
          <div className="eyebrow" style={{ color: "#f4b400" }}>VERIFY BEFORE YOU TRUST</div>
          <h2 style={{ color: "#f5f3ed", marginTop: "10px" }}>A familiar account can still be compromised.</h2>
          <p style={{ color: "#d8dedb", lineHeight: 1.75 }}>Before sending money because a WhatsApp contact asks for it, verify through a second channel. A trusted name, photo or chat history is not enough on its own.</p>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: "80px" }}>
        <p style={{ fontSize: ".82rem", color: "var(--muted)" }}>Source: Nigeria Police reporting as published by PUNCH, January 7, 2025.</p>
        <Link className="button secondary" href="/incidents"><ArrowLeft size={17} /> Back to Incident Library</Link>
      </section>
    </main>
  );
}
