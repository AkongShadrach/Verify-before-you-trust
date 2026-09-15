import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleHelp, TriangleAlert } from "lucide-react";

const facts = [
  "The victim reported the incident on November 26, 2024, at Olu-Obasanjo Police Station in Port Harcourt.",
  "According to the police account reported by PUNCH, the victim was attempting to withdraw cash when an ATM malfunctioned.",
  "A nearby person allegedly offered assistance and swapped the victim's debit card without the victim realising it.",
  "The victim subsequently received debit alerts totalling ₦523,600.",
  "Police later arrested a suspect in February 2025 and reported recovering a Moniepoint POS machine.",
];

const lessons = [
  "Never hand a debit card to a stranger because an ATM appears to have malfunctioned.",
  "If an ATM retains or appears to malfunction with your card, contact the bank through an official channel immediately.",
  "Check the physical card returned to you before leaving the ATM area.",
  "Unexpected debit alerts should trigger an immediate card block and bank report.",
];

const redFlags = [
  "A stranger unexpectedly takes over the transaction.",
  "The person asks for the card instead of directing you to official bank support.",
  "The ATM behaves unexpectedly and the situation becomes confusing or rushed.",
  "Debit alerts appear after you believe the transaction has ended.",
];

export default function AtmCardSwapPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="eyebrow">CASE 003 • ATM FRAUD • CARD SWAP</div>
        <h1>The ATM Card Swap</h1>
        <p style={{ color: "#0b4f71", fontWeight: 900, fontSize: "clamp(1.05rem, 2.2vw, 1.35rem)", lineHeight: 1.4 }}>
          When “help” at an ATM becomes the attack
        </p>
        <div style={{ marginTop: "14px", color: "#8a5a00", fontSize: ".78rem", fontWeight: 900, letterSpacing: ".025em" }}>
          ATM FRAUD • CARD SWAP • SOCIAL ENGINEERING
        </div>
        <div style={{ marginTop: "18px", display: "inline-flex", padding: "9px 13px", border: "1px solid var(--line)", borderRadius: "999px", background: "var(--white)", color: "var(--muted)", fontSize: ".78rem", fontWeight: 850 }}>
          INCIDENT: NOVEMBER 2024 • REPORTED IN PORT HARCOURT, RIVERS STATE
        </div>
      </section>

      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="card" style={{ borderTop: "4px solid #f4b400", padding: "30px" }}>
          <div className="eyebrow">CASE STATUS</div>
          <h2 style={{ marginTop: "10px" }}>Publicly reported police case</h2>
          <p style={{ maxWidth: "820px", lineHeight: 1.75 }}>
            The incident was reported in Port Harcourt in November 2024 and later became public through reporting on a police arrest in February 2025. The victim's identity was withheld in the report.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">ATTACK CHAIN</div><h2>ATM problem → distraction → card swap → withdrawals.</h2></div><p>The scam depends on the victim believing that the stranger is helping solve the ATM problem.</p></div>
        <div className="grid">{["ATM malfunction", "Stranger offers help", "Card is taken", "Card is swapped", "Victim leaves", "Debit alerts arrive"].map((step, index) => <div className="card" key={step} style={{ position: "relative" }}><div className="eyebrow">STEP {String(index + 1).padStart(2, "0")}</div><h3>{step}</h3>{index < 5 && <span aria-hidden="true" style={{ position: "absolute", right: "18px", top: "18px", color: "#b87a00", fontWeight: 900 }}>→</span>}</div>)}</div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">WHAT WAS REPORTED</div><h2>What the surviving account tells us.</h2></div><p>The financial loss and police response are the strongest documented elements.</p></div>
        <div className="card"><ul style={{ lineHeight: 1.9 }}>{facts.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">RED FLAGS</div><h2>Do not let the ATM create false urgency.</h2></div><p>When a machine malfunctions, move the problem back to the bank—not to an unknown helper.</p></div>
        <div className="grid">{redFlags.map((x) => <div className="card" key={x}><TriangleAlert size={21} style={{ color: "#b87a00", marginBottom: "12px" }} /><p style={{ margin: 0, lineHeight: 1.65 }}>{x}</p></div>)}</div>
      </section>

      <section className="section">
        <div className="grid">
          <div className="card" style={{ borderTop: "3px solid #2f8f62" }}><CheckCircle2 size={23} style={{ marginBottom: "12px" }} /><div className="eyebrow">SAFER RESPONSE</div><h3>Use official bank assistance.</h3><ul style={{ lineHeight: 1.8 }}>{lessons.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="card" style={{ borderTop: "3px solid #b87a00" }}><CircleHelp size={23} style={{ marginBottom: "12px" }} /><div className="eyebrow">IMPORTANT LIMIT</div><h3>Do not assume every ATM failure is a scam.</h3><p>An ATM can genuinely malfunction. The security lesson is to avoid surrendering your card or PIN to an unknown person and to use official support when something goes wrong.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="card" style={{ background: "#080b09", color: "#f5f3ed", border: "1px solid #292f2b" }}><div className="eyebrow" style={{ color: "#f4b400" }}>VERIFY BEFORE YOU TRUST</div><h2 style={{ color: "#f5f3ed", marginTop: "10px" }}>Your card should never leave your control.</h2><p style={{ color: "#d8dedb", lineHeight: 1.75 }}>If an ATM malfunctions, step back from anyone offering unsolicited assistance. Contact your bank using an official number or branch channel, and treat unexpected debit alerts as an emergency.</p></div>
      </section>

      <section className="section" style={{ paddingBottom: "80px" }}><p style={{ fontSize: ".82rem", color: "var(--muted)" }}>Source: PUNCH report on the Rivers State Police Command, February 25, 2025; incident reported November 26, 2024.</p><Link className="button secondary" href="/incidents"><ArrowLeft size={17} /> Back to Incident Library</Link></section>
    </main>
  );
}
