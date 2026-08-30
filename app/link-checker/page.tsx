"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Hero, Explain } from "@/components/ui";
import { createClient } from "@/lib/browser-client";
import type {
  VerificationFinding,
  VerificationResult,
} from "@/lib/verification/types";

export default function LinkChecker() {
  const router = useRouter();

  const [u, setU] = useState("");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [hasUsedFreeCheck, setHasUsedFreeCheck] = useState(false);
  const [showAccountGate, setShowAccountGate] = useState(false);

  const resultRef = useRef<HTMLDivElement | null>(null);

  /*
   * Check whether the visitor is authenticated.
   *
   * The Link Checker remains publicly accessible, but authenticated
   * users can continue using it without the first-check restriction.
   */
  useEffect(() => {
    const supabase = createClient();

    async function checkAuth() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        setIsLoggedIn(Boolean(user));
      } catch (err) {
        console.error("Link Checker authentication check:", err);
        setIsLoggedIn(false);
      } finally {
        setCheckingAuth(false);
      }
    }

    checkAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(Boolean(session?.user));
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function check() {
    const input = u.trim();

    if (!input) {
      setResult(null);
      setError("Enter a website address or link to continue.");
      setChecked(true);
      return;
    }

    /*
     * First check is available to everyone.
     *
     * Once an unauthenticated visitor has completed a check,
     * another check requires a free account.
     */
    if (!isLoggedIn && hasUsedFreeCheck) {
      setShowAccountGate(true);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setChecked(false);
    setShowAccountGate(false);

    try {
      const response = await fetch("/api/verify/url", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: input,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(
            "Too many verification requests. Please wait a moment and try again."
          );
        }

        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "The URL could not be analyzed."
        );
      }

      setResult(data as VerificationResult);
      setChecked(true);

      /*
       * A successful first check becomes the visitor's free preview.
       */
      if (!isLoggedIn) {
        setHasUsedFreeCheck(true);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while checking the link."
      );
      setChecked(true);
    } finally {
      setLoading(false);
    }
  }

  function clear() {
    /*
     * Keep hasUsedFreeCheck intact.
     *
     * Clearing the form must not reset the visitor's free-check allowance.
     */
    setU("");
    setResult(null);
    setChecked(false);
    setLoading(false);
    setError("");
    setShowAccountGate(false);
  }

  function openAccountGate() {
    setShowAccountGate(true);
  }

  function continueToLogin() {
    router.push("/login?next=/link-checker");
  }

  function continueToSignup() {
    router.push("/login?mode=signup&next=/link-checker");
  }

  useEffect(() => {
    if (!checked) return;

    const timer = window.setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);

    return () => window.clearTimeout(timer);
  }, [checked]);

  const riskClass =
    result?.overallRisk === "high"
      ? "high"
      : result?.overallRisk === "medium"
        ? "medium"
        : "low";

  const riskLabel =
    result?.overallRisk === "high"
      ? "HIGH RISK"
      : result?.overallRisk === "medium"
        ? "NEEDS VERIFICATION"
        : "NO OBVIOUS WARNING SIGNS";

  return (
    <main>
      <Hero
        eyebrow="VERIFY • WEBSITE / LINK"
        title="Know what you can verify about a link before you trust it."
      >
        Paste a website address or link and we&apos;ll examine its structure
        for useful warning signs. A clean result is not a guarantee that a
        website is legitimate.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Do not open a suspicious link just to test it.</strong>

          <p>
            You can paste the address here without visiting it first. If the
            link came from a message, email or social-media post, do not use
            the supplied link as your only source of verification.
          </p>

          <Explain term="What does this checker actually examine?">
            The current verification engine examines URL and domain-structure
            characteristics such as the protocol, hostname construction,
            internationalized characters, embedded credentials, subdomain
            structure and non-standard ports.
          </Explain>

          <Explain term="What does it not know yet?">
            This first verification layer does not independently establish
            domain ownership, registration history, reputation, malware
            status, phishing reports or whether the organisation represented
            by the website is genuine. Those deeper checks will be added
            through trusted external intelligence layers.
          </Explain>
        </div>
      </section>

      <section className="section narrow analyzer-input-section">
        <div className="form">
          <label>
            <strong>Website or link</strong>

            <input
              value={u}
              onChange={(e) => {
                setU(e.target.value);
                setChecked(false);
                setError("");
                setResult(null);
                setShowAccountGate(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  check();
                }
              }}
              placeholder="https://example.com"
              autoComplete="off"
              spellCheck={false}
            />
          </label>

          <small
            style={{
              display: "block",
              marginTop: "0.4rem",
            }}
          >
            Enter a full URL or just a domain, for example:
            <strong> example.com</strong>
          </small>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
              marginTop: "1rem",
            }}
          >
            <button
              type="button"
              className="button primary"
              onClick={check}
              disabled={!u.trim() || loading || checkingAuth}
            >
              {loading ? "Checking link..." : "Check link"}
            </button>

            {u && (
              <button
                type="button"
                className="button secondary"
                onClick={clear}
                disabled={loading}
              >
                Clear
              </button>
            )}
          </div>

          {!isLoggedIn && hasUsedFreeCheck && !showAccountGate && (
            <div
              className="callout"
              style={{ marginTop: "1.25rem" }}
            >
              <strong>Your free link check is complete.</strong>

              <p>
                Create a free account to continue checking links and build
                your personal security activity.
              </p>

              <button
                type="button"
                className="button primary"
                onClick={openAccountGate}
              >
                Continue with a free account →
              </button>
            </div>
          )}
        </div>
      </section>

      {showAccountGate && !isLoggedIn && (
        <section className="section narrow">
          <div className="callout">
            <strong>Continue with VERIFY BEFORE YOU TRUST</strong>

            <h2 style={{ marginTop: "0.5rem" }}>
              You've completed your free link check.
            </h2>

            <p>
              Create a free account to continue checking links, keep your
              security activity together and access more personalized
              security features as the platform grows.
            </p>

            <p>
              Your account also gives you a secure path into your Security
              Hub, where your personal security activity can be connected
              over time.
            </p>

            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                flexWrap: "wrap",
                marginTop: "1rem",
              }}
            >
              <button
                type="button"
                className="button primary"
                onClick={continueToSignup}
              >
                Create free account →
              </button>

              <button
                type="button"
                className="button secondary"
                onClick={continueToLogin}
              >
                Sign in
              </button>
            </div>

            <button
              type="button"
              className="button secondary"
              onClick={() => setShowAccountGate(false)}
              style={{ marginTop: "0.75rem" }}
            >
              Continue viewing result
            </button>
          </div>
        </section>
      )}

      {checked && (
        <section
          className="section narrow analyzer-result-section"
          ref={resultRef}
        >
          <div className="result">
            {error ? (
              <>
                <div
                  style={{
                    textAlign: "center",
                    marginBottom: "1.5rem",
                  }}
                >
                  <span className="risk medium">
                    CHECK NEEDS ATTENTION
                  </span>

                  <h2 style={{ marginTop: "1rem" }}>
                    We could not complete the verification.
                  </h2>

                  <p>{error}</p>
                </div>

                <div className="callout">
                  {error
                    ?.toLowerCase()
                    .includes("too many verification requests") ? (
                    <>
                      <strong>Please wait</strong>

                      <p>
                        You've made several verification requests in a short
                        period. Please wait a moment and try again.
                      </p>
                    </>
                  ) : (
                    <>
                      <strong>Try again</strong>

                      <p>
                        Check that the address is complete and then submit it
                        again. You can enter a domain such as{" "}
                        <strong>example.com</strong> or a full address such as{" "}
                        <strong>https://example.com</strong>.
                      </p>
                    </>
                  )}
                </div>
              </>
            ) : result ? (
              <>
                {/* VERIFICATION RESULT */}
                <div
                  style={{
                    textAlign: "center",
                    marginBottom: "1.75rem",
                  }}
                >
                  <small>VERIFICATION RESULT</small>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "1rem",
                      flexWrap: "wrap",
                      margin: "1rem 0",
                    }}
                  >
                    <span className={`risk ${riskClass}`}>
                      {riskLabel}
                    </span>

                    <strong style={{ fontSize: "1.25rem" }}>
                      Verification Risk Score: {result.overallScore}/100
                    </strong>

                    <p
                      style={{
                        margin: "0.5rem 0 0",
                        fontSize: "0.9rem",
                        lineHeight: 1.5,
                      }}
                    >
                      This score reflects the warning signs and verification
                      evidence available for this check. It is not a guarantee
                      that a website is safe or malicious.
                    </p>
                  </div>

                  <h2>
                    {result.overallRisk === "high"
                      ? "Multiple structural warning signs require immediate caution."
                      : result.overallRisk === "medium"
                        ? "Something deserves a closer look."
                        : "No obvious structural warning signs were detected."}
                  </h2>

                  <p>
                    <strong>{result.domain}</strong>
                  </p>

                  <p>
                    {result.overallRisk === "high"
                      ? "The URL contains several characteristics that deserve serious scrutiny before you open it, sign in, send information or make a payment."
                      : result.overallRisk === "medium"
                        ? "The verification engine found one or more structural warning signs. These findings do not prove that the website is malicious, but you should independently verify it before trusting it."
                        : "The URL passed the structural checks currently available in this verification layer. This does not prove that the website is safe or legitimate."}
                  </p>

                  <div
                    style={{
                      marginTop: "1rem",
                      padding: "0.9rem",
                      borderRadius: "0.75rem",
                      background: "rgba(15, 23, 42, 0.04)",
                    }}
                  >
                    <strong>
                      Verification confidence: {result.confidence}%
                    </strong>

                    <p style={{ marginBottom: 0 }}>
                      This describes how complete and reliable the available
                      verification signals were for this check. It is not a
                      probability that the website is fraudulent.
                    </p>
                  </div>
                </div>

                {/* ACCOUNT PROMPT AFTER FIRST FREE CHECK */}
                {!isLoggedIn && hasUsedFreeCheck && (
                  <div
                    className="callout"
                    style={{
                      marginBottom: "2rem",
                      borderLeft: "4px solid #d99a00",
                    }}
                  >
                    <strong>Want to continue checking links?</strong>

                    <p>
                      Your first link verification was free. Create a free
                      account to continue using the Link Checker and build
                      your personal security activity.
                    </p>

                    <div
                      style={{
                        display: "flex",
                        gap: "0.75rem",
                        flexWrap: "wrap",
                        marginTop: "0.75rem",
                      }}
                    >
                      <button
                        type="button"
                        className="button primary"
                        onClick={continueToSignup}
                      >
                        Create free account →
                      </button>

                      <button
                        type="button"
                        className="button secondary"
                        onClick={continueToLogin}
                      >
                        Sign in
                      </button>
                    </div>
                  </div>
                )}

                {/* WHY WE THINK THIS */}
                <section>
                  <div className="section-heading">
                    <small>WHY WE THINK THIS</small>

                    <h2>
                      {result.findings.length > 0
                        ? "Structural warning signs detected"
                        : "No obvious structural warning signs detected"}
                    </h2>
                  </div>

                  {result.findings.length > 0 ? (
                    <div className="grid">
                      {result.findings.map(
                        (finding: VerificationFinding, index) => (
                          <article
                            className="card"
                            key={finding.id}
                          >
                            <small>
                              WARNING {index + 1}
                            </small>

                            <h3>{finding.title}</h3>

                            <p>{finding.explanation}</p>

                            <Explain term="Why does this matter?">
                              <p>{finding.explanation}</p>

                              <strong>
                                Recommended action
                              </strong>

                              <p>{finding.recommendation}</p>
                            </Explain>
                          </article>
                        )
                      )}
                    </div>
                  ) : (
                    <div className="callout">
                      <strong>
                        No obvious warning signs were found.
                      </strong>

                      <p>
                        The current structural checks did not detect the
                        patterns they are designed to identify. That does not
                        establish that the website is trustworthy.
                      </p>
                    </div>
                  )}
                </section>

                {/* EVIDENCE */}
                <section style={{ marginTop: "2rem" }}>
                  <div className="section-heading">
                    <small>EVIDENCE</small>

                    <h2>What we checked</h2>
                  </div>

                  <div className="grid">
                    {result.evidence.map((item) => (
                      <article
                        className="card"
                        key={`${item.category}-${item.label}`}
                      >
                        <small>{item.category}</small>

                        <h3>{item.label}</h3>

                        <p>{item.detail}</p>
                      </article>
                    ))}
                  </div>
                </section>

                {/* VERIFICATION LIMITS */}
                <section style={{ marginTop: "2rem" }}>
                  <div className="section-heading">
                    <small>VERIFICATION LIMITS</small>

                    <h2>What we checked</h2>
                  </div>

                  <div className="callout">
                    <strong>Checks completed</strong>

                    <ul>
                      {result.couldVerify.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <Explain term="Checks not completed">
                    <ul>
                      {result.couldNotVerify.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </Explain>

                  <Explain term="Why does a clean result not mean 'safe'?">
                    <p>
                      A malicious website can use HTTPS, have a normal-looking
                      domain structure and avoid all of the patterns checked
                      by this first layer.
                    </p>

                    <p>
                      Conversely, legitimate websites can sometimes trigger
                      structural warnings.
                    </p>
                  </Explain>
                </section>

                {/* NEXT ACTIONS */}
                <section style={{ marginTop: "2rem" }}>
                  <div className="section-heading">
                    <small>WHAT YOU SHOULD DO NEXT</small>

                    <h2>Verify before you trust the destination.</h2>
                  </div>

                  <div className="callout">
                    <strong>Recommended next steps</strong>

                    <ul>
                      {result.nextActions.map((action) => (
                        <li key={action}>{action}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid">
                    <article className="card">
                      <h3>Check the actual domain</h3>

                      <p>
                        Compare the domain character-by-character with the
                        organisation&apos;s known genuine domain.
                      </p>
                    </article>

                    <article className="card">
                      <h3>Use an independent source</h3>

                      <p>
                        Open the official app or type a trusted website
                        address yourself instead of relying on the supplied
                        link.
                      </p>
                    </article>

                    <article className="card">
                      <h3>Do not provide secrets</h3>

                      <p>
                        Never enter passwords, OTPs, PINs, recovery phrases or
                        private keys simply because a link asks for them.
                      </p>
                    </article>
                  </div>
                </section>

                {/* CONTINUE */}
                <section style={{ marginTop: "2rem" }}>
                  <div className="section-heading">
                    <small>WHAT CAN YOU DO NEXT?</small>

                    <h2>
                      Continue with the right security workflow.
                    </h2>
                  </div>

                  <div className="grid">
                    <article className="card">
                      <h3>Check a suspicious message</h3>

                      <p>
                        If the link came through WhatsApp, SMS, email or
                        social media, analyze the message context too.
                      </p>

                      <Link
                        href="/analyzer"
                        className="button secondary"
                      >
                        Analyze message →
                      </Link>
                    </article>

                    <article className="card">
                      <h3>Check your security</h3>

                      <p>
                        Measure your overall digital safety and identify areas
                        that need improvement.
                      </p>

                      <Link
                        href="/assessment"
                        className="button secondary"
                      >
                        Take assessment →
                      </Link>
                    </article>

                    <article className="card">
                      <h3>Something already went wrong?</h3>

                      <p>
                        If you clicked the link, entered information or lost
                        money, move to first-response guidance.
                      </p>

                      <Link
                        href="/emergency"
                        className="button secondary"
                      >
                        Get recovery help →
                      </Link>
                    </article>
                  </div>
                </section>

                {/* EDUCATION */}
                <Explain term="What is a look-alike domain?">
                  <p>
                    A look-alike domain is designed to resemble a legitimate
                    website using misspellings, extra words, different domain
                    endings or similar-looking characters.
                  </p>

                  <p>
                    Always identify the actual registered domain rather than
                    relying on the logo, page design or the first words in the
                    address bar.
                  </p>
                </Explain>

                <Explain term="What does HTTPS actually mean?">
                  <p>
                    HTTPS helps encrypt the connection between your browser
                    and the website. It does not certify the identity or
                    trustworthiness of the website.
                  </p>

                  <p>
                    A fraudulent website can also use HTTPS.
                  </p>
                </Explain>

                {/* ARCHITECTURE LIMITATION */}
                <div className="callout">
                  <strong>Important limitation</strong>

                  <p>
                    This is the first structural verification layer. It is
                    not yet a domain-reputation, malware, ownership or
                    threat-intelligence service.
                  </p>

                  <p>
                    Future verification layers can add trusted external
                    intelligence and AI-assisted analysis without changing
                    this result architecture.
                  </p>
                </div>

                <div className="callout">
                  <strong>VERIFY BEFORE YOU TRUST.</strong>

                  <p>
                    A familiar name, professional-looking website, convincing
                    logo or HTTPS connection is not proof that a destination
                    is legitimate. When something important is at stake, slow
                    down and verify independently.
                  </p>
                </div>

                <div
                  className="result-actions"
                  style={{ marginTop: "1.5rem" }}
                >
                  <button
                    type="button"
                    className="button primary"
                    onClick={() => {
                      if (!isLoggedIn && hasUsedFreeCheck) {
                        setShowAccountGate(true);
                        return;
                      }

                      clear();
                    }}
                  >
                    {isLoggedIn
                      ? "Check another link →"
                      : "Check another link →"}
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </section>
      )}
    </main>
  );
}