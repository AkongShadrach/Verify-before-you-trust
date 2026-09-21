"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  FolderLock,
  GlobeLock,
  LockKeyhole,
  MessageCircle,
  Shield,
  ShieldCheck,
  Siren,
  Smartphone,
  Target,
  TrendingDown,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import { createClient } from "@/lib/browser-client";

type CategoryScore = {
  security_area: string;
  practical_category: string;
  scenarios_answered: number;
  correct_answers: number;
  score: number;
};

type SkillScore = {
  skill: string;
  scenarios_answered: number;
  correct_answers: number;
  score: number;
};

type Attempt = {
  id: string;
  score: number;
  completed_at: string;
};

type ScorePresentation = {
  status: string;
  color: string;
  background: string;
  border: string;
};

function getScorePresentation(score: number): ScorePresentation {
  if (score >= 80) {
    return { status: "Strong", color: "#2eae63", background: "#eef9f2", border: "#b9e0c8" };
  }
  if (score >= 60) {
    return { status: "Good", color: "#2eae63", background: "#f2faf5", border: "#b9e0c8" };
  }
  if (score >= 31) {
    return { status: "Needs attention", color: "#9a6700", background: "#fff9e8", border: "#ead39a" };
  }
  return { status: "Priority area", color: "#b42318", background: "#fff1f0", border: "#efb0aa" };
}

