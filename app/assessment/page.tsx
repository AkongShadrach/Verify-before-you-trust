"use client";

import { useEffect, useRef, useState } from "react";
import { Hero, Explain } from "@/components/ui";
import { supabase } from "@/lib/supabase";

type CategoryKey =
  | "account"
  | "communication"
  | "financial"
  | "device"
  | "privacy"
  | "digital"
  | "recovery";

type AssessmentQuestion = {
  slug: string;
  question: string;
  category: CategoryKey;
  explanation: React.ReactNode;
};

const selectedQuestionSlugs = [
  "unique-passwords",
  "mfa-enabled",
  "recovery-method",
  "link-verification",
  "urgency-pressure",
  "payment-verification",
  "pos-verification",
  "screen-lock",
  "public-wifi",
  "social-media-privacy",
  "crypto-secrets",
  "incident-plan",
];

const categoryInfo: Record<
  CategoryKey,
  { title: string; icon: string }
> = {
  account: { title: "Account Security", icon: "🔐" },
  communication: { title: "Communication Security", icon: "🔎" },
  financial: { title: "Financial Security", icon: "💳" },
  device: { title: "Device & Network Security", icon: "📱" },
  privacy: { title: "Privacy", icon: "🔒" },
  digital: { title: "Digital Asset Security", icon: "₿" },
  recovery: { title: "Recovery Readiness", icon: "🚨" },
};

const categoryForSlug: Record<string, CategoryKey> = {
  "unique-passwords": "account",
  "mfa-enabled": "account",
  "recovery-method": "account",
  "link-verification": "communication",
  "urgency-pressure": "communication",
  "payment-verification": "financial",
  "pos-verification": "financial",
  "screen-lock": "device",
  "public-wifi": "device",
  "social-media-privacy": "privacy",
  "crypto-secrets": "digital",
  "incident-plan": "recovery",
};

