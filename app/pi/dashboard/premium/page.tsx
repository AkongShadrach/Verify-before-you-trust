"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import CyberTrustLoading from "@/components/pi/CyberTrustLoading";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import { ArrowLeft, Crown, CreditCard, CalendarDays, ShieldCheck, Clock3, RefreshCw } from "lucide-react";

type Subscription = { id: string; planKey: string; planLabel: string; status: string; startsAt: string | null; expiresAt: string | null; createdAt: string };
type Payment = { id: string; paymentReference: string; planKey: string; planLabel: string; amount: number; currency: string; status: string; verifiedAt: string | null; createdAt: string };
type Summary = {
  membership: { plan: "free" | "premium"; status: string; subscription: { id: string; planKey: "premium_monthly" | "premium_annual"; startsAt: string; expiresAt: string } | null };
  subscriptions: Subscription[];
  payments: Payment[];
  freeLimits: Record<string, number>;
  planOptions: Array<{ key: string; label: string; amount: number; durationDays: number }>;
};

const featureNames: Record<string, string> = {
  academy_modules: "Learning Academy modules",
  simulation_scenarios: "Simulation Lab scenarios",
  assessment_attempts: "Assessment attempts",
  personal_clinic_domains: "Personal Security Clinic domains",
  business_clinic_assessments: "Business Security Clinic assessments",
  security_tool_checks: "Security tool checks (per month)",
  adventure_missions: "Cyber Adventure missions",
  competition_participation: "Competition participation",
  community_participation: "Community participation",
  consultancy_requests: "Consultancy requests",
  activity_history: "Activity history",
};

function dateLabel(value: string | null | undefined) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" }).format(date);
}
function titleCase(value: string) { return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()); }

