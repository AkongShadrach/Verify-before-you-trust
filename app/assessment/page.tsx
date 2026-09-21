"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Hero, Explain } from "@/components/ui";
import { createClient } from "@/lib/browser-client";

type Answer = boolean | null;

type Q = {
  id: number;
  category: string;
  question: string;
  why: string;
  yes: string;
  no: string;
  notApplicable?: string;
};

const MASTER_SECURITY_AREAS = [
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
] as const;

const qs: Q[] = [
  {
    id: 1,
    category: "Account Security",
    question: "Do you use a unique, strong password for important accounts?",
    why: "Password reuse means one compromised service can expose other accounts.",
    yes: "Good. Keep important passwords unique.",
    no: "Use unique passwords for email, banking, social and administrator accounts.",
  },
  {
    id: 2,
    category: "Account Security",
    question: "Have you enabled multi-factor authentication (MFA) on important accounts?",
    why: "MFA can reduce the impact of a stolen password.",
    yes: "Good. Keep your recovery methods secure too.",
    no: "Enable MFA on email, financial, cloud and other high-value accounts.",
  },
  {
    id: 3,
    category: "Incident Response & Recovery",
    question: "Have you set up and reviewed a recovery method for important accounts?",
    why: "A recovery method can help you regain access if you lose a password or an account is compromised.",
    yes: "Good. Review your recovery options periodically.",
    no: "Set up legitimate recovery methods such as a recovery email, phone number or backup codes where supported.",
  },
  {
    id: 4,
    category: "Account Security",
    question: "Do you use a password manager or another secure method to manage passwords?",
    why: "Secure password management makes it easier to maintain unique, strong credentials.",
    yes: "Good. Keep your password manager account protected with strong authentication.",
    no: "Consider using a reputable password manager or another secure method for managing unique passwords.",
  },
  {
    id: 5,
    category: "Device & Mobile Security",
    question: "Do you regularly install security updates for your phone, computer and important apps?",
    why: "Updates can fix known security weaknesses.",
    yes: "Good. Keep automatic updates enabled where practical.",
    no: "Keep your operating system, browser and important applications updated.",
  },
  {
    id: 6,
    category: "Device & Mobile Security",
    question: "Do your phones and computers use a secure screen lock?",
    why: "A secure screen lock can help prevent unauthorized access if a device is lost or stolen.",
    yes: "Good. Keep the screen lock enabled and avoid sharing your unlock credentials.",
    no: "Use a strong PIN, password or appropriate biometric lock on important devices.",
  },
  {
    id: 7,
    category: "Device & Mobile Security",
    question: "Do you install apps mainly from official or trusted sources?",
    why: "Untrusted app sources can expose devices to malware or modified applications.",
    yes: "Good. Continue checking the source and requested permissions.",
    no: "Prefer official app stores and trusted sources, and avoid suspicious downloads.",
  },
  {
    id: 8,
    category: "Scam, Phishing & Social Engineering",
    question: "Before opening an unexpected link, do you independently verify where it leads?",
    why: "A familiar logo, name or convincing message does not prove who sent it.",
    yes: "Good. Keep the verification channel independent.",
    no: "Do not use the suspicious message itself as proof. Verify through a trusted channel.",
  },
  {
    id: 9,
    category: "Scam, Phishing & Social Engineering",
    question: "When a message creates urgency or fear, do you pause before acting?",
    why: "Pressure can cause people to bypass normal verification and make unsafe decisions.",
    yes: "Excellent. Make verification your default response to pressure.",
    no: "Slow down. Urgency is not proof, and pressure should never replace verification.",
  },
  {
    id: 10,
    category: "Scam, Phishing & Social Engineering",
    question: "If someone claims to be from a bank, company or support team, do you verify them using an official contact route?",
    why: "Scammers often impersonate trusted organizations and support teams.",
    yes: "Good. Use contact details you obtained independently.",
    no: "Find the organization's official contact information yourself instead of relying on the message or caller.",
  },
  {
    id: 11,
    category: "Financial & Payment Security",
    question: "Before sending money, do you verify the recipient, amount and purpose?",
    why: "Payment details can be changed, spoofed or impersonated.",
    yes: "Good. Verify high-value or changed instructions especially carefully.",
    no: "Confirm the recipient, amount and reason through a known trusted channel.",
  },
  {
    id: 12,
    category: "Financial & Payment Security",
    question: "When using a POS or payment terminal, do you keep control of the transaction and verify the final amount before authorization?",
    why: "A small change to an amount can turn a normal transaction into a loss.",
    yes: "Good. Check the final transaction details before confirming.",
    no: "Keep control of the transaction and verify the displayed amount before authorizing.",
  },
  {
    id: 13,
    category: "Account Security",
    question: "Do you refuse to share OTPs, PINs, passwords or recovery codes with other people?",
    why: "These credentials can allow someone else to access or control your accounts.",
    yes: "Good. Keep authentication and recovery secrets private.",
    no: "Never disclose OTPs, PINs, passwords or recovery codes to another person, even if they claim to be support staff.",
  },
  {
    id: 14,
    category: "Incident Response & Recovery",
    question: "Do you maintain backups of important files and know how to recover them?",
    why: "Backups can reduce the impact of device failure, theft, accidental deletion or ransomware.",
    yes: "Good. Make sure your backups can actually be restored.",
    no: "Back up important files using a method appropriate for their sensitivity and test restoration.",
  },
  {
    id: 15,
    category: "Network & Internet Security",
    question: "When using public Wi-Fi, do you avoid unnecessary sensitive activity and verify the network?",
    why: "Untrusted networks can increase the risk of interception, fake hotspots and unsafe connections.",
    yes: "Good. Continue using trusted connections for sensitive activity.",
    no: "Avoid sensitive transactions on untrusted networks and use a trusted connection when possible.",
  },
  {
    id: 16,
    category: "Privacy & Personal Data",
    question: "Do you review privacy and security settings on your social-media accounts?",
    why: "Public or overly broad settings can expose information that can be used for profiling, impersonation and social engineering.",
    yes: "Good. Periodically review what is visible and who can contact you.",
    no: "Review privacy and security settings and reduce unnecessary public exposure.",
  },
  {
    id: 17,
    category: "Crypto & Digital Asset Security",
    question: "If you use crypto wallets, do you keep recovery phrases and private keys completely secret?",
    why: "Anyone with a recovery phrase or private key may be able to control the wallet.",
    yes: "Good. Keep recovery secrets offline or otherwise protected and never share them.",
    no: "Treat recovery phrases and private keys like master credentials. Never share them with another person or website.",
    notApplicable: "I do not use cryptocurrency or digital assets.",
  },
  {
    id: 18,
    category: "Crypto & Digital Asset Security",
    question: "If you use crypto, do you verify the network, address and amount before signing or sending?",
    why: "Blockchain transactions can be difficult or impossible to reverse once confirmed.",
    yes: "Good. Continue checking the network, asset, amount and recipient before confirming.",
    no: "Carefully verify the network, asset, amount and destination before signing or sending.",
    notApplicable: "I do not use cryptocurrency or digital assets.",
  },
  {
    id: 19,
    category: "Device & Mobile Security",
    question: "Do you avoid installing unexpected APKs, cracked software or files from untrusted sources?",
    why: "Modified or untrusted software can contain malware or hidden access mechanisms.",
    yes: "Good. Continue using trusted sources and checking downloads carefully.",
    no: "Avoid cracked software, unexpected APKs and untrusted downloads.",
  },
  {
    id: 20,
    category: "Incident Response & Recovery",
    question: "Do you know what to do if you suspect an account, device or payment has been compromised?",
    why: "Preparation reduces panic and delays during an incident.",
    yes: "Good. Keep your response steps accessible.",
    no: "Know how to secure the account or device, preserve evidence, contact the right provider and escalate when necessary.",
  },
  {
    id: 21,
    category: "Privacy & Personal Data",
    question: "Do you review app and website permissions before allowing access to your personal information?",
    why: "Unnecessary permissions can expose more personal information than a service actually needs.",
    yes: "Good. Recheck permissions when apps or services change.",
    no: "Review permissions and allow access only when it is necessary and appropriate.",
  },
  {
    id: 22,
    category: "Identity Protection",
    question: "Do you verify who is requesting sensitive identity information before sending it?",
    why: "Identity documents and personal identifiers can be abused for impersonation and fraud.",
    yes: "Good. Verify the requester, purpose and legitimate channel first.",
    no: "Do not send sensitive identity information until you have verified who is requesting it and why.",
  },
];

export default function Assessment() {
  const router = useRouter();

  const supabase = useMemo(() => createClient(), []);

  const [authChecking, setAuthChecking] = useState(true);
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState<boolean | null>(null);
  const [saveError, setSaveError] = useState("");
  const [shareMessage, setShareMessage] = useState("");
  const [selectedArea, setSelectedArea] = useState<string>("All areas");

  const resultRef = useRef<HTMLDivElement | null>(null);
  const saveStartedRef = useRef(false);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const { data, error } = await supabase.auth.getUser();

        if (!active) return;

        if (error || !data.user) {
          router.replace("/login?next=/assessment");
          return;
        }

        setAuthChecking(false);
      } catch (error) {
        console.error("Assessment authentication error:", error);

        if (active) {
          router.replace("/login?next=/assessment");
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [router, supabase]);

  const answeredCount = Object.keys(answers).length;

  function answer(id: number, value: Answer) {
    const next = {
      ...answers,
      [id]: value,
    };

    setAnswers(next);
    setSaved(null);
    setSaveError("");

    if (Object.keys(next).length === qs.length) {
      setSubmitted(true);
    }
  }

  function resetAssessment() {
    setAnswers({});
    setSubmitted(false);
    setSaved(null);
    setSaveError("");
    saveStartedRef.current = false;

    window.setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 50);
  }

  async function challengeFriend() {
  const challengeUrl = `${window.location.origin}/assessment`;

  const shareTitle = "VERIFY BEFORE YOU TRUST — Security Health Check";

  const shareText =
    "I just completed the VERIFY BEFORE YOU TRUST Security Health Check. Take yours and see how strong your security habits are.";

  try {
    if (navigator.share) {
      await navigator.share({
        title: shareTitle,
        text: shareText,
        url: challengeUrl,
      });

      setShareMessage("Challenge shared successfully.");
      return;
    }

    await navigator.clipboard.writeText(
      `${shareText}\n\nTake the Security Health Check:\n${challengeUrl}`,
    );

    setShareMessage("Challenge link copied. You can now send it to a friend.");
  } catch (error) {
    /*
     * Closing the native share sheet is not an error that needs to be shown
     * to the user.
     */
    if (error instanceof DOMException && error.name === "AbortError") {
      return;
    }

    console.error("Challenge sharing failed:", error);

    try {
      await navigator.clipboard.writeText(
        `${shareText}\n\nTake the Security Health Check:\n${challengeUrl}`,
      );

      setShareMessage("Challenge link copied. You can now send it to a friend.");
    } catch {
      setShareMessage(
        "We could not open sharing on this device. Please copy the assessment page address manually.",
      );
    }
  }
}
  /*
   * Not-applicable answers are excluded from scoring.
   * This is especially important for the cryptocurrency question:
   * someone who does not use crypto must not receive a zero for crypto security.
   */
  const applicableQuestions = useMemo(
    () => qs.filter((q) => answers[q.id] !== null),
    [answers],
  );

  const score = useMemo(() => {
    if (!submitted || applicableQuestions.length === 0) return 0;

    const yesCount = applicableQuestions.filter(
      (q) => answers[q.id] === true,
    ).length;

    return Math.round((yesCount / applicableQuestions.length) * 100);
  }, [answers, applicableQuestions, submitted]);

  const visibleQuestions = useMemo(() => selectedArea === "All areas" ? qs : qs.filter((q) => q.category === selectedArea), [selectedArea]);

  const categories = useMemo(() => {
    const map: Record<
      string,
      {
        total: number;
        yes: number;
        notApplicable: number;
      }
    > = {};

    MASTER_SECURITY_AREAS.forEach((area) => {
      map[area] = { total: 0, yes: 0, notApplicable: 0 };
    });

    qs.forEach((q) => {
      if (!map[q.category]) {
        map[q.category] = {
          total: 0,
          yes: 0,
          notApplicable: 0,
        };
      }

      const value = answers[q.id];

      if (value === null) {
        map[q.category].notApplicable += 1;
        return;
      }

      map[q.category].total += 1;

      if (value === true) {
        map[q.category].yes += 1;
      }
    });

    return Object.entries(map).map(([name, value]) => ({
      name,
      score:
        value.total > 0
          ? Math.round((value.yes / value.total) * 100)
          : null,
      notApplicable: value.total === 0 && value.notApplicable > 0,
    }));
  }, [answers]);

  const priorityCategories = useMemo(() => {
    const applicableCategories = categories.filter(
      (category) => category.score !== null,
    );

    if (!applicableCategories.length) return [];

    const lowestScore = Math.min(
      ...applicableCategories.map((category) => category.score ?? 0),
    );

    return applicableCategories.filter(
      (category) => category.score === lowestScore,
    );
  }, [categories]);

