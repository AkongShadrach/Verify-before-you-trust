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
    lesson: "Do not follow an external download link simply because it promises a movie, app or free service. Open the official app store or official website yourself instead.",
    action: "He should have stopped before clicking the external download path.",
  },
  {
    signal: "An APK was downloaded directly from a website.",
    lesson: "Do not download an unsecured APK from an unknown website. Treat a direct APK download as a warning signal until the source and app are independently verified.",
    action: "He should not have downloaded or installed the APK.",
  },
  {
    signal: "Two applications appeared to install together.",
    lesson: "An unexpected second app is a major reason to stop. Do not open unfamiliar apps just to see what they do.",
    action: "If already installed, he should have stopped using the apps and removed them through a safe recovery process rather than continuing to test them.",
  },
  {
    signal: "The application requested a sensitive VPN permission that required careful verification.",
    lesson: "Sensitive permissions can give an app significant visibility or control over network activity. Never grant one just to make an app work.",
    action: "He should not have granted the VPN permission until the app and the reason for the permission were independently verified.",
  },
  {
    signal: "A financial application behaved abnormally.",
    lesson: "Unexpected crashes, forced closures or unusual behavior around banking or payment apps should be treated as a security warning, not ignored.",
    action: "He should have stopped financial activity on the device and switched to a known-clean device for account security checks.",
  },
  {
    signal: "A message requested a banking PIN to reverse a transaction the victim did not initiate.",
    lesson: "Banks and legitimate support channels should not require you to disclose your PIN through an unsolicited message or suspicious prompt.",
    action: "He did the right thing by refusing to enter the PIN and should verify the message through an official bank channel.",
  },
  {
    signal: "The phone displayed unexpected system behavior immediately after a financial action.",
    lesson: "When a device suddenly becomes inaccessible or behaves strangely during a financial event, stop and treat the device as potentially compromised.",
    action: "He should have moved account recovery and financial checks to a known-clean device as soon as possible.",
  },
];

