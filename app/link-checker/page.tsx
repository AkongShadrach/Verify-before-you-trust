"use client";

import { useEffect, useRef, useState } from "react";
import { Hero, Explain } from "@/components/ui";

type CheckResult = {
  type: "warning" | "info";
  message: string;
};

export default function LinkChecker() {
  const [u, setU] = useState("");
  const [results, setResults] = useState<CheckResult[]>([]);
  const [checked, setChecked] = useState(false);
  const [domain, setDomain] = useState("");

  const resultRef = useRef<HTMLDivElement | null>(null);

  function check() {
    const input = u.trim();

    if (!input) {
      setResults([
        {
          type: "warning",
          message: "Enter a URL or domain before checking.",
        },
      ]);
      setDomain("");
      setChecked(true);
      return;
    }

    try {
      const value = /^https?:\/\//i.test(input)
        ? input
        : `https://${input}`;

      const x = new URL(value);
      const hostname = x.hostname.toLowerCase();

      const findings: CheckResult[] = [];

      if (x.protocol !== "https:") {
        findings.push({
          type: "warning",
          message: "This link is not using HTTPS.",
        });
      }

      if (hostname.includes("--")) {
        findings.push({
          type: "warning",
          message:
            "The domain contains a double hyphen. Inspect the domain carefully.",
        });
      }

      if (hostname.split(".").length > 3) {
        findings.push({
          type: "warning",
          message:
            "The domain uses multiple subdomain levels. This is not automatically malicious, but it deserves closer inspection.",
        });
      }

      if (
        hostname.includes("xn--") ||
        /[^\x00-\x7F]/.test(hostname)
      ) {
        findings.push({
          type: "warning",
          message:
            "The domain contains internationalized or encoded characters. Check carefully for look-alike characters.",
        });
      }

      if (x.username || x.password) {
        findings.push({
          type: "warning",
          message:
            "The URL contains embedded username or password information. Do not enter sensitive credentials through a suspicious link.",
        });
      }

      if (x.port && !["80", "443"].includes(x.port)) {
        findings.push({
          type: "warning",
          message: `The link uses a non-standard port (${x.port}). This is not automatically malicious, but it deserves additional verification.`,
        });
      }

      if (findings.length === 0) {
        findings.push({
          type: "info",
          message:
            "No obvious structural warning signs were detected in this URL.",
        });
      }

      setDomain(hostname);
      setResults(findings);
      setChecked(true);
    } catch {
      setDomain("");
      setResults([
        {
          type: "warning",
          message:
            "Enter a valid URL or domain, such as example.com or https://example.com.",
        },
      ]);
      setChecked(true);
    }
  }

  function clear() {
    setU("");
    setResults([]);
    setDomain("");
    setChecked(false);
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

  const warningCount = results.filter(
    (result) => result.type === "warning"
  ).length;

  const hasWarnings = warningCount > 0;

  return (
    <main>
      <Hero
        eyebrow="WEBSITE / LINK CHECKER"
        title="Know where a link is taking you."
      >
        Automated checks can reveal useful warning signs. They cannot
        guarantee that a website is safe or legitimate.
      </Hero>

      {/* INPUT */}
      <section className="section narrow analyzer-input-section">
        <div className="form">
          <label>
            <strong>Website or link</strong>

            <input
              value={u}
              onChange={(e) => {
                setU(e.target.value);
                setChecked(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  check();
                }
              }}
              placeholder="https://example.com"
              autoComplete="off"
            />
          </label>

          <small
            style={{
              display: "block",
              marginTop: "0.4rem",
            }}
          >
            You can enter a full URL or just a domain name.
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
              disabled={!u.trim()}
            >
              Check link
            </button>

            {u && (
              <button
                type="button"
                className="button secondary"
                onClick={clear}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* RESULT */}
      {checked && (
        <section
          className="section narrow analyzer-result-section"
          ref={resultRef}
        >
          <div className="result">
            {/* RESULT HEADER */}
            <div
              style={{
                textAlign: "center",
                marginBottom: "1.5rem",
              }}
            >
              <span
                className={`risk ${
                  hasWarnings ? "medium" : "low"
                }`}
              >
                {hasWarnings
                  ? "NEEDS VERIFICATION"
                  : "NO OBVIOUS WARNING SIGNS"}
              </span>

              <h2 style={{ marginTop: "1rem" }}>
                {hasWarnings
                  ? "Review this link carefully."
                  : "No obvious structural warning signs found."}
              </h2>

              {domain && (
                <p>
                  <strong>{domain}</strong>
                </p>
              )}
            </div>

            {/* FINDINGS */}
            <div className="callout">
              <strong>
                {hasWarnings
                  ? `${warningCount} warning sign${
                      warningCount === 1 ? "" : "s"
                    } detected`
                  : "Basic URL checks completed"}
              </strong>

              <p>
                {hasWarnings
                  ? "These findings do not prove that the website is malicious. They tell you where to slow down and verify."
                  : "The checker did not find the structural warning patterns it is designed to identify."}
              </p>
            </div>

            <div className="grid">
              {results.map((result, index) => (
                <article
                  className="card"
                  key={`${result.message}-${index}`}
                >
                  <small>
                    {result.type === "warning"
                      ? `WARNING ${index + 1}`
                      : "CHECK COMPLETE"}
                  </small>

                  <h3>
                    {result.type === "warning"
                      ? "Review this finding"
                      : "No obvious issue detected"}
                  </h3>

                  <p>{result.message}</p>
                </article>
              ))}
            </div>

            {/* IMPORTANT VERIFICATION GUIDANCE */}
            <div className="callout">
              <strong>Do not trust HTTPS alone.</strong>

              <p>
                HTTPS protects the connection between your browser and the
                website. It does not prove that the website itself is
                legitimate.
              </p>

              <p>
                A scam website can also use HTTPS.
              </p>
            </div>

            <Explain term="What should I verify?">
              <p>
                Look carefully at the actual domain name, not just the logo,
                page design or words displayed on the website.
              </p>

              <p>
                Check whether the domain matches the organisation you intended
                to visit. Watch for misspellings, extra words, unusual
                endings, look-alike characters and unexpected subdomains.
              </p>

              <p>
                If the link came through a suspicious message, do not use that
                message as your source of verification. Open the official
                website or app yourself instead.
              </p>
            </Explain>

            <Explain term="What is a look-alike domain?">
              <p>
                A look-alike domain is designed to resemble a legitimate
                website using misspellings, extra words, different endings or
                similar-looking characters.
              </p>

              <p>
                For example, a fraudulent website may use a domain that looks
                similar to the organisation you intended to visit while being
                controlled by someone else.
              </p>
            </Explain>

            {/* LIMITATION */}
            <div className="callout">
              <strong>Important limitation</strong>

              <p>
                This checker performs basic URL and domain-structure checks.
                It does not confirm website ownership, reputation, malware
                status, or whether a particular page is safe.
              </p>
            </div>

            {/* CORE PRINCIPLE */}
            <div className="callout">
              <strong>VERIFY BEFORE YOU TRUST</strong>

              <p>
                Before entering a password, OTP, card details, recovery
                information or payment information, independently verify that
                you are on the genuine website.
              </p>
            </div>

            {/* ACTION */}
            <div className="result-actions">
              <button
                type="button"
                className="button primary"
                onClick={clear}
              >
                Check another link →
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}