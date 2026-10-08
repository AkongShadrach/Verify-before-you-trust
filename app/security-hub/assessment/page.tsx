"use client";

import Link from "next/link";
import SecurityCommandNav from "@/components/SecurityCommandNav";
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
  assessment_scope: "all" | "area" | null;
  security_area_id: string | null;
};

type AnswerRow = {
  assessment_id: string;
  question_id: string;
  answer: string;
};

type QuestionRow = {
  id: string;
  security_area_id: string | null;
};

type Area = {
  id: string;
  name: string;
  sort_order: number | null;
};

type CategoryResult = {
  title: string;
  icon: typeof LockKeyhole;
  score: number | null;
  status: string;
  answeredCount: number;
  applicableCount: number;
};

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
  if (
    [
      "no",
      "unsafe",
      "incorrect",
      "false",
      "no / not sure",
      "not sure",
      "not_sure",
      "unsure",
      "maybe",
      "uncertain",
    ].includes(value)
  ) {
    return 0;
  }
  return null;
}

function statusFor(score: number) {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Good";
  if (score >= 31) return "Needs attention";
  return "Priority area";
}

function presentationFor(score: number) {
  if (score >= 80)
    return {
      color: "#177245",
      background: "#edf8f1",
      border: "#a9d9bc",
    };
  if (score >= 60)
    return {
      color: "#6bbcff",
      background: "#e7f5ff",
      border: "#8dcdf5",
    };
  if (score >= 31)
    return {
      color: "#9a6700",
      background: "#fff7e6",
      border: "#ead39a",
    };
  return {
    color: "#b42318",
    background: "#fff0ef",
    border: "#efb4ae",
  };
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

export default function AssessmentSecurityHealth() {
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [history, setHistory] = useState<Assessment[]>([]);
  const [answers, setAnswers] = useState<AnswerRow[]>([]);
  const [questions, setQuestions] = useState<QuestionRow[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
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

        const [{ data: rows, error: assessmentError }, { data: areaRows, error: areaError }] =
          await Promise.all([
            supabase
              .from("security_assessments")
              .select(
                "id, score, risk_level, created_at, assessment_scope, security_area_id",
              )
              .eq("user_id", data.user.id)
              .order("created_at", { ascending: false })
              .limit(100),
            supabase
              .from("security_areas")
              .select("id, name, sort_order")
              .eq("active", true)
              .order("sort_order", { ascending: true }),
          ]);

        if (assessmentError) throw assessmentError;
        if (areaError) throw areaError;

        const recent = (rows ?? []) as Assessment[];
        const activeAreas = (areaRows ?? []) as Area[];

        if (!mounted) return;

        setHistory(recent);
        setAreas(activeAreas);

        const latest = recent[0] ?? null;
        setAssessment(latest);

        /*
         * Build the area breakdown cumulatively, just like Security Hub.
         * A full assessment provides a baseline for the areas it answered.
         * A focused assessment updates only its own area. The newest
         * assessment that contains answers for an area becomes that area's
         * current result; older area results remain visible.
         */
        if (recent.length) {
          const assessmentIds = recent.map((item) => item.id);

          const { data: answerRows, error: answersError } = await supabase
            .from("assessment_answers")
            .select("assessment_id, question_id, answer")
            .in("assessment_id", assessmentIds);

          if (answersError) throw answersError;

          const ids = (answerRows ?? [])
            .map((row) => row.question_id)
            .filter(Boolean);

          if (ids.length) {
            const { data: questionRows, error: questionError } = await supabase
              .from("security_assessment_questions")
              .select("id, security_area_id")
              .in("id", ids);

            if (questionError) throw questionError;

            if (mounted) {
              setAnswers((answerRows ?? []) as AnswerRow[]);
              setQuestions((questionRows ?? []) as QuestionRow[]);
            }
          } else if (mounted) {
            setAnswers([]);
            setQuestions([]);
          }
        }
      } catch (err) {
        console.error("Assessment Security Health error:", err);
        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "We could not load your assessment health.",
          );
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

  const categoryResults = useMemo<CategoryResult[]>(() => {
    const assessmentById = new Map(history.map((item) => [item.id, item]));
    const questionById = new Map(
      questions.map((question) => [question.id, question]),
    );

    // For each security area, find the newest assessment that actually
    // contains answers for that area. This preserves the full baseline while
    // allowing a focused assessment to replace only its own area.
    const latestAreaAssessment = new Map<string, {
      assessmentId: string;
      createdAt: string;
      answers: string[];
    }>();

    for (const answer of answers) {
      const assessment = assessmentById.get(answer.assessment_id);
      const question = questionById.get(answer.question_id);
      const areaId = question?.security_area_id;

      if (!assessment || !areaId) continue;

      const existing = latestAreaAssessment.get(areaId);
      if (!existing || assessment.created_at > existing.createdAt) {
        latestAreaAssessment.set(areaId, {
          assessmentId: assessment.id,
          createdAt: assessment.created_at,
          answers: [answer.answer],
        });
      } else if (existing.assessmentId === assessment.id) {
        existing.answers.push(answer.answer);
      }
    }

    return areas.map((area) => {
      const latestForArea = latestAreaAssessment.get(area.id);
      const areaAnswers = latestForArea?.answers ?? [];

      const applicableScores = areaAnswers
        .map(scoreAnswer)
        .filter((score): score is number => score !== null);

      const score =
        applicableScores.length > 0
          ? Math.round(
              applicableScores.reduce((sum, value) => sum + value, 0) /
                applicableScores.length,
            )
          : null;

      const Icon = areaIcons[area.name] ?? Shield;

      return {
        title: area.name,
        icon: Icon,
        score,
        status:
          score === null
            ? areaAnswers.length > 0
              ? "Not applicable"
              : "Not assessed"
            : statusFor(score),
        answeredCount: areaAnswers.length,
        applicableCount: applicableScores.length,
      };
    });
  }, [answers, areas, history, questions]);

  const weakest = useMemo(
    () =>
      categoryResults
        .filter((item) => item.score !== null)
        .sort((a, b) => (a.score ?? 0) - (b.score ?? 0))
        .slice(0, 3),
    [categoryResults],
  );

  const strongest = useMemo(
    () =>
      categoryResults
        .filter((item) => item.score !== null)
        .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
        .slice(0, 3),
    [categoryResults],
  );

  if (loading) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">Loading your assessment health...</div>
        </section>
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <div className="eyebrow">ASSESSMENT HEALTH</div>
            <h1>Sign in to view your assessment result.</h1>
            <p>Your Security Health Check result is personal to your account.</p>
            <div className="actions">
              <Link className="button primary" href="/login">
                Sign in
              </Link>
              <Link className="button" href="/security-hub">
                Back to Security Hub
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <div className="eyebrow">ASSESSMENT HEALTH</div>
            <h1>We could not load your result.</h1>
            <p>{error}</p>
            <Link className="button" href="/security-hub">
              Back to Security Hub
            </Link>
          </div>
        </section>
      </main>
    );
  }

  if (!assessment) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <div className="eyebrow">ASSESSMENT HEALTH</div>
            <h1>Your first security snapshot is waiting.</h1>
            <p>
              You have not completed a Security Health Check yet. Complete one
              to create your personal assessment result.
            </p>
            <div className="actions">
              <Link className="button primary" href="/assessment">
                Take Security Health Check
              </Link>
              <Link className="button" href="/security-hub">
                Back to Security Hub
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const overall = Math.max(0, Math.min(100, assessment.score));
  const overallPresentation = presentationFor(overall);
  const previous = history[1] ?? null;
  const change = previous ? assessment.score - previous.score : null;
  const latestAssessmentLabel =
    assessment.assessment_scope === "area"
      ? areas.find((area) => area.id === assessment.security_area_id)?.name ??
        "Focused security area"
      : "Full Security Health Check";
  const improvementAreas = categoryResults
    .filter((item) => item.score !== null && item.score < 80)
    .sort((a, b) => (a.score ?? 0) - (b.score ?? 0));

  // Give every improvement area a direct entry point into a relevant
  // Knowledge Center lesson. The assessment identifies the weak area;
  // this link takes the user directly to a lesson that can help them act.
  const knowledgeLessonByArea: Record<string, string> = {
    "Account Security": "mfa-explained",
    "Device & Mobile Security": "device-security-explained",
    "Scam, Phishing & Social Engineering": "phishing-messages-explained",
    "Financial & Payment Security": "verify-before-you-pay",
    "Privacy & Personal Data": "data-exposure",
    "Network & Internet Security": "website-verification",
    "Crypto & Digital Asset Security": "crypto-recovery-phrase",
    "Identity Protection": "identity-information",
    "Incident Response & Recovery": "incident-first-response",
    "Business & Organization Security": "business-account-security-explained",
  };

  const knowledgeLessonTitleByArea: Record<string, string> = {
    "Account Security": "MFA: What Does It Mean?",
    "Device & Mobile Security": "Device Security: Protect the Devices That Connect You to Your Digital Life",
    "Scam, Phishing & Social Engineering": "Phishing Messages: How to Recognize a Message Designed to Trick You",
    "Financial & Payment Security": "Verify Before You Pay: A Personal Payment Safety Habit",
    "Privacy & Personal Data": "Data Exposure: Find Information You No Longer Need to Publish",
    "Network & Internet Security": "Website Verification: Check the Destination",
    "Crypto & Digital Asset Security": "Crypto Wallet Recovery Phrases",
    "Identity Protection": "Identity Information: Share Only What Is Needed",
    "Incident Response & Recovery": "What To Do When Something Goes Wrong",
    "Business & Organization Security": "Business Account Security: Protect the Accounts That Run Your Organization",
  };

  return (
    <main className="assessment-health-experience">
      <section className="section assessment-command-nav-wrap" style={{ paddingTop: 0, paddingBottom: 0, marginTop: 0, maxWidth: "none", width: "100%" }}>
        <SecurityCommandNav active="assessment" />
      </section>
      <section className="section hero">
        <div className="eyebrow">ASSESSMENT HEALTH</div>
        <h1>Your Security Health Check result.</h1>
        <p>
          This page combines your latest full assessment with your newer
          area-specific assessments, so each security area keeps its latest
          result instead of being replaced by the most recent focused check.
        </p>
      </section>

      <section className="section narrow">
        <div className="actions" style={{ marginBottom: "1rem" }}>
          <Link className="button" href="/security-hub">
            ← Back to Security Hub
          </Link>
        </div>

        <div
          className="card"
          style={{
            borderColor: overallPresentation.border,
            background: overallPresentation.background,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "1rem",
              flexWrap: "wrap",
              alignItems: "flex-end",
            }}
          >
            <div>
              <small style={{ fontWeight: 800 }}>
                LATEST {assessment.assessment_scope === "area" ? "AREA" : "FULL"} ASSESSMENT
              </small>
              <div
                style={{
                  fontSize: "clamp(3rem, 9vw, 5rem)",
                  lineHeight: 1,
                  fontWeight: 850,
                  marginTop: "0.5rem",
                  color: overallPresentation.color,
                }}
              >
                {overall}/100
              </div>
            </div>
            <strong style={{ color: overallPresentation.color }}>
              {statusFor(overall)}
            </strong>
          </div>

          <div
            style={{
              marginTop: "1.25rem",
              height: "0.75rem",
              background: "#e6edf0",
              borderRadius: "999px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${overall}%`,
                height: "100%",
                background: overallPresentation.color,
                borderRadius: "999px",
              }}
            />
          </div>

          <p style={{ marginTop: "0.8rem", color: "#5f6f78" }}>
            {latestAssessmentLabel} · {formatDate(assessment.created_at)}
          </p>
        </div>

        <div className="card" style={{ marginTop: "1rem" }}>
          <div className="eyebrow">WHAT THIS MEANS</div>
          <h2>{statusFor(overall)} security health</h2>
          <p>
            {overall >= 80
              ? "Your current assessment shows strong security habits across the applicable controls covered by the assessment."
              : overall >= 60
                ? "You have a good foundation. Strengthen the lower-scoring areas and use the learning and practical sections to build deeper habits."
                : overall >= 31
                  ? "Several security habits need attention. Start with the lowest-scoring areas and make practical changes one at a time."
                  : "Your result indicates priority areas that should be addressed. Start with the weakest areas and use the available guidance before taking risky actions."}
          </p>

          {change !== null && (
            <div className={`assessment-change-card ${change > 0 ? "positive" : change < 0 ? "negative" : "neutral"}`}>
              <div className="assessment-change-top">
                <div>
                  <div className="assessment-change-label">CHANGE SINCE LAST ASSESSMENT</div>
                  <strong className="assessment-change-title">
                    {change > 0
                      ? "Your security score improved"
                      : change < 0
                        ? "Your security score decreased"
                        : "Your security score is unchanged"}
                  </strong>
                </div>
                <div className="assessment-change-value" aria-label={`${change} points since previous assessment`}>
                  <span>{change > 0 ? "↑" : change < 0 ? "↓" : "→"}</span>
                  {change > 0 ? "+" : ""}{change}
                  <small>pts</small>
                </div>
              </div>
              <div className="assessment-change-message">
                {change < 0
                  ? "Your latest result is lower than your previous assessment. Focus on your priority areas before your next assessment."
                  : change > 0
                    ? "You are moving in the right direction. Keep strengthening your weaker areas and retake the assessment to track progress."
                    : "Your score has not changed since your previous assessment. Keep working on your priority areas and check again later."}
              </div>
              <div className="assessment-change-footer">
                <span>Next step</span>
                <strong>Work on your priority areas →</strong>
              </div>
            </div>
          )}
        </div>

        <section style={{ marginTop: "1.25rem" }}>
          <div className="eyebrow">SECURITY AREA BREAKDOWN</div>
          <h2>Where you stand</h2>
          <p>
            Scores are calculated from your saved assessment history. A newer
            focused assessment updates only its selected area; results for
            other areas remain from the latest assessment that covered them.
            “Not applicable” answers are excluded.
          </p>

          <div
            style={{
              display: "grid",
              gap: "0.75rem",
              marginTop: "1rem",
            }}
          >
            {categoryResults.map((item) => {
              const Icon = item.icon;
              const p =
                item.score === null
                  ? {
                      color: "#66757d",
                      background: "#f4f7f8",
                      border: "#d9e2e7",
                    }
                  : presentationFor(item.score);

              return (
                <div
                  key={item.title}
                  className="card"
                  style={{ padding: "1rem", borderColor: p.border }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "1rem",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                        minWidth: 0,
                      }}
                    >
                      <span
                        style={{
                          width: "2.25rem",
                          height: "2.25rem",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "0.55rem",
                          background: p.background,
                          color: p.color,
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                      </span>

                      <div>
                        <strong>{item.title}</strong>
                        <div
                          style={{
                            color: p.color,
                            fontSize: "0.85rem",
                            fontWeight: 700,
                          }}
                        >
                          {item.status}
                        </div>
                      </div>
                    </div>

                    <strong
                      style={{
                        color: p.color,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.score === null ? "Not available" : `${item.score}/100`}
                    </strong>
                  </div>

                  {item.score !== null && (
                    <div
                      style={{
                        marginTop: "0.65rem",
                        height: "0.45rem",
                        background: "#e6edf0",
                        borderRadius: "999px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${item.score}%`,
                          height: "100%",
                          background: p.color,
                          borderRadius: "999px",
                        }}
                      />
                    </div>
                  )}

                  <p
                    style={{
                      margin: "0.65rem 0 0",
                      color: "#5f6f78",
                    }}
                  >
                    {item.score === null
                      ? "This area was not scored because its answered questions were marked not applicable or no applicable answers were recorded."
                      : `${item.applicableCount} applicable question${item.applicableCount === 1 ? "" : "s"} scored in this area.`}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          <div className="card">
            <strong style={{ color: "var(--blue2)" }}>Priority areas</strong>
            <ul style={{ marginTop: "0.6rem" }}>
              {weakest.map((item) => (
                <li key={item.title}>
                  {item.title} | Score: {item.score}/100
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <strong style={{ color: "var(--blue2)" }}>Strongest areas</strong>
            <ul style={{ marginTop: "0.6rem" }}>
              {strongest.map((item) => (
                <li key={item.title}>
                  {item.title} | Score: {item.score}/100
                </li>
              ))}
            </ul>
          </div>
        </div>

        {improvementAreas.length > 0 && (
          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="eyebrow">IMPROVEMENT PLAN</div>
            <h2>What to work on next</h2>
            <ol>
              {improvementAreas.slice(0, 5).map((item) => (
                <li key={item.title} style={{ marginBottom: "0.75rem" }}>
                  <strong>{item.title}:</strong> Use the Knowledge Center and
                  practical simulations for this area, then retake the
                  assessment.
                  {knowledgeLessonByArea[item.title] && (
                    <div style={{ marginTop: "0.3rem" }}>
                      <Link
                        href={`/knowledge/${knowledgeLessonByArea[item.title]}`}
                        style={{
                          color: "#c88400",
                          fontWeight: 800,
                          textDecoration: "none",
                        }}
                      >
                        Learn more about {knowledgeLessonTitleByArea[item.title] ?? item.title} →
                      </Link>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="callout" style={{ marginTop: "1rem" }}>
          <strong>Important: a high score is not a guarantee.</strong>
          <p>
            The score reflects the active assessment controls in this platform.
            A 100/100 means all applicable controls tested here were answered
            positively; it does not mean every possible cybersecurity threat
            or future weakness has been eliminated.
          </p>
        </div>

        {history.length > 0 && (
          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="eyebrow">ASSESSMENT PROGRESS</div>
            <h2>Your recent results</h2>
            <p style={{ color: "#5f6f78" }}>
              Full and focused assessments are both retained. Focused checks
              update only their selected security area.
            </p>

            <div style={{ overflowX: "auto", marginTop: "0.75rem" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "720px",
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.65rem",
                        borderBottom: "1px solid #d9e2e7",
                      }}
                    >
                      Date
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.65rem",
                        borderBottom: "1px solid #d9e2e7",
                      }}
                    >
                      Score
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.65rem",
                        borderBottom: "1px solid #d9e2e7",
                      }}
                    >
                      Status
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.65rem",
                        borderBottom: "1px solid #d9e2e7",
                      }}
                    >
                      Scope
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td
                        style={{
                          padding: "0.65rem",
                          borderBottom: "1px solid #edf1f3",
                        }}
                      >
                        {formatDate(item.created_at)}
                      </td>
                      <td
                        style={{
                          padding: "0.65rem",
                          borderBottom: "1px solid #edf1f3",
                          fontWeight: 700,
                        }}
                      >
                        {item.score}/100
                      </td>
                      <td
                        style={{
                          padding: "0.65rem",
                          borderBottom: "1px solid #edf1f3",
                          color: presentationFor(item.score).color,
                          fontWeight: 700,
                        }}
                      >
                        {statusFor(item.score)}
                      </td>
                      <td
                        style={{
                          padding: "0.65rem",
                          borderBottom: "1px solid #edf1f3",
                        }}
                      >
                        {item.assessment_scope === "area"
                          ? areas.find((area) => area.id === item.security_area_id)?.name ??
                            "Focused area"
                          : "All areas"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
      <style>{`
        .assessment-health-experience{min-height:100vh;background:radial-gradient(circle at 88% 8%,rgba(224,170,0,.12),transparent 25rem),radial-gradient(circle at 5% 48%,rgba(34,139,150,.16),transparent 28rem),linear-gradient(145deg,#073f55 0%,#07566d 48%,#062f43 100%);color:#f7fbfc;padding-bottom:3rem;}
        .assessment-health-experience::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.28;background:radial-gradient(ellipse at 110% 18%,transparent 0 18rem,rgba(255,255,255,.08) 18.1rem 18.2rem,transparent 18.3rem),radial-gradient(ellipse at -10% 70%,transparent 0 20rem,rgba(255,255,255,.06) 20.1rem 20.2rem,transparent 20.3rem);}
        .assessment-health-experience>*{position:relative;z-index:1}.assessment-health-experience .section{color:#f7fbfc}.assessment-health-experience .assessment-command-nav-wrap{margin:0!important;padding:0!important;max-width:none!important;width:100%!important}.assessment-health-experience .assessment-command-nav-wrap .security-command-nav{width:min(calc(100% - 1.25rem),1180px);margin:0 auto 1rem}.assessment-health-experience h1,.assessment-health-experience h2,.assessment-health-experience h3{color:#fff!important}.assessment-health-experience p,.assessment-health-experience li{color:#d7e7ec}.assessment-health-experience .card strong{color:#46eab6!important}.assessment-health-experience .card p{color:#d7e7ec!important}.assessment-health-experience .hero{padding-top:2.25rem!important;padding-bottom:2.5rem!important;max-width:900px}.assessment-health-experience .hero h1{color:#fff;max-width:15ch}.assessment-health-experience .hero p{color:#c8dce4;max-width:48rem;font-size:1.08rem}.assessment-health-experience .eyebrow{color:#f4c62f;letter-spacing:.14em}
        .assessment-health-experience .card,.assessment-health-experience .callout,.assessment-health-experience .result{background:rgba(255,255,255,.075)!important;border-color:rgba(190,226,232,.2)!important;color:#f5fbfc;box-shadow:0 18px 45px rgba(0,0,0,.12)}
        .assessment-health-experience .assessment-change-card{margin-top:.9rem;padding:1.05rem 1.1rem;border:1px solid rgba(70,234,182,.32);border-radius:1rem;background:linear-gradient(135deg,rgba(8,65,83,.92),rgba(7,48,67,.9));box-shadow:0 12px 28px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.08);overflow:hidden}
        .assessment-health-experience .assessment-change-card.negative{border-color:rgba(244,198,47,.42);background:linear-gradient(135deg,rgba(53,62,57,.94),rgba(8,48,64,.94))}
        .assessment-health-experience .assessment-change-card.positive{border-color:rgba(70,234,182,.42)}
        .assessment-health-experience .assessment-change-top{display:flex;align-items:center;justify-content:space-between;gap:1rem}
        .assessment-health-experience .assessment-change-label{font-size:.68rem;font-weight:850;letter-spacing:.13em;color:#9fc4ce;margin-bottom:.35rem}
        .assessment-health-experience .assessment-change-title{display:block!important;color:#fff!important;font-size:1rem;line-height:1.35}
        .assessment-health-experience .assessment-change-value{min-width:5rem;min-height:3.7rem;padding:.45rem .7rem;border-radius:.8rem;display:flex;align-items:center;justify-content:center;gap:.25rem;background:rgba(255,255,255,.08);color:#46eab6;font-size:1.45rem;font-weight:900;line-height:1}
        .assessment-health-experience .assessment-change-card.negative .assessment-change-value{color:#f4c62f;background:rgba(244,198,47,.1)}
        .assessment-health-experience .assessment-change-value span{font-size:1rem}
        .assessment-health-experience .assessment-change-value small{font-size:.62rem;font-weight:800;opacity:.82}
        .assessment-health-experience .assessment-change-message{margin-top:.9rem;color:#cfe1e7;font-size:.92rem;line-height:1.55}
        .assessment-health-experience .assessment-change-footer{display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin-top:.9rem;padding-top:.75rem;border-top:1px solid rgba(190,226,232,.14);font-size:.78rem;color:#8fb2bd}
        .assessment-health-experience .assessment-change-footer strong{color:#46eab6!important;font-size:.78rem}

        .assessment-health-experience .card h2,.assessment-health-experience .card h3,.assessment-health-experience .callout strong{color:#fff}.assessment-health-experience .card p,.assessment-health-experience .callout p{color:#c8dce4!important}.assessment-health-experience .card>strong{color:#46eab6!important}.assessment-health-experience .actions .button{border-color:rgba(190,226,232,.22)}.assessment-health-experience .button.secondary,.assessment-health-experience .button:not(.primary){color:#e5f2f6;background:rgba(255,255,255,.07);border-color:rgba(190,226,232,.22)}
        .assessment-health-experience table{color:#f5fbfc}.assessment-health-experience th{color:#c8dce4}.assessment-health-experience td{color:#d8e7ec}.assessment-health-experience a:not(.button){color:#46eab6}.assessment-health-experience .security-command-nav{margin-bottom:0}
        @media(max-width:700px){.assessment-health-experience .assessment-command-nav-wrap .security-command-nav{width:calc(100% - .5rem);margin:0 auto .75rem}.assessment-health-experience .hero{padding-top:1.75rem!important;padding-bottom:2rem!important}.assessment-health-experience .hero h1{max-width:13ch}}
        @media(max-width:520px){.assessment-health-experience .assessment-change-top{align-items:flex-start}.assessment-health-experience .assessment-change-value{min-width:4.6rem}.assessment-health-experience .assessment-change-footer{align-items:flex-start;flex-direction:column;gap:.2rem}}
      `}</style>
    </main>
  );
}
