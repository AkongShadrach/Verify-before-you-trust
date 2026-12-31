"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, Bot, Send, ShieldCheck, Sparkles, UserRound, RotateCcw } from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; content: string };
type Usage = { used: number; limit: number; remaining: number; premium: boolean; resetsAt: string };

const suggestions = [
  "Someone sent me a WhatsApp message promising a cash prize if I pay a fee. What should I check?",
  "How can I tell whether a bank text message is genuine or a phishing attempt?",
  "What should I do if I accidentally clicked a suspicious link?",
];

export default function CybaKongAiCoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [usage, setUsage] = useState<Usage | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const canSend = draft.trim().length >= 10 && !sending;

  const remainingLabel = useMemo(() => {
    if (!usage) return "Allowance is checked when you send your first message";
    return `${usage.remaining} of ${usage.limit} requests remaining this month`;
  }, [usage]);

  async function sendMessage(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const text = (preset ?? draft).trim();
    if (text.length < 10 || sending) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setDraft("");
    setError("");
    setSending(true);

    // The current preview gateway accepts one validated user message per request.
    // Include a short transcript so follow-up questions retain conversational context.
    const transcript = nextMessages.slice(-6).map((item) =>
      `${item.role === "user" ? "User" : "CybaKong AI Coach"}: ${item.content}`
    ).join("\n\n");

    try {
      const response = await fetch("/api/cybakong/ai/gateway", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "gateway_test", message: transcript }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data.usage) setUsage(data.usage as Usage);
        throw new Error(data.error || `The request failed (HTTP ${response.status}).`);
      }
      setMessages((current) => [...current, { role: "assistant", content: data.result || "I couldn't produce a response. Please try again." }]);
      if (data.usage) {
        const snapshot = data.usage as Usage;
        setUsage({ ...snapshot, used: Math.min(snapshot.limit, snapshot.used + 1), remaining: Math.max(0, snapshot.remaining - 1) });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "The AI Coach could not complete that request.");
    } finally {
      setSending(false);
    }
  }

  function startNewChat() {
    if (sending) return;
    setMessages([]);
    setDraft("");
    setError("");
  }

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
                <h1>Your AI Cybersecurity Coach</h1>
                <p>Ask questions, understand suspicious activity and learn safer ways to navigate everyday digital life.</p>
              </div>
              <button className="ct-ai-new-chat" type="button" onClick={startNewChat} disabled={sending}><RotateCcw size={15}/> New chat</button>
            </div>
            <div className="ct-ai-workspace">
              <section className="ct-ai-chat-panel" aria-label="AI Coach conversation">
                {messages.length === 0 ? (
                  <div className="ct-ai-welcome">
                    <span className="ct-ai-orb"><Bot size={31}/></span>
                    <h2>How can I help you stay safe?</h2>
                    <p>Describe what happened or ask a cybersecurity question. Never include passwords, OTPs, PINs, recovery phrases or private keys.</p>
                    <div className="ct-ai-suggestions">
                      {suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => sendMessage(undefined, suggestion)} disabled={sending}>{suggestion}<span>→</span></button>)}
                    </div>
                  </div>
                ) : (
                  <div className="ct-ai-messages" aria-live="polite">
                    {messages.map((message, index) => (
                      <article className={message.role === "user" ? "ct-ai-message is-user" : "ct-ai-message is-assistant"} key={index}>
                        <span className="ct-ai-avatar">{message.role === "user" ? <UserRound size={17}/> : <Bot size={17}/>}</span>
                        <div className="ct-ai-message-body"><span>{message.role === "user" ? "YOU" : "CYBAKONG AI COACH"}</span><p>{message.content}</p></div>
                      </article>
                    ))}
                    {sending && <div className="ct-ai-thinking"><span/><span/><span/> CybaKong is thinking…</div>}
                  </div>
                )}
                {error && <div className="ct-ai-error" role="alert">{error}</div>}
                <form className="ct-ai-composer" onSubmit={(event) => sendMessage(event)}>
                  <textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask a cybersecurity question…" rows={2} maxLength={6000} disabled={sending} />
                  <div className="ct-ai-composer-foot"><span>{draft.length}/6000 · Don't share secrets or financial credentials</span><button type="submit" disabled={!canSend}><Send size={17}/> Send</button></div>
                </form>
              </section>
              <aside className="ct-ai-side-panel">
                <div className="ct-ai-side-card"><span className="ct-ai-side-icon"><ShieldCheck size={20}/></span><strong>Defensive guidance</strong><p>Practical, safety-first explanations. The Coach does not verify live senders, websites or transactions.</p></div>
                <div className="ct-ai-side-card"><span className="ct-ai-side-icon"><Sparkles size={20}/></span><strong>Your AI allowance</strong><b>{usage ? `${usage.remaining} / ${usage.limit}` : "—"}</b><p>{remainingLabel}</p>{usage && <small>{usage.premium ? "Premium allowance" : "Free allowance"} · Resets {new Date(usage.resetsAt).toLocaleDateString()}</small>}</div>
                <div className="ct-ai-preview-note"><strong>Preview testing</strong><p>This AI Coach is currently available only to approved preview accounts. Your usage is recorded in the isolated development environment.</p></div>
              </aside>
            </div>
            <p className="ct-ai-disclaimer">AI guidance can make mistakes. For urgent financial or account-security concerns, contact the relevant provider through its official channel.</p>
          </div>
        </div>
      </section>
      <style jsx>{`
        .ct-ai-content{padding:clamp(18px,3vw,34px);width:100%;box-sizing:border-box}
        .ct-ai-shell{max-width:1180px;margin:0 auto;color:#e8f4f5}
        .ct-ai-breadcrumb{display:flex;gap:10px;align-items:center;font-size:13px;color:#8daab3}.ct-ai-breadcrumb a{color:#a9c7cd;text-decoration:none}.ct-ai-breadcrumb strong{color:#e8f4f5}
        .ct-ai-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin:4px 0 24px}
        .ct-ai-eyebrow{display:inline-flex;align-items:center;gap:7px;color:#78d9ce;font-size:11px;font-weight:800;letter-spacing:.14em}
        .ct-ai-heading h1{font-size:clamp(26px,4vw,38px);line-height:1.15;margin:12px 0 9px;color:#f2fbfb}
        .ct-ai-heading p{max-width:680px;margin:0;color:#a9c0c8;line-height:1.65;font-size:14px}
        .ct-ai-new-chat{display:flex;align-items:center;gap:8px;padding:10px 13px;border:1px solid #315563;border-radius:10px;background:#102b3a;color:#cce7e8;font-weight:700;white-space:nowrap}
        .ct-ai-new-chat:disabled{opacity:.5}
        .ct-ai-workspace{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:18px;align-items:start}
        .ct-ai-chat-panel,.ct-ai-side-card,.ct-ai-preview-note{border:1px solid rgba(91,190,184,.24);border-radius:17px;background:linear-gradient(145deg,#102b3b,#0b202e);box-shadow:0 14px 40px rgba(0,0,0,.16)}
        .ct-ai-chat-panel{min-height:590px;display:flex;flex-direction:column;padding:clamp(14px,2vw,22px)}
        .ct-ai-welcome{max-width:620px;width:100%;margin:auto;text-align:center;padding:30px 0}
        .ct-ai-orb{width:64px;height:64px;margin:0 auto 18px;display:grid;place-items:center;border-radius:20px;color:#7ce0d5;background:radial-gradient(circle at 30% 20%,#245d65,#123341);border:1px solid #39757a}
        .ct-ai-welcome h2{font-size:24px;color:#f1fbfb;margin:0 0 9px}.ct-ai-welcome>p{font-size:13px;line-height:1.6;color:#a9c1c8;margin:0 auto 24px;max-width:500px}
        .ct-ai-suggestions{display:grid;gap:9px;text-align:left}.ct-ai-suggestions button{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 14px;border-radius:11px;border:1px solid #294b59;background:#0d2634;color:#cce0e3;text-align:left;line-height:1.45;font-size:13px}.ct-ai-suggestions button span{color:#78d9ce;font-size:18px}.ct-ai-suggestions button:disabled{opacity:.55}
        .ct-ai-messages{display:grid;gap:18px;align-content:start;flex:1;padding:6px 2px 22px}.ct-ai-message{display:flex;gap:11px;align-items:flex-start}.ct-ai-avatar{width:32px;height:32px;flex:0 0 32px;display:grid;place-items:center;border-radius:10px;background:#153b48;color:#7edbd1}.ct-ai-message.is-user .ct-ai-avatar{background:#26394a;color:#e3c47d}.ct-ai-message-body{min-width:0;max-width:100%}.ct-ai-message-body>span{font-size:10px;letter-spacing:.12em;font-weight:800;color:#7fd8cf}.ct-ai-message.is-user .ct-ai-message-body>span{color:#d8bd80}.ct-ai-message-body p{white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0 0;color:#e0edef;font-size:14px;line-height:1.7}
        .ct-ai-thinking{color:#9bbac1;font-size:13px;display:flex;align-items:center;gap:5px}.ct-ai-thinking span{width:6px;height:6px;border-radius:50%;background:#70d4ca;animation:ctAiPulse 1s infinite alternate}.ct-ai-thinking span:nth-child(2){animation-delay:.2s}.ct-ai-thinking span:nth-child(3){animation-delay:.4s}@keyframes ctAiPulse{to{opacity:.25;transform:translateY(-3px)}}
        .ct-ai-error{padding:11px 13px;margin:0 0 12px;border:1px solid #8b514d;border-radius:10px;background:#3a2427;color:#ffd4ce;font-size:13px}
        .ct-ai-composer{margin-top:auto;border:1px solid #315562;border-radius:13px;background:#091e2b;padding:10px}
        .ct-ai-composer textarea{width:100%;resize:vertical;min-height:58px;max-height:160px;border:0;outline:0;background:transparent;color:#effafa;font:inherit;font-size:14px;line-height:1.55}.ct-ai-composer textarea::placeholder{color:#78939d}
        .ct-ai-composer-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid #1d3b48;padding-top:9px}.ct-ai-composer-foot>span{font-size:10px;color:#8caab3;line-height:1.4}.ct-ai-composer-foot button{display:flex;align-items:center;gap:7px;padding:9px 14px;border:0;border-radius:9px;background:#5bc7bd;color:#06232d;font-weight:800}.ct-ai-composer-foot button:disabled{opacity:.4}
        .ct-ai-side-panel{display:grid;gap:13px}.ct-ai-side-card,.ct-ai-preview-note{padding:17px}.ct-ai-side-icon{width:36px;height:36px;display:grid;place-items:center;border-radius:11px;background:#173e49;color:#7edbd1;margin-bottom:12px}.ct-ai-side-card strong,.ct-ai-preview-note strong{display:block;color:#e9f7f7;font-size:14px}.ct-ai-side-card p,.ct-ai-preview-note p{font-size:12px;line-height:1.6;color:#9fb8c0;margin:7px 0 0}.ct-ai-side-card>b{display:block;font-size:29px;color:#7edbd1;margin-top:12px}.ct-ai-side-card small{display:block;color:#83a7b0;font-size:10px;margin-top:9px}
        .ct-ai-disclaimer{color:#78959f;font-size:11px;line-height:1.6;margin:16px 2px}
        @media(max-width:850px){.ct-ai-workspace{grid-template-columns:1fr}.ct-ai-side-panel{grid-template-columns:repeat(2,minmax(0,1fr))}.ct-ai-preview-note{grid-column:1/-1}.ct-ai-chat-panel{min-height:560px}}
        @media(max-width:560px){.ct-ai-content{padding:14px}.ct-ai-heading{display:block}.ct-ai-new-chat{margin-top:15px}.ct-ai-side-panel{grid-template-columns:1fr}.ct-ai-chat-panel{min-height:540px;padding:12px}.ct-ai-composer-foot{align-items:flex-end}.ct-ai-composer-foot>span{max-width:65%}}
      `}</style>
    </main>
  );
}
