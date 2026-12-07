"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck, LayoutDashboard, Users, UsersRound, Trophy, GraduationCap,
  CreditCard, Megaphone, Headset, ChartNoAxesCombined, History, Settings,
  RefreshCw, LockKeyhole, ArrowUpRight,
} from "lucide-react";

type Overview = {
  generated_at: string;
  users: number;
  lessons_completed: number;
  simulation_attempts: number;
  active_subscriptions: number;
  successful_payments: number;
  payment_total_minor: number;
  currency: string;
};

const modules = [
  { number: "01", title: "Platform Overview", description: "Public CybaKong registration, learning, simulations and Paystack performance.", href: "/cybakong/admin/overview", Icon: LayoutDashboard, active: true },
  { number: "02", title: "User Management", description: "Review public learner accounts, profile activity and access status.", Icon: Users },
  { number: "03", title: "Community Administration", description: "Oversee public communities, membership and community administrators.", Icon: UsersRound },
  { number: "04", title: "Competition Operations", description: "Monitor public competition activity, matches and operational issues.", Icon: Trophy },
  { number: "05", title: "Learning & Simulation Management", description: "Review Academy progress, simulations and learner performance.", Icon: GraduationCap },
  { number: "06", title: "Premium & Subscription Management", description: "Review Paystack transactions, subscriptions and Premium entitlements.", Icon: CreditCard },
  { number: "07", title: "Announcements & Notifications", description: "Prepare platform-wide updates for public CybaKong users.", Icon: Megaphone },
  { number: "08", title: "Consultancy & Support Oversight", description: "Review public consultancy requests and support activity.", Icon: Headset },
  { number: "09", title: "Reports & Platform Analytics", description: "Review engagement, learning and revenue performance.", Icon: ChartNoAxesCombined },
  { number: "10", title: "Audit Logs & Administrative Activity", description: "Review privileged actions and platform administration history.", Icon: History },
  { number: "11", title: "Platform Configuration", description: "Inspect public platform configuration and service health.", Icon: Settings },
];

const fmt = (value: number) => new Intl.NumberFormat("en-NG").format(value || 0);

