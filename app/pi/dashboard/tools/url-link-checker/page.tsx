"use client";

import { useRef, useState } from "react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import SecurityToolPremiumCard, { useSecurityToolPremiumGate } from "@/components/pi/SecurityToolPremiumGate";
import type { VerificationResult } from "@/lib/verification/types";
import { AlertTriangle, CheckCircle2, Fingerprint, LoaderCircle, Link2, ShieldAlert, ShieldCheck } from "lucide-react";

function statusLabel(status: string) {
  if (status === "checked") return "Checked";
  if (status === "not-configured") return "Not configured";
  if (status === "billing-required") return "Billing required";
  if (status === "error") return "Error";
  return "Unavailable";
}

export default function CybaKongUrlLinkCheckerPage() {
  const { premiumRequired, setPremiumRequired, premiumCardRef } = useSecurityToolPremiumGate();
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  async function checkLink() {
    const value = url.trim();
    if (!value || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/cybakong/tools/url-checker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({ url: value }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 402 && data.code === "PREMIUM_REQUIRED") { setPremiumRequired(true); return; }
        setError(typeof data.error === "string" ? data.error : "The link could not be checked.");
        return;
      }
      setResult(data as VerificationResult);
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch {
      setError("We could not connect to the verification service. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function clear() {
    setUrl("");
    setResult(null);
    setError("");
    requestAnimationFrame(() => {
      inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      inputRef.current?.focus({ preventScroll: true });
    });
  }

  const coverageIncomplete = Boolean(result?.intelligenceCoverage.some((item) => !item.checked));
  const riskLabel = result?.overallRisk === "high"
    ? "HIGH RISK"
    : result?.overallRisk === "medium"
      ? "NEEDS VERIFICATION"
      : coverageIncomplete
        ? "LIMITED VERIFICATION"
        : "NO KNOWN THREAT MATCHES";
  const riskClass = result?.overallRisk === "high"
    ? "high"
    : result?.overallRisk === "medium"
      ? "medium"
      : coverageIncomplete
        ? "limited"
        : "low";

  return (
    <main className="ct-url-app">
      <CyberTrustNavigation />
      <section className="ct-url-main">
        <header className="ct-url-topbar"><span>WORKSPACE / TOOLS / URL &amp; LINK CHECKER</span><strong>CybaKong</strong></header>
        <div className="ct-url-content">
          <div className="ct-url-heading">
            <span className="ct-url-eyebrow"><Link2 size={15}/> LINK &amp; WEBSITE VERIFICATION</span>
            <h1>Check a link before you open it.</h1>
            <p>Paste a website address or suspicious link. CybaKong examines its structure, checks whether its domain resolves, and consults available threat-intelligence sources for known malicious activity.</p>
          </div>

          <section className="ct-url-input-card">
            <label htmlFor="ct-url-input">Website address or link</label>
            <input ref={inputRef} id="ct-url-input" value={url} maxLength={2048} onChange={(event) => { setUrl(event.target.value); setResult(null); setError(""); }} onKeyDown={(event) => { if (event.key === "Enter") void checkLink(); }} placeholder="Paste a link, or enter example.com" autoComplete="off" spellCheck={false}/>
            <p className="ct-url-hint">You can enter a full link or just a domain, for example: <strong>example.com</strong></p>
            <div className="ct-url-warning"><AlertTriangle size={17}/><span><strong>Do not open a suspicious link to test it.</strong> Paste it here instead. Never submit private password-reset links, one-time login links or URLs containing personal access tokens.</span></div>
            <div className="ct-url-privacy">The checker does not visit the destination website. The URL is checked against connected threat-intelligence services. Sensitive URL credentials, fragments and selected secret query parameters are removed before external lookups.</div>
            <div className="ct-url-actions">
              <button type="button" className="ct-url-primary" onClick={() => void checkLink()} disabled={!url.trim() || loading}>{loading ? <><LoaderCircle className="ct-url-spin" size={17}/> Checking link…</> : <><ShieldCheck size={17}/> Check link</>}</button>
              {url && <button type="button" className="ct-url-secondary" onClick={clear} disabled={loading}>Clear</button>}
            </div>
            {error && <p className="ct-url-error" role="alert">{error}</p>}
          </section>

          {premiumRequired && <SecurityToolPremiumCard cardRef={premiumCardRef} onClose={() => setPremiumRequired(false)} onSuccess={() => { setPremiumRequired(false); void checkLink(); }} />}

          {result && <section ref={resultRef} className="ct-url-results" aria-live="polite">
            <div className={"ct-url-risk ct-url-risk-" + riskClass}>
              <div className="ct-url-risk-copy">
                <span className="ct-url-kicker">VERIFICATION RESULT</span>
                <h2>{riskLabel}</h2>
                <p className="ct-url-domain">{result.domain}</p>
                <p>{result.overallRisk === "high" ? "The available checks found serious warning signs. Do not open or interact with this destination." : result.overallRisk === "medium" ? "The checker found warning signs that deserve attention. Verify the destination independently before trusting it." : coverageIncomplete ? "No high-risk structural finding was produced, but one or more intelligence checks could not complete. This is not a clean bill of health." : result.findings.length ? "Only lower-severity structural observations were found, and no known threat-list match was identified. Verify the destination independently." : "The connected checks did not identify a known threat or major structural warning sign. This does not prove the website is safe or legitimate."}</p>
              </div>
              <div className="ct-url-score"><strong>{result.overallScore}</strong><span>Risk score / 100</span><small>Evidence confidence: {result.confidence}%</small></div>
            </div>

            <section className="ct-url-section">
              <div className="ct-url-section-title"><ShieldAlert size={20}/><div><span>WHY THIS RESULT</span><h2>Findings</h2></div></div>
              {result.findings.length ? <div className="ct-url-finding-grid">{result.findings.map((finding) => <article className="ct-url-finding" key={finding.id}><span className={"ct-url-severity ct-url-severity-" + finding.severity}>{finding.severity.toUpperCase()} · {finding.category.replaceAll("-", " ")}</span><h3>{finding.title}</h3><p>{finding.explanation}</p><div className="ct-url-recommendation"><strong>Recommended action</strong><p>{finding.recommendation}</p></div>{finding.source && <small>Source: {finding.source}</small>}</article>)}</div> : <div className="ct-url-empty"><CheckCircle2 size={19}/><div><strong>No structural or threat-list match was identified in the checks that completed.</strong><p>Always verify the organisation independently. A new or compromised website may not yet appear in threat databases.</p></div></div>}
            </section>

            <section className="ct-url-section">
              <div className="ct-url-section-title"><Fingerprint size={20}/><div><span>CHECK COVERAGE</span><h2>What was checked?</h2></div></div>
              <div className="ct-url-coverage-grid">{result.intelligenceCoverage.map((item) => <article className="ct-url-coverage" key={item.provider}><div><strong>{item.provider}</strong><span className={"ct-url-status ct-url-status-" + item.status}>{statusLabel(item.status)}</span></div><p>{item.detail}</p></article>)}</div>
              {result.evidence.map((item, index) => <div className="ct-url-evidence" key={item.label + index}><div><strong>{item.label}</strong><span>{item.status === "checked" ? item.result === "positive" ? "Warning signal found" : "No warning signal found" : statusLabel(item.status)}</span></div><p>{item.detail}</p>{item.source && <small>Source: {item.source}</small>}</div>)}
            </section>

            <section className="ct-url-section">
              <div className="ct-url-section-title"><CheckCircle2 size={20}/><div><span>SAFE NEXT STEPS</span><h2>What should you do?</h2></div></div>
              <ul className="ct-url-actions-list">{result.nextActions.map((action, index) => <li key={index}>{action}</li>)}</ul>
              {result.couldNotVerify.length > 0 && <div className="ct-url-limitations"><strong>What this check could not establish</strong><ul>{result.couldNotVerify.map((item,index)=><li key={index}>{item}</li>)}</ul></div>}
              <div className="ct-url-final-note"><strong>Important limitation</strong><p>A low risk score or an absence of threat-list matches is not proof that a website is genuine. Threat databases can have gaps and newly created scam websites may not yet be reported. Verify the organisation using contact details or a website address obtained independently.</p></div>
              <button type="button" className="ct-url-secondary" onClick={clear}>Check another link</button>
            </section>
          </section>}

          <div className="ct-url-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
        </div>
      </section>
      <style jsx>{`
        .ct-url-app{min-height:100vh;background:#071923;color:#eaf4f5}.ct-url-main{margin-left:260px;min-height:100vh}.ct-url-topbar{height:68px;padding:0 34px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #183541;color:#a9c5cc;font-size:11px;letter-spacing:.08em}.ct-url-topbar strong{color:#e7f4f4;letter-spacing:0;font-size:13px}.ct-url-content{max-width:1050px;margin:0 auto;padding:38px 32px 28px}.ct-url-heading{margin-bottom:24px}.ct-url-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#7fe0d5;font-size:11px;font-weight:850;letter-spacing:.14em}.ct-url-heading h1{margin:14px 0 10px;color:#f2f8fb;font-size:clamp(34px,4vw,48px);font-weight:850;line-height:1.12;letter-spacing:-.04em}.ct-url-heading p{max-width:790px;color:#b0c7ce;line-height:1.75}.ct-url-input-card,.ct-url-section{padding:24px;border:1px solid #214653;border-radius:17px;background:linear-gradient(145deg,#102b38,#0b202b)}.ct-url-input-card label{display:block;margin-bottom:12px;font-size:15px;font-weight:750}.ct-url-input-card input{width:100%;box-sizing:border-box;min-height:58px;padding:14px 16px;border:1px solid #315765;border-radius:12px;background:#061923;color:#effafa;font:inherit;outline:none}.ct-url-input-card input:focus{border-color:#69d4c9;box-shadow:0 0 0 3px #69d4c922}.ct-url-input-card input::placeholder{color:#66828c}.ct-url-hint{margin:9px 0;color:#8daab3;font-size:12px}.ct-url-warning{display:flex;gap:10px;align-items:flex-start;margin-top:16px;padding:13px 14px;border:1px solid #67562d;border-radius:10px;background:#322b19;color:#f2d68c;font-size:12px;line-height:1.6}.ct-url-warning svg{flex:0 0 auto;margin-top:2px}.ct-url-privacy{margin-top:12px;color:#829da6;font-size:11px;line-height:1.6}.ct-url-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.ct-url-primary,.ct-url-secondary{min-height:44px;padding:0 17px;border-radius:10px;font-weight:750;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:9px}.ct-url-primary{border:1px solid #64d3c7;background:linear-gradient(110deg,#69d6c9,#3ba99f);color:#06252b}.ct-url-primary:disabled{opacity:.45;cursor:not-allowed}.ct-url-secondary{border:1px solid #355763;background:#102c39;color:#c5d9de}.ct-url-secondary:disabled{opacity:.5;cursor:not-allowed}.ct-url-error{margin:12px 0 0;color:#ffb4ad;font-size:13px}.ct-url-results{display:grid;gap:20px;margin-top:24px;scroll-margin-top:18px}.ct-url-risk{display:flex;justify-content:space-between;gap:20px;padding:24px;border:1px solid #35515c;border-radius:16px;background:#102934}.ct-url-risk-high{border-color:#9b4a4a;background:linear-gradient(120deg,#3a2027,#142630)}.ct-url-risk-medium{border-color:#8b713c;background:linear-gradient(120deg,#382f1d,#142630)}.ct-url-risk-limited{border-color:#8b713c;background:linear-gradient(120deg,#302c20,#142630)}.ct-url-risk-low{border-color:#376e57;background:linear-gradient(120deg,#17382e,#142630)}.ct-url-kicker,.ct-url-section-title span{color:#80dcd2;font-size:10px;font-weight:850;letter-spacing:.13em}.ct-url-risk h2{margin:8px 0;color:#7fe0d5;font-size:25px;font-weight:900}.ct-url-risk-copy>p{color:#b7cbd1;font-size:13px;line-height:1.65}.ct-url-risk-copy .ct-url-domain{color:#edf8f8;font-size:16px;font-weight:750;overflow-wrap:anywhere}.ct-url-score{min-width:120px;text-align:center;align-self:center}.ct-url-score strong{display:block;color:#7fe0d5;font-size:42px;line-height:1;font-weight:900}.ct-url-score span,.ct-url-score small{display:block;margin-top:6px;color:#a7c0c7;font-size:11px}.ct-url-section{display:grid;gap:17px}.ct-url-section-title{display:flex;align-items:center;gap:12px;color:#7fe0d5}.ct-url-section-title h2{margin:4px 0 0;color:#edf8f8;font-size:21px}.ct-url-finding-grid,.ct-url-coverage-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.ct-url-finding,.ct-url-coverage{padding:17px;border:1px solid #294b57;border-radius:13px;background:#0a202b}.ct-url-severity{font-size:9px;font-weight:850;letter-spacing:.1em}.ct-url-severity-high{color:#ff9b94}.ct-url-severity-medium{color:#e9ca79}.ct-url-severity-low,.ct-url-severity-info{color:#83ded4}.ct-url-finding h3{margin:9px 0;color:#edf8f8;font-size:16px}.ct-url-finding p,.ct-url-coverage p{color:#aec4ca;font-size:13px;line-height:1.65}.ct-url-recommendation{margin-top:12px;padding:11px;border-radius:9px;background:#102e39}.ct-url-recommendation strong{color:#83ded4;font-size:12px}.ct-url-recommendation p{margin:5px 0 0}.ct-url-finding>small,.ct-url-coverage small{color:#7897a1;font-size:10px}.ct-url-coverage>div,.ct-url-evidence>div{display:flex;justify-content:space-between;gap:10px;align-items:center}.ct-url-coverage strong,.ct-url-evidence strong{color:#eaf7f7;font-size:13px}.ct-url-status{font-size:10px;font-weight:800}.ct-url-status-checked{color:#83d8aa}.ct-url-status-not-configured,.ct-url-status-billing-required,.ct-url-status-unavailable,.ct-url-status-error{color:#e9ca79}.ct-url-coverage p{margin-bottom:0}.ct-url-evidence{padding:12px 14px;border:1px solid #294b57;border-radius:10px;background:#0a202b}.ct-url-evidence>div span{color:#83ded4;font-size:10px;font-weight:750}.ct-url-evidence p{margin:7px 0;color:#aec4ca;font-size:12px;line-height:1.6}.ct-url-evidence small{color:#7897a1}.ct-url-empty{display:flex;gap:11px;align-items:flex-start;padding:15px;border:1px solid #35515c;border-radius:12px;background:#0b202a;color:#b8cdd2;font-size:13px;line-height:1.6}.ct-url-empty svg{color:#83d8aa;flex:0 0 auto}.ct-url-empty strong{color:#eaf7f2}.ct-url-empty p{margin:6px 0 0}.ct-url-actions-list,.ct-url-limitations ul{margin:0;padding-left:20px;color:#b8cdd2;font-size:13px;line-height:1.8}.ct-url-limitations{padding:14px;border:1px solid #294b57;border-radius:10px;background:#0a202b}.ct-url-limitations strong{color:#83ded4;font-size:12px}.ct-url-limitations ul{margin-top:8px}.ct-url-final-note{padding:15px;border:1px solid #65572e;border-radius:11px;background:#302a1b}.ct-url-final-note strong{display:block;color:#83ded4;font-weight:850}.ct-url-final-note p{margin:7px 0 0;color:#e2d4ac;font-size:13px;line-height:1.65}.ct-url-footer-divider{width:100%;height:1px;margin:28px 0 0;background:rgba(207,225,239,.2);box-shadow:0 1px 0 rgba(255,255,255,.025)}.ct-url-content .cybakong-brand-footer-content{margin:14px 0 0}.ct-url-spin{animation:cturlspin 1s linear infinite}@keyframes cturlspin{to{transform:rotate(360deg)}}
        /* Explicit high-contrast text for warning and result content on mobile and desktop. */
        .ct-url-warning,.ct-url-warning span,.ct-url-warning strong{color:#fff0b8!important;opacity:1!important}
        .ct-url-warning strong{color:#fff8dc!important}
        .ct-url-hint,.ct-url-hint strong{color:#b9d3da!important}
        .ct-url-privacy{color:#b4cbd2!important}
        .ct-url-empty,.ct-url-empty div,.ct-url-empty strong,.ct-url-empty p{color:#e5f2f4!important;opacity:1!important}
        .ct-url-empty p{color:#c2d8de!important}
        .ct-url-actions-list,.ct-url-actions-list li{color:#d5e6e9!important;opacity:1!important}
        .ct-url-limitations,.ct-url-limitations strong,.ct-url-limitations ul,.ct-url-limitations li{color:#d5e6e9!important;opacity:1!important}
        .ct-url-limitations strong{color:#8ce8dc!important}
        .ct-url-recommendation,.ct-url-recommendation strong,.ct-url-recommendation p{color:#d5e6e9!important;opacity:1!important}
        .ct-url-recommendation strong{color:#8ce8dc!important}
        .ct-url-final-note,.ct-url-final-note p{color:#f0e4bd!important}
@media(max-width:900px){.ct-url-main{margin-left:0}.ct-url-content{padding:28px 18px}.ct-url-topbar{padding:0 12px;gap:8px}.ct-url-topbar span{flex:1;min-width:0;margin-left:92px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px;letter-spacing:.08em}.ct-url-topbar strong{flex:0 0 auto}}@media(max-width:600px){.ct-url-risk{flex-direction:column}.ct-url-score{text-align:left}.ct-url-finding-grid,.ct-url-coverage-grid{grid-template-columns:1fr}.ct-url-input-card,.ct-url-section{padding:18px}}
      `}</style>
    </main>
  );
}
