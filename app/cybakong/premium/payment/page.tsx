"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard, LockKeyhole, ShieldCheck, Wallet } from "lucide-react";

type Currency = "NGN" | "USD";
type Plan = "premium_monthly" | "premium_annual";

const prices = { NGN: { premium_monthly: 3000, premium_annual: 30000 }, USD: { premium_monthly: 3, premium_annual: 30 } };
const money = (amount: number, currency: Currency) => new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", { style: "currency", currency, maximumFractionDigits: currency === "NGN" ? 0 : 2 }).format(amount);

export default function CybaKongPaymentMethodPage() {
  const [plan, setPlan] = useState<Plan>("premium_monthly");
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [returnTo, setReturnTo] = useState("/cybakong/dashboard");
  const [backTo, setBackTo] = useState("/cybakong/premium");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedPlan = params.get("plan");
    const selectedCurrency = params.get("currency");
    const requestedReturn = params.get("returnTo");
    const requestedBack = params.get("backTo");
    if (selectedPlan === "premium_monthly" || selectedPlan === "premium_annual") setPlan(selectedPlan);
    if (selectedCurrency === "NGN" || selectedCurrency === "USD") setCurrency(selectedCurrency);
    if (requestedReturn?.startsWith("/") && !requestedReturn.startsWith("//") && !requestedReturn.includes("\\\\")) setReturnTo(requestedReturn);
    if (requestedBack?.startsWith("/") && !requestedBack.startsWith("//") && !requestedBack.includes("\\\\")) setBackTo(requestedBack);
  }, []);

  async function payWithPaystack() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/cybakong/premium/initialize", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, currency, returnTo }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.authorizationUrl !== "string") throw new Error(data.error || "Could not start secure payment.");
      window.location.assign(data.authorizationUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Payment could not be started. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="cbk-payment-page">
      <style jsx global>{`
        .cbk-payment-page{min-height:100dvh;box-sizing:border-box;padding:28px 16px 56px;background:radial-gradient(ellipse at 50% -15%,#1b5965 0%,#102f40 38%,#071b28 78%);color:#f4fbff}
        .cbk-payment-wrap{width:min(100%,720px);margin:0 auto}
        .cbk-payment-back{display:inline-flex;align-items:center;gap:8px;color:#b9e8e3;text-decoration:none;font-weight:800;font-size:.9rem}
        .cbk-payment-panel{margin:26px auto 0;padding:clamp(20px,5vw,34px);border:1px solid rgba(115,224,210,.28);border-radius:25px;background:linear-gradient(150deg,rgba(19,57,73,.97),rgba(8,31,45,.98));box-shadow:0 24px 70px rgba(0,0,0,.3)}
        .cbk-payment-kicker{display:flex;align-items:center;gap:8px;color:#7ce3d5;font-size:.75rem;font-weight:950;letter-spacing:.14em}
        .cbk-payment-panel h1{color:#f4fbff!important;font-weight:950;text-shadow:0 1px 0 rgba(0,0,0,.12);font-size:clamp(1.9rem,6vw,2.65rem);line-height:1.1;letter-spacing:-.045em;margin:17px 0 10px}
        .cbk-payment-intro{color:#bdd2dc;line-height:1.65;margin:0}
        .cbk-payment-summary{display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap;margin:24px 0;padding:16px;border-radius:15px;background:#071e2b;border:1px solid #ffffff17}
        .cbk-payment-summary span{display:block;color:#a9c5d0;font-size:.8rem;margin-bottom:5px}
        .cbk-payment-summary strong{font-size:1.25rem;color:#fff}
        .cbk-payment-method{display:grid;grid-template-columns:48px minmax(0,1fr) auto;align-items:center;gap:14px;padding:18px;margin-top:13px;border:1px solid rgba(111,221,208,.34);border-radius:17px;background:linear-gradient(130deg,rgba(22,75,88,.9),rgba(10,43,59,.94))}
        .cbk-payment-icon{width:46px;height:46px;border-radius:13px;display:grid;place-items:center;background:#1a5966;color:#83e6d8}
        .cbk-payment-method h2{font-size:1.05rem;margin:0 0 5px;color:#fff}
        .cbk-payment-method p{font-size:.82rem;line-height:1.5;color:#b9cfd8;margin:0}
        .cbk-payment-method button{border:0;border-radius:11px;padding:11px 14px;background:linear-gradient(100deg,#1b8585,#155b70);color:#fff;font-weight:900;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;white-space:nowrap}
        .cbk-payment-method button:disabled{opacity:.65;cursor:wait}
        .cbk-payment-method.is-disabled{border-color:#ffffff18;background:rgba(255,255,255,.035)}
        .cbk-payment-method.is-disabled .cbk-payment-icon{background:#263d49;color:#91a7b0}
        .cbk-payment-method.is-disabled button{background:#334955;color:#b8c6cc;cursor:not-allowed}
        .cbk-payment-note{display:flex;gap:9px;align-items:flex-start;margin:20px 0 0;color:#a9c3cd;font-size:.77rem;line-height:1.6}
        .cbk-payment-error{margin-top:16px;padding:13px 15px;border-radius:12px;background:#482d25;color:#ffe1cc;font-size:.85rem}
        @media(max-width:540px){.cbk-payment-page{padding:20px 12px 40px}.cbk-payment-method{grid-template-columns:42px minmax(0,1fr);gap:11px;padding:15px}.cbk-payment-icon{width:40px;height:40px}.cbk-payment-method button{grid-column:1/-1;width:100%}}
      `}</style>
      <div className="cbk-payment-wrap">
        <Link href={backTo} className="cbk-payment-back"><ArrowLeft size={17}/> {backTo === "/cybakong/assessment" ? "Back to assessment" : "Back to Premium plans"}</Link>
        <section className="cbk-payment-panel">
          <div className="cbk-payment-kicker"><ShieldCheck size={17}/> SECURE CHECKOUT</div>
          <h1>Choose your payment method</h1>
          <p className="cbk-payment-intro">Select how you would like to pay for CybaKong Premium. Your subscription will be activated after the payment provider confirms your payment.</p>
          <div className="cbk-payment-summary">
            <div><span>Selected plan</span><strong>{plan === "premium_annual" ? "Annual Premium" : "Monthly Premium"}</strong></div>
            <div><span>Amount</span><strong>{money(prices[currency][plan], currency)} / {plan === "premium_annual" ? "year" : "month"}</strong></div>
          </div>

          <article className="cbk-payment-method">
            <div className="cbk-payment-icon"><CreditCard size={23}/></div>
            <div><h2>Paystack</h2><p>Pay securely using the payment methods supported for your country, including available cards and bank options.</p></div>
            <button type="button" onClick={()=>void payWithPaystack()} disabled={loading}>{loading ? "Connecting…" : "Continue with Paystack"}</button>
          </article>

          <article className="cbk-payment-method is-disabled">
            <div className="cbk-payment-icon"><Wallet size={23}/></div>
            <div><h2>Google Pay</h2><p>Google Pay will appear as a payment option once the required merchant and payment-processor integration is enabled for CybaKong.</p></div>
            <button type="button" disabled aria-disabled="true">Coming soon</button>
          </article>

          {error && <div className="cbk-payment-error" role="alert">{error}</div>}
          <p className="cbk-payment-note"><LockKeyhole size={16}/> CybaKong does not store your card details. Payment credentials are handled by the payment provider. Your Premium access is granted only after server-side payment verification.</p>
        </section>
      </div>
    </main>
  );
}
