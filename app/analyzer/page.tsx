"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Hero, Explain } from "@/components/ui";

type SignalKey = "urgency" | "credential" | "sensitive_info" | "link" | "financial" | "impersonation" | "account_threat" | "payment_pretext" | "emergency_money_request" | "suspicious_offer" | "secrecy";
type Signal = { key: SignalKey; title: string; explanation: string; example: string; action: string; weight: number; evidence: string[] };

const signalInfo: Record<SignalKey, Omit<Signal, "evidence">> = {
  urgency: { key: "urgency", title: "Urgency or pressure", explanation: "The message creates pressure to act quickly rather than giving you time to verify the request independently.", example: "Act now, today, or right now.", action: "Pause. A deadline in a message should never replace independent verification.", weight: 15 },
  credential: { key: "credential", title: "Request for authentication secrets", explanation: "The message asks for an OTP, PIN, password, recovery phrase, private key or another secret used to access an account.", example: "A supposed bank agent asks for the OTP sent to your phone.", action: "Never disclose authentication secrets because a message asks for them. Use the organisation's official channel instead.", weight: 40 },
  sensitive_info: { key: "sensitive_info", title: "Request for sensitive personal or financial information", explanation: "The message asks you to send payment-card, BVN, NIN, account or other sensitive information.", example: "A sender asks for your card number to process a refund.", action: "Do not send sensitive financial or identity information through an unsolicited message. Verify independently.", weight: 35 },
  link: { key: "link", title: "Link or external-action request", explanation: "The message directs you to use a link, website or other external action as part of the request.", example: "Your account will be blocked unless you verify through this link.", action: "Do not use the supplied link as your proof of legitimacy. Open the official app or known website yourself.", weight: 15 },
  financial: { key: "financial", title: "Financial request", explanation: "The message asks you to send money, transfer funds, pay a fee, invest, or provide financial account information.", example: "Please transfer ₦20,000 to this account.", action: "Verify the recipient, amount and reason through an independent trusted channel before paying.", weight: 20 },
  impersonation: { key: "impersonation", title: "Possible impersonation", explanation: "The message invokes a bank, government agency, company, support team, official or trusted person in a way that should be independently verified.", example: "A message claims to be from your bank's security department.", action: "Do not rely on the identity presented in the message. Contact the organisation or person using trusted contact information.", weight: 15 },
  account_threat: { key: "account_threat", title: "Account access threat", explanation: "The message threatens suspension, blocking, closure or loss of access to pressure you into acting.", example: "Your account will be blocked unless you verify immediately.", action: "Check the account directly through the official app or website instead of following the message's instructions.", weight: 25 },
  payment_pretext: { key: "payment_pretext", title: "Refund, prize, delivery or release pretext", explanation: "The message uses a refund, prize, parcel, grant, job or similar story to justify a payment or disclosure of sensitive information.", example: "A sender claims a refund requires your card details or a verification fee.", action: "Verify the underlying transaction independently. A convincing story does not make an information or payment request safe.", weight: 25 },
  emergency_money_request: { key: "emergency_money_request", title: "Personal emergency money request", explanation: "The message directly asks another person for money using an urgent personal problem, medical expense, hospital bill or similar emergency as the reason.", example: "Please help me with ₦120,000 for my hospital bill. I need your help right now.", action: "Do not treat the emergency story as proof of identity. Verify the person's identity and the situation using a trusted channel before sending money.", weight: 25 },
  suspicious_offer: { key: "suspicious_offer", title: "Unusually attractive offer", explanation: "The message promises unusually large financial rewards, guaranteed returns or benefits with little effort or risk.", example: "Invest ₦50,000 and receive ₦250,000 in seven days.", action: "Do not send money based on guaranteed-return promises. Independently verify the organisation and offer.", weight: 25 },
  secrecy: { key: "secrecy", title: "Pressure to keep the request secret", explanation: "The message discourages you from checking with other people or asks you to keep the transaction hidden.", example: "Don't tell anyone until the transfer is complete.", action: "Treat secrecy as a warning sign. A legitimate request should withstand independent verification.", weight: 12 },
};

