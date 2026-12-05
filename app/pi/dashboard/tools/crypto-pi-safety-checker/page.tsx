"use client";

import { useRef, useState } from "react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import SecurityToolPremiumCard, { useSecurityToolPremiumGate } from "@/components/pi/SecurityToolPremiumGate";
import { getConfidence, getNextSteps, getRiskDetails, getRiskScore, getSignals, type Signal } from "@/lib/pi/scam-analyzer";
import { AlertTriangle, ArrowLeftRight, CheckCircle2, Coins, Fingerprint, KeyRound, LoaderCircle, ShieldAlert, ShieldCheck, Sparkles, Wallet } from "lucide-react";

type CheckGroup = "wallet" | "pi" | "transaction";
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

const groups: { id: CheckGroup; title: string; description: string; Icon: typeof Wallet; checks: { id: string; label: string; detail: string; danger?: boolean }[] }[] = [
  {
    id: "wallet", title: "Wallet & recovery safety", description: "Protect access to your wallet and recovery material.", Icon: Wallet,
    checks: [
      { id: "phrase", label: "Nobody has asked me to share my recovery phrase, seed phrase or private key.", detail: "Never disclose these secrets to support agents, websites, forms or people in chat.", danger: true },
      { id: "official-wallet", label: "I opened my wallet through its official app or trusted installation source.", detail: "Avoid wallet links sent by strangers, sponsored lookalike pages or unsolicited support messages." },
      { id: "support", label: "I have independently verified any person claiming to be wallet support.", detail: "A display name, badge or message is not proof that someone represents a wallet provider." },
      { id: "permissions", label: "I understand the permissions or signatures my wallet is asking me to approve.", detail: "A signature or token approval can authorize actions beyond a simple login." },
    ],
  },
  {
    id: "pi", title: "Pi Network & ecosystem safety", description: "Check Pi-related apps, payments, account requests and migration claims.", Icon: Coins,
    checks: [
      { id: "pi-browser", label: "I reached the Pi app or service through the official Pi Browser or a trusted Pi ecosystem route.", detail: "Do not rely on a forwarded link or a search result alone to establish that an app is genuine." },
      { id: "pi-phrase", label: "No person or website is asking me to send my Pi wallet passphrase or recovery words.", detail: "Never disclose your Pi wallet passphrase. Enter it only in the genuine wallet interface when you intentionally unlock your wallet.", danger: true },
      { id: "pi-kyc", label: "Any KYC, migration or account-status instruction is visible in my own official Pi account flow.", detail: "Treat messages demanding a fee, urgent verification or off-platform details as unverified." },
      { id: "pi-payment", label: "I have confirmed the Pi payment or transaction inside my own wallet or trusted transaction interface.", detail: "A screenshot, notification or buyer's claim is not proof that a payment was received." },
      { id: "pi-offer", label: "I have independently checked any Pi investment, giveaway, exchange or reward claim.", detail: "Guaranteed returns, free Pi offers and requests to pay to unlock Pi deserve extra scrutiny." },
    ],
  },
  {
    id: "transaction", title: "Crypto transaction check", description: "Review the details before sending, receiving, swapping or approving.", Icon: ArrowLeftRight,
    checks: [
      { id: "asset", label: "The asset and token are exactly the ones I intend to use.", detail: "A familiar token name or logo does not prove that an asset is genuine." },
      { id: "network", label: "The selected network matches the recipient or service requirements.", detail: "Similar addresses or token names do not make different networks interchangeable." },
      { id: "recipient", label: "I independently verified the full recipient address or beneficiary.", detail: "Re-check changed addresses through a previously trusted channel." },
      { id: "amount", label: "The amount, decimals and total value are correct.", detail: "Check the actual quantity, not just a rounded fiat estimate." },
      { id: "fees", label: "I understand the network fee and any additional charges.", detail: "Do not approve a fee or extra payment you cannot explain." },
      { id: "final-screen", label: "The final wallet confirmation matches what I intended to authorize.", detail: "Pause if the final screen shows an unexpected recipient, permission or transaction." },
    ],
  },
];

