import Link from "next/link";
import { BookOpen, Clock3, FileWarning } from "lucide-react";
import IncidentLibraryClient from "@/components/IncidentLibraryClient";
import IncidentSubmissionCta from "@/components/IncidentSubmissionCta";

export default function IncidentsPage() {
  const evidenceCategories = [
    ["CONFIRMED", "Information supported by the available evidence."],
    ["REPORTED", "What the source or people involved said happened."],
    ["HYPOTHESIS", "A possible explanation that has not been established as fact."],
    ["UNKNOWN", "What the available evidence does not tell us yet."],
  ];

  return (
    <main>
      <section className="page-hero">
        <div className="eyebrow">REAL-WORLD CYBERSECURITY • NIGERIA + AFRICA</div>
        <h1>Incident Library</h1>
        <p>Real scams. Real attack chains. Real lessons.</p>
      </section>

      <IncidentLibraryClient />

      <section className="section" style={{ paddingTop: "10px" }}>
        <div
          className="incident-facts-banner"
          style={{
            background: "#080b09",
            color: "#f5f3ed",
            border: "1px solid #292f2b",
            borderTop: "4px solid #f4b400",
            borderRadius: "16px",
            padding: "30px",
            boxSizing: "border-box",
          }}
        >
          <div className="eyebrow" style={{ color: "#f4b400" }}>READ INCIDENTS DIFFERENTLY</div>
          <h2 style={{ marginTop: "10px", color: "#f4b400", fontSize: "clamp(2rem, 5vw, 3.2rem)", lineHeight: 1.02 }}>
            Facts first. <span style={{ color: "#ffffff" }}>Hypotheses second.</span>
          </h2>
          <p style={{ color: "#f5f3ed", maxWidth: "760px", lineHeight: 1.7 }}>
            A good incident report tells you what is known, what was reported, what is suspected and what remains unknown.
            That is how we turn real events into reliable cybersecurity education.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
              gap: "12px",
              marginTop: "20px",
            }}
          >
            {evidenceCategories.map(([label, explanation]) => (
              <div
                key={label}
                style={{
                  border: "1px solid #65706a",
                  borderRadius: "14px",
                  padding: "14px 15px",
                  background: "#0d110f",
                }}
              >
                <div style={{ color: "#f4b400", fontSize: ".78rem", fontWeight: 900, letterSpacing: ".04em" }}>{label}</div>
                <p style={{ color: "#d9dfdc", margin: "7px 0 0", fontSize: ".88rem", lineHeight: 1.5 }}>{explanation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "10px", paddingBottom: "10px" }}>
        <IncidentSubmissionCta />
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