export default function CybaKongPublicRootAdminPage() {
  const [data, setData] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [denied, setDenied] = useState(false);

  async function load() {
    setLoading(true); setError(""); setDenied(false);
    try {
      const response = await fetch("/api/cybakong/admin/overview", { cache: "no-store", credentials: "same-origin" });
      const result = await response.json().catch(() => ({}));
      if (response.status === 401 || response.status === 403) { setDenied(true); throw new Error(result.error || "Root Admin access is required."); }
      if (!response.ok) throw new Error(result.error || "Could not load the public platform overview.");
      setData(result as Overview);
    } catch (e) { setError(e instanceof Error ? e.message : "Could not load administration data."); }
    finally { setLoading(false); }
  }

  useEffect(() => { void load(); }, []);

  return <main className="ck-admin">
    <div className="ck-admin-wrap">
      <header className="ck-admin-hero">
        <span className="ck-admin-eyebrow"><ShieldCheck size={16}/> CYBAKONG · PUBLIC PLATFORM</span>
        <h1>Root Admin <b>Control Panel</b></h1>
        <p>Manage public CybaKong operations from one secure workspace. This panel uses public Supabase learner accounts and Paystack records, separate from the Pi mainnet administration environment.</p>
        <div className="ck-admin-status"><LockKeyhole size={16}/> Protected Root Admin access · public platform only</div>
      </header>

      {loading && <div className="ck-admin-state"><RefreshCw className="ck-spin" size={20}/> Checking access and loading public platform data…</div>}
      {!loading && error && <section className="ck-admin-error" role="alert"><strong>{denied ? "Access restricted" : "Dashboard unavailable"}</strong><p>{error}</p><button onClick={() => void load()}>Try again</button></section>}

      {!loading && data && <>
        <div className="ck-admin-topline"><span>PUBLIC PLATFORM SNAPSHOT</span><span>Updated {new Date(data.generated_at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</span></div>
        <section className="ck-admin-kpis">
          <article><small>PUBLIC LEARNER ACCOUNTS</small><strong>{fmt(data.users)}</strong><span>Supabase public identities</span></article>
          <article><small>LESSONS COMPLETED</small><strong>{fmt(data.lessons_completed)}</strong><span>Public Academy progress</span></article>
          <article><small>SIMULATION ATTEMPTS</small><strong>{fmt(data.simulation_attempts)}</strong><span>Public Simulation Lab</span></article>
          <article><small>ACTIVE PREMIUM</small><strong>{fmt(data.active_subscriptions)}</strong><span>Public Paystack subscriptions</span></article>
          <article><small>SUCCESSFUL PAYMENTS</small><strong>{fmt(data.successful_payments)}</strong><span>Verified Paystack records</span></article>
          <article><small>VERIFIED PAYMENT VALUE</small><strong>{data.currency} {fmt(data.payment_total_minor / 100)}</strong><span>Successful public transactions</span></article>
        </section>
        <div className="ck-admin-section-title"><div><span>GLOBAL ADMINISTRATION</span><h2>Control areas</h2></div><span>Root Admin only</span></div>
        <section className="ck-admin-grid">
          {modules.map(({ number, title, description, href, Icon, active }) => <article className={"ck-admin-card" + (active ? " available" : "")} key={number}>
            <div className="ck-admin-card-head"><span><Icon size={21}/></span><small>{active ? "AVAILABLE" : "NEXT PHASE"}</small></div>
            <label>MODULE {number}</label><h3>{title}</h3><p>{description}</p>
            {active ? <Link href={href!}>Open module <ArrowUpRight size={15}/></Link> : <span className="ck-admin-coming">Module setup pending</span>}
          </article>)}
        </section>
        <footer className="ck-admin-foot"><ShieldCheck size={17}/><span><b>Security boundary:</b> Every administration API must independently verify the signed-in public Root Admin identity. Pi UID sessions and Pi payment tables are not used by this workspace.</span></footer>
      </>}
    </div>
    <style jsx>{`
      .ck-admin{min-height:100vh;background:#061722;color:#eaf5f6;padding:38px 22px 70px}.ck-admin-wrap{max-width:1180px;margin:auto}.ck-admin-hero{padding:30px;border:1px solid #20515b;border-radius:22px;background:radial-gradient(ellipse at 88% 10%,rgba(61,194,176,.17),transparent 42%),linear-gradient(135deg,#103441,#09212d 75%)}.ck-admin-eyebrow{display:flex;align-items:center;gap:8px;color:#73d9cd;font-size:11px;font-weight:900;letter-spacing:.14em}.ck-admin-hero h1{font-size:clamp(32px,5vw,48px);letter-spacing:-.05em;margin:18px 0 8px}.ck-admin-hero h1 b{color:#73d9cd}.ck-admin-hero p{max-width:800px;color:#b1cbd0;line-height:1.75;font-size:14px}.ck-admin-status{display:inline-flex;gap:8px;align-items:center;margin-top:14px;padding:10px 12px;border:1px solid #315b64;border-radius:10px;background:#0a2934;color:#c3e2e4;font-size:12px}.ck-admin-state,.ck-admin-error{margin-top:22px;padding:22px;border:1px solid #315b64;border-radius:15px;background:#0b2632;color:#c9e0e3;display:flex;gap:10px;align-items:center}.ck-admin-error{display:block;border-color:#75424a;background:#321f28}.ck-admin-error p{color:#e7c4ca}.ck-admin-error button{padding:9px 13px;border:0;border-radius:8px;background:#f2c45a;color:#17212b;font-weight:800}.ck-spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.ck-admin-topline{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:25px 2px 12px;color:#83aeb6;font-size:10px;font-weight:900;letter-spacing:.1em}.ck-admin-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.ck-admin-kpis article{padding:18px;border:1px solid #214653;border-radius:15px;background:linear-gradient(145deg,#102f3b,#0a202b)}.ck-admin-kpis small{display:block;color:#84aeb6;font-size:10px;font-weight:900;letter-spacing:.08em}.ck-admin-kpis strong{display:block;margin:10px 0 5px;color:#f0f7f7;font-size:30px;letter-spacing:-.04em}.ck-admin-kpis span{color:#a5c0c6;font-size:11px}.ck-admin-section-title{display:flex;justify-content:space-between;align-items:end;gap:12px;margin:34px 0 15px}.ck-admin-section-title span{color:#77d6cb;font-size:10px;font-weight:900;letter-spacing:.12em}.ck-admin-section-title h2{margin:6px 0 0;font-size:23px}.ck-admin-section-title>span{color:#9eb9be;letter-spacing:0}.ck-admin-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.ck-admin-card{padding:19px;border:1px solid #214653;border-radius:16px;background:linear-gradient(145deg,#102d39,#091f2a);min-width:0}.ck-admin-card.available{border-color:#34766f;background:linear-gradient(145deg,#103a40,#0b2632)}.ck-admin-card-head{display:flex;justify-content:space-between;align-items:center}.ck-admin-card-head>span{width:40px;height:40px;border-radius:12px;background:#174552;color:#75d9cd;display:grid;place-items:center}.ck-admin-card-head small{color:#8fb5bb;font-size:9px;font-weight:900;letter-spacing:.1em}.ck-admin-card label{display:block;margin-top:17px;color:#75b8b8;font-size:9px;font-weight:900;letter-spacing:.12em}.ck-admin-card h3{font-size:16px;line-height:1.35;margin:8px 0}.ck-admin-card p{min-height:54px;color:#a8c1c6;font-size:12px;line-height:1.65}.ck-admin-card a,.ck-admin-coming{display:inline-flex;align-items:center;gap:7px;margin-top:8px;color:#8de4d8;font-size:12px;font-weight:850;text-decoration:none}.ck-admin-coming{color:#789ba2}.ck-admin-foot{display:flex;gap:10px;align-items:flex-start;margin-top:24px;padding:15px;border:1px solid #214653;border-radius:13px;background:#0a202b;color:#a9c4c9;font-size:11px;line-height:1.7}.ck-admin-foot svg{flex:none;color:#77d6cb}@media(max-width:850px){.ck-admin-kpis,.ck-admin-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.ck-admin{padding:18px 13px 50px}.ck-admin-hero{padding:22px}.ck-admin-kpis,.ck-admin-grid{grid-template-columns:1fr}.ck-admin-section-title{align-items:flex-start;flex-direction:column}.ck-admin-card p{min-height:0}}
    `}</style>
  </main>;
}
