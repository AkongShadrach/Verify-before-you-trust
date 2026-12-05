"use client";

import { useRef, useState } from "react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import SecurityToolPremiumCard, { useSecurityToolPremiumGate } from "@/components/pi/SecurityToolPremiumGate";
import { getConfidence, getNextSteps, getRiskDetails, getRiskScore, getSignals, type Signal } from "@/lib/pi/scam-analyzer";
import { AlertTriangle, BrainCircuit, CheckCircle2, LoaderCircle, ShieldAlert, ShieldCheck, Sparkles } from "lucide-react";

type AiResult = {
  status: "complete" | "not_configured" | "unavailable";
  message?: string;
  assessment?: {
    summary: string;
    contextualRisk: "low" | "moderate" | "high" | "critical";
    contextNotes: string[];
    additionalWarningSigns: string[];
    possibleLegitimateExplanations: string[];
    recommendedActions: string[];
    limitations: string[];
  };
};

export default function CybaKongScamAnalyzerPage() {
  const { premiumRequired, setPremiumRequired, premiumCardRef } = useSecurityToolPremiumGate();
  const [message, setMessage] = useState("");
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLElement>(null);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [analyzed, setAnalyzed] = useState(false);
  const [aiResult, setAiResult] = useState<AiResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const riskScore = getRiskScore(signals);
  const risk = getRiskDetails(riskScore);
  const confidence = getConfidence(signals, riskScore);
  const nextSteps = getNextSteps(signals);

  async function analyze() {
    const clean = message.trim();
    if (clean.length < 10 || loading) return;
    const detected = getSignals(clean);
    setSignals(detected);
    setAnalyzed(true);
    setAiResult(null);
    setError("");
    setLoading(true);
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    try {
      const response = await fetch("/api/cybakong/tools/scam-analyzer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({ message: clean, detectedSignals: detected.map((signal) => signal.title) }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 402 && data.code === "PREMIUM_REQUIRED") { setPremiumRequired(true); setAnalyzed(false); return; }
        setError(typeof data.error === "string" ? data.error : "The AI analysis request could not be completed.");
      } else if (data.ai) {
        setAiResult(data.ai as AiResult);
      }
    } catch {
      setError("We could not connect to the analysis service. Your message-pattern findings are still available.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setMessage("");
    setSignals([]);
    setAnalyzed(false);
    setAiResult(null);
    setError("");
    requestAnimationFrame(() => {
      messageInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      messageInputRef.current?.focus({ preventScroll: true });
    });
  }

  return (
    <main className="ct-scam-app">
      <CyberTrustNavigation />
      <section className="ct-scam-main">
        <header className="ct-scam-topbar"><span className="ct-scam-breadcrumb">WORKSPACE / TOOLS / SCAM ANALYZER</span><strong>CybaKong</strong></header>
        <div className="ct-scam-content">
          <div className="ct-scam-heading">
            <span className="ct-scam-eyebrow"><ShieldAlert size={15}/> SCAM RISK CHECK</span>
            <h1>Pause before you act.</h1>
            <p>Paste a suspicious WhatsApp message, SMS, email or online request. CybaKong combines established warning-pattern checks with AI-assisted contextual analysis to help you decide what to verify next.</p>
          </div>

          <section className="ct-scam-input-card">
            <label htmlFor="ct-scam-message">Suspicious message</label>
            <textarea ref={messageInputRef} id="ct-scam-message" value={message} maxLength={5000} rows={9} onChange={(event) => { setMessage(event.target.value); setAnalyzed(false); setAiResult(null); setError(""); }} placeholder="Paste the suspicious message here…"/>
            <div className="ct-scam-input-meta"><span>{message.length.toLocaleString()} / 5,000 characters</span><span>Message content is not stored by CybaKong. When AI is enabled, the message is sent to the AI provider for analysis.</span></div>
            <div className="ct-scam-safety"><AlertTriangle size={16}/><span>Do not paste actual passwords, OTPs, PINs, recovery phrases, private keys or full payment-card details. Remove secrets before submitting.</span></div>
            <div className="ct-scam-actions">
              <button type="button" className="ct-scam-primary" onClick={() => void analyze()} disabled={message.trim().length < 10 || loading}>
                {loading ? <><LoaderCircle className="ct-spin" size={17}/> Analysing…</> : <><Sparkles size={17}/> Analyze message</>}
              </button>
              {message && <button type="button" className="ct-scam-secondary" onClick={reset} disabled={loading}>Clear</button>}
            </div>
            {error && <p className="ct-scam-error" role="alert">{error}</p>}
          </section>

          {premiumRequired && <SecurityToolPremiumCard cardRef={premiumCardRef} onClose={() => setPremiumRequired(false)} onSuccess={() => { setPremiumRequired(false); void analyze(); }} />}

          {analyzed && <section ref={resultsRef} className="ct-scam-results" aria-live="polite">
            <div className={"ct-scam-risk ct-risk-" + risk.className}>
              <div><span className="ct-scam-result-kicker">DETERMINISTIC WARNING-PATTERN RESULT</span><h2>{risk.label}</h2><p>{risk.title}</p><small>{risk.description}</small></div>
              <div className="ct-scam-score"><strong>{riskScore}</strong><span>Risk score / 100</span><small>Pattern confidence: {confidence}%</small></div>
            </div>

            <section className="ct-scam-section">
              <div className="ct-scam-section-title"><ShieldCheck size={19}/><div><span>RULE-BASED ANALYSIS</span><h2>Warning signs detected</h2></div></div>
              {signals.length === 0 ? <div className="ct-scam-empty"><CheckCircle2 size={20}/><div><strong>No obvious warning patterns detected</strong><p>This does not prove the message is genuine or safe. The sender's identity and claims have not been independently verified.</p></div></div> :
                <div className="ct-scam-signal-grid">{signals.map((signal) => <article className="ct-scam-signal" key={signal.key}><span className="ct-scam-signal-tag">WARNING SIGN</span><h3>{signal.title}</h3><p>{signal.explanation}</p><div className="ct-scam-evidence"><strong>Detected evidence</strong><p>{signal.evidence.join("; ") || "Pattern matched"}</p></div><div className="ct-scam-action"><strong>Recommended action</strong><p>{signal.action}</p></div></article>)}</div>
              }
            </section>

            <section className="ct-scam-section">
              <div className="ct-scam-section-title"><BrainCircuit size={20}/><div><span>AI CONTEXTUAL REVIEW</span><h2>What the AI noticed</h2></div></div>
              {loading && <div className="ct-scam-ai-state"><LoaderCircle className="ct-spin" size={19}/> AI is reviewing the message context…</div>}
              {!loading && aiResult?.status === "complete" && aiResult.assessment && <div className="ct-scam-ai-card">
                <div className="ct-scam-ai-risk"><Sparkles size={17}/> Contextual risk: <strong>{aiResult.assessment.contextualRisk.toUpperCase()}</strong></div>
                <p className="ct-scam-ai-summary">{aiResult.assessment.summary}</p>
                {aiResult.assessment.contextNotes.length > 0 && <div><h3>Context and interpretation</h3><ul>{aiResult.assessment.contextNotes.map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
                {aiResult.assessment.additionalWarningSigns.length > 0 && <div><h3>Additional warning signs</h3><ul>{aiResult.assessment.additionalWarningSigns.map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
                {aiResult.assessment.possibleLegitimateExplanations.length > 0 && <div><h3>What could also be legitimate?</h3><ul>{aiResult.assessment.possibleLegitimateExplanations.map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
                {aiResult.assessment.recommendedActions.length > 0 && <div><h3>AI-recommended next steps</h3><ul>{aiResult.assessment.recommendedActions.map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
                {aiResult.assessment.limitations.length > 0 && <div className="ct-scam-limitations"><h3>What AI cannot establish</h3><ul>{aiResult.assessment.limitations.map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
              </div>}
              {!loading && aiResult?.status === "not_configured" && <div className="ct-scam-ai-state"><AlertTriangle size={18}/>{aiResult.message}</div>}
              {!loading && aiResult?.status === "unavailable" && <div className="ct-scam-ai-state"><AlertTriangle size={18}/>{aiResult.message}</div>}
              {!loading && !aiResult && <div className="ct-scam-ai-state"><AlertTriangle size={18}/>AI contextual review is not available for this request. Use the rule-based findings above and verify independently.</div>}
            </section>

            <section className="ct-scam-section">
              <div className="ct-scam-section-title"><CheckCircle2 size={19}/><div><span>YOUR NEXT STEPS</span><h2>Verify before taking action</h2></div></div>
              <div className="ct-scam-next-grid">{nextSteps.map((step) => <article key={step.title}><strong>{step.title}</strong><p>{step.description}</p></article>)}</div>
              <div className="ct-scam-final-warning"><strong>Important limitation</strong><p>This is a decision-support tool, not proof that a message is fraudulent or legitimate. Do not click, pay, reply or share sensitive information until important claims have been checked through a trusted, independent channel.</p></div>
              <button type="button" className="ct-scam-secondary ct-scam-again" onClick={reset}>Analyze another message</button>
            </section>
          </section>}
          <div className="ct-scam-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
        </div>
      </section>
      <style jsx>{`
        .ct-scam-app{min-height:100vh;background:#071923;color:#eaf4f5}.ct-scam-main{margin-left:260px;min-height:100vh}.ct-scam-topbar{height:68px;padding:0 34px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #183541;color:#8faab4;font-size:13px}.ct-scam-breadcrumb{color:#a9c5cc;font-size:11px;letter-spacing:.08em}.ct-scam-topbar strong{color:#e7f4f4}.ct-scam-content{max-width:1050px;margin:0 auto;padding:38px 32px 28px}.ct-scam-heading{margin-bottom:24px}.ct-scam-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#7fe0d5;font-size:11px;font-weight:800;letter-spacing:.14em}.ct-scam-heading h1{margin:14px 0 10px;color:#f2f8fb!important;font-size:clamp(34px,4vw,48px);font-weight:850;line-height:1.12;letter-spacing:-.04em;text-shadow:0 2px 18px rgba(0,0,0,.22)}.ct-scam-heading p{max-width:790px;color:#b0c7ce;line-height:1.75}.ct-scam-input-card,.ct-scam-section{padding:24px;border:1px solid #214653;border-radius:17px;background:linear-gradient(145deg,#102b38,#0b202b)}.ct-scam-input-card label{display:block;margin-bottom:12px;font-size:15px;font-weight:750}.ct-scam-input-card textarea{width:100%;box-sizing:border-box;resize:vertical;min-height:190px;padding:16px;border:1px solid #315765;border-radius:12px;background:#061923;color:#effafa;font:inherit;line-height:1.65;outline:none}.ct-scam-input-card textarea:focus{border-color:#69d4c9;box-shadow:0 0 0 3px #69d4c922}.ct-scam-input-card textarea::placeholder{color:#66828c}.ct-scam-input-meta{display:flex;justify-content:space-between;gap:12px;margin-top:8px;color:#7897a1;font-size:11px}.ct-scam-safety{display:flex;gap:9px;align-items:flex-start;margin-top:16px;padding:12px 14px;border:1px solid #67562d;border-radius:10px;background:#322b19;color:#f2d68c;font-size:12px;line-height:1.55}.ct-scam-safety svg{flex:0 0 auto;margin-top:1px}.ct-scam-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.ct-scam-primary,.ct-scam-secondary{min-height:44px;padding:0 17px;border-radius:10px;font-weight:750;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:9px}.ct-scam-primary{border:1px solid #64d3c7;background:linear-gradient(110deg,#69d6c9,#3ba99f);color:#06252b}.ct-scam-primary:disabled{opacity:.45;cursor:not-allowed}.ct-scam-secondary{border:1px solid #355763;background:#102c39;color:#c5d9de}.ct-scam-secondary:disabled{opacity:.5;cursor:not-allowed}.ct-scam-error{margin:12px 0 0;color:#ffb4ad;font-size:13px}.ct-scam-results{display:grid;gap:20px;margin-top:24px}.ct-scam-risk{display:flex;justify-content:space-between;gap:20px;padding:24px;border:1px solid #35515c;border-radius:16px;background:#102934}.ct-risk-high{border-color:#9b4a4a;background:linear-gradient(120deg,#3a2027,#142630)}.ct-risk-medium{border-color:#8b713c;background:linear-gradient(120deg,#382f1d,#142630)}.ct-risk-low{border-color:#376e57;background:linear-gradient(120deg,#17382e,#142630)}.ct-scam-result-kicker,.ct-scam-section-title span{color:#80dcd2;font-size:10px;font-weight:850;letter-spacing:.13em}.ct-scam-risk h2{margin:8px 0;color:#7fe0d5!important;font-size:25px;font-weight:850}.ct-scam-risk p{margin:0 0 5px;color:#7fe0d5!important;font-weight:750}.ct-scam-risk small{color:#a9c1c8;line-height:1.6}.ct-scam-score{min-width:120px;text-align:center;align-self:center}.ct-scam-score strong{display:block;color:#7fe0d5!important;font-size:42px;line-height:1;font-weight:900}.ct-scam-score span,.ct-scam-score small{display:block;margin-top:6px;color:#a7c0c7;font-size:11px}.ct-scam-section{display:grid;gap:18px}.ct-scam-section-title{display:flex;align-items:center;gap:12px;color:#7fe0d5}.ct-scam-section-title h2{margin:4px 0 0;color:#edf8f8;font-size:21px}.ct-scam-signal-grid,.ct-scam-next-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.ct-scam-signal,.ct-scam-next-grid article{padding:18px;border:1px solid #294b57;border-radius:13px;background:#0a202b}.ct-scam-signal-tag{color:#e6c36d;font-size:9px;font-weight:850;letter-spacing:.12em}.ct-scam-signal h3{margin:8px 0;color:#edf8f8;font-size:16px}.ct-scam-signal p,.ct-scam-next-grid p{color:#aec4ca;font-size:13px;line-height:1.65}.ct-scam-evidence,.ct-scam-action{margin-top:12px;padding:11px;border-radius:9px;background:#102e39}.ct-scam-evidence strong,.ct-scam-action strong,.ct-scam-next-grid strong{font-size:12px;color:#83ded4}.ct-scam-evidence p,.ct-scam-action p{margin:5px 0 0;overflow-wrap:anywhere}.ct-scam-ai-card{padding:20px;border:1px solid #37646a;border-radius:13px;background:linear-gradient(145deg,#10313b,#0a202a)}.ct-scam-ai-risk{display:flex;align-items:center;gap:8px;color:#83e0d5;font-size:12px}.ct-scam-ai-summary{color:#effafa;font-size:15px;line-height:1.75}.ct-scam-ai-card h3{margin:18px 0 8px;color:#86ddd4;font-size:13px}.ct-scam-ai-card ul{margin:0;padding-left:20px;color:#b8cdd2;font-size:13px;line-height:1.75}.ct-scam-limitations{margin-top:18px;padding-top:14px;border-top:1px solid #31505a}.ct-scam-ai-state,.ct-scam-empty{display:flex;gap:11px;align-items:flex-start;padding:15px;border:1px solid #35515c;border-radius:12px;background:#0b202a;color:#b8cdd2;font-size:13px;line-height:1.6}.ct-scam-empty svg{color:#83d8aa;flex:0 0 auto}.ct-scam-empty strong{color:#eaf7f2}.ct-scam-empty p{margin:5px 0 0}.ct-scam-final-warning{padding:15px;border:1px solid #65572e;border-radius:11px;background:#302a1b;color:#f0d68e}.ct-scam-final-warning strong{display:block;color:#83ded4!important;font-weight:850}.ct-scam-final-warning p{margin:7px 0 0;color:#e2d4ac;font-size:13px;line-height:1.65}.ct-scam-again{justify-self:start}.ct-scam-footer-divider{width:100%;height:1px;margin:28px 0 0;background:rgba(207,225,239,.2);box-shadow:0 1px 0 rgba(255,255,255,.025)}.ct-scam-content .cybakong-brand-footer-content{margin:14px 0 0}.ct-spin{animation:ctspin 1s linear infinite}@keyframes ctspin{to{transform:rotate(360deg)}}@media(max-width:900px){.ct-scam-main{margin-left:0}.ct-scam-content{padding:28px 18px}.ct-scam-topbar{padding:0 18px}}@media(max-width:600px){.ct-scam-risk{flex-direction:column}.ct-scam-score{text-align:left}.ct-scam-signal-grid,.ct-scam-next-grid{grid-template-columns:1fr}.ct-scam-input-card,.ct-scam-section{padding:18px}.ct-scam-input-meta{flex-direction:column}}
      `}</style>
    </main>
  );
}