// REPLACE the current save effect in app/assessment/page.tsx
  // with the saveAssessment function + effect below.
  //
  // This is required because the current 22-question assessment saves the
  // overall score to security_assessments, but the Security Hub needs the
  // individual answers in assessment_answers to calculate each area.
  
  async function saveAssessment() {
    if (saveStartedRef.current || !submitted) return;
  
    saveStartedRef.current = true;
    setSaved(null);
    setSaveError("");
  
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
  
      if (userError || !user) {
        throw new Error(
          "Your secure session could not be verified. Please sign in again.",
        );
      }
  
      let riskLevel = "high";
  
      if (score >= 80) {
        riskLevel = "low";
      } else if (score >= 60) {
        riskLevel = "moderate";
      }
  
      /*
       * The current assessment is numbered 1–22.
       * Match those numbers to the database question sort_order so the
       * answers are stored against the exact questions displayed.
       */
      const questionNumbers = qs.map((question) => question.id);
  
      const { data: databaseQuestions, error: questionsError } =
        await supabase
          .from("security_assessment_questions")
          .select("id, sort_order")
          .in("sort_order", questionNumbers)
          .eq("active", true)
          .order("sort_order", { ascending: true });
  
      if (questionsError) {
        throw questionsError;
      }
  
      const expectedQuestionNumbers = Array.from(
        { length: qs.length },
        (_, index) => index + 1,
      );

      const actualQuestionNumbers = (databaseQuestions ?? []).map(
        (question) => question.sort_order,
      );

      const questionsMatch =
        databaseQuestions?.length === qs.length &&
        actualQuestionNumbers.every(
          (sortOrder, index) =>
            sortOrder === expectedQuestionNumbers[index],
        );

      if (!questionsMatch) {
        throw new Error(
          "The assessment questions in the database do not match the current 22-question Security Health Check.",
        );
      }
  
      const { data: savedAssessment, error: assessmentError } =
        await supabase
          .from("security_assessments")
          .insert({
            user_id: user.id,
            score,
            risk_level: riskLevel,
            completed_at: new Date().toISOString(),
          })
          .select("id")
          .single();
  
      if (assessmentError) {
        throw assessmentError;
      }
  
      if (!savedAssessment) {
        throw new Error("The assessment record could not be created.");
      }
  
      /*
       * Save every answer, including "not_applicable".
       * The Security Hub excludes "not_applicable" from category scoring.
       */
      const answerRows = databaseQuestions.map((databaseQuestion) => {
        const questionId = databaseQuestion.sort_order;
        const value = answers[questionId];

        if (value === undefined) {
          throw new Error(
            `Answer ${questionId} is missing. Please complete all assessment questions before submitting.`,
          );
        }

        return {
          assessment_id: savedAssessment.id,
          question_id: databaseQuestion.id,
          answer:
            value === null
              ? "not_applicable"
              : value === true
                ? "yes"
                : "no",
          explanation_viewed: false,
        };
      });
  
      const { error: answersError } = await supabase
        .from("assessment_answers")
        .insert(answerRows);
  
      if (answersError) {
        throw answersError;
      }
  
      setSaved(true);
      setSaveError("");
    } catch (error) {
      console.error("Assessment save error:", error);
  
      setSaved(false);
      setSaveError(
        error instanceof Error
          ? error.message
          : "We could not save your assessment result right now.",
      );
  
      // Allow the user to retry.
      saveStartedRef.current = false;
    }
  }
  
  useEffect(() => {
    if (!submitted || saveStartedRef.current) return;
  
    void saveAssessment();
  }, [submitted]);

  useEffect(() => {
    if (!submitted) return;

    const timer = window.setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [submitted]);

  let scoreLabel = "Needs attention";
  let scoreClass = "high";

  if (score >= 80) {
    scoreLabel = "Strong security habits";
    scoreClass = "low";
  } else if (score >= 60) {
    scoreLabel = "Good foundation";
    scoreClass = "medium";
  }

  if (authChecking) {
    return (
      <main>
        <section className="section narrow">
          <div className="form">
            <div className="eyebrow">SECURITY HUB</div>

            <h1>Checking your secure session…</h1>

            <p>
              Please wait while we verify your account before opening the
              assessment.
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <Hero
        eyebrow="PERSONAL SECURITY CHECK"
        title="Find your biggest security gaps."
      >
        Answer honestly. The goal is not a perfect score—it is knowing what
        deserves your attention next.
      </Hero>

      <section className="section narrow">
        {!submitted && (
          <>
            <div style={{ marginBottom: "1.5rem" }}>
              <strong>
                {answeredCount} of {qs.length} answered
              </strong>
            </div>

            <div
              className="assessment-area-filter"
              aria-label="Security area filter"
            >
              <button
                type="button"
                className={`button assessment-area-button ${
                  selectedArea === "All areas" ? "primary" : "secondary"
                }`}
                onClick={() => setSelectedArea("All areas")}
              >
                All areas
              </button>
              {MASTER_SECURITY_AREAS.map((area) => (
                <button
                  type="button"
                  key={area}
                  className={`button assessment-area-button ${
                    selectedArea === area ? "primary" : "secondary"
                  }`}
                  onClick={() => setSelectedArea(area)}
                >
                  {area}
                </button>
              ))}
            </div>

            <div className="assessment-area-notice" role="status">
              <span className="assessment-area-notice-icon" aria-hidden="true">
                ▮▮▮
              </span>
              <strong>
                {visibleQuestions.length} question{visibleQuestions.length === 1 ? "" : "s"} in {selectedArea}
              </strong>
            </div>

            <div className="questions">
              {visibleQuestions.map((q) => {
                const currentAnswer = answers[q.id];

                return (
                  <article className="question" key={q.id}>
                    <div>
                      <small>
                        {q.category} · {q.id}/{qs.length}
                      </small>

                      <h3>{q.question}</h3>

                      <Explain term="Why does this matter?">
                        <p>{q.why}</p>
                      </Explain>

                      {currentAnswer !== undefined && (
                        <p
                          style={{
                            marginTop: "0.8rem",
                            fontWeight: 700,
                          }}
                        >
                          {currentAnswer === true
                            ? q.yes
                            : currentAnswer === false
                              ? q.no
                              : q.notApplicable}
                        </p>
                      )}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        type="button"
                        className={currentAnswer === true ? "selected" : ""}
                        onClick={() => answer(q.id, true)}
                      >
                        Yes
                      </button>

                      <button
                        type="button"
                        className={currentAnswer === false ? "selected" : ""}
                        onClick={() => answer(q.id, false)}
                      >
                        No / Not sure
                      </button>

                      {q.notApplicable && (
                        <button
                          type="button"
                          className={
                            currentAnswer === null ? "selected" : ""
                          }
                          onClick={() => answer(q.id, null)}
                        >
                          Not applicable
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {submitted && (
          <div className="assessment-result-section" ref={resultRef}>
            <div className="score">
              <div className={`score-number ${scoreClass}`}>{score}</div>

              <div>
                <small>SECURITY HEALTH SCORE</small>

                <h2>{scoreLabel}</h2>

                <p>
                  Your score is based only on the security practices that
                  apply to you across the 22-question assessment. Questions marked "Not applicable" are excluded
                  from the score.
                </p>
              </div>
            </div>

            <div className="callout">
              <strong>Your priority areas</strong>

              {priorityCategories.length > 0 ? (
                <>
                  <p>
                    These are the areas with your lowest applicable scores.
                    Start with these rather than trying to fix everything at
                    once.
                  </p>

                  <ul
                    style={{
                      margin: "0.9rem 0 0",
                      paddingLeft: "1.25rem",
                    }}
                  >
                    {priorityCategories.map((category) => (
                      <li key={category.name} style={{ marginBottom: "0.45rem" }}>
                        <strong>{category.name}</strong> — {category.score}%
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>
                  Review the assessment again and identify the areas where you
                  answered "No / Not sure."
                </p>
              )}
            </div>

            <section style={{ marginTop: "1.5rem" }}>
              <h2>Your security areas</h2>

              <p>
                These scores show where your security habits are strongest and
                where improvement may be most useful.
              </p>

              <div className="grid">
                {categories.map((category) => (
                  <article className="card" key={category.name}>
                    <small>{category.name.toUpperCase()}</small>

                    {category.score === null ? (
                      <>
                        <h3>Not applicable</h3>

                        <p>
                          This area was excluded because it does not apply to
                          you.
                        </p>
                      </>
                    ) : (
                      <>
                        <h3>{category.score}%</h3>

                        <p>
                          {category.score >= 80
                            ? "Strong"
                            : category.score >= 60
                              ? "Good foundation"
                              : category.score >= 31
                                ? "Needs attention"
                                : "Priority area"}
                        </p>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </section>

            <div className="callout">
              <strong>What should you do next?</strong>

              <p>
                Focus on your weakest applicable category first. Small
                improvements in accounts, devices, verification, privacy,
                financial safety, recovery and incident preparation can
                significantly improve everyday security.
              </p>

              <p>
                Remember: the goal is not to score perfectly. The goal is to
                know what to improve before a real incident happens.
              </p>
            </div>

            <Explain term="Why does this assessment matter?">
              <p>
                Security is not one setting or one application. It is a
                collection of habits involving accounts, devices, networks,
                payments, privacy, identity, recovery and verification.
              </p>

              <p>
                A simple assessment helps identify practical weaknesses before
                they become urgent problems.
              </p>
            </Explain>

            {saved === false && (
              <div className="notice">
                <strong>Your result is still available here.</strong>

                <p>
                  We could not save this assessment to your Security Hub.
                  {saveError ? ` ${saveError}` : ""}
                </p>
              </div>
            )}

            {saved === true && (
              <div className="notice">
                <strong>Assessment saved securely.</strong>

                <p>
                  Your result has been saved to your Security Hub account.
                </p>
              </div>
            )}

            <div
              className="result-actions"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                marginTop: "1.5rem",
              }}
            >
              <button
                type="button"
                className="button primary"
                onClick={() => router.push("/security-hub")}
              >
                Proceed to your Security Hub →
              </button>

              <button
  type="button"
  className="button primary"
  onClick={challengeFriend}
>
  <span className="challenge-share-icon" aria-hidden="true">
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="18" cy="5" r="2.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="18" cy="19" r="2.5" stroke="currentColor" strokeWidth="2" />

    <path
      d="M8.2 10.8L15.8 6.2M8.2 13.2L15.8 17.8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
</span>

<span>Challenge a Friend</span>
</button>

              <button
                type="button"
                className="button secondary"
                onClick={resetAssessment}
              >
                Retake Assessment
              </button>
            </div>

            {shareMessage && (
  <p
    style={{
      marginTop: "0.75rem",
      color: "#b8860b",
      fontWeight: 700,
    }}
    role="status"
  >
    {shareMessage}
  </p>
)}

          </div>
        )}
      </section>
    </main>
  );
}