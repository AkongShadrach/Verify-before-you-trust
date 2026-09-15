import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleHelp, TriangleAlert } from "lucide-react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Item = string | { [key: string]: string | number };
type Incident = {
  id: string; slug: string; title: string; summary: string; country: string; category: string;
  severity: string; status: string; date_reported: string | null;
  attack_chain: Item[]; timeline: Item[]; warning_signs: Item[]; confirmed_facts: Item[];
  hypotheses: Item[]; lessons: Item[]; response_steps: Item[]; related_tools: Item[]; related_learning: Item[];
};

const fallback: Incident = {
  id: "001", slug: "the-apk-trap", title: "The APK Trap", summary: "How a movie download became a financial attack",
  country: "Nigeria", category: "Mobile Malware • Financial Fraud • Social Engineering", severity: "High", status: "Preliminary",
  date_reported: "2026-09-15",
  attack_chain: ["Facebook movie", "Malicious website", "Two APKs", "VPN permission", "Device anomaly", "Financial activity", "External transfer", "Loan attempt"],
  timeline: [
    { time: "~4:10 PM", title: "Legitimate transaction", description: "The victim initiated a transfer of approximately ₦6,000 from First Save to the main FairMoney balance. The transaction reportedly completed successfully." },
    { time: "Immediately after", title: "Device becomes inaccessible", description: "The victim reports that an Android logo/reboot-type screen appeared and that he could not normally use the phone or access his applications." },
    { time: "4:13 PM", title: "Unauthorized balance movement", description: "More than ₦250,000 was moved from First Save to the main FairMoney balance. The victim says he did not initiate this transaction." },
    { time: "4:20 PM", title: "External transfer", description: "The funds were then moved from the main FairMoney balance to an external bank account." },
    { time: "After recovery", title: "Unauthorized activity discovered", description: "After regaining access to the phone, the victim reviewed the FairMoney account and discovered the transactions." },
    { time: "After recovery", title: "Loan attempt discovered", description: "An attempt to initiate a FairMoney loan exceeding ₦5 million was reportedly found. The loan had not been approved when the victim regained access." }
  ],
  warning_signs: [
    { signal: "External redirect", what_to_do: "Do not follow an external download path simply because it promises a movie, app or free service.", case_action: "He should have stopped before clicking the external download path." },
    { signal: "Direct APK download", what_to_do: "Do not download an unsecured APK from an unknown website. Verify the official app source first.", case_action: "He should not have downloaded or installed the APK." },
    { signal: "Two apps installing together", what_to_do: "Stop when an installation behaves differently from what you expected. Verify why a second application appeared.", case_action: "He should have stopped the installation and verified the second application." },
    { signal: "Sensitive VPN permission", what_to_do: "Do not grant a sensitive permission just to make an unfamiliar app work. Check what it enables and whether the app genuinely needs it.", case_action: "He should not have granted the VPN permission until the app and permission were independently verified." },
    { signal: "Unexpected device behaviour", what_to_do: "Treat unexplained reboots, lockouts or unusual system behaviour as a reason to stop using the device for critical accounts.", case_action: "He should have moved immediately to a known-clean device for critical financial activity." },
    { signal: "Suspicious banking message", what_to_do: "Never provide a banking PIN because a message claims it is needed to reverse or verify a transaction. Contact the bank through an official channel.", case_action: "He did not enter the PIN, which prevented that message from obtaining the credential." }
  ],
  confirmed_facts: [
    "The victim was following a Facebook movie/entertainment prompt.", "The link redirected him away from Google Play.",
    "Two APKs were reportedly downloaded/installed, including one presented as a TV application and another called Bado TV.",
    "The victim reports granting VPN permission.", "OPay repeatedly closed when he attempted an airtime transaction before the FairMoney incident.",
    "A suspicious FirstBank message asked for a PIN to reverse an unfamiliar transaction; the victim did not enter it.",
    "The surviving FairMoney records show the separate 4:13 PM and 4:20 PM transactions described in the case.",
    "The phone was later factory-reset, so the original APKs and local device evidence are unavailable."
  ],
  hypotheses: [
    "The malicious application may have interfered with the device or financial activity.",
    "The Android/reboot screen may have created a period in which the victim could not observe or respond to activity.",
    "The compromise could have involved remote control, accessibility abuse, credential/session compromise, VPN-related behaviour, or another mechanism.",
    "Phone cloning is one possible hypothesis, but the surviving information does not establish that the phone was cloned."
  ],
  lessons: [
    "Entertainment bait can become the entry point to a much larger attack.", "An official app store or independently verified official website is safer than an unknown APK download path.",
    "Sensitive permissions should be understood before they are granted.", "Unexpected device behaviour should trigger a pause and a move to a known-clean device for critical accounts.",
    "A suspicious message requesting a PIN should be treated as a separate warning signal and verified through the bank's official channel."
  ],
  response_steps: [
    "Stop using the potentially compromised device for banking or other critical accounts.", "Use a known-clean device to contact affected financial providers immediately.",
    "Secure email and other critical accounts from the clean device and review active sessions.", "Preserve transaction records, timestamps, references and destination-account information.",
    "Do not reinstall or re-run the suspicious APK just to test it.", "Follow the provider's incident and recovery process and report the matter through appropriate channels."
  ],
  related_tools: [
    { label: "Website / Link Checker", href: "/link-checker", reason: "Check suspicious links before opening or following an external download path." },
    { label: "Scam Analyzer", href: "/analyzer", reason: "Analyze suspicious messages, requests and social-engineering prompts." },
    { label: "Emergency Center", href: "/emergency", reason: "Follow first-response guidance when a device or financial account may be compromised." }
  ],
  related_learning: [
    { label: "Phishing & malicious links", href: "/learn", reason: "Learn how redirects, fake websites and urgency can manipulate a user into unsafe actions." },
    { label: "Emergency response", href: "/learn", reason: "Learn how to stop, preserve, secure, report and recover after an incident." },
    { label: "Evidence & lawful reporting", href: "/learn", reason: "Understand what information can be preserved and reported responsibly." }
  ]
};

