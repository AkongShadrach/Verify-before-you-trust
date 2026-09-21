"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  CreditCard,
  FolderLock,
  GlobeLock,
  LockKeyhole,
  MessageCircle,
  Shield,
  Smartphone,
  WalletCards,
  Siren,
} from "lucide-react";
import { createClient } from "@/lib/browser-client";

type Assessment = {
  id: string;
  score: number;
  risk_level: string;
  created_at: string;
};

type AnswerRow = { question_id: string; answer: string };
type QuestionRow = { id: string; slug: string; sort_order: number | null };

type CategoryDefinition = {
  title: string;
  icon: typeof LockKeyhole;
  sortOrders: number[];
  advice: string;
  nextStep: string;
};

type CategoryResult = CategoryDefinition & {
  score: number | null;
  status: string;
  answeredCount: number;
};

const categories: CategoryDefinition[] = [
  { title: "Account Security", icon: LockKeyhole, sortOrders: [1, 2, 4, 13], advice: "Strengthen the accounts that matter most with unique passwords, MFA and careful credential handling.", nextStep: "Review your most important accounts and strengthen unique passwords, MFA and OTP protection." },
  { title: "Incident Response & Recovery", icon: Siren, sortOrders: [3, 14, 20], advice: "Prepare for loss of access with secure recovery methods and reliable backups.", nextStep: "Check that your important accounts have current recovery methods and that important files are backed up." },
  { title: "Device & Mobile Security", icon: Smartphone, sortOrders: [5, 6, 7, 19], advice: "Keep devices updated, locked and protected from untrusted applications and files.", nextStep: "Install current updates, use a strong screen lock and avoid untrusted apps or downloads." },
  { title: "Scam, Phishing & Social Engineering", icon: MessageCircle, sortOrders: [8, 9, 10], advice: "Pause under pressure and independently verify links, identities and unusual requests.", nextStep: "Before responding to an urgent request, stop and verify the sender through an independent channel." },
  { title: "Financial & Payment Security", icon: CreditCard, sortOrders: [11, 12], advice: "Verify the recipient, amount and purpose before approving payments or transfers.", nextStep: "Check the recipient and final amount yourself before authorizing your next payment or transfer." },
  { title: "Network & Internet Security", icon: GlobeLock, sortOrders: [15], advice: "Use trusted connections and verify websites before entering credentials or sensitive information.", nextStep: "Prefer trusted networks for sensitive activity and verify website addresses before signing in." },
  { title: "Privacy & Personal Data", icon: Shield, sortOrders: [16, 21], advice: "Reduce unnecessary exposure of personal information and review app and account permissions.", nextStep: "Review your privacy settings, app permissions and the personal information visible publicly." },
  { title: "Crypto & Digital Asset Security", icon: WalletCards, sortOrders: [17, 18], advice: "Protect recovery phrases and private keys and verify every network, address and amount before signing.", nextStep: "If you use crypto, protect your recovery secrets and verify every transaction before signing." },
  { title: "Business & Organization Security", icon: FolderLock, sortOrders: [], advice: "Know how to secure an affected account or device, preserve evidence and recover safely.", nextStep: "Learn the first steps for securing an affected account and preserving useful evidence." },
  { title: "Identity Protection", icon: BadgeCheck, sortOrders: [22], advice: "Verify who is requesting sensitive identity information and why before sharing it.", nextStep: "Verify the requester, purpose and legitimate channel before sending sensitive identity information." },
];

function scoreAnswer(answer: string): number | null {
  const value = answer.trim().toLowerCase();
  if (["yes", "safe", "correct", "true"].includes(value)) return 100;
  if (["no", "unsafe", "incorrect", "false", "no / not sure", "not sure", "not_sure", "unsure", "maybe", "uncertain"].includes(value)) return 0;
  return null;
}

function statusFor(score: number) {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Good";
  if (score >= 31) return "Needs attention";
  return "Priority area";
}

