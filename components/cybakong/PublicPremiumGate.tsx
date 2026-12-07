"use client";

import { useState } from "react";
import { Check, Crown, Loader2, ShieldCheck, X } from "lucide-react";

type Plan = "premium_monthly" | "premium_annual";
type Currency = "NGN" | "USD";

const prices = {
  NGN: { premium_monthly: 3000, premium_annual: 30000 },
  USD: { premium_monthly: 3, premium_annual: 30 },
};

const benefits = [
  "Full access to all Cybersecurity Academy learning paths",
  "Adventure mode and all available story missions",
  "Expanded hands-on Simulation Lab scenarios",
  "Scam Analyzer for suspicious offers and online activity",
  "URL and link checker for risky websites",
  "Message and email analyzer for phishing and impersonation",
  "Crypto Safety Checker for wallets, transactions and digital assets",
  "Personal Security Checker and guided security assessments",
  "Security Clinic access for deeper personal security reviews",
  "Learning progress monitoring, XP, levels and achievements",
];

function money(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
    style: "currency", currency, maximumFractionDigits: currency === "NGN" ? 0 : 2,
  }).format(amount);
}

export default function PublicPremiumGate({
  open,
  initialOpen = false,
  onClose,
  returnTo,
  message = "You've used your free access. Upgrade to continue with CybaKong.",
  purchaseMode = "new",
}: {
  open?: boolean;
  initialOpen?: boolean;
  onClose?: () => void;
  returnTo: string;
  message?: string;
  purchaseMode?: "new" | "extend";
}) {
  const [localOpen, setLocalOpen] = useState(initialOpen);
  const isOpen = open ?? localOpen;
  const close = () => { setLocalOpen(false); onClose?.(); };
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [checkout, setCheckout] = useState<Plan | null>(null);

  function continueToPayment(plan: Plan) {
    setCheckout(plan);
    const params = new URLSearchParams({
      plan,
      currency,
      returnTo: returnTo.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/cybakong/dashboard",
      backTo: returnTo.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/cybakong/assessment",
      ...(purchaseMode === "extend" ? { extension: "1" } : {}),
    });
    window.location.assign(`/cybakong/premium/payment?${params.toString()}`);
  }

  if (!isOpen) return null;

  return (
    <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !checkout) close(); }}
      style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(3,15,25,.82)",backdropFilter:"blur(8px)",display:"grid",placeItems:"center",padding:12}}>
      <section role="dialog" aria-modal="true" aria-labelledby="cbk-premium-gate-title"
        style={{width:"min(100%,760px)",maxHeight:"94dvh",overflowY:"auto",background:"linear-gradient(155deg,#0b2635 0%,#102f40 55%,#0b2230 100%)",color:"#f4fbff",border:"1px solid rgba(95,220,205,.3)",borderRadius:24,padding:"clamp(18px,4vw,30px)",boxShadow:"0 28px 90px rgba(0,0,0,.48)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
          <span style={{display:"inline-flex",alignItems:"center",gap:8,color:"#75e1d1",fontWeight:950,fontSize:12,letterSpacing:".14em"}}><Crown size={18}/> CYBAKONG PREMIUM</span>
          <button type="button" onClick={close} aria-label="Close Premium checkout" disabled={checkout!==null}
            style={{border:"1px solid #ffffff24",background:"#ffffff10",color:"#eafcff",borderRadius:10,width:38,height:38,display:"grid",placeItems:"center",cursor:"pointer"}}><X size={18}/></button>
        </div>
        <h2 id="cbk-premium-gate-title" style={{fontSize:"clamp(1.65rem,5vw,2.35rem)",letterSpacing:"-.045em",lineHeight:1.12,color:"#fff",margin:"18px 0 10px"}}>Unlock the full CybaKong experience</h2>
        <p style={{color:"#c0d5df",lineHeight:1.65,margin:"0 0 20px"}}>{message}</p>

        <div style={{border:"1px solid rgba(104,224,210,.24)",background:"linear-gradient(135deg,rgba(28,89,103,.5),rgba(8,34,48,.72))",borderRadius:18,padding:"18px 18px 16px",marginBottom:20}}>
          <div style={{display:"flex",alignItems:"center",gap:8,color:"#7ce3d5",fontWeight:900,fontSize:12,letterSpacing:".12em",marginBottom:13}}><ShieldCheck size={17}/> YOUR PREMIUM BENEFITS</div>
          <ul style={{listStyle:"none",padding:0,margin:0,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:"11px 18px"}}>
            {benefits.map((benefit)=><li key={benefit} style={{display:"flex",alignItems:"flex-start",gap:9,color:"#e3f0f4",fontSize:13,lineHeight:1.5}}><Check size={16} style={{flex:"0 0 auto",color:"#69dfc7",marginTop:1}}/>{benefit}</li>)}
          </ul>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr",gap:10,padding:"13px 14px",background:"#071d29",border:"1px solid #ffffff20",borderRadius:14,width:"100%",marginBottom:16}}>
          <span style={{color:"#d7e9ef",fontSize:13,fontWeight:850,letterSpacing:".035em"}}>Select currency</span>
          <div role="group" aria-label="Select currency" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:9}}>
            <button type="button" aria-pressed={currency==="NGN"} onClick={()=>setCurrency("NGN")} style={{minWidth:0,border:currency==="NGN"?"1px solid #70e0d1":"1px solid #ffffff35",borderRadius:10,padding:"12px 10px",background:currency==="NGN"?"linear-gradient(135deg,#1b6972,#164c5b)":"rgba(255,255,255,.035)",color:"#f1ffff",fontWeight:900,fontSize:14,cursor:"pointer",boxShadow:currency==="NGN"?"0 0 0 2px rgba(112,224,209,.13),inset 0 0 0 1px rgba(112,224,209,.12)":"none",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
              <span aria-hidden="true">₦</span> NGN <span style={{fontWeight:650,color:currency==="NGN"?"#c8fff5":"#a9c2cd"}}>(Naira)</span>{currency==="NGN"&&<Check size={15}/>}
            </button>
            <button type="button" aria-pressed={currency==="USD"} onClick={()=>setCurrency("USD")} style={{minWidth:0,border:currency==="USD"?"1px solid #70e0d1":"1px solid #ffffff35",borderRadius:10,padding:"12px 10px",background:currency==="USD"?"linear-gradient(135deg,#1b6972,#164c5b)":"rgba(255,255,255,.035)",color:"#f1ffff",fontWeight:900,fontSize:14,cursor:"pointer",boxShadow:currency==="USD"?"0 0 0 2px rgba(112,224,209,.13),inset 0 0 0 1px rgba(112,224,209,.12)":"none",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
              <span aria-hidden="true">$</span> USD <span style={{fontWeight:650,color:currency==="USD"?"#c8fff5":"#a9c2cd"}}>(Dollar)</span>{currency==="USD"&&<Check size={15}/>}
            </button>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:13}}>
          {(["premium_monthly","premium_annual"] as Plan[]).map((plan)=>(
            <article key={plan} style={{border:"1px solid rgba(114,220,208,.35)",background:"linear-gradient(155deg,#153b4b,#0c2938)",borderRadius:18,padding:18,boxShadow:plan==="premium_annual"?"inset 0 0 0 1px rgba(114,220,208,.12)":"none"}}>
              <strong style={{color:"#a4eee3",fontSize:15}}>{plan==="premium_monthly"?"Monthly Premium":"Annual Premium"}</strong>
              <div style={{fontSize:"clamp(2rem,7vw,2.5rem)",fontWeight:950,letterSpacing:"-.055em",color:"#fff",margin:"9px 0 3px"}}>{money(prices[currency][plan],currency)}<small style={{fontSize:12,fontWeight:650,letterSpacing:0,color:"#a9c2cd"}}> / {plan==="premium_monthly"?"month":"year"}</small></div>
              {plan==="premium_annual"&&<p style={{color:"#7ce3d5",fontSize:12,fontWeight:800,margin:"0 0 12px"}}>Best value · 2 months free compared with monthly billing</p>}
              <button type="button" disabled={checkout!==null} onClick={()=>continueToPayment(plan)}
                style={{width:"100%",border:"1px solid #70e0d1",borderRadius:12,padding:"13px 12px",background:"linear-gradient(100deg,#1a7a80,#14556c)",color:"#fff",fontWeight:950,cursor:checkout?"wait":"pointer",display:"flex",justifyContent:"center",alignItems:"center",gap:8,boxShadow:"0 8px 22px rgba(0,0,0,.18)"}}>
                {checkout===plan?<><Loader2 size={16}/> Opening payment options…</> : <>Continue to payment</>}
              </button>
            </article>
          ))}
        </div>
        <p style={{fontSize:11,color:"#9bb7c2",margin:"16px 0 0",lineHeight:1.6}}>Choose your plan first. You will select an available payment method on the next page. Secure payment processing is handled by the selected provider.</p>
      </section>
    </div>
  );
}
