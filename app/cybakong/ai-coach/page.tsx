"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {
  ArrowRight, BookOpen, Bot, BrainCircuit, Languages, LifeBuoy,
  MessageCircle, RotateCcw, Send, ShieldAlert, ShieldCheck, Sparkles,
  UserRound, WandSparkles,
} from "lucide-react";

type Capability = "ask" | "threat" | "personal" | "learn" | "incident" | "language";
type Language = "english" | "pidgin" | "yoruba" | "igbo" | "hausa";
type CoachResult = {
  title: string;
  summary: string;
  steps: string[];
  lesson: string;
  risk: "low" | "caution" | "high" | "unknown";
  mode: "offline-knowledge";
  language: Language;
  disclaimer: string;
};

const capabilities: { id: Capability; title: string; description: string; icon: typeof MessageCircle; prompt: string }[] = [
  { id: "ask", title: "Ask CybaKong", description: "Get clear answers to everyday cybersecurity questions.", icon: MessageCircle, prompt: "How can I protect myself from common online scams?" },
  { id: "threat", title: "Scam & Threat Analysis", description: "Understand warning signs in suspicious messages and situations.", icon: ShieldAlert, prompt: "Someone sent me a WhatsApp message promising a cash prize if I pay a fee. What should I check?" },
  { id: "personal", title: "Personal Cybersecurity Coach", description: "Build safer habits for your phone, accounts and money.", icon: UserRound, prompt: "Help me improve my everyday phone and account security." },
  { id: "learn", title: "Learn with CybaKong", description: "Practise practical safety lessons and knowledge checks.", icon: BookOpen, prompt: "Teach me how to recognise phishing messages." },
  { id: "incident", title: "Incident Response Guide", description: "Know what to do after a suspicious click, exposed code or payment.", icon: LifeBuoy, prompt: "I clicked a suspicious link. What should I do now?" },
  { id: "language", title: "African Language Companion", description: "Get cybersecurity guidance in accessible local language.", icon: Languages, prompt: "Explain how to avoid WhatsApp scams in simple language." },
];

const languageOptions: { value: Language; label: string; available: boolean }[] = [
  { value: "english", label: "English", available: true },
  { value: "pidgin", label: "Nigerian Pidgin · basic", available: true },
  { value: "yoruba", label: "Yorùbá · coming soon", available: false },
  { value: "igbo", label: "Igbo · coming soon", available: false },
  { value: "hausa", label: "Hausa · coming soon", available: false },
];

