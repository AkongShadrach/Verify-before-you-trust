import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleHelp, TriangleAlert } from "lucide-react";

const facts = [
  "PUNCH reported the case in October 2025 after speaking with a borrower who said harassment began after a ₦10,000 digital-loan debt became due.",
  "The borrower said messages were sent to his contacts describing him as a debtor and thief and included personal information.",
  "The report said the borrower actually owed ₦9,900 after borrowing ₦10,000.",
  "The report said the lender identified as Nairacup/Nairacash did not appear on the FCCPC approval, conditional approval, watchlist or delisted lists reviewed by the newspaper at that time.",
  "FCCPC had issued the 2025 digital lending regulations addressing consumer complaints including data privacy violations and abusive recovery practices.",
];

const hypotheses = [
  "The report cannot by itself establish how the lender obtained or processed every contact detail used in the messages.",
  "The case illustrates how excessive access to personal data can increase the impact of a digital lending dispute, but the exact technical data-access path should be established from provider and device records.",
];

const redFlags = [
  "A lending app requests broad access to contacts or personal information without a clear need.",
  "Debt collection moves from the borrower to unrelated friends, family or colleagues.",
  "Messages use humiliation, threats or public exposure rather than a normal dispute process.",
  "The lender's regulatory status is unclear and difficult to verify.",
];

export default function LoanAppHarassmentPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="eyebrow">CASE 004 • DIGITAL LENDING • PRIVACY ABUSE</div>
        <h1>The Loan App Harassment Case</h1>
        <p style={{ color: "#0b4f71", fontWeight: 900, fontSize: "clamp(1.05rem, 2.2vw, 1.35rem)", lineHeight: 1.4 }}>
          When a small debt becomes a privacy and reputation problem
        </p>
        <div style={{ marginTop: "14px", color: "#8a5a00", fontSize: ".78rem", fontWeight: 900, letterSpacing: ".025em" }}>
          DIGITAL LENDING • PRIVACY • HARASSMENT • SOCIAL ENGINEERING
        </div>
        <div style={{ marginTop: "18px", display: "inline-flex", padding: "9px 13px", border: "1px solid var(--line)", borderRadius: "999px", background: "var(--white)", color: "var(--muted)", fontSize: ".78rem", fontWeight: 850 }}>
          REPORTED: SEPTEMBER–OCTOBER 2025 • NIGERIA
        </div>
      </section>

      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="card" style={{ borderTop: "4px solid #f4b400", padding: "30px" }}>
          <div className="eyebrow">CASE STATUS</div>
          <h2 style={{ marginTop: "10px" }}>Reported consumer case</h2>
          <p style={{ maxWidth: "820px", lineHeight: 1.75 }}>
            This case comes from a published interview and should be understood as a reported consumer account, not as an independent forensic finding. It is included because digital lending can create security and privacy risks beyond the amount of money borrowed.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">WHAT HAPPENED</div><h2>Loan → data access → pressure → public exposure.</h2></div><p>The important security issue is not only the debt; it is how personal information can be used during collection.</p></div>
        <div className="grid">{["Digital loan taken", "Repayment becomes due", "Collection pressure begins", "Contacts receive messages", "Personal data is exposed", "Consumer seeks help"].map((step, index) => <div className="card" key={step} style={{ position: "relative" }}><div className="eyebrow">STEP {String(index + 1).padStart(2, "0")}</div><h3>{step}</h3>{index < 5 && <span aria-hidden="true" style={{ position: "absolute", right: "18px", top: "18px", color: "#b87a00", fontWeight: 900 }}>→</span>}</div>)}</div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">FACTS FIRST</div><h2>What was reported.</h2></div><p>The account is attributed to the borrower and the published report.</p></div>
        <div className="card"><ul style={{ lineHeight: 1.9 }}>{facts.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>

      <section className="section">
        <div className="grid">
          <div className="card" style={{ borderTop: "3px solid #2f8f62" }}><CheckCircle2 size={23} style={{ marginBottom: "12px" }} /><div className="eyebrow">SAFER CHOICES</div><h3>Verify the lender before sharing sensitive data.</h3><p>Check the lender's current regulatory status and understand what permissions the app requests. Keep records of the loan, repayment and every collection message.</p></div>
          <div className="card" style={{ borderTop: "3px solid #b87a00" }}><CircleHelp size={23} style={{ marginBottom: "12px" }} /><div className="eyebrow">TECHNICAL LIMIT</div><h3>Data access must be investigated, not assumed.</h3><p>The public report does not establish the complete technical path by which contact information was accessed or used. Preserve device and provider evidence before making technical conclusions.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">RED FLAGS</div><h2>Privacy is part of financial security.</h2></div><p>A loan app can become a security issue when it requests more data than the service reasonably needs.</p></div>
        <div className="grid">{redFlags.map((x) => <div className="card" key={x}><TriangleAlert size={21} style={{ color: "#b87a00", marginBottom: "12px" }} /><p style={{ margin: 0, lineHeight: 1.65 }}>{x}</p></div>)}</div>
      </section>

      <section className="section">
        <div className="card" style={{ background: "#080b09", color: "#f5f3ed", border: "1px solid #292f2b" }}><div className="eyebrow" style={{ color: "#f4b400" }}>VERIFY BEFORE YOU TRUST</div><h2 style={{ color: "#f5f3ed", marginTop: "10px" }}>A financial service should not require blind trust.</h2><p style={{ color: "#d8dedb", lineHeight: 1.75 }}>Before installing or using a digital lender, verify its status, read its privacy permissions, understand the repayment terms and know how to make a complaint. Financial pressure should never remove the need for verification.</p></div>
      </section>

      <section className="section" style={{ paddingBottom: "80px" }}><p style={{ fontSize: ".82rem", color: "var(--muted)" }}>Sources: PUNCH report published October 8, 2025; FCCPC digital lending regulatory information published September 4, 2025.</p><Link className="button secondary" href="/incidents"><ArrowLeft size={17} /> Back to Incident Library</Link></section>
    </main>
  );
}
