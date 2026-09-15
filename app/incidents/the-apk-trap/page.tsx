import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleHelp, TriangleAlert } from "lucide-react";

const timeline = [
  ["~4:10 PM", "Legitimate transaction", "The victim initiated a transfer of approximately ₦6,000 from First Save to the main FairMoney balance. The transaction reportedly completed successfully."],
  ["Immediately after", "Device becomes inaccessible", "The victim reports that an Android logo/reboot-type screen appeared and that he could not normally use the phone or access his applications."],
  ["4:13 PM", "Unauthorized balance movement", "More than ₦250,000 was moved from First Save to the main FairMoney balance. The victim says he did not initiate this transaction."],
  ["4:20 PM", "External transfer", "The funds were then moved from the main FairMoney balance to an external bank account."],
  ["After recovery", "Unauthorized activity discovered", "After regaining access to the phone, the victim reviewed the FairMoney account and discovered the transactions."],
  ["After recovery", "Loan attempt discovered", "An attempt to initiate a FairMoney loan exceeding ₦5 million was reportedly found. The loan had not been approved when the victim regained access."],
];

const facts = [
  "The victim was following a Facebook movie/entertainment prompt.",
  "The link did not take him to Google Play; he was redirected to another website.",
  "Two APKs were reportedly downloaded/installed, one presented as a TV application and another called Bado TV.",
  "The victim reports granting VPN permission to the application.",
  "OPay repeatedly closed when he attempted an airtime transaction before the FairMoney incident.",
  "A suspicious FirstBank message asked him to enter his PIN to reverse an unfamiliar transaction; he did not enter the PIN.",
  "The FairMoney records show the separate 4:13 PM and 4:20 PM transactions described above.",
  "The phone was later factory-reset, so the original APKs and local device evidence are no longer available.",
];

const hypotheses = [
  "The malicious application may have interfered with the device or financial activity.",
  "The Android/reboot screen may have created a period in which the victim could not observe or respond to activity.",
  "The compromise could have involved remote control, accessibility abuse, credential/session compromise, VPN-related behavior, or another mechanism.",
  "Phone cloning is one possible hypothesis, but the surviving evidence does not establish that the phone was cloned.",
];

const redFlags = [
  {
    signal: "A movie/entertainment link redirected the user away from the official app store.",
    action: "Do not continue through an external download path. Open the official app store or the service's official website yourself instead.",
    caseAction: "He should have stopped before clicking the external download path.",
  },
  {
    signal: "An APK was downloaded directly from a website.",
    action: "Do not download an unsecured APK from an unknown website. Treat unexpected APK files as untrusted until independently verified.",
    caseAction: "He should have verified the application source before installing it.",
  },
  {
    signal: "Two applications appeared to install together.",
    action: "Stop and review every application that was installed. An unexpected second app is a reason to cancel the process and investigate.",
    caseAction: "The second installation should have triggered a stop-and-verify check.",
  },
  {
    signal: "The application requested a sensitive VPN permission.",
    action: "Do not grant device-wide network permissions unless you understand why the app needs them and have verified the developer and source.",
    caseAction: "He should have stopped and verified the VPN request before granting permission.",
  },
  {
    signal: "A financial application behaved abnormally.",
    action: "Stop financial activity on the device. Use a known-clean device to contact the financial provider and review account activity.",
    caseAction: "The abnormal behavior should have been treated as a possible security incident immediately.",
  },
  {
    signal: "A message requested a banking PIN to reverse a transaction the victim did not initiate.",
    action: "Never enter a banking PIN from a message or link. Contact the bank through an official channel instead.",
    caseAction: "He did the right thing by refusing to enter the PIN.",
  },
  {
    signal: "The phone displayed unexpected system behavior immediately after a financial action.",
    action: "Treat unexpected reboot, lockout or device behavior as a warning. Stop using the device for critical accounts until it has been checked.",
    caseAction: "The device anomaly should have triggered immediate account-protection steps.",
  },
];

