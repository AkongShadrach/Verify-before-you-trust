"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Hero, Explain } from "@/components/ui";

type SignalKey =
  | "urgency"
  | "credential"
  | "link"
  | "financial"
  | "impersonation";

type Signal = {
  key: SignalKey;
  title: string;
  explanation: string;
  example: string;
  action: string;
  weight: number;
};

const signalInfo: Record<SignalKey, Signal> = {
  urgency: {
    key: "urgency",
    title: "Urgency or pressure",
    explanation:
      "The message tries to make you act immediately instead of giving you enough time to verify what is happening.",
    example:
      'Examples include: "Act now", "Your account will be closed today", or "Send it within 5 minutes."',
    action:
      "Pause. Do not allow the sender's deadline to replace your normal verification process.",
    weight: 18,
  },

  credential: {
    key: "credential",
    title: "Request for sensitive credentials",
    explanation:
      "The message appears to ask you to disclose an OTP, PIN, password, recovery phrase, private key, verification code or another authentication secret.",
    example:
      "A person claiming to be from a bank, exchange or support team asks you to send the OTP that just arrived on your phone.",
    action:
      "Never disclose authentication secrets because someone asked for them. Verify through the organisation's official channel.",
    weight: 30,
  },

  link: {
    key: "link",
    title: "Action or link request",
    explanation:
      "The message asks you to click, open, visit, follow, download or otherwise interact with a link or attachment before you have independently verified the request.",
    example:
      'A message says your account needs verification and tells you to click a link to "restore access".',
    action:
      "Do not use the supplied link as your method of verification. Open the official app or type the organisation's known website yourself.",
    weight: 18,
  },

  financial: {
    key: "financial",
    title: "Financial request",
    explanation:
      "The message appears to ask you to send money, make a payment, deposit funds, transfer an asset or provide financial account information.",
    example:
      "Someone says a payment is urgent and asks you to transfer money to a new account number.",
    action:
      "Verify the recipient, amount and reason for the payment through an independent trusted channel before authorizing anything.",
    weight: 25,
  },

  impersonation: {
    key: "impersonation",
    title: "Possible impersonation",
    explanation:
      "The message appears to claim an identity or authority that should be independently verified, such as a bank, government agency, company, manager, support team or another trusted person.",
    example:
      "A message claims to be from your bank's security department and asks you to take an action because your account is at risk.",
    action:
      "Do not trust the identity presented in the message alone. Contact the person or organisation using contact information you already know is genuine.",
    weight: 20,
  },
};

function hasCredentialRequest(text: string): boolean {
  const requestPattern =
    /\b(send|share|provide|give|tell|enter|submit|forward|reply with|text|reveal|disclose|type|input|supply|confirm)\b.{0,100}\b(otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code)\b/i;

  const reverseRequestPattern =
    /\b(otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code)\b.{0,100}\b(send|share|provide|give|tell|enter|submit|forward|reply|text|reveal|disclose|type|input|supply|confirm)\b/i;

  const protectiveStatement =
    /\b(never|do not|don't|dont|should not|shouldn't|must not|avoid|refuse|will never ask|will not ask|never ask)\b.{0,100}\b(otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code)\b/i;

  if (protectiveStatement.test(text)) return false;

  return requestPattern.test(text) || reverseRequestPattern.test(text);
}

