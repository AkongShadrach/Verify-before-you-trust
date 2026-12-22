"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BadgeCheck, Loader2, ShieldAlert, Sparkles } from "lucide-react";

function PremiumCompleteContent() {
  const params = useSearchParams();
  const reference = params.get("reference") || params.get("trxref");
  const requestedReturnTo = params.get("returnTo") || "/cybakong/dashboard";
  const returnTo = requestedReturnTo.startsWith("/") && !requestedReturnTo.startsWith("//") && !requestedReturnTo.includes("\\")
    ? requestedReturnTo : "/cybakong/dashboard";
  const [status, setStatus] = useState<"checking"|"success"|"error">("checking");
  const [message, setMessage] = useState("We’re confirming your payment with Paystack.");

  useEffect(() => {
    let cancelled = false;
    async function verify() {
      if (!reference) {
        setStatus("error");
        setMessage("We couldn’t find a payment reference. Check your payment history or try again.");
        return;
      }
      try {
        const response = await fetch("/api/cybakong/premium/verify", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reference }),
        });
        const data = await response.json();
        if (cancelled) return;
        if (!response.ok || !data.verified) throw new Error(data.error || "Your payment has not been confirmed yet.");
        setStatus("success");
        setMessage("Your payment is confirmed. CybaKong Premium is now active on your account.");
      } catch (error) {
        if (cancelled) return;
        setStatus("error");
        setMessage(error instanceof Error ? error.message : "We could not confirm your payment.");
      }
    }
    void verify();
    return () => { cancelled = true; };
  }, [reference]);

  return (
    <main className="cbk-premium-result">
      <style>{`
        .cbk-premium-result{min-height:100vh;min-height:100dvh;box-sizing:border-box;display:grid;place-items:center;padding:28px 16px 56px;color:#f4fbff;background:radial-gradient(ellipse at 50% 0%,#174451 0%,#0c2634 42%,#071521 82%)}
        .cbk-premium-result *{box-sizing:border-box}
        .cbk-premium-result-card{width:min(100%,560px);padding:clamp(26px,6vw,42px);text-align:center;border:1px solid rgba(85,199,188,.3);border-radius:26px;background:linear-gradient(155deg,rgba(16,42,58,.98),rgba(7,29,42,.98));box-shadow:0 26px 75px rgba(0,0,0,.34)}
        .cbk-premium-result-icon{width:76px;height:76px;border-radius:22px;margin:0 auto 22px;display:grid;place-items:center;background:rgba(85,199,188,.13);border:1px solid rgba(85,199,188,.35);color:#55c7bc}
        .cbk-premium-result-kicker{display:flex;justify-content:center;align-items:center;gap:8px;font-size:.72rem;letter-spacing:.17em;font-weight:950;color:#d6ae55}
        .cbk-premium-result h1{font-size:clamp(2rem,7vw,2.7rem);line-height:1.08;letter-spacing:-.05em;color:#f4fbff;margin:16px 0 12px}
        .cbk-premium-result-message{max-width:430px;margin:0 auto;color:#bdd2dc;line-height:1.75;font-size:.98rem}
        .cbk-premium-result-reference{margin:20px auto 0;padding:12px 14px;max-width:100%;overflow-wrap:anywhere;border:1px solid #ffffff18;border-radius:12px;background:#071e2b;color:#9eb9c4;font-size:.76rem}
        .cbk-premium-result-actions{display:grid;grid-template-columns:1fr;gap:11px;margin-top:26px}
        .cbk-premium-result-actions a{min-height:50px;padding:14px 18px;border-radius:12px;display:flex;align-items:center;justify-content:center;text-align:center;text-decoration:none;font-weight:900;transition:transform .15s ease,border-color .15s ease}
        .cbk-premium-result-primary{background:linear-gradient(100deg,#238f88,#176b72);border:1px solid #55c7bc;color:#fff;box-shadow:0 9px 24px rgba(15,113,111,.22)}
        .cbk-premium-result-secondary{background:#102a3a;border:1px solid rgba(214,174,85,.42);color:#e9d29a}
        .cbk-premium-result-actions a:active{transform:scale(.99)}
        .cbk-premium-result-foot{margin:22px 0 0;color:#7f9ba8;font-size:.75rem}
      `}</style>
      <section className="cbk-premium-result-card" aria-live="polite">
        <div className="cbk-premium-result-icon">
          {status==="checking" ? <Loader2 size={34} className="animate-spin"/> : status==="success" ? <BadgeCheck size={38}/> : <ShieldAlert size={36}/>}
        </div>
        <div className="cbk-premium-result-kicker"><Sparkles size={15}/> CYBAKONG PREMIUM</div>
        <h1>{status==="checking"?"Verifying your payment":status==="success"?"You’re Premium!":"Payment confirmation pending"}</h1>
        <p className="cbk-premium-result-message">{message}</p>
        {reference && <p className="cbk-premium-result-reference">Payment reference: {reference}</p>}
        <div className="cbk-premium-result-actions">
          <Link className="cbk-premium-result-primary" href="/cybakong/premium">View subscription</Link>
          <Link className="cbk-premium-result-secondary" href={returnTo}>Return to where you left off</Link>
        </div>
        <p className="cbk-premium-result-foot">Secure payments · Your Premium access is verified by CybaKong.</p>
      </section>
    </main>
  );
}

export default function CybaKongPremiumCompletePage() {
  return <Suspense fallback={<main style={{minHeight:"100dvh",display:"grid",placeItems:"center",background:"#071521",color:"#f4fbff"}}>Loading payment confirmation…</main>}><PremiumCompleteContent /></Suspense>;
}
