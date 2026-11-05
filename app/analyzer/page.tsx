"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Hero, Explain } from "@/components/ui";

type SignalKey = "urgency" | "credential" | "sensitive_info" | "link" | "financial" | "impersonation" | "account_threat" | "payment_pretext" | "emergency_money_request" | "suspicious_offer" | "secrecy" | "third_party_recipient" | "repayment_promise" | "network_limit_excuse" | "bank_transfer_details" | "government_impersonation" | "cash_benefit_claim" | "universal_eligibility" | "social_proof" | "viral_forwarding" | "verification_bypass_claim";
type Signal = { key: SignalKey; title: string; explanation: string; example: string; action: string; weight: number; evidence: string[] };

const signalInfo: Record<SignalKey, Omit<Signal, "evidence">> = {
  urgency: { key: "urgency", title: "Urgency or pressure", explanation: "The message creates pressure to act quickly rather than giving you time to verify the request independently.", example: "Act now, today, or right now.", action: "Pause. A deadline in a message should never replace independent verification.", weight: 15 },
  credential: { key: "credential", title: "Request for authentication secrets", explanation: "The message asks for an OTP, PIN, password, recovery phrase, private key or another secret used to access an account.", example: "A supposed bank agent asks for the OTP sent to your phone.", action: "Never disclose authentication secrets because a message asks for them. Use the organisation's official channel instead.", weight: 40 },
  sensitive_info: { key: "sensitive_info", title: "Request for sensitive personal or financial information", explanation: "The message asks you to send payment-card, BVN, NIN, account or other sensitive information.", example: "A sender asks for your card number to process a refund.", action: "Do not send sensitive financial or identity information through an unsolicited message. Verify independently.", weight: 35 },
  link: { key: "link", title: "Link or external-action request", explanation: "The message directs you to use a link, website or other external action as part of the request.", example: "Your account will be blocked unless you verify through this link.", action: "Do not use the supplied link as your proof of legitimacy. Open the official app or known website yourself.", weight: 15 },
  financial: { key: "financial", title: "Financial request", explanation: "The message asks you to send money, transfer funds, pay a fee, invest, lend money, or provide financial account information.", example: "Please transfer ₦20,000 to this account.", action: "Verify the recipient, amount and reason through an independent trusted channel before paying or lending.", weight: 20 },
  impersonation: { key: "impersonation", title: "Possible impersonation", explanation: "The message invokes a bank, government agency, company, support team, official or trusted person in a way that should be independently verified.", example: "A message claims to be from your bank's security department.", action: "Do not rely on the identity presented in the message. Contact the organisation or person using trusted contact information.", weight: 15 },
  account_threat: { key: "account_threat", title: "Account access threat", explanation: "The message threatens suspension, blocking, closure or loss of access to pressure you into acting.", example: "Your account will be blocked unless you verify immediately.", action: "Check the account directly through the official app or website instead of following the message's instructions.", weight: 25 },
  payment_pretext: { key: "payment_pretext", title: "Refund, prize, delivery or release pretext", explanation: "The message uses a refund, prize, parcel, grant, job or similar story to justify a payment or disclosure of sensitive information.", example: "A sender claims a refund requires your card details or a verification fee.", action: "Verify the underlying transaction independently. A convincing story does not make an information or payment request safe.", weight: 25 },
  emergency_money_request: { key: "emergency_money_request", title: "Personal emergency money request", explanation: "The message directly asks another person for money using an urgent personal problem, medical expense, hospital bill or similar emergency as the reason.", example: "Please help me with ₦120,000 for my hospital bill. I need your help right now.", action: "Do not treat the emergency story as proof of identity. Verify the person's identity and the situation using a trusted channel before sending money.", weight: 25 },
  suspicious_offer: { key: "suspicious_offer", title: "Unusually attractive offer", explanation: "The message promises unusually large financial rewards, guaranteed returns or benefits with little effort or risk.", example: "Invest ₦50,000 and receive ₦250,000 in seven days.", action: "Do not send money based on guaranteed-return promises. Independently verify the organisation and offer.", weight: 25 },
  secrecy: { key: "secrecy", title: "Pressure to keep the request secret", explanation: "The message discourages you from checking with other people or asks you to keep the transaction hidden.", example: "Don't tell anyone until the transfer is complete.", action: "Treat secrecy as a warning sign. A legitimate request should withstand independent verification.", weight: 12 },
  third_party_recipient: { key: "third_party_recipient", title: "Money requested for a third-party account", explanation: "The message asks you to send money to an account belonging to someone else, another person, or an account that is not clearly controlled by the person making the request. This can be legitimate in some situations, but it is a significant identity and payment-verification warning when combined with an unsolicited request.", example: "Please send the money to this other person's account; I will refund you tomorrow.", action: "Do not send money until you independently confirm both the sender's identity and why the named recipient is different. Use a trusted contact method, not the message itself.", weight: 30 },
  repayment_promise: { key: "repayment_promise", title: "Promise to refund or pay back later", explanation: "The message asks you to provide money now and promises repayment later, often tomorrow, after a network problem, limit reset, or other temporary obstacle is resolved.", example: "Send it now and I will refund you first thing tomorrow morning.", action: "Treat repayment promises as unverified claims. Do not lend or transfer money solely because the sender promises to return it later.", weight: 20 },
  network_limit_excuse: { key: "network_limit_excuse", title: "Network or transaction-limit excuse", explanation: "The message gives a network failure, exhausted transaction limit, daily limit, or similar temporary banking obstacle as the reason someone else should send the money for them.", example: "My network is down; send it for me and I will refund you when it comes back.", action: "Verify the person through an independent channel. Do not become the intermediary for a transaction just because the sender claims their network or limit is unavailable.", weight: 20 },
  bank_transfer_details: { key: "bank_transfer_details", title: "Bank transfer details supplied for payment", explanation: "The message contains a bank account number or banking details in connection with a money request. Account details alone are not proof of a scam, but they become more important evidence when paired with an unusual recipient, repayment promise, urgency, or other financial warning sign.", example: "Send the money to this account number and I will pay you back tomorrow.", action: "Verify the recipient name, account and reason for payment independently before transferring funds.", weight: 8 },
  government_impersonation: { key: "government_impersonation", title: "Government authority or programme claim", explanation: "The message uses a government, ministry, minister or public agency identity to lend authority to an offer or instruction. The claim must be checked through an independently located official government channel.", example: "The Federal Government is giving every citizen an urgent cash grant through this link.", action: "Find the relevant ministry or agency website independently and confirm the exact programme, eligibility rules and application domain there.", weight: 22 },
  cash_benefit_claim: { key: "cash_benefit_claim", title: "Unverified cash grant, giveaway or benefit", explanation: "The message promises free money, a cash transfer, grant, relief payment or financial benefit. Scammers commonly use attractive benefits to collect personal information, drive clicks or spread malicious links.", example: "Get your free ₦50,000 cash transfer now.", action: "Verify the programme and application route through an official source you locate independently. Never pay a release fee or disclose OTPs, PINs or passwords.", weight: 22 },
  universal_eligibility: { key: "universal_eligibility", title: "Unrealistic claim that everyone qualifies", explanation: "The message claims that all Nigerians, every citizen or everyone can receive a benefit without explaining eligibility, selection or programme limits.", example: "₦50,000 for all Nigerians. Everyone is eligible.", action: "Check the official programme rules. Genuine public-support programmes may have defined eligibility and selection requirements.", weight: 15 },
  social_proof: { key: "social_proof", title: "Unverified personal-success claim", explanation: "The sender claims to have already received the benefit. This social-proof tactic makes the offer feel tested without independent evidence.", example: "I just got mine. Get yours too.", action: "Treat testimonials in forwarded messages as unverified and confirm the programme independently.", weight: 10 },
  viral_forwarding: { key: "viral_forwarding", title: "Pressure to forward or share widely", explanation: "The message asks recipients to share it with everyone or forward it to groups. This can turn recipients into distributors of a scam.", example: "SHARE WITH EVERYONE. Forward to all your contacts.", action: "Do not forward unverified offers. Verify the claim first and warn the sender if it appears fraudulent.", weight: 15 },
  verification_bypass_claim: { key: "verification_bypass_claim", title: "Claim that normal identity checks are not required", explanation: "The message advertises that BVN, NIN or another identity check is not required as a way to reduce hesitation. This claim does not establish legitimacy.", example: "No BVN required. Claim your money here.", action: "Do not use a third-party link to submit identity or banking information. Confirm requirements with the responsible agency independently.", weight: 12 },
};

