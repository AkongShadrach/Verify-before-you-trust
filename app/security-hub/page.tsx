"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/browser-client";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Brain,
  ChevronDown,
  CreditCard,
  FlaskConical,
  FolderLock,
  GlobeLock,
  LockKeyhole,
  MessageCircle,
  SearchCheck,
  Settings,
  Shield,
  ShieldCheck,
  Siren,
  Smartphone,
  Target,
  WalletCards,
} from "lucide-react";

type Area = { id: string; name: string; sort_order: number | null };
type AssessmentAnswer = { question_id: string; answer: string };
type AssessmentQuestion = { id: string; security_area_id: string | null };
type AreaScore = { area: Area; assessment: number | null; practical: number | null };

const MASTER_AREA_NAMES = [
  "Account Security",
  "Device & Mobile Security",
  "Scam, Phishing & Social Engineering",
  "Financial & Payment Security",
  "Privacy & Personal Data",
  "Network & Internet Security",
  "Crypto & Digital Asset Security",
  "Identity Protection",
  "Incident Response & Recovery",
  "Business & Organization Security",
];

const areaIcons: Record<string, typeof LockKeyhole> = {
  "Account Security": LockKeyhole,
  "Device & Mobile Security": Smartphone,
  "Scam, Phishing & Social Engineering": MessageCircle,
  "Financial & Payment Security": CreditCard,
  "Privacy & Personal Data": Shield,
  "Network & Internet Security": GlobeLock,
  "Crypto & Digital Asset Security": WalletCards,
  "Identity Protection": BadgeCheck,
  "Incident Response & Recovery": Siren,
  "Business & Organization Security": FolderLock,
};

function scoreAnswer(answer: string): number | null {
  const value = answer.trim().toLowerCase();
  if (["yes", "safe", "correct", "true"].includes(value)) return 100;
  if (["no", "unsafe", "incorrect", "false", "no / not sure", "not sure", "not_sure", "unsure", "maybe", "uncertain"].includes(value)) return 0;
  return null;
}

function scoreStatus(score: number | null) {
  if (score === null) return "Not assessed";
  if (score >= 80) return "Strong";
  if (score >= 60) return "Good";
  if (score >= 31) return "Needs attention";
  return "Priority area";
}

function scorePresentation(score: number | null) {
  if (score === null) return { color: "#66757d", background: "#f4f7f8", border: "#d9e2e7" };
  if (score >= 80) return { color: "#177245", background: "#edf8f1", border: "#a9d9bc" };
  if (score >= 60) return { color: "#2563a6", background: "#eef5fb", border: "#b9d4ea" };
  if (score >= 31) return { color: "#9a6700", background: "#fff7e6", border: "#ead39a" };
  return { color: "#b42318", background: "#fff0ef", border: "#efb4ae" };
}

function recommendedAction(assessment: number | null, practical: number | null) {
  const lowest = assessment !== null && practical !== null ? Math.min(assessment, practical) : assessment ?? practical;
  if (lowest === null) return "Complete an assessment or simulation to create a security baseline for this area.";
  if (lowest >= 80) return "Keep this area strong and review it periodically.";
  if (lowest >= 60) return "Review the guidance for this area and strengthen any weaker habits.";
  if (lowest >= 31) return "Work through the relevant Knowledge Center guidance and practice scenarios.";
  return "Prioritize this area now. Review the relevant guidance and practice before taking risky actions.";
}

const healthViews = [
  { icon: Brain, title: "Assessment Health", description: "View your Security Health Check score, category breakdown, improvement areas and assessment progress.", href: "/security-hub/assessment", label: "View Assessment Health" },
  { icon: Target, title: "Practical Security Health", description: "View how you responded to realistic security situations involving scams, payments, accounts, devices and more.", href: "/security-hub/practical", label: "View Practical Health" },
];

