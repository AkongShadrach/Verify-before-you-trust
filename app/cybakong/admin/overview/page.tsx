"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {
  ArrowLeft, RefreshCw, ShieldCheck, Users, UsersRound, BookOpen, FlaskConical,
  Trophy, CreditCard, Activity, ArrowUpRight, Clock3, GraduationCap,
} from "lucide-react";

type Overview = {
  generated_at: string;
  network: { name: "Public CybaKong" | "Public CybaKong"; scope: string };
  users: { total: number; active_30d: number; registrations_30d: number; onboarded: number };
  communities: { total: number; memberships: number; accepted_connections: number };
  learning: { lesson_progress_records: number; lessons_completed: number; learners: number; personal_security_assessments: number; business_security_assessments: number };
  simulations: { attempts: number; completed: number; learners: number };
  competitions: { intercommunity_total: number; pending: number; accepted: number; individual_matches: number; completed_matches: number };
  premium: { subscriptions: number; active_subscriptions: number; payments: number; verified_payments: number; verified_pi_total: number };
  activity: { events_30d: number; events_7d: number; recent: Array<{ id: string; title: string; description: string | null; type: string; xp_earned: number | null; created_at: string; username: string }> };
  trends: Array<{ date: string; registrations: number; activity: number }>;
};

const number = (value: number) => new Intl.NumberFormat("en-NG").format(value || 0);
const dateTime = (value: string) => new Date(value).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });

export default function RootAdminPlatformOverviewPage() {
  const [data, setData] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/cybakong/admin/overview", { credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not load platform overview.");
      setData(result as Overview);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load platform overview.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, []);

  const maxTrend = useMemo(() => Math.max(1, ...(data?.trends || []).map((d) => d.registrations)), [data]);
  const maxActivity = useMemo(() => Math.max(1, ...(data?.trends || []).map((d) => d.activity)), [data]);

  return <div className="ct-overview-shell">
    <CyberTrustNavigation />
    <main className="ct-overview-main">
      <div className="ct-overview-wrap">
        <Link href="/cybakong/admin" className="ct-overview-back"><ArrowLeft size={16}/> Root Admin Control Panel</Link>
        <header className="ct-overview-hero">
          <span className="ct-overview-eyebrow"><ShieldCheck size={16}/> ROOT ADMIN · MODULE 01</span>
          <h1>Platform <b>Overview</b></h1>
          <p>A live operational snapshot of CybaKong's public platform, using records from the production database.</p>
          <div className="ct-overview-hero-bottom">
            <span><Activity size={15}/> Live database metrics · private Root Admin access</span>
            <button onClick={() => void load()} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/> Refresh</button>
          </div>
        </header>

        {loading && <div className="ct-overview-state"><RefreshCw className="spin" size={22}/> Loading live platform data…</div>}
        {!loading && error && <div className="ct-overview-error"><strong>Overview unavailable</strong><p>{error}</p><button onClick={() => void load()}>Try again</button></div>}

        {!loading && data && <>
          <div className="ct-overview-updated"><span>LIVE DATABASE SNAPSHOT · {data.network.name.toUpperCase()}</span><span>Updated {dateTime(data.generated_at)}</span></div>
          <section className="ct-overview-kpis">
            <article className="ct-overview-kpi"><span className="kpi-icon"><Users size={19}/></span><small>REGISTERED PUBLIC USERS</small><strong>{number(data.users.total)}</strong><em>{number(data.users.active_30d)} logged in · last 30 days</em></article>
            <article className="ct-overview-kpi"><span className="kpi-icon"><UsersRound size={19}/></span><small>COMMUNITIES</small><strong>{number(data.communities.total)}</strong><em>{number(data.communities.memberships)} community memberships</em></article>
            <article className="ct-overview-kpi"><span className="kpi-icon"><BookOpen size={19}/></span><small>LESSONS COMPLETED</small><strong>{number(data.learning.lessons_completed)}</strong><em>{number(data.learning.learners)} learners with lesson records</em></article>
            <article className="ct-overview-kpi"><span className="kpi-icon"><FlaskConical size={19}/></span><small>SIMULATIONS COMPLETED</small><strong>{number(data.simulations.completed)}</strong><em>{number(data.simulations.attempts)} total attempts</em></article>
            <article className="ct-overview-kpi"><span className="kpi-icon"><Trophy size={19}/></span><small>COMPETITIONS</small><strong>{number(data.competitions.intercommunity_total + data.competitions.individual_matches)}</strong><em>{number(data.competitions.pending)} pending inter-community invitations</em></article>
            <article className="ct-overview-kpi"><span className="kpi-icon"><CreditCard size={19}/></span><small>ACTIVE PREMIUM</small><strong>{number(data.premium.active_subscriptions)}</strong><em>{number(data.premium.verified_payments)} verified Paystack payments</em></article>
          </section>

          <section className="ct-overview-grid">
            <article className="ct-overview-panel">
              <div className="panel-heading"><div><h2>User growth</h2><p>New Pi profile registrations over the last 30 days</p></div><span className="panel-total">{number(data.users.registrations_30d)}</span></div>
              <div className="ct-trend-chart" role="img" aria-label="Daily user registrations over the last 30 days">
                {data.trends.map((item) => <div className="trend-column" key={item.date} title={item.date + ": " + item.registrations + " registrations"}><span style={{height: (item.registrations / maxTrend * 100) + "%"}}/><small>{new Date(item.date + "T00:00:00").getDate() % 5 === 0 ? new Date(item.date + "T00:00:00").toLocaleDateString("en-NG",{day:"numeric",month:"short"}) : ""}</small></div>)}
              </div>
              <div className="chart-legend"><span><i/> Daily registrations</span><span>30-day period</span></div>
            </article>
            <article className="ct-overview-panel">
              <div className="panel-heading"><div><h2>Platform activity</h2><p>Recorded learner activity events</p></div><span className="panel-total">{number(data.activity.events_30d)}</span></div>
              <div className="ct-trend-chart activity-chart" role="img" aria-label="Daily activity events over the last 30 days">
                {data.trends.map((item) => <div className="trend-column" key={item.date} title={item.date + ": " + item.activity + " activity events"}><span style={{height: (item.activity / maxActivity * 100) + "%"}}/><small>{new Date(item.date + "T00:00:00").getDate() % 5 === 0 ? new Date(item.date + "T00:00:00").toLocaleDateString("en-NG",{day:"numeric",month:"short"}) : ""}</small></div>)}
              </div>
              <div className="chart-legend"><span><i/> Activity events</span><span>{number(data.activity.events_7d)} in last 7 days</span></div>
            </article>
          </section>

          <section className="ct-overview-grid detail-grid">
            <article className="ct-overview-panel"><div className="panel-heading"><div><h2>Learning & assessments</h2><p>Learning Academy and assessment activity</p></div><GraduationCap size={20}/></div>
              <div className="ct-overview-statrow"><span>Lesson progress records</span><strong>{number(data.learning.lesson_progress_records)}</strong></div>
              <div className="ct-overview-statrow"><span>Personal security assessments</span><strong>{number(data.learning.personal_security_assessments)}</strong></div>
              <div className="ct-overview-statrow"><span>Business security assessments</span><strong>{number(data.learning.business_security_assessments)}</strong></div>
              <div className="ct-overview-statrow"><span>Onboarded users</span><strong>{number(data.users.onboarded)}</strong></div>
            </article>
            <article className="ct-overview-panel"><div className="panel-heading"><div><h2>Competition activity</h2><p>Individual and inter-community activity</p></div><Trophy size={20}/></div>
              <div className="ct-overview-statrow"><span>Inter-community competitions</span><strong>{number(data.competitions.intercommunity_total)}</strong></div>
              <div className="ct-overview-statrow"><span>Accepted / upcoming</span><strong>{number(data.competitions.accepted)}</strong></div>
              <div className="ct-overview-statrow"><span>Individual matches</span><strong>{number(data.competitions.individual_matches)}</strong></div>
              <div className="ct-overview-statrow"><span>Completed individual matches</span><strong>{number(data.competitions.completed_matches)}</strong></div>
              <div className="ct-overview-statrow"><span>Accepted community connections</span><strong>{number(data.communities.accepted_connections)}</strong></div>
            </article>
            <article className="ct-overview-panel"><div className="panel-heading"><div><h2>Premium & Paystack payments</h2><p>{data.network.name} payment ledger and linked subscriptions</p></div><CreditCard size={20}/></div>
              <div className="ct-overview-statrow"><span>Subscription records</span><strong>{number(data.premium.subscriptions)}</strong></div>
              <div className="ct-overview-statrow"><span>Active subscriptions</span><strong>{number(data.premium.active_subscriptions)}</strong></div>
              <div className="ct-overview-statrow"><span>Payment records</span><strong>{number(data.premium.payments)}</strong></div>
              <div className="ct-overview-statrow"><span>Verified / completed payments</span><strong>{number(data.premium.verified_payments)}</strong></div>
              <div className="ct-overview-pi-total"><span>Verified payment total</span><strong>{number(data.premium.verified_pi_total)} NGN</strong></div>
            </article>
          </section>

          <section className="ct-overview-panel ct-recent-panel">
            <div className="panel-heading"><div><h2>Recent platform activity</h2><p>Latest recorded events from the public activity records</p></div><Clock3 size={20}/></div>
            {data.activity.recent.length === 0 ? <div className="ct-overview-empty">No activity events have been recorded in the last 30 days.</div> : <div className="ct-recent-list">
              {data.activity.recent.map((item) => <div className="ct-recent-item" key={item.id}><span className="recent-dot"><Activity size={15}/></span><div className="recent-copy"><strong>{item.title || item.type || "Platform activity"}</strong><p>{item.description || item.username}</p><small>{item.username} · {dateTime(item.created_at)}</small></div>{item.xp_earned ? <span className="recent-xp">+{number(item.xp_earned)} XP</span> : null}</div>)}
            </div>}
          </section>
          <p className="ct-overview-footnote">Metrics are read from the public database. Active users means profiles with a recorded Pi login in the last 30 days. Premium payment and linked subscription metrics include only ledger entries explicitly tagged for {data.network.name}; older or untagged payment entries are excluded. Verified payment totals include entries marked verified or completed. Activity charts use the latest 30 days of recorded events.</p>
        </>}
      </div>
    </main>
    <style jsx>{`
      .ct-overview-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-overview-main{margin-left:260px;min-height:100vh;padding:38px 30px 70px}.ct-overview-wrap{max-width:1180px;margin:0 auto}.ct-overview-back{display:inline-flex;align-items:center;gap:8px;color:#85dcd2;text-decoration:none;font-size:12px;font-weight:800;margin:0 0 18px}
      .ct-overview-hero{padding:27px;border:1px solid #20505a;border-radius:20px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.17),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}.ct-overview-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:900;letter-spacing:.13em}.ct-overview-hero h1{font-size:clamp(31px,4vw,44px);letter-spacing:-.05em;margin:15px 0 7px;color:#edf8f6}.ct-overview-hero h1 b{color:#69d6cb}.ct-overview-hero p{color:#a9c6cc;line-height:1.65;font-size:13px}.ct-overview-hero-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}.ct-overview-hero-bottom span{display:flex;align-items:center;gap:7px;color:#a5c5c9;font-size:11px}.ct-overview-hero-bottom button,.ct-overview-error button{display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #367b76;border-radius:9px;background:#12434a;color:#dffaf6;font-size:11px;font-weight:850}
      .ct-overview-updated{display:flex;justify-content:space-between;gap:10px;margin:22px 0 11px;color:#8eafb8;font-size:10px}.ct-overview-updated span:first-child{color:#76d7cb;font-weight:900;letter-spacing:.1em}
      .ct-overview-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.ct-overview-kpi{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:17px;border:1px solid #244b56;border-radius:14px;background:linear-gradient(145deg,#102f3c,#091f2b);min-width:0}.kpi-icon{display:grid;place-items:center;width:38px;height:38px;border:1px solid #2e7774;border-radius:11px;background:#12434a;color:#7de0d4}.ct-overview-kpi small{color:#91b0b8;font-size:9px;font-weight:900;letter-spacing:.09em}.ct-overview-kpi strong{color:#83e2d8;font-size:30px;line-height:1.1}.ct-overview-kpi em{color:#9bb9c1;font-size:10px;font-style:normal;line-height:1.5}
      .ct-overview-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin-top:14px}.ct-overview-panel{min-width:0;padding:19px;border:1px solid #244b56;border-radius:15px;background:linear-gradient(145deg,#102f3c,#091f2b)}.panel-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;color:#7ddbd1}.panel-heading h2{margin:0 0 5px;color:#e2f3f0;font-size:16px}.panel-heading p{margin:0;color:#91b0b8;font-size:10px;line-height:1.5}.panel-total{color:#83e2d8;font-size:22px;font-weight:900}
      .ct-trend-chart{height:125px;display:flex;align-items:flex-end;gap:3px;margin-top:22px;padding:0 0 19px;border-bottom:1px solid #2b4e58}.trend-column{height:100%;flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px}.trend-column>span{display:block;width:100%;min-height:2px;border-radius:4px 4px 0 0;background:linear-gradient(180deg,#78e1d5,#237c7a)}.trend-column small{height:10px;color:#779ba4;font-size:7px;white-space:nowrap}.activity-chart .trend-column>span{background:linear-gradient(180deg,#8dc7ed,#3b759b)}.chart-legend{display:flex;justify-content:space-between;gap:8px;margin-top:12px;color:#88aab2;font-size:9px}.chart-legend span:first-child{display:flex;align-items:center;gap:6px}.chart-legend i{width:7px;height:7px;border-radius:50%;background:#6ed6ca}
      .detail-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.ct-overview-statrow{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid #244550;color:#9ebbc2;font-size:10px;line-height:1.45}.ct-overview-statrow:first-of-type{margin-top:14px}.ct-overview-statrow strong{color:#e2f3f0;font-size:12px;text-align:right}.ct-overview-pi-total{display:flex;justify-content:space-between;gap:10px;margin-top:14px;padding:12px;border:1px solid #2d6967;border-radius:10px;background:#10383d;color:#a7d9d4;font-size:10px}.ct-overview-pi-total strong{color:#83e2d8;font-size:15px}
      .ct-recent-panel{margin-top:14px}.ct-recent-list{margin-top:12px}.ct-recent-item{display:flex;align-items:flex-start;gap:11px;padding:13px 0;border-top:1px solid #244550}.recent-dot{display:grid;place-items:center;width:31px;height:31px;flex:0 0 auto;border-radius:9px;background:#12434a;color:#78d9ce}.recent-copy{flex:1;min-width:0}.recent-copy strong{display:block;color:#e1f3f0;font-size:11px}.recent-copy p{margin:4px 0;color:#9bb9c1;font-size:10px;line-height:1.5}.recent-copy small{color:#789ba4;font-size:9px}.recent-xp{color:#83e2d8;font-size:10px;font-weight:900;white-space:nowrap}.ct-overview-empty{padding:24px 0;color:#91b0b8;font-size:11px}.ct-overview-footnote{margin-top:14px;color:#789ba4;font-size:9px;line-height:1.7}
      .ct-overview-state,.ct-overview-error{display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:24px;padding:30px;border:1px solid #244b56;border-radius:14px;background:#0b2632;color:#a9c7cd;text-align:center}.ct-overview-error{color:#ffc4cd}.ct-overview-error p{color:#b8a2a7;font-size:12px}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
      @media(max-width:1000px){.ct-overview-main{margin-left:0;padding:78px 16px 45px}.detail-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:620px){.ct-overview-hero{padding:21px}.ct-overview-kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.ct-overview-kpi{padding:13px}.ct-overview-kpi strong{font-size:26px}.ct-overview-grid,.detail-grid{grid-template-columns:1fr}.ct-overview-panel{padding:15px}.ct-overview-hero-bottom{align-items:flex-start;flex-direction:column}.ct-overview-updated{font-size:9px}}
    `}</style>
  </div>;
}