export default function CybaKongCryptoPiSafetyCheckerPage() {
  const { premiumRequired, setPremiumRequired, premiumCardRef } = useSecurityToolPremiumGate();
  const [activeGroup, setActiveGroup] = useState<CheckGroup>("wallet");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState("");
  const [signals, setSignals] = useState<Signal[]>([]);
  const [analyzed, setAnalyzed] = useState(false);
  const [aiResult, setAiResult] = useState<AiResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const resultsRef = useRef<HTMLElement>(null);
  const active = groups.find((group) => group.id === activeGroup)!;
  const completed = active.checks.filter((item) => checked[item.id]).length;
  const riskScore = getRiskScore(signals);
  const risk = getRiskDetails(riskScore);
  const confidence = getConfidence(signals, riskScore);
  const nextSteps = getNextSteps(signals);

  function toggle(id: string) {
    setChecked((previous) => ({ ...previous, [id]: !previous[id] }));
  }

  async function analyzeMessage() {
    if (message.trim().length < 10 || loading) return;
    const context = "Crypto and Pi Network safety review. The following is an untrusted message or request. It may concern wallet access, Pi Network, KYC, migration, payments, cryptocurrency transfers, investments, exchanges or rewards.\n\n" + message.trim();
    const detected = getSignals(context);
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
        body: JSON.stringify({ message: context, detectedSignals: detected.map((signal) => signal.title), featureKey: "crypto_safety_checker" }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) { if (response.status === 402 && data.code === "PREMIUM_REQUIRED") { setPremiumRequired(true); setAnalyzed(false); return; } setError(typeof data.error === "string" ? data.error : "The contextual analysis request could not be completed."); }
      else if (data.ai) setAiResult(data.ai as AiResult);
    } catch {
      setError("We could not connect to the analysis service. The built-in warning-pattern findings remain available.");
    } finally {
      setLoading(false);
    }
  }

  function clearMessage() {
    setMessage("");
    setSignals([]);
    setAnalyzed(false);
    setAiResult(null);
    setError("");
  }

  return (
    <main className="ct-cps-app">
      <CyberTrustNavigation />
      <section className="ct-cps-main">
        <header className="ct-cps-topbar"><span>WORKSPACE / TOOLS / CRYPTO &amp; PI SAFETY CHECKER</span><strong>CybaKong</strong></header>
        <div className="ct-cps-content">
          <div className="ct-cps-heading">
            <span className="ct-cps-eyebrow"><ShieldCheck size={15}/> CRYPTOCURRENCY &amp; PI NETWORK PROTECTION</span>
            <h1>Protect your wallet. Verify before you transact.</h1>
            <p>Check wallet safety, Pi-related requests and crypto transactions before sharing information, connecting an app, approving a request or sending assets.</p>
          </div>

          <section className="ct-cps-secret-warning"><KeyRound size={20}/><div><strong>Your wallet secrets must stay private.</strong><p>Never paste a recovery phrase, Pi wallet passphrase, seed phrase, private key, password, PIN or OTP into this checker. We will never need them to review a suspicious request.</p></div></section>

          <section className="ct-cps-checker">
            <div className="ct-cps-section-heading"><span>GUIDED SAFETY CHECK</span><h2>What do you want to check?</h2><p>Choose a category and work through its verification points. Tick an item only after you have independently confirmed it.</p></div>
            <div className="ct-cps-tabs">{groups.map(({id,title,Icon})=><button type="button" key={id} className={activeGroup===id?"active":""} onClick={()=>setActiveGroup(id)}><Icon size={17}/><span>{title}</span></button>)}</div>
            <div className="ct-cps-check-header"><div><h3>{active.title}</h3><p>{active.description}</p></div><div className="ct-cps-progress"><strong>{completed}/{active.checks.length}</strong><span>verified</span></div></div>
            <div className="ct-cps-check-list">{active.checks.map((item,index)=><label key={item.id} className={"ct-cps-check-item "+(checked[item.id]?"is-checked":"")}><input type="checkbox" checked={!!checked[item.id]} onChange={()=>toggle(item.id)}/><span className="ct-cps-check-copy"><strong>{index+1}. {item.label}</strong><small>{item.detail}</small></span>{item.danger&&<span className="ct-cps-critical">Critical</span>}</label>)}</div>
            <div className="ct-cps-check-summary">{completed===active.checks.length?<><CheckCircle2 size={18}/><span>You have marked every check as verified. This is a self-check, not independent technical verification.</span></>:<><AlertTriangle size={18}/><span>{active.checks.length-completed} check(s) remain unconfirmed. Pause before taking action until you can verify them.</span></>}</div>
            <button type="button" className="ct-cps-reset" onClick={()=>setChecked((previous)=>{const next={...previous};active.checks.forEach((item)=>delete next[item.id]);return next;})}>Reset this checklist</button>
          </section>

          <section className="ct-cps-message-card">
            <div className="ct-cps-section-heading"><span>SUSPICIOUS CRYPTO OR PI REQUEST?</span><h2>Check a message or offer.</h2><p>Paste an unsolicited message about Pi, wallet recovery, KYC, migration, investments, payments, exchanges or cryptocurrency rewards. The checker combines warning-pattern analysis with contextual AI review when available.</p></div>
            <label className="ct-cps-label" htmlFor="ct-cps-message">Suspicious message or request</label>
            <textarea id="ct-cps-message" rows={8} maxLength={5000} value={message} onChange={(event)=>{setMessage(event.target.value);setAnalyzed(false);setAiResult(null);setError("");}} placeholder="Paste the suspicious crypto or Pi-related message here…"/>
            <span className="ct-cps-count">{message.length.toLocaleString()} / 5,000 characters</span>
            <div className="ct-cps-message-warning"><AlertTriangle size={16}/><span>Remove passwords, OTPs, PINs, recovery phrases, private keys and wallet passphrases before submitting. Do not paste a live private access link.</span></div>
            <p className="ct-cps-privacy">Message content is not stored by CybaKong. When AI is enabled, the submitted text is sent to the configured AI provider for contextual analysis. Explicitly formatted secrets are redacted before the AI request.</p>
            <div className="ct-cps-actions"><button type="button" className="ct-cps-primary" onClick={()=>void analyzeMessage()} disabled={message.trim().length<10||loading}>{loading?<><LoaderCircle className="ct-cps-spin" size={17}/> Analysing…</>:<><Sparkles size={17}/> Analyze request</>}</button>{message&&<button type="button" className="ct-cps-secondary" onClick={clearMessage} disabled={loading}>Clear</button>}</div>
            {error&&<p className="ct-cps-error" role="alert">{error}</p>}
          </section>

          {premiumRequired && <SecurityToolPremiumCard cardRef={premiumCardRef} onClose={() => setPremiumRequired(false)} onSuccess={() => { setPremiumRequired(false); void analyzeMessage(); }} />}

           {analyzed&&<section ref={resultsRef} className="ct-cps-results" aria-live="polite">
            <div className={"ct-cps-risk ct-cps-risk-"+risk.className}><div><span>WARNING-PATTERN RESULT</span><h2>{risk.label}</h2><strong>{risk.title}</strong><p>{risk.description}</p></div><div className="ct-cps-score"><strong>{riskScore}</strong><span>Risk score / 100</span><small>Pattern confidence: {confidence}%</small></div></div>
            <section className="ct-cps-result-card"><div className="ct-cps-result-heading"><ShieldAlert size={20}/><div><span>RULE-BASED REVIEW</span><h2>Warning signs detected</h2></div></div>{signals.length?signals.map((signal)=><article className="ct-cps-signal" key={signal.key}><strong>{signal.title}</strong><p>{signal.explanation}</p><small>Evidence: {signal.evidence.join("; ")}</small><p className="ct-cps-action-text">Recommended action: {signal.action}</p></article>):<div className="ct-cps-empty"><CheckCircle2 size={18}/><p>No obvious warning patterns were detected. This does not prove the message, sender, offer or transaction is genuine.</p></div>}</section>
            <section className="ct-cps-result-card"><div className="ct-cps-result-heading"><Sparkles size={20}/><div><span>AI CONTEXTUAL REVIEW</span><h2>What the analysis noticed</h2></div></div>{loading&&<div className="ct-cps-ai-state"><LoaderCircle className="ct-cps-spin" size={18}/> Reviewing the request…</div>}{!loading&&aiResult?.status==="complete"&&aiResult.assessment&&<div className="ct-cps-ai"><div className="ct-cps-ai-risk">Contextual risk: <strong>{aiResult.assessment.contextualRisk.toUpperCase()}</strong></div><p className="ct-cps-ai-summary">{aiResult.assessment.summary}</p>{aiResult.assessment.contextNotes.length>0&&<div><h3>Context and interpretation</h3><ul>{aiResult.assessment.contextNotes.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{aiResult.assessment.additionalWarningSigns.length>0&&<div><h3>Additional warning signs</h3><ul>{aiResult.assessment.additionalWarningSigns.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{aiResult.assessment.possibleLegitimateExplanations.length>0&&<div><h3>Possible legitimate explanations</h3><ul>{aiResult.assessment.possibleLegitimateExplanations.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{aiResult.assessment.recommendedActions.length>0&&<div><h3>Recommended next steps</h3><ul>{aiResult.assessment.recommendedActions.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}{aiResult.assessment.limitations.length>0&&<div className="ct-cps-limitations"><h3>What this analysis cannot establish</h3><ul>{aiResult.assessment.limitations.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}</div>}{!loading&&aiResult?.status!=="complete"&&<div className="ct-cps-ai-state"><AlertTriangle size={18}/>{aiResult?.message||"AI contextual review is unavailable. Use the warning-pattern findings and verify independently."}</div>}</section>
            <section className="ct-cps-result-card"><div className="ct-cps-result-heading"><CheckCircle2 size={20}/><div><span>SAFE NEXT STEPS</span><h2>Before you act</h2></div></div><div className="ct-cps-next">{nextSteps.map((step)=><article key={step.title}><strong>{step.title}</strong><p>{step.description}</p></article>)}</div><div className="ct-cps-final-warning"><strong>Important limitation</strong><p>This checker provides decision support. It does not connect to your wallet, verify a Pi account or KYC status, inspect a blockchain transaction, authenticate an app, or prove that a person or offer is legitimate. Confirm important details through official sources you locate independently.</p></div><button type="button" className="ct-cps-secondary" onClick={clearMessage}>Check another request</button></section>
          </section>}

          <section className="ct-cps-disclaimer"><Fingerprint size={20}/><div><strong>What this checker does and does not do</strong><p>It provides guided verification checklists and message analysis. It does not ask for wallet access, connect to a wallet, sign transactions, inspect private keys or recovery phrases, or query the Pi blockchain. A completed checklist is not a guarantee of safety.</p></div></section>
          <div className="ct-cps-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
        </div>
      </section>
      <style jsx>{`
        .ct-cps-app{min-height:100vh;background:#071923;color:#eaf4f5}.ct-cps-main{margin-left:260px;min-height:100vh}.ct-cps-topbar{height:68px;padding:0 34px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #183541;color:#a9c5cc;font-size:11px;letter-spacing:.08em}.ct-cps-topbar strong{color:#e7f4f4;letter-spacing:0;font-size:13px}.ct-cps-content{max-width:1050px;margin:0 auto;padding:38px 32px 28px}.ct-cps-heading{margin-bottom:24px}.ct-cps-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#7fe0d5;font-size:11px;font-weight:850;letter-spacing:.14em}.ct-cps-heading h1{margin:14px 0 10px;color:#f2f8fb;font-size:clamp(34px,4vw,48px);font-weight:850;line-height:1.12;letter-spacing:-.04em}.ct-cps-heading p,.ct-cps-section-heading p{max-width:790px;color:#b0c7ce;line-height:1.75}.ct-cps-secret-warning{display:flex;gap:13px;padding:17px;border:1px solid #8b713c;border-radius:13px;background:#302a1b;color:#fff0b8;margin-bottom:22px}.ct-cps-secret-warning svg{flex:0 0 auto}.ct-cps-secret-warning strong{color:#fff5d4}.ct-cps-secret-warning p{margin:6px 0 0;color:#f0e4bd;line-height:1.65;font-size:13px}.ct-cps-checker,.ct-cps-message-card,.ct-cps-result-card{padding:24px;border:1px solid #214653;border-radius:17px;background:linear-gradient(145deg,#102b38,#0b202b)}.ct-cps-section-heading>span,.ct-cps-result-heading span{color:#80dcd2;font-size:10px;font-weight:850;letter-spacing:.13em}.ct-cps-section-heading h2,.ct-cps-result-heading h2{margin:7px 0;color:#edf8f8;font-size:22px}.ct-cps-section-heading p{margin:0 0 17px;font-size:13px}.ct-cps-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:18px 0}.ct-cps-tabs button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:9px;border:1px solid #315562;border-radius:10px;background:#0a202b;color:#c5d9de;font-size:12px;font-weight:750;cursor:pointer}.ct-cps-tabs button.active{border-color:#69d4c9;background:#123b43;color:#8ce8dc}.ct-cps-check-header{display:flex;justify-content:space-between;align-items:center;gap:15px;padding:16px 0;border-top:1px solid #284651}.ct-cps-check-header h3{margin:0;color:#effafa;font-size:17px}.ct-cps-check-header p{margin:5px 0 0;color:#a9c3ca;font-size:12px;line-height:1.5}.ct-cps-progress{flex:0 0 auto;text-align:center}.ct-cps-progress strong,.ct-cps-progress span{display:block}.ct-cps-progress strong{color:#83ded4;font-size:20px}.ct-cps-progress span{color:#a9c3ca;font-size:10px}.ct-cps-check-list{display:grid;gap:9px}.ct-cps-check-item{display:flex;align-items:flex-start;gap:12px;padding:14px;border:1px solid #294b57;border-radius:11px;background:#0a202b;cursor:pointer}.ct-cps-check-item.is-checked{border-color:#397c70;background:#102f36}.ct-cps-check-item input{width:19px;height:19px;flex:0 0 auto;margin:2px 0 0;accent-color:#67d4c8}.ct-cps-check-copy{flex:1;min-width:0}.ct-cps-check-copy strong,.ct-cps-check-copy small{display:block}.ct-cps-check-copy strong{color:#eaf7f7;font-size:13px;line-height:1.55}.ct-cps-check-copy small{margin-top:5px;color:#b5cbd1;font-size:11px;line-height:1.55}.ct-cps-critical{flex:0 0 auto;color:#ffe2a0;font-size:10px;font-weight:800}.ct-cps-check-summary{display:flex;align-items:flex-start;gap:9px;margin-top:15px;padding:13px;border:1px solid #66582f;border-radius:10px;background:#302a1b;color:#f0e4bd;font-size:12px;line-height:1.6}.ct-cps-check-summary svg{flex:0 0 auto;color:#e6c36d}.ct-cps-reset{margin-top:12px;border:0;background:transparent;color:#8ce8dc;font-weight:750;font-size:12px;cursor:pointer}.ct-cps-message-card{margin-top:22px}.ct-cps-label{display:block;margin:17px 0 9px;color:#edf8f8;font-size:13px;font-weight:750}.ct-cps-message-card textarea{width:100%;box-sizing:border-box;min-height:180px;padding:14px;border:1px solid #315765;border-radius:11px;background:#061923;color:#effafa;font:inherit;line-height:1.65;resize:vertical}.ct-cps-message-card textarea::placeholder{color:#66828c}.ct-cps-count{display:block;margin-top:7px;color:#9bb7bf;font-size:11px}.ct-cps-message-warning{display:flex;gap:9px;margin-top:13px;padding:12px;border:1px solid #67562d;border-radius:10px;background:#322b19;color:#fff0b8;font-size:12px;line-height:1.6}.ct-cps-message-warning svg{flex:0 0 auto}.ct-cps-privacy{color:#a9c2c9;font-size:11px;line-height:1.6}.ct-cps-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.ct-cps-primary,.ct-cps-secondary{min-height:44px;padding:0 17px;border-radius:10px;font-weight:750;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:9px}.ct-cps-primary{border:1px solid #64d3c7;background:linear-gradient(110deg,#69d6c9,#3ba99f);color:#06252b}.ct-cps-primary:disabled{opacity:.45;cursor:not-allowed}.ct-cps-secondary{border:1px solid #355763;background:#102c39;color:#d5e6e9}.ct-cps-error{color:#ffb4ad;font-size:13px}.ct-cps-results{display:grid;gap:18px;margin-top:22px;scroll-margin-top:18px}.ct-cps-risk{display:flex;justify-content:space-between;gap:20px;padding:23px;border:1px solid #8b713c;border-radius:15px;background:linear-gradient(120deg,#382f1d,#142630)}.ct-cps-risk-high{border-color:#9b4a4a;background:linear-gradient(120deg,#3a2027,#142630)}.ct-cps-risk-low{border-color:#376e57;background:linear-gradient(120deg,#17382e,#142630)}.ct-cps-risk>div:first-child>span{color:#83ded4;font-size:10px;font-weight:850;letter-spacing:.13em}.ct-cps-risk h2{margin:8px 0;color:#83ded4;font-size:25px}.ct-cps-risk>div:first-child>strong{color:#eaf7f7}.ct-cps-risk p{color:#c1d5da;font-size:13px;line-height:1.6}.ct-cps-score{min-width:120px;text-align:center;align-self:center}.ct-cps-score strong{display:block;color:#83ded4;font-size:42px}.ct-cps-score span,.ct-cps-score small{display:block;margin-top:5px;color:#c1d5da;font-size:11px}.ct-cps-result-card{display:grid;gap:14px}.ct-cps-result-heading{display:flex;align-items:center;gap:12px;color:#80ded4}.ct-cps-result-heading h2{margin:4px 0}.ct-cps-signal{padding:14px;border:1px solid #294b57;border-radius:11px;background:#0a202b}.ct-cps-signal strong{color:#effafa}.ct-cps-signal p{color:#c0d4da;font-size:13px;line-height:1.65}.ct-cps-signal small{color:#8ce8dc;font-size:11px}.ct-cps-action-text{padding:10px;border-radius:8px;background:#102e39}.ct-cps-empty,.ct-cps-ai-state{display:flex;gap:10px;align-items:flex-start;padding:14px;border:1px solid #35515c;border-radius:11px;background:#0b202a;color:#d5e6e9;font-size:13px;line-height:1.6}.ct-cps-empty p{margin:0}.ct-cps-ai{padding:17px;border:1px solid #37646a;border-radius:12px;background:#0b242e}.ct-cps-ai-risk{color:#83e0d5;font-size:12px}.ct-cps-ai-summary{color:#effafa;line-height:1.7}.ct-cps-ai h3{margin:17px 0 7px;color:#86ddd4;font-size:13px}.ct-cps-ai ul{margin:0;padding-left:20px;color:#d0e1e5;font-size:13px;line-height:1.7}.ct-cps-limitations{padding-top:12px;border-top:1px solid #31505a}.ct-cps-next{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ct-cps-next article{padding:13px;border:1px solid #294b57;border-radius:10px;background:#0a202b}.ct-cps-next strong{color:#8ce8dc;font-size:12px}.ct-cps-next p{margin:6px 0 0;color:#c0d4da;font-size:12px;line-height:1.6}.ct-cps-final-warning{padding:14px;border:1px solid #65572e;border-radius:10px;background:#302a1b}.ct-cps-final-warning strong{color:#fff0b8}.ct-cps-final-warning p{margin:6px 0 0;color:#f0e4bd;font-size:12px;line-height:1.65}.ct-cps-disclaimer{display:flex;gap:12px;margin-top:22px;padding:17px;border:1px solid #315562;border-radius:12px;background:#0c222d;color:#8ce8dc}.ct-cps-disclaimer strong{color:#eaf7f7}.ct-cps-disclaimer p{margin:6px 0 0;color:#b9d0d6;font-size:12px;line-height:1.65}.ct-cps-footer-divider{width:100%;height:1px;margin:28px 0 0;background:rgba(207,225,239,.2);box-shadow:0 1px 0 rgba(255,255,255,.025)}.ct-cps-content .cybakong-brand-footer-content{margin:14px 0 0}.ct-cps-spin{animation:ctcpsspin 1s linear infinite}@keyframes ctcpsspin{to{transform:rotate(360deg)}}@media(max-width:900px){.ct-cps-main{margin-left:0}.ct-cps-content{padding:28px 18px}.ct-cps-topbar{padding:0 12px;gap:8px}.ct-cps-topbar span{flex:1;min-width:0;margin-left:92px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px;letter-spacing:.08em}.ct-cps-topbar strong{flex:0 0 auto}}@media(max-width:600px){.ct-cps-tabs{grid-template-columns:1fr}.ct-cps-checker,.ct-cps-message-card,.ct-cps-result-card{padding:18px}.ct-cps-risk{flex-direction:column}.ct-cps-score{text-align:left}.ct-cps-next{grid-template-columns:1fr}}
      `}</style>
    </main>
  );
}
