"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, Check, CreditCard, Crown, Loader2, ShieldCheck } from "lucide-react";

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
    const params = new URLSearchParams({ plan, currency, returnTo: "/cybakong/dashboard" });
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
        .cbk-premium{max-width:1080px;margin:0 auto;padding:38px 22px 75px;color:#17212b}
        .cbk-premium a{text-decoration:none}.cbk-premium-back{display:inline-flex;align-items:center;gap:8px;color:#416174;font-size:.86rem;font-weight:800}
        .cbk-premium-hero{margin:27px 0 24px;padding:34px;border-radius:25px;background:linear-gradient(125deg,#0b3d5c,#12618d);color:#fff;position:relative;overflow:hidden}
        .cbk-premium-hero:after{content:"";position:absolute;width:280px;height:280px;border:1px solid #ffffff26;border-radius:50%;right:-80px;top:-125px;box-shadow:0 0 0 35px #ffffff09,0 0 0 70px #ffffff08}
        .cbk-premium-kicker{color:#f4c64e;font-size:.7rem;letter-spacing:.16em;font-weight:950;text-transform:uppercase}
        .cbk-premium-hero h1{font-size:clamp(2.2rem,5vw,3.7rem);letter-spacing:-.06em;line-height:1.02;margin:12px 0}
        .cbk-premium-hero p{max-width:650px;color:#e1edf3;line-height:1.7;margin:0}
        .cbk-premium-perks{display:flex;flex-wrap:wrap;gap:13px;margin-top:22px;color:#fff;font-size:.8rem;font-weight:750}
        .cbk-premium-perks span{display:flex;align-items:center;gap:6px}
        .cbk-premium-status{padding:22px;border:1px solid #d9e2e8;border-radius:18px;margin:20px 0;background:#fff}
        .cbk-premium-status-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
        .cbk-premium-status h2{font-size:1.1rem;margin:0;color:#0b3d5c}
        .cbk-premium-status p{font-size:.85rem;color:#64727d;margin:9px 0 0}
        .cbk-premium-badge{padding:6px 10px;border-radius:99px;background:#e8f6ef;color:#187044;font-size:.72rem;font-weight:900;text-transform:capitalize}
        .cbk-premium-controls{display:flex;align-items:center;justify-content:space-between;gap:15px;flex-wrap:wrap;margin:28px 0 18px}
        .cbk-premium-controls h2{font-size:1.25rem;margin:0;color:#0b3d5c}
        .cbk-premium-currency{display:flex;gap:4px;padding:4px;background:#edf2f5;border-radius:12px}
        .cbk-premium-currency button{border:0;background:transparent;padding:9px 13px;border-radius:9px;font-weight:850;font-size:.78rem;color:#526575;cursor:pointer}
        .cbk-premium-currency button[aria-pressed=true]{background:#fff;color:#0b3d5c;box-shadow:0 2px 7px #0b3d5c12}
        .cbk-premium-plans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
        .cbk-premium-plan{border:1px solid #d9e2e8;border-radius:20px;padding:25px;background:#fff;position:relative}
        .cbk-premium-plan.featured{border:2px solid #12618d;box-shadow:0 12px 32px #0b3d5c10}
        .cbk-premium-plan h3{font-size:1.1rem;color:#0b3d5c;margin:0 0 9px}
        .cbk-premium-price{font-size:2.5rem;letter-spacing:-.06em;font-weight:950;color:#0b3d5c}
        .cbk-premium-price small{font-size:.8rem;letter-spacing:0;color:#64727d;font-weight:650}
        .cbk-premium-plan p{font-size:.83rem;color:#64727d;line-height:1.6}
        .cbk-premium-plan ul{list-style:none;padding:0;margin:19px 0;display:grid;gap:11px}
        .cbk-premium-plan li{display:flex;gap:9px;align-items:flex-start;font-size:.83rem;color:#344653}
        .cbk-premium-plan li svg{color:#16835a;flex:0 0 auto}
        .cbk-premium-plan button{width:100%;border:0;border-radius:12px;padding:13px;background:#0b3d5c;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
        .cbk-premium-plan button:disabled{opacity:.65;cursor:wait}
        .cbk-premium-error{padding:13px 15px;background:#fff4e8;color:#895400;border-radius:12px;font-size:.84rem;margin:16px 0}
        .cbk-premium-history{margin-top:28px;padding:22px;border:1px solid #d9e2e8;border-radius:18px}
        .cbk-premium-history h2{font-size:1.08rem;color:#0b3d5c;margin:0 0 12px}
        .cbk-premium-payment{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid #edf1f3;font-size:.82rem}
        .cbk-premium-payment:last-child{border:0}.cbk-premium-payment small{display:block;color:#64727d;margin-top:3px}
        .cbk-premium-empty{padding:15px;background:#f4f7f9;border-radius:12px;color:#64727d;font-size:.84rem}
        @media(max-width:650px){.cbk-premium{padding:25px 15px 55px}.cbk-premium-hero{padding:25px 21px}.cbk-premium-plans{grid-template-columns:1fr}.cbk-premium-price{font-size:2.2rem}}
      `}</style>

      <Link href="/cybakong/dashboard" className="cbk-premium-back"><ArrowLeft size={17}/> Back to dashboard</Link>
      <section className="cbk-premium-hero">
        <div className="cbk-premium-kicker"><Crown size={14} style={{display:"inline",verticalAlign:"middle",marginRight:6}}/> CybaKong Premium</div>
        <h1>Go further with your cyber skills.</h1>
        <p>Unlock the full learning experience and get more room to practise, assess your security habits and grow your confidence.</p>
        <div className="cbk-premium-perks">
          <span><Check size={16}/> Full Academy access</span><span><Check size={16}/> Adventure mode</span><span><Check size={16}/> Scam and link analysis tools</span><span><Check size={16}/> Crypto safety checks</span><span><Check size={16}/> Personal security and progress monitoring</span>
        </div>
      </section>

      {error && <div className="cbk-premium-error" role="alert">{error}</div>}
      {loading ? <div className="cbk-premium-empty"><Loader2 size={16} style={{display:"inline",verticalAlign:"middle"}}/> Loading subscription details…</div> : active && subscription ? (
        <section className="cbk-premium-status">
          <div className="cbk-premium-status-head"><h2><BadgeCheck size={18} style={{display:"inline",verticalAlign:"middle",marginRight:7}}/>Your Premium subscription</h2><span className="cbk-premium-badge">{subscription.status.replace("_"," ")}</span></div>
          <p>{subscription.plan_key === "premium_annual" ? "Annual" : "Monthly"} plan · {money(subscription.amount_minor / 100, subscription.currency)} · {subscription.cancel_at_period_end ? "Scheduled to end" : "Next renewal"} {subscription.current_period_end ? new Date(subscription.current_period_end).toLocaleDateString() : "pending"}</p>
          {subscription.cancel_at_period_end && <p>Your Premium access remains available until the current billing period ends.</p>}
          <button type="button" onClick={() => void manageSubscription()} disabled={manageLoading}
            style={{marginTop:16,border:0,borderRadius:11,padding:"11px 15px",background:"#edf2f5",color:"#0b3d5c",fontWeight:850,cursor:manageLoading?"wait":"pointer"}}>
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
              {checkout===plan?<><Loader2 size={17}/> Opening payment options…</>:active?"Premium already active":<>Continue to payment <ArrowRight size={17}/></>}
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