export default function ApkTrapPage() {
  return (
    <main>
      <style>{`
        .incident-emergency-card {
          background: #080b09 !important;
          color: #f5f3ed !important;
          border: 1px solid #292f2b !important;
        }
        .incident-emergency-card h2,
        .incident-emergency-card li,
        .incident-emergency-card strong {
          color: #f5f3ed !important;
        }
        .incident-emergency-card p {
          color: #c9d0cc !important;
        }
        .incident-emergency-card .emergency-title {
          color: #f4b400 !important;
          font-weight: 900;
        }
        .incident-emergency-card .emergency-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
          margin: 20px 0 24px;
        }
        .incident-emergency-card .emergency-step {
          border: 1px solid rgba(244, 180, 0, .35);
          background: #111612;
          border-radius: 12px;
          padding: 14px 12px;
          text-align: center;
          color: #f5f3ed !important;
          font-weight: 900;
          letter-spacing: .04em;
        }
        .incident-warning-card {
          border-left: 5px solid #d97706 !important;
          background: #fffaf0 !important;
        }
        .incident-warning-icon {
          color: #c2410c !important;
          margin-bottom: 12px;
        }
        .incident-warning-label {
          color: #a13a0a !important;
          font-size: .76rem;
          font-weight: 900;
          letter-spacing: .08em;
          text-transform: uppercase;
          margin-bottom: 7px;
        }
        .incident-warning-action {
          margin-top: 14px !important;
          padding-top: 14px;
          border-top: 1px solid rgba(194, 65, 12, .18);
          color: #7c2d12 !important;
          font-weight: 800;
        }
        @media (max-width: 700px) {
          .incident-emergency-card .emergency-steps {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <section className="page-hero">
        <div className="eyebrow">CASE 001 • MOBILE MALWARE • FINANCIAL FRAUD</div>
        <h1>The APK Trap</h1>
        <p style={{ color: "#0b4f71", fontWeight: 900, fontSize: "clamp(1.05rem, 2.2vw, 1.35rem)", lineHeight: 1.4 }}>
          How a movie download became a financial attack
        </p>
        <div style={{ marginTop: "14px", display: "inline-flex", flexWrap: "wrap", gap: "8px", color: "#8a5a00", fontSize: ".78rem", fontWeight: 900, letterSpacing: ".025em" }}>
          Mobile Malware • Financial Fraud • Social Engineering
        </div>
        <div style={{ marginTop: "18px", display: "inline-flex", alignItems: "center", gap: "8px", padding: "9px 13px", border: "1px solid var(--line)", borderRadius: "999px", background: "var(--white)", color: "var(--muted)", fontSize: ".78rem", fontWeight: 850 }}>
          INCIDENT DATE: JULY 2026
        </div>
      </section>

      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="card" style={{ borderTop: "4px solid #f4b400", padding: "30px" }}>
          <div className="eyebrow">CASE STATUS</div>
          <h2 style={{ marginTop: "10px" }}>Preliminary post-incident reconstruction</h2>
          <p style={{ maxWidth: "820px", lineHeight: 1.75 }}>
            This case is based on the victim's account and surviving financial records. The device was factory-reset after the incident, so the original APKs and local forensic evidence are unavailable. Technical explanations below are therefore presented as hypotheses unless supported by surviving records.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-intro">
          <div><div className="eyebrow">THE ATTACK CHAIN</div><h2>From entertainment to financial compromise.</h2></div>
          <p>Each step shows where trust was introduced and where control may have shifted.</p>
        </div>
        <div className="grid">
          {["Facebook movie", "Malicious website", "Two APKs", "VPN permission", "Device anomaly", "Financial activity", "External transfer", "Loan attempt"].map((step, index) => (
            <div className="card" key={step} style={{ position: "relative" }}>
              <div className="eyebrow">STEP {String(index + 1).padStart(2, "0")}</div>
              <h3>{step}</h3>
              {index < 7 && <span aria-hidden="true" style={{ position: "absolute", right: "18px", top: "18px", color: "#b87a00", fontWeight: 900 }}>→</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">TIMELINE</div><h2>What happened during the incident.</h2></div><p>The timeline separates the reported sequence from later technical interpretation.</p></div>
        <div style={{ display: "grid", gap: "0" }}>
          {timeline.map(([time, title, description]) => (
            <article key={`${time}-${title}`} style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: "22px", padding: "24px 0", borderTop: "1px solid var(--line)" }}>
              <strong style={{ color: "#b87a00", paddingTop: "3px" }}>{time}</strong>
              <div><h3 style={{ margin: "0 0 8px" }}>{title}</h3><p style={{ margin: 0, lineHeight: 1.7 }}>{description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">RED FLAGS</div><h2>Signals worth stopping for.</h2></div><p>Each warning sign is paired with the safer action that could have interrupted the attack chain.</p></div>
        <div className="grid">
          {redFlags.map(({ signal, lesson, action }) => (
            <div className="card incident-warning-card" key={signal}>
              <TriangleAlert size={24} className="incident-warning-icon" />
              <div className="incident-warning-label">WARNING SIGNAL</div>
              <p style={{ margin: 0, lineHeight: 1.65, fontWeight: 800 }}>{signal}</p>
              <div style={{ marginTop: "16px" }}>
                <div className="incident-warning-label">WHAT TO DO INSTEAD</div>
                <p style={{ margin: 0, lineHeight: 1.65 }}>{lesson}</p>
              </div>
              <p className="incident-warning-action">{action}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="grid">
          <div className="card" style={{ borderTop: "3px solid #2f8f62" }}>
            <CheckCircle2 size={23} style={{ marginBottom: "12px" }} />
            <div className="eyebrow">WHAT THE VICTIM DID RIGHT</div>
            <h3>He refused to enter the PIN.</h3>
            <p>When a message claimed an unfamiliar transaction had occurred and asked for his banking PIN, he questioned the request instead of supplying the credential.</p>
          </div>
          <div className="card" style={{ borderTop: "3px solid #b87a00" }}>
            <CircleHelp size={23} style={{ marginBottom: "12px" }} />
            <div className="eyebrow">WHAT REMAINS UNKNOWN</div>
            <h3>The exact technical mechanism.</h3>
            <p>The surviving information does not establish whether the phone was remotely controlled, cloned, manipulated through accessibility or another mechanism, or compromised in a different way.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">CONFIRMED / REPORTED / HYPOTHESIS</div><h2>Facts first. Hypotheses second.</h2></div><p>Keeping these categories separate is part of the lesson.</p></div>
        <div className="grid">
          <div className="card"><div className="eyebrow" style={{ color: "#2f8f62" }}>DOCUMENTED / REPORTED FACTS</div><ul style={{ lineHeight: 1.8 }}>{facts.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="card"><div className="eyebrow" style={{ color: "#b87a00" }}>TECHNICAL HYPOTHESES</div><ul style={{ lineHeight: 1.8 }}>{hypotheses.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </section>

      <section className="section">
        <div className="card incident-emergency-card" style={{ padding: "30px" }}>
          <div className="eyebrow emergency-title">IF THIS HAPPENS TO YOU</div>
          <h2 style={{ marginTop: "10px" }}>STOP. SECURE. VERIFY. REPORT.</h2>
          <div className="emergency-steps" aria-label="Emergency response steps">
            <div className="emergency-step">1. STOP</div>
            <div className="emergency-step">2. SECURE</div>
            <div className="emergency-step">3. VERIFY</div>
            <div className="emergency-step">4. REPORT</div>
          </div>
          <ol style={{ lineHeight: 1.8 }}>
            <li>Stop using the potentially compromised device for banking or other critical accounts.</li>
            <li>Use a known-clean device to contact affected financial providers immediately.</li>
            <li>Secure email and other critical accounts from the clean device and review active sessions.</li>
            <li>Preserve transaction records, timestamps, references and destination-account information.</li>
            <li>Do not reinstall or re-run the suspicious APK just to test it.</li>
            <li>Follow the provider's incident and recovery process and report the matter through appropriate channels.</li>
          </ol>
          <div style={{ marginTop: "24px", borderLeft: "3px solid #f4b400", padding: "14px 18px", background: "#111612" }}>
            <strong>The attack may begin before the money disappears.</strong>
            <p style={{ marginBottom: 0 }}>An unverified download can become a security problem for everything the device is trusted to access.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: "80px" }}>
        <Link className="button secondary" href="/incidents"><ArrowLeft size={17} /> Back to Incident Library</Link>
        <div style={{ marginTop: "24px", fontSize: "clamp(1.5rem,4vw,2.8rem)", fontWeight: 900, letterSpacing: "-.05em" }}>VERIFY BEFORE YOU TRUST.</div>
      </section>
    </main>
  );
}
