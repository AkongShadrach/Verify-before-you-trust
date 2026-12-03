"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BadgeCheck, Loader2, ShieldAlert } from "lucide-react";

function PremiumCompleteContent() {
  const params = useSearchParams();
  const reference = params.get("reference") || params.get("trxref");\n  const requestedReturnTo = params.get("returnTo") || "/cybakong/dashboard";\n  const returnTo = requestedReturnTo.startsWith("/") && !requestedReturnTo.startsWith("//") && !requestedReturnTo.includes("\\\\") ? requestedReturnTo : "/cybakong/dashboard";
  const [status, setStatus] = useState<"checking"|"success"|"error">("checking");
  const [message, setMessage] = useState("We’re confirming your payment with Paystack.");

  useEffect(() => {
    let cancelled = false;
    async function verify() {
      if (!reference) {
        setStatus("error"); setMessage("We couldn’t find a payment reference. Check your payment history or try again."); return;
      }
      try {
        const response = await fetch("/api/cybakong/premium/verify", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reference }),
        });
        const data = await response.json();
        if (cancelled) return;
        if (!response.ok || !data.verified) throw new Error(data.error || "Your payment has not been confirmed yet.");
        setStatus("success"); setMessage("Your payment is confirmed. CybaKong Premium is now active on your account.");
      } catch (error) {
        if (cancelled) return;
        setStatus("error"); setMessage(error instanceof Error ? error.message : "We could not confirm your payment.");
      }
    }
    void verify();
    return () => { cancelled = true; };
  }, [reference]);

  return (
    <main style={{maxWidth:620,margin:"70px auto",padding:"28px 20px",textAlign:"center",color:"#17212b"}}>
      <div style={{width:66,height:66,borderRadius:20,margin:"0 auto 20px",display:"grid",placeItems:"center",background:status==="success"?"#e8f6ef":"#edf4f7",color:status==="error"?"#9a5b00":"#12618d"}}>
        {status==="checking"?<Loader2 size={30} className="animate-spin"/>:status==="success"?<BadgeCheck size={32}/>:<ShieldAlert size={32}/>}
      </div>
      <p style={{fontSize:".72rem",letterSpacing:".15em",fontWeight:900,color:"#12618d"}}>CYBAKONG PREMIUM</p>
      <h1 style={{fontSize:"2rem",letterSpacing:"-.05em",color:"#0b3d5c",margin:"8px 0 12px"}}>{status==="checking"?"Verifying your payment":status==="success"?"You’re Premium!":"Payment confirmation pending"}</h1>
      <p style={{color:"#64727d",lineHeight:1.7}}>{message}</p>
      {reference&&<p style={{fontSize:".75rem",color:"#87939b",overflowWrap:"anywhere"}}>Reference: {reference}</p>}
      <div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap",marginTop:25}}>
        <Link href="/cybakong/premium" style={{padding:"12px 17px",borderRadius:11,background:"#0b3d5c",color:"#fff",fontWeight:850,textDecoration:"none"}}>View subscription</Link>
        <Link href={returnTo} style={{padding:"12px 17px",borderRadius:11,background:"#edf2f5",color:"#0b3d5c",fontWeight:850,textDecoration:"none"}}>Return to where you left off</Link>
      </div>
    </main>
  );
}


export default function CybaKongPremiumCompletePage() {
  return <Suspense fallback={<main style={{maxWidth:620,margin:"70px auto",padding:"28px 20px",textAlign:"center"}}>Loading payment confirmation…</main>}><PremiumCompleteContent /></Suspense>;
}
