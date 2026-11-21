"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ShieldCheck, Trophy, ArrowUpRight, LockKeyhole, RefreshCw } from "lucide-react";

export default function RootAdminControlPanelPage() {
  const [state, setState] = useState<"checking" | "allowed" | "denied">("checking");
  const [message, setMessage] = useState("Verifying your signed Pi session and Root Admin permission…");

  const verify = async () => {
    setState("checking");
    setMessage("Verifying your signed Pi session and Root Admin permission…");
    try {
      const response = await fetch("/api/pi/admin/competition-operations?access=1", {
        credentials: "same-origin",
        cache: "no-store",
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.access !== true) {
        setState("denied");
        setMessage(data.error || "This Pi account is not authorised for the Root Admin Control Panel.");
        return;
      }
      setState("allowed");
      setMessage("Your Pi identity has been verified. Global administration tools are shown below.");
    } catch {
      setState("denied");
      setMessage("We could not verify Root Admin access. Please refresh and try again.");
    }
  };

  useEffect(() => { void verify(); }, []);

  return <div className="ct-admin-shell">
    <CyberTrustNavigation />
    <main className="ct-admin-main">
      <div className="ct-admin-wrap">
        <header className="ct-admin-hero">
          <span className="ct-admin-eyebrow"><ShieldCheck size={16}/> CYBAKONG · RESTRICTED WORKSPACE</span>
          <h1>Root Admin <b>Control Panel</b></h1>
          <p>Global platform administration for the authorised Root Admin Pi account. These controls are separate from community-level moderation.</p>
          <div className={"ct-admin-access " + state}>
            {state === "checking" ? <RefreshCw size={16} className="spin"/> : state === "allowed" ? <ShieldCheck size={16}/> : <LockKeyhole size={16}/>}
            <span>{message}</span>
          </div>
        </header>

        {state === "checking" && <div className="ct-admin-loading">Checking secure access…</div>}
        {state === "denied" && <section className="ct-admin-denied" role="alert">
          <LockKeyhole size={25}/><strong>Root Admin access unavailable</strong><p>{message}</p>
          <button onClick={() => void verify()}>Try again</button>
        </section>}
        {state === "allowed" && <>
          <div className="ct-admin-section-heading"><div><h2>Global administration</h2><p>Tools available to the Root Admin account</p></div><span>1 active tool</span></div>
          <Link href="/pi/dashboard/competition/operations" className="ct-admin-tool-card">
            <span className="ct-admin-tool-icon"><Trophy size={24}/></span>
            <span className="ct-admin-tool-copy"><strong>Competition Operations</strong><small>Oversee inter-community competitions, inspect both team rosters, manage unavailable participants and replacement workflows, and review operation history.</small><em>Open operations workspace</em></span>
            <ArrowUpRight size={20} className="ct-admin-arrow"/>
          </Link>
          <div className="ct-admin-separation"><ShieldCheck size={17}/><span><strong>Separate permission areas:</strong> The Moderation Centre remains for community moderation duties. It does not grant or represent global Root Admin privileges.</span></div>
          <p className="ct-admin-footnote">Additional global administration tools will appear here only when their Pi-native access checks and server-side controls are implemented.</p>
        </>}
      </div>
    </main>
    <style jsx>{`
      .ct-admin-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-admin-main{margin-left:260px;min-height:100vh;padding:44px 34px 70px}.ct-admin-wrap{max-width:1050px;margin:0 auto}
      .ct-admin-hero{padding:30px;border:1px solid #20505a;border-radius:22px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.18),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}
      .ct-admin-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:11px;font-weight:900;letter-spacing:.13em}.ct-admin-hero h1{font-size:clamp(32px,5vw,48px);letter-spacing:-.05em;margin:18px 0 8px}.ct-admin-hero h1 b{color:#69d6cb}.ct-admin-hero p{max-width:740px;color:#a9c6cc;line-height:1.7;font-size:14px}
      .ct-admin-access{display:flex;align-items:flex-start;gap:9px;margin-top:18px;padding:11px 13px;border:1px solid #315b64;border-radius:10px;background:#0b2935;color:#b9d8dc;font-size:12px;line-height:1.5}.ct-admin-access.allowed{border-color:#34766f;color:#a6eadf;background:#103b40}.ct-admin-access.denied{border-color:#75424a;color:#ffc4cd;background:#3a2029}.ct-admin-access svg{flex:0 0 auto}
      .ct-admin-section-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:30px 0 14px}.ct-admin-section-heading h2{margin:0 0 5px;font-size:21px}.ct-admin-section-heading p{margin:0;color:#8eafb8;font-size:12px}.ct-admin-section-heading>span{color:#8fe4d9;font-size:11px;font-weight:800}
      .ct-admin-tool-card{display:flex;align-items:center;gap:16px;padding:20px;border:1px solid #285560;border-radius:16px;background:linear-gradient(145deg,#102f3c,#091f2b);color:inherit;text-decoration:none;transition:border-color .18s,transform .18s}.ct-admin-tool-card:hover{border-color:#55bfb1;transform:translateY(-2px)}
      .ct-admin-tool-icon{display:grid;place-items:center;width:54px;height:54px;flex:0 0 auto;border:1px solid #2e7774;border-radius:14px;background:#12434a;color:#7de0d4}.ct-admin-tool-copy{display:grid;gap:7px;min-width:0}.ct-admin-tool-copy strong{font-size:16px}.ct-admin-tool-copy small{max-width:720px;color:#9dbbc2;font-size:12px;line-height:1.6}.ct-admin-tool-copy em{color:#70d8cd;font-size:11px;font-style:normal;font-weight:850}.ct-admin-arrow{margin-left:auto;flex:0 0 auto;color:#70d8cd}
      .ct-admin-separation{display:flex;gap:10px;margin-top:18px;padding:13px;border:1px solid #294d58;border-radius:11px;background:#0b2632;color:#a9c7cd;font-size:12px;line-height:1.6}.ct-admin-separation svg{flex:0 0 auto;color:#78d9ce}.ct-admin-separation strong{color:#d8efeb}.ct-admin-footnote{margin-top:18px;color:#7799a3;font-size:11px;line-height:1.6}
      .ct-admin-loading,.ct-admin-denied{margin-top:24px;padding:30px;border:1px solid #254b56;border-radius:14px;background:#0b2632;color:#a9c7cd;text-align:center}.ct-admin-denied{display:grid;justify-items:center;gap:10px;color:#ffc4cd}.ct-admin-denied p{margin:0;color:#b8a2a7;font-size:13px}.ct-admin-denied button{margin-top:8px;padding:10px 15px;border:1px solid #4a8583;border-radius:9px;background:#12434a;color:#dffaf6;font-weight:800}
      .spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
      @media(max-width:900px){.ct-admin-main{margin-left:0;padding:78px 16px 45px}}@media(max-width:600px){.ct-admin-hero{padding:22px}.ct-admin-tool-card{align-items:flex-start;padding:15px;gap:12px}.ct-admin-tool-icon{width:45px;height:45px}.ct-admin-tool-copy strong{font-size:14px}.ct-admin-arrow{width:17px}}
    `}</style>
  </div>;
}