const requestWords = "send|share|provide|give|tell|enter|submit|forward|reply with|text|reveal|disclose|type|input|supply|confirm|verify|validate|update|pay|click|open|visit|use|follow|lend|borrow|refund|return|repay|pay back|send back";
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

  const urgency = matchedEvidence(text, ["\\b(act now|act immediately|respond now|send immediately|send now|urgent|urgently|immediately|hurry|act fast|don't delay|do not delay|right now|as soon as possible|within \\d+\\s*(minute|minutes|hour|hours)|today|tomorrow(?: morning)?|first thing tomorrow|within \\d+ days?|final warning|last chance)\\b"]);
  if (urgency.length) add("urgency", urgency);

  const credential = matchedEvidence(text, ["\\b(otp|one[- ]time password|pin|password|passphrase|recovery phrase|secret key|private key|verification code|security code|authentication code|cvv|cvc)\\b"]);
  if (credential.length && hasRequestFor(text, secretWords)) add("credential", credential);

  const sensitive = matchedEvidence(text, ["\\b(card details?|card number|debit card|credit card|atm card|bvn|nin|account number|bank details?|date of birth|identity number)\\b"]);
  if (sensitive.length && hasRequestFor(text, sensitiveWords)) add("sensitive_info", sensitive);

  const link = matchedEvidence(text, ["https?://[^\\s<>\"']+", "www\\.[^\\s<>\"']+", "\\b(use|click|tap|open|visit|follow|go to|verify|confirm|check|apply|register)\\b.{0,80}\\b(the )?link\\b", "\\blink\\b.{0,80}\\b(verify|confirm|login|log in|sign in|restore|access|update)\\b"]);
  if (link.length) add("link", link);

  const financial = matchedEvidence(text, [
    "\\b(send|transfer|pay|deposit|wire|forward|lend|borrow|give|help me with|help me pay|refund|return|repay|pay back|send back)\\b.{0,100}\\b(?:₦|ngn|naira|\\$|usd|dollar)\\s?[0-9][0-9,]*(?:\\.[0-9]+)?\\b",
    "\\b(send|transfer|pay|deposit|lend|borrow|give|help me with|help me pay)\\b.{0,100}\\b[0-9]{1,3}(?:,[0-9]{3})+(?:\\.[0-9]+)?\\b",
    "\\b(send|transfer|pay|deposit|lend|borrow|give|help me with|help me pay|refund|return|repay|pay back|send back)\\b.{0,120}\\b(money|cash|funds|amount|naira|dollar|account|account number|bank|payment|wallet|wallet address|crypto|cryptocurrency|asset|bitcoin|usdt|eth|btc)\\b",
    "\\b(payment|transfer|deposit|fee|refund|invoice|bank account|account number|wallet address)\\b.{0,100}\\b(send|pay|transfer|deposit|provide|share|confirm|enter|use|forward|help me with|help me pay|lend|borrow)\\b"
  ]);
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

  const thirdPartyRecipient = matchedEvidence(text, [
    "\\b(?:to|into|for)\\b.{0,80}\\b(?:someone|some one|somebody|another person|another account|someone else's|somebody else's|third[- ]party)\\b",
    "\\b(?:someone|some one|somebody|another person|another account|third[- ]party)\\b.{0,80}\\b(?:account|account number|bank)\\b",
    "\\b(?:this|the)\\s+(?:person's|other person's|another person's)\\s+(?:account|bank account)\\b",
    "\\b(?:send|transfer|pay)\\b.{0,100}\\b(?:to|into)\\b.{0,80}\\b(?:someone|some one|somebody|another person|another account)\\b"
  ]);
  if (thirdPartyRecipient.length && financial.length) add("third_party_recipient", thirdPartyRecipient);

  const repaymentPromise = matchedEvidence(text, [
    "\\b(?:send|pay|refund|return|repay|pay back|send back|give back)\\b.{0,120}\\b(?:back|tomorrow|morning|later|when my network|once my network|network is back|first thing)\\b",
    "\\b(?:refund|repay|pay back|send it back|send back|return it|pay you back)\\b",
    "\\b(?:promise|promising)\\b.{0,100}\\b(?:refund|repay|pay back|send back|return|tomorrow|morning)\\b",
    "\\b(?:i will|i'll)\\b.{0,80}\\b(?:refund|repay|pay you back|send it back|return it|pay back)\\b"
  ]);
  if (repaymentPromise.length && financial.length) add("repayment_promise", repaymentPromise);

  const networkLimitExcuse = matchedEvidence(text, [
    "\\b(?:my|the)\\s+(?:network|internet|connection)\\b.{0,80}\\b(?:back|returns|comes back|is restored)\\b",
    "\\b(?:daily|transaction|transfer|account)\\s+limit\\b.{0,80}\\b(?:exhausted|reached|used up|reset|resets|tomorrow|24 hours)\\b",
    "\\b(?:exhausted|reached|used up)\\b.{0,60}\\b(?:limit|daily limit|transaction limit|transfer limit)\\b",
    "\\b(?:limit|daily limit|transaction limit|transfer limit)\\b.{0,60}\\b(?:reset|resets|24 hours|tomorrow)\\b",
    "\\b(?:when|once|after)\\b.{0,40}\\b(?:my network|the network|my limit|the limit)\\b.{0,60}\\b(?:back|reset|resets|tomorrow)\\b"
  ]);
  if (networkLimitExcuse.length && financial.length) add("network_limit_excuse", networkLimitExcuse);

  const bankTransferDetails = matchedEvidence(text, ["\\b\\d{10}\\b", "\\b(?:account number|bank account|bank details?)\\b", "\\b(?:bank|account)\\b"]);
  if (bankTransferDetails.length && financial.length) add("bank_transfer_details", bankTransferDetails);

  // Detect the full government-benefit narrative, not just payment requests.
  const government = matchedEvidence(text, [
    "\\bfederal government(?: of [a-z ]+)?\\b",
    "\\bFG\\b.{0,60}\\b(?:government|cash|grant|transfer|benefit|programme|program)\\b",
    "\\b(?:ministry|minister|government agency|federal ministry|state government)\\b.{0,100}\\b(?:giving|grant|cash|transfer|benefit|programme|program|relief)\\b",
    "\\b(?:giving|announced|approved|launched)\\b.{0,80}\\b(?:federal government|government|minister|ministry)\\b"
  ]);
  if (government.length) add("government_impersonation", government);

  const cashBenefit = matchedEvidence(text, [
    "\\b(?:cash transfer|cash grant|cash assistance|relief payment|palliative|government grant|financial assistance|cash support|free money)\\b.{0,100}(?:₦|ngn|naira|\\$|[0-9])",
    "(?:₦|ngn|naira|n)\\s?[0-9][0-9,]*(?:\\.[0-9]+)?\\b.{0,100}\\b(?:cash|grant|transfer|benefit|relief|giveaway)\\b",
    "\\b(?:receive|get|claim|collect|giving out)\\b.{0,80}(?:₦|ngn|naira|n|\\$)\\s?[0-9][0-9,]*(?:\\.[0-9]+)?\\b",
    "\\bgiv(?:e|ing) out\\b.{0,80}\\b(?:n|ngn|naira|₦)\\s?[0-9][0-9,]*\\b"
  ]);
  if (cashBenefit.length) add("cash_benefit_claim", cashBenefit);

  const universalEligibility = matchedEvidence(text, [
    "\\ball Nigerians\\b", "\\bevery Nigerian\\b", "\\ball citizens\\b",
    "\\bevery citizen\\b", "\\beveryone (?:is )?eligible\\b",
    "\\bavailable to everyone\\b", "\\bfor everyone\\b",
    "\\ball persons\\b", "\\ball residents\\b"
  ]);
  if (universalEligibility.length) add("universal_eligibility", universalEligibility);

  const socialProof = matchedEvidence(text, [
    "\\bi just got mine\\b", "\\bi have received mine\\b",
    "\\bi received mine\\b", "\\bi already got mine\\b",
    "\\bi have collected mine\\b", "\\bi just received mine\\b",
    "\\bit worked for me\\b", "\\bi got paid\\b"
  ]);
  if (socialProof.length) add("social_proof", socialProof);

  const viralForwarding = matchedEvidence(text, [
    "\\bshare with everyone\\b", "\\bforward to everyone\\b",
    "\\bsend to everyone\\b", "\\bshare this with all\\b",
    "\\bforward this to all\\b", "\\bshare with all your contacts\\b",
    "\\bsend to all your contacts\\b", "\\bshare widely\\b",
    "\\bshare with friends and family\\b"
  ]);
  if (viralForwarding.length) add("viral_forwarding", viralForwarding);

  const bypass = matchedEvidence(text, [
    "\\bno\\s+bvn\\s+(?:is\\s+)?required\\b",
    "\\bwithout\\s+(?:a\\s+)?bvn\\b",
    "\\bno\\s+nin\\s+(?:is\\s+)?required\\b",
    "\\bno\\s+verification\\s+(?:is\\s+)?required\\b",
    "\\bno\\s+documents?\\s+(?:are\\s+)?required\\b"
  ]);
  if (bypass.length) add("verification_bypass_claim", bypass);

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

  // New Nigerian/African social-engineering combinations.
  if (keys.has("third_party_recipient") && keys.has("financial")) score += 20;
  if (keys.has("third_party_recipient") && keys.has("repayment_promise")) score += 15;
  if (keys.has("third_party_recipient") && keys.has("network_limit_excuse")) score += 15;
  if (keys.has("repayment_promise") && keys.has("network_limit_excuse")) score += 15;
  if (keys.has("bank_transfer_details") && keys.has("third_party_recipient")) score += 10;
  if (keys.has("bank_transfer_details") && keys.has("repayment_promise")) score += 8;
  if (keys.has("urgency") && keys.has("repayment_promise")) score += 8;

  // Correlated government cash-benefit and viral-forwarding campaign signals.
  if (keys.has("government_impersonation") && keys.has("cash_benefit_claim")) score += 20;
  if (keys.has("cash_benefit_claim") && keys.has("universal_eligibility")) score += 15;
  if (keys.has("social_proof") && keys.has("viral_forwarding")) score += 10;
  if (keys.has("verification_bypass_claim") && keys.has("cash_benefit_claim")) score += 10;
  if (keys.has("government_impersonation") && keys.has("link")) score += 15;
  if (keys.has("cash_benefit_claim") && keys.has("link")) score += 12;

  if (keys.has("credential") && (keys.has("financial") || keys.has("link") || keys.has("impersonation"))) score = Math.max(score, 80);
  if (keys.has("sensitive_info") && (keys.has("financial") || keys.has("payment_pretext") || keys.has("link"))) score = Math.max(score, 80);
  if (keys.has("account_threat") && keys.has("link") && keys.has("urgency")) score = Math.max(score, 75);
  if (keys.has("payment_pretext") && keys.has("financial") && keys.has("impersonation")) score = Math.max(score, 75);

  // A third-party recipient + repayment promise + temporary obstacle is a strong
  // money-transfer social-engineering pattern, even when no impersonation word is present.
  if (keys.has("third_party_recipient") && keys.has("repayment_promise") && keys.has("network_limit_excuse")) score = Math.max(score, 82);
  if (keys.has("third_party_recipient") && keys.has("repayment_promise") && keys.has("financial")) score = Math.max(score, 78);

  // A public-authority cash offer with a destination link is high risk even
  // when it does not ask for money or credentials directly.
  if (keys.has("government_impersonation") && keys.has("cash_benefit_claim") && keys.has("link")) score = Math.max(score, 82);
  if (keys.has("cash_benefit_claim") && keys.has("universal_eligibility") && keys.has("link")) score = Math.max(score, 78);
  if (keys.has("government_impersonation") && keys.has("cash_benefit_claim") && keys.has("viral_forwarding")) score = Math.max(score, 82);
  if (keys.has("government_impersonation") && keys.has("cash_benefit_claim") && keys.has("universal_eligibility") && (keys.has("social_proof") || keys.has("viral_forwarding") || keys.has("verification_bypass_claim"))) score = Math.max(score, 88);

  return Math.min(98, score);
}