const tools = [
  { icon: LockKeyhole, title: "Secure Your Accounts", description: "Protect your banking, crypto, social media, email, password managers, cloud storage and other important accounts.", href: "/secure-accounts", label: "Secure my accounts", featured: true },
  { icon: ShieldCheck, title: "Knowledge", description: "Build your understanding of cybersecurity through practical, easy-to-follow guidance.", href: "/knowledge", label: "Explore knowledge" },
  { icon: ShieldCheck, title: "Security Health Check", description: "Review your security habits and get a practical snapshot of areas that may need attention.", href: "/assessment", label: "Check my security" },
  { icon: SearchCheck, title: "Analyze a Suspicious Message", description: "Paste a suspicious message and check for pressure, credential requests, impersonation and other warning signs.", href: "/analyzer", label: "Analyze message" },
  { icon: FlaskConical, title: "Practice Security Simulations", description: "Train with realistic situations involving payments, fake bank representatives, screenshots and crypto requests.", href: "/simulations", label: "Start simulation" },
  { icon: Siren, title: "Security Emergency", description: "Something already happened? Follow a structured response path to preserve evidence, secure accounts and recover safely.", href: "/emergency", label: "Get emergency guidance" },
  { icon: Bot, title: "Verify Security Assistant", description: "Not sure which tool to use? Start here and follow a structured path based on what happened.", href: "/assistant", label: "Open assistant" },
  { icon: MessageCircle, title: "Get Human Assistance", description: "For situations that need context, review or professional assistance, send a consultation request.", href: "/consultancy", label: "Request assistance" },
  { icon: Settings, title: "Settings", description: "Manage your profile, appearance, account, security, notifications and privacy preferences.", href: "/security-hub/settings", label: "Open settings" },
];

const incident = { icon: Siren, title: "Incidents", status: "No saved incidents yet", description: "Your security incident records will appear here when the incident-tracking system is connected.", href: "/emergency", label: "Emergency guidance" };

const exploreLinks = [
  { title: "Learning", href: "/learn" },
  { title: "Verify This", href: "/verify" },
  { title: "Scam Analyzer", href: "/analyzer" },
  { title: "Simulations", href: "/simulations" },
  { title: "Security Emergency", href: "/emergency" },
  { title: "Security Health", href: "/security-hub/assessment" },
  { title: "Practical Security Health", href: "/security-hub/practical" },
  { title: "Knowledge Center", href: "/knowledge" },
  { title: "Secure Your Accounts", href: "/secure-accounts" },
  { title: "Settings", href: "/security-hub/settings" },
  { title: "Tools", href: "/tools" },
  { title: "Get Help", href: "/consultancy" },
];

