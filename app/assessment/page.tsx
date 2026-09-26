"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Share2 } from "lucide-react";
import { Hero, Explain } from "@/components/ui";
import { createClient } from "@/lib/browser-client";
import { LEARNING_MODULES } from "@/lib/learning-curriculum";

type Answer = "yes" | "no" | "not_sure" | "not_applicable";

type Area = {
  id: string;
  name: string;
  sort_order: number;
};

type Question = {
  id: string;
  slug: string;
  question: string;
  help_text: string | null;
  category: string;
  sort_order: number;
  security_area_id: string | null;
  security_topic_id: string | null;
  not_applicable_allowed: boolean;
  areaName: string;
};

type CategoryResult = {
  name: string;
  score: number | null;
  status: string;
  answeredCount: number;
  applicableCount: number;
  notApplicableCount: number;
};

function scoreAnswer(answer: Answer | undefined): number | null {
  if (answer === "yes") return 100;
  if (answer === "no") return 0;
  if (answer === "not_sure") return 0;
  return null;
}

function statusFor(score: number) {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Good foundation";
  if (score >= 31) return "Needs attention";
  return "Priority area";
}

export default function Assessment() {
  const router = useRouter();
  const [requestedArea, setRequestedArea] = useState<string | null>(null);
  const [returnTo, setReturnTo] = useState<string | null>(null);
  const supabase = useMemo(() => createClient(), []);

  const [authChecking, setAuthChecking] = useState(true);
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState<boolean | null>(null);
  const [saveError, setSaveError] = useState("");
  const [shareMessage, setShareMessage] = useState("");
  const [selectedArea, setSelectedArea] = useState("All areas");
  const [loadError, setLoadError] = useState("");

  const resultRef = useRef<HTMLDivElement | null>(null);
  const saveStartedRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setRequestedArea(params.get("area"));
    setReturnTo(params.get("returnTo"));
    let active = true;

    (async () => {
      try {
        const { data, error } = await supabase.auth.getUser();

        if (!active) return;

        if (error || !data.user) {
          router.replace(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
          return;
        }

        setAuthChecking(false);

        const [{ data: areaData, error: areaError }, questionResult] =
          await Promise.all([
            supabase
              .from("security_areas")
              .select("id, name, sort_order")
              .eq("active", true)
              .order("sort_order", { ascending: true }),
            supabase
              .from("security_assessment_questions")
              .select(
                "id, slug, question, help_text, category, sort_order, security_area_id, security_topic_id, not_applicable_allowed",
              )
              .eq("active", true)
              .order("sort_order", { ascending: true }),
          ]);

        if (areaError) throw areaError;

        let questionData = questionResult.data;
        let questionError = questionResult.error;

        if (questionError) {
          console.warn(
            "Assessment question query with applicability flag failed; retrying without the optional column.",
            questionError,
          );

          const fallback = await supabase
            .from("security_assessment_questions")
            .select(
              "id, slug, question, help_text, category, sort_order, security_area_id, security_topic_id",
            )
            .eq("active", true)
            .order("sort_order", { ascending: true });

          questionData = (fallback.data ?? []).map((row) => ({
            ...row,
            not_applicable_allowed: false,
          }));
          questionError = fallback.error;
        }

        if (questionError) throw questionError;

        const loadedAreas = (areaData ?? []) as Area[];
        const areaNames = new Map(loadedAreas.map((area) => [area.id, area.name]));

        const loadedQuestions: Question[] = (questionData ?? []).map((row) => ({
          ...(row as Omit<Question, "areaName">),
          areaName: row.security_area_id
            ? areaNames.get(row.security_area_id) ?? row.category
            : row.category,
        }));

        if (!loadedQuestions.length) {
          throw new Error("No active assessment questions are available.");
        }

        setAreas(loadedAreas);
        setQuestions(loadedQuestions);
      } catch (error) {
        console.error("Assessment loading error:", error);

        const errorDetails =
          error && typeof error === "object"
            ? error as {
                message?: string;
                code?: string;
                details?: string;
                hint?: string;
              }
            : null;

        const message =
          error instanceof Error
            ? error.message
            : errorDetails?.message ||
              errorDetails?.details ||
              errorDetails?.hint ||
              "We could not load the assessment right now.";

        if (active) {
          setLoadError(message);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [router, supabase]);

  useEffect(() => {
    if (requestedArea && areas.some((area) => area.name === requestedArea)) {
      setSelectedArea(requestedArea);
    }
  }, [areas, requestedArea]);

  const answeredCount = Object.keys(answers).length;

  const visibleQuestions = useMemo(
    () =>
      selectedArea === "All areas"
        ? questions
        : questions.filter((question) => question.areaName === selectedArea),
    [questions, selectedArea],
  );

  // A selected security area is a complete assessment mode in its own right.
  // All areas retains the full 100-question assessment.
  const assessmentQuestions = visibleQuestions;

  const answeredAssessmentCount = assessmentQuestions.filter(
    (question) => Boolean(answers[question.id]),
  ).length;

  const assessmentIsComplete =
    assessmentQuestions.length > 0 &&
    answeredAssessmentCount === assessmentQuestions.length;

  const assessmentLabel =
    selectedArea === "All areas"
      ? "Full Security Health Check"
      : selectedArea + " Security Check";

  const categoryResults = useMemo<CategoryResult[]>(() => {
    return areas.map((area) => {
      const areaQuestions = questions.filter(
        (question) => question.security_area_id === area.id,
      );

      const areaAnswers = areaQuestions
        .map((question) => answers[question.id])
        .filter(Boolean) as Answer[];

      const applicableAnswers = areaAnswers.filter(
        (answer) => answer !== "not_applicable",
      );

      const yesCount = applicableAnswers.filter(
        (answer) => answer === "yes",
      ).length;

      const score =
        applicableAnswers.length > 0
          ? Math.round((yesCount / applicableAnswers.length) * 100)
          : null;

      return {
        name: area.name,
        score,
        status:
          score === null
            ? areaAnswers.length === areaQuestions.length && areaQuestions.length > 0
              ? "Not applicable"
              : "Not assessed"
            : statusFor(score),
        answeredCount: areaAnswers.length,
        applicableCount: applicableAnswers.length,
        notApplicableCount: areaAnswers.filter(
          (answer) => answer === "not_applicable",
        ).length,
      };
    });
  }, [answers, areas, questions]);

  const applicableQuestions = useMemo(
    () =>
      assessmentQuestions.filter(
        (question) =>
          answers[question.id] && answers[question.id] !== "not_applicable",
      ),
    [answers, assessmentQuestions],
  );

  const score = useMemo(() => {
    if (!submitted || applicableQuestions.length === 0) return 0;

    const yesCount = applicableQuestions.filter(
      (question) => answers[question.id] === "yes",
    ).length;

    return Math.round((yesCount / applicableQuestions.length) * 100);
  }, [answers, applicableQuestions, submitted]);

  const learningByArea = useMemo(() => {
    const map = new Map<string, (typeof LEARNING_MODULES)[number]>();
    for (const module of LEARNING_MODULES) if (!map.has(module.assessmentArea ?? module.area)) map.set(module.assessmentArea ?? module.area, module);
    return map;
  }, []);

  const priorityCategories = useMemo(
    () =>
      categoryResults
        .filter((category) => category.score !== null)
        .sort((a, b) => (a.score ?? 0) - (b.score ?? 0))
        .slice(0, 3),
    [categoryResults],
  );

  function answer(questionId: string, value: Answer) {
    const next = { ...answers, [questionId]: value };
    setAnswers(next);
    setSaved(null);
    setSaveError("");

    const completedQuestionCount = assessmentQuestions.filter(
      (question) => Boolean(next[question.id]),
    ).length;

    if (
      assessmentQuestions.length > 0 &&
      completedQuestionCount === assessmentQuestions.length
    ) {
      setSubmitted(true);
    }
  }

  function resetAssessment() {
    setAnswers({});
    setSubmitted(false);
    setSaved(null);
    setSaveError("");
    setShareMessage("");
    saveStartedRef.current = false;
    setSelectedArea("All areas");

    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
  }

  async function challengeFriend() {
    const challengeUrl = `${window.location.origin}/assessment`;
    const shareTitle = "VERIFY BEFORE YOU TRUST | Security Health Check";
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
      if (error instanceof DOMException && error.name === "AbortError") return;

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

      const riskLevel = score >= 80 ? "low" : score >= 60 ? "moderate" : "high";

      const { data: savedAssessment, error: assessmentError } = await supabase
        .from("security_assessments")
        .insert({
          user_id: user.id,
          score,
          risk_level: riskLevel,
          assessment_scope: selectedArea === "All areas" ? "all" : "area",
          security_area_id:
            selectedArea === "All areas"
              ? null
              : areas.find((area) => area.name === selectedArea)?.id ?? null,
          completed_at: new Date().toISOString(),
        })
        .select("id")
        .single();

      if (assessmentError) throw assessmentError;
      if (!savedAssessment) {
        throw new Error("The assessment record could not be created.");
      }

      const answerRows = assessmentQuestions.map((question) => {
        const value = answers[question.id];

        if (!value) {
          throw new Error(
            "One or more assessment answers are missing. Please complete every question.",
          );
        }

        return {
          assessment_id: savedAssessment.id,
          question_id: question.id,
          answer: value,
          explanation_viewed: false,
        };
      });

      const { error: answersError } = await supabase
        .from("assessment_answers")
        .insert(answerRows);

      if (answersError) throw answersError;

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
      saveStartedRef.current = false;
    }
  }

  useEffect(() => {
    if (!submitted || saveStartedRef.current || !assessmentIsComplete) return;
    void saveAssessment();
  }, [submitted, assessmentIsComplete]);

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

  if (authChecking || loading) {
    return (
      <main>
        <section className="section narrow">
          <div className="form">
            <div className="eyebrow">SECURITY HEALTH CHECK</div>
            <h1>Preparing your assessment…</h1>
            <p>
              Loading the current security questions and checking your secure
              session.
            </p>
          </div>
        </section>
      </main>
    );
  }

  if (loadError) {
    return (
      <main>
        <section className="section narrow">
          <div className="notice">
            <div className="eyebrow">SECURITY HEALTH CHECK</div>
            <h1>We could not load the assessment.</h1>
            <p>{loadError}</p>
            <button
              type="button"
              className="button primary"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </div>
        </section>
      </main>
    );
  }

  let scoreLabel = "Needs attention";
  let scoreClass = "high";

  if (score >= 80) {
    scoreLabel = "Strong security habits";
    scoreClass = "low";
  } else if (score >= 60) {
    scoreLabel = "Good foundation";
    scoreClass = "medium";
  }

  return (
    <main>
      <Hero
        eyebrow="PERSONAL SECURITY CHECK"
        title="Find your biggest security gaps."
      >
        Answer honestly. This assessment covers the platform's ten master
        security areas and is designed to check practical security habits
        across the scope of each area.
      </Hero>

      <section className="section narrow">
        {!submitted ? (
          <>
            <div style={{ marginBottom: "1.5rem" }}>
              <strong>
                {selectedArea === "All areas"
                  ? answeredCount + " of " + questions.length + " answered"
                  : answeredAssessmentCount +
                    " of " +
                    assessmentQuestions.length +
                    " answered in " +
                    selectedArea}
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

              {areas.map((area) => (
                <button
                  type="button"
                  key={area.id}
                  className={`button assessment-area-button ${
                    selectedArea === area.name ? "primary" : "secondary"
                  }`}
                  onClick={() => setSelectedArea(area.name)}
                >
                  {area.name}
                </button>
              ))}
            </div>

            <div className="assessment-area-notice" role="status">
              <span className="assessment-area-notice-icon" aria-hidden="true">
                ▮▮▮
              </span>
              <strong>
                {visibleQuestions.length} question
                {visibleQuestions.length === 1 ? "" : "s"} in {selectedArea}
              </strong>
            </div>

            <div className="assessment-scope-note">
              <strong style={{ display: "block", marginBottom: "0.35rem" }}>
                What this assessment covers
              </strong>
              <span>
                Questions are mapped to the security topics inside each area.
                A high score means the applicable practices covered here were
                marked positively; it does not mean that every possible
                cybersecurity risk has been eliminated.
              </span>
            </div>

            <div className="questions">
              {visibleQuestions.map((q) => {
                const currentAnswer = answers[q.id];

                return (
                  <article className="question" key={q.id}>
                    <div>
                      <small>
                        {q.areaName} · {q.sort_order}/{questions.length}
                      </small>

                      <h3>{q.question}</h3>

                      <Explain term="Why does this matter?">
                        <p>
                          {q.help_text ??
                            "This control helps reduce a practical security risk."}
                        </p>
                      </Explain>

                      {currentAnswer && (
                        <p
                          style={{
                            marginTop: "0.8rem",
                            fontWeight: 700,
                          }}
                        >
                          {currentAnswer === "yes"
                            ? "Good. Keep this security practice in place."
                            : currentAnswer === "no"
                              ? "This is a security gap worth addressing."
                              : currentAnswer === "not_sure"
                                ? "You are not certain this protection is in place. Verify it before treating it as protected."
                                : "This question is excluded from your score because you marked it not applicable."}
                        </p>
                      )}
                    </div>

                    <div className="assessment-answer-actions">
                      <button
                        type="button"
                        className={`button assessment-answer-button ${
                          currentAnswer === "yes" ? "primary" : "secondary"
                        }`}
                        onClick={() => answer(q.id, "yes")}
                      >
                        Yes
                      </button>

                      <button
                        type="button"
                        className={`button assessment-answer-button ${
                          currentAnswer === "no" ? "primary" : "secondary"
                        }`}
                        onClick={() => answer(q.id, "no")}
                      >
                        No
                      </button>

                      <button
                        type="button"
                        className={`button assessment-answer-button ${
                          currentAnswer === "not_sure" ? "primary" : "secondary"
                        }`}
                        onClick={() => answer(q.id, "not_sure")}
                      >
                        Not sure
                      </button>

                      {q.not_applicable_allowed && (
                        <button
                          type="button"
                          className={`button assessment-answer-button ${
                            currentAnswer === "not_applicable"
                              ? "primary"
                              : "secondary"
                          }`}
                          onClick={() => answer(q.id, "not_applicable")}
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
        ) : (
          <div className="assessment-result-section" ref={resultRef}>
            <div className="score">
              <div className={`score-number ${scoreClass}`}>{score}</div>

              <div>
                <small>SECURITY HEALTH SCORE</small>
                <h2>{scoreLabel}</h2>
                <p>
                  Your score is based on the applicable practices covered by
                  the current assessment. Questions marked “Not applicable”
                  are excluded from the score.
                </p>
              </div>
            </div>

            <div className="callout">
              <strong>
                {selectedArea === "All areas"
                  ? "Your priority areas"
                  : "Your " + selectedArea + " result"}
              </strong>
              <p>
                {selectedArea === "All areas"
                  ? "These are the areas with your lowest applicable scores. Start with these rather than trying to fix everything at once."
                  : "This result reflects only your responses to the " +
                    selectedArea +
                    " questions."}
              </p>

              <ul style={{ margin: "0.9rem 0 0", paddingLeft: "1.25rem" }}>
                {(selectedArea === "All areas"
                  ? priorityCategories
                  : priorityCategories.filter(
                      (category) => category.name === selectedArea,
                    )
                ).map((category) => (
                  <li key={category.name} style={{ marginBottom: "0.45rem" }}>
                    <strong>{category.name}</strong> <span>Score: {category.score}%</span>
                  </li>
                ))}
              </ul>
            </div>

            <section style={{ marginTop: "1.5rem" }}>
              <h2>
                {selectedArea === "All areas"
                  ? "Your security areas"
                  : selectedArea + " results"}
              </h2>
              <p>
                {selectedArea === "All areas"
                  ? "Here are your results across key areas of cybersecurity. Each area is based on the questions in this assessment and shows how well you’re currently protected."
                  : "Here is your result for " +
                    selectedArea +
                    ", based only on the applicable questions in this focused assessment."}
              </p>

              <div className="grid">
                {(selectedArea === "All areas"
                  ? categoryResults
                  : categoryResults.filter(
                      (category) => category.name === selectedArea,
                    )
                ).map((category) => (
                  <article className="card" key={category.name}>
                    <small>{category.name.toUpperCase()}</small>

                    {category.score === null ? (
                      <>
                        <h3>{category.status}</h3>
                        <p>
                          {category.status === "Not applicable"
                            ? "All questions in this area were marked not applicable, so the area was excluded from scoring."
                            : "This area has not yet been assessed."}
                        </p>
                      </>
                    ) : (
                      <>
                        <h3>{category.score}%</h3>
                        <p>{category.status}</p>
                        <small>
                          {category.applicableCount} applicable question
                          {category.applicableCount === 1 ? "" : "s"}
                        </small>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </section>

            <section className="assessment-next-steps">
              <div className="eyebrow">WHAT TO DO NEXT</div>
              <h2>Turn your result into action.</h2>
              <p>Your assessment identifies where to strengthen your security habits. Use the matching Learning Center module to learn the control, practise it, and then reassess the same area.</p>
              <div className="assessment-next-step-grid">
                {(selectedArea === "All areas" ? priorityCategories : priorityCategories.filter((category) => category.name === selectedArea)).map((category) => {
                  const module = learningByArea.get(category.name);
                  if (!module) return null;
                  return (
                    <article className="card assessment-next-step" key={category.name}>
                      <small>{category.name.toUpperCase()}</small>
                      <h3>{module.title}</h3>
                      <p>{module.improveFocus}</p>
                      <div className="assessment-next-step-actions">
                        <a className="button primary" href={`/learn/${module.slug}`}>Open learning module →</a>
                        <a className="button secondary" href={`/assessment?area=${encodeURIComponent(category.name)}&returnTo=${encodeURIComponent(`/learn/${module.slug}`)}`}>Reassess later →</a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <div className="callout">
              <strong>Important: what 100% means</strong>
              <p>
                A 100% result means you answered “Yes” to every applicable
                practice in the current assessment scope. It is a strong
                snapshot of the controls we test here, but it is not a
                guarantee that you have zero cybersecurity risk. Threats,
                technology and personal circumstances change, so the Knowledge
                Center and practical simulations remain part of the learning
                path.
              </p>
            </div>

            <Explain term="Why does this assessment matter?">
              <p>
                Security is not one setting or one application. It is a
                collection of habits involving accounts, devices, networks,
                payments, privacy, identity, recovery, verification and
                organizational controls.
              </p>
              <p>
                The assessment therefore follows the same master security-area
                structure used by the Security Hub, Knowledge Center and
                practical simulations.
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
                <strong>{assessmentLabel} saved securely.</strong>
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
              {returnTo ? (
                <button
                  type="button"
                  className="button primary"
                  onClick={() => router.push(returnTo)}
                >
                  Return to learning module →
                </button>
              ) : null}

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
                aria-label="Challenge a friend to take the Security Health Check"
              >
                <Share2 size={17} strokeWidth={2.25} aria-hidden="true" />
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
      <style>{`
        .assessment-next-steps { margin-top: 1.75rem; padding: 1.1rem; border: 1px solid #c9dce8; border-left: 4px solid var(--gold); border-radius: .75rem; background: #f8fbfc; }
        .assessment-next-steps h2 { margin: .2rem 0 .35rem; }
        .assessment-next-steps > p { color: #52656f; max-width: 70ch; }
        .assessment-next-step-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: .8rem; margin-top: 1rem; }
        .assessment-next-step { display:flex; flex-direction:column; }
        .assessment-next-step h3 { margin: .3rem 0; color: var(--blue2); }
        .assessment-next-step p { color:#52656f; flex:1; }
        .assessment-next-step-actions { display:flex; flex-wrap:wrap; gap:.55rem; margin-top:.7rem; }
        .assessment-next-step-actions .button { white-space:nowrap; }
        @media(max-width:800px){ .assessment-next-step-grid{grid-template-columns:1fr;} }
      `}</style>
    </main>
  );
}