const explanations: Record<string, React.ReactNode> = {
  "unique-passwords": (
    <div className="explain-content">
      <h4>What does this mean?</h4>
      <p>
        A unique password is used for only one account. Important accounts
        such as your email, banking, social media and work accounts should not
        all share the same password.
      </p>
      <h4>Why does it matter?</h4>
      <p>
        If one service is breached and a reused password is exposed, criminals
        may try that same password on your other accounts.
      </p>
      <h4>Simple example</h4>
      <p>
        Someone obtains your password from an unrelated website and tries it
        on your email. If it works, they may use your email to reset other
        accounts.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Use a different password for every important account.</li>
        <li>Make important passwords long and difficult to guess.</li>
        <li>Consider using a reputable password manager.</li>
        <li>Change a password if you believe it has been exposed.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> One password should not be
        the key to your entire digital life.
      </p>
    </div>
  ),

  "mfa-enabled": (
    <div className="explain-content">
      <h4>What is MFA?</h4>
      <p>
        MFA means Multi-Factor Authentication. It adds another verification
        step after your password, such as an authenticator app, passkey,
        security key or another approved method.
      </p>
      <h4>Why does it matter?</h4>
      <p>
        If someone obtains your password, MFA can provide another barrier
        against unauthorized access.
      </p>
      <h4>Simple example</h4>
      <p>
        Someone tricks you into entering your email password on a fake
        website. Your account also requires another verification factor, so
        the stolen password alone may not be enough.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Enable MFA on your primary email first.</li>
        <li>Protect banking, social media and other important accounts.</li>
        <li>Prefer stronger methods where available.</li>
        <li>Keep recovery methods secure.</li>
        <li>Never give an unexpected verification code to someone else.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Additional verification can
        provide another layer of protection.
      </p>
    </div>
  ),

  "recovery-method": (
    <div className="explain-content">
      <h4>What are recovery methods?</h4>
      <p>
        Recovery methods are the approved ways a service lets you regain
        access after losing a password, device or authentication method.
        Examples include a recovery email, recovery phone number and backup
        codes.
      </p>
      <h4>Why does it matter?</h4>
      <p>
        Good security includes a safe way to recover your own account when
        something goes wrong.
      </p>
      <h4>Simple example</h4>
      <p>
        You lose your phone while travelling and can no longer use an
        authentication method. If your recovery options were never checked,
        regaining access may be difficult.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Review recovery options on important accounts.</li>
        <li>Remove recovery information you no longer control.</li>
        <li>Store backup codes somewhere secure.</li>
        <li>Protect your recovery email itself.</li>
        <li>Never give recovery codes to unexpected contacts.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Know how you will get back
        into your account before you actually need recovery.
      </p>
    </div>
  ),

  "link-verification": (
    <div className="explain-content">
      <h4>What does this mean?</h4>
      <p>
        Before opening an unexpected link, verify where it really leads using
        a trusted route. Do not treat the link supplied in a suspicious
        message as proof that the message is genuine.
      </p>
      <h4>Why does it matter?</h4>
      <p>
        Attackers can make fake login, payment or verification pages look
        convincing and use links to direct you to them.
      </p>
      <h4>Simple example</h4>
      <p>
        A message says your account needs urgent verification and provides a
        link. Instead of clicking it, open the official app yourself and
        check whether there is actually a problem.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Pause before clicking.</li>
        <li>Check the destination independently.</li>
        <li>Open the official app or type a known website yourself.</li>
        <li>Never enter credentials into a page reached from an unexpected link.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> A link is not evidence that
        the person who sent it is genuine.
      </p>
    </div>
  ),

  "urgency-pressure": (
    <div className="explain-content">
      <h4>What does this mean?</h4>
      <p>
        Urgency or fear can push you to act before you have enough time to
        verify what is happening.
      </p>
      <h4>Why does it matter?</h4>
      <p>
        Scammers often use deadlines, threats or emotional pressure to bypass
        normal decision-making.
      </p>
      <h4>Simple Nigerian example</h4>
      <p>
        Someone claims to be from your bank and says your account will be
        blocked unless you act immediately. The safest response is to stop and
        verify the claim through the bank's official channel.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Pause.</li>
        <li>Do not let the sender's deadline replace your verification process.</li>
        <li>Contact the organization through a trusted route.</li>
        <li>Do not approve payments or disclose secrets while under pressure.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Pressure is not proof.
      </p>
    </div>
  ),

  "payment-verification": (
    <div className="explain-content">
      <h4>What does this mean?</h4>
      <p>
        Before sending money, independently verify the recipient, exact amount
        and purpose of the transaction.
      </p>
      <h4>Why does it matter?</h4>
      <p>
        Fraudsters can manipulate payment requests, screenshots, invoices,
        account details and transaction instructions.
      </p>
      <h4>Simple example</h4>
      <p>
        A person sends new bank details and says they are replacing an old
        account number. Instead of transferring immediately, verify the change
        with the person or organization using a contact route you already
        trust.
      </p>
      <h4>Before authorizing</h4>
      <ol>
        <li>Confirm the recipient.</li>
        <li>Confirm the exact amount.</li>
        <li>Confirm the purpose.</li>
        <li>Review the actual banking or payment interface.</li>
        <li>Do not treat a screenshot as proof of payment.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Verify the recipient, amount
        and reason before money leaves your control.
      </p>
    </div>
  ),

  "pos-verification": (
    <div className="explain-content">
      <h4>Why is this important?</h4>
      <p>
        When using a POS or payment terminal, keep control of the transaction
        and verify the final amount before authorizing it.
      </p>
      <h4>Simple Nigerian example</h4>
      <p>
        Someone asks you to process a ₦1,000 POS transaction. You enter ₦1,000,
        but the terminal is handed back after the amount has been changed.
        If you authorize without checking the displayed amount again, you
        could approve a much larger payment.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Keep the terminal in sight.</li>
        <li>Check the displayed amount before authorization.</li>
        <li>Confirm the recipient and transaction details.</li>
        <li>Keep your receipt or transaction record.</li>
        <li>Do not authorize because someone says they are in a hurry.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Check the actual transaction,
        not merely what someone tells you the transaction should be.
      </p>
    </div>
  ),

  "screen-lock": (
    <div className="explain-content">
      <h4>What does this mean?</h4>
      <p>
        Your phone and computer should require a secure method such as a
        strong passcode, PIN or approved biometric protection before someone
        can use them.
      </p>
      <h4>Why does it matter?</h4>
      <p>
        A lost or stolen unlocked device can expose email, messages, banking
        sessions, saved information and other accounts.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Use a secure screen lock.</li>
        <li>Keep your operating system updated.</li>
        <li>Set a short automatic lock period when appropriate.</li>
        <li>Know how to remotely secure or erase a lost device.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Physical access to a device
        can become digital access to your accounts.
      </p>
    </div>
  ),

  "public-wifi": (
    <div className="explain-content">
      <h4>What does this mean?</h4>
      <p>
        Public Wi-Fi can be useful, but you should avoid unnecessary sensitive
        activity on unfamiliar networks and verify that you are connecting to
        the legitimate network.
      </p>
      <h4>Simple example</h4>
      <p>
        You are at an airport, hotel or café and see several networks with
        similar names. Instead of choosing one at random, confirm the correct
        network with the venue.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Verify the network name when possible.</li>
        <li>Avoid sensitive transactions on unfamiliar networks when practical.</li>
        <li>Use HTTPS and keep your device updated.</li>
        <li>Turn off automatic connection to unknown networks.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Convenience should not remove
        your normal security checks.
      </p>
    </div>
  ),

  "social-media-privacy": (
    <div className="explain-content">
      <h4>What does this measure?</h4>
      <p>
        Privacy settings help control who can see your personal information,
        posts and account details.
      </p>
      <h4>Why does it matter?</h4>
      <p>
        Attackers can use information about your family, workplace, location,
        birthday or activities to make impersonation and social-engineering
        attempts more convincing.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Review who can see your posts and profile information.</li>
        <li>Remove unnecessary public personal details.</li>
        <li>Be careful about publishing travel or location information.</li>
        <li>Review connected apps and account security settings.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Information you publish can
        help someone make a fraudulent message look believable.
      </p>
    </div>
  ),

  "crypto-secrets": (
    <div className="explain-content">
      <h4>What does this mean?</h4>
      <p>
        A wallet recovery phrase, seed phrase or private key is a secret that
        can provide control over digital assets. It should never be shared
        with someone who contacts you asking for it.
      </p>
      <h4>Simple example</h4>
      <p>
        Someone claims to be crypto support and says they need your recovery
        phrase to restore a wallet. A legitimate support process should never
        require you to disclose the secret that controls your wallet.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Never send a recovery phrase or private key to another person.</li>
        <li>Do not store it in ordinary chats or public notes.</li>
        <li>Keep secure offline backups where appropriate.</li>
        <li>Verify wallet software and support channels independently.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Anyone asking for your wallet
        recovery secret deserves extreme suspicion.
      </p>
    </div>
  ),

  "incident-plan": (
    <div className="explain-content">
      <h4>What does this mean?</h4>
      <p>
        Incident readiness means knowing the first safe steps to take if an
        account, phone, payment or other digital asset may have been
        compromised.
      </p>
      <h4>Simple example</h4>
      <p>
        You click a suspicious banking link and enter information before
        realizing the page may be fake. A prepared person knows to stop,
        secure the affected account through the legitimate service, preserve
        evidence and contact the relevant institution through an official
        route.
      </p>
      <h4>What should you do?</h4>
      <ol>
        <li>Stop interacting with the suspicious message or page.</li>
        <li>Secure affected accounts through legitimate channels.</li>
        <li>Change compromised credentials where appropriate.</li>
        <li>Review active sessions and security settings.</li>
        <li>Contact the bank or service if money or financial information is involved.</li>
        <li>Preserve useful evidence such as messages and transaction records.</li>
        <li>Use the Security Emergency guidance when needed.</li>
      </ol>
      <p>
        <strong>VERIFY BEFORE YOU TRUST:</strong> Stop first. Secure second.
        Verify through an independent official channel.
      </p>
    </div>
  ),
};