export default function PremiumManagementPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async (quiet = false) => {
    if (quiet) setRefreshing(true); else setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/pi/premium/summary", { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) { router.replace("/pi"); return; }
      if (!response.ok) throw new Error(data.error || "Could not load your Premium details.");
      setSummary(data as Summary);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load your Premium details.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
      hostname === (process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase() || "");
    const isPublicHost = !isPiHost && (
      hostname.endsWith(".vercel.app") ||
      Boolean(configuredPublicHost && hostname === configuredPublicHost)
    );

    // Public CybaKong uses the Paystack-backed public billing experience.
    // Never load the Pi UID summary or show Pioneer-specific payment copy here.
    if (isPublicHost) {
      router.replace("/cybakong/premium");
      return;
    }
    void load();
  }, [load, router]);

  const active = summary?.membership.subscription;
  const daysRemaining = active?.expiresAt ? Math.max(0, Math.ceil((new Date(active.expiresAt).getTime() - Date.now()) / 86400000)) : 0;

  if (loading) return <CyberTrustLoading message="Loading your Premium account…" />;

  return (
    <main className="ct-dashboard-app ct-settings-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar ct-settings-topbar">
          <div><Link href="/pi/dashboard/settings" aria-label="Back to settings"><ArrowLeft size={20} /></Link><strong>Premium management</strong></div>
        </header>
        <div className="ct-dashboard-content">
          <div className="ct-settings-content" style={{ position: "relative", isolation: "isolate", width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "clamp(22px,4.5vw,52px)", border: "1px solid rgba(83,198,189,.27)", borderRadius: "24px", background: "radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%)", boxShadow: "0 22px 55px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.055)" }}>
          <div className="ct-settings-intro">
            <span className="ct-eyebrow">MEMBERSHIP & BILLING</span>
            <h1>CybaKong Premium</h1>
            <p>Manage your membership, review your Pi payments and understand the benefits available to your account.</p>
          </div>

          {error && <div className="ct-premium-error" role="alert">{error}<button type="button" onClick={() => void load(true)}>Try again</button></div>}

          {summary && <>
            <section className="ct-premium-hero">
              <div className="ct-premium-hero-top">
                <span className="ct-premium-crown"><Crown size={25}/></span>
                <span className={active ? "ct-premium-status active" : "ct-premium-status"}>{active ? "Premium active" : "Free membership"}</span>
              </div>
              <span className="ct-eyebrow">YOUR CURRENT MEMBERSHIP</span>
              <h2>{active ? "CybaKong Premium" : "CybaKong Free"}</h2>
              <p>{active ? "You currently have access to Premium features across the platform. This is a one-time Pi purchase, not an automatically renewing plan. Your access remains active until the expiry date shown below; no further payment is taken unless you choose to renew." : "You are currently using the Free plan. Your existing free allowances remain available."}</p>
              {active ? (
                <div className="ct-premium-dates">
                  <div><small>Plan</small><strong>{active.planKey === "premium_annual" ? "Annual Premium" : "Monthly Premium"}</strong></div>
                  <div><small>Expires on</small><strong>{dateLabel(active.expiresAt)}</strong></div>
                  <div><small>Time remaining</small><strong>{daysRemaining} day{daysRemaining === 1 ? "" : "s"}</strong></div>
                </div>
              ) : (
                <p className="ct-premium-checkout-note">The Premium upgrade experience is being updated. Your current free allowances and saved account records remain unchanged.</p>
              )}
            </section>

            <section className="ct-settings-section">
              <div className="ct-settings-section-heading"><span className="ct-eyebrow">PREMIUM BENEFITS</span><p>One Premium membership unlocks eligible features across CybaKong. Existing progress and saved records are retained.</p></div>
              <div className="ct-settings-group">
                {Object.entries(featureNames).map(([key, name]) => (
                  <div className="ct-settings-row" key={key}>
                    <span className="ct-settings-icon tone-teal"><ShieldCheck size={20}/></span>
                    <span className="ct-settings-row-copy"><strong>{name}</strong><small>{active ? "Included in your active Premium entitlement" : `Free allowance: ${summary.freeLimits[key] ?? 0}`}</small></span>
                    <span className="ct-premium-benefit-state">{active ? "Included" : "Premium"}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="ct-settings-section">
              <div className="ct-settings-section-heading"><span className="ct-eyebrow">SUBSCRIPTION HISTORY</span><p>Your subscription periods recorded by CybaKong.</p></div>
              <div className="ct-settings-group">
                {summary.subscriptions.length ? summary.subscriptions.map((item) => (
                  <div className="ct-settings-row ct-premium-history-row" key={item.id}>
                    <span className="ct-settings-icon tone-violet"><CalendarDays size={20}/></span>
                    <span className="ct-settings-row-copy"><strong>{item.planLabel}</strong><small>{dateLabel(item.startsAt)} – {dateLabel(item.expiresAt)}</small></span>
                    <span className="ct-premium-benefit-state">{titleCase(item.status)}</span>
                  </div>
                )) : <p className="ct-premium-empty">No subscription history has been recorded yet.</p>}
              </div>
            </section>

            <section className="ct-settings-section">
              <div className="ct-settings-section-heading"><span className="ct-eyebrow">PI PAYMENT HISTORY</span><p>Payments recorded against your Pi identity. Only verified payments are treated as completed purchases.</p></div>
              <div className="ct-settings-group">
                {summary.payments.length ? summary.payments.map((item) => (
                  <div className="ct-settings-row ct-premium-history-row" key={item.id}>
                    <span className="ct-settings-icon tone-gold"><CreditCard size={20}/></span>
                    <span className="ct-settings-row-copy"><strong>{item.amount} {item.currency} · {item.planLabel}</strong><small>{dateLabel(item.createdAt)}{item.verifiedAt ? ` · Verified ${dateLabel(item.verifiedAt)}` : ""}</small></span>
                    <span className={item.status === "verified" ? "ct-premium-benefit-state verified" : "ct-premium-benefit-state"}>{titleCase(item.status)}</span>
                  </div>
                )) : <p className="ct-premium-empty">No Pi Premium payments have been recorded yet.</p>}
              </div>
            </section>
            <div className="ct-premium-refresh"><span><Clock3 size={15}/> Account details are loaded securely from your CybaKong account.</span><button type="button" onClick={() => void load(true)} disabled={refreshing}><RefreshCw size={15}/>{refreshing ? "Refreshing…" : "Refresh"}</button></div>
          </>}
          <div className="ct-premium-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
          </div>
        </div>
      </section>
      <style jsx>{`
        .ct-premium-footer-divider{width:100%;height:1px;margin:28px 0 0;background:rgba(207,225,239,.2);box-shadow:0 1px 0 rgba(255,255,255,.025)}.ct-settings-content .cybakong-brand-footer-content{margin:14px 0 0}
        .ct-premium-hero{margin:22px 0;padding:24px;border:1px solid rgba(245,213,139,.42);border-radius:18px;background:linear-gradient(145deg,#172f42,#10232f);color:#eff8fb;box-shadow:0 16px 40px rgba(0,0,0,.18)}
        .ct-premium-hero-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;gap:12px}
        .ct-premium-crown{width:48px;height:48px;display:grid;place-items:center;border-radius:14px;background:rgba(245,213,139,.14);color:#f5d58b}
        .ct-premium-status{font-size:12px;font-weight:800;padding:7px 11px;border-radius:99px;background:rgba(180,190,200,.13);color:#d4dce1}
        .ct-premium-status.active{background:rgba(83,207,169,.14);color:#83dfc0}
        .ct-premium-hero h2{font-size:25px;margin:9px 0;color:#fff}
        .ct-premium-hero p{font-size:14px;line-height:1.65;color:#c1d0d8;margin:0 0 20px}
        .ct-premium-dates{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:12px;margin:20px 0}
        .ct-premium-dates div{padding:12px;border-radius:12px;background:rgba(255,255,255,.06);display:grid;gap:6px}
        .ct-premium-dates small{font-size:11px;color:#aebfc8}.ct-premium-dates strong{font-size:13px;color:#fff}
        .ct-premium-checkout-note{margin:16px 0 0!important;padding:13px 15px;border:1px solid rgba(116,205,200,.25);border-radius:11px;background:rgba(83,198,189,.07);color:#bcd2d8!important;font-size:12px!important;line-height:1.6}
        .ct-premium-benefit-state{font-size:11px;font-weight:800;color:#d8c18b;white-space:nowrap}.ct-premium-benefit-state.verified{color:#75d7b2}
        .ct-premium-empty{padding:16px;color:#aebfc8;font-size:13px}
        .ct-premium-error{padding:14px;border:1px solid #b86c6c;border-radius:12px;color:#ffd4d4;background:rgba(130,40,40,.14);font-size:13px}
        .ct-premium-error button{margin-left:12px;color:#f5d58b;background:none;border:0;text-decoration:underline}
        .ct-premium-refresh{display:flex;justify-content:space-between;align-items:center;gap:12px;color:#aebfc8;font-size:12px;margin:18px 0;flex-wrap:wrap}
        .ct-premium-refresh span,.ct-premium-refresh button{display:inline-flex;align-items:center;gap:7px}
        .ct-premium-refresh button{border:1px solid rgba(150,180,190,.3);border-radius:9px;padding:8px 11px;background:transparent;color:#d7e5e9}
        .ct-premium-refresh button:disabled{opacity:.5}
        @media(max-width:560px){.ct-premium-hero{padding:18px}.ct-premium-hero h2{font-size:22px}}
      `}</style>
    </main>
  );
}