function hasLinkOrActionRequest(text: string): boolean {
  const hasUrl =
    /\bhttps?:\/\/[^\s<>"']+|\bwww\.[^\s<>"']+/i.test(text);

  const actionLanguage =
    /\b(click|tap|open|visit|follow|go to|use this|use the link|watch|access|login|log in|sign in|verify here|confirm here|restore access|download|view here|check here|apply here|register here)\b/i.test(
      text
    );

  const urlWithAction =
    /\b(click|tap|open|visit|follow|go to|use|watch|access|login|log in|sign in|verify|confirm|download|view|check)\b.{0,120}\bhttps?:\/\/[^\s<>"']+/i.test(
      text
    );

  return actionLanguage && (hasUrl || urlWithAction);
}

function hasFinancialRequest(text: string): boolean {
  const moneyRequest =
    /\b(send|transfer|pay|deposit|wire|forward|refund|purchase|buy|invest|fund|top up|top-up|make a payment|make payment)\b.{0,100}\b(money|cash|funds|payment|fee|amount|naira|dollar|usd|account|account number|wallet|crypto|cryptocurrency|asset|bitcoin|usdt|eth|btc)\b/i;

  const financialAction =
    /\b(payment|transfer|deposit|fee|refund|invoice|bank account|account number|wallet address)\b.{0,100}\b(send|pay|transfer|deposit|provide|share|confirm|enter|use|forward)\b/i;

  return moneyRequest.test(text) || financialAction.test(text);
}

function hasImpersonationSignal(text: string): boolean {
  const authority =
    /\b(claims to be|claiming to be|says they are|says he is|says she is|pretends to be|posing as|from your|from the|on behalf of|official|security department|customer service|support team|government agency|bank representative|police officer|manager|ceo|boss)\b/i.test(
      text
    );

  const authorityAction =
    /\b(bank|police|government|customs|manager|boss|support|customer service|security team|official)\b.{0,120}\b(asks|asked|request|requests|requested|tells|told|instructs|instructed|demands|requires|wants|says)\b/i.test(
      text
    );

  return authority || authorityAction;
}

function getSignals(text: string): Signal[] {
  const x = text.toLowerCase();
  const found: Signal[] = [];

  if (
    /\b(act now|act immediately|do this now|respond immediately|respond now|send immediately|send now|urgent|urgently|immediately|hurry|act fast|don't delay|do not delay|within \d+\s*(minute|minutes|hour|hours)|before it is too late|last chance|final warning)\b/i.test(
      x
    )
  ) {
    found.push(signalInfo.urgency);
  }

  if (hasCredentialRequest(text)) found.push(signalInfo.credential);
  if (hasLinkOrActionRequest(text)) found.push(signalInfo.link);
  if (hasFinancialRequest(text)) found.push(signalInfo.financial);
  if (hasImpersonationSignal(text)) found.push(signalInfo.impersonation);

  return found;
}

function getRiskScore(signals: Signal[]): number {
  if (signals.length === 0) return 8;

  const total = signals.reduce((sum, signal) => sum + signal.weight, 0);

  // Multiple independent warning signs increase concern, but the score is
  // deliberately capped below 100 because this pattern analyzer cannot prove
  // that a message is fraudulent.
  return Math.min(95, Math.max(20, total + Math.max(0, signals.length - 1) * 7));
}

function getRiskDetails(score: number) {
  if (score >= 70) {
    return {
      label: "HIGH RISK",
      className: "high",
      title: "Multiple warning signs require immediate caution.",
      description:
        "The message contains several patterns commonly associated with suspicious or potentially fraudulent requests.",
    };
  }

  if (score >= 35) {
    return {
      label: "NEEDS VERIFICATION",
      className: "medium",
      title: "Something deserves a closer look.",
      description:
        "The analyzer found warning signs that should be independently checked before you act.",
    };
  }

  return {
    label: "LOW CONCERN",
    className: "low",
    title: "Few obvious warning patterns were detected.",
    description:
      "The analyzer did not detect the warning patterns it is designed to identify. This is not proof that the message is legitimate.",
  };
}

function getConfidence(signals: Signal[]): number {
  if (signals.length === 0) return 42;
  return Math.min(94, 55 + signals.length * 11);
}

function getNextSteps(signals: Signal[]) {
  const hasFinancial = signals.some((signal) => signal.key === "financial");
  const hasCredential = signals.some((signal) => signal.key === "credential");
  const hasLink = signals.some((signal) => signal.key === "link");

  const steps = [
    {
      title: "Do not act yet",
      description:
        "Pause before clicking, replying, paying, downloading or providing information.",
      href: "#recommended-action",
    },
  ];

  if (hasLink) {
    steps.push({
      title: "Check the link separately",
      description:
        "Use the dedicated link checker rather than trusting the link supplied in the message.",
      href: "/link-checker",
    });
  }

  if (hasCredential) {
    steps.push({
      title: "Protect your account",
      description:
        "If you already disclosed a credential or code, move to the recovery guidance immediately.",
      href: "/emergency",
    });
  }

  if (hasFinancial) {
    steps.push({
      title: "Get payment guidance",
      description:
        "If money has already been sent or payment information was exposed, preserve evidence and start first-response guidance.",
      href: "/emergency",
    });
  }

  steps.push({
    title: "Check your security",
    description:
      "Use the Security Health Check to identify weaknesses that may make future scams more damaging.",
    href: "/assessment",
  });

  return steps.slice(0, 4);
}

export default function Analyzer() {
  const [text, setText] = useState("");
  const [signals, setSignals] = useState<Signal[]>([]);
  const [analyzed, setAnalyzed] = useState(false);

  const resultRef = useRef<HTMLDivElement | null>(null);

  async function run() {
    const result = getSignals(text);
    setSignals(result);
    setAnalyzed(true);

    const riskScore = getRiskScore(result);
    const riskLevel =
      riskScore >= 70 ? "high" : riskScore >= 35 ? "moderate" : "low";
    const confidence = getConfidence(result);
    const nextSteps = getNextSteps(result);
    const indicators = result.map((signal) => signal.key);
    const redFlags = result.map((signal) => ({
      key: signal.key,
      title: signal.title,
    }));
    const recommendedActions = result.map((signal) => signal.action);
    const recommendations = nextSteps.map((step) => ({
      title: step.title,
      description: step.description,
    }));

    try {
      const { createClient } = await import("@/lib/browser-client");
      const supabase = createClient();

      const { error } = await supabase.rpc("record_scam_analysis", {
        p_risk_level: riskLevel,
        p_red_flags: redFlags,
        p_recommendations: recommendations,
        p_input_type: "message",
        p_normalized_indicators: indicators,
        p_confidence: `${confidence}%`,
        p_recommended_actions: recommendedActions,
        p_channel: "web",
      });

      if (error) {
        console.error("Unable to record scam analyzer usage:", error);
      }
    } catch (error) {
      console.error("Unable to record scam analyzer usage:", error);
    }
  }

  function clearAnalyzer() {
    setText("");
    setSignals([]);
    setAnalyzed(false);
  }

  useEffect(() => {
    if (!analyzed) return;

    const timer = window.setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);

    return () => window.clearTimeout(timer);
  }, [analyzed]);

  const riskScore = getRiskScore(signals);
  const risk = getRiskDetails(riskScore);
  const confidence = getConfidence(signals);
  const nextSteps = getNextSteps(signals);

  return (
    <main>
      <Hero
        eyebrow="SCAM & THREAT ANALYZER"
        title="Pause before you act."
      >
        Paste a suspicious message and understand the warning signs, the
        level of concern, what could not be verified and the safest next
        step.
      </Hero>

      <section className="section narrow analyzer-input-section">
        <div className="form">
          <label>
            <strong>Suspicious message</strong>

            <textarea
              className="large"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setAnalyzed(false);
              }}
              placeholder="Paste the suspicious message here..."
              rows={9}
              maxLength={5000}
            />
          </label>

          <small
            style={{
              display: "block",
              marginTop: "0.4rem",
            }}
          >
            Do not paste passwords, OTPs, PINs, recovery phrases, private
            keys or other secrets into this tool.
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
              onClick={() => {
                if (!text.trim()) return;
                void run();
              }}
            >
              Analyze message
            </button>

            {text && (
              <button
                type="button"
                className="button secondary"
                onClick={clearAnalyzer}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {analyzed && (
        <section
          className="section narrow analyzer-result-section"
          ref={resultRef}
        >
          <div className="result">
            {/* VERIFICATION SUMMARY */}
            <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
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
                <span className={`risk ${risk.className}`}>
                  {risk.label}
                </span>

                <strong style={{ fontSize: "1.25rem" }}>
                  Risk Score: {riskScore}/100
                </strong>
              </div>

              <h2>{risk.title}</h2>
              <p>{risk.description}</p>

              <div
                style={{
                  marginTop: "1rem",
                  padding: "0.9rem",
                  borderRadius: "0.75rem",
                  background: "rgba(15, 23, 42, 0.04)",
                }}
              >
                <strong>Verification confidence: {confidence}%</strong>
                <p style={{ marginBottom: 0 }}>
                  This confidence describes how strongly the supplied text
                  matched the analyzer's warning patterns. It is not a
                  guarantee that the sender is genuine or fraudulent.
                </p>
              </div>
            </div>

            {/* WHY WE THINK THIS */}
            <div className="section-heading">
              <small>WHY WE THINK THIS</small>
              <h2>Warning signs detected</h2>
            </div>

            {signals.length === 0 ? (
              <div className="callout">
                <strong>No obvious warning signs were detected.</strong>

                <p>
                  This does not prove that the message is safe. The analyzer
                  uses a defined set of warning-pattern checks and cannot
                  determine the identity or intentions of the sender with
                  certainty.
                </p>
              </div>
            ) : (
              <div className="grid">
                {signals.map((signal, index) => (
                  <article className="card" key={signal.key}>
                    <small>WARNING SIGN {index + 1}</small>

                    <h3>{signal.title}</h3>

                    <p>{signal.explanation}</p>

                    <Explain term="Why does this matter?">
                      <p>
                        Attackers often combine several warning signs to make
                        a person act before thinking or verifying. Recognising
                        the pattern gives you an opportunity to stop and check
                        independently.
                      </p>

                      <strong>Simple example</strong>
                      <p>{signal.example}</p>

                      <strong>What should you do?</strong>
                      <p>{signal.action}</p>
                    </Explain>
                  </article>
                ))}
              </div>
            )}

            {/* EVIDENCE / LIMITATIONS */}
            <section style={{ marginTop: "2rem" }}>
              <div className="section-heading">
                <small>EVIDENCE & LIMITATIONS</small>
                <h2>What we could and could not verify</h2>
              </div>

              <div className="callout">
                <strong>What we detected</strong>
                <p>
                  {signals.length > 0
                    ? `The text matched ${signals.length} warning-pattern ${
                        signals.length === 1 ? "category" : "categories"
                      }: ${signals.map((signal) => signal.title).join(", ")}.`
                    : "The text did not match the warning-pattern categories currently checked by this analyzer."}
                </p>
              </div>

              <Explain term="What could not be verified?">
                <p>
                  This analyzer cannot establish who actually sent the
                  message, whether the sender controls the claimed account,
                  whether a business request is genuinely authorised, or
                  whether a destination account belongs to the intended
                  recipient.
                </p>

                <p>
                  It also cannot guarantee that a message is safe simply
                  because it contains few or no obvious warning signs.
                </p>
              </Explain>

              <Explain term="Why does this matter?">
                <p>
                  A professional-looking message can still be fraudulent.
                  Conversely, a legitimate message can contain urgency,
                  links or financial language. The result is therefore a
                  decision-support signal, not a final verdict.
                </p>
              </Explain>
            </section>

            {/* RECOMMENDED ACTION */}
            <section
              id="recommended-action"
              style={{ marginTop: "2rem" }}
            >
              <div className="section-heading">
                <small>WHAT YOU SHOULD DO NEXT</small>
                <h2>Do not let the message make the decision for you.</h2>
              </div>

              <div className="callout">
                <strong>Recommended immediate action</strong>

                <p>
                  Do not click, reply, send money, provide credentials,
                  download files or follow instructions from the message until
                  you have independently verified the request.
                </p>
              </div>

              <div className="grid">
                {nextSteps.map((step) => (
                  <article className="card" key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <Link href={step.href} className="button secondary">
                      Continue →
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            {/* INDEPENDENT VERIFICATION */}
            <Explain term="How do I independently verify?">
              <p>
                Independently verify means checking the claim using a trusted
                source that you did not receive from the suspicious message.
              </p>

              <p>
                For example, open your bank's official app yourself, type a
                website address you already know, or contact someone using a
                phone number already saved in your trusted contacts.
              </p>

              <p>
                Do not use the link, phone number or contact details supplied
                by the suspicious message as your only proof.
              </p>
            </Explain>

            <div className="callout">
              <strong>Important limitation</strong>

              <p>
                This analyzer is a decision-support tool, not a guarantee
                that a message is safe or fraudulent. A sophisticated scam
                may contain few obvious warning signs, while a legitimate
                message may contain language that looks suspicious.
              </p>
            </div>

            <div className="callout">
              <strong>VERIFY BEFORE YOU TRUST.</strong>

              <p>
                A familiar name, professional-looking message, convincing
                screenshot or urgent request is not proof that something is
                legitimate. When money, credentials, identity, sensitive
                information or an irreversible action is involved, slow down
                and verify before acting.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "1.5rem",
              }}
            >
              <button
                type="button"
                className="button primary"
                onClick={clearAnalyzer}
              >
                Analyze another message →
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}