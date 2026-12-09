"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import CyberTrustLoading from "@/components/pi/CyberTrustLoading";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import PublicPremiumGate from "@/components/cybakong/PublicPremiumGate";
import { ArrowLeft, Crown, CreditCard, CalendarDays, ShieldCheck, Clock3, RefreshCw, Sparkles } from "lucide-react";

type PiSubscription = { id: string; planKey: string; planLabel: string; status: string; startsAt: string | null; expiresAt: string | null; createdAt: string };
type PiPayment = { id: string; paymentReference: string; planKey: string; planLabel: string; amount: number; currency: string; status: string; verifiedAt: string | null; createdAt: string };
type PiSummary = {
  membership: { plan: "free" | "premium"; status: string; subscription: { id: string; planKey: "premium_monthly" | "premium_annual"; startsAt: string; expiresAt: string } | null };
  subscriptions: PiSubscription[]; payments: PiPayment[]; freeLimits: Record<string, number>;
  planOptions: Array<{ key: string; label: string; amount: number; durationDays: number }>;
};
type PublicSubscription = {
  id: string; plan_key: "premium_monthly" | "premium_annual"; currency: "NGN" | "USD";
  amount_minor: number; billing_interval: string; status: string; current_period_end: string | null;
  next_payment_at: string | null; cancel_at_period_end: boolean; cancelled_at: string | null;
  starts_at: string | null; created_at: string; has_recurring_subscription: boolean;
};
type PublicPayment = { id: string; reference: string; amount_minor: number; currency: "NGN" | "USD"; status: string; paid_at: string | null; created_at: string; plan_key: "premium_monthly" | "premium_annual" };
type PublicSummary = { subscription: PublicSubscription | null; entitlement: { isPremium: boolean }; payments: PublicPayment[] };

const featureNames: Record<string, string> = {
  academy_modules: "Learning Academy modules",
  simulation_scenarios: "Simulation Lab scenarios",
  assessment_attempts: "Assessment attempts",
  personal_clinic_domains: "Personal Security Clinic domains",
  business_clinic_assessments: "Business Security Clinic assessments",
  security_tool_checks: "Security tool checks",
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
function titleCase(value: string) { return value.replaceAll("_", " ").replace(/\\b\\w/g, (letter) => letter.toUpperCase()); }
function money(amountMinor: number, currency: "NGN" | "USD") {
  return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
    style: "currency", currency, maximumFractionDigits: currency === "NGN" ? 0 : 2,
  }).format(amountMinor / 100);
}

export default function PremiumManagementPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<PiSummary | null>(null);
  const [publicSummary, setPublicSummary] = useState<PublicSummary | null>(null);
  const [publicMode, setPublicMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [extensionMode, setExtensionMode] = useState(false);
  const [managingSubscription, setManagingSubscription] = useState(false);
  const [managementError, setManagementError] = useState("");

  const load = useCallback(async (quiet = false, usePublic = publicMode) => {
    if (quiet) setRefreshing(true); else setLoading(true);
    setError("");
    try {
      if (usePublic) {
        const response = await fetch("/api/cybakong/premium/summary", { credentials: "same-origin", cache: "no-store" });
        const data = await response.json().catch(() => ({}));
        if (response.status === 401) { router.replace("/cybakong/login"); return; }
        if (!response.ok) throw new Error(data.error || "Could not load your Premium details.");
        setPublicSummary(data as PublicSummary);
      } else {
        const response = await fetch("/api/pi/premium/summary", { credentials: "same-origin", cache: "no-store" });
        const data = await response.json().catch(() => ({}));
        if (response.status === 401) { router.replace("/pi"); return; }
        if (!response.ok) throw new Error(data.error || "Could not load your Premium details.");
        setSummary(data as PiSummary);
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load your Premium details.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [publicMode, router]);

  async function cancelPremium() {
    if (!window.confirm("Cancel your Premium plan? Your paid Premium access will remain available until its expiry date.")) return;
    setManagingSubscription(true);
    setManagementError("");
    try {
      const response = await fetch("/api/cybakong/premium/cancel", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not cancel Premium.");
      if (typeof data.url === "string" && data.url.startsWith("https://paystack.com/manage/subscriptions/")) {
        window.location.assign(data.url);
        return;
      }
      await load(true, true);
    } catch (cause) {
      setManagementError(cause instanceof Error ? cause.message : "Could not cancel Premium. Please try again.");
    } finally {
      setManagingSubscription(false);
    }
  }

  async function activateAutoRenewal() {
    if (!window.confirm("Turn on automatic renewal? Your saved eligible payment authorization will be charged when your current Premium period expires. No payment will be taken now.")) return;
    setManagingSubscription(true);
    setManagementError("");
    try {
      const response = await fetch("/api/cybakong/premium/auto-renewal/activate", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not turn on automatic renewal.");
      await load(true, true);
    } catch (cause) {
      setManagementError(cause instanceof Error ? cause.message : "Could not turn on automatic renewal. Please try again.");
    } finally {
      setManagingSubscription(false);
    }
  }

  async function openSubscriptionManagement() {
    setManagingSubscription(true);
    setManagementError("");
    try {
      const response = await fetch("/api/cybakong/premium/manage", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.url !== "string" || !data.url.startsWith("https://paystack.com/manage/subscriptions/")) {
        throw new Error(data.error || "Subscription management is temporarily unavailable. Please try again.");
      }
      window.location.assign(data.url);
    } catch (cause) {
      setManagementError(cause instanceof Error ? cause.message : "We could not open subscription management. Please try again.");
      setManagingSubscription(false);
    }
  }

  useEffect(() => {
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
    const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
      hostname === "verify-before-you-trust-pi.vercel.app" ||
      Boolean(configuredPiHost && hostname === configuredPiHost);
    const isPublicHost = !isPiHost && (
      hostname.endsWith(".vercel.app") ||
      Boolean(configuredPublicHost && hostname === configuredPublicHost) ||
      hostname === "verifybeforeyoutrust.com" ||
      hostname === "www.verifybeforeyoutrust.com"
    );
    setPublicMode(isPublicHost);
    void load(false, isPublicHost);
  }, [load]);

  const piActive = summary?.membership.subscription;
  const publicActive = publicSummary?.entitlement.isPremium ? publicSummary.subscription : null;
  const hasPremium = publicMode ? Boolean(publicSummary?.entitlement.isPremium) : Boolean(piActive);
  const planLabel = publicMode
    ? publicActive?.plan_key === "premium_annual" ? "Annual Premium" : "Monthly Premium"
    : piActive?.planKey === "premium_annual" ? "Annual Premium" : "Monthly Premium";
  const expiresAt = publicMode ? publicActive?.current_period_end : piActive?.expiresAt;
  const billingDate = publicMode
    ? publicActive?.cancel_at_period_end ? publicActive.current_period_end : publicActive?.next_payment_at || publicActive?.current_period_end
    : expiresAt;
  const startsAt = publicMode ? publicActive?.starts_at : piActive?.startsAt;
  const daysRemaining = expiresAt ? Math.max(0, Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 86400000)) : 0;
  const paymentCount = publicMode ? (publicSummary?.payments.length ?? 0) : (summary?.payments.length ?? 0);
  const successfulPaymentCount = publicMode
    ? (publicSummary?.payments.filter((item) => item.status === "success").length ?? 0)
    : (summary?.payments.filter((item) => ["verified", "completed", "success"].includes(item.status)).length ?? 0);
  const paymentTotal = publicMode
    ? (publicSummary?.payments.filter((item) => item.status === "success").reduce((total, item) => total + item.amount_minor, 0) ?? 0)
    : (summary?.payments.filter((item) => ["verified", "completed", "success"].includes(item.status)).reduce((total, item) => total + item.amount, 0) ?? 0);

  if (loading) return <CyberTrustLoading message="Loading your Premium account…" />;

  return (
    <main className="ct-dashboard-app ct-settings-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar ct-settings-topbar">
          <div><Link href={publicMode ? "/cybakong/dashboard" : "/pi/dashboard/settings"} aria-label="Back to dashboard"><ArrowLeft size={20} /></Link><strong>Premium management</strong></div>
        </header>
        <div className="ct-dashboard-content">
          <div className="ct-settings-content" style={{ position: "relative", isolation: "isolate", width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "clamp(22px,4.5vw,52px)", border: "1px solid rgba(83,198,189,.27)", borderRadius: "24px", background: "radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%)", boxShadow: "0 22px 55px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.055)" }}>
            <div className="ct-settings-intro">
              <span className="ct-eyebrow">MEMBERSHIP & BILLING</span>
              <h1>CybaKong Premium</h1>
              <p>Manage your membership, view your current plan, track your Premium access and review your payment history.</p>
            </div>

            {error && <div className="ct-premium-error" role="alert">{error}<button type="button" onClick={() => void load(true)}>Try again</button></div>}

            <section className="ct-premium-hero">
              <div className="ct-premium-hero-top">
                <span className="ct-premium-crown"><Crown size={25}/></span>
                <span className={hasPremium ? "ct-premium-status active" : "ct-premium-status"}>{hasPremium ? (publicMode && publicActive?.cancel_at_period_end ? "Cancelled · access active" : "Premium active") : "Free membership"}</span>
              </div>
              <span className="ct-eyebrow">YOUR CURRENT MEMBERSHIP</span>
              <h2>{hasPremium ? "CybaKong Premium" : "CybaKong Free"}</h2>
              <p>{hasPremium
                ? (publicMode && publicActive?.cancel_at_period_end ? "Your recurring subscription has been cancelled. Your paid Premium access remains active until the expiry date below." : "Your Premium membership is active. You have access to the Premium features included in your plan for the current billing period.")
                : "You are currently using the Free plan. Your free allowances remain available, and you can explore Premium whenever you are ready."}</p>

              {hasPremium ? (
                <div className="ct-premium-dates">
                  <div><small>Plan</small><strong>{planLabel}</strong></div>
                  <div><small>{publicMode && publicActive?.cancel_at_period_end ? "Access ends" : "Next renewal / expiry"}</small><strong>{dateLabel(billingDate)}</strong></div>
                  <div><small>Time remaining</small><strong>{daysRemaining} day{daysRemaining === 1 ? "" : "s"}</strong></div>
                  {publicMode && publicActive?.cancel_at_period_end && <p className="ct-premium-cancel-note">Your subscription is set to end. Premium access remains available until the date shown above.</p>}
                </div>
              ) : (
                <div className="ct-premium-checkout-note">
                  Your account, learning progress and saved records remain available on the Free plan. Explore Premium to unlock expanded access across CybaKong.
                </div>
              )}
              {publicMode && hasPremium ? (
                <div className="ct-premium-management-actions">
                  <div className="ct-premium-renewal-control">
                    <span className="ct-premium-renewal-label">{publicActive?.has_recurring_subscription && !publicActive?.cancel_at_period_end ? "Turn off auto-renewal" : "Turn on auto-renewal"}</span>
                    <label className="ct-premium-switch" aria-label="Automatic renewal">
                      <input type="checkbox" role="switch"
                        checked={Boolean(publicActive?.has_recurring_subscription && !publicActive?.cancel_at_period_end)}
                        disabled={managingSubscription}
                        onChange={(event) => { if (event.target.checked) void activateAutoRenewal(); else void cancelPremium(); }}
                      />
                      <span className="ct-premium-switch-track" />
                    </label>
                    <span className="ct-premium-renewal-state">{publicActive?.has_recurring_subscription && !publicActive?.cancel_at_period_end ? "ON" : "OFF"}</span>
                  </div>
                  <button className="ct-premium-extend" type="button" onClick={() => { setExtensionMode(true); setCheckoutOpen(true); }}>
                    <CalendarDays size={17}/> Renew / extend Premium
                  </button>
                  <p className="ct-premium-management-note">
                    {publicActive?.cancel_at_period_end
                      ? "Auto-renewal: OFF. Subscription status: Cancelled. Your Premium access remains active until the expiry date shown above. You can extend access with a one-time payment."
                      : publicActive?.has_recurring_subscription
                        ? "Auto-renewal: ON. Use the renewal settings to turn off future charges through Paystack. Your current paid access remains active if you cancel renewal. You can also purchase extra time as a one-time payment."
                        : "Turn on auto-renewal to schedule the next charge for your current Premium expiry date. This requires a reusable card or Nigerian direct-debit authorization; bank transfer cannot be auto-renewed. Renew / Extend Premium remains a separate one-time payment."}
                  </p>
                  {managementError && <p className="ct-premium-management-error" role="alert">{managementError}</p>}
                </div>
              ) : publicMode || !hasPremium ? (
                <button className="ct-premium-explore" type="button" onClick={() => { setExtensionMode(false); setCheckoutOpen(true); }}>
                  <Sparkles size={17}/> Explore Premium
                </button>
              ) : null}
            </section>

            <section className="ct-settings-section">
              <div className="ct-settings-section-heading"><span className="ct-eyebrow">PREMIUM BENEFITS</span><p>See what your membership includes and which areas have expanded access with Premium.</p></div>
              <div className="ct-settings-group">
                {Object.entries(featureNames).map(([key, name]) => (
                  <div className="ct-settings-row" key={key}>
                    <span className="ct-settings-icon tone-teal"><ShieldCheck size={20}/></span>
                    <span className="ct-settings-row-copy"><strong>{name}</strong><small>{hasPremium ? "Included in your active Premium membership" : publicMode ? "Expanded access available with Premium" : `Free allowance: ${summary?.freeLimits[key] ?? 0}`}</small></span>
                    <span className="ct-premium-benefit-state">{hasPremium ? "Included" : "Premium"}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="ct-settings-section">
              <div className="ct-settings-section-heading"><span className="ct-eyebrow">PAYMENT SUMMARY</span><p>A quick overview of your recorded Premium payments.</p></div>
              <div className="ct-premium-summary-grid">
                <div><small>Total payment records</small><strong>{paymentCount}</strong></div>
                <div><small>Successful payments</small><strong>{successfulPaymentCount}</strong></div>
                <div><small>Total paid</small><strong>{publicMode ? money(paymentTotal, publicSummary?.payments.find((item) => item.status === "success")?.currency ?? "NGN") : `${paymentTotal} Pi`}</strong></div>
              </div>
            </section>

            <section className="ct-settings-section">
              <div className="ct-settings-section-heading"><span className="ct-eyebrow">PAYMENT HISTORY</span><p>Your recent payment records and their verification status.</p></div>
              <div className="ct-settings-group">
                {publicMode ? (
                  publicSummary?.payments.length ? publicSummary.payments.map((item) => (
                    <div className="ct-settings-row ct-premium-history-row" key={item.id}>
                      <span className="ct-settings-icon tone-gold"><CreditCard size={20}/></span>
                      <span className="ct-settings-row-copy"><strong>{money(item.amount_minor, item.currency)} · {item.plan_key === "premium_annual" ? "Annual Premium" : "Monthly Premium"}</strong><small>{dateLabel(item.created_at)}{item.paid_at ? ` · Paid ${dateLabel(item.paid_at)}` : ` · Reference ${item.reference}`}</small></span>
                      <span className={item.status === "success" ? "ct-premium-benefit-state verified" : "ct-premium-benefit-state"}>{titleCase(item.status)}</span>
                    </div>
                  )) : <p className="ct-premium-empty">No Premium payments have been recorded yet.</p>
                ) : (
                  summary?.payments.length ? summary.payments.map((item) => (
                    <div className="ct-settings-row ct-premium-history-row" key={item.id}>
                      <span className="ct-settings-icon tone-gold"><CreditCard size={20}/></span>
                      <span className="ct-settings-row-copy"><strong>{item.amount} {item.currency} · {item.planLabel}</strong><small>{dateLabel(item.createdAt)}{item.verifiedAt ? ` · Verified ${dateLabel(item.verifiedAt)}` : ""}</small></span>
                      <span className={item.status === "verified" ? "ct-premium-benefit-state verified" : "ct-premium-benefit-state"}>{titleCase(item.status)}</span>
                    </div>
                  )) : <p className="ct-premium-empty">No Premium payments have been recorded yet.</p>
                )}
              </div>
            </section>

            {hasPremium && <section className="ct-settings-section">
              <div className="ct-settings-section-heading"><span className="ct-eyebrow">MEMBERSHIP DETAILS</span><p>Your current Premium access period.</p></div>
              <div className="ct-settings-group">
                <div className="ct-settings-row"><span className="ct-settings-icon tone-violet"><CalendarDays size={20}/></span><span className="ct-settings-row-copy"><strong>{planLabel}</strong><small>{dateLabel(startsAt)} – {dateLabel(expiresAt)}</small></span><span className="ct-premium-benefit-state verified">{publicMode && publicActive?.cancel_at_period_end ? "Cancelled" : "Active"}</span></div>
              </div>
            </section>}

            <div className="ct-premium-refresh"><span><Clock3 size={15}/> Account details are loaded securely from your CybaKong account.</span><button type="button" onClick={() => void load(true)} disabled={refreshing}><RefreshCw size={15}/>{refreshing ? "Refreshing…" : "Refresh"}</button></div>
            <div className="ct-premium-footer-divider" aria-hidden="true" />
            <CybaKongFooterContent />
          </div>
        </div>
      </section>
      {publicMode && <PublicPremiumGate open={checkoutOpen} onClose={() => setCheckoutOpen(false)} returnTo="/pi/dashboard/premium" purchaseMode={extensionMode ? "extend" : "new"} message={extensionMode ? "Choose how much additional time you want to add. The selected period will begin after your current Premium expiry date, and this one-time payment will not create another recurring subscription." : "Choose a CybaKong Premium package to unlock expanded learning, simulations and security tools. Your existing progress and account records remain safe."} />}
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
        .ct-premium-checkout-note{margin:16px 0 0;padding:13px 15px;border:1px solid rgba(116,205,200,.25);border-radius:11px;background:rgba(83,198,189,.07);color:#bcd2d8;font-size:13px;line-height:1.6}
        .ct-premium-explore{display:flex;width:fit-content;align-items:center;justify-content:center;gap:8px;margin:16px auto 0;padding:12px 17px;border:1px solid rgba(112,224,209,.65);border-radius:11px;background:linear-gradient(100deg,#1b8585,#155b70);color:#fff;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.18)}
        .ct-premium-explore:disabled{opacity:.65;cursor:wait}.ct-premium-management-actions{margin-top:16px}.ct-premium-renewal-control{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 auto 14px;color:#d9e7ed;font-size:14px}.ct-premium-renewal-label{font-weight:600}.ct-premium-renewal-state{min-width:28px;font-size:11px;font-weight:700;letter-spacing:.06em;color:#9fb6c2}.ct-premium-switch{position:relative;display:inline-flex;width:46px;height:26px;flex:0 0 46px}.ct-premium-switch input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}.ct-premium-switch-track{position:absolute;inset:0;border-radius:99px;background:#536875;transition:background .2s;pointer-events:none}.ct-premium-switch-track:before{content:"";position:absolute;width:20px;height:20px;left:3px;top:3px;border-radius:50%;background:#fff;transition:transform .2s}.ct-premium-switch input:checked+.ct-premium-switch-track{background:#1b9b72}.ct-premium-switch input:checked+.ct-premium-switch-track:before{transform:translateX(20px)}.ct-premium-switch input:focus-visible+.ct-premium-switch-track{outline:2px solid #e5bd57;outline-offset:3px}.ct-premium-switch input:disabled{cursor:not-allowed}.ct-premium-switch input:disabled+.ct-premium-switch-track{opacity:.65}.ct-premium-management-actions .ct-premium-explore{margin:0 auto}.ct-premium-management-note,.ct-premium-management-error{max-width:620px;margin:10px auto 0!important;text-align:center;font-size:12px!important;line-height:1.55!important;color:#b8cbd4!important}.ct-premium-management-error{color:#ffb8b8!important}
        .ct-premium-extend{display:flex;align-items:center;justify-content:center;gap:8px;width:fit-content;margin:10px auto 0;padding:11px 16px;border:1px solid rgba(245,213,139,.58);border-radius:11px;background:rgba(245,213,139,.1);color:#f5d58b;font-size:13px;font-weight:900;cursor:pointer}
        .ct-premium-cancel-note{grid-column:1/-1;margin:0!important;font-size:12px!important}
        .ct-premium-benefit-state{font-size:11px;font-weight:800;color:#d8c18b;white-space:nowrap}.ct-premium-benefit-state.verified{color:#75d7b2}
        .ct-premium-empty{padding:16px;color:#aebfc8;font-size:13px}
        .ct-premium-summary-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
        .ct-premium-summary-grid>div{padding:15px;border:1px solid rgba(131,224,213,.18);border-radius:13px;background:rgba(255,255,255,.035);display:grid;gap:7px;min-width:0}
        .ct-premium-summary-grid small{font-size:11px;color:#aebfc8}.ct-premium-summary-grid strong{font-size:18px;color:#f3fbfb;overflow-wrap:anywhere}
        .ct-premium-error{padding:14px;border:1px solid #b86c6c;border-radius:12px;color:#ffd4d4;background:rgba(130,40,40,.14);font-size:13px}
        .ct-premium-error button{margin-left:12px;color:#f5d58b;background:none;border:0;text-decoration:underline}
        .ct-premium-refresh{display:flex;justify-content:space-between;align-items:center;gap:12px;color:#aebfc8;font-size:12px;margin:18px 0;flex-wrap:wrap}
        .ct-premium-refresh span,.ct-premium-refresh button{display:inline-flex;align-items:center;gap:7px}
        .ct-premium-refresh button{border:1px solid rgba(150,180,190,.3);border-radius:9px;padding:8px 11px;background:transparent;color:#d7e5e9}
        .ct-premium-refresh button:disabled{opacity:.5}
        @media(max-width:560px){.ct-premium-hero{padding:18px}.ct-premium-hero h2{font-size:22px}.ct-premium-summary-grid{grid-template-columns:1fr}}
      `}</style>
    </main>
  );
}
