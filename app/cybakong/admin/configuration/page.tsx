"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, RefreshCw, ShieldCheck, Settings, Server, Database, KeyRound, CheckCircle2, AlertTriangle, ExternalLink, LockKeyhole } from "lucide-react";

type Config = {
  generated_at: string; environment: string; network: string;
  root_admin: { pi_uid: string; username: string; verified: boolean };
  environment_variables: { key: string; label: string; configured: boolean; required: boolean; sensitive: boolean }[];
  database: { status: string; tables: { name: string; status: string; records: number | null; note: string }[] };
  management_note: string;
};
const pretty = (v: string) => v.replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());

export default function RootAdminPlatformConfigurationPage() {
  const [data, setData] = useState<Config | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function load() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/cybakong/admin/configuration", { credentials: "same-origin", cache: "no-store" });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || "Configuration could not be loaded.");
      setData(payload);
    } catch (e) { setError(e instanceof Error ? e.message : "Configuration could not be loaded."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);
  const configuredCount = data?.environment_variables.filter(v => v.configured).length || 0;
  const requiredCount = data?.environment_variables.filter(v => v.required).length || 0;
  const requiredReady = data?.environment_variables.filter(v => v.required && v.configured).length || 0;

  return <div className="ct-config-shell">
    <CyberTrustNavigation />
    <main className="ct-config-main"><div className="ct-config-wrap">
      <Link href="/cybakong/admin" className="ct-config-back"><ArrowLeft size={16}/> Root Admin Control Panel</Link>
      <header className="ct-config-hero">
        <span className="ct-config-eyebrow"><ShieldCheck size={16}/> MODULE 11 · ROOT ADMIN ONLY</span>
        <h1>Platform <b>Configuration</b></h1>
        <p>Inspect deployment settings, security configuration and critical database connections for the CybaKong public CybaKong platform.</p>
        <div className="ct-config-hero-bottom"><span><LockKeyhole size={14}/> Read-only configuration inspection</span><button onClick={() => void load()} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/> Refresh status</button></div>
      </header>

      {loading && <div className="ct-config-state"><RefreshCw className="spin"/> Inspecting platform configuration…</div>}
      {error && <div className="ct-config-error"><AlertTriangle size={18}/><span>{error}</span><button onClick={() => void load()}>Retry</button></div>}
      {data && <>
        <section className="ct-config-summary">
          <article><span>DEPLOYMENT</span><strong>{pretty(data.environment)}</strong><small>Runtime environment</small></article>
          <article><span>PI NETWORK</span><strong>{data.network}</strong><small>Resolved payment network</small></article>
          <article><span>REQUIRED SETTINGS</span><strong>{requiredReady}/{requiredCount}</strong><small>{configuredCount} of {data.environment_variables.length} variables detected</small></article>
        </section>

        <section className="ct-config-section">
          <div className="ct-config-heading"><span className="ct-config-icon"><KeyRound size={19}/></span><div><h2>Environment & security</h2><p>Presence checks only — secret values are never displayed</p></div></div>
          <div className="ct-config-list">{data.environment_variables.map(item => <div className="ct-config-row" key={item.key}>
            <div className="ct-config-item"><strong>{item.label}</strong><small>{item.key}{item.sensitive ? " · protected value" : ""}{!item.required ? " · optional override" : ""}</small></div>
            <span className={item.configured ? "ct-config-pill good" : item.required ? "ct-config-pill bad" : "ct-config-pill neutral"}>{item.configured ? <><CheckCircle2 size={14}/> Configured</> : item.required ? <><AlertTriangle size={14}/> Missing</> : "Not set"}</span>
          </div>)}</div>
        </section>

        <section className="ct-config-section">
          <div className="ct-config-heading"><span className="ct-config-icon"><Database size={19}/></span><div><h2>Database connections</h2><p>Server-side checks against critical public CybaKong platform tables</p></div><span className={"ct-config-pill " + (data.database.status === "connected" ? "good" : "bad")}>{data.database.status === "connected" ? "Connected" : "Degraded"}</span></div>
          <div className="ct-config-list">{data.database.tables.map(table => <div className="ct-config-row" key={table.name}>
            <div className="ct-config-item"><strong>{table.name}</strong><small>{table.note}</small></div>
            <span className={table.status === "connected" ? "ct-config-pill good" : "ct-config-pill bad"}>{table.status === "connected" ? <><CheckCircle2 size={14}/> Available · {table.records ?? 0}</> : <><AlertTriangle size={14}/> Unavailable</>}</span>
          </div>)}</div>
        </section>

        <section className="ct-config-section">
          <div className="ct-config-heading"><span className="ct-config-icon"><ShieldCheck size={19}/></span><div><h2>Root Admin identity</h2><p>Current signed Pi identity and authorization check</p></div><span className="ct-config-pill good"><CheckCircle2 size={14}/> Verified</span></div>
          <div className="ct-config-identity"><div><small>PI USERNAME</small><strong>{data.root_admin.username}</strong></div><div><small>PI UID</small><code>{data.root_admin.pi_uid}</code></div></div>
        </section>

        <aside className="ct-config-note"><AlertTriangle size={18}/><div><strong>Where configuration changes are made</strong><p>{data.management_note}</p><a href="https://vercel.com/dashboard" target="_blank" rel="noreferrer">Open Vercel project settings <ExternalLink size={13}/></a></div></aside>
        <p className="ct-config-updated">Last checked: {new Date(data.generated_at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</p>
      </>}
    </div></main>
    <style jsx>{`
      .ct-config-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-config-main{margin-left:260px;min-height:100vh;padding:38px 34px 70px}.ct-config-wrap{max-width:1040px;margin:0 auto}.ct-config-back{display:inline-flex;align-items:center;gap:8px;margin-bottom:18px;color:#8fcac8;text-decoration:none;font-size:12px;font-weight:800}
      .ct-config-hero{padding:27px;border:1px solid #20505a;border-radius:20px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.18),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}.ct-config-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:900;letter-spacing:.13em}.ct-config-hero h1{margin:16px 0 7px;color:#e8f5f5;font-size:clamp(30px,5vw,44px);letter-spacing:-.05em}.ct-config-hero h1 b{color:#69d6cb}.ct-config-hero p{max-width:700px;color:#a9c6cc;font-size:13px;line-height:1.7}.ct-config-hero-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}.ct-config-hero-bottom span{display:flex;align-items:center;gap:7px;color:#a6d7d4;font-size:11px}.ct-config-hero-bottom button{display:flex;align-items:center;gap:8px;padding:9px 12px;border:1px solid #34766f;border-radius:9px;background:#12434a;color:#dffaf6;font-size:11px;font-weight:800;cursor:pointer}.ct-config-hero-bottom button:disabled{opacity:.6}
      .ct-config-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:20px 0}.ct-config-summary article{display:grid;gap:6px;padding:15px;border:1px solid #244b56;border-radius:13px;background:#0b2632}.ct-config-summary span{color:#7fa7b0;font-size:9px;font-weight:900;letter-spacing:.1em}.ct-config-summary strong{color:#83e2d8;font-size:19px}.ct-config-summary small{color:#91aeb6;font-size:10px}
      .ct-config-section{margin-top:18px;padding:18px;border:1px solid #244b56;border-radius:15px;background:#0b2632}.ct-config-heading{display:flex;align-items:center;gap:12px;margin-bottom:14px}.ct-config-heading>div{flex:1}.ct-config-heading h2{margin:0 0 4px;color:#e4f5f2;font-size:16px}.ct-config-heading p{margin:0;color:#91aeb6;font-size:11px;line-height:1.5}.ct-config-icon{display:grid;place-items:center;width:40px;height:40px;border:1px solid #2e7774;border-radius:11px;background:#12434a;color:#7de0d4}.ct-config-list{display:grid;gap:0}.ct-config-row{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:13px 0;border-top:1px solid #1c414b}.ct-config-item{display:grid;gap:5px;min-width:0}.ct-config-item strong{color:#dcefed;font-size:12px;overflow-wrap:anywhere}.ct-config-item small{color:#83a7af;font-size:10px;overflow-wrap:anywhere}.ct-config-pill{display:inline-flex;align-items:center;gap:5px;flex:0 0 auto;padding:5px 8px;border:1px solid #405c62;border-radius:20px;color:#b1c7cb;font-size:9px;font-weight:900;text-transform:uppercase}.ct-config-pill.good{border-color:#34766f;color:#a6eadf;background:#103b40}.ct-config-pill.bad{border-color:#75424a;color:#ffc4cd;background:#3a2029}.ct-config-pill.neutral{color:#9db4b8}
      .ct-config-identity{display:grid;grid-template-columns:1fr 2fr;gap:12px;padding-top:10px}.ct-config-identity>div{display:grid;gap:7px}.ct-config-identity small{color:#7fa7b0;font-size:9px;font-weight:900;letter-spacing:.1em}.ct-config-identity strong,.ct-config-identity code{color:#dcefed;font-size:12px;overflow-wrap:anywhere}.ct-config-note{display:flex;gap:12px;margin-top:18px;padding:15px;border:1px solid #655b38;border-radius:12px;background:#29291e;color:#eadca9;font-size:12px;line-height:1.6}.ct-config-note>svg{flex:0 0 auto;margin-top:2px}.ct-config-note strong{color:#f4e7b7}.ct-config-note p{margin:5px 0 9px;color:#c9bd98}.ct-config-note a{display:inline-flex;align-items:center;gap:5px;color:#9fe2d9;text-decoration:none;font-weight:800}.ct-config-updated{margin:13px 2px;color:#7599a2;font-size:10px}.ct-config-state,.ct-config-error{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:22px;padding:24px;border:1px solid #244b56;border-radius:13px;background:#0b2632;color:#a9c7cd;font-size:12px}.ct-config-error{justify-content:flex-start;border-color:#75424a;color:#ffc4cd}.ct-config-error button{margin-left:auto;padding:7px 11px;border:1px solid #75424a;border-radius:8px;background:#3a2029;color:#ffc4cd}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
      @media(max-width:900px){.ct-config-main{margin-left:0;padding:78px 16px 45px}}@media(max-width:620px){.ct-config-hero{padding:21px}.ct-config-summary{grid-template-columns:1fr;gap:8px}.ct-config-summary article{padding:12px}.ct-config-row{align-items:flex-start;flex-direction:column;gap:9px}.ct-config-identity{grid-template-columns:1fr}.ct-config-hero-bottom{align-items:flex-start;flex-direction:column}}
    `}</style>
  </div>;
}
