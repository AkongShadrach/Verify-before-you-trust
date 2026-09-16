"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, ShieldAlert, Smartphone, TriangleAlert } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Incident = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  country: string;
  category: string;
  severity: string;
  status: string;
  incident_date: string | null;
  incident_date_label: string | null;
  date_reported: string | null;
};

const fallback: Incident[] = [
  {
    id: "001",
    slug: "the-apk-trap",
    title: "The APK Trap",
    summary: "Movie download → APK → financial compromise",
    country: "Nigeria",
    category: "Mobile Malware",
    severity: "High",
    status: "Preliminary",
    incident_date: "2026-08-01",
    incident_date_label: "August 2026",
    date_reported: "2026-09-15",
  },
];

const emerging = [
  { title: "Malicious streaming APKs", text: "Entertainment and streaming content can be used as bait for untrusted Android applications.", icon: Smartphone },
  { title: "Financial-app compromise", text: "Device or session compromise can turn a legitimate financial app into a target for unauthorized activity.", icon: ShieldAlert },
  { title: "Fraudulent loan attempts", text: "Attackers may try to exploit a compromised financial identity for credit, not just steal an existing balance.", icon: TriangleAlert },
];

export default function IncidentLibraryClient() {
  const [incidents, setIncidents] = useState<Incident[]>(fallback);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [severity, setSeverity] = useState("All");
  const [country, setCountry] = useState("All");
  const [loading, setLoading] = useState(true);
  const [databaseReady, setDatabaseReady] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadIncidents() {
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from("incidents")
        .select("id, slug, title, summary, country, category, severity, status, incident_date, incident_date_label, date_reported")
        .eq("published", true)
        .order("incident_date", { ascending: false, nullsFirst: false })
        .order("date_reported", { ascending: false, nullsFirst: false });

      if (!active) return;
      if (!error && data) {
        setIncidents(data as Incident[]);
        setDatabaseReady(true);
      }
      setLoading(false);
    }
    loadIncidents();
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => ["All", ...Array.from(new Set(incidents.map((x) => x.category).filter(Boolean)))], [incidents]);
  const countries = useMemo(() => ["All", ...Array.from(new Set(incidents.map((x) => x.country).filter(Boolean)))], [incidents]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return incidents.filter((incident) => {
      const matchesQuery = !q || [incident.id, incident.title, incident.summary, incident.country, incident.category, incident.severity, incident.status]
        .join(" ").toLowerCase().includes(q);
      const matchesCategory = category === "All" || incident.category === category;
      const matchesSeverity = severity === "All" || incident.severity === severity;
      const matchesCountry = country === "All" || incident.country === country;
      return matchesQuery && matchesCategory && matchesSeverity && matchesCountry;
    });
  }, [incidents, query, category, severity, country]);

  return (
    <>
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

        <div style={{ display: "grid", gap: "14px", marginBottom: "22px" }}>
          <label style={{ position: "relative", display: "block" }}>
            <span className="sr-only">Search incidents</span>
            <Search size={19} aria-hidden="true" style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "#8a5a00" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search incidents, threats, countries or categories..."
              style={{ width: "100%", boxSizing: "border-box", padding: "15px 18px 15px 48px", border: "1px solid var(--line)", borderRadius: "14px", background: "var(--white)", font: "inherit", color: "inherit" }}
            />
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px" }}>
            <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)} style={filterStyle}>
              {categories.map((x) => <option key={x}>{x}</option>)}
            </select>
            <select aria-label="Filter by severity" value={severity} onChange={(e) => setSeverity(e.target.value)} style={filterStyle}>
              {['All', 'Low', 'Medium', 'High', 'Critical'].map((x) => <option key={x}>{x}</option>)}
            </select>
            <select aria-label="Filter by country" value={country} onChange={(e) => setCountry(e.target.value)} style={filterStyle}>
              {countries.map((x) => <option key={x}>{x}</option>)}
            </select>
          </div>
          <div style={{ fontSize: ".8rem", fontWeight: 800, color: "var(--muted)" }}>
            {loading ? "Loading incident records..." : `${filtered.length} ${filtered.length === 1 ? "incident" : "incidents"} shown`}
            {databaseReady && " • Live library • Newest incidents first"}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div style={{ display: "grid", gap: "20px" }}>
            {filtered.map((incident) => (
              <article key={incident.id} className="card" style={{ padding: "30px", borderTop: "4px solid #f4b400" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", marginBottom: "16px" }}>
                  <span className="eyebrow" style={{ margin: 0 }}>CASE {incident.id.padStart(3, "0")}</span>
                  <span style={{ fontSize: ".72rem", fontWeight: 800, color: "var(--muted)" }}>• {incident.status}</span>
                  <span style={{ fontSize: ".72rem", fontWeight: 900, color: "#8a5a00", border: "1px solid #e8c97c", borderRadius: "999px", padding: "4px 8px" }}>{incident.severity}</span>
                </div>
                <h2 style={{ margin: "0 0 8px", fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-.055em" }}>{incident.title}</h2>
                <p style={{ margin: "0 0 12px", fontSize: "1.05rem", fontWeight: 800, color: "#0b4f71", lineHeight: 1.5 }}>{incident.summary}</p>
                <p style={{ margin: "0 0 18px", color: "#8a5a00", fontSize: ".82rem", fontWeight: 900, letterSpacing: ".025em" }}>{incident.category} • {incident.country}</p>
                {incident.incident_date_label && <p style={{ margin: "0 0 8px", fontSize: ".82rem", color: "#0b4f71", fontWeight: 850 }}>Incident period: {incident.incident_date_label}</p>}
                {incident.date_reported && <p style={{ margin: "0 0 18px", fontSize: ".78rem", color: "var(--muted)", fontWeight: 750 }}>Source/advisory reported: {new Date(incident.date_reported + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</p>}
                <div className="actions" style={{ marginTop: "22px" }}>
                  <Link className="button primary" href={`/incidents/${incident.slug}`}>READ FULL INCIDENT <ArrowRight size={17} /></Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card" style={{ padding: "30px" }}>
            <div className="eyebrow">NO MATCHES</div>
            <h3>No incidents match those filters.</h3>
            <p>Try a broader search or reset the filters.</p>
          </div>
        )}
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
            return <article className="card" key={item.title}>
              <div style={{ width: "3rem", height: "3rem", display: "grid", placeItems: "center", borderRadius: "12px", background: "#f8f3e7", color: "#b87a00", marginBottom: "16px" }}><Icon size={23} /></div>
              <h3>{item.title}</h3><p>{item.text}</p>
            </article>;
          })}
        </div>
      </section>
    </>
  );
}

const filterStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  border: "1px solid var(--line)",
  borderRadius: "12px",
  background: "var(--white)",
  color: "inherit",
  font: "inherit",
  fontWeight: 750,
};
