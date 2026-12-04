"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, LoaderCircle, ShieldCheck, Target, Trophy, AlertTriangle, History, RefreshCw } from "lucide-react";
import PublicPremiumGate from "@/components/cybakong/PublicPremiumGate";

type ClinicType = "personal" | "business";
type Question = { id: string; title: string; prompt: string; why: string; recommendation: string; weight: number };
type Domain = { id: string; title: string; description: string; questions: Question[] };
type Attempt = { id: string; assessment_type: string; domain_id: string; domain_title: string; organisation_name: string | null; overall_score: number; risk_level: string; completed_at: string; recommendations: { title: string; recommendation: string; reason: string }[] };
type Data = { personalDomains: Domain[]; businessDomains: Domain[]; history: Attempt[]; entitlement: { isPremium: boolean }; usage: { personalAssessments: number; businessAssessments: number } };
type Props = { type: ClinicType };

const personalOptions = [
  ["consistently", "Consistently", "I have this protection in place and use it regularly."],
  ["sometimes", "Sometimes", "I do this, but not every time."],
  ["no", "No", "I do not currently follow this practice."],
  ["not_sure", "Not sure", "I am unsure whether this protection is in place."],
  ["not_applicable", "Not applicable", "This control genuinely does not apply to me."],
];
const businessOptions = [
  ["implemented", "Implemented", "The control is in place and operating."],
  ["partially_implemented", "Partially implemented", "It exists, but coverage is incomplete."],
  ["not_implemented", "Not implemented", "The organisation does not currently have this control."],
  ["not_known", "Not known", "I cannot confirm whether this control exists."],
  ["not_applicable", "Not applicable", "This control genuinely does not apply."],
];