function getRiskDetails(score: number) {
  if (score >= 70) return { label: "HIGH RISK", className: "high", title: "Multiple warning signs require immediate caution.", description: "The message contains a combination of patterns commonly associated with suspicious or potentially fraudulent requests." };
  if (score >= 35) return { label: "NEEDS VERIFICATION", className: "medium", title: "Something deserves a closer look.", description: "The analyzer found warning signs that should be independently checked before you act." };
  return { label: "LOW CONCERN", className: "low", title: "Few obvious warning patterns were detected.", description: "The analyzer did not detect the warning patterns it is designed to identify. This is not proof that the message is legitimate." };
}

function getConfidence(signals: Signal[], score: number): number {
  if (!signals.length) return 35;
  const strong = signals.filter((s) => ["credential", "sensitive_info", "account_threat", "payment_pretext", "emergency_money_request", "third_party_recipient", "repayment_promise", "network_limit_excuse", "government_impersonation", "cash_benefit_claim", "universal_eligibility", "viral_forwarding", "verification_bypass_claim"].includes(s.key)).length;
  return Math.min(97, Math.max(55, 52 + signals.length * 6 + strong * 8 + (score >= 70 ? 8 : 0)));
}

function getNextSteps(signals: Signal[]) {
  const hasFinancial = signals.some((s) => ["financial", "sensitive_info", "payment_pretext", "emergency_money_request", "third_party_recipient", "repayment_promise", "network_limit_excuse"].includes(s.key));
  const hasCredential = signals.some((s) => s.key === "credential");
  const hasLink = signals.some((s) => s.key === "link");
  const hasThirdParty = signals.some((s) => s.key === "third_party_recipient");
  const hasGovernmentClaim = signals.some((s) => s.key === "government_impersonation" || s.key === "cash_benefit_claim");
  const steps = [{ title: "Do not act yet", description: "Pause before clicking, replying, paying, downloading or providing information.", href: "#recommended-action" }];
  if (hasGovernmentClaim) steps.push({ title: "Verify the programme independently", description: "Find the responsible ministry or agency through an independently located official source. Confirm the exact programme, eligibility and application domain without using the forwarded link.", href: "#recommended-action" });
  if (hasThirdParty) steps.push({ title: "Verify the recipient independently", description: "Do not send money to a different person's account simply because the sender supplied the account details. Confirm the sender and the recipient relationship through a trusted channel.", href: "#recommended-action" });
  if (hasLink) steps.push({ title: "Check the link separately", description: "Use the dedicated link checker rather than trusting the link supplied in the message.", href: "/link-checker" });
  if (hasCredential) steps.push({ title: "Protect your account", description: "If you already disclosed a credential or code, move to the recovery guidance immediately.", href: "/emergency" });
  if (hasFinancial) steps.push({ title: "Verify the person and request", description: "Confirm the sender's identity, recipient, amount and reason for the payment using a trusted channel before sending money.", href: "/emergency" });
  steps.push({ title: "Check your security", description: "Use the Security Health Check to identify weaknesses that may make future scams more damaging.", href: "/assessment" });
  return steps.slice(0, 4);
}

