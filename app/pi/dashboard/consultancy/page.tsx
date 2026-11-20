"use client";

import { useRef, useState } from "react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { supabase } from "@/lib/supabase";
import { ArrowRight, Headset, ShieldAlert } from "lucide-react";
import PremiumAccessGate, { usePremiumAccessGate } from "@/components/pi/PremiumAccessGate";

export default function CybaKongConsultancyPage() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");
  const formRef = useRef<HTMLFormElement>(null);
  const { premiumRequired, setPremiumRequired, premiumCardRef } = usePremiumAccessGate();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      service: String(data.get("service") || ""),
      message: String(data.get("message") || "").trim(),
      submission_channel: "cybakong_pi",
    };

    if (!payload.name || !payload.email || !payload.service || !payload.message) {
      setStatusType("error");
      setStatus("Please complete all fields before submitting your request.");
      return;
    }

    setBusy(true);
    setStatus("");
    setStatusType("");

    try {
      const accessResponse = await fetch("/api/pi/consultancy/access", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}),
      });
      const access = await accessResponse.json().catch(() => ({}));
      if (accessResponse.status === 402 && access.code === "PREMIUM_REQUIRED") {
        setPremiumRequired(true);
        setStatusType("error");
        setStatus("Your free consultancy request has been used. Upgrade to Premium to send another request.");
        return;
      }
      if (!accessResponse.ok) throw new Error(access.error || "We could not verify your consultancy access.");
      if (!supabase) throw new Error("Consultation service is not configured.");

      const { error } = await supabase.functions.invoke("consultation-notification", {
        body: payload,
      });

      if (error) throw error;

      form.reset();
      setStatusType("success");
      setStatus("Your consultancy request has been received. Please check your email for confirmation.");
    } catch (error) {
      console.error("CybaKong consultancy request error:", error);
      let message = "We could not send your request right now. Please check your connection and try again.";
      const context = (error as { context?: unknown } | null)?.context;
      if (context instanceof Response) {
        try {
          const responseBody = await context.clone().json() as { error?: unknown };
          if (typeof responseBody.error === "string" && responseBody.error.trim()) {
            message = responseBody.error;
          }
        } catch {
          // Keep the fallback message when the server response is not JSON.
        }
      }
      setStatusType("error");
      setStatus(message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="ct-dashboard-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div className="ct-consult-breadcrumb">
            <span className="ct-breadcrumb-muted">Workspace</span>
            <span className="ct-breadcrumb-divider">/</span>
            <strong>Consultancy</strong>
          </div>
          <span className="ct-network-pill"><i /> PI NETWORK · TESTNET</span>
        </header>

        <div className="ct-dashboard-content ct-consultancy-content">
          <div className="ct-consultancy-shell">
            <section className="ct-consultancy-hero">
              <span className="ct-consultancy-eyebrow"><Headset size={16}/> CYBAKONG · CONSULTANCY</span>
              <h1>When you need a person to look at the problem.</h1>
              <p>Human support for cybersecurity situations that need context, careful review or professional guidance.</p>
            </section>

            <div className="ct-consultancy-grid">
              <section className="ct-consultancy-info">
                <span className="ct-consultancy-kicker">WHEN SELF-SERVICE IS NOT ENOUGH</span>
                <h2>Some situations need human context.</h2>
                <p>Our tools can help you identify warning signs and understand possible risks. If you need help interpreting a situation or deciding what to do next, send a consultancy request.</p>

                <div className="ct-consultancy-services">
                  <h3>Areas you can ask about</h3>
                  <ul>
                    <li>Personal cybersecurity questions</li>
                    <li>Security awareness for teams and organisations</li>
                    <li>Website and digital safety reviews</li>
                    <li>Cybersecurity incident guidance</li>
                    <li>Cryptocurrency and Pi wallet safety</li>
                    <li>Business security</li>
                  </ul>
                </div>

                <div className="ct-consultancy-note">
                  <ShieldAlert size={19}/>
                  <div><strong>Important safety note</strong><p>Never include passwords, PINs, OTPs, recovery phrases, private keys or full payment-card details. Consultancy cannot guarantee recovery of money, accounts, cryptocurrency or data.</p></div>
                </div>
              </section>

              <form ref={formRef} className="ct-consultancy-form" onSubmit={submit}>
                {premiumRequired && <PremiumAccessGate cardRef={premiumCardRef} title="Continue with CybaKong Premium" description="Your free consultancy request has been used. Upgrade to Premium to submit additional consultancy requests and get continued access to professional assistance." onClose={() => setPremiumRequired(false)} onSuccess={() => { setPremiumRequired(false); formRef.current?.requestSubmit(); }} />}
                <div className="ct-consultancy-form-heading">
                  <span>REQUEST PROFESSIONAL ASSISTANCE</span>
                  <h2>Tell us how we can help.</h2>
                  <p>Share only the information needed to understand your request.</p>
                </div>

                <label>Name<input name="name" required autoComplete="name" maxLength={120} placeholder="Your name"/></label>
                <label>Email address<input type="email" name="email" required autoComplete="email" maxLength={254} placeholder="you@example.com"/></label>
                <label>What do you need help with?
                  <select name="service" required defaultValue="">
                    <option value="" disabled>Choose a service</option>
                    <option>Cybersecurity consultation</option>
                    <option>Security awareness</option>
                    <option>Website / digital safety review</option>
                    <option>Incident guidance</option>
                    <option>Crypto / wallet safety</option>
                    <option>Business security</option>
                  </select>
                </label>
                <label>Describe your request<textarea name="message" rows={7} required minLength={10} maxLength={3000} placeholder="Briefly describe what happened and what kind of assistance you need."/></label>
                <p className="ct-consultancy-privacy">Your message is submitted for review through the consultation workflow. Do not include sensitive credentials or wallet secrets.</p>

                <button type="submit" disabled={busy}>
                  {busy ? "Sending request…" : "Send consultancy request"} <ArrowRight size={18}/>
                </button>

                {status && <div className={statusType === "success" ? "ct-consultancy-status success" : "ct-consultancy-status error"} role="status" aria-live="polite">{status}</div>}
              </form>
            </div>

            <footer className="ct-consultancy-footer">
              <span>CybaKong · Verify Before You Trust Ltd.</span>
              <span>Stop. Verify. Stay Safe.</span>
            </footer>
          </div>
        </div>
      </section>

      <style jsx>{`
        .ct-consultancy-content{padding-bottom:3rem!important}
        .ct-consultancy-shell{max-width:1160px;margin:0 auto;padding:clamp(22px,4.5vw,52px);border:1px solid rgba(83,198,189,.27);border-radius:24px;background:radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%);box-shadow:0 22px 55px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.055)}
        .ct-consultancy-hero{max-width:800px;margin-bottom:34px}
        .ct-consultancy-eyebrow{display:inline-flex;align-items:center;gap:9px;color:#83e2d8;font-size:.72rem;font-weight:900;letter-spacing:.14em}
        .ct-consultancy-hero h1{margin:15px 0 12px;color:#f2f7fa;font-size:clamp(2rem,5vw,3.35rem);font-weight:850;letter-spacing:-.045em;line-height:1.1}
        .ct-consultancy-hero>p{max-width:720px;margin:0;color:#c1d2dc;font-size:.96rem;line-height:1.85}
        .ct-consultancy-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(24px,4vw,48px);align-items:start}
        .ct-consultancy-kicker,.ct-consultancy-form-heading>span{color:#83e2d8;font-size:.68rem;font-weight:900;letter-spacing:.13em}
        .ct-consultancy-info h2,.ct-consultancy-form-heading h2{margin:10px 0;color:#f2f7fa;font-size:clamp(1.35rem,3vw,1.8rem);font-weight:850;line-height:1.2;letter-spacing:-.025em}
        .ct-consultancy-info>p,.ct-consultancy-form-heading p{margin:0;color:#b9cbd5;font-size:.9rem;line-height:1.85}
        .ct-consultancy-services{margin-top:28px;padding:20px;border:1px solid rgba(116,205,200,.24);border-radius:15px;background:rgba(9,31,43,.48)}
        .ct-consultancy-services h3{margin:0 0 12px;color:#eaf5f7;font-size:1rem;font-weight:800}
        .ct-consultancy-services ul{display:grid;gap:10px;margin:0;padding-left:20px;color:#d2e2e8!important;font-size:.9rem;line-height:1.7}
        .ct-consultancy-services li{color:#d2e2e8!important}
        .ct-consultancy-services li::marker{color:#83e2d8}
        .ct-consultancy-note{display:flex;gap:12px;margin-top:18px;padding:17px;border:1px solid rgba(230,195,109,.35);border-radius:14px;background:rgba(73,57,25,.42);color:#e6c36d}
        .ct-consultancy-note svg{flex:0 0 auto;margin-top:2px}
        .ct-consultancy-note strong{color:#f0d88f;font-size:.9rem}
        .ct-consultancy-note p{margin:6px 0 0;color:#e3d4a7;font-size:.82rem;line-height:1.7}
        .ct-consultancy-form{display:grid;gap:16px;padding:clamp(18px,3vw,27px);border:1px solid rgba(116,205,200,.34);border-radius:18px;background:linear-gradient(150deg,rgba(19,57,72,.92),rgba(11,39,53,.96));box-shadow:0 14px 34px rgba(0,0,0,.18)}
        .ct-consultancy-form-heading{margin-bottom:3px}
        .ct-consultancy-form label{display:grid;gap:8px;color:#eaf5f7;font-size:.86rem;font-weight:750}
        .ct-consultancy-form input,.ct-consultancy-form select,.ct-consultancy-form textarea{width:100%;min-width:0;box-sizing:border-box;border:1px solid #496b76;border-radius:11px;background:#f6fbfc;color:#172d36;padding:13px 14px;font:inherit;font-size:.92rem;font-weight:450;outline:none}
        .ct-consultancy-form input,.ct-consultancy-form select{min-height:49px}
        .ct-consultancy-form textarea{min-height:150px;resize:vertical;line-height:1.65}
        .ct-consultancy-form input::placeholder,.ct-consultancy-form textarea::placeholder{color:#718991;opacity:1}
        .ct-consultancy-form input:focus,.ct-consultancy-form select:focus,.ct-consultancy-form textarea:focus{border-color:#70d9cf;box-shadow:0 0 0 3px rgba(112,217,207,.17)}
        .ct-consultancy-privacy{margin:0;color:#9fb9c2;font-size:.77rem;line-height:1.65}
        .ct-consultancy-form button{display:flex;align-items:center;justify-content:center;gap:10px;min-height:51px;padding:12px 17px;border:1px solid #68cfc4;border-radius:11px;background:linear-gradient(120deg,#69d6ca,#3da99f);color:#082d35;font-size:.92rem;font-weight:900;cursor:pointer}
        .ct-consultancy-form button:disabled{opacity:.65;cursor:wait}
        .ct-consultancy-form button:focus-visible{outline:2px solid #a0f0e6;outline-offset:3px}
        .ct-consultancy-status{padding:13px 14px;border-radius:10px;font-size:.84rem;line-height:1.65}
        .ct-consultancy-status.success{border:1px solid rgba(112,217,173,.4);background:rgba(27,91,72,.35);color:#a9f0d0}
        .ct-consultancy-status.error{border:1px solid rgba(255,135,135,.4);background:rgba(104,38,43,.35);color:#ffc1c1}
        .ct-consultancy-footer{display:flex;justify-content:space-between;gap:12px;margin-top:35px;padding-top:20px;border-top:1px solid rgba(160,193,205,.16);color:#8faab5;font-size:.78rem;line-height:1.6}
        @media(max-width:820px){.ct-consultancy-grid{grid-template-columns:1fr}.ct-consultancy-shell{padding:22px 17px;border-radius:18px}}
        @media(max-width:480px){.ct-consultancy-footer{flex-direction:column}.ct-consultancy-form{padding:17px}}
      `}</style>
    </main>
  );
}
