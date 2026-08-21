"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Hero, Explain } from "@/components/ui";
import { createClient } from "@supabase/supabase-js";

type Choice = {
  text: string;
};

type Scenario = {
  id: string;
  slug: string;
  title: string;
  category: string;
  region: string;
  difficulty: string;
  scenario_text: string;
  choices: Choice[];
  best_choice_index: number;
  explanation: string;
  learning_objective: string;
  warning_signs: string[];
  sort_order: number;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

function difficultyLabel(value: string) {
  switch (value) {
    case "beginner":
      return "Beginner";
    case "intermediate":
      return "Intermediate";
    case "advanced":
      return "Advanced";
    default:
      return value;
  }
}

function scoreMessage(score: number, total: number) {
  const percentage = total ? Math.round((score / total) * 100) : 0;

  if (percentage >= 90) {
    return {
      title: "Excellent security instincts.",
      text: "You consistently recognized the safest response. Keep applying the same verification habits in real situations.",
      level: "Excellent",
    };
  }

  if (percentage >= 75) {
    return {
      title: "Strong performance.",
      text: "You showed good security awareness, with a few situations that are worth practicing again.",
      level: "Strong",
    };
  }

  if (percentage >= 50) {
    return {
      title: "Keep practicing.",
      text: "You have some good instincts, but several situations still deserve more attention.",
      level: "Developing",
    };
  }

  return {
    title: "More practice is needed.",
    text: "The safest response was missed in several situations. Slow down, recognize the warning signs and verify before acting.",
    level: "Needs attention",
  };
}

export default function Simulations() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [score, setScore] = useState(0);
  const [attemptId, setAttemptId] = useState<string | null>(null);

  const [savingAnswer, setSavingAnswer] = useState(false);
  const [completed, setCompleted] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);

  /*
   * Load active simulation scenarios from Supabase.
   */
  useEffect(() => {
    async function loadScenarios() {
      setLoading(true);
      setError("");

      if (!supabase) {
        setError(
          "Supabase is not configured. Check your public Supabase environment variables."
        );
        setLoading(false);
        return;
      }

      try {
        const { data: scenarioData, error: scenarioError } = await supabase
          .from("simulation_scenarios")
          .select(
            "id, slug, title, category, region, difficulty, scenario_text, choices, best_choice_index, explanation, learning_objective, warning_signs, sort_order, active"
          )
          .eq("active", true)
          .order("sort_order", { ascending: true });

        if (scenarioError) {
          console.error("Simulation scenarios error:", {
            message: scenarioError.message,
            details: scenarioError.details,
            hint: scenarioError.hint,
            code: scenarioError.code,
          });

          setError(
            scenarioError.message ||
              "We could not load the simulations right now. Please refresh and try again."
          );

          setLoading(false);
          return;
        }

        const normalizedScenarios: Scenario[] = (scenarioData ?? [])
          .filter((row) => row.active === true)
          .map((row) => {
            const rawChoices = Array.isArray(row.choices)
              ? row.choices
              : [];

            const choices: Choice[] = rawChoices
              .map((choice: unknown) => {
                if (
                  typeof choice === "object" &&
                  choice !== null &&
                  "text" in choice &&
                  typeof (choice as { text?: unknown }).text === "string"
                ) {
                  return {
                    text: (choice as { text: string }).text,
                  };
                }

                if (typeof choice === "string") {
                  return { text: choice };
                }

                return null;
              })
              .filter((choice): choice is Choice => choice !== null);

            const warningSigns = Array.isArray(row.warning_signs)
              ? row.warning_signs.filter(
                  (warning): warning is string =>
                    typeof warning === "string"
                )
              : [];

            return {
              id: row.id,
              slug: row.slug,
              title: row.title,
              category: row.category,
              region: row.region,
              difficulty: row.difficulty,
              scenario_text: row.scenario_text,
              choices,
              best_choice_index: row.best_choice_index,
              explanation: row.explanation,
              learning_objective: row.learning_objective,
              warning_signs: warningSigns,
              sort_order: row.sort_order,
            };
          })
          .filter(
            (scenario) =>
              scenario.choices.length > 0 &&
              scenario.best_choice_index >= 0 &&
              scenario.best_choice_index < scenario.choices.length
          );

        setScenarios(normalizedScenarios);

        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError) {
          console.warn(
            "Simulation authentication lookup:",
            authError.message
          );
        }

        setUserId(authData.user?.id ?? null);
      } catch (err) {
        console.error("Simulation loading error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading the simulation center."
        );
      } finally {
        setLoading(false);
      }
    }

    loadScenarios();
  }, []);

  const currentScenario = scenarios[currentIndex];

  const percentage = useMemo(() => {
    if (!scenarios.length) return 0;

    return Math.round((score / scenarios.length) * 100);
  }, [score, scenarios.length]);

  async function createAttemptIfNeeded() {
    if (!supabase || !userId) return null;

    if (attemptId) {
      return attemptId;
    }

    const { data, error: attemptError } = await supabase
      .from("simulation_attempts")
      .insert({
        user_id: userId,
        score: 0,
      })
      .select("id")
      .single();

    if (attemptError) {
      console.error("Could not create simulation attempt:", {
        message: attemptError.message,
        details: attemptError.details,
        hint: attemptError.hint,
        code: attemptError.code,
      });

      return null;
    }

    setAttemptId(data.id);

    return data.id;
  }

  async function saveAnswer(
    activeAttemptId: string,
    scenarioId: string,
    choiceIndex: number,
    points: number
  ) {
    if (!supabase) return;

    const { error: answerError } = await supabase
      .from("simulation_answers")
      .insert({
        attempt_id: activeAttemptId,
        scenario_id: scenarioId,
        choice_index: choiceIndex,
        points,
      });

    if (answerError) {
      console.error("Could not save simulation answer:", {
        message: answerError.message,
        details: answerError.details,
        hint: answerError.hint,
        code: answerError.code,
      });
    }
  }

  async function handleChoice(choiceIndex: number) {
    if (!currentScenario || selectedIndex !== null || savingAnswer) {
      return;
    }

    setSavingAnswer(true);
    setSelectedIndex(choiceIndex);

    const isCorrect =
      choiceIndex === currentScenario.best_choice_index;

    const newScore = isCorrect ? score + 1 : score;

    if (isCorrect) {
      setScore(newScore);
    }

    if (userId && supabase) {
      const activeAttemptId = await createAttemptIfNeeded();

      if (activeAttemptId) {
        await saveAnswer(
          activeAttemptId,
          currentScenario.id,
          choiceIndex,
          isCorrect ? 1 : 0
        );

        if (currentIndex === scenarios.length - 1) {
          const { error: finalScoreError } = await supabase
            .from("simulation_attempts")
            .update({
              score: newScore,
              completed_at: new Date().toISOString(),
            })
            .eq("id", activeAttemptId);

          if (finalScoreError) {
            console.error(
              "Could not save final simulation score:",
              {
                message: finalScoreError.message,
                details: finalScoreError.details,
                hint: finalScoreError.hint,
                code: finalScoreError.code,
              }
            );
          }
        }
      }
    }

    setSavingAnswer(false);
  }

  function nextScenario() {
    if (currentIndex >= scenarios.length - 1) {
      setCompleted(true);
      return;
    }

    setCurrentIndex((value) => value + 1);
    setSelectedIndex(null);
  }

  function previousScenario() {
    /*
     * Do not allow going backwards after answering.
     * This prevents duplicate answers and accidental score changes.
     */
    if (currentIndex === 0 || selectedIndex !== null) return;

    setCurrentIndex((value) => value - 1);
    setSelectedIndex(null);
  }

  function restartSimulation() {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setAttemptId(null);
    setCompleted(false);
  }

  if (loading) {
    return (
      <main>
        <Hero
          eyebrow="SIMULATION & LEARNING CENTER"
          title="Practice before the real threat arrives."
        >
          Learn to recognize suspicious situations before they become
          real-world problems.
        </Hero>

        <section className="section narrow">
          <div className="sim">
            <p>Loading your security simulations...</p>
          </div>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <Hero
          eyebrow="SIMULATION & LEARNING CENTER"
          title="Practice before the real threat arrives."
        >
          Learn to recognize suspicious situations before they become
          real-world problems.
        </Hero>

        <section className="section narrow">
          <div className="sim">
            <div className="feedback">
              <strong>Simulation center unavailable</strong>
              <p>{error}</p>
            </div>

            <button
              onClick={() => window.location.reload()}
              style={{ marginTop: "1rem" }}
            >
              Try again
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (!scenarios.length) {
    return (
      <main>
        <Hero
          eyebrow="SIMULATION & LEARNING CENTER"
          title="Practice before the real threat arrives."
        >
          Learn to recognize suspicious situations before they become
          real-world problems.
        </Hero>

        <section className="section narrow">
          <div className="sim">
            <h2>No simulations available</h2>

            <p>
              There are currently no active simulation scenarios available.
            </p>
          </div>
        </section>
      </main>
    );
  }

  /*
   * FINAL RESULTS
   */
  if (completed) {
    const result = scoreMessage(score, scenarios.length);

    const missed = scenarios.length - score;

    return (
      <main>
        <Hero
          eyebrow="SIMULATION RESULTS"
          title="Your security practice result."
        >
          Review your performance and identify where you can improve.
        </Hero>

        <section className="section narrow">
          <div className="sim">

            {/* SCORE */}
            <div
              style={{
                textAlign: "center",
                padding: "1.5rem 1rem",
                marginBottom: "1.5rem",
              }}
            >
              <small
                style={{
                  letterSpacing: "0.12em",
                  fontWeight: 700,
                }}
              >
                YOUR SECURITY SCORE
              </small>

              <div
                style={{
                  fontSize: "4rem",
                  lineHeight: 1,
                  fontWeight: 800,
                  marginTop: "0.75rem",
                }}
              >
                {percentage}%
              </div>

              <p
                style={{
                  marginTop: "0.75rem",
                  fontWeight: 700,
                }}
              >
                {score}/{scenarios.length} scenarios answered correctly
              </p>
            </div>

            {/* PERFORMANCE LEVEL */}
            <div
              className="feedback"
              style={{
                marginBottom: "1.5rem",
                textAlign: "center",
              }}
            >
              <strong>{result.level}</strong>

              <h2
                style={{
                  marginTop: "0.5rem",
                  marginBottom: "0.75rem",
                }}
              >
                {result.title}
              </h2>

              <p>{result.text}</p>
            </div>

            {/* QUICK BREAKDOWN */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(140px, 1fr))",
                gap: "0.75rem",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  padding: "1rem",
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                  borderRadius: "12px",
                }}
              >
                <small>Correct</small>

                <div
                  style={{
                    fontSize: "1.75rem",
                    fontWeight: 800,
                    marginTop: "0.25rem",
                  }}
                >
                  {score}
                </div>
              </div>

              <div
                style={{
                  padding: "1rem",
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                  borderRadius: "12px",
                }}
              >
                <small>Needs practice</small>

                <div
                  style={{
                    fontSize: "1.75rem",
                    fontWeight: 800,
                    marginTop: "0.25rem",
                  }}
                >
                  {missed}
                </div>
              </div>

              <div
                style={{
                  padding: "1rem",
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                  borderRadius: "12px",
                }}
              >
                <small>Total</small>

                <div
                  style={{
                    fontSize: "1.75rem",
                    fontWeight: 800,
                    marginTop: "0.25rem",
                  }}
                >
                  {scenarios.length}
                </div>
              </div>
            </div>

            {/* SECURITY PRINCIPLE */}
            <div
              className="feedback"
              style={{
                marginBottom: "1.5rem",
              }}
            >
              <strong>Security principle to remember</strong>

              <p>
                When a situation involves urgency, money, credentials,
                verification codes or recovery information, pause and
                verify before you act.
              </p>
            </div>

            {/* NEXT STEP */}
            <div
              style={{
                padding: "1rem",
                borderRadius: "12px",
                border: "1px solid rgba(0, 91, 130, 0.15)",
                background: "rgba(0, 91, 130, 0.04)",
                marginBottom: "1.5rem",
              }}
            >
              <strong>Recommended next step</strong>

              <p style={{ marginTop: "0.5rem" }}>
                {percentage >= 75
                  ? "Keep practicing unfamiliar scenarios and continue applying verification habits in real situations."
                  : "Practice the simulations again and pay particular attention to urgency, identity, payment requests, links, codes and recovery information."}
              </p>
            </div>

            <p
              style={{
                textAlign: "center",
                fontWeight: 800,
                marginBottom: "1.25rem",
              }}
            >
              VERIFY BEFORE YOU TRUST.
            </p>

            {/* ACTIONS */}
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                flexWrap: "wrap",
              }}
            >
              <button onClick={restartSimulation}>
                Practice again
              </button>

              <Link
                href="/security-hub"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0.7rem 1rem",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                Return to Security Hub
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const isCorrect =
    selectedIndex !== null &&
    selectedIndex === currentScenario.best_choice_index;

  return (
    <main>
      <Hero
        eyebrow="SIMULATION & LEARNING CENTER"
        title="Practice before the real threat arrives."
      >
        Test your instincts against realistic security situations before you
        face them in real life.
      </Hero>

      <section className="section narrow">
        <div className="sim">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "1rem",
            }}
          >
            <small>
              {currentScenario.region} · Scenario {currentIndex + 1} of{" "}
              {scenarios.length}
            </small>

            <small>
              Score: {score}/{scenarios.length}
            </small>
          </div>

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginBottom: "1rem",
            }}
          >
            <span className="tag">{currentScenario.category}</span>

            <span className="tag">
              {difficultyLabel(currentScenario.difficulty)}
            </span>
          </div>

          <h2>{currentScenario.title}</h2>

          <p>{currentScenario.scenario_text}</p>

          <div className="choices">
            {currentScenario.choices.map((choice, index) => {
              const selected = selectedIndex === index;
              const correct =
                index === currentScenario.best_choice_index;

              return (
                <button
                  key={index}
                  disabled={selectedIndex !== null}
                  onClick={() => handleChoice(index)}
                  style={{
                    fontWeight:
                      selected || (selectedIndex !== null && correct)
                        ? 700
                        : undefined,

                    opacity:
                      selectedIndex !== null &&
                      !selected &&
                      !correct
                        ? 0.75
                        : 1,
                  }}
                >
                  {choice.text}
                </button>
              );
            })}
          </div>

          {selectedIndex !== null && (
            <div
              className="feedback"
              style={{ marginTop: "1rem" }}
            >
              <strong>
                {isCorrect
                  ? "Correct."
                  : "Not the safest choice."}
              </strong>

              <p>{currentScenario.explanation}</p>
            </div>
          )}

          <Explain term="Why this matters">
            {currentScenario.learning_objective}
          </Explain>

          {selectedIndex !== null &&
            currentScenario.warning_signs?.length > 0 && (
              <div
                style={{
                  marginTop: "1rem",
                  padding: "1rem",
                  borderRadius: "12px",
                  border: "1px solid rgba(0, 91, 130, 0.15)",
                  background: "rgba(0, 91, 130, 0.04)",
                }}
              >
                <strong>Warning signs to notice</strong>

                <ul style={{ marginTop: "0.75rem" }}>
                  {currentScenario.warning_signs.map(
                    (warning, index) => (
                      <li key={index}>{warning}</li>
                    )
                  )}
                </ul>
              </div>
            )}

          <div className="pager">
            <button
              disabled={
                currentIndex === 0 || selectedIndex !== null
              }
              onClick={previousScenario}
            >
              ← Previous
            </button>

            <button
              disabled={selectedIndex === null || savingAnswer}
              onClick={nextScenario}
            >
              {currentIndex === scenarios.length - 1
                ? "View results →"
                : "Next →"}
            </button>
          </div>

          {savingAnswer && (
            <small
              style={{
                display: "block",
                marginTop: "0.75rem",
              }}
            >
              Saving your response...
            </small>
          )}
        </div>
      </section>
    </main>
  );
}