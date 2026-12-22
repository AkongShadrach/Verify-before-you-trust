"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Check, CreditCard, Crown, Loader2, ShieldCheck } from "lucide-react";

type Currency = "NGN" | "USD";
type Plan = "premium_monthly" | "premium_annual";
type Subscription = {
  id: string; plan_key: Plan; currency: Currency; amount_minor: number; billing_interval: string;
  status: string; current_period_end: string | null; next_payment_at: string | null;
  cancel_at_period_end: boolean; cancelled_at: string | null;
};
type Payment = { id: string; reference: string; amount_minor: number; currency: Currency; status: string; paid_at: string | null; created_at: string; plan_key: Plan };

const prices = {
  NGN: { premium_monthly: 3000, premium_annual: 30000 },
  USD: { premium_monthly: 3, premium_annual: 30 },
};

function money(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
    style: "currency", currency, maximumFractionDigits: currency === "NGN" ? 0 : 2,
  }).format(amount);
}

export default function CybaKongPremiumPage() {
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkout, setCheckout] = useState<Plan | null>(null);
  const [manageLoading, setManageLoading] = useState(false);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/cybakong/premium/summary", { cache: "no-store" });
      if (!response.ok) throw new Error("Sign in to view or manage your Premium subscription.");
      const data = await response.json();
      setSubscription(data.subscription ?? null);
      setIsPremium(Boolean(data.entitlement?.isPremium));
      setPayments(data.payments ?? []);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not load your subscription."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  const active = isPremium;
  const currencySymbol = useMemo(() => currency === "NGN" ? "₦" : "$", [currency]);

  function startCheckout(plan: Plan) {
    setError(""); setCheckout(plan);
    const params = new URLSearchParams({ plan, currency, returnTo: "/cybakong/dashboard", backTo: "/cybakong/premium" });
    window.location.assign(`/cybakong/premium/payment?${params.toString()}`);
  }

  async function manageSubscription() {
    setError("");
    setManageLoading(true);
    try {
      const response = await fetch("/api/cybakong/premium/manage", { method: "POST" });
      const data = await response.json();
      if (!response.ok || typeof data.url !== "string") {
        throw new Error(data.error || "Subscription management is unavailable.");
      }
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not open subscription management.");
      setManageLoading(false);
    }
  }

  return (
    <main className="cbk-premium">
      <style>{`
        .cbk-premium{min-height:100dvh;max-width:none;margin:0;padding:30px 16px 70px;box-sizing:border-box;color:#f4fbff;background:radial-gradient(ellipse at 50% -15%,#174451 0%,#102a3a 40%,#071521 82%)}
        .cbk-premium>*{max-width:1040px;margin-left:auto;margin-right:auto}
        .cbk-premium a{text-decoration:none}
        .cbk-premium-back{display:inline-flex;align-items:center;gap:8px;color:#b9e8e3;font-size:.9rem;font-weight:850}
        .cbk-premium-hero{margin-top:26px;margin-bottom:24px;padding:clamp(24px,5vw,38px);border:1px solid rgba(85,199,188,.3);border-radius:26px;background:linear-gradient(155deg,#153c4d 0%,#102a3a 52%,#0c2938 100%);color:#f4fbff;position:relative;overflow:hidden;box-shadow:0 22px 55px rgba(0,0,0,.24)}
        .cbk-premium-hero:after{content:"";position:absolute;width:280px;height:280px;border:1px solid #ffffff26;border-radius:50%;right:-80px;top:-125px;box-shadow:0 0 0 35px #ffffff09,0 0 0 70px #ffffff08;pointer-events:none}
        .cbk-premium-kicker{color:#d6ae55;font-size:.72rem;letter-spacing:.16em;font-weight:950;text-transform:uppercase}
        .cbk-premium-hero h1{font-size:clamp(2.1rem,5vw,3.5rem);letter-spacing:-.055em;line-height:1.06;margin:14px 0;color:#fff!important;position:relative;z-index:1}
        .cbk-premium-hero p{max-width:650px;color:#bdd2dc;line-height:1.7;margin:0;position:relative;z-index:1}
        .cbk-premium-perks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:13px 18px;margin-top:24px;color:#e0edf1;font-size:.85rem;font-weight:800;position:relative;z-index:1}
        .cbk-premium-perks span{display:flex;align-items:flex-start;gap:8px}.cbk-premium-perks svg{color:#55c7bc;flex:0 0 auto}
        .cbk-premium-status{padding:22px;border:1px solid rgba(115,224,210,.28);border-radius:18px;margin-top:20px;margin-bottom:22px;background:linear-gradient(150deg,#102a3a,#0a202d);color:#effaff}
        .cbk-premium-status-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
        .cbk-premium-status h2{font-size:1.1rem;margin:0;color:#fff}
        .cbk-premium-status p{font-size:.85rem;color:#bdd2dc;margin:9px 0 0}
        .cbk-premium-badge{padding:6px 10px;border-radius:99px;background:rgba(85,199,188,.14);color:#8de2d8;border:1px solid rgba(85,199,188,.28);font-size:.72rem;font-weight:900;text-transform:capitalize}
        .cbk-premium-controls{display:flex;align-items:center;justify-content:space-between;gap:15px;flex-wrap:wrap;margin-top:28px;margin-bottom:18px}
        .cbk-premium-controls h2{font-size:1.35rem;margin:0;color:#eafaff}
        .cbk-premium-currency{display:flex;gap:4px;padding:4px;background:#071e2b;border:1px solid #ffffff17;border-radius:12px}
        .cbk-premium-currency button{border:0;background:transparent;padding:10px 13px;border-radius:9px;font-weight:850;font-size:.78rem;color:#a9c4ce;cursor:pointer}
        .cbk-premium-currency button[aria-pressed=true]{background:#176b72;color:#f4ffff;box-shadow:0 2px 9px #0003}
        .cbk-premium-plans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
        .cbk-premium-plan{border:1px solid rgba(115,224,210,.3);border-radius:20px;padding:clamp(19px,3vw,26px);background:linear-gradient(155deg,#153c4d,#0c2938);color:#eaf6fa;position:relative;box-shadow:0 14px 35px rgba(0,0,0,.16)}
        .cbk-premium-plan.featured{border:2px solid #69cfc5;box-shadow:0 12px 36px rgba(0,0,0,.22),inset 0 0 0 1px #69cfc51c}
        .cbk-premium-plan h3{font-size:1.1rem;color:#a5eee3;margin:0 0 9px}
        .cbk-premium-price{font-size:clamp(2rem,5vw,2.5rem);letter-spacing:-.06em;font-weight:950;color:#fff}
        .cbk-premium-price small{font-size:.8rem;letter-spacing:0;color:#b3cbd4;font-weight:650}
        .cbk-premium-plan p{font-size:.83rem;color:#b9cfd8;line-height:1.6}
        .cbk-premium-plan ul{list-style:none;padding:0;margin:19px 0;display:grid;gap:12px}
        .cbk-premium-plan li{display:flex;gap:9px;align-items:flex-start;font-size:.84rem;line-height:1.5;color:#e0edf1}
        .cbk-premium-plan li svg{color:#72dfca;flex:0 0 auto;margin-top:1px}
        .cbk-premium-plan button{width:100%;border:1px solid #70e0d1;border-radius:12px;padding:14px 12px;background:linear-gradient(100deg,#238f88,#176b72);color:#fff;font-weight:950;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
        .cbk-premium-plan button:disabled{opacity:.65;cursor:wait}
        .cbk-premium-error{padding:13px 15px;background:#482d25;color:#ffe1cc;border:1px solid #a45e42;border-radius:12px;font-size:.84rem;margin:16px auto}
        .cbk-premium-history{margin-top:28px;padding:22px;border:1px solid rgba(115,224,210,.25);border-radius:18px;background:linear-gradient(150deg,#102a3a,#0a202d);color:#eaf6fa}
        .cbk-premium-history h2{font-size:1.08rem;color:#fff;margin:0 0 12px}
        .cbk-premium-payment{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid #ffffff17;font-size:.82rem}
        .cbk-premium-payment:last-child{border:0}.cbk-premium-payment small{display:block;color:#a9c3cd;margin-top:3px}
        .cbk-premium-empty{padding:15px;background:#0a2634;border:1px solid #ffffff16;border-radius:12px;color:#b9cfd8;font-size:.84rem}
        .cbk-premium>p{color:#a9c3cd!important}
        @media(max-width:650px){.cbk-premium{padding:22px 12px 52px}.cbk-premium-hero{padding:24px 20px}.cbk-premium-plans{grid-template-columns:1fr}.cbk-premium-controls{align-items:flex-start}.cbk-premium-price{font-size:2.25rem}}
      `}</style>

      <Link href="/cybakong/dashboard" className="cbk-premium-back"><ArrowLeft size={17}/> Back to dashboard</Link>
      <section className="cbk-premium-hero">
        <div className="cbk-premium-kicker"><Crown size={14} style={{display:"inline",verticalAlign:"middle",marginRight:6}}/> CybaKong Premium</div>
        <h1>Go further with your cyber skills.</h1>
        <p>Unlock the full learning experience and get more room to practise, assess your security habits and grow your confidence.</p>
        <div className="cbk-premium-perks">
          <span><Check size={16}/> Full access to all Academy learning paths</span>
          <span><Check size={16}/> Adventure mode and story missions</span>
          <span><Check size={16}/> Expanded practical Simulation Lab scenarios</span>
          <span><Check size={16}/> Scam Analyzer for suspicious offers and activity</span>
          <span><Check size={16}/> URL and link checker for risky websites</span>
          <span><Check size={16}/> Message and email analyzer for phishing and impersonation</span>
          <span><Check size={16}/> Crypto Safety Checker for wallets and transactions</span>
          <span><Check size={16}/> Personal Security Checker and Security Clinic</span>
          <span><Check size={16}/> Progress monitoring, XP, levels and achievements</span>
        </div>
      </section>

      {error && <div className="cbk-premium-error" role="alert">{error}</div>}
      {loading ? <div className="cbk-premium-empty"><Loader2 size={16} style={{display:"inline",verticalAlign:"middle"}}/> Loading subscription details…</div> : active && subscription ? (
        <section className="cbk-premium-status">
          <div className="cbk-premium-status-head"><h2><BadgeCheck size={18} style={{display:"inline",verticalAlign:"middle",marginRight:7}}/>Your Premium subscription</h2><span className="cbk-premium-badge">{subscription.status.replace("_"," ")}</span></div>
          <p>{subscription.plan_key === "premium_annual" ? "Annual" : "Monthly"} plan · {money(subscription.amount_minor / 100, subscription.currency)} · {subscription.cancel_at_period_end ? "Scheduled to end" : "Next renewal"} {subscription.current_period_end ? new Date(subscription.current_period_end).toLocaleDateString() : "pending"}</p>
          {subscription.cancel_at_period_end && <p>Your Premium access remains available until the current billing period ends.</p>}
          <button type="button" onClick={() => void manageSubscription()} disabled={manageLoading}
            style={{marginTop:16,border:"1px solid #55c7bc",borderRadius:11,padding:"11px 15px",background:"linear-gradient(100deg,#238f88,#176b72)",color:"#ffffff",fontWeight:850,cursor:manageLoading?"wait":"pointer"}}>
            {manageLoading ? "Opening secure billing…" : "Manage subscription / payment method"}
          </button>
        </section>
      ) : null}

      <div className="cbk-premium-controls">
        <h2>Choose your plan</h2>
        <div className="cbk-premium-currency" aria-label="Select currency">
          <button type="button" aria-pressed={currency==="NGN"} onClick={()=>setCurrency("NGN")}>Nigeria · NGN</button>
          <button type="button" aria-pressed={currency==="USD"} onClick={()=>setCurrency("USD")}>International · USD</button>
        </div>
      </div>

      <section className="cbk-premium-plans">
        {(["premium_monthly","premium_annual"] as Plan[]).map((plan)=>(
          <article className={`cbk-premium-plan ${plan==="premium_annual"?"featured":""}`} key={plan}>
            <h3>{plan==="premium_monthly"?"Monthly Premium":"Annual Premium"}</h3>
            <div className="cbk-premium-price">{currencySymbol}{prices[currency][plan].toLocaleString()} <small>/{plan==="premium_monthly"?"month":"year"}</small></div>
            <p>{plan==="premium_annual"?"One payment for a full year of Premium access.":"Flexible monthly access to the complete learning experience."}</p>
            <ul>
              <li><Check size={17}/> Full access to all Academy learning paths</li>
              <li><Check size={17}/> Adventure mode and story missions</li>
              <li><Check size={17}/> Expanded practical Simulation Lab scenarios</li>
              <li><Check size={17}/> Scam Analyzer for suspicious offers and activity</li>
              <li><Check size={17}/> URL and link checker for risky websites</li>
              <li><Check size={17}/> Message and email analyzer for phishing and impersonation</li>
              <li><Check size={17}/> Crypto Safety Checker for wallets and transactions</li>
              <li><Check size={17}/> Personal Security Checker and Security Clinic</li>
              <li><Check size={17}/> Progress monitoring, XP, levels and achievements</li>
            </ul>
            <button type="button" onClick={()=>void startCheckout(plan)} disabled={checkout!==null || loading || !!active}>
              {checkout===plan?<><Loader2 size={17}/> Opening payment options…</>:active?"Premium already active":<>Continue to payment</>}
            </button>
          </article>
        ))}
      </section>

      <section className="cbk-premium-history">
        <h2><CreditCard size={18} style={{display:"inline",verticalAlign:"middle",marginRight:7}}/>Payment history</h2>
        {payments.length===0?<div className="cbk-premium-empty">Your CybaKong Premium payments will appear here.</div>:payments.map((payment)=>(
          <div className="cbk-premium-payment" key={payment.id}>
            <span>{payment.plan_key==="premium_annual"?"Annual Premium":"Monthly Premium"}<small>{payment.reference} · {payment.paid_at?new Date(payment.paid_at).toLocaleDateString():"Payment initiated"}</small></span>
            <strong>{money(payment.amount_minor/100,payment.currency)}<small style={{textAlign:"right"}}>{payment.status}</small></strong>
          </div>
        ))}
      </section>
      <p style={{marginTop:18,color:"#64727d",fontSize:".75rem",display:"flex",gap:7,alignItems:"center"}}><ShieldCheck size={15}/> Payments are processed securely by the payment provider you select. Your card details are not stored by CybaKong.</p>
    </main>
  );
}
