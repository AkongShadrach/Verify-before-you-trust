"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, ShieldCheck, Users, BookOpen, FlaskConical, CreditCard, Activity } from "lucide-react";

type Overview = {
  generated_at: string; users: number; lessons_completed: number; simulation_attempts: number;
  active_subscriptions: number; successful_payments: number; payment_total_minor: number; currency: string;
};
const fmt = (value: number) => new Intl.NumberFormat("en-NG").format(value || 0);

export default function PublicAdminOverviewPage() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  async function load() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/cybakong/admin/overview", { cache: "no-store", credentials: "same-origin" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not load the public platform overview.");
      setData(result as Overview);
    } catch (e) { setError(e instanceof Error ? e.message : "Could not load the overview."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);
  const metrics = data ? [
    { label: "Public learner accounts", value: fmt(data.users), note: "Public Supabase learner identities", Icon: Users },
    { label: "Lessons completed", value: fmt(data.lessons_completed), note: "Completed public Academy records", Icon: BookOpen },
    { label: "Simulation attempts", value: fmt(data.simulation_attempts), note: "Public Simulation Lab attempts", Icon: FlaskConical },
    { label: "Active Premium subscriptions", value: fmt(data.active_subscriptions), note: "Active public Paystack subscriptions", Icon: CreditCard },
    { label: "Successful Paystack payments", value: fmt(data.successful_payments), note: "Public payment ledger only", Icon: Activity },
    { label: "Successful payment value", value: data.currency + " " + fmt(data.payment_total_minor / 100), note: "Displayed when payment records share one currency", Icon: CreditCard },
  ] : [];
  return <main className="ck-overview">
    <div className="ck-overview-wrap">
      <Link href="/cybakong/admin" className="ck-back"><ArrowLeft size={16}/> Root Admin Control Panel</Link>
      <header><span><ShieldCheck size={16}/> PUBLIC CYBAKONG · MODULE 01</span><h1>Platform <b>Overview</b></h1><p>A live snapshot of public learner activity and Paystack Premium performance. Pi Network records are excluded.</p><div className="ck-live"><Activity size={15}/> Live public database metrics <button onClick={() => void load()} disabled={loading}><RefreshCw size={14} className={loading ? "spin" : ""}/> Refresh</button></div></header>
      {loading && <div className="ck-state"><RefreshCw size={20} className="spin"/> Loading public platform metrics…</div>}
      {!loading && error && <div className="ck-error"><b>Overview unavailable</b><p>{error}</p><button onClick={() => void load()}>Try again</button></div>}
      {!loading && data && <><div className="ck-updated">Updated {new Date(data.generated_at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</div><section className="ck-metrics">{metrics.map(({ label, value, note, Icon }) => <article key={label}><span><Icon size={20}/></span><small>{label}</small><strong>{value}</strong><p>{note}</p></article>)}</section><p className="ck-note">Payment totals are grouped by currency. If the public ledger contains more than one currency, the combined value is intentionally not added together.</p></>}
    </div>
    <style jsx>{`
      .ck-overview{min-height:100vh;background:#061722;color:#eaf5f6;padding:28px 20px 70px}.ck-overview-wrap{max-width:1100px;margin:auto}.ck-back{display:inline-flex;gap:8px;align-items:center;color:#8bded5;text-decoration:none;font-size:13px;font-weight:800;margin-bottom:20px}.ck-overview header{padding:28px;border:1px solid #20515b;border-radius:20px;background:linear-gradient(135deg,#103441,#09212d)}.ck-overview header>span{display:flex;align-items:center;gap:8px;color:#73d9cd;font-size:10px;font-weight:900;letter-spacing:.13em}.ck-overview h1{font-size:clamp(32px,5vw,46px);margin:16px 0 8px;letter-spacing:-.05em}.ck-overview h1 b{color:#73d9cd}.ck-overview header p{color:#b1cbd0;line-height:1.7;font-size:14px;max-width:760px}.ck-live{display:flex;align-items:center;gap:8px;color:#a7d8d4;font-size:12px;margin-top:18px}.ck-live button{margin-left:auto;display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #3b7777;border-radius:9px;background:#0b3039;color:#e5f5f5;font-weight:800}.ck-state,.ck-error{display:flex;align-items:center;gap:10px;margin-top:22px;padding:20px;border:1px solid #315b64;border-radius:14px;background:#0b2632;color:#c9e0e3}.ck-error{display:block;border-color:#75424a;background:#321f28}.ck-error p{color:#e7c4ca}.ck-error button{padding:9px 12px;border:0;border-radius:8px;background:#f2c45a;font-weight:800}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.ck-updated{text-align:right;color:#83aeb6;font-size:11px;margin:18px 2px 10px}.ck-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.ck-metrics article{padding:20px;border:1px solid #214653;border-radius:15px;background:linear-gradient(145deg,#102f3b,#0a202b)}.ck-metrics article>span{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#174552;color:#75d9cd}.ck-metrics small{display:block;margin-top:15px;color:#90b8be;font-size:10px;font-weight:900;letter-spacing:.08em}.ck-metrics strong{display:block;margin:9px 0 4px;font-size:29px;letter-spacing:-.04em}.ck-metrics p,.ck-note{color:#a5c0c6;font-size:11px;line-height:1.6}.ck-note{margin-top:17px}@media(max-width:700px){.ck-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:480px){.ck-overview{padding:17px 12px 50px}.ck-overview header{padding:21px}.ck-metrics{grid-template-columns:1fr}.ck-live{flex-wrap:wrap}.ck-live button{margin-left:0}}
    `}</style>
  </main>;
}
