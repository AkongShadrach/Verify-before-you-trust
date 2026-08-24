"use client";

import { useEffect, useRef, useState } from "react";
import { Hero, Explain } from "@/components/ui";

type Signal = {
  key: string;
  title: string;
  explanation: string;
  example: string;
  action: string;
};

const signalInfo: Record<string, Signal> = {
  urgency: {
    key: "urgency",
    title: "Urgency or pressure",
    explanation:
      "The message tries to make you act immediately instead of giving you enough time to verify what is happening.",
    example:
      'Examples include: "Act now", "Your account will be closed today", or "Send it within 5 minutes."',
    action:
      "Pause. Do not allow the sender's deadline to replace your normal verification process.",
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
  },
};

function hasCredentialRequest(text: string): boolean {
  const requestPattern =
    /\b(send|share|provide|give|tell|enter|submit|forward|reply with|text|reveal|disclose|type|input|supply|confirm)\b.{0,100}\b(otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code)\b/i;

  const reverseRequestPattern =
    /\b(otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code)\b.{0,100}\b(send|share|provide|give|tell|enter|submit|forward|reply|text|reveal|disclose|type|input|supply|confirm)\b/i;

  const protectiveStatement =
    /\b(never|do not|don't|dont|should not|shouldn't|must not|avoid|refuse|will never ask|will not ask|never ask)\b.{0,100}\b(otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code)\b/i;

  if (protectiveStatement.test(text)) {
    return false;
  }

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

  if (hasCredentialRequest(text)) {
    found.push(signalInfo.credential);
  }

  if (hasLinkOrActionRequest(text)) {
    found.push(signalInfo.link);
  }

  if (hasFinancialRequest(text)) {
    found.push(signalInfo.financial);
  }

  if (hasImpersonationSignal(text)) {
    found.push(signalInfo.impersonation);
  }

  return found;
}

function getRiskDetails(signalCount: number) {
  if (signalCount >= 3) {
    return {
      label: "HIGH RISK",
      className: "high",
      title: "Multiple warning signs detected.",
      description:
        "This message contains several indicators commonly associated with suspicious or potentially fraudulent requests.",
    };
  }

  if (signalCount >= 1) {
    return {
      label: "NEEDS VERIFICATION",
      className: "medium",
      title: "Something deserves a closer look.",
      description:
        "The analyzer found one or more warning signs. Do not rely on the message itself as proof that the request is genuine.",
    };
  }

  return {
    label: "LOW CONCERN",
    className: "low",
    title: "No obvious warning pattern detected.",
    description:
      "The analyzer did not detect the warning patterns it is designed to identify.",
  };
}

export default function Analyzer() {
  const [text, setText] = useState("");
  const [signals, setSignals] = useState<Signal[]>([]);
  const [analyzed, setAnalyzed] = useState(false);

  const resultRef = useRef<HTMLDivElement | null>(null);

  function run() {
    const result = getSignals(text);

    setSignals(result);
    setAnalyzed(true);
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

  const risk = getRiskDetails(signals.length);

  return (
    <main>
      <Hero
        eyebrow="SCAM & THREAT ANALYZER"
        title="Pause before you act."
      >
        Paste a suspicious message and learn what warning signs it contains,
        why they matter and what you should do next.
      </Hero>

      {/* ANALYZER INPUT */}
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
            Do not paste passwords, OTPs, PINs, recovery phrases or other
            secrets into this tool.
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
              onClick={run}
              disabled={!text.trim()}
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

      {/* RESULT */}
      {analyzed && (
        <section
          className="section narrow analyzer-result-section"
          ref={resultRef}
        >
          <div className="result">
            <div
              style={{
                textAlign: "center",
                marginBottom: "1.5rem",
              }}
            >
              <span className={`risk ${risk.className}`}>
                {risk.label}
              </span>

              <h2 style={{ marginTop: "1rem" }}>
                {risk.title}
              </h2>

              <p>{risk.description}</p>

              <p
                style={{
                  fontWeight: 700,
                  marginTop: "0.75rem",
                }}
              >
                {signals.length} warning sign
                {signals.length === 1 ? "" : "s"} detected
              </p>
            </div>

            {signals.length === 0 ? (
              <>
                <div className="callout">
                  <strong>No obvious warning signs were detected.</strong>

                  <p>
                    This does not prove that the message is safe. The
                    analyzer uses a defined set of warning-pattern checks and
                    cannot determine the identity or intentions of the sender
                    with certainty.
                  </p>
                </div>

                <div className="callout">
                  <strong>Still verify when the stakes are high.</strong>

                  <p>
                    If the message involves money, account access,
                    credentials, personal information or an unexpected
                    request, independently verify it before acting.
                  </p>
                </div>
              </>
            ) : (
              <>
                <p>
                  We found {signals.length} warning sign
                  {signals.length === 1 ? "" : "s"} that deserve attention.
                </p>

                <div className="grid">
                  {signals.map((signal, index) => (
                    <article
                      className="card"
                      key={signal.key}
                    >
                      <small>
                        WARNING SIGN {index + 1}
                      </small>

                      <h3>{signal.title}</h3>

                      <p>{signal.explanation}</p>

                      <Explain term="Why does this matter?">
                        <p>
                          Attackers often combine several warning signs to
                          make a person act before thinking or verifying.
                          Recognising the pattern gives you an opportunity
                          to stop and check independently.
                        </p>

                        <strong>Simple example</strong>

                        <p>{signal.example}</p>

                        <strong>What should you do?</strong>

                        <p>{signal.action}</p>
                      </Explain>
                    </article>
                  ))}
                </div>

                <div className="callout">
                  <strong>Recommended action</strong>

                  <p>
                    Do not click, reply, send money, provide credentials or
                    follow instructions from the message until you have
                    independently verified the request.
                  </p>
                </div>
              </>
            )}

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
              <strong>VERIFY BEFORE YOU TRUST</strong>

              <p>
                A message can look professional, urgent or convincing and
                still be fraudulent. When money, credentials or access are
                involved, slow down and verify independently.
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