export default function ApkTrapPage() {
  return (
    <main>
      <style>{`
        .apk-warning-card{border-left:5px solid #d66a00!important;background:#fffaf0!important}
        .apk-warning-icon{color:#c84b1b!important}
        .apk-warning-label{color:#8e351d!important}
        .apk-case-action{border-top:1px solid #ead9c5;margin-top:16px;padding-top:14px;color:#6f2b18!important;font-weight:850}
      `}</style>

      <section className="page-hero">
        <div className="eyebrow">CASE 001 • MOBILE MALWARE • FINANCIAL FRAUD</div>
        <h1>The APK Trap</h1>
        <p style={{ color: "#0b4f71", fontWeight: 900, fontSize: "clamp(1.05rem, 2.2vw, 1.35rem)", lineHeight: 1.4 }}>How a movie download became a financial attack</p>
        <div style={{ marginTop: "14px", display: "inline-flex", flexWrap: "wrap", gap: "8px", color: "#8a5a00", fontSize: ".78rem", fontWeight: 900, letterSpacing: ".025em" }}>Mobile Malware • Financial Fraud • Social Engineering</div>
        <div style={{ marginTop: "18px", display: "inline-flex", alignItems: "center", gap: "8px", padding: "9px 13px", border: "1px solid var(--line)", borderRadius: "999px", background: "var(--white)", color: "var(--muted)", fontSize: ".78rem", fontWeight: 850 }}>INCIDENT DATE: AUGUST 2026</div>
      </section>

      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="card" style={{ borderTop: "4px solid #f4b400", padding: "30px" }}>
          <div className="eyebrow">CASE STATUS</div>
          <h2 style={{ marginTop: "10px" }}>Preliminary post-incident reconstruction</h2>
          <p style={{ maxWidth: "820px", lineHeight: 1.75 }}>This public case separates documented or reported facts from technical hypotheses. Personal victim information and raw evidence are not published.</p>
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">THE ATTACK CHAIN</div><h2>From entertainment to financial compromise.</h2></div><p>Each step shows where trust was introduced and where control may have shifted.</p></div>
        <div className="grid">{["Facebook movie", "Malicious website", "Two APKs", "VPN permission", "Device anomaly", "Financial activity", "External transfer", "Loan attempt"].map((step, index) => <div className="card" key={step} style={{ position: "relative" }}><div className="eyebrow">STEP {String(index + 1).padStart(2, "0")}</div><h3>{step}</h3>{index < 7 && <span aria-hidden="true" style={{ position: "absolute", right: "18px", top: "18px", color: "#b87a00", fontWeight: 900 }}>→</span>}</div>)}</div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">TIMELINE</div><h2>What the surviving evidence tells us.</h2></div><p>The financial timestamps are the strongest surviving evidence.</p></div>
        <div style={{ display: "grid", gap: "0" }}>{timeline.map(([time, title, description]) => <article key={`${time}-${title}`} style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: "22px", padding: "24px 0", borderTop: "1px solid var(--line)" }}><strong style={{ color: "#b87a00", paddingTop: "3px" }}>{time}</strong><div><h3 style={{ margin: "0 0 8px" }}>{title}</h3><p style={{ margin: 0, lineHeight: 1.7 }}>{description}</p></div></article>)}</div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">RED FLAGS</div><h2>Signals worth stopping for.</h2></div><p>The victim did not need to know the malware's technical name to recognize several warning signs.</p></div>
        <div className="grid">
          {redFlags.map((item) => (
            <article className="card apk-warning-card" key={item.signal}>
              <TriangleAlert size={22} className="apk-warning-icon" style={{ marginBottom: "12px" }} />
              <div className="eyebrow apk-warning-label">WARNING SIGNAL</div>
              <p style={{ margin: "8px 0 0", fontWeight: 850, lineHeight: 1.65 }}>{item.signal}</p>
              <div className="eyebrow apk-warning-label" style={{ marginTop: "18px" }}>WHAT TO DO INSTEAD</div>
              <p style={{ margin: "8px 0 0", lineHeight: 1.65 }}>{item.action}</p>
              <div className="apk-case-action">{item.caseAction}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section"><div className="grid"><div className="card" style={{ borderTop: "3px solid #2f8f62" }}><CheckCircle2 size={23} style={{ marginBottom: "12px" }} /><div className="eyebrow">WHAT THE VICTIM DID RIGHT</div><h3>He refused to enter the PIN.</h3><p>When a message claimed an unfamiliar transaction had occurred and asked for his banking PIN, he questioned the request instead of supplying the credential.</p></div><div className="card" style={{ borderTop: "3px solid #b87a00" }}><CircleHelp size={23} style={{ marginBottom: "12px" }} /><div className="eyebrow">WHAT REMAINS UNKNOWN</div><h3>The exact technical mechanism.</h3><p>The surviving evidence does not establish whether the phone was remotely controlled, cloned, manipulated through accessibility or another mechanism, or compromised in a different way.</p></div></div></section>

      <section className="section"><div className="section-intro"><div><div className="eyebrow">FACTS / HYPOTHESES</div><h2>Facts first. Hypotheses second.</h2></div><p>Keeping these categories separate is part of the lesson.</p></div><div className="grid"><div className="card"><div className="eyebrow" style={{ color: "#2f8f62" }}>DOCUMENTED / REPORTED FACTS</div><ul style={{ lineHeight: 1.8 }}>{facts.map((x) => <li key={x}>{x}</li>)}</ul></div><div className="card"><div className="eyebrow" style={{ color: "#b87a00" }}>TECHNICAL HYPOTHESES</div><ul style={{ lineHeight: 1.8 }}>{hypotheses.map((x) => <li key={x}>{x}</li>)}</ul></div></div></section>

      <section className="section"><div className="card" style={{ background: "#080b09", color: "#f5f3ed", border: "1px solid #292f2b" }}><div className="eyebrow" style={{ color: "#f4b400" }}>IF THIS HAPPENS TO YOU</div><h2 style={{ color: "#f5f3ed", marginTop: "10px" }}>STOP. SECURE. VERIFY. REPORT.</h2><div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "10px", margin: "20px 0 24px" }}><div style={{ border: "1px solid rgba(244,180,0,.35)", background: "#111612", borderRadius: "12px", padding: "14px 12px", textAlign: "center", color: "#f5f3ed", fontWeight: 900 }}>1. STOP</div><div style={{ border: "1px solid rgba(244,180,0,.35)", background: "#111612", borderRadius: "12px", padding: "14px 12px", textAlign: "center", color: "#f5f3ed", fontWeight: 900 }}>2. SECURE</div><div style={{ border: "1px solid rgba(244,180,0,.35)", background: "#111612", borderRadius: "12px", padding: "14px 12px", textAlign: "center", color: "#f5f3ed", fontWeight: 900 }}>3. VERIFY</div><div style={{ border: "1px solid rgba(244,180,0,.35)", background: "#111612", borderRadius: "12px", padding: "14px 12px", textAlign: "center", color: "#f5f3ed", fontWeight: 900 }}>4. REPORT</div></div><ol style={{ lineHeight: 1.8, color: "#f5f3ed" }}><li>Stop using the potentially compromised device for banking or other critical accounts.</li><li>Use a known-clean device to contact affected financial providers immediately.</li><li>Secure email and other critical accounts from the clean device and review active sessions.</li><li>Preserve transaction records, timestamps, references and destination-account information.</li><li>Do not reinstall or re-run the suspicious APK just to test it.</li><li>Follow the provider's incident and recovery process and report the matter through appropriate channels.</li></ol></div></section>

      <section className="section" style={{ paddingBottom: "80px" }}><Link className="button secondary" href="/incidents"><ArrowLeft size={17} /> Back to Incident Library</Link><div style={{ marginTop: "24px", fontSize: "clamp(1.5rem,4vw,2.8rem)", fontWeight: 900, letterSpacing: "-.05em" }}>VERIFY BEFORE YOU TRUST.</div></section>
    </main>
  );
}
