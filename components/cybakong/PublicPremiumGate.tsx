"use client";

import { useState } from "react";
import { ArrowRight, Check, Crown, Loader2, X } from "lucide-react";

type Plan = "premium_monthly" | "premium_annual";
type Currency = "NGN" | "USD";

const prices = {
  NGN: { premium_monthly: 3000, premium_annual: 30000 },
  USD: { premium_monthly: 3, premium_annual: 30 },
};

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
}: {
  open?: boolean;
  initialOpen?: boolean;
  onClose?: () => void;
  returnTo: string;
  message?: string;
}) {
  const [localOpen, setLocalOpen] = useState(initialOpen);
  const isOpen = open ?? localOpen;
  const close = () => { setLocalOpen(false); onClose?.(); };
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [checkout, setCheckout] = useState<Plan | null>(null);
  const [error, setError] = useState("");

  async function startCheckout(plan: Plan) {
    setCheckout(plan);
    setError("");
    try {
      const response = await fetch("/api/cybakong/premium/initialize", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, currency, returnTo }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.authorizationUrl !== "string") {
        throw new Error(data.error || "Could not start secure checkout.");
      }
      window.location.assign(data.authorizationUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Payment could not be started.");
      setCheckout(null);
    }
  }

  if (!isOpen) return null;

  return (
    <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !checkout) close(); }}
      style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(5,24,38,.68)",display:"grid",placeItems:"center",padding:16}}>
      <section role="dialog" aria-modal="true" aria-labelledby="cbk-premium-gate-title"
        style={{width:"min(100%,620px)",maxHeight:"90vh",overflowY:"auto",background:"#fff",color:"#17212b",borderRadius:22,padding:24,boxShadow:"0 24px 80px #061a2b55"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
          <span style={{display:"inline-flex",alignItems:"center",gap:8,color:"#12618d",fontWeight:900,fontSize:12,letterSpacing:".12em"}}><Crown size={17}/> CYBAKONG PREMIUM</span>
          <button type="button" onClick={close} aria-label="Close Premium checkout" disabled={checkout!==null}
            style={{border:0,background:"#edf2f5",borderRadius:10,width:36,height:36,display:"grid",placeItems:"center",cursor:"pointer"}}><X size={18}/></button>
        </div>
        <h2 id="cbk-premium-gate-title" style={{fontSize:"clamp(1.5rem,4vw,2rem)",letterSpacing:"-.04em",color:"#0b3d5c",margin:"17px 0 8px"}}>Unlock the full CybaKong experience</h2>
        <p style={{color:"#60717d",lineHeight:1.6,margin:"0 0 18px"}}>{message}</p>
        <div style={{display:"flex",gap:5,padding:4,background:"#edf2f5",borderRadius:12,width:"fit-content",marginBottom:16}}>
          <button type="button" aria-pressed={currency==="NGN"} onClick={()=>setCurrency("NGN")} style={{border:0,borderRadius:9,padding:"9px 12px",background:currency==="NGN"?"#fff":"transparent",color:"#0b3d5c",fontWeight:850}}>Nigeria · NGN</button>
          <button type="button" aria-pressed={currency==="USD"} onClick={()=>setCurrency("USD")} style={{border:0,borderRadius:9,padding:"9px 12px",background:currency==="USD"?"#fff":"transparent",color:"#0b3d5c",fontWeight:850}}>International · USD</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:12}}>
          {(["premium_monthly","premium_annual"] as Plan[]).map((plan)=>(
            <article key={plan} style={{border:"1px solid #d8e3e9",borderRadius:16,padding:17}}>
              <strong style={{color:"#0b3d5c"}}>{plan==="premium_monthly"?"Monthly Premium":"Annual Premium"}</strong>
              <div style={{fontSize:"2rem",fontWeight:950,letterSpacing:"-.05em",color:"#0b3d5c",margin:"8px 0"}}>{money(prices[currency][plan],currency)}<small style={{fontSize:12,fontWeight:650,letterSpacing:0,color:"#60717d"}}> / {plan==="premium_monthly"?"month":"year"}</small></div>
              <ul style={{padding:0,listStyle:"none",display:"grid",gap:8,color:"#435765",fontSize:13}}>
                <li><Check size={15} style={{display:"inline",color:"#16835a",verticalAlign:"middle"}}/> Full Academy access</li>
                <li><Check size={15} style={{display:"inline",color:"#16835a",verticalAlign:"middle"}}/> Expanded simulations</li>
                <li><Check size={15} style={{display:"inline",color:"#16835a",verticalAlign:"middle"}}/> Security Clinic access</li>
              </ul>
              <button type="button" disabled={checkout!==null} onClick={()=>void startCheckout(plan)}
                style={{width:"100%",border:0,borderRadius:11,padding:12,background:"#0b3d5c",color:"#fff",fontWeight:900,cursor:checkout?"wait":"pointer",display:"flex",justifyContent:"center",alignItems:"center",gap:8}}>
                {checkout===plan?<><Loader2 size={16}/> Connecting…</> : <>Continue to Paystack <ArrowRight size={16}/></>}
              </button>
            </article>
          ))}
        </div>
        {error&&<p role="alert" style={{padding:12,background:"#fff2e8",color:"#8a4b00",borderRadius:10,marginTop:14}}>{error}</p>}
        <p style={{fontSize:11,color:"#82909a",margin:"14px 0 0"}}>Secure payment powered by Paystack. Your card details are not stored by CybaKong.</p>
      </section>
    </div>
  );
}