const requestWords = "send|share|provide|give|tell|enter|submit|forward|reply with|text|reveal|disclose|type|input|supply|confirm|verify|validate|update|pay|click|open|visit|use|follow";
const secretWords = "otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code|cvv|cvc";
const sensitiveWords = "card details?|card number|debit card|credit card|atm card|bvn|nin|account number|bank details?|date of birth|identity number";

function hasRequestFor(text: string, target: string): boolean {
  const request = new RegExp(`\\b(${requestWords})\\b.{0,100}\\b(${target})\\b`, "i");
  const reverse = new RegExp(`\\b(${target})\\b.{0,100}\\b(${requestWords})\\b`, "i");
  const protective = new RegExp(`\\b(never|do not|don't|dont|should not|shouldn't|must not|avoid|will never ask|will not ask)\\b.{0,100}\\b(${target})\\b`, "i");
  return !protective.test(text) && (request.test(text) || reverse.test(text));
}

function matchedEvidence(text: string, patterns: string[]): string[] {
  const matches: string[] = [];
  for (const pattern of patterns) {
    const match = text.match(new RegExp(pattern, "i"));
    if (match?.[0]) matches.push(match[0].trim());
  }
  return [...new Set(matches)];
}

function getSignals(text: string): Signal[] {
  const found: Signal[] = [];
  const add = (key: SignalKey, evidence: string[]) => found.push({ ...signalInfo[key], evidence });

  const urgency = matchedEvidence(text, ["\\b(act now|act immediately|respond now|send immediately|send now|urgent|urgently|immediately|hurry|act fast|don't delay|do not delay|right now|as soon as possible|within \\d+\\s*(minute|minutes|hour|hours)|today|within \\d+ days?|final warning|last chance)\\b"]);
  if (urgency.length) add("urgency", urgency);

  const credential = matchedEvidence(text, ["\\b(otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code|cvv|cvc)\\b"]);
  if (credential.length && hasRequestFor(text, secretWords)) add("credential", credential);

  const sensitive = matchedEvidence(text, ["\\b(card details?|card number|debit card|credit card|atm card|bvn|nin|account number|bank details?|date of birth|identity number)\\b"]);
  if (sensitive.length && hasRequestFor(text, sensitiveWords)) add("sensitive_info", sensitive);

  const link = matchedEvidence(text, ["https?://[^\\s<>\"']+", "www\\.[^\\s<>\"']+", "\\b(use|click|tap|open|visit|follow|go to|verify|confirm|check|apply|register)\\b.{0,80}\\b(the )?link\\b", "\\blink\\b.{0,80}\\b(verify|confirm|login|log in|sign in|restore|access|update)\\b"]);
  if (link.length) add("link", link);

  const financial = matchedEvidence(text, ["\\b(send|transfer|pay|deposit|wire|forward|invest|fund|top up|top-up|make a payment|make payment|refund)\\b.{0,100}\\b(money|cash|funds|payment|fee|amount|naira|dollar|usd|account|account number|wallet|crypto|cryptocurrency|asset|bitcoin|usdt|eth|btc)\\b", "\\b(payment|transfer|deposit|fee|refund|invoice|bank account|account number|wallet address)\\b.{0,100}\\b(send|pay|transfer|deposit|provide|share|confirm|enter|use|forward|help me with)\\b"]);
  if (financial.length) add("financial", financial);

  const emergencyMoney = matchedEvidence(text, ["\\b(help me with|help me pay|please help me|i need your help|can you help me|could you help me|send me|lend me|borrow|i need)\\b.{0,120}(?:₦|ngn|naira|\\$|dollar|money|cash|funds|hospital|medical|surgery|treatment|bill|rent|school fees?|fees?)", "(?:₦|ngn|naira|\\$|dollar)\\s?[0-9][0-9,]*(?:\\.[0-9]+)?\\b.{0,100}\\b(hospital|medical|surgery|treatment|bill|rent|school|fees?|money|help)\\b", "\\b(hospital bill|medical bill|school fees?|rent|medical emergency|emergency)\\b.{0,100}\\b(help|send|pay|money|cash|naira|₦)\\b"]);
  if (emergencyMoney.length) add("emergency_money_request", emergencyMoney);

  const impersonation = matchedEvidence(text, ["\\b(claims to be|claiming to be|pretends to be|posing as|on behalf of|from your bank|from the bank|from your account|official|security department|customer service|support team|bank representative|police officer)\\b"]);
  if (impersonation.length) add("impersonation", impersonation);

  const threat = matchedEvidence(text, ["\\b(account|profile|wallet|sim|line)\\b.{0,80}\\b(blocked|suspended|suspension|closed|closure|deactivated|disabled|restricted|terminated|lost access)\\b", "\\b(block|suspend|close|deactivate|disable|restrict|terminate)\\b.{0,50}\\b(account|profile|wallet|sim|line)\\b"]);
  if (threat.length) add("account_threat", threat);

  const pretext = matchedEvidence(text, ["\\b(refund|mistakenly charged|charged you|prize|winner|giveaway|parcel|package|delivery|customs|grant|scholarship|job offer|salary|release your|release funds|verification fee|clearance fee)\\b"]);
  if (pretext.length && (financial.length || sensitive.length || urgency.length || credential.length)) add("payment_pretext", pretext);

  const offer = matchedEvidence(text, ["\\bguaranteed\\b", "\\b(no risk|risk-free)\\b", "\\bdouble your money\\b", "\\bturn .* into .* in \\d+ days?\\b", "\\bearn \\$?\\d+.*(?:in|within) \\d+ days?\\b", "\\bprofit of \\d+%\\b"]);
  if (offer.length) add("suspicious_offer", offer);

  const secrecy = matchedEvidence(text, ["\\bdon't tell anyone\\b", "\\bdo not tell anyone\\b", "\\bkeep this secret\\b", "\\bkeep it between us\\b", "\\bdon't call\\b", "\\bdon't contact anyone\\b"]);
  if (secrecy.length) add("secrecy", secrecy);

  return found;
}

function getRiskScore(signals: Signal[]): number {
  if (!signals.length) return 5;
  const keys = new Set(signals.map((s) => s.key));
  let score = signals.reduce((sum, s) => sum + s.weight, 0);

  if (keys.has("sensitive_info") && keys.has("financial")) score += 20;
  if (keys.has("sensitive_info") && keys.has("payment_pretext")) score += 20;
  if (keys.has("credential") && keys.has("financial")) score += 25;
  if (keys.has("credential") && keys.has("link")) score += 20;
  if (keys.has("account_threat") && keys.has("link")) score += 20;
  if (keys.has("account_threat") && keys.has("urgency")) score += 15;
  if (keys.has("impersonation") && keys.has("credential")) score += 20;
  if (keys.has("impersonation") && keys.has("sensitive_info")) score += 15;
  if (keys.has("suspicious_offer") && keys.has("financial")) score += 15;
  if (keys.has("payment_pretext") && keys.has("financial") && keys.has("impersonation")) score += 20;
  if (keys.has("emergency_money_request") && keys.has("urgency")) score += 10;
  if (keys.has("emergency_money_request") && keys.has("financial")) score += 10;

  if (keys.has("credential") && (keys.has("financial") || keys.has("link") || keys.has("impersonation"))) score = Math.max(score, 80);
  if (keys.has("sensitive_info") && (keys.has("financial") || keys.has("payment_pretext") || keys.has("link"))) score = Math.max(score, 80);
  if (keys.has("account_threat") && keys.has("link") && keys.has("urgency")) score = Math.max(score, 75);
  if (keys.has("payment_pretext") && keys.has("financial") && keys.has("impersonation")) score = Math.max(score, 75);

  return Math.min(98, score);
}

function getRiskDetails(score: number) {
  if (score >= 70) return { label: "HIGH RISK", className: "high", title: "Multiple warning signs require immediate caution.", description: "The message contains a combination of patterns commonly associated with suspicious or potentially fraudulent requests." };
  if (score >= 35) return { label: "NEEDS VERIFICATION", className: "medium", title: "Something deserves a closer look.", description: "The analyzer found warning signs that should be independently checked before you act." };
  return { label: "LOW CONCERN", className: "low", title: "Few obvious warning patterns were detected.", description: "The analyzer did not detect the warning patterns it is designed to identify. This is not proof that the message is legitimate." };
}

function getConfidence(signals: Signal[], score: number): number {
  if (!signals.length) return 35;
  const strong = signals.filter((s) => ["credential", "sensitive_info", "account_threat", "payment_pretext", "emergency_money_request"].includes(s.key)).length;
  return Math.min(97, Math.max(55, 52 + signals.length * 6 + strong * 8 + (score >= 70 ? 8 : 0)));
}

function getNextSteps(signals: Signal[]) {
  const hasFinancial = signals.some((s) => ["financial", "sensitive_info", "payment_pretext", "emergency_money_request"].includes(s.key));
  const hasCredential = signals.some((s) => s.key === "credential");
  const hasLink = signals.some((s) => s.key === "link");
  const steps = [{ title: "Do not act yet", description: "Pause before clicking, replying, paying, downloading or providing information.", href: "#recommended-action" }];
  if (hasLink) steps.push({ title: "Check the link separately", description: "Use the dedicated link checker rather than trusting the link supplied in the message.", href: "/link-checker" });
  if (hasCredential) steps.push({ title: "Protect your account", description: "If you already disclosed a credential or code, move to the recovery guidance immediately.", href: "/emergency" });
  if (hasFinancial) steps.push({ title: "Verify the person and request", description: "Confirm the sender's identity and the reason for the payment using a trusted channel before sending money.", href: "/emergency" });
  steps.push({ title: "Check your security", description: "Use the Security Health Check to identify weaknesses that may make future scams more damaging.", href: "/assessment" });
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
    const riskLevel = riskScore >= 70 ? "high" : riskScore >= 35 ? "moderate" : "low";
    const confidence = getConfidence(result, riskScore);
    const nextSteps = getNextSteps(result);
    try {
      const { createClient } = await import("@/lib/browser-client");
      const supabase = createClient();
      const { error } = await supabase.rpc("record_scam_analysis", { p_risk_level: riskLevel, p_red_flags: result.map((s) => ({ key: s.key, title: s.title })), p_recommendations: nextSteps.map((s) => ({ title: s.title, description: s.description })), p_input_type: "message", p_normalized_indicators: result.map((s) => s.key), p_confidence: `${confidence}%`, p_recommended_actions: result.map((s) => s.action), p_channel: "web" });
      if (error) console.error("Unable to record scam analyzer usage:", error);
    } catch (error) { console.error("Unable to record scam analyzer usage:", error); }
  }

  function clearAnalyzer() { setText(""); setSignals([]); setAnalyzed(false); }

  useEffect(() => {
    if (!analyzed) return;
    const timer = window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    return () => window.clearTimeout(timer);
  }, [analyzed]);

  const riskScore = getRiskScore(signals);
  const risk = getRiskDetails(riskScore);
  const confidence = getConfidence(signals, riskScore);
  const nextSteps = getNextSteps(signals);

  return (
    <main>
      <Hero eyebrow="SCAM & THREAT ANALYZER" title="Pause before you act.">Paste a suspicious message and understand the warning signs, the level of concern, what could not be verified and the safest next step.</Hero>
      <section className="section narrow analyzer-input-section"><div className="form">
        <label><strong>Suspicious message</strong><textarea className="large" value={text} onChange={(e) => { setText(e.target.value); setAnalyzed(false); }} placeholder="Paste the suspicious message here..." rows={9} maxLength={5000} /></label>
        <small style={{ display: "block", marginTop: "0.4rem" }}>Do not paste passwords, OTPs, PINs, recovery phrases, private keys or other secrets into this tool.</small>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}><button type="button" className="button primary" onClick={() => { if (!text.trim()) return; void run(); }}>Analyze message</button>{text && <button type="button" className="button secondary" onClick={clearAnalyzer}>Clear</button>}</div>
      </div></section>
      {analyzed && <section className="section narrow analyzer-result-section" ref={resultRef}><div className="result">
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}><small>VERIFICATION RESULT</small><div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}><span className={`risk ${risk.className}`}>{risk.label}</span><strong style={{ fontSize: "1.25rem" }}>Risk Score: {riskScore}/100</strong></div><h2>{risk.title}</h2><p>{risk.description}</p><div style={{ marginTop: "1rem", padding: "0.9rem", borderRadius: "0.75rem", background: "rgba(15, 23, 42, 0.04)" }}><strong>Verification confidence: {confidence}%</strong><p style={{ marginBottom: 0 }}>This confidence describes how strongly the supplied text matched the analyzer's warning patterns. It is not a guarantee that the sender is genuine or fraudulent.</p></div></div>
        <div className="section-heading"><small>WHY WE THINK THIS</small><h2>Warning signs detected</h2></div>
        {signals.length === 0 ? <div className="callout"><strong>No obvious warning signs were detected.</strong><p>This does not prove that the message is safe. The analyzer uses a defined set of warning-pattern checks and cannot determine the identity or intentions of the sender with certainty.</p></div> : <div className="grid">{signals.map((signal, index) => <article className="card" key={signal.key}><small>WARNING SIGN {index + 1}</small><h3>{signal.title}</h3><p>{signal.explanation}</p><p><strong>Detected evidence:</strong> {signal.evidence.length ? signal.evidence.map((item, i) => <span key={i}>{i > 0 ? "; " : ""}{item}</span>) : "Pattern matched"}</p><Explain term="Why does this matter?"><p>Attackers can combine familiar stories, urgency, money requests and other pressure tactics to make a person act before verifying. Recognising the pattern gives you an opportunity to stop and check independently.</p><strong>Simple example</strong><p>{signal.example}</p><strong>What should you do?</strong><p>{signal.action}</p></Explain></article>)}</div>}
        <section style={{ marginTop: "2rem" }}><div className="section-heading"><small>EVIDENCE & LIMITATIONS</small><h2>What we could and could not verify</h2></div><div className="callout"><strong>What we detected</strong><p>{signals.length > 0 ? `The text matched ${signals.length} warning-pattern ${signals.length === 1 ? "category" : "categories"}: ${signals.map((s) => s.title).join(", ")}.` : "The text did not match the warning-pattern categories currently checked by this analyzer."}</p></div><Explain term="What could not be verified?"><p>This analyzer cannot establish who actually sent the message, whether the sender controls the claimed identity, whether an emergency is genuine, or whether a payment recipient is the intended person.</p><p>It cannot guarantee that a message is safe simply because it contains few or no obvious warning signs.</p></Explain><Explain term="Why does this matter?"><p>A legitimate person can ask for emergency help. A scammer can use the same story. The analyzer therefore identifies risk patterns and recommends verification rather than declaring every emergency request fraudulent.</p></Explain></section>
        <section id="recommended-action" style={{ marginTop: "2rem" }}><div className="section-heading"><small>WHAT YOU SHOULD DO NEXT</small><h2>Do not let the message make the decision for you.</h2></div><div className="callout"><strong>Recommended immediate action</strong><p>Do not click, reply, send money, provide credentials, download files or follow instructions from the message until you have independently verified the request.</p></div><div className="grid">{nextSteps.map((step) => <article className="card" key={step.title}><h3>{step.title}</h3><p>{step.description}</p><Link href={step.href} className="button secondary">Continue →</Link></article>)}</div></section>
        <Explain term="How do I independently verify?"><p>Independently verify means checking the claim using a trusted source that you did not receive from the suspicious message.</p><p>For an emergency money request, call the person on a number you already trust or verify them through another trusted contact. Do not rely only on the number or account details supplied in the message.</p></Explain>
        <div className="callout"><strong>Important limitation</strong><p>This analyzer is a decision-support tool, not a guarantee that a message is safe or fraudulent. A sophisticated scam may contain few obvious warning signs, while a legitimate message may contain language that looks suspicious.</p></div>
        <div className="callout"><strong>VERIFY BEFORE YOU TRUST.</strong><p>A familiar name, emotional story, convincing screenshot or urgent request is not proof that something is legitimate. When money, credentials, identity, sensitive information or an irreversible action is involved, slow down and verify before acting.</p></div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: "1.5rem" }}><button type="button" className="button primary" onClick={clearAnalyzer}>Analyze another message →</button></div>
      </div></section>}
    </main>
  );
}
