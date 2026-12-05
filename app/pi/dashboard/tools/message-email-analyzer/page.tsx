"use client";

import { useRef, useState } from "react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import SecurityToolPremiumCard, { useSecurityToolPremiumGate } from "@/components/pi/SecurityToolPremiumGate";
import { getConfidence, getNextSteps, getRiskDetails, getRiskScore, getSignals, type Signal } from "@/lib/pi/scam-analyzer";
import { AlertTriangle, BrainCircuit, CheckCircle2, LoaderCircle, Mail, MessageSquareText, ShieldAlert, ShieldCheck, Sparkles } from "lucide-react";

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

type MessageKind = "email" | "sms" | "whatsapp" | "other";

export default function CybaKongMessageEmailAnalyzerPage() {
  const { premiumRequired, setPremiumRequired, premiumCardRef } = useSecurityToolPremiumGate();
  const [kind, setKind] = useState<MessageKind>("email");
  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [hasAttachment, setHasAttachment] = useState(false);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [analyzed, setAnalyzed] = useState(false);
  const [aiResult, setAiResult] = useState<AiResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLElement>(null);

  const analysisText = [
    "Message channel: " + kind,
    sender.trim() ? "Sender or displayed email address: " + sender.trim() : "",
    kind === "email" && subject.trim() ? "Email subject: " + subject.trim() : "",
    hasAttachment ? "The user reports that this message includes an attachment. The attachment itself has not been uploaded or inspected." : "",
    "Message content:",
    message.trim(),
  ].filter(Boolean).join("\n");
  const riskScore = getRiskScore(signals);
  const risk = getRiskDetails(riskScore);
  const confidence = getConfidence(signals, riskScore);
  const nextSteps = getNextSteps(signals);

  async function analyze() {
    if (message.trim().length < 10 || loading) return;
    const detected = getSignals(analysisText);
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
        body: JSON.stringify({ message: analysisText, detectedSignals: detected.map((signal) => signal.title), featureKey: "message_email_analyzer" }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) { if (response.status === 402 && data.code === "PREMIUM_REQUIRED") { setPremiumRequired(true); setAnalyzed(false); return; } setError(typeof data.error === "string" ? data.error : "The contextual analysis request could not be completed."); }
      else if (data.ai) setAiResult(data.ai as AiResult);
    } catch {
      setError("We could not connect to the analysis service. Your warning-pattern findings are still available.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setSender("");
    setSubject("");
    setMessage("");
    setHasAttachment(false);
    setSignals([]);
    setAnalyzed(false);
    setAiResult(null);
    setError("");
    requestAnimationFrame(() => {
      messageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      messageRef.current?.focus({ preventScroll: true });
    });
  }

  return (
    <main className="ct-mea-app">
      <CyberTrustNavigation />
      <section className="ct-mea-main">
        <header className="ct-mea-topbar"><span>WORKSPACE / TOOLS / MESSAGE &amp; EMAIL ANALYZER</span><strong>CybaKong</strong></header>
        <div className="ct-mea-content">
          <div className="ct-mea-heading">
            <span className="ct-mea-eyebrow"><Mail size={15}/> MESSAGE &amp; EMAIL SAFETY CHECK</span>
            <h1>Read the message. Check the signs.</h1>
            <p>Review suspicious emails, SMS messages and chat messages before replying, clicking a link, opening an attachment or sending money. Add the sender and subject where available to give the analysis useful context.</p>
          </div>

          <section className="ct-mea-input-card">
            <div className="ct-mea-field">
              <label htmlFor="ct-mea-kind">What are you checking?</label>
              <select id="ct-mea-kind" value={kind} onChange={(event) => { setKind(event.target.value as MessageKind); setAnalyzed(false); setAiResult(null); }}>
                <option value="email">Email</option>
                <option value="sms">SMS / Text message</option>
                <option value="whatsapp">WhatsApp / Chat message</option>
                <option value="other">Other message</option>
              </select>
            </div>
            <div className="ct-mea-field">
              <label htmlFor="ct-mea-sender">{kind === "email" ? "Sender email address (optional)" : "Sender name or number (optional)"}</label>
              <input id="ct-mea-sender" value={sender} maxLength={254} onChange={(event) => { setSender(event.target.value); setAnalyzed(false); setAiResult(null); }} placeholder={kind === "email" ? "e.g. support@example.com" : "e.g. sender name or phone number"} autoComplete="off"/>
            </div>
            {kind === "email" && <div className="ct-mea-field">
              <label htmlFor="ct-mea-subject">Email subject (optional)</label>
              <input id="ct-mea-subject" value={subject} maxLength={300} onChange={(event) => { setSubject(event.target.value); setAnalyzed(false); setAiResult(null); }} placeholder="Enter the email subject"/>
            </div>}
            <div className="ct-mea-field">
              <label htmlFor="ct-mea-message">Paste the message content</label>
              <textarea ref={messageRef} id="ct-mea-message" value={message} maxLength={5000} rows={9} onChange={(event) => { setMessage(event.target.value); setAnalyzed(false); setAiResult(null); setError(""); }} placeholder={kind === "email" ? "Paste the email body here…" : "Paste the suspicious message here…"}/>
              <span className="ct-mea-count">{message.length.toLocaleString()} / 5,000 characters</span>
            </div>
            <label className="ct-mea-attachment"><input type="checkbox" checked={hasAttachment} onChange={(event) => { setHasAttachment(event.target.checked); setAnalyzed(false); setAiResult(null); }}/><span><strong>This message includes an attachment</strong><small>We will consider the presence of an attachment as context. The file itself is not uploaded, opened or scanned.</small></span></label>
            <div className="ct-mea-safety"><AlertTriangle size={17}/><span>Do not paste passwords, OTPs, PINs, recovery phrases, private keys or full payment-card details. Remove secrets before submitting. Do not upload or open suspicious attachments.</span></div>
            <p className="ct-mea-privacy">Message content is not stored by CybaKong. When AI is enabled, the text you submit is sent to the configured AI provider for contextual analysis. Sender and subject details you enter are included in that analysis.</p>
            <div className="ct-mea-actions">
              <button type="button" className="ct-mea-primary" onClick={() => void analyze()} disabled={message.trim().length < 10 || loading}>{loading ? <><LoaderCircle className="ct-mea-spin" size={17}/> Analysing…</> : <><Sparkles size={17}/> Analyze message</>}</button>
              {(message || sender || subject || hasAttachment) && <button type="button" className="ct-mea-secondary" onClick={reset} disabled={loading}>Clear</button>}
            </div>
            {error && <p className="ct-mea-error" role="alert">{error}</p>}
          </section>

          {premiumRequired && <SecurityToolPremiumCard cardRef={premiumCardRef} onClose={() => setPremiumRequired(false)} onSuccess={() => { setPremiumRequired(false); void analyze(); }} />}

          {analyzed && <section ref={resultsRef} className="ct-mea-results" aria-live="polite">
            <div className={"ct-mea-risk ct-mea-risk-" + risk.className}>
              <div><span className="ct-mea-kicker">WARNING-PATTERN RESULT</span><h2>{risk.label}</h2><p>{risk.title}</p><small>{risk.description}</small></div>
              <div className="ct-mea-score"><strong>{riskScore}</strong><span>Risk score / 100</span><small>Pattern confidence: {confidence}%</small></div>
            </div>
            <section className="ct-mea-section">
              <div className="ct-mea-section-title"><ShieldCheck size={20}/><div><span>RULE-BASED REVIEW</span><h2>Warning signs detected</h2></div></div>
              {signals.length ? <div className="ct-mea-signal-grid">{signals.map((signal) => <article className="ct-mea-signal" key={signal.key}><span>WARNING SIGN</span><h3>{signal.title}</h3><p>{signal.explanation}</p><div><strong>Detected evidence</strong><p>{signal.evidence.join("; ")}</p></div><div><strong>Recommended action</strong><p>{signal.action}</p></div></article>)}</div> : <div className="ct-mea-empty"><CheckCircle2 size={20}/><div><strong>No obvious warning patterns detected</strong><p>This does not prove the sender or message is genuine. Sender identity, email authenticity and the claims in the message have not been independently verified.</p></div></div>}
            </section>
            <section className="ct-mea-section">
              <div className="ct-mea-section-title"><BrainCircuit size={20}/><div><span>AI CONTEXTUAL REVIEW</span><h2>What the analysis noticed</h2></div></div>
              {loading && <div className="ct-mea-ai-state"><LoaderCircle className="ct-mea-spin" size={19}/> Reviewing sender, subject and message context…</div>}
              {!loading && aiResult?.status === "complete" && aiResult.assessment && <div className="ct-mea-ai-card"><div className="ct-mea-ai-risk"><Sparkles size={17}/> Contextual risk: <strong>{aiResult.assessment.contextualRisk.toUpperCase()}</strong></div><p className="ct-mea-ai-summary">{aiResult.assessment.summary}</p>
                {aiResult.assessment.contextNotes.length>0 && <div><h3>Context and interpretation</h3><ul>{aiResult.assessment.contextNotes.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
                {aiResult.assessment.additionalWarningSigns.length>0 && <div><h3>Additional warning signs</h3><ul>{aiResult.assessment.additionalWarningSigns.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
                {aiResult.assessment.possibleLegitimateExplanations.length>0 && <div><h3>What could also be legitimate?</h3><ul>{aiResult.assessment.possibleLegitimateExplanations.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
                {aiResult.assessment.recommendedActions.length>0 && <div><h3>Recommended next steps</h3><ul>{aiResult.assessment.recommendedActions.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
                {aiResult.assessment.limitations.length>0 && <div className="ct-mea-limitations"><h3>What this analysis cannot establish</h3><ul>{aiResult.assessment.limitations.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
              </div>}
              {!loading && aiResult?.status !== "complete" && <div className="ct-mea-ai-state"><AlertTriangle size={18}/>{aiResult?.message || "AI contextual review is unavailable. Use the rule-based findings and verify independently."}</div>}
            </section>
            <section className="ct-mea-section">
              <div className="ct-mea-section-title"><CheckCircle2 size={20}/><div><span>SAFE NEXT STEPS</span><h2>Before you respond</h2></div></div>
              <div className="ct-mea-next-grid">{nextSteps.map((step) => <article key={step.title}><strong>{step.title}</strong><p>{step.description}</p></article>)}</div>
              <div className="ct-mea-final-warning"><strong>Important limitation</strong><p>This is a decision-support tool, not proof that a message is fraudulent or legitimate. The analyzer does not authenticate email headers, verify sender ownership, inspect attachments or independently confirm claims. Verify through a trusted channel before taking action.</p></div>
              <button type="button" className="ct-mea-secondary" onClick={reset}>Analyze another message</button>
            </section>
          </section>}
          <div className="ct-mea-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
        </div>
      </section>
      <style jsx>{`
        .ct-mea-app{min-height:100vh;background:#071923;color:#eaf4f5}.ct-mea-main{margin-left:260px;min-height:100vh}.ct-mea-topbar{height:68px;padding:0 34px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #183541;color:#a9c5cc;font-size:11px;letter-spacing:.08em}.ct-mea-topbar strong{color:#e7f4f4;letter-spacing:0;font-size:13px}.ct-mea-content{max-width:1050px;margin:0 auto;padding:38px 32px 28px}.ct-mea-heading{margin-bottom:24px}.ct-mea-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#7fe0d5;font-size:11px;font-weight:850;letter-spacing:.14em}.ct-mea-heading h1{margin:14px 0 10px;color:#f2f8fb;font-size:clamp(34px,4vw,48px);font-weight:850;line-height:1.12;letter-spacing:-.04em}.ct-mea-heading p{max-width:790px;color:#b0c7ce;line-height:1.75}.ct-mea-input-card,.ct-mea-section{padding:24px;border:1px solid #214653;border-radius:17px;background:linear-gradient(145deg,#102b38,#0b202b)}.ct-mea-field{margin-bottom:17px}.ct-mea-field label{display:block;margin-bottom:10px;font-size:14px;font-weight:750;color:#edf8f8}.ct-mea-field input,.ct-mea-field select,.ct-mea-field textarea{width:100%;box-sizing:border-box;padding:14px 15px;border:1px solid #315765;border-radius:11px;background:#061923;color:#effafa;font:inherit;outline:none}.ct-mea-field input,.ct-mea-field select{min-height:52px}.ct-mea-field textarea{min-height:190px;resize:vertical;line-height:1.65}.ct-mea-field input:focus,.ct-mea-field select:focus,.ct-mea-field textarea:focus{border-color:#69d4c9;box-shadow:0 0 0 3px #69d4c922}.ct-mea-field input::placeholder,.ct-mea-field textarea::placeholder{color:#66828c}.ct-mea-count{display:block;margin-top:7px;color:#9bb7bf;font-size:11px}.ct-mea-attachment{display:flex;gap:11px;align-items:flex-start;margin:5px 0 16px;padding:14px;border:1px solid #294b57;border-radius:11px;background:#0a202b}.ct-mea-attachment input{width:18px;height:18px;accent-color:#65d2c6;margin-top:2px}.ct-mea-attachment strong,.ct-mea-attachment small{display:block}.ct-mea-attachment strong{color:#eaf7f7;font-size:13px}.ct-mea-attachment small{margin-top:5px;color:#a9c3ca;font-size:11px;line-height:1.5}.ct-mea-safety{display:flex;gap:10px;align-items:flex-start;padding:13px;border:1px solid #67562d;border-radius:10px;background:#322b19;color:#fff0b8;font-size:12px;line-height:1.6}.ct-mea-safety svg{flex:0 0 auto}.ct-mea-privacy{color:#a9c2c9;font-size:11px;line-height:1.6;margin:12px 0}.ct-mea-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.ct-mea-primary,.ct-mea-secondary{min-height:44px;padding:0 17px;border-radius:10px;font-weight:750;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:9px}.ct-mea-primary{border:1px solid #64d3c7;background:linear-gradient(110deg,#69d6c9,#3ba99f);color:#06252b}.ct-mea-primary:disabled{opacity:.45;cursor:not-allowed}.ct-mea-secondary{border:1px solid #355763;background:#102c39;color:#d5e6e9}.ct-mea-error{color:#ffb4ad;font-size:13px}.ct-mea-results{display:grid;gap:20px;margin-top:24px;scroll-margin-top:18px}.ct-mea-risk{display:flex;justify-content:space-between;gap:20px;padding:24px;border:1px solid #35515c;border-radius:16px;background:#102934}.ct-mea-risk-high{border-color:#9b4a4a;background:linear-gradient(120deg,#3a2027,#142630)}.ct-mea-risk-medium{border-color:#8b713c;background:linear-gradient(120deg,#382f1d,#142630)}.ct-mea-risk-low{border-color:#376e57;background:linear-gradient(120deg,#17382e,#142630)}.ct-mea-kicker,.ct-mea-section-title span{color:#80dcd2;font-size:10px;font-weight:850;letter-spacing:.13em}.ct-mea-risk h2{margin:8px 0;color:#83ded4;font-size:25px;font-weight:900}.ct-mea-risk p{color:#83ded4;font-weight:750}.ct-mea-risk small{color:#c1d5da;line-height:1.6}.ct-mea-score{min-width:120px;text-align:center;align-self:center}.ct-mea-score strong{display:block;color:#83ded4;font-size:42px;font-weight:900}.ct-mea-score span,.ct-mea-score small{display:block;margin-top:6px;color:#c1d5da;font-size:11px}.ct-mea-section{display:grid;gap:17px}.ct-mea-section-title{display:flex;align-items:center;gap:12px;color:#7fe0d5}.ct-mea-section-title h2{margin:4px 0;color:#edf8f8;font-size:21px}.ct-mea-signal-grid,.ct-mea-next-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.ct-mea-signal,.ct-mea-next-grid article{padding:17px;border:1px solid #294b57;border-radius:13px;background:#0a202b}.ct-mea-signal>span{color:#e6c36d;font-size:9px;font-weight:850;letter-spacing:.12em}.ct-mea-signal h3{margin:8px 0;color:#edf8f8;font-size:16px}.ct-mea-signal p,.ct-mea-next-grid p{color:#c0d4da;font-size:13px;line-height:1.65}.ct-mea-signal>div{margin-top:12px;padding:11px;border-radius:9px;background:#102e39}.ct-mea-signal>div strong,.ct-mea-next-grid strong{color:#8ce8dc;font-size:12px}.ct-mea-signal>div p{margin:5px 0 0;overflow-wrap:anywhere}.ct-mea-ai-card{padding:20px;border:1px solid #37646a;border-radius:13px;background:linear-gradient(145deg,#10313b,#0a202a)}.ct-mea-ai-risk{display:flex;gap:8px;align-items:center;color:#83e0d5;font-size:12px}.ct-mea-ai-summary{color:#effafa;line-height:1.75}.ct-mea-ai-card h3{margin:18px 0 8px;color:#86ddd4;font-size:13px}.ct-mea-ai-card ul{margin:0;padding-left:20px;color:#d0e1e5;font-size:13px;line-height:1.75}.ct-mea-limitations{margin-top:18px;padding-top:14px;border-top:1px solid #31505a}.ct-mea-ai-state,.ct-mea-empty{display:flex;gap:11px;align-items:flex-start;padding:15px;border:1px solid #35515c;border-radius:12px;background:#0b202a;color:#d5e6e9;font-size:13px;line-height:1.6}.ct-mea-empty svg{color:#83d8aa;flex:0 0 auto}.ct-mea-empty strong{color:#effafa}.ct-mea-empty p{margin:5px 0 0;color:#c0d4da}.ct-mea-final-warning{padding:15px;border:1px solid #65572e;border-radius:11px;background:#302a1b}.ct-mea-final-warning strong{color:#83ded4;font-weight:850}.ct-mea-final-warning p{margin:7px 0 0;color:#f0e4bd;font-size:13px;line-height:1.65}.ct-mea-spin{animation:ctmeaspin 1s linear infinite}@keyframes ctmeaspin{to{transform:rotate(360deg)}}.ct-mea-footer-divider{width:100%;height:1px;margin:28px 0 0;background:rgba(207,225,239,.2);box-shadow:0 1px 0 rgba(255,255,255,.025)}.ct-mea-content .cybakong-brand-footer-content{margin:14px 0 0}@media(max-width:900px){.ct-mea-main{margin-left:0}.ct-mea-content{padding:28px 18px}.ct-mea-topbar{padding:0 12px;gap:8px}.ct-mea-topbar span{flex:1;min-width:0;margin-left:92px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px;letter-spacing:.08em}.ct-mea-topbar strong{flex:0 0 auto}}@media(max-width:600px){.ct-mea-risk{flex-direction:column}.ct-mea-score{text-align:left}.ct-mea-signal-grid,.ct-mea-next-grid{grid-template-columns:1fr}.ct-mea-input-card,.ct-mea-section{padding:18px}}
      `}</style>
    </main>
  );
}