function getSupabaseErrorMessage(error: unknown): string {
  if (!error) {
    return "We could not save your assessment.";
  }

  if (typeof error === "string") {
    return error;
  }

  if (typeof error === "object") {
    const supabaseError = error as {
      message?: string;
      details?: string;
      hint?: string;
      code?: string;
    };

    if (supabaseError.message) {
      let message = supabaseError.message;

      if (supabaseError.code) {
        message += ` (Code: ${supabaseError.code})`;
      }

      if (supabaseError.details) {
        message += ` ${supabaseError.details}`;
      }

      if (supabaseError.hint) {
        message += ` Hint: ${supabaseError.hint}`;
      }

      return message;
    }

    if (supabaseError.details) return supabaseError.details;
    if (supabaseError.hint) return supabaseError.hint;
    if (supabaseError.code) {
      return `Database error (Code: ${supabaseError.code}).`;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "We could not save your assessment. Please try again.";
}

export default function Assessment() {
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [loadingError, setLoadingError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  const saveStarted = useRef(false);

  useEffect(() => {
    async function loadQuestions() {
      if (!supabase) {
        setLoadingError("Supabase is not configured.");
        setLoadingQuestions(false);
        return;
      }

      const { data, error } = await supabase
        .from("security_assessment_questions")
        .select("slug, question, sort_order")
        .in("slug", selectedQuestionSlugs)
        .eq("active", true)
        .order("sort_order", { ascending: true });

      if (error) {
        setLoadingError(getSupabaseErrorMessage(error));
        setLoadingQuestions(false);
        return;
      }

      const ordered = selectedQuestionSlugs
        .map((slug) => data?.find((item) => item.slug === slug))
        .filter(Boolean)
        .map((item) => ({
          slug: item!.slug,
          question: item!.question,
          category: categoryForSlug[item!.slug],
          explanation: explanations[item!.slug],
        }));

      if (ordered.length !== selectedQuestionSlugs.length) {
        setLoadingError(
          "Some of the selected assessment questions could not be loaded."
        );
      } else {
        setQuestions(ordered);
      }

      setLoadingQuestions(false);
    }

    void loadQuestions();
  }, []);

  const answered = Object.keys(answers).length;
  const done = questions.length > 0 && answered === questions.length;

  const positiveAnswers = questions.filter((q) => answers[q.slug] === true).length;

  const score =
    questions.length === 0
      ? 0
      : Math.round((positiveAnswers / questions.length) * 100);

  const riskLevel =
    score >= 80 ? "low" : score >= 50 ? "moderate" : "high";

  const categoryScores = (Object.keys(categoryInfo) as CategoryKey[])
    .map((category) => {
      const categoryQuestions = questions.filter(
        (question) => question.category === category
      );

      if (categoryQuestions.length === 0) return null;

      const categoryPositive = categoryQuestions.filter(
        (question) => answers[question.slug] === true
      ).length;

      return {
        category,
        ...categoryInfo[category],
        score: Math.round(
          (categoryPositive / categoryQuestions.length) * 100
        ),
      };
    })
    .filter(Boolean) as Array<{
    category: CategoryKey;
    title: string;
    icon: string;
    score: number;
  }>;

  const weakestCategory =
    done && categoryScores.length > 0
      ? [...categoryScores].sort((a, b) => a.score - b.score)[0]
      : null;

  async function saveAssessment() {
    if (saveStarted.current || !done) return;

    saveStarted.current = true;
    setSaving(true);
    setSaveError("");

    try {
      if (!supabase) {
        throw new Error("Supabase is not configured.");
      }

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        throw new Error(
          "You must be signed in to save your Security Health assessment."
        );
      }

      const { data: databaseQuestions, error: questionsError } = await supabase
        .from("security_assessment_questions")
        .select("id, slug")
        .in("slug", selectedQuestionSlugs)
        .eq("active", true);

      if (questionsError) throw questionsError;

      if (
        !databaseQuestions ||
        databaseQuestions.length !== selectedQuestionSlugs.length
      ) {
        throw new Error(
          "The selected assessment questions in the database do not match the 12-question assessment."
        );
      }

      const questionBySlug = new Map(
        databaseQuestions.map((question) => [question.slug, question.id])
      );

      const { data: assessment, error: assessmentError } = await supabase
        .from("security_assessments")
        .insert({
          user_id: user.id,
          score,
          risk_level: riskLevel,
        })
        .select("id")
        .single();

      if (assessmentError) throw assessmentError;

      if (!assessment) {
        throw new Error("The assessment record could not be created.");
      }

      const answerRows = questions.map((question) => ({
        assessment_id: assessment.id,
        question_id: questionBySlug.get(question.slug),
        answer: answers[question.slug] ? "yes" : "no",
        explanation_viewed: false,
      }));

      const { error: answersError } = await supabase
        .from("assessment_answers")
        .insert(answerRows);

      if (answersError) throw answersError;

      setSaved(true);
      setSaveError("");
    } catch (error: unknown) {
      const detailedMessage = getSupabaseErrorMessage(error);

      console.warn("Assessment save failed:", detailedMessage);
      setSaveError(detailedMessage);
      saveStarted.current = false;
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    if (!done || saveStarted.current || saved) return;
    void saveAssessment();
  }, [done, saved]);

  function chooseAnswer(slug: string, value: boolean) {
    setAnswers((current) => ({
      ...current,
      [slug]: value,
    }));

    if (saved) {
      setSaved(false);
      saveStarted.current = false;
    }

    setSaveError("");
  }

  if (loadingQuestions) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">Loading your Security Health Check...</div>
        </section>
      </main>
    );
  }

  if (loadingError) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <h2>We could not load the assessment.</h2>
            <p>{loadingError}</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <Hero eyebrow="PERSONAL SECURITY CHECK" title="How prepared are you?">
        Answer 12 practical questions about your everyday security habits.
        The check covers account security, suspicious messages, payments,
        devices, privacy, digital assets and recovery readiness.
      </Hero>

      <section className="section narrow">
        <div className="callout">
          <strong>12-question Security Health Check</strong>
          <p>
            These questions are designed to reveal practical security habits,
            not to test how much technical cybersecurity vocabulary you know.
          </p>
        </div>

        <div className="questions">
          {questions.map((q, i) => {
            const selected = answers[q.slug];

            return (
              <article className="question" key={q.slug}>
                <div className="question-head">
                  <div>
                    <div className="eyebrow">
                      {categoryInfo[q.category].icon}{" "}
                      {categoryInfo[q.category].title}
                    </div>

                    <h3>
                      {i + 1}. {q.question}
                    </h3>
                  </div>

                  <div className="choices">
                    <button
                      type="button"
                      className={selected === true ? "selected" : ""}
                      onClick={() => chooseAnswer(q.slug, true)}
                    >
                      Yes
                    </button>

                    <button
                      type="button"
                      className={selected === false ? "selected" : ""}
                      onClick={() => chooseAnswer(q.slug, false)}
                    >
                      No / Not sure
                    </button>
                  </div>
                </div>

                <Explain term="Why this matters">
                  {q.explanation}
                </Explain>
              </article>
            );
          })}
        </div>

        {done && (
          <div className="score">
            <div className="score-number">{score}</div>

            <div>
              <h2>Your Security Health snapshot</h2>

              <p>
                <strong>
                  {score >= 80
                    ? "Strong baseline"
                    : score >= 50
                    ? "Good foundation with areas to improve"
                    : "Several areas need attention"}
                </strong>
              </p>

              {score >= 80 ? (
                <p>
                  Keep practicing verification habits and review your security
                  settings regularly.
                </p>
              ) : score >= 50 ? (
                <p>
                  You have a useful foundation, but several practical changes
                  can strengthen your protection.
                </p>
              ) : (
                <p>
                  Start with the areas below that need the most attention,
                  especially account protection, payment verification and
                  recovery readiness.
                </p>
              )}

              <div className="grid">
                {categoryScores.map((item) => (
                  <div className="card" key={item.category}>
                    <div style={{ fontSize: "1.75rem" }}>
                      {item.icon}
                    </div>
                    <h3>{item.title}</h3>
                    <strong>{item.score}/100</strong>
                    <p>
                      {item.score >= 80
                        ? "Strong"
                        : item.score >= 50
                        ? "Needs attention"
                        : "Priority area"}
                    </p>
                  </div>
                ))}
              </div>

              {weakestCategory && (
                <div className="callout">
                  <strong>Your biggest improvement opportunity</strong>
                  <p>
                    {weakestCategory.title} — {weakestCategory.score}/100.
                    Review the explanations above and focus on strengthening
                    this area first.
                  </p>
                </div>
              )}

              {saving && (
                <p>
                  <strong>Saving your assessment...</strong>
                </p>
              )}

              {saved && (
                <p>
                  <strong>
                    Your assessment has been saved to your Security Hub.
                  </strong>
                </p>
              )}

              {saveError && (
                <div className="callout">
                  <strong>We could not save your assessment.</strong>
                  <p>{saveError}</p>

                  <button
                    type="button"
                    className="button primary"
                    onClick={() => {
                      saveStarted.current = false;
                      setSaveError("");
                      void saveAssessment();
                    }}
                    disabled={saving}
                  >
                    {saving ? "Trying again..." : "Try again"}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}