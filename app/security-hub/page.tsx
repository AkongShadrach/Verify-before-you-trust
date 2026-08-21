"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const tools = [
  {
    icon: "🛡️",
    title: "Security Health Check",
    description:
      "Review your security habits and get a practical snapshot of areas that may need attention.",
    href: "/assessment",
    label: "Check my security",
  },
  {
    icon: "🔎",
    title: "Analyze a Suspicious Message",
    description:
      "Paste a suspicious message and check for pressure, credential requests, impersonation and other warning signs.",
    href: "/analyzer",
    label: "Analyze message",
  },
  {
    icon: "🧪",
    title: "Practice Security Simulations",
    description:
      "Train with realistic situations involving payments, fake bank representatives, screenshots and crypto requests.",
    href: "/simulations",
    label: "Start simulation",
  },
  {
    icon: "🚨",
    title: "Security Emergency",
    description:
      "Something already happened? Follow a structured response path to preserve evidence, secure accounts and recover safely.",
    href: "/emergency",
    label: "Get emergency guidance",
  },
  {
    icon: "🤖",
    title: "Verify Security Assistant",
    description:
      "Not sure which tool to use? Start here and follow a structured path based on what happened.",
    href: "/assistant",
    label: "Open assistant",
  },
  {
    icon: "💬",
    title: "Get Human Assistance",
    description:
      "For situations that need context, review or professional assistance, send a consultation request.",
    href: "/consultancy",
    label: "Request assistance",
  },
];

const snapshotItems = [
  {
    icon: "🧪",
    title: "Simulations",
    status: "Ready to practice",
    description:
      "Build safer decision-making skills with realistic security scenarios.",
    href: "/simulations",
    label: "Start practicing",
  },
  {
    icon: "🚨",
    title: "Incidents",
    status: "No saved incidents yet",
    description:
      "Incident records will appear here when the incident-tracking system is connected.",
    href: "/emergency",
    label: "Emergency guidance",
  },
  {
    icon: "📚",
    title: "Knowledge",
    status: "Continue learning",
    description:
      "Build your understanding of cybersecurity through practical guidance.",
    href: "/knowledge",
    label: "Explore knowledge",
  },
];

type Assessment = {
  id: string;
  score: number;
  risk_level: string;
  created_at: string;
};

type AssessmentHistoryItem = Assessment;

type AssessmentAnswer = {
  slug: string;
  answer: string;
};

type SecurityCategory = {
  icon: string;
  title: string;
  slugs: string[];
  advice: string;
  nextStep: string;
  nextHref: string;
};

const securityCategories: SecurityCategory[] = [
  {
    icon: "🔐",
    title: "Account Security",
    slugs: [
      "unique-passwords",
      "mfa-enabled",
      "recovery-method",
      "password-manager",
    ],
    advice:
      "Strengthen the accounts that matter most by using unique passwords, MFA and secure recovery methods.",
    nextStep:
      "Review your important accounts and strengthen unique passwords, MFA and recovery methods.",
    nextHref: "/assessment",
  },
  {
    icon: "📱",
    title: "Device & Network Security",
    slugs: [
      "software-updates",
      "screen-lock",
      "official-apps",
      "public-wifi",
      "suspicious-downloads",
    ],
    advice:
      "Keep devices updated and locked, use trusted apps and be cautious when using unfamiliar networks or files.",
    nextStep:
      "Start by securing your phone and computer with a strong screen lock, current updates and trusted apps.",
    nextHref: "/knowledge",
  },
  {
    icon: "💬",
    title: "Communication Security",
    slugs: [
      "link-verification",
      "urgency-pressure",
      "independent-contact",
      "otp-protection",
    ],
    advice:
      "Pause when a message creates pressure and independently verify links, identities and requests before responding.",
    nextStep:
      "Practice pausing before responding to urgent messages and verify the sender through an official channel.",
    nextHref: "/simulations",
  },
  {
    icon: "💳",
    title: "Financial Security",
    slugs: ["payment-verification", "pos-verification"],
    advice:
      "Before approving a payment, independently verify the recipient, amount and purpose, and keep control of POS transactions.",
    nextStep:
      "Before your next transfer or POS payment, verify the recipient, final amount and purpose independently.",
    nextHref: "/simulations",
  },
  {
    icon: "🔒",
    title: "Privacy",
    slugs: ["social-media-privacy"],
    advice:
      "Review privacy settings and reduce the amount of personal information that strangers or unnecessary services can access.",
    nextStep:
      "Review your social-media privacy settings and limit personal information visible to people you do not know.",
    nextHref: "/knowledge",
  },
  {
    icon: "₿",
    title: "Digital Asset Security",
    slugs: ["crypto-secrets", "crypto-transaction-check"],
    advice:
      "Never disclose recovery phrases or private keys, and verify the network, address and amount before signing crypto transactions.",
    nextStep:
      "If you use crypto, make sure recovery phrases and private keys are never shared and verify every transaction before signing.",
    nextHref: "/crypto",
  },
  {
    icon: "🚨",
    title: "Recovery Readiness",
    slugs: ["backup-awareness", "incident-plan"],
    advice:
      "Prepare before something goes wrong by maintaining backups and knowing the first steps to take after a compromise.",
    nextStep:
      "Review your backups and make sure you know the first steps to take after an account, device or payment compromise.",
    nextHref: "/emergency",
  },
];

function scoreAnswer(answer: string): number | null {
  const normalized = answer.trim().toLowerCase();

  if (["yes", "safe", "correct"].includes(normalized)) {
    return 100;
  }

  if (["no", "unsafe", "incorrect"].includes(normalized)) {
    return 0;
  }

  if (
    ["not sure", "not_sure", "unsure", "maybe", "uncertain"].includes(
      normalized,
    )
  ) {
    return 50;
  }

  return null;
}

function getCategoryStatus(score: number): string {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Good";
  if (score >= 40) return "Needs attention";
  return "Priority area";
}

export default function SecurityHub() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [assessmentHistory, setAssessmentHistory] = useState<
    AssessmentHistoryItem[]
  >([]);
  const [assessmentAnswers, setAssessmentAnswers] = useState<
    AssessmentAnswer[]
  >([]);
  const [assessmentLoading, setAssessmentLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      setAssessmentLoading(false);
      return;
    }

    supabase.auth.getUser().then(async ({ data, error }) => {
      if (error) {
        console.error("Security Hub auth error:", error);
        setLoading(false);
        setAssessmentLoading(false);
        return;
      }

      const currentUser = data.user ?? null;

      setUser(currentUser);
      setLoading(false);

      if (!currentUser) {
        setAssessmentLoading(false);
        return;
      }

      await loadLatestAssessment(currentUser.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const currentUser = session?.user ?? null;

      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        await loadLatestAssessment(currentUser.id);
      } else {
        setAssessment(null);
        setAssessmentHistory([]);
        setAssessmentAnswers([]);
        setAssessmentLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function loadLatestAssessment(userId: string) {
    if (!supabase) return;

    setAssessmentLoading(true);

    const { data: history, error } = await supabase
      .from("security_assessments")
      .select("id, score, risk_level, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(5);

    if (error) {
      console.error("Security Hub assessment history error:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      setAssessment(null);
      setAssessmentHistory([]);
    } else {
      const recentAssessments = (history ?? []) as AssessmentHistoryItem[];

      setAssessmentHistory(recentAssessments);

      const data = recentAssessments[0] ?? null;
      setAssessment(data);

      if (data) {
        // assessment_answers stores question_id, not slug.
        const { data: answerRows, error: answersError } = await supabase
          .from("assessment_answers")
          .select("question_id, answer")
          .eq("assessment_id", data.id);

        if (answersError) {
          console.error("Security Hub answers error:", {
            message: answersError.message,
            details: answersError.details,
            hint: answersError.hint,
            code: answersError.code,
          });
          setAssessmentAnswers([]);
        } else if (!answerRows || answerRows.length === 0) {
          setAssessmentAnswers([]);
        } else {
          const questionIds = answerRows
            .map((row) => row.question_id)
            .filter(Boolean);

          // Resolve question_id to the slug used by the Security Hub categories.
          let questionRows: { id: string; slug: string }[] | null = null;
          let questionsError: any = null;

          const primaryQuestionQuery = await supabase
            .from("security_assessment_questions")
            .select("id, slug")
            .in("id", questionIds);

          questionRows = primaryQuestionQuery.data;
          questionsError = primaryQuestionQuery.error;

          // Compatibility fallback if the project uses the shorter table name.
          if (questionsError) {
            const fallbackQuestionQuery = await supabase
              .from("assessment_questions")
              .select("id, slug")
              .in("id", questionIds);

            questionRows = fallbackQuestionQuery.data;
            questionsError = fallbackQuestionQuery.error;
          }

          if (questionsError) {
            console.error("Security Hub questions error:", {
              message: questionsError.message,
              details: questionsError.details,
              hint: questionsError.hint,
              code: questionsError.code,
            });
            setAssessmentAnswers([]);
          } else {
            const slugByQuestionId = new Map(
              (questionRows ?? []).map((question) => [
                question.id,
                question.slug,
              ]),
            );

            const normalizedAnswers: AssessmentAnswer[] = answerRows
              .map((row) => {
                const slug = slugByQuestionId.get(row.question_id);

                if (!slug) return null;

                return {
                  slug,
                  answer: row.answer,
                };
              })
              .filter(
                (item): item is AssessmentAnswer => item !== null,
              );

            setAssessmentAnswers(normalizedAnswers);
          }
        }
      } else {
        setAssessmentAnswers([]);
      }
    }

    setAssessmentLoading(false);
  }

  if (loading) {
    return (
      <main>
        <section className="section">
          <div className="result">Loading your Security Hub...</div>
        </section>
      </main>
    );
  }

  if (!user) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <div className="eyebrow">SECURITY HUB</div>

            <h1>Your security workspace</h1>

            <p>
              Sign in to access your personal security workspace, assessments,
              simulations and saved security information.
            </p>

            <div className="actions">
              <Link className="button primary" href="/login">
                Sign in
              </Link>

              <Link className="button" href="/">
                Return home
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const riskLevel = assessment?.risk_level?.toLowerCase();

  const answerBySlug = new Map(
    assessmentAnswers.map((item) => [item.slug, item.answer]),
  );

  const categoryResults = securityCategories
    .map((category) => {
      const answered = category.slugs
        .map((slug) => answerBySlug.get(slug))
        .filter((answer): answer is string => Boolean(answer));

      const scores = answered
        .map(scoreAnswer)
        .filter((score): score is number => score !== null);

      if (scores.length === 0) {
        return null;
      }

      const score = Math.round(
        scores.reduce((total, value) => total + value, 0) / scores.length,
      );

      return {
        ...category,
        score,
        status: getCategoryStatus(score),
        answeredCount: scores.length,
      };
    })
    .filter(
      (
        category,
      ): category is SecurityCategory & {
        score: number;
        status: string;
        answeredCount: number;
      } => category !== null,
    );

  const weakestCategory = [...categoryResults].sort(
    (a, b) => a.score - b.score,
  )[0];

  const riskMessage =
    riskLevel === "low"
      ? "Your current result shows a strong security baseline. Keep practicing good verification habits."
      : riskLevel === "moderate"
      ? "Your result shows some areas that could use attention. Review the recommendations and strengthen your habits."
      : riskLevel === "high"
      ? "Your result indicates several areas that need attention. Use the guidance below to strengthen your security."
      : "Complete your Security Health Check to create your first security snapshot.";

  const previousAssessment = assessmentHistory[1] ?? null;
  const scoreChange = assessment && previousAssessment
    ? assessment.score - previousAssessment.score
    : null;

  const formatAssessmentDate = (date: string) =>
    new Intl.DateTimeFormat("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(date));

  const progressMessage =
    scoreChange === null
      ? "Complete another assessment later to start tracking your progress."
      : scoreChange > 0
      ? `Your score improved by ${scoreChange} point${scoreChange === 1 ? "" : "s"} since your previous assessment.`
      : scoreChange < 0
      ? `Your score changed by ${Math.abs(scoreChange)} point${Math.abs(scoreChange) === 1 ? "" : "s"} since your previous assessment. Use your priority areas to strengthen your next result.`
      : "Your score is unchanged from your previous assessment. Keep working on your priority areas.";

  return (
    <main>
      {/* HERO */}
      <section className="section hero">
        <div className="eyebrow">SECURITY HUB</div>

        <h1>Your security workspace.</h1>

        <p>
          Welcome back. Use your workspace to check your security habits,
          understand suspicious situations, practice safer decisions and get
          help when you need it.
        </p>
      </section>

      {/* SECURITY SNAPSHOT */}
      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">SECURITY SNAPSHOT</div>

            <h2>Your current security picture</h2>

            <p>
              Your Security Hub keeps your latest Security Health Check result
              available so you can see where you currently stand.
            </p>
          </div>
        </div>

        {/* REAL ASSESSMENT RESULT */}
        <div className="card">
          <div className="eyebrow">SECURITY HEALTH</div>

          {assessmentLoading ? (
            <p>Loading your latest assessment...</p>
          ) : assessment ? (
            <>
              <h2>{assessment.score}/100</h2>

              <p>
                <strong>
                  Risk level: {assessment.risk_level}
                </strong>
              </p>

              <p>{riskMessage}</p>

              <div
                className="actions"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <Link className="button primary" href="/assessment">
                  Retake assessment
                </Link>

                <span
                  style={{
                    fontWeight: 700,
                    color: "#0f4c5c",
                    background: "#eef7f8",
                    border: "1px solid #b9dfe3",
                    borderRadius: "0.5rem",
                    padding: "0.65rem 0.85rem",
                  }}
                >
                  ↓ Scroll down to see your security areas and overall
                  breakdown.
                </span>
              </div>
            </>
          ) : (
            <>
              <h3>No assessment yet</h3>

              <p>{riskMessage}</p>

              <div className="actions">
                <Link className="button primary" href="/assessment">
                  Take Security Health Check
                </Link>
              </div>
            </>
          )}
        </div>

        {/* ASSESSMENT PROGRESS */}
        {assessment && assessmentHistory.length > 0 && (
          <div className="card" style={{ marginTop: "1.5rem" }}>
            <div className="eyebrow">SECURITY PROGRESS</div>

            <h2>Your assessment progress</h2>

            <p>
              Your recent Security Health Check results are saved here so you
              can see whether your security habits are improving over time.
            </p>

            {scoreChange !== null && (
              <div
                style={{
                  marginTop: "1rem",
                  marginBottom: "1.25rem",
                  padding: "1rem 1.1rem",
                  background: "#eef7f8",
                  border: "1px solid #b9dfe3",
                  borderRadius: "0.5rem",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    marginBottom: "0.35rem",
                    color: "#0f4c5c",
                  }}
                >
                  Since your previous assessment
                </strong>

                <span>
                  {scoreChange > 0 ? "+" : ""}
                  {scoreChange} points
                </span>

                <p style={{ margin: "0.4rem 0 0" }}>
                  {progressMessage}
                </p>
              </div>
            )}

            {scoreChange === null && (
              <p>
                <strong>{progressMessage}</strong>
              </p>
            )}

            <div
              style={{
                overflowX: "auto",
                marginTop: "1.25rem",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "560px",
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.75rem",
                        borderBottom: "1px solid #d9e2e7",
                      }}
                    >
                      Date
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.75rem",
                        borderBottom: "1px solid #d9e2e7",
                      }}
                    >
                      Score
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.75rem",
                        borderBottom: "1px solid #d9e2e7",
                      }}
                    >
                      Risk
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "0.75rem",
                        borderBottom: "1px solid #d9e2e7",
                      }}
                    >
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {assessmentHistory.map((item, index) => (
                    <tr key={item.id}>
                      <td
                        style={{
                          padding: "0.75rem",
                          borderBottom: "1px solid #edf1f3",
                        }}
                      >
                        {formatAssessmentDate(item.created_at)}
                      </td>

                      <td
                        style={{
                          padding: "0.75rem",
                          borderBottom: "1px solid #edf1f3",
                          fontWeight: 700,
                        }}
                      >
                        {item.score}/100
                      </td>

                      <td
                        style={{
                          padding: "0.75rem",
                          borderBottom: "1px solid #edf1f3",
                          textTransform: "capitalize",
                        }}
                      >
                        {item.risk_level}
                      </td>

                      <td
                        style={{
                          padding: "0.75rem",
                          borderBottom: "1px solid #edf1f3",
                          fontWeight: index === 0 ? 700 : 400,
                          color: index === 0 ? "#0f4c5c" : "inherit",
                        }}
                      >
                        {index === 0 ? "Current" : "Previous"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {assessmentHistory.length >= 2 && (
              <p
                style={{
                  marginTop: "1rem",
                  fontSize: "0.9rem",
                  color: "#5f6f78",
                }}
              >
                Your latest result is shown first. Retake the assessment after
                working on your priority areas to measure your progress.
              </p>
            )}
          </div>
        )}

        {/* SECURITY CATEGORIES */}
        {assessment && categoryResults.length > 0 && (
          <>
            <div className="section-heading" style={{ marginTop: "2rem" }}>
              <div>
                <div className="eyebrow">SECURITY AREAS</div>

                <h2>Where you currently stand</h2>

                <p>
                  These category scores are calculated from the questions you
                  actually answered in your latest assessment. Areas with no
                  answered questions are not shown.
                </p>
              </div>
            </div>

            <div className="grid">
              {categoryResults.map((category) => (
                <div className="card" key={category.title}>
                  <div
                    style={{
                      fontSize: "2rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {category.icon}
                  </div>

                  <h3>{category.title}</h3>

                  <h2>{category.score}/100</h2>

                  <strong
                    style={{
                      display: "block",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {category.status}
                  </strong>

                  <p>{category.advice}</p>
                </div>
              ))}
            </div>

            {weakestCategory && (
              <div className="card" style={{ marginTop: "1.5rem" }}>
                <div className="eyebrow">
                  YOUR BIGGEST IMPROVEMENT OPPORTUNITY
                </div>

                <h2>
                  {weakestCategory.icon} {weakestCategory.title}
                </h2>

                <p>
                  <strong>
                    {weakestCategory.score}/100 — {weakestCategory.status}
                  </strong>
                </p>

                <p>{weakestCategory.advice}</p>

                <div
                  style={{
                    marginTop: "1.25rem",
                    padding: "1rem 1.1rem",
                    borderLeft: "4px solid #0f4c5c",
                    background: "#eef7f8",
                    borderRadius: "0.5rem",
                  }}
                >
                  <strong
                    style={{
                      display: "block",
                      marginBottom: "0.4rem",
                      color: "#0f4c5c",
                    }}
                  >
                    Recommended next step
                  </strong>

                  <p style={{ margin: 0 }}>
                    {weakestCategory.nextStep}
                  </p>
                </div>

                <p>
                  Focus on this area first, then retake the assessment later
                  to see whether your security health improves.
                </p>

                <div className="actions">
                  <Link
                    className="button primary"
                    href={weakestCategory.nextHref}
                  >
                    Take the next step
                  </Link>

                  <Link className="button" href="/assessment">
                    Review assessment
                  </Link>
                </div>
              </div>
            )}
          </>
        )}

        {/* OTHER SNAPSHOT ITEMS */}
        <div className="grid">
          {snapshotItems.map((item) => (
            <Link
              className="card"
              href={item.href}
              key={item.title}
            >
              <div
                style={{
                  fontSize: "2rem",
                  marginBottom: "0.75rem",
                }}
              >
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <strong
                style={{
                  display: "block",
                  marginBottom: "0.75rem",
                }}
              >
                {item.status}
              </strong>

              <p>{item.description}</p>

              <span className="button">
                {item.label} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TOOLS */}
      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">START HERE</div>

            <h2>What do you need right now?</h2>

            <p>
              Choose the tool that best matches what you are trying to
              understand, prevent or resolve.
            </p>
          </div>
        </div>

        <div className="grid">
          {tools.map((tool) => (
            <Link
              className="card"
              href={tool.href}
              key={tool.href}
            >
              <div
                style={{
                  fontSize: "2rem",
                  marginBottom: "0.75rem",
                }}
              >
                {tool.icon}
              </div>

              <h3>{tool.title}</h3>

              <p>{tool.description}</p>

              <span className="button">
                {tool.label} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SIMPLE RULE + SUPPORT */}
      <section className="section two">
        <div className="card">
          <div className="eyebrow">A SIMPLE RULE</div>

          <h2>Pause before you act.</h2>

          <p>
            When something feels urgent, unusual or confusing, stop and verify
            before sending money, sharing information, entering credentials or
            approving a request.
          </p>

          <strong>VERIFY BEFORE YOU TRUST.</strong>
        </div>

        <div className="card">
          <div className="eyebrow">NEED MORE HELP?</div>

          <h2>Use the right level of support.</h2>

          <p>
            Start with the self-service tools when you can. If something has
            already gone wrong or the situation needs human review, use the
            emergency or consultancy options.
          </p>

          <div className="actions">
            <Link className="button" href="/emergency">
              Emergency help
            </Link>

            <Link className="button primary" href="/consultancy">
              Human assistance
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}