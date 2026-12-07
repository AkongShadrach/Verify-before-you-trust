"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard, LockKeyhole, ShieldCheck, Wallet } from "lucide-react";

type Currency = "NGN" | "USD";
type Plan = "premium_monthly" | "premium_annual";
type BillingMode = "one_time" | "recurring";

const prices = { NGN: { premium_monthly: 3000, premium_annual: 30000 }, USD: { premium_monthly: 3, premium_annual: 30 } };
const money = (amount: number, currency: Currency) => new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", { style: "currency", currency, maximumFractionDigits: currency === "NGN" ? 0 : 2 }).format(amount);

export default function CybaKongPaymentMethodPage() {
  const [plan, setPlan] = useState<Plan>("premium_monthly");
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [returnTo, setReturnTo] = useState("/cybakong/dashboard");
  const [backTo, setBackTo] = useState("/cybakong/premium");
  const [extension, setExtension] = useState(false);
  const [billingMode, setBillingMode] = useState<BillingMode>("one_time");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedPlan = params.get("plan");
    const selectedCurrency = params.get("currency");
    const requestedReturn = params.get("returnTo");
    const requestedBack = params.get("backTo");
    setExtension(params.get("extension") === "1");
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
        body: JSON.stringify({ plan, currency, returnTo, extension, billingMode: extension ? "one_time" : billingMode }),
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
      <div className="cbk-payment-wrap">
        <Link href={backTo} className="cbk-payment-back"><ArrowLeft size={17}/> {backTo === "/cybakong/assessment" ? "Back to assessment" : "Back to Premium plans"}</Link>
        <section className="cbk-payment-panel">
          <div className="cbk-payment-kicker"><ShieldCheck size={17}/> SECURE CHECKOUT</div>
          <h1>{extension ? "Extend your Premium access" : "Choose your payment method"}</h1>
          <p className="cbk-payment-intro">{extension ? "Your payment will add the selected month or year after your current Premium expiry date. This is a one-time extension and will not create a second recurring subscription." : "Choose whether to pay once or enable automatic renewal. Automatic renewal is created through Paystack where the payment method supports recurring charges."}</p>
          <div className="cbk-payment-summary">
            <div><span>{extension ? "Extension period" : "Selected plan"}</span><strong>{plan === "premium_annual" ? "12 additional months" : "1 additional month"}</strong></div>
            <div><span>Amount</span><strong>{money(prices[currency][plan], currency)} / {plan === "premium_annual" ? "year" : "month"}</strong></div>
          </div>

          {!extension && <section className="cbk-billing-choice" aria-label="Premium billing preference">
            <h2>How would you like Premium to renew?</h2>
            <label className={billingMode === "one_time" ? "cbk-billing-option selected" : "cbk-billing-option"}>
              <input type="radio" name="billingMode" value="one_time" checked={billingMode === "one_time"} onChange={() => setBillingMode("one_time")} />
              <span><strong>One-time payment</strong><small>Pay once for the selected period. No automatic charges.</small></span>
            </label>
            <label className={billingMode === "recurring" ? "cbk-billing-option selected" : "cbk-billing-option"}>
              <input type="radio" name="billingMode" value="recurring" checked={billingMode === "recurring"} onChange={() => setBillingMode("recurring")} />
              <span><strong>Automatic renewal</strong><small>Paystack will renew this plan automatically when supported by the payment method you use.</small></span>
            </label>
            {billingMode === "recurring" && <p className="cbk-billing-disclaimer">Automatic renewal requires a payment method that supports recurring authorization. If Paystack does not create a subscription, your payment will not be shown as auto-renewing.</p>}
          </section>}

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
          <style jsx>{`
            .cbk-billing-choice{display:grid;gap:10px;margin:18px 0;padding:16px;border:1px solid rgba(112,224,209,.24);border-radius:15px;background:rgba(7,29,41,.72)}
            .cbk-billing-choice h2{margin:0 0 3px;color:#e9f8fb;font-size:15px}
            .cbk-billing-option{display:flex;align-items:flex-start;gap:11px;padding:13px;border:1px solid rgba(255,255,255,.16);border-radius:11px;background:rgba(255,255,255,.025);cursor:pointer}
            .cbk-billing-option.selected{border-color:#70e0d1;background:rgba(35,125,127,.18)}
            .cbk-billing-option input{margin:3px 0 0;accent-color:#70e0d1;flex:0 0 auto}
            .cbk-billing-option span{display:grid;gap:4px}.cbk-billing-option strong{color:#f3ffff;font-size:13px}.cbk-billing-option small{color:#abc2cc;font-size:12px;line-height:1.5}
            .cbk-billing-disclaimer{margin:0;color:#e7d6a8;font-size:12px;line-height:1.55}
          `}</style>
        </section>
      </div>
    </main>
  );
}