function healthLabel(score: number) {
  return getScorePresentation(score).status;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function humanizeSkill(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const categoryIcons = {
  "Account & Credential Protection": LockKeyhole,
  "Account Security": LockKeyhole,
  "Data & Recovery Security": FolderLock,
  "Malware & Device Safety": Smartphone,
  "Mobile & Device Safety": Smartphone,
  "Social Engineering & Impersonation": MessageCircle,
  "Phishing & Impersonation": MessageCircle,
  "Financial & Payment Safety": CreditCard,
  "Network & Browsing Safety": GlobeLock,
  "Privacy & Personal Data": Shield,
  "Crypto & Digital Asset Safety": WalletCards,
  "Digital Asset Security": WalletCards,
  "Incident Response & Readiness": Siren,
  "Identity Protection": BadgeCheck,
} as const;

function getCategoryIcon(category: string) {
  return categoryIcons[category as keyof typeof categoryIcons] ?? ShieldCheck;
}

export default function PracticalSecurityHealth() {
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [history, setHistory] = useState<Attempt[]>([]);
  const [categories, setCategories] = useState<CategoryScore[]>([]);
  const [skills, setSkills] = useState<SkillScore[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function load() {
      try {
        const { data, error: authError } = await supabase.auth.getUser();
        if (authError || !data.user) {
          if (mounted) {
            setSignedIn(false);
            setLoading(false);
          }
          return;
        }

        if (!mounted) return;
        setSignedIn(true);

        const { data: attempts, error: attemptsError } = await supabase
          .from("simulation_attempts")
          .select("id, score, completed_at")
          .eq("user_id", data.user.id)
          .not("completed_at", "is", null)
          .order("completed_at", { ascending: false })
          .limit(20);

        if (attemptsError) throw attemptsError;

        const completedAttempts = (attempts ?? []) as Attempt[];
        const latest = completedAttempts[0] ?? null;
        setHistory(completedAttempts);

        if (!latest) {
          setAttempt(null);
          setCategories([]);
          setSkills([]);
          setLoading(false);
          return;
        }

        const [categoryResult, skillResult] = await Promise.all([
          supabase
            .from("simulation_attempt_category_scores")
            .select("security_area, practical_category, scenarios_answered, correct_answers, score")
            .eq("attempt_id", latest.id),
          supabase
            .from("simulation_attempt_skill_scores")
            .select("skill, scenarios_answered, correct_answers, score")
            .eq("attempt_id", latest.id),
        ]);

        if (categoryResult.error) throw categoryResult.error;
        if (skillResult.error) throw skillResult.error;

        if (!mounted) return;
        setAttempt(latest);
        setCategories((categoryResult.data ?? []) as CategoryScore[]);
        setSkills((skillResult.data ?? []) as SkillScore[]);
      } catch (err) {
        console.error("Practical Security Health error:", err);
        if (mounted) {
          setError(err instanceof Error ? err.message : "We could not load your practical security health.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const weakestCategories = useMemo(() => [...categories].sort((a, b) => a.score - b.score).slice(0, 3), [categories]);
  const strongestCategories = useMemo(() => [...categories].sort((a, b) => b.score - a.score).slice(0, 3), [categories]);
  const practiceSkills = useMemo(() => [...skills].sort((a, b) => a.score - b.score).slice(0, 5), [skills]);
  const sortedCategories = useMemo(() => [...categories].sort((a, b) => a.score - b.score), [categories]);

  const previousAttempt = history.length > 1 ? history[1] : null;
  const progressDelta = attempt && previousAttempt ? attempt.score - previousAttempt.score : null;
  const progressLabel = progressDelta === null
    ? "Complete another simulation to start tracking your improvement."
    : progressDelta > 0
      ? `You improved by ${progressDelta} percentage point${progressDelta === 1 ? "" : "s"} since your previous simulation.`
      : progressDelta < 0
        ? `Your score is ${Math.abs(progressDelta)} percentage point${Math.abs(progressDelta) === 1 ? "" : "s"} lower than your previous simulation. Review the areas below and practice again.`
        : "Your score is unchanged from your previous simulation. Keep practicing to build consistency.";

  if (loading) {
    return <main><section className="section narrow"><div className="result">Loading your practical security health...</div></section></main>;
  }

  if (!signedIn) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">PRACTICAL SECURITY HEALTH</div><h1>Sign in to view your practical health.</h1><p>Your practical result is personal to your account and comes from completed security simulations.</p><div className="actions"><Link className="button primary" href="/login">Sign in</Link><Link className="button" href="/security-hub">Back to Security Hub</Link></div></div></section></main>;
  }

  if (error) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">PRACTICAL SECURITY HEALTH</div><h1>We could not load your result.</h1><p>{error}</p><Link className="button" href="/security-hub">Back to Security Hub</Link></div></section></main>;
  }

  if (!attempt) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">PRACTICAL SECURITY HEALTH</div><h1>See how you respond in real situations.</h1><p>You have not completed a security simulation yet. Complete the simulations to create your first practical security health result.</p><div className="actions"><Link className="button primary" href="/simulations">Start simulations</Link><Link className="button" href="/security-hub">Back to Security Hub</Link></div></div></section></main>;
  }

  const overallPresentation = getScorePresentation(attempt.score);

  return (
    <main>
      <section className="section hero">
        <div className="eyebrow">PRACTICAL SECURITY HEALTH</div>
        <h1>What you actually do.</h1>
        <p>Your practical health reflects how you responded to realistic security situations.</p>
      </section>

      <section className="section narrow">
        <div className="card" style={{ borderColor: overallPresentation.border, background: overallPresentation.background }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end" }}>
            <div>
              <small style={{ fontWeight: 800 }}>PRACTICAL SCORE</small>
              <div style={{ fontSize: "clamp(3rem, 9vw, 5rem)", lineHeight: 1, fontWeight: 800, marginTop: "0.5rem", color: overallPresentation.color }}>{attempt.score}%</div>
            </div>
            <div style={{ fontWeight: 800, color: overallPresentation.color }}>{overallPresentation.status}</div>
          </div>
          <div style={{ marginTop: "1.25rem", height: "0.75rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}><div style={{ width: `${Math.max(0, Math.min(100, attempt.score))}%`, height: "100%", background: overallPresentation.color, borderRadius: "999px" }} /></div>
          <p style={{ marginTop: "0.8rem", color: "#5f6f78" }}>Latest completed simulation: {formatDate(attempt.completed_at)}</p>
        </div>

        {history.length > 0 && (
          <section style={{ marginTop: "1rem" }}>
            <div className="card" style={{ borderColor: "#ead39a" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                {progressDelta !== null && progressDelta > 0 ? <TrendingUp size={22} color="#2eae63" aria-hidden="true" /> : progressDelta !== null && progressDelta < 0 ? <TrendingDown size={22} color="#b42318" aria-hidden="true" /> : <Target size={22} color="var(--gold)" aria-hidden="true" />}
                <div>
                  <div className="eyebrow">SIMULATION PROGRESS</div>
                  <h2 style={{ margin: 0 }}>Your progress history</h2>
                </div>
              </div>
              <p style={{ marginTop: "0.7rem", color: "#5f6f78" }}>{progressLabel}</p>

              {history.length > 1 && (
                <div style={{ display: "grid", gap: "0.6rem", marginTop: "1rem" }}>
                  {history.map((item, index) => {
                    const presentation = getScorePresentation(item.score);
                    const prior = history[index + 1];
                    const delta = prior ? item.score - prior.score : null;
                    return (
                      <div key={item.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto auto", gap: "0.75rem", alignItems: "center", padding: "0.7rem 0", borderTop: index === 0 ? "1px solid var(--line)" : "1px solid var(--line)" }}>
                        <div style={{ minWidth: 0 }}>
                          <small style={{ color: "#5f6f78" }}>{formatDate(item.completed_at)}{index === 0 ? " · Latest" : ""}</small>
                          <strong style={{ display: "block", color: presentation.color }}>{presentation.status}</strong>
                        </div>
                        <strong style={{ color: presentation.color, fontSize: "1.1rem", whiteSpace: "nowrap" }}>{item.score}/100</strong>
                        {delta !== null ? <span style={{ color: delta > 0 ? "#2eae63" : delta < 0 ? "#b42318" : "#5f6f78", fontWeight: 800, whiteSpace: "nowrap" }}>{delta > 0 ? `+${delta}` : delta}</span> : <span style={{ color: "#5f6f78", fontSize: "0.85rem" }}>First</span>}
                      </div>
                    );
                  })}
                </div>
              )}
              {history.length === 1 && <p style={{ marginTop: "0.8rem", marginBottom: 0, fontSize: "0.92rem", color: "#5f6f78" }}>This is your first completed simulation. Your next result will appear here so you can see whether your score is improving.</p>}
            </div>
          </section>
        )}

        {sortedCategories.length > 0 && (
          <section style={{ marginTop: "1rem" }}>
            <div className="eyebrow">PRACTICAL SKILL AREAS</div>
            <h2>How you performed</h2>
            <div style={{ display: "grid", gap: "0.75rem", marginTop: "1rem" }}>
              {sortedCategories.map((item) => {
                const presentation = getScorePresentation(item.score);
                const Icon = getCategoryIcon(item.security_area);
                return <div key={item.practical_category} className="card" style={{ padding: "1rem", borderColor: presentation.border, background: presentation.background }}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}><div style={{ display: "flex", alignItems: "center", gap: "0.55rem", minWidth: 0 }}><Icon size={19} strokeWidth={2} color={presentation.color} aria-hidden="true" /><strong style={{ color: "var(--blue2)" }}>{item.security_area}</strong></div><strong style={{ color: presentation.color, flexShrink: 0 }}>{item.score}%</strong></div><small>{item.correct_answers}/{item.scenarios_answered} correct · {healthLabel(item.score)}</small><div style={{ marginTop: "0.6rem", height: "0.45rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}><div style={{ width: `${Math.max(0, Math.min(100, item.score))}%`, height: "100%", background: presentation.color, borderRadius: "999px" }} /></div></div>;
              })}
            </div>
          </section>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
          <div className="card"><strong style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--blue2)" }}><Award size={19} aria-hidden="true" /> Strongest areas</strong>{strongestCategories.length ? <ul style={{ marginTop: "0.65rem" }}>{strongestCategories.map((item) => <li key={item.security_area}>{item.security_area} — {item.score}%</li>)}</ul> : <p>Complete more scenarios to identify your strongest areas.</p>}</div>
          <div className="card"><strong style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--blue2)" }}><Target size={19} aria-hidden="true" /> Practice next</strong>{weakestCategories.length ? <ul style={{ marginTop: "0.65rem" }}>{weakestCategories.map((item) => <li key={item.practical_category}>{item.practical_category} — {item.score}%</li>)}</ul> : <p>Complete more scenarios to identify practice areas.</p>}</div>
        </div>

        {practiceSkills.length > 0 && <div className="card" style={{ marginTop: "1rem" }}><strong style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--blue2)" }}><ShieldCheck size={19} aria-hidden="true" /> Skills to strengthen</strong><div style={{ display: "grid", gap: "0.55rem", marginTop: "0.75rem" }}>{practiceSkills.map((item) => { const presentation = getScorePresentation(item.score); return <div key={item.skill}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}><span>{humanizeSkill(item.skill)}</span><strong style={{ color: presentation.color }}>{item.score}%</strong></div><div style={{ marginTop: "0.35rem", height: "0.35rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}><div style={{ width: `${Math.max(0, Math.min(100, item.score))}%`, height: "100%", background: presentation.color, borderRadius: "999px" }} /></div></div>; })}</div></div>}

        <div className="actions" style={{ marginTop: "1.25rem" }}><Link className="button primary" href="/simulations">Practice again</Link><Link className="button secondary" href="/security-hub">Back to Security Hub</Link></div>
        <p style={{ textAlign: "center", fontWeight: 800, marginTop: "1.5rem" }}>VERIFY BEFORE YOU TRUST.</p>
      </section>
    </main>
  );
}