export default function CybaKongAiCoachPage() {
  const [capability, setCapability] = useState<Capability>("ask");
  const [language, setLanguage] = useState<Language>("english");
  const [draft, setDraft] = useState("");
  const [result, setResult] = useState<CoachResult | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const message = (preset ?? draft).trim();
    if (message.length < 3 || sending) return;
    setSending(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/cybakong/ai/coach", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ capability, language, message }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || `The Coach could not respond (HTTP ${response.status}).`);
      setResult(data.result as CoachResult);
      setDraft("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The Coach could not complete that request.");
    } finally {
      setSending(false);
    }
  }

  function reset() {
    if (sending) return;
    setDraft("");
    setResult(null);
    setError("");
  }

  const selected = capabilities.find((item) => item.id === capability)!;

  return (
    <main className="ct-dashboard-app ct-ai-coach-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div className="ct-ai-breadcrumb"><Link href="/cybakong/dashboard">Command Centre</Link><span>/</span><strong>AI Coach</strong></div>
        </header>
        <div className="ct-ai-content">
          <div className="ct-ai-shell">
            <div className="ct-ai-heading">
              <div>
                <span className="ct-ai-eyebrow"><Sparkles size={14}/> CYBAKONG INTELLIGENCE</span>
                <h1>Your Cybersecurity Companion</h1>
                <p>Six connected ways to understand threats, build safer habits and know what to do next.</p>
              </div>
              <span className="ct-ai-mode"><ShieldCheck size={14}/> Free knowledge mode</span>
            </div>

            <section className="ct-ai-capabilities" aria-label="Choose a Coach capability">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.id} type="button" className={capability === item.id ? "ct-ai-capability is-active" : "ct-ai-capability"} onClick={() => { setCapability(item.id); setResult(null); setError(""); setDraft(item.prompt); }}>
                    <span className="ct-ai-capability-icon"><Icon size={20}/></span>
                    <span className="ct-ai-capability-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
                    <ArrowRight size={16} className="ct-ai-capability-arrow"/>
                  </button>
                );
              })}
            </section>

            <div className="ct-ai-workspace">
              <section className="ct-ai-main-panel">
                <div className="ct-ai-panel-heading">
                  <span className="ct-ai-orb"><Bot size={25}/></span>
                  <div><span className="ct-ai-eyebrow">YOUR COACH</span><h2>{selected.title}</h2><p>{selected.description}</p></div>
                  <button className="ct-ai-reset" type="button" onClick={reset} disabled={sending} aria-label="Clear response"><RotateCcw size={16}/></button>
                </div>
                <form className="ct-ai-composer" onSubmit={(event) => submit(event)}>
                  <label htmlFor="ct-ai-message">What would you like help with?</label>
                  <textarea id="ct-ai-message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Describe what happened or ask a question…" rows={3} maxLength={3000} disabled={sending}/>
                  <div className="ct-ai-composer-foot">
                    <span>{draft.length}/3000 · Never share passwords, OTPs or PINs</span>
                    <button type="submit" disabled={draft.trim().length < 3 || sending}>{sending ? "Checking…" : "Get guidance"} <Send size={16}/></button>
                  </div>
                </form>

                {error && <div className="ct-ai-error" role="alert">{error}</div>}
                {sending && <div className="ct-ai-loading"><span/><span/><span/> Preparing guidance from CybaKong's offline knowledge…</div>}
                {result && (
                  <article className="ct-ai-result" aria-live="polite">
                    <div className="ct-ai-result-top">
                      <div><span className="ct-ai-eyebrow">CYBAKONG GUIDANCE</span><h3>{result.title}</h3></div>
                      <span className={`ct-ai-risk risk-${result.risk}`}>{result.risk === "high" ? "High caution" : result.risk === "caution" ? "Be cautious" : result.risk === "low" ? "Lower concern" : "Needs more detail"}</span>
                    </div>
                    <p className="ct-ai-summary">{result.summary}</p>
                    <h4>What to do next</h4>
                    <ol>{result.steps.map((step, index) => <li key={index}>{step}</li>)}</ol>
                    <div className="ct-ai-lesson"><strong>Remember</strong><p>{result.lesson}</p></div>
                    <p className="ct-ai-disclaimer">{result.disclaimer}</p>
                    <span className="ct-ai-source-note"><ShieldCheck size={13}/> Offline CybaKong knowledge · No OpenAI request or paid API usage</span>
                  </article>
                )}
                {!result && !error && !sending && (
                  <div className="ct-ai-starter">
                    <WandSparkles size={18}/><div><strong>Start with a guided question</strong><p>{selected.prompt}</p></div>
                    <button type="button" onClick={() => submit(undefined, selected.prompt)}><ArrowRight size={16}/></button>
                  </div>
                )}
              </section>

              <aside className="ct-ai-side-panel">
                <div className="ct-ai-side-card"><span className="ct-ai-side-icon"><BrainCircuit size={20}/></span><strong>CybaKong Knowledge Engine</strong><p>Uses built-in safety guidance and practical scam patterns. It works without paid AI calls.</p></div>
                <div className="ct-ai-side-card"><span className="ct-ai-side-icon"><Languages size={20}/></span><strong>Language</strong><select value={language} onChange={(event) => setLanguage(event.target.value as Language)}>{languageOptions.map((option) => <option key={option.value} value={option.value} disabled={!option.available}>{option.label}</option>)}</select><p>Pidgin support is an initial basic adaptation. Yoruba, Igbo and Hausa need fuller translation and review before release.</p></div>
                <div className="ct-ai-preview-note"><strong>Development mode</strong><p>This first version uses curated rules and guidance, not a live AI model. It does not inspect links, messages, accounts or devices automatically.</p></div>
              </aside>
            </div>
            <p className="ct-ai-footer-note">CybaKong guidance is educational and may not identify every threat. For suspected financial fraud, contact your bank through its official channel immediately.</p>
          </div>
        </div>
      </section>
      <style jsx>{`
        .ct-ai-capability-copy strong{color:#7edbd1}
        .ct-ai-content{padding:clamp(16px,3vw,32px);width:100%;box-sizing:border-box}.ct-ai-shell{max-width:1200px;margin:0 auto;color:#e8f4f5}
        .ct-ai-breadcrumb{display:flex;gap:10px;align-items:center;font-size:13px;color:#8daab3}.ct-ai-breadcrumb a{color:#a9c7cd;text-decoration:none}.ct-ai-breadcrumb strong{color:#e8f4f5}
        .ct-ai-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin:4px 0 22px}.ct-ai-eyebrow{display:inline-flex;align-items:center;gap:7px;color:#78d9ce;font-size:10px;font-weight:800;letter-spacing:.14em}
        .ct-ai-heading h1{font-size:clamp(26px,4vw,38px);line-height:1.15;margin:10px 0 8px;color:#f2fbfb}.ct-ai-heading p{max-width:680px;margin:0;color:#a9c0c8;line-height:1.65;font-size:14px}
        .ct-ai-mode{display:inline-flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #286c63;border-radius:999px;color:#8ce1d5;background:#102f37;font-size:11px;font-weight:800;white-space:nowrap}
        .ct-ai-capabilities{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:17px}.ct-ai-capability{display:flex;align-items:center;gap:11px;min-width:0;text-align:left;padding:14px;border:1px solid #294957;border-radius:13px;background:linear-gradient(145deg,#102b3b,#0b202e);color:#e4f1f2;cursor:pointer}.ct-ai-capability.is-active{border-color:#55c7bc;background:linear-gradient(145deg,#153b45,#102c39);box-shadow:inset 0 0 0 1px rgba(85,199,188,.18)}.ct-ai-capability-icon,.ct-ai-side-icon{width:37px;height:37px;flex:0 0 37px;display:grid;place-items:center;border-radius:11px;background:#173e49;color:#7edbd1}.ct-ai-capability-copy{display:grid;gap:4px;min-width:0}.ct-ai-capability-copy strong{font-size:12px}.ct-ai-capability-copy small{font-size:10px;line-height:1.45;color:#9fb8c0}.ct-ai-capability-arrow{margin-left:auto;flex:0 0 auto;color:#6ccfc5}
        .ct-ai-workspace{display:grid;grid-template-columns:minmax(0,1fr) 265px;gap:16px;align-items:start}.ct-ai-main-panel,.ct-ai-side-card,.ct-ai-preview-note{border:1px solid rgba(91,190,184,.24);border-radius:16px;background:linear-gradient(145deg,#102b3b,#0b202e);box-shadow:0 14px 40px rgba(0,0,0,.14)}.ct-ai-main-panel{padding:clamp(14px,2vw,21px);min-height:430px}
        .ct-ai-panel-heading{display:flex;align-items:center;gap:12px;margin-bottom:19px}.ct-ai-orb{width:48px;height:48px;flex:0 0 48px;display:grid;place-items:center;border-radius:15px;color:#7ce0d5;background:radial-gradient(circle at 30% 20%,#245d65,#123341);border:1px solid #39757a}.ct-ai-panel-heading h2{font-size:18px;color:#f1fbfb;margin:4px 0}.ct-ai-panel-heading p{font-size:11px;color:#a9c1c8;margin:0;line-height:1.5}.ct-ai-reset{margin-left:auto;border:1px solid #315563;border-radius:9px;background:#102b3a;color:#bcd7dc;padding:9px}
        .ct-ai-composer{border:1px solid #315562;border-radius:13px;background:#091e2b;padding:12px}.ct-ai-composer label{display:block;color:#a9c6cc;font-size:11px;font-weight:700;margin-bottom:7px}.ct-ai-composer textarea{width:100%;resize:vertical;min-height:75px;max-height:180px;border:0;outline:0;background:transparent;color:#effafa;font:inherit;font-size:14px;line-height:1.55}.ct-ai-composer textarea::placeholder{color:#78939d}.ct-ai-composer-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid #1d3b48;padding-top:10px}.ct-ai-composer-foot>span{font-size:10px;color:#8caab3;line-height:1.4}.ct-ai-composer-foot button{display:flex;align-items:center;gap:8px;padding:10px 13px;border:0;border-radius:9px;background:#5bc7bd;color:#06232d;font-weight:800;font-size:12px}.ct-ai-composer-foot button:disabled{opacity:.4}
        .ct-ai-starter{display:flex;align-items:center;gap:12px;margin-top:14px;padding:13px;border:1px solid #294b59;border-radius:12px;background:#0d2634;color:#7edbd1}.ct-ai-starter>div{flex:1;min-width:0}.ct-ai-starter strong{font-size:12px;color:#dcebed}.ct-ai-starter p{font-size:11px;line-height:1.5;color:#9fb8c0;margin:4px 0 0}.ct-ai-starter button{border:0;background:transparent;color:#7edbd1;padding:7px}
        .ct-ai-result{margin-top:17px;padding:17px;border:1px solid #315764;border-radius:13px;background:#0b2431}.ct-ai-result-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}.ct-ai-result h3{font-size:19px;color:#f0fbfb;margin:5px 0 0}.ct-ai-risk{font-size:10px;font-weight:800;padding:6px 8px;border-radius:999px;white-space:nowrap}.risk-high{background:#492b2c;color:#ffc2b8}.risk-caution{background:#493d27;color:#f4d18b}.risk-low{background:#1c4038;color:#9ce0c4}.risk-unknown{background:#293b48;color:#c1d5df}.ct-ai-summary{font-size:13px;line-height:1.7;color:#c5dadd;margin:13px 0}.ct-ai-result h4{font-size:12px;color:#7edbd1;margin:15px 0 8px}.ct-ai-result ol{padding-left:21px;margin:0;display:grid;gap:9px}.ct-ai-result li{font-size:12px;line-height:1.65;color:#d8e8e9;padding-left:3px}.ct-ai-lesson{margin-top:15px;padding:12px;border-left:3px solid #5bc7bd;background:#102f3a;border-radius:0 9px 9px 0}.ct-ai-lesson strong{font-size:11px;color:#83ddd3}.ct-ai-lesson p{font-size:12px;line-height:1.6;color:#c6dcdf;margin:5px 0 0}.ct-ai-disclaimer{font-size:10px;line-height:1.6;color:#93aeb5;margin:13px 0 0}.ct-ai-source-note{display:flex;align-items:center;gap:6px;margin-top:12px;color:#83d8cd;font-size:10px}
        .ct-ai-error{padding:11px 13px;margin:12px 0 0;border:1px solid #8b514d;border-radius:10px;background:#3a2427;color:#ffd4ce;font-size:12px}.ct-ai-loading{display:flex;align-items:center;gap:6px;margin-top:14px;color:#9bbac1;font-size:11px}.ct-ai-loading span{width:6px;height:6px;border-radius:50%;background:#70d4ca;animation:ctAiPulse 1s infinite alternate}.ct-ai-loading span:nth-child(2){animation-delay:.2s}.ct-ai-loading span:nth-child(3){animation-delay:.4s}@keyframes ctAiPulse{to{opacity:.25;transform:translateY(-3px)}}
        .ct-ai-side-panel{display:grid;gap:12px}.ct-ai-side-card,.ct-ai-preview-note{padding:16px}.ct-ai-side-icon{margin-bottom:11px}.ct-ai-side-card strong,.ct-ai-preview-note strong{display:block;color:#e9f7f7;font-size:13px}.ct-ai-side-card p,.ct-ai-preview-note p{font-size:11px;line-height:1.65;color:#9fb8c0;margin:7px 0 0}.ct-ai-side-card select{width:100%;margin-top:11px;padding:9px;border:1px solid #315562;border-radius:8px;background:#091e2b;color:#d9eeee;font-size:11px}.ct-ai-footer-note{color:#78959f;font-size:10px;line-height:1.6;margin:15px 2px}
        @media(max-width:950px){.ct-ai-workspace{grid-template-columns:1fr}.ct-ai-side-panel{grid-template-columns:repeat(2,minmax(0,1fr))}.ct-ai-preview-note{grid-column:1/-1}}
        @media(max-width:680px){.ct-ai-capabilities{grid-template-columns:repeat(2,minmax(0,1fr))}.ct-ai-heading{display:block}.ct-ai-mode{margin-top:13px}.ct-ai-side-panel{grid-template-columns:1fr}}
        @media(max-width:420px){.ct-ai-capabilities{grid-template-columns:1fr}.ct-ai-content{padding:13px}.ct-ai-main-panel{padding:12px}.ct-ai-composer-foot{align-items:flex-end}.ct-ai-composer-foot>span{max-width:58%}.ct-ai-result-top{display:block}.ct-ai-risk{display:inline-block;margin-top:9px}}
      `}</style>
    </main>
  );
}