function strings(items: Item[]) { return items.filter((x): x is string => typeof x === "string"); }
function objects(items: Item[]) { return items.filter((x): x is { [key: string]: string | number } => typeof x === "object"); }

export default async function IncidentDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let incident: Incident | null = null;
  if (supabase) {
    const { data } = await supabase.from("incidents").select("*").eq("slug", slug).eq("published", true).maybeSingle();
    if (data) incident = data as Incident;
  }
  if (!incident && slug === fallback.slug) incident = fallback;
  if (!incident) notFound();

  const chainStrings = strings(incident.attack_chain);
  const timeline = objects(incident.timeline);
  const warnings = objects(incident.warning_signs);
  const tools = objects(incident.related_tools);
  const learning = objects(incident.related_learning);
  const date = incident.date_reported ? new Date(incident.date_reported + "T00:00:00").toLocaleDateString("en-GB", { month: "long", year: "numeric" }) : "Date not available";

  return (
    <main>
      <style>{`.incident-emergency-card{background:#080b09!important;color:#f5f3ed!important;border:1px solid #292f2b!important}.incident-emergency-card h2,.incident-emergency-card li,.incident-emergency-card strong{color:#f5f3ed!important}.incident-emergency-card p{color:#c9d0cc!important}.incident-emergency-card .emergency-title{color:#f4b400!important;font-weight:900}.emergency-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:20px 0 24px}.emergency-step{border:1px solid rgba(244,180,0,.35);background:#111612;border-radius:12px;padding:14px 12px;text-align:center;color:#f5f3ed!important;font-weight:900;letter-spacing:.04em}@media(max-width:700px){.emergency-steps{grid-template-columns:repeat(2,1fr)}}.incident-warning-card{border-left:5px solid #d66a00!important;background:#fffaf0!important}.incident-warning-icon{color:#c84b1b!important}.incident-warning-label{color:#8e351d!important}.incident-case-action{border-top:1px solid #ead9c5;margin-top:16px;padding-top:14px;color:#6f2b18!important;font-weight:850}`}</style>
      <section className="page-hero">
        <div className="eyebrow">CASE {incident.id.padStart(3, "0")} • {incident.category.toUpperCase()}</div>
        <h1>{incident.title}</h1>
        <p style={{ color: "#0b4f71", fontWeight: 900, fontSize: "clamp(1.05rem,2.2vw,1.35rem)", lineHeight: 1.4 }}>{incident.summary}</p>
        <div style={{ marginTop: "14px", color: "#8a5a00", fontSize: ".78rem", fontWeight: 900, letterSpacing: ".025em" }}>{incident.category}</div>
        <div style={{ marginTop: "18px", display: "inline-flex", gap: "8px", padding: "9px 13px", border: "1px solid var(--line)", borderRadius: "999px", background: "var(--white)", color: "var(--muted)", fontSize: ".78rem", fontWeight: 850 }}>INCIDENT DATE: {date.toUpperCase()}</div>
      </section>

      <section className="section" style={{ paddingTop: "24px" }}><div className="card" style={{ borderTop: "4px solid #f4b400", padding: "30px" }}><div className="eyebrow">CASE STATUS</div><h2 style={{ marginTop: "10px" }}>{incident.status} post-incident reconstruction</h2><p style={{ maxWidth: "820px", lineHeight: 1.75 }}>This public case separates documented or reported facts from technical hypotheses. Personal victim information and raw evidence are not published.</p></div></section>

      <section className="section"><div className="section-intro"><div><div className="eyebrow">THE ATTACK CHAIN</div><h2>From the first trust decision to the financial activity.</h2></div><p>Each step shows where verification could have interrupted the chain.</p></div><div className="grid">{chainStrings.map((step, i) => <div className="card" key={step} style={{ position:"relative" }}><div className="eyebrow">STEP {String(i+1).padStart(2,"0")}</div><h3>{step}</h3>{i < chainStrings.length-1 && <span aria-hidden="true" style={{position:"absolute",right:18,top:18,color:"#b87a00",fontWeight:900}}>→</span>}</div>)}</div></section>

      {timeline.length > 0 && <section className="section"><div className="section-intro"><div><div className="eyebrow">TIMELINE</div><h2>What happened during the incident.</h2></div><p>The timeline separates the reported sequence from later technical interpretation.</p></div><div style={{display:"grid"}}>{timeline.map((x,i)=><article key={i} style={{display:"grid",gridTemplateColumns:"100px 1fr",gap:22,padding:"24px 0",borderTop:"1px solid var(--line)"}}><strong style={{color:"#b87a00",paddingTop:3}}>{String(x.time||"")}</strong><div><h3 style={{margin:"0 0 8px"}}>{String(x.title||"")}</h3><p style={{margin:0,lineHeight:1.7}}>{String(x.description||"")}</p></div></article>)}</div></section>}

      <section className="section"><div className="section-intro"><div><div className="eyebrow">RED FLAGS</div><h2>Signals worth stopping for.</h2></div><p>Recognize the signal, then learn the safer action.</p></div><div className="grid">{warnings.map((x,i)=><article className="card incident-warning-card" key={i}><TriangleAlert size={22} className="incident-warning-icon" style={{marginBottom:12}}/><div className="eyebrow incident-warning-label">WARNING SIGNAL</div><h3 style={{marginTop:8}}>{String(x.signal||"")}</h3><div className="eyebrow incident-warning-label" style={{marginTop:18}}>WHAT TO DO INSTEAD</div><p style={{lineHeight:1.65}}>{String(x.what_to_do||"")}</p><div className="incident-case-action">{String(x.case_action||"")}</div></article>)}</div></section>

      <section className="section"><div className="grid"><div className="card" style={{borderTop:"3px solid #2f8f62"}}><CheckCircle2 size={23} style={{marginBottom:12}}/><div className="eyebrow">WHAT THE VICTIM DID RIGHT</div><h3>He refused to enter the PIN.</h3><p>When a message claimed an unfamiliar transaction had occurred and asked for his banking PIN, he questioned the request instead of supplying the credential.</p></div><div className="card" style={{borderTop:"3px solid #b87a00"}}><CircleHelp size={23} style={{marginBottom:12}}/><div className="eyebrow">WHAT REMAINS UNKNOWN</div><h3>The exact technical mechanism.</h3><p>{strings(incident.hypotheses).join(" ")}</p></div></div></section>

      <section className="section"><div className="section-intro"><div><div className="eyebrow">FACTS / HYPOTHESES</div><h2>Facts first. Hypotheses second.</h2></div><p>Keeping these categories separate is part of the lesson.</p></div><div className="grid"><div className="card"><div className="eyebrow" style={{color:"#2f8f62"}}>DOCUMENTED / REPORTED FACTS</div><ul style={{lineHeight:1.8}}>{strings(incident.confirmed_facts).map(x=><li key={x}>{x}</li>)}</ul></div><div className="card"><div className="eyebrow" style={{color:"#b87a00"}}>TECHNICAL HYPOTHESES</div><ul style={{lineHeight:1.8}}>{strings(incident.hypotheses).map(x=><li key={x}>{x}</li>)}</ul></div></div></section>

      <section className="section"><div className="grid"><div className="card"><div className="eyebrow" style={{color:"#0b4f71"}}>LESSONS FROM THIS CASE</div><ul style={{lineHeight:1.8}}>{strings(incident.lessons).map(x=><li key={x}>{x}</li>)}</ul></div><div className="card"><div className="eyebrow" style={{color:"#8a5a00"}}>WHAT TO DO NOW</div><ol style={{lineHeight:1.8}}>{strings(incident.response_steps).map(x=><li key={x}>{x}</li>)}</ol></div></div></section>

      <section className="section"><div className="grid"><div className="card" style={{borderTop:"4px solid #0b4f71"}}><div className="eyebrow">VERIFY TOOLS</div><h2>Use the right tool for the warning.</h2>{tools.map((x,i)=><div key={i} style={{marginTop:16,paddingTop:16,borderTop:i?"1px solid var(--line)":"0"}}><Link href={String(x.href||"#")} style={{fontWeight:900,color:"#0b4f71"}}>{String(x.label||"")} →</Link><p style={{margin:"6px 0 0",lineHeight:1.55}}>{String(x.reason||"")}</p></div>)}</div><div className="card" style={{borderTop:"4px solid #f4b400"}}><div className="eyebrow">KEEP LEARNING</div><h2>Turn the incident into a security habit.</h2>{learning.map((x,i)=><div key={i} style={{marginTop:16,paddingTop:16,borderTop:i?"1px solid var(--line)":"0"}}><Link href={String(x.href||"/learn")} style={{fontWeight:900,color:"#8a5a00"}}>{String(x.label||"")} →</Link><p style={{margin:"6px 0 0",lineHeight:1.55}}>{String(x.reason||"")}</p></div>)}</div></div></section>

      <section className="section"><div className="card incident-emergency-card" style={{padding:"30px"}}><div className="eyebrow emergency-title">IF THIS HAPPENS TO YOU</div><h2 style={{marginTop:10}}>STOP. SECURE. VERIFY. REPORT.</h2><div className="emergency-steps"><div className="emergency-step">1. STOP</div><div className="emergency-step">2. SECURE</div><div className="emergency-step">3. VERIFY</div><div className="emergency-step">4. REPORT</div></div><ol style={{lineHeight:1.8}}>{strings(incident.response_steps).map(x=><li key={x}>{x}</li>)}</ol></div></section>

      <section className="section" style={{paddingBottom:80}}><Link className="button secondary" href="/incidents"><ArrowLeft size={17}/> Back to Incident Library</Link><div style={{marginTop:24,fontSize:"clamp(1.5rem,4vw,2.8rem)",fontWeight:900,letterSpacing:"-.05em"}}>VERIFY BEFORE YOU TRUST.</div></section>
    </main>
  );
}