function presentationFor(score: number) {
  if (score >= 80) return { color: "#177245", background: "#edf8f1", border: "#a9d9bc" };
  if (score >= 60) return { color: "#2563a6", background: "#eef5fb", border: "#b9d4ea" };
  if (score >= 31) return { color: "#9a6700", background: "#fff7e6", border: "#ead39a" };
  return { color: "#b42318", background: "#fff0ef", border: "#efb4ae" };
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value));
}

export default function AssessmentSecurityHealth() {
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [history, setHistory] = useState<Assessment[]>([]);
  const [answers, setAnswers] = useState<{ sortOrder: number; answer: string }[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function load() {
      try {
        const { data, error: authError } = await supabase.auth.getUser();
        if (authError || !data.user) {
          if (mounted) { setSignedIn(false); setLoading(false); }
          return;
        }
        if (!mounted) return;
        setSignedIn(true);

        const { data: rows, error: assessmentError } = await supabase
          .from("security_assessments")
          .select("id, score, risk_level, created_at")
          .eq("user_id", data.user.id)
          .order("created_at", { ascending: false })
          .limit(5);

        if (assessmentError) throw assessmentError;
        const recent = (rows ?? []) as Assessment[];
        if (!mounted) return;
        setHistory(recent);

        const latest = recent[0] ?? null;
        setAssessment(latest);
        if (!latest) return;

        const { data: answerRows, error: answersError } = await supabase
          .from("assessment_answers")
          .select("question_id, answer")
          .eq("assessment_id", latest.id);
        if (answersError) throw answersError;
        if (!answerRows?.length) return;

        const ids = (answerRows as AnswerRow[]).map((row) => row.question_id).filter(Boolean);
        let questionRows: QuestionRow[] = [];

        const primary = await supabase
          .from("security_assessment_questions")
          .select("id, slug, sort_order")
          .in("id", ids);

        if (!primary.error && primary.data?.length) {
          questionRows = primary.data as QuestionRow[];
        } else {
          const legacy = await supabase
            .from("assessment_questions")
            .select("id, slug, sort_order")
            .in("id", ids);
          if (legacy.error) throw legacy.error;
          questionRows = (legacy.data ?? []) as QuestionRow[];
        }

        const byId = new Map(questionRows.map((question) => [question.id, question]));
        const normalized = (answerRows as AnswerRow[]).flatMap((row) => {
          const question = byId.get(row.question_id);
          if (!question || question.sort_order == null) return [];
          return [{ sortOrder: question.sort_order, answer: String(row.answer ?? "") }];
        });
        if (mounted) setAnswers(normalized);
      } catch (err) {
        console.error("Assessment Security Health error:", err);
        if (mounted) setError(err instanceof Error ? err.message : "We could not load your assessment health.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void load();
    return () => { mounted = false; };
  }, []);

  const categoryResults = useMemo<CategoryResult[]>(() => {
    const byOrder = new Map<number, string>();
    for (const item of answers) {
      byOrder.set(item.sortOrder, item.answer);
    }

    const results: CategoryResult[] = [];

    for (const category of categories) {
      const scores: number[] = [];

      for (const order of category.sortOrders) {
        const answer = byOrder.get(order);
        if (!answer) continue;

        const score = scoreAnswer(answer);
        if (score !== null) {
          scores.push(score);
        }
      }

      if (scores.length === 0) {
        results.push({
          ...category,
          score: null,
          status: "Not assessed",
          answeredCount: 0,
        });
        continue;
      }

      const score = Math.round(
        scores.reduce((sum, value) => sum + value, 0) / scores.length,
      );

      results.push({
        ...category,
        score,
        status: statusFor(score),
        answeredCount: scores.length,
      });
    }

    return results;
  }, [answers]);

  const weakest = useMemo(() => categoryResults.filter((item) => item.score !== null).sort((a, b) => (a.score ?? 0) - (b.score ?? 0)).slice(0, 3), [categoryResults]);
  const strongest = useMemo(() => categoryResults.filter((item) => item.score !== null).sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, 3), [categoryResults]);

  if (loading) return <main><section className="section narrow"><div className="result">Loading your assessment health...</div></section></main>;

  if (!signedIn) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">ASSESSMENT HEALTH</div><h1>Sign in to view your assessment result.</h1><p>Your Security Health Check result is personal to your account.</p><div className="actions"><Link className="button primary" href="/login">Sign in</Link><Link className="button" href="/security-hub">Back to Security Hub</Link></div></div></section></main>;
  }

  if (error) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">ASSESSMENT HEALTH</div><h1>We could not load your result.</h1><p>{error}</p><Link className="button" href="/security-hub">Back to Security Hub</Link></div></section></main>;
  }

  if (!assessment) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">ASSESSMENT HEALTH</div><h1>Your first security snapshot is waiting.</h1><p>You have not completed a Security Health Check yet. Complete one to create your personal assessment result.</p><div className="actions"><Link className="button primary" href="/assessment">Take Security Health Check</Link><Link className="button" href="/security-hub">Back to Security Hub</Link></div></div></section></main>;
  }

  const overall = Math.max(0, Math.min(100, assessment.score));
  const overallPresentation = presentationFor(overall);
  const previous = history[1] ?? null;
  const change = previous ? assessment.score - previous.score : null;
  const improvementAreas = categoryResults.filter((item) => item.score !== null && item.score < 80).sort((a, b) => (a.score ?? 0) - (b.score ?? 0));

  return (
    <main>
      <section className="section hero">
        <div className="eyebrow">ASSESSMENT HEALTH</div>
        <h1>Your Security Health Check result.</h1>
        <p>This is the dedicated assessment-results page. Your complete Security Hub remains separate.</p>
      </section>

      <section className="section narrow">
        <div className="actions" style={{ marginBottom: "1rem" }}><Link className="button" href="/security-hub">← Back to Security Hub</Link></div>

        <div className="card" style={{ borderColor: overallPresentation.border, background: overallPresentation.background }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end" }}>
            <div><small style={{ fontWeight: 800 }}>SECURITY HEALTH SCORE</small><div style={{ fontSize: "clamp(3rem, 9vw, 5rem)", lineHeight: 1, fontWeight: 850, marginTop: "0.5rem", color: overallPresentation.color }}>{overall}/100</div></div>
            <strong style={{ color: overallPresentation.color }}>{statusFor(overall)}</strong>
          </div>
          <div style={{ marginTop: "1.25rem", height: "0.75rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}><div style={{ width: `${overall}%`, height: "100%", background: overallPresentation.color, borderRadius: "999px" }} /></div>
          <p style={{ marginTop: "0.8rem", color: "#5f6f78" }}>Last checked: {formatDate(assessment.created_at)}</p>
        </div>

        <div className="card" style={{ marginTop: "1rem" }}>
          <div className="eyebrow">WHAT THIS MEANS</div>
          <h2>{statusFor(overall)} security health</h2>
          <p>{overall >= 80 ? "Your current assessment shows strong security habits. Keep them consistent and continue reviewing important accounts and recovery options." : overall >= 60 ? "You have a good foundation. Strengthen the areas below, especially the lowest-scoring ones, to improve your overall protection." : overall >= 31 ? "Several security habits need attention. Start with the lowest-scoring areas and make practical changes one at a time." : "Your result indicates priority areas that should be addressed. Start with the weakest areas and use the available guidance before taking risky actions."}</p>
          {change !== null && <div style={{ marginTop: "0.9rem", padding: "0.85rem 0.95rem", background: "#f7fafb", border: "1px solid #d9e2e7", borderRadius: "0.55rem" }}><strong>{change > 0 ? `+${change}` : change} points since your previous assessment</strong><p style={{ margin: "0.3rem 0 0" }}>Retake the assessment after working on your priority areas to measure your progress.</p></div>}
        </div>

        {categoryResults.length > 0 && <section style={{ marginTop: "1.25rem" }}>
          <div className="eyebrow">SECURITY AREA BREAKDOWN</div><h2>Where you stand</h2><p>Each area is calculated from the applicable questions in your latest assessment. “Not applicable” answers are not scored.</p>
          <div style={{ display: "grid", gap: "0.75rem", marginTop: "1rem" }}>
            {categoryResults.map((item) => {
              const Icon = item.icon; const p = item.score === null ? { color: "#66757d", background: "#f4f7f8", border: "#d9e2e7" } : presentationFor(item.score);
              return <div key={item.title} className="card" style={{ padding: "1rem", borderColor: p.border }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", minWidth: 0 }}><span style={{ width: "2.25rem", height: "2.25rem", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "0.55rem", background: p.background, color: p.color, flexShrink: 0 }}><Icon size={18} strokeWidth={1.9} aria-hidden="true" /></span><div><strong>{item.title}</strong><div style={{ color: p.color, fontSize: "0.85rem", fontWeight: 700 }}>{item.status}</div></div></div>
                  <strong style={{ color: p.color, whiteSpace: "nowrap" }}>{item.score === null ? "—" : `${item.score}/100`}</strong>
                </div>
                {item.score !== null && <div style={{ marginTop: "0.65rem", height: "0.45rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}><div style={{ width: `${item.score}%`, height: "100%", background: p.color, borderRadius: "999px" }} /></div>}
                <p style={{ margin: "0.65rem 0 0", color: "#5f6f78" }}>{item.score === null ? "No assessment questions currently map to this area." : item.advice}</p>{item.score !== null && <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem" }}><strong>Next step:</strong> {item.nextStep}</p>}
              </div>;
            })}
          </div>
        </section>}

        {categoryResults.length > 0 && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
          <div className="card"><strong style={{ color: "var(--blue2)" }}>Priority areas</strong><ul style={{ marginTop: "0.6rem" }}>{weakest.map((item) => <li key={item.title}>{item.title} — {item.score}/100</li>)}</ul></div>
          <div className="card"><strong style={{ color: "var(--blue2)" }}>Strongest areas</strong><ul style={{ marginTop: "0.6rem" }}>{strongest.map((item) => <li key={item.title}>{item.title} — {item.score}/100</li>)}</ul></div>
        </div>}

        {improvementAreas.length > 0 && <div className="card" style={{ marginTop: "1rem" }}><div className="eyebrow">IMPROVEMENT PLAN</div><h2>What to work on next</h2><ol>{improvementAreas.slice(0, 5).map((item) => <li key={item.title} style={{ marginBottom: "0.55rem" }}><strong>{item.title}:</strong> {item.nextStep}</li>)}</ol></div>}

        {history.length > 0 && <div className="card" style={{ marginTop: "1rem" }}><div className="eyebrow">ASSESSMENT PROGRESS</div><h2>Your recent results</h2><div style={{ overflowX: "auto", marginTop: "0.75rem" }}><table style={{ width: "100%", borderCollapse: "collapse", minWidth: "520px" }}><thead><tr><th style={{ textAlign: "left", padding: "0.65rem", borderBottom: "1px solid #d9e2e7" }}>Date</th><th style={{ textAlign: "left", padding: "0.65rem", borderBottom: "1px solid #d9e2e7" }}>Score</th><th style={{ textAlign: "left", padding: "0.65rem", borderBottom: "1px solid #d9e2e7" }}>Status</th></tr></thead><tbody>{history.map((item, index) => <tr key={item.id}><td style={{ padding: "0.65rem", borderBottom: "1px solid #edf1f3" }}>{formatDate(item.created_at)}</td><td style={{ padding: "0.65rem", borderBottom: "1px solid #edf1f3", fontWeight: 700 }}>{item.score}/100</td><td style={{ padding: "0.65rem", borderBottom: "1px solid #edf1f3", color: presentationFor(item.score).color, fontWeight: 700 }}>{statusFor(item.score)}{index === 0 ? " · Current" : ""}</td></tr>)}</tbody></table></div></div>}

        <div className="actions" style={{ marginTop: "1.25rem" }}><Link className="button primary" href="/assessment">Retake assessment</Link><Link className="button" href="/security-hub">← Back to Security Hub</Link></div>
        <p style={{ textAlign: "center", fontWeight: 800, marginTop: "1.5rem" }}>VERIFY BEFORE YOU TRUST.</p>
      </section>
    </main>
  );
}
