"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {
  ShieldCheck, Trophy, ArrowUpRight, LockKeyhole, RefreshCw, LayoutDashboard,
  Users, UsersRound, GraduationCap, CreditCard, Megaphone, Headset,
  ChartNoAxesCombined, History, Settings,
} from "lucide-react";

type AccessState = "checking" | "allowed" | "denied";
type AdminModule = {
  number: string;
  title: string;
  description: string;
  href?: string;
  status: "active" | "planned";
  Icon: typeof LayoutDashboard;
};

const modules: AdminModule[] = [
  { number: "01", title: "Platform Overview", description: "Live platform statistics, Pi user growth, communities, learning, simulations, competitions, premium payments and recent activity.", href: "/cybakong/admin/overview", status: "active", Icon: LayoutDashboard },
  { number: "02", title: "User Management", description: "Search Pi accounts, inspect profile details, registration dates, last login and onboarding status.", href: "/cybakong/admin/users", status: "active", Icon: Users },
  { number: "03", title: "Community Administration", description: "Search schools, organisations and groups; inspect owners, administrators and member counts across CybaKong.", href: "/cybakong/admin/communities", status: "active", Icon: UsersRound },
  { number: "04", title: "Competition Operations", description: "Oversee inter-community competitions, inspect both team rosters, manage unavailable participants and replacement workflows, and review operation history.", href: "/cybakong/admin/competition-operations", status: "active", Icon: Trophy },
  { number: "05", title: "Learning & Simulation Management", description: "Monitor Academy lesson activity, assessment publication and Simulation Lab progress across the Pi platform.", href: "/cybakong/admin/learning", status: "active", Icon: GraduationCap },
  { number: "06", title: "Premium & Subscription Management", description: "Review network-scoped Pi payment records, verified transactions, subscription periods and Premium entitlement activity.", href: "/cybakong/admin/premium", status: "active", Icon: CreditCard },
  { number: "07", title: "Announcements & Notifications", description: "Publish official platform updates, target registered or onboarded Pi users, and review in-app notification delivery.", href: "/cybakong/admin/announcements", status: "active", Icon: Megaphone },
  { number: "08", title: "Consultancy & Support Oversight", description: "Manage dedicated Pi-user consultancy and support cases, priorities, workflows and internal notes.", href: "/cybakong/admin/consultancy-support", status: "active", Icon: Headset },
  { number: "09", title: "Reports & Platform Analytics", description: "Review Pi user growth, engagement trends, learning outcomes, simulation activity, competitions and premium performance.", href: "/cybakong/admin/reports", status: "active", Icon: ChartNoAxesCombined },
  { number: "10", title: "Audit Logs & Administrative Activity", description: "Review recorded Pi-platform moderation and inter-community administration actions, actors, affected records and timestamps.", href: "/cybakong/admin/audit-logs", status: "active", Icon: History },
  { number: "11", title: "Platform Configuration", description: "Inspect deployment environment, security configuration, Pi network resolution and critical database connections.", href: "/cybakong/admin/configuration", status: "active", Icon: Settings },
];

export default function RootAdminControlPanelPage() {
  const [state, setState] = useState<AccessState>("checking");
  const [message, setMessage] = useState("Verifying your public CybaKong email session and Root Admin permission…");

  const verify = async () => {
    setState("checking");
    setMessage("Verifying your public CybaKong email session and Root Admin permission…");
    try {
      const response = await fetch("/api/cybakong/admin/competition-operations?access=1", { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.access !== true) {
        setState("denied");
        setMessage(data.error || "This public CybaKong account is not authorised to access the Root Admin Control Panel.");
        return;
      }
      setState("allowed");
      setMessage("Your public CybaKong account has been verified. Global administration workspace unlocked.");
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
          <p>Your global administration workspace for the CybaKong platform. Manage platform operations from one secure place, separate from community-level moderation.</p>
          <div className={"ct-admin-access " + state}>
            {state === "checking" ? <RefreshCw size={16} className="spin"/> : state === "allowed" ? <ShieldCheck size={16}/> : <LockKeyhole size={16}/>}
            <span>{message}</span>
          </div>
        </header>

        {state === "checking" && <div className="ct-admin-message">Checking secure access…</div>}
        {state === "denied" && <section className="ct-admin-message denied" role="alert">
          <LockKeyhole size={25}/><strong>Root Admin access unavailable</strong><p>{message}</p>
          <button onClick={() => void verify()}>Try again</button>
        </section>}

        {state === "allowed" && <>
          <section className="ct-admin-overview">
            <div><span className="ct-admin-overview-label">ADMINISTRATION MODULES</span><strong>11</strong><small>Global control areas</small></div>
            <div><span className="ct-admin-overview-label">AVAILABLE NOW</span><strong>11</strong><small>Operational modules</small></div>
            <div><span className="ct-admin-overview-label">IN DEVELOPMENT</span><strong>0</strong><small>Planned modules</small></div>
          </section>

          <div className="ct-admin-section-heading">
            <div className="ct-admin-section-copy"><h2>Global administration</h2><p>Choose an administration area</p></div>
            <span>Root Admin only</span>
          </div>

          <section className="ct-admin-grid" aria-label="Root Admin modules">
            {modules.map(({ number, title, description, href, status, Icon }) => {
              const card = <div className="ct-admin-card-content" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 10, padding: 18, width: "100%", minWidth: 0, boxSizing: "border-box" }}>
                <div className="ct-admin-card-top"><span className="ct-admin-card-icon"><Icon size={22}/></span><span className={"ct-admin-status " + status}>{status === "active" ? "Available" : "Planned"}</span></div>
                <span className="ct-admin-card-number">MODULE {number}</span>
                <strong className="ct-admin-card-title">{title}</strong>
                <span className="ct-admin-card-description">{description}</span>
                <span className="ct-admin-card-action">{status === "active" ? <>Open module <ArrowUpRight size={16}/></> : <>Under development <LockKeyhole size={14}/></>}</span>
              </div>;
              return href && status === "active"
                ? <Link href={href} className="ct-admin-card active" key={number} style={{ display: "block", width: "100%", minWidth: 0, padding: 0, border: "1px solid #34766f", borderRadius: 16, background: "linear-gradient(145deg, #103441 0%, #0b2632 100%)", color: "#e8f5f5", textDecoration: "none", overflow: "hidden", boxShadow: "0 12px 28px rgba(0,0,0,.18)" }}>{card}</Link>
                : <article className="ct-admin-card planned" key={number} aria-disabled="true" style={{ display: "block", width: "100%", minWidth: 0, padding: 0, border: "1px solid #244b56", borderRadius: 16, background: "linear-gradient(145deg, #102f3c 0%, #091f2b 100%)", color: "#e8f5f5", overflow: "hidden" }}>{card}</article>;
            })}
          </section>

          <div className="ct-admin-separation"><ShieldCheck size={17}/><span><strong>Permission boundary:</strong> These are global Root Admin functions. The Moderation Centre remains a separate workspace for community moderation. Runtime secrets and deployment variables remain managed in Vercel; the configuration module provides a secure, read-only status view.</span></div>
        </>}
      </div>
    </main>
    <style jsx>{`
      .ct-admin-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-admin-main{margin-left:260px;min-height:100vh;padding:44px 34px 70px}.ct-admin-wrap{max-width:1120px;margin:0 auto}
      .ct-admin-hero{padding:30px;border:1px solid #20505a;border-radius:22px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.18),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}
      .ct-admin-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:11px;font-weight:900;letter-spacing:.13em}.ct-admin-hero h1{color:#e8f5f5;font-size:clamp(32px,5vw,48px);letter-spacing:-.05em;margin:18px 0 8px}.ct-admin-hero h1 b{color:#69d6cb}.ct-admin-hero p{max-width:760px;color:#a9c6cc;line-height:1.7;font-size:14px}
      .ct-admin-access{display:flex;align-items:flex-start;gap:9px;margin-top:18px;padding:11px 13px;border:1px solid #315b64;border-radius:10px;background:#0b2935;color:#b9d8dc;font-size:12px;line-height:1.5}.ct-admin-access.allowed{border-color:#34766f;color:#a6eadf;background:#103b40}.ct-admin-access.denied{border-color:#75424a;color:#ffc4cd;background:#3a2029}.ct-admin-access svg{flex:0 0 auto}
      .ct-admin-overview{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:24px 0}.ct-admin-overview>div{display:grid;gap:5px;padding:16px;border:1px solid #244b56;border-radius:13px;background:#0b2632}.ct-admin-overview-label{color:#7fa7b0;font-size:9px;font-weight:900;letter-spacing:.1em}.ct-admin-overview strong{font-size:27px;color:#83e2d8}.ct-admin-overview small{color:#91aeb6;font-size:11px}
      .ct-admin-section-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:28px 0 14px}.ct-admin-section-copy h2{display:block!important;color:#e4f5f2!important;margin:0 0 5px;font-size:21px;font-weight:800;line-height:1.3;visibility:visible;opacity:1}.ct-admin-section-copy p{color:#9bb9c1!important}.ct-admin-section-heading p{margin:0;color:#8eafb8;font-size:12px}.ct-admin-section-heading>span{color:#8fe4d9;font-size:11px;font-weight:800}
      .ct-admin-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;align-items:stretch}.ct-admin-card{display:block!important;min-width:0;padding:0!important;border:1px solid #244b56;border-radius:15px;background:linear-gradient(145deg,#102f3c,#091f2b);color:#e8f5f5!important;text-decoration:none!important;text-align:left;overflow:hidden}.ct-admin-card-content{display:grid!important;grid-template-columns:minmax(0,1fr);grid-auto-flow:row;align-items:start;justify-items:stretch;gap:10px;padding:18px;width:100%;min-width:0;box-sizing:border-box}.ct-admin-card-content>*{min-width:0}.ct-admin-card-number{display:block!important;grid-row:auto}.ct-admin-card-title{display:block!important;grid-row:auto}.ct-admin-card-description{display:block!important;grid-row:auto}.ct-admin-card-action{display:flex!important;grid-row:auto}.ct-admin-card.active{border-color:#34766f;cursor:pointer;transition:border-color .18s,transform .18s}.ct-admin-card.active:hover{border-color:#65cfc1;transform:translateY(-2px)}.ct-admin-card.planned{opacity:.78}
      .ct-admin-card-top{display:flex;align-items:center;justify-content:space-between;gap:10px}.ct-admin-card-icon{display:grid;place-items:center;width:46px;height:46px;border:1px solid #2e7774;border-radius:12px;background:#12434a;color:#7de0d4}.ct-admin-status{padding:5px 8px;border:1px solid #425a61;border-radius:20px;color:#b1c7cb;font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:.06em}.ct-admin-status.active{border-color:#34766f;color:#a6eadf;background:#103b40}.ct-admin-card-number{margin-top:5px;color:#6d9ba5;font-size:9px;font-weight:900;letter-spacing:.12em}.ct-admin-card-title{color:#e1f4f1;font-size:15px;line-height:1.35}.ct-admin-card-description{min-height:54px;color:#9dbbc2;font-size:11px;line-height:1.6}.ct-admin-card-action{display:flex;align-items:center;gap:6px;margin-top:3px;color:#70d8cd;font-size:11px;font-weight:850}.planned .ct-admin-card-action{color:#8da9b0}
      .ct-admin-separation{display:flex;gap:10px;margin-top:20px;padding:13px;border:1px solid #294d58;border-radius:11px;background:#0b2632;color:#a9c7cd;font-size:12px;line-height:1.6}.ct-admin-separation svg{flex:0 0 auto;color:#78d9ce}.ct-admin-separation strong{color:#d8efeb}
      .ct-admin-message{margin-top:24px;padding:30px;border:1px solid #254b56;border-radius:14px;background:#0b2632;color:#a9c7cd;text-align:center}.ct-admin-message.denied{display:grid;justify-items:center;gap:10px;color:#ffc4cd}.ct-admin-message p{margin:0;color:#b8a2a7;font-size:13px}.ct-admin-message button{margin-top:8px;padding:10px 15px;border:1px solid #4a8583;border-radius:9px;background:#12434a;color:#dffaf6;font-weight:800}
      .spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
      @media(max-width:900px){.ct-admin-main{margin-left:0;padding:78px 16px 45px}}@media(max-width:620px){.ct-admin-hero{padding:22px}.ct-admin-grid{grid-template-columns:1fr}.ct-admin-overview{gap:8px}.ct-admin-overview>div{padding:12px}.ct-admin-overview strong{font-size:23px}.ct-admin-overview-label{font-size:8px}.ct-admin-card-description{min-height:0}}
    `}</style>
  </div>;
}
