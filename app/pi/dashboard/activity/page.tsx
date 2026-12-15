"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import { useRouter } from "next/navigation";
import {
  Activity, ArrowLeft, ArrowUpRight, Award, BookOpen, Building2, CheckCircle2,
  ChevronDown, Clock3, Filter, FlaskConical, LoaderCircle, RefreshCw, ShieldCheck, Swords, Target, UserRound, Zap,
} from "lucide-react";

type ActivityRecord = {
  id: string;
  activity_type: string;
  title: string;
  description: string | null;
  xp_earned: number;
  metadata?: Record<string, unknown> | null;
  created_at: string;
};

type ActivityCategory = "all" | "learning" | "simulations" | "adventure" | "personal_clinic" | "business_clinic" | "competitions" | "achievements" | "other";
const PAGE_SIZE = 25;

function categoryFor(type: string): Exclude<ActivityCategory, "all"> {
  const value = type.toLowerCase();
  if (value.includes("personal_clinic") || value.includes("personal_security") || value.includes("personal-assessment")) return "personal_clinic";
  if (value.includes("business_clinic") || value.includes("business_security") || value.includes("business-assessment")) return "business_clinic";
  if (value.includes("adventure") || value.includes("episode")) return "adventure";
  if (value.includes("competition") || value.includes("match")) return "competitions";
  if (value.includes("lesson") || value.includes("module") || value.includes("academy") || value.includes("learning")) return "learning";
  if (value.includes("challenge") || value.includes("simulation") || value.includes("flag")) return "simulations";
  if (value.includes("achievement") || value.includes("badge") || value.includes("award")) return "achievements";
  return "other";
}

function iconFor(type: string) {
  const category = categoryFor(type);
  if (category === "learning") return BookOpen;
  if (category === "simulations") return FlaskConical;
  if (category === "adventure") return Target;
  if (category === "personal_clinic") return UserRound;
  if (category === "business_clinic") return Building2;
  if (category === "competitions") return Swords;
  if (category === "achievements") return Award;
  return ShieldCheck;
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric", month: "long", year: "numeric",
  }).format(date);
}

function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-NG", {
    hour: "numeric", minute: "2-digit",
  }).format(date);
}

function dateKey(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "unknown";
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric", month: "2-digit", day: "2-digit",
  }).format(date);
}

export default function CyberTrustActivityPage() {
  const router = useRouter();
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [category, setCategory] = useState<ActivityCategory>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [summary, setSummary] = useState<{ total_xp: number; lessons_completed: number } | null>(null);

  const loadPage = useCallback(async (start: number, mode: "initial" | "more" | "refresh") => {
    if (mode === "more") setLoadingMore(true);
    else if (mode === "refresh") setRefreshing(true);
    else setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/pi/activity?limit=${PAGE_SIZE}&offset=${start}&category=${encodeURIComponent(category)}`, {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });
      const result = await response.json().catch(() => ({}));
      if (response.status === 401) {
        router.replace("/");
        return;
      }
      if (!response.ok) throw new Error(result.error || "Could not load your activity history.");
      const rows = Array.isArray(result.activities) ? result.activities as ActivityRecord[] : [];
      setActivities((current) => start === 0 ? rows : [...current, ...rows]);
      setTotal(Number(result.pagination?.total ?? rows.length));
      if (result.summary) setSummary({ total_xp: Number(result.summary.total_xp) || 0, lessons_completed: Number(result.summary.lessons_completed) || 0 });
      setOffset(start + rows.length);
      setHasMore(Boolean(result.pagination?.hasMore));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load your activity history.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, [router, category]);

  useEffect(() => { void loadPage(0, "initial"); }, [loadPage]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return activities.filter((item) => {
      const categoryMatches = category === "all" || categoryFor(item.activity_type) === category;
      const searchMatches = !query || [item.title, item.description, item.activity_type]
        .some((value) => value?.toLowerCase().includes(query));
      return categoryMatches && searchMatches;
    });
  }, [activities, category, search]);

  const grouped = useMemo(() => {
    const groups: { key: string; label: string; items: ActivityRecord[] }[] = [];
    const map = new Map<string, { key: string; label: string; items: ActivityRecord[] }>();
    for (const item of filtered) {
      const key = dateKey(item.created_at);
      let group = map.get(key);
      if (!group) {
        group = { key, label: key === "unknown" ? "Date unavailable" : formatDate(item.created_at), items: [] };
        map.set(key, group);
        groups.push(group);
      }
      group.items.push(item);
    }
    return groups;
  }, [filtered]);

  const earnedXp = summary?.total_xp ?? activities.reduce((sum, item) => sum + Math.max(0, Number(item.xp_earned) || 0), 0);
  const categories: { value: ActivityCategory; label: string }[] = [
    { value: "all", label: "All activity" },
    { value: "learning", label: "Learning" },
    { value: "simulations", label: "Simulation Lab" },
    { value: "adventure", label: "CybaKong Adventure" },
    { value: "personal_clinic", label: "Personal Clinic" },
    { value: "business_clinic", label: "Business Clinic" },
    { value: "competitions", label: "Competitions" },
    { value: "achievements", label: "Achievements" },
    { value: "other", label: "Other" },
  ];

  return (
    <main className="ct-dashboard-app ct-activity-page">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Activity history</strong></div>
          <Link href="/pi/dashboard/profile" className="ct-activity-topbar-link"><span>My profile</span><ArrowUpRight size={15}/></Link>
        </header>

        <div className="ct-dashboard-content ct-activity-content">
          <div
            className="ct-activity-glass-shell"
            style={{ position: "relative", isolation: "isolate", maxWidth: "1160px", margin: "0 auto", padding: "clamp(22px,4.5vw,52px)", border: "1px solid rgba(83,198,189,.27)", borderRadius: "24px", background: "radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%)", boxShadow: "0 22px 55px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.055)" }}
          >
          <Link href="/pi/dashboard/profile" className="ct-activity-back"><ArrowLeft size={16}/> Back to profile</Link>

          <section className="ct-activity-hero">
            <div className="ct-activity-hero-icon"><Activity size={25}/></div>
            <div>
              <span className="ct-eyebrow">YOUR CYBAKONG JOURNEY</span>
              <h1>Activity history</h1>
              <p>A complete timeline of your learning, simulations, Adventure missions, Security Clinic assessments and competitions across CybaKong.</p>
            </div>
          </section>

          <section className="ct-activity-summary" aria-label="Activity summary">
            <article><span className="ct-activity-summary-icon"><Activity size={18}/></span><div><strong>{total.toLocaleString()}</strong><small>RECORDED ACTIVITIES</small></div></article>
            <article><span className="ct-activity-summary-icon xp"><Zap size={18}/></span><div><strong>{earnedXp.toLocaleString()}</strong><small>TOTAL XP EARNED</small></div></article>
            <article><span className="ct-activity-summary-icon done"><CheckCircle2 size={18}/></span><div><strong>{summary?.lessons_completed ?? activities.filter((item) => categoryFor(item.activity_type) === "learning").length}</strong><small>LESSONS COMPLETED</small></div></article>
          </section>

          <section className="ct-activity-panel">
            <div className="ct-activity-panel-heading">
              <div><span className="ct-eyebrow">YOUR TIMELINE</span><h2>Every step counts</h2><p>Newest activity appears first.</p></div>
              <button type="button" className="ct-activity-refresh" onClick={() => void loadPage(0, "refresh")} disabled={loading || refreshing}>
                {refreshing ? <LoaderCircle size={16} className="ct-spin"/> : <RefreshCw size={16}/>} Refresh
              </button>
            </div>

            <div className="ct-activity-tools">
              <label className="ct-activity-search"><span className="sr-only">Search activity</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your activity…"/></label>
              <div className="ct-activity-filters" aria-label="Filter activity">
                <span><Filter size={14}/> Filter</span>
                {categories.map((item) => <button key={item.value} type="button" className={category === item.value ? "active" : ""} aria-pressed={category === item.value} onClick={() => setCategory(item.value)}>{item.label}</button>)}
              </div>
            </div>

            {error && <div className="ct-activity-error" role="alert"><p>{error}</p><button type="button" onClick={() => void loadPage(0, "refresh")}>Try again</button></div>}
            {loading ? <div className="ct-activity-loading"><LoaderCircle size={22} className="ct-spin"/><span>Loading your activity…</span></div> :
              grouped.length ? <div className="ct-activity-groups">
                {grouped.map((group) => <section className="ct-activity-day" key={group.key}>
                  <h3><Clock3 size={15}/>{group.label}<span>{group.items.length} {group.items.length === 1 ? "event" : "events"}</span></h3>
                  <div className="ct-activity-list ct-activity-full-list">
                    {group.items.map((item) => {
                      const Icon = iconFor(item.activity_type);
                      return <article className="ct-activity-item ct-activity-full-item" key={item.id}>
                        <span className={"ct-activity-dot " + categoryFor(item.activity_type)}><Icon size={16}/></span>
                        <div className="ct-activity-event-copy"><strong>{item.title}</strong><p>{item.description || item.activity_type.replaceAll("_", " ")}</p><small>{formatTime(item.created_at)} · {item.activity_type.replaceAll("_", " ")}</small></div>
                        {item.xp_earned > 0 && <b>+{item.xp_earned} XP</b>}
                      </article>;
                    })}
                  </div>
                </section>)}
              </div> : <div className="ct-activity-empty"><span><Activity size={25}/></span><strong>{search || category !== "all" ? "No matching activity" : "Your timeline is ready"}</strong><p>{search || category !== "all" ? "Try another search or choose a different filter." : "As you complete lessons, challenges and other activities, your history will appear here."}</p>{(search || category !== "all") && <button type="button" onClick={() => { setSearch(""); setCategory("all"); }}>Clear filters</button>}</div>
            }

            {!loading && !error && hasMore && <button type="button" className="ct-activity-load-more" onClick={() => void loadPage(offset, "more")} disabled={loadingMore}>
              {loadingMore ? <><LoaderCircle size={17} className="ct-spin"/> Loading more activity…</> : <>Load more activity <ChevronDown size={17}/></>}
            </button>}
            {!loading && !hasMore && activities.length > 0 && <p className="ct-activity-end-note">You're all caught up. You've reached the end of your recorded activity.</p>}
            {!loading && !error && activities.length > 0 && <p className="ct-activity-result-count">Showing {filtered.length} matching events from {activities.length.toLocaleString()} loaded records · {total.toLocaleString()} total</p>}
          </section>

          <div className="ct-activity-footer-divider" aria-hidden="true" style={{ width: "100%", height: "1px", margin: "72px 0 0", background: "rgba(207,225,239,.2)", boxShadow: "0 1px 0 rgba(255,255,255,.025)" }} />
          <CybaKongFooterContent />
          </div>
        </div>
      </section>
    </main>
  );
}