export default function SecurityClinicAssessment({ type }: Props) {
  const [data, setData] = useState<Data | null>(null);
  const [domainId, setDomainId] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [organisation, setOrganisation] = useState("");
  const [organisationType, setOrganisationType] = useState("");
  const [respondentRole, setRespondentRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Attempt | null>(null);
  const [reward, setReward] = useState(0);
  const [premiumGateOpen, setPremiumGateOpen] = useState(false);
  const [premiumMessage, setPremiumMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/cybakong/security-clinic", { credentials: "same-origin", cache: "no-store" });
      const json = await response.json().catch(() => ({}));
      if (response.status === 401) { window.location.href = "/login?next=" + encodeURIComponent(type === "personal" ? "/cybakong/security-clinic/personal" : "/cybakong/security-clinic/business"); return; }
      if (!response.ok) throw new Error(json.error || "Could not load your Security Clinic.");
      setData(json);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load your Security Clinic.");
    } finally { setLoading(false); }
  }, [type]);

  useEffect(() => { void load(); }, [load]);

  const domains = useMemo(() => type === "personal" ? data?.personalDomains ?? [] : data?.businessDomains ?? [], [data, type]);
  const domain = domains.find((item) => item.id === domainId);
  const options = type === "personal" ? personalOptions : businessOptions;
  const answered = domain ? domain.questions.filter((question) => Boolean(answers[question.id])).length : 0;
  const complete = Boolean(domain && answered === domain.questions.length);
  const isPremium = Boolean(data?.entitlement.isPremium);
  const used = type === "personal" ? data?.usage.personalAssessments ?? 0 : data?.usage.businessAssessments ?? 0;
  const freeLimit = type === "personal" ? 2 : 1;

  function selectDomain(id: string) { setDomainId(id); setAnswers({}); setResult(null); setError(""); }

  async function submit() {
    if (!domain || !complete || busy) return;
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/cybakong/security-clinic", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, domainId, answers, organisationName: organisation, organisationType, respondentRole }),
      });
      const json = await response.json().catch(() => ({}));
      if (response.status === 402 && json.code === "PREMIUM_REQUIRED") {
        setPremiumMessage(json.error || "Your free assessment allowance has been used.");
        setPremiumGateOpen(true);
        return;
      }
      if (!response.ok) throw new Error(json.error || "Your assessment could not be saved.");
      setResult(json.attempt);
      setReward(Number(json.reward?.xpAwarded ?? json.reward?.xp_awarded ?? 0));
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your assessment could not be saved.");
    } finally { setBusy(false); }
  }

  const score = Number(result?.overall_score ?? 0);
  const scoreColor = score >= 80 ? "#59d2a5" : score >= 60 ? "#e7bd69" : "#f08080";

  return (
    <main className="cybakong-academy-page ct-public-workspace ct-public-clinic-detail">
      <PublicPremiumGate open={premiumGateOpen} onClose={() => setPremiumGateOpen(false)} returnTo={type === "personal" ? "/cybakong/security-clinic/personal" : "/cybakong/security-clinic/business"} message={premiumMessage || "Upgrade to CybaKong Premium to continue using the Security Clinic."} />
      <Link href="/cybakong/security-clinic" className="cybakong-academy-back"><ArrowLeft size={16}/> My Security Clinic</Link>
      <header className="cybakong-academy-heading">
        <div className="eyebrow"><ShieldCheck size={15} style={{ display: "inline", verticalAlign: "middle" }}/> {type === "personal" ? "PERSONAL SECURITY HEALTH CHECK" : "ORGANISATIONAL SECURITY HEALTH CHECK"}</div>
        <h1>{type === "personal" ? "Personal Security" : "Business Security"}</h1>
        <p>{type === "personal" ? "Assess your everyday security habits across your accounts, devices, identity, money and privacy. Get a clear picture of what is working and what to strengthen." : "Assess how your organisation protects staff, customer information, devices, payments, networks and continuity of operations."}</p>
      </header>

      {loading ? <p className="clinic-loading"><LoaderCircle className="clinic-spin"/> Loading your assessment…</p> : <>
        <div className="clinic-allowance"><ClipboardCheck size={17}/>{isPremium ? "Premium access: unlimited assessments." : Math.max(0, freeLimit - used) + " of " + freeLimit + " free " + (type === "personal" ? "personal domain assessments" : "business assessment") + " remaining"} <span>· 25 XP per completed assessment</span></div>
        {error && <div className="clinic-error" role="alert"><AlertTriangle size={17}/>{error}</div>}

        {result ? <section className="clinic-result ct-public-panel">
          <div className="eyebrow"><CheckCircle2 size={15} style={{ display: "inline", verticalAlign: "middle" }}/> ASSESSMENT COMPLETED</div>
          <h2>{result.domain_title}</h2>
          <div className="clinic-score" style={{ color: scoreColor }}>{Math.round(score)}<small>/100</small></div>
          <strong className="clinic-risk">{result.risk_level.toUpperCase()} RISK</strong>
          <p>You have earned {reward} XP. Use the recommendations below to strengthen your security.</p>
          <h3>Recommended improvements</h3>
          {(result.recommendations || []).map((item, index) => <article key={index}><strong>{item.title}</strong><p>{item.recommendation}</p><small>{item.reason}</small></article>)}
          <button type="button" onClick={() => { setResult(null); setDomainId(""); setAnswers({}); setError(""); }}><RefreshCw size={15}/> Start another assessment</button>
        </section> : <>
          <section className="clinic-panel ct-public-panel">
            <div className="clinic-section-heading"><span className="eyebrow">STEP 1</span><h2>Choose a security domain</h2><p>Select the area you want to assess. Each domain contains a set of practical security controls.</p></div>
            <div className="clinic-domains">{domains.map((item) => <button type="button" key={item.id} className={domainId === item.id ? "selected" : ""} onClick={() => selectDomain(item.id)}><strong>{item.title}</strong><small>{item.description}</small><span>{item.questions.length} controls <ArrowRight size={14}/></span></button>)}</div>
            {type === "business" && <div className="clinic-business-fields">
              <label>Organisation name<input value={organisation} onChange={(event) => setOrganisation(event.target.value)} placeholder="Enter organisation name"/></label>
              <label>Organisation type<select value={organisationType} onChange={(event) => setOrganisationType(event.target.value)}><option value="">Select organisation type</option><option value="small_business">Small business</option><option value="medium_business">Medium business</option><option value="school">School or educational institution</option><option value="nonprofit">Non-profit / NGO</option><option value="community_group">Community group</option><option value="other">Other</option></select></label>
              <label>Your role<select value={respondentRole} onChange={(event) => setRespondentRole(event.target.value)}><option value="">Select your role</option><option value="owner">Owner</option><option value="director">Director</option><option value="it_admin">IT administrator</option><option value="operations">Operations</option><option value="staff">Staff member</option><option value="consultant">Consultant</option><option value="other">Other</option></select></label>
            </div>}
          </section>

          {domain && <section className="clinic-panel ct-public-panel">
            <div className="clinic-section-heading"><span className="eyebrow">STEP 2 · {answered}/{domain.questions.length} ANSWERED</span><h2>{domain.title}</h2><p>Answer honestly. “Not applicable” is excluded from your score.</p></div>
            <div className="clinic-progress"><span style={{ width: (answered / domain.questions.length * 100) + "%" }}/></div>
            {domain.questions.map((question, index) => <article className="clinic-question" key={question.id}>
              <small>CONTROL {index + 1} OF {domain.questions.length}</small><h3>{question.title}</h3><p>{question.prompt}</p>
              <div className="clinic-options">{options.map(([value, label, hint]) => <label key={value} className={answers[question.id] === value ? "chosen" : ""}><input type="radio" name={question.id} checked={answers[question.id] === value} onChange={() => setAnswers((current) => ({ ...current, [question.id]: value }))}/><span><strong>{label}</strong><small>{hint}</small></span></label>)}</div>
              <details><summary>Why this matters</summary><p>{question.why}</p></details>
            </article>)}
            <div className="clinic-submit-row"><div><strong>{answered} of {domain.questions.length} controls answered</strong><small>Complete every question to submit this assessment.</small></div><button className="clinic-submit" type="button" disabled={!complete || busy || (type === "business" && (organisation.trim().length < 2 || !organisationType || !respondentRole))} onClick={() => void submit()}>{busy ? <><LoaderCircle className="clinic-spin"/> Saving…</> : <>Complete assessment <ArrowRight size={16}/></>}</button></div>
          </section>}
        </>}

        <section className="clinic-panel ct-public-panel clinic-history-panel"><h2><History size={18}/> Assessment history</h2>{(data?.history ?? []).filter((item) => item.assessment_type === type).length === 0 ? <p>No completed {type} assessments yet.</p> : (data?.history ?? []).filter((item) => item.assessment_type === type).map((item) => <article className="clinic-history" key={item.id}><span><strong>{item.domain_title}</strong><small>{new Date(item.completed_at).toLocaleDateString("en-NG", { dateStyle: "medium" })}{item.organisation_name ? " · " + item.organisation_name : ""}</small></span><b>{item.overall_score}/100 · {item.risk_level}</b></article>)}</section>
      </>}
      <style jsx>{`
        .clinic-allowance{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:18px auto;padding:13px 15px;max-width:1180px;border:1px solid rgba(83,198,189,.25);border-radius:13px;background:linear-gradient(145deg,#102a3a,#0b202e);color:#a9bdcb;font-size:.82rem}.clinic-allowance svg{color:#53c6bd}.clinic-allowance span{color:#7894a5}
        .clinic-panel,.clinic-result{max-width:1180px;margin:18px auto;padding:clamp(17px,3vw,25px);border:1px solid rgba(120,166,190,.2);border-radius:18px;background:linear-gradient(145deg,#102a3a,#0b202e);color:#eaf2f8}.clinic-panel h2,.clinic-result h2{margin:5px 0 10px;color:#fff;font-size:1.35rem}.clinic-section-heading>p,.clinic-panel>p,.clinic-result>p{color:#a9bdcb;font-size:.88rem;line-height:1.7}.eyebrow{color:#53c6bd;font-size:.68rem;font-weight:900;letter-spacing:.12em}
        .clinic-domains{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin-top:18px}.clinic-domains button{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0;padding:17px;text-align:left;border:1px solid rgba(120,166,190,.25);border-radius:13px;background:#0b202e;color:#eaf2f8;cursor:pointer}.clinic-domains button.selected{border-color:#64d6ca;background:rgba(83,198,189,.12);box-shadow:0 0 0 1px rgba(83,198,189,.2)}.clinic-domains strong{color:#fff;font-size:.95rem}.clinic-domains small{color:#a9bdcb;font-size:.78rem;line-height:1.55}.clinic-domains button>span{display:flex;align-items:center;gap:5px;margin-top:3px;color:#79ded3;font-size:.75rem;font-weight:850}
        .clinic-business-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}.clinic-business-fields label{display:grid;gap:7px;color:#dce9f1;font-size:.8rem;font-weight:800}.clinic-business-fields label:first-child{grid-column:1/-1}.clinic-business-fields input,.clinic-business-fields select{width:100%;padding:12px;border:1px solid rgba(120,166,190,.3);border-radius:10px;background:#091b28;color:#eaf2f8}
        .clinic-progress{height:7px;margin:17px 0 22px;overflow:hidden;border-radius:30px;background:#24434c}.clinic-progress span{display:block;height:100%;border-radius:30px;background:#5dd6c9;transition:width .2s}
        .clinic-question{padding:19px 0;border-top:1px solid rgba(207,225,239,.1)}.clinic-question>small{color:#53c6bd;font-size:.66rem;font-weight:900;letter-spacing:.1em}.clinic-question h3{margin:7px 0;color:#fff;font-size:1rem}.clinic-question>p{color:#a9bdcb;font-size:.85rem;line-height:1.65}.clinic-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.clinic-options label{display:flex;align-items:flex-start;gap:9px;padding:11px;border:1px solid rgba(120,166,190,.25);border-radius:10px;background:rgba(7,21,33,.45);cursor:pointer}.clinic-options label.chosen{border-color:#65d6cb;background:rgba(83,198,189,.12)}.clinic-options input{margin-top:3px;accent-color:#53c6bd}.clinic-options label>span{display:grid;gap:4px}.clinic-options strong{color:#e5f3f4;font-size:.78rem}.clinic-options small{color:#9eb9c1;font-size:.68rem;line-height:1.4}.clinic-question details{margin-top:11px;color:#9fb3c1;font-size:.8rem}.clinic-question details p{line-height:1.6}
        .clinic-submit-row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:20px;padding:15px;border:1px solid #32616b;border-radius:13px;background:#0d303d}.clinic-submit-row>div{display:grid;gap:5px}.clinic-submit-row strong{color:#edf8f8;font-size:.82rem}.clinic-submit-row small{color:#a5c1c8;font-size:.7rem}.clinic-submit,.clinic-result>button{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 16px;border:0;border-radius:10px;background:#55cfc2;color:#062c35;font-weight:950;font-size:.8rem;cursor:pointer}.clinic-submit:disabled{opacity:.4;cursor:not-allowed}
        .clinic-result .eyebrow{display:block}.clinic-score{margin:15px 0;font-size:4rem;font-weight:950;line-height:1}.clinic-score small{font-size:1rem;color:#a9bdcb}.clinic-risk{display:inline-block;padding:6px 10px;border-radius:20px;background:rgba(83,198,189,.12);color:#8fd7ce;font-size:.75rem}.clinic-result h3{margin:22px 0 10px;color:#fff}.clinic-result article{padding:13px 0;border-top:1px solid rgba(207,225,239,.1)}.clinic-result article p{margin:6px 0;color:#a9bdcb}.clinic-result article small{color:#8fa5b4}.clinic-history-panel h2{display:flex;align-items:center;gap:8px}.clinic-history{display:flex;justify-content:space-between;gap:12px;padding:13px 0;border-top:1px solid rgba(207,225,239,.1)}.clinic-history span{display:grid;gap:5px}.clinic-history small{color:#8fa5b4}.clinic-history b{color:#8fd7ce;font-size:.8rem;white-space:nowrap}
        .clinic-error{display:flex;align-items:center;gap:9px;margin:15px auto;padding:13px;max-width:1180px;border:1px solid rgba(255,180,140,.25);border-radius:12px;background:#482d25;color:#ffe1cc;font-size:.82rem}.clinic-loading{display:flex;align-items:center;gap:10px;color:#b5d4d9}.clinic-spin{width:17px;height:17px;animation:clinicspin 1s linear infinite}@keyframes clinicspin{to{transform:rotate(360deg)}}
        @media(max-width:650px){.clinic-domains,.clinic-options,.clinic-business-fields{grid-template-columns:1fr}.clinic-business-fields label:first-child{grid-column:auto}.clinic-history{align-items:flex-start;flex-direction:column}.clinic-submit{width:100%}.clinic-submit-row{align-items:stretch}.clinic-allowance{align-items:flex-start}}
      `}</style>
    </main>
  );
}
