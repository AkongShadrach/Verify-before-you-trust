import Link from "next/link";
import { ArrowRight, BookOpen, Clock3, FileWarning, ShieldAlert, Smartphone, TriangleAlert } from "lucide-react";

const incidents = [
  {
    number: "CASE 001",
    title: "The APK Trap",
    subtitle: "How a movie download became a financial attack",
    category: "Mobile Malware • Financial Fraud • Social Engineering",
    status: "Preliminary reconstruction",
    summary:
      "A victim following a Facebook movie prompt was redirected away from Google Play and downloaded two APKs. After a reported VPN-permission request, the phone became inaccessible during a short window in which unauthorized FairMoney transactions occurred, followed by an attempted high-value loan.",
    chain: "Facebook movie → malicious site → APKs → permission → device anomaly → financial activity",
    lesson: "An app offered for harmless entertainment can become the entry point to a much larger attack.",
    href: "/incidents/the-apk-trap",
  },
];

const emerging = [
  { title: "Malicious streaming APKs", text: "Entertainment and streaming content can be used as bait for untrusted Android applications.", icon: Smartphone },
  { title: "Financial-app compromise", text: "Device or session compromise can turn a legitimate financial app into a target for unauthorized activity.", icon: ShieldAlert },
  { title: "Fraudulent loan attempts", text: "Attackers may try to exploit a compromised financial identity for credit, not just steal an existing balance.", icon: TriangleAlert },
];

export default function IncidentsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="eyebrow">REAL-WORLD CYBERSECURITY • NIGERIA + AFRICA</div>
        <h1>Incident Library</h1>
        <p>Real scams. Real attack chains. Real lessons.</p>
      </section>

      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="section-intro">
          <div>
            <div className="eyebrow">WHY THIS LIBRARY EXISTS</div>
            <h2>Learn from what actually happened.</h2>
          </div>
          <p>
            These cases turn real-world incidents into practical lessons. We separate confirmed evidence,
            victim-reported observations and technical hypotheses so that readers can learn without confusing
            suspicion with fact.
          </p>
        </div>

        <div style={{ display: "grid", gap: "20px" }}>
          {incidents.map((incident) => (
            <article key={incident.number} className="card" style={{ padding: "30px", borderTop: "4px solid #f4b400" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", marginBottom: "16px" }}>
                <span className="eyebrow" style={{ margin: 0 }}>{incident.number}</span>
                <span style={{ fontSize: ".72rem", fontWeight: 800, color: "var(--muted)" }}>• {incident.status}</span>
              </div>
              <h2 style={{ margin: "0 0 8px", fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-.055em" }}>{incident.title}</h2>
              <p style={{ margin: "0 0 12px", fontSize: "1.18rem", fontWeight: 900, color: "#0b4f71", lineHeight: 1.35 }}>{incident.subtitle}</p>
              <p style={{ margin: "0 0 18px", color: "#8a5a00", fontSize: ".82rem", fontWeight: 900, letterSpacing: ".025em" }}>{incident.category}</p>
              <p style={{ maxWidth: "820px", fontSize: "1.03rem", lineHeight: 1.7 }}>{incident.summary}</p>

              <div style={{ marginTop: "22px", padding: "16px 18px", background: "#f8fbfc", border: "1px solid var(--line)", borderRadius: "12px" }}>
                <div className="eyebrow" style={{ marginBottom: "8px" }}>ATTACK CHAIN</div>
                <strong style={{ lineHeight: 1.6 }}>{incident.chain}</strong>
              </div>

              <div style={{ marginTop: "18px", padding: "16px 18px", borderLeft: "3px solid #f4b400", background: "#fffaf0" }}>
                <div className="eyebrow" style={{ marginBottom: "8px" }}>KEY LESSON</div>
                <strong style={{ lineHeight: 1.6 }}>{incident.lesson}</strong>
              </div>

              <div className="actions" style={{ marginTop: "22px" }}>
                <Link className="button primary" href={incident.href}>READ FULL INCIDENT <ArrowRight size={17} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: "10px" }}>
        <div className="section-intro">
          <div>
            <div className="eyebrow">EMERGING THREATS</div>
            <h2>What we are watching.</h2>
          </div>
          <p>Emerging techniques are tracked separately until there is enough evidence to treat them as a documented incident.</p>
        </div>
        <div className="grid">
          {emerging.map((item) => {
            const Icon = item.icon;
            return (
              <article className="card" key={item.title}>
                <div style={{ width: "3rem", height: "3rem", display: "grid", placeItems: "center", borderRadius: "12px", background: "#f8f3e7", color: "#b87a00", marginBottom: "16px" }}>
                  <Icon size={23} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section" style={{ paddingTop: "10px" }}>
        <div className="card" style={{ background: "#080b09", color: "#ffffff", border: "1px solid #292f2b", borderTop: "4px solid #f4b400" }}>
          <div className="eyebrow" style={{ color: "#f4b400" }}>READ INCIDENTS DIFFERENTLY</div>
          <h2 style={{ color: "#ffffff", marginTop: "10px", fontSize: "clamp(2rem, 5vw, 3.2rem)", lineHeight: 1.02 }}>
            <span style={{ color: "#f4b400" }}>Facts first.</span> Hypotheses second.
          </h2>
          <p style={{ color: "#ffffff", maxWidth: "760px", lineHeight: 1.7 }}>
            A good incident report tells you what is known, what was reported, what is suspected and what remains unknown.
            That is how we turn real events into reliable cybersecurity education.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "20px" }}>
            <span style={{ border: "1px solid #65706a", color: "#ffffff", padding: "10px 13px", borderRadius: "999px", fontSize: ".78rem", fontWeight: 900 }}>CONFIRMED</span>
            <span style={{ border: "1px solid #65706a", color: "#ffffff", padding: "10px 13px", borderRadius: "999px", fontSize: ".78rem", fontWeight: 900 }}>REPORTED</span>
            <span style={{ border: "1px solid #65706a", color: "#ffffff", padding: "10px 13px", borderRadius: "999px", fontSize: ".78rem", fontWeight: 900 }}>HYPOTHESIS</span>
            <span style={{ border: "1px solid #65706a", color: "#ffffff", padding: "10px 13px", borderRadius: "999px", fontSize: ".78rem", fontWeight: 900 }}>UNKNOWN</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "10px", paddingBottom: "80px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", color: "var(--muted)", fontSize: ".85rem", fontWeight: 750 }}>
          <FileWarning size={17} />
          <span>Case library is designed for education and awareness. Personal victim information is not published.</span>
          <Clock3 size={17} style={{ marginLeft: "8px" }} />
          <span>Cases can be updated as new evidence becomes available.</span>
          <BookOpen size={17} style={{ marginLeft: "8px" }} />
          <Link href="/learn" style={{ color: "var(--blue2)", fontWeight: 900 }}>Continue learning →</Link>
        </div>
      </section>
    </main>
  );
}