export default function Analyzer() {
  const [text, setText] = useState("");
  const [signals, setSignals] = useState<Signal[]>([]);
  const [analyzed, setAnalyzed] = useState(false);
  const [urlChecks, setUrlChecks] = useState<Array<{ url: string; domain: string; overallRisk: "low" | "medium" | "high"; overallScore: number; confidence: number; findings: Array<{ id: string; title: string; severity: string; explanation: string; recommendation: string; source?: string }>; evidence: Array<{ label: string; status: string; result: string; detail: string; source?: string }>; couldNotVerify: string[] }>>([]);
  const [urlCheckStatus, setUrlCheckStatus] = useState<"idle" | "checking" | "complete">("idle");
  const resultRef = useRef<HTMLDivElement | null>(null);

  async function run() {
    const result = getSignals(text);
    setSignals(result);
    setUrlChecks([]);
    setUrlCheckStatus("idle");
    setAnalyzed(true);

    // Reuse the existing server-side URL verification engine for destinations
    // found in the message. Limit checks to three unique URLs per submission.
    const extractedUrls = [...new Set(
      (text.match(new RegExp("https?://\\S+|www\\.\\S+", "gi")) ?? [])
        .map((value) => value.replace(/[),.;!?]+$/, ""))
        .filter(Boolean)
    )].slice(0, 3);

    let checkedUrls: Array<{ url: string; domain: string; overallRisk: "low" | "medium" | "high"; overallScore: number; confidence: number; findings: Array<{ id: string; title: string; severity: string; explanation: string; recommendation: string; source?: string }>; evidence: Array<{ label: string; status: string; result: string; detail: string; source?: string }>; couldNotVerify: string[] }> = [];
    if (extractedUrls.length > 0) {
      setUrlCheckStatus("checking");
      const results = await Promise.all(extractedUrls.map(async (url) => {
        try {
          const response = await fetch("/api/verify/url", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url }),
          });
          if (!response.ok) return null;
          const data = await response.json();
          if (!data || typeof data.overallScore !== "number" || !Array.isArray(data.findings)) return null;
          return {
            url,
            domain: String(data.domain ?? ""),
            overallRisk: data.overallRisk,
            overallScore: data.overallScore,
            confidence: Number(data.confidence ?? 0),
            findings: data.findings,
            evidence: Array.isArray(data.evidence) ? data.evidence : [],
            couldNotVerify: Array.isArray(data.couldNotVerify) ? data.couldNotVerify : [],
          };
        } catch {
          return null;
        }
      }));
      checkedUrls = results.filter((item): item is NonNullable<typeof item> => item !== null) as typeof checkedUrls;
      setUrlChecks(checkedUrls);
      setUrlCheckStatus("complete");
    }

    const urlRiskFloor = checkedUrls.some((item) => item.overallRisk === "high") ? 88 : checkedUrls.some((item) => item.overallRisk === "medium") ? 45 : 0;
    const riskScore = Math.max(getRiskScore(result), urlRiskFloor);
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

  function clearAnalyzer() { setText(""); setSignals([]); setAnalyzed(false); setUrlChecks([]); setUrlCheckStatus("idle"); }

  useEffect(() => {
    if (!analyzed) return;
    const timer = window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    return () => window.clearTimeout(timer);
  }, [analyzed]);

  const urlRiskFloor = urlChecks.some((item) => item.overallRisk === "high") ? 88 : urlChecks.some((item) => item.overallRisk === "medium") ? 45 : 0;
  const riskScore = Math.max(getRiskScore(signals), urlRiskFloor);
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
        {urlCheckStatus === "checking" && <div className="callout" role="status"><strong>Checking links found in the message…</strong><p>DNS, URL-structure and configured threat-intelligence checks are running. The message analysis is already available.</p></div>}
        {urlChecks.length > 0 && <section style={{ marginTop: "2rem" }}><div className="section-heading"><small>LINK INTELLIGENCE</small><h2>Technical checks on links in this message</h2></div><p>Each extracted destination was submitted to the existing server-side URL verification service. Checks may include DNS resolution, URL structure and configured threat-intelligence providers. They do not establish website ownership or guarantee that its content is legitimate.</p><div className="grid">{urlChecks.map((check) => <article className="card" key={check.url}><small>{check.domain || "URL destination"} · {check.overallScore}/100 · {check.overallRisk.toUpperCase()} URL RISK</small><p style={{ overflowWrap: "anywhere" }}>{check.url}</p>{check.findings.length ? check.findings.map((finding) => <div key={finding.id} style={{ marginTop: "0.75rem" }}><strong>{finding.title}</strong><p>{finding.explanation}</p><p><strong>Recommended action:</strong> {finding.recommendation}</p></div>) : <p>No known threat or structural warning was returned by the checks that completed. This is not proof that the destination is safe.</p>}<div style={{ marginTop: "0.75rem" }}><strong>Evidence checks</strong>{check.evidence.map((item, index) => <p key={item.label + "-" + index}><strong>{item.label}:</strong> {item.detail} <small>({item.status})</small></p>)}</div>{check.couldNotVerify.length > 0 && <p><strong>Not verified:</strong> {check.couldNotVerify.join("; ")}.</p>}</article>)}</div></section>}
        {urlCheckStatus === "complete" && urlChecks.length === 0 && /https?:\/\/|www\./i.test(text) && <div className="callout"><strong>Link checks could not be completed.</strong><p>The message warning-pattern analysis is still shown. A failed or unavailable URL check must never be interpreted as evidence that a destination is safe.</p></div>}
        <section style={{ marginTop: "2rem" }}><div className="section-heading"><small>EVIDENCE & LIMITATIONS</small><h2>What we could and could not verify</h2></div><div className="callout"><strong>What we detected</strong><p>{signals.length > 0 ? `The text matched ${signals.length} warning-pattern ${signals.length === 1 ? "category" : "categories"}: ${signals.map((s) => s.title).join(", ")}.` : "The text did not match the warning-pattern categories currently checked by this analyzer."}</p></div><Explain term="What could not be verified?"><p>This analyzer cannot establish who actually sent the message, whether the sender controls the claimed identity, whether an emergency is genuine, or whether a payment recipient is the intended person.</p><p>It cannot guarantee that a message is safe simply because it contains few or no obvious warning signs.</p></Explain><Explain term="Why does this matter?"><p>A legitimate person can ask for emergency help or ask you to pay a third party. A scammer can use the same story. The analyzer therefore identifies risk patterns and recommends independent verification rather than declaring every such request fraudulent.</p></Explain></section>
        <section id="recommended-action" style={{ marginTop: "2rem" }}><div className="section-heading"><small>WHAT YOU SHOULD DO NEXT</small><h2>Do not let the message make the decision for you.</h2></div><div className="callout"><strong>Recommended immediate action</strong><p>Do not click, reply, send money, provide credentials, download files or follow instructions from the message until you have independently verified the request.</p></div><div className="grid">{nextSteps.map((step) => <article className="card" key={step.title}><h3>{step.title}</h3><p>{step.description}</p><Link href={step.href} className="button secondary">Continue →</Link></article>)}</div></section>
        <Explain term="How do I independently verify?"><p>Independently verify means checking the claim using a trusted source that you did not receive from the suspicious message.</p><p>For a money request, call the person on a number you already trust or verify them through another trusted contact. If the message gives a different person's bank account, independently confirm why that recipient is being used and confirm the recipient details before transferring any money.</p></Explain>
        <div className="callout"><strong>Important limitation</strong><p>This analyzer is a decision-support tool, not a guarantee that a message is safe or fraudulent. A sophisticated scam may contain few obvious warning signs, while a legitimate message may contain language that looks suspicious.</p></div>
        <div className="callout"><strong>VERIFY BEFORE YOU TRUST.</strong><p>A familiar name, emotional story, convincing screenshot or urgent request is not proof that something is legitimate. When money, credentials, identity, sensitive information or an irreversible action is involved, slow down and verify before acting.</p></div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: "1.5rem" }}><button type="button" className="button primary" onClick={clearAnalyzer}>Analyze another message →</button></div>
      </div></section>}
    </main>
  );
}