export default function SecurityHub() {
  const [signedIn, setSignedIn] = useState(false);
  const [healthLoading, setHealthLoading] = useState(true);
  const [areaScores, setAreaScores] = useState<AreaScore[]>([]);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function loadHealth() {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error || !data.user) {
          if (mounted) { setSignedIn(false); setHealthLoading(false); }
          return;
        }
        if (!mounted) return;
        setSignedIn(true);

        const [{ data: areas, error: areasError }, { data: assessments, error: assessmentError }, { data: attempts, error: attemptsError }] = await Promise.all([
          supabase.from("security_areas").select("id, name, sort_order").eq("active", true).order("sort_order"),
          supabase
            .from("security_assessments")
            .select("id, score, created_at, assessment_scope, security_area_id")
            .eq("user_id", data.user.id)
            .order("created_at", { ascending: false })
            .limit(100),
          supabase
            .from("simulation_attempts")
            .select("id")
            .eq("user_id", data.user.id)
            .not("completed_at", "is", null)
            .order("completed_at", { ascending: false })
            .limit(1),
        ]);
        if (areasError) throw areasError;
        if (assessmentError) throw assessmentError;
        if (attemptsError) throw attemptsError;

        // Keep every active master security area visible in the Hub.
        // Results are filled independently below; a new focused assessment
        // must never reduce the area list to only the latest assessment.
        const orderedAreas = (areas ?? [])
          .filter((area) => MASTER_AREA_NAMES.includes(area.name))
          .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)) as Area[];
        const latestAttemptId = attempts?.[0]?.id ?? null;

        /*
         * Build the current assessment picture from every saved assessment.
         * Each assessment contributes only to the security areas represented
         * by its own answers. We then keep the newest calculated result for
         * each area. This makes focused assessments additive rather than
         * replacing the rest of the user's security profile.
         */
        const assessmentScores = new Map<string, number>();
        const areaAssessmentDates = new Map<string, string>();

        const assessmentRows = (assessments ?? []) as Array<{
          id: string;
          score: number | null;
          created_at: string;
          assessment_scope: string | null;
          security_area_id: string | null;
        }>;

        const assessmentIds = assessmentRows.map((assessment) => assessment.id);

        if (assessmentIds.length) {
          const { data: answers, error: answerError } = await supabase
            .from("assessment_answers")
            .select("assessment_id, question_id, answer")
            .in("assessment_id", assessmentIds);
          if (answerError) throw answerError;

          const questionIds = ((answers ?? []) as Array<{
            question_id: string;
          }>)
            .map((row) => row.question_id)
            .filter(Boolean);

          if (questionIds.length) {
            const { data: questions, error: questionError } = await supabase
              .from("security_assessment_questions")
              .select("id, security_area_id")
              .in("id", questionIds);
            if (questionError) throw questionError;

            const questionMap = new Map(
              ((questions ?? []) as AssessmentQuestion[]).map((question) => [
                question.id,
                question.security_area_id,
              ]),
            );

            const answersByAssessment = new Map<
              string,
              Array<{ question_id: string; answer: string }>
            >();

            for (const row of (answers ?? []) as Array<{
              assessment_id: string;
              question_id: string;
              answer: string;
            }>) {
              const rows = answersByAssessment.get(row.assessment_id) ?? [];
              rows.push({
                question_id: row.question_id,
                answer: row.answer,
              });
              answersByAssessment.set(row.assessment_id, rows);
            }

            for (const assessment of assessmentRows) {
              const rows = answersByAssessment.get(assessment.id) ?? [];
              const scoresByArea = new Map<string, number[]>();

              for (const row of rows) {
                const areaId = questionMap.get(row.question_id);
                const score = scoreAnswer(String(row.answer ?? ""));
                if (!areaId || score === null) continue;

                const values = scoresByArea.get(areaId) ?? [];
                values.push(score);
                scoresByArea.set(areaId, values);
              }

              for (const [areaId, values] of scoresByArea) {
                if (!values.length) continue;

                const calculatedScore = Math.round(
                  values.reduce((sum, value) => sum + value, 0) / values.length,
                );

                const existingDate = areaAssessmentDates.get(areaId);
                if (!existingDate || assessment.created_at > existingDate) {
                  assessmentScores.set(areaId, calculatedScore);
                  areaAssessmentDates.set(areaId, assessment.created_at);
                }
              }
            }
          }
        }

        const practicalScores = new Map<string, number>();
        if (latestAttemptId) {
          const { data: practicalRows, error: practicalError } = await supabase.from("simulation_attempt_category_scores").select("security_area, score").eq("attempt_id", latestAttemptId);
          if (practicalError) throw practicalError;
          const areaIdByName = new Map(orderedAreas.map((area) => [area.name, area.id]));
          for (const row of practicalRows ?? []) {
            const areaId = areaIdByName.get(row.security_area);
            if (areaId && typeof row.score === "number") practicalScores.set(areaId, row.score);
          }
        }

        if (mounted) setAreaScores(orderedAreas.map((area) => ({ area, assessment: assessmentScores.get(area.id) ?? null, practical: practicalScores.get(area.id) ?? null })));
      } catch (error) {
        console.error("Security Hub health error:", error);
      } finally {
        if (mounted) setHealthLoading(false);
      }
    }

    void loadHealth();
    return () => { mounted = false; };
  }, []);

  const assessedCount = useMemo(() => areaScores.filter((item) => item.assessment !== null || item.practical !== null).length, [areaScores]);

  return (
    <main id="security-hub-top">
      <section className="section hero" style={{ paddingTop: "2.5rem", paddingBottom: "1.25rem" }}>
        <div className="eyebrow">SECURITY HUB</div>
        <h1>Your Security Hub.</h1>
        <p>Your personal security command centre. Access your security health, practical tools, guidance, simulations, emergency support and more.</p>
      </section>

      <section className="section" style={{ paddingTop: "0.5rem" }}>
        <div className="section-heading"><div><div className="eyebrow">SECURITY HEALTH</div><h2>Your security results</h2><p>The Security Hub keeps your latest result for each security area. A focused assessment updates only that area, while your other area results remain available until you reassess them. Dedicated result pages remain available for deeper detail.</p></div></div>
        {healthLoading ? <div className="card security-health-loading">Loading your latest security health...</div> : !signedIn ? <div className="card security-health-loading"><strong>Sign in to see your personal security picture.</strong><p>Your area results are private to your account.</p><Link className="button primary" href="/login">Sign in</Link></div> : <>
          <div className="security-health-summary">
            <strong>{assessedCount} of {areaScores.length || 10} security areas have results</strong>
            <span>Each area keeps its latest result independently. A focused assessment updates only that area.</span>
          </div>
          <div className="security-area-grid">
            {areaScores.map((item) => {
              const Icon = areaIcons[item.area.name] ?? Shield;
              const assessmentPresentation = scorePresentation(item.assessment);
              const practicalPresentation = scorePresentation(item.practical);
              return <div key={item.area.id} className="card security-area-card">
                <div className="security-area-heading"><span className="security-area-icon"><Icon size={21} strokeWidth={1.9} aria-hidden="true" /></span><div><strong>{item.area.name}</strong><small>{item.assessment !== null || item.practical !== null ? "Latest results" : "Not assessed yet"}</small></div></div>
                <div className="security-area-scores">
                  <div className="security-score-box" style={{ background: assessmentPresentation.background, borderColor: assessmentPresentation.border }}><span>Assessment</span><strong style={{ color: assessmentPresentation.color }}>{item.assessment === null ? "—" : `${item.assessment}%`}</strong><small style={{ color: assessmentPresentation.color }}>{scoreStatus(item.assessment)}</small></div>
                  <div className="security-score-box" style={{ background: practicalPresentation.background, borderColor: practicalPresentation.border }}><span>Practical</span><strong style={{ color: practicalPresentation.color }}>{item.practical === null ? "—" : `${item.practical}%`}</strong><small style={{ color: practicalPresentation.color }}>{scoreStatus(item.practical)}</small></div>
                </div>
                <p className="security-area-action"><strong>Recommended action:</strong> {recommendedAction(item.assessment, item.practical)}</p>
              </div>;
            })}
          </div>
          <div
            role="navigation"
            aria-label="Security Hub actions"
            style={{
              marginTop: "1rem",
              display: "grid",
              gridTemplateColumns: "1.35fr 1fr 1fr 1fr",
              alignItems: "stretch",
              gap: 0,
              padding: "0.3rem",
              background: "#eef4f6",
              border: "1px solid #d9e2e7",
              borderRadius: "0.75rem",
              overflow: "hidden",
            }}
          >
            <Link
              href="/assessment"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "2.7rem",
                padding: "0.6rem 0.8rem",
                borderRadius: "0.55rem",
                textDecoration: "none",
                fontWeight: 800,
                color: "#fff",
                background: "#0b4f71",
                whiteSpace: "nowrap",
              }}
            >
              Take / retake assessment
            </Link>
            <Link
              href="/simulations"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "2.7rem",
                padding: "0.6rem 0.8rem",
                textDecoration: "none",
                fontWeight: 800,
                color: "#0b4f71",
                background: "#ffffff",
                boxShadow: "0 2px 8px rgba(11, 79, 113, 0.08)",
                borderRadius: "0.55rem",
                whiteSpace: "nowrap",
              }}
            >
              Practice simulations
            </Link>
            <Link
              href="/security-hub/assessment"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "2.7rem",
                padding: "0.6rem 0.8rem",
                textDecoration: "none",
                fontWeight: 800,
                color: "#0b4f71",
                background: "transparent",
                whiteSpace: "nowrap",
              }}
            >
              Assessment details
            </Link>
            <Link
              href="/security-hub/practical"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "2.7rem",
                padding: "0.6rem 0.8rem",
                textDecoration: "none",
                fontWeight: 800,
                color: "#0b4f71",
                background: "transparent",
                whiteSpace: "nowrap",
              }}
            >
              Practical details
            </Link>
          </div>
        </>}
      </section>

      <section className="section" style={{ paddingTop: "0.75rem" }}>
        <div className="section-heading"><div><div className="eyebrow">INCIDENT TRACKING</div><h2>Track your security incidents below.</h2><p>Security incident records will appear here as the incident-tracking system is finalized and connected to your Security Hub.</p></div></div>
        <Link className="card" href={incident.href} style={{ display: "block", borderTop: "4px solid #0b4f71", textDecoration: "none", color: "inherit" }}>
          <div style={{ width: "3rem", height: "3rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0.7rem", background: "#eef7f8", color: "#0b4f71", marginBottom: "1rem" }}><incident.icon size={25} strokeWidth={1.8} aria-hidden="true" /></div>
          <h3>{incident.title}</h3><strong style={{ display: "block", marginBottom: "0.75rem", color: "#0b4f71" }}>{incident.status}</strong><p>{incident.description}</p><span className="button">{incident.label} →</span>
        </Link>
      </section>

      <section className="section"><div className="card" style={{ borderTop: "4px solid #0b4f71", background: "#f8fbfc" }}><div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}><div style={{ width: "3.5rem", height: "3.5rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0.8rem", background: "#eef7f8", color: "#0b4f71", flexShrink: 0 }}><LockKeyhole size={29} strokeWidth={1.8} aria-hidden="true" /></div><div style={{ flex: 1, minWidth: "240px" }}><div className="eyebrow">PROTECT WHAT MATTERS</div><h2 style={{ marginTop: "0.35rem" }}>Secure Your Accounts</h2><p>Work through practical, step-by-step security guidance for the accounts and services you use every day — including banking, crypto and Web3, password managers and cloud storage.</p><div className="actions"><Link className="button primary" href="/secure-accounts">Secure my accounts →</Link></div></div></div></div></section>

      <section className="section"><div className="section-heading"><div><div className="eyebrow">START HERE</div><h2>What do you need right now?</h2><p>Choose the tool that best matches what you are trying to understand, prevent or resolve.</p></div></div><div className="grid">{tools.map((tool) => { const Icon = tool.icon; return <Link className="card security-tool-card" href={tool.href} key={tool.href} style={{ position: "relative", borderTop: tool.featured ? "4px solid #0b4f71" : undefined, textDecoration: "none", color: "inherit" }}>{tool.featured && <div style={{ position: "absolute", top: "0.9rem", right: "0.9rem", padding: "0.3rem 0.55rem", borderRadius: "999px", background: "#eef7f8", color: "#0b4f71", border: "1px solid #b9dfe3", fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.04em" }}>START HERE</div>}<div style={{ width: "3rem", height: "3rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0.7rem", background: tool.featured ? "#eef7f8" : "#f4f7f8", color: "#0b4f71", marginBottom: "1rem" }}><Icon size={25} strokeWidth={1.8} aria-hidden="true" /></div><h3>{tool.title}</h3><p>{tool.description}</p><span className="button">{tool.label} →</span></Link>; })}</div></section>

      <section className="section two"><div className="card"><div className="eyebrow">A SIMPLE RULE</div><h2>Pause before you act.</h2><p>When something feels urgent, unusual or confusing, stop and verify before sending money, sharing information, entering credentials or approving a request.</p><strong>VERIFY BEFORE YOU TRUST.</strong></div><div className="card"><div className="eyebrow">NEED MORE HELP?</div><h2>Use the right level of support.</h2><p>Start with the self-service tools when you can. If something has already gone wrong or the situation needs human review, use the emergency or consultancy options.</p><div className="actions"><Link className="button" href="/emergency">Emergency help</Link><Link className="button primary" href="/consultancy">Human assistance</Link></div></div></section>

      <section className="section" style={{ paddingTop: "0.5rem" }}><details className="security-explore"><summary><span>Explore the Platform</span><ChevronDown size={20} strokeWidth={2} aria-hidden="true" /></summary><div className="security-explore-menu">{exploreLinks.map((item) => <Link key={item.href} href={item.href} className="security-explore-link"><span>{item.title}</span><span aria-hidden="true">→</span></Link>)}</div></details></section>

      <style>{`
        .security-health-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1rem; }
        .security-health-card { display:block; text-decoration:none; color:inherit; border-top:4px solid var(--gold); transition:transform 160ms ease,box-shadow 160ms ease; }
        .security-health-card:hover,.security-tool-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-md); }
        .security-health-title { display:flex; align-items:center; gap:.7rem; color:var(--blue2); font-weight:850; }
        .security-health-card p { margin:.8rem 0 1rem; color:var(--muted); }
        .security-health-loading { border-top:4px solid var(--gold); }
        .security-health-summary { display:flex; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin:1rem 0; padding:.8rem 1rem; border:1px solid #d9e2e7; border-radius:.65rem; background:#f8fbfc; color:#5f6f78; }
        .security-health-summary strong { color:var(--blue2); }
        .security-area-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1rem; }
        .security-area-card { border-top:3px solid #d9e2e7; }
        .security-area-heading { display:flex; align-items:center; gap:.7rem; }
        .security-area-heading strong { display:block; color:var(--blue2); }
        .security-area-heading small { display:block; margin-top:.18rem; color:#66757d; }
        .security-area-icon { width:2.5rem; height:2.5rem; display:flex; align-items:center; justify-content:center; border-radius:.6rem; background:#eef7f8; color:#0b4f71; flex-shrink:0; }
        .security-area-scores { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.65rem; margin-top:1rem; }
        .security-score-box { border:1px solid; border-radius:.55rem; padding:.7rem; }
        .security-score-box span,.security-score-box small { display:block; font-weight:750; }
        .security-score-box span { color:#5f6f78; font-size:.78rem; }
        .security-score-box strong { display:block; font-size:1.45rem; line-height:1.1; margin:.3rem 0; }
        .security-score-box small { font-size:.78rem; }
        .security-area-action { margin:.85rem 0 0; color:#5f6f78; font-size:.9rem; }
        .security-health-link { display:inline-flex; align-items:center; gap:.4rem; font-weight:850; color:var(--blue2); }
        .security-explore { border-radius:.75rem; overflow:hidden; }
        .security-explore>summary { display:flex; align-items:center; justify-content:space-between; gap:1rem; cursor:pointer; list-style:none; padding:.9rem 1.1rem; background:#0b4f71; color:#fff; font-weight:800; border-radius:.75rem; }
        .security-explore>summary::-webkit-details-marker { display:none; }
        .security-explore>summary:hover { background:#083d58; }
        .security-explore-menu { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.6rem; padding:.8rem; background:#fff; border:1px solid #d9e2e7; border-top:0; border-radius:0 0 .75rem .75rem; }
        .security-explore-link { display:flex; align-items:center; justify-content:space-between; gap:.75rem; min-height:3rem; padding:.75rem .85rem; border:1px solid #d9e2e7; border-radius:.55rem; background:#f8fbfc; color:#123247; text-decoration:none; font-weight:700; }
        .security-explore-link:hover { border-color:#0b4f71; background:#eef7fb; }
        @media(max-width:700px){ .security-health-grid,.security-area-grid,.security-explore-menu{grid-template-columns:1fr;} .security-area-scores{grid-template-columns:1fr;} }
      `}</style>
    </main>
  );
}
