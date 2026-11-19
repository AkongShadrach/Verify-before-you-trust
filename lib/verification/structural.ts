import type {
  IntelligenceCoverage,
  VerificationEvidence,
  VerificationFinding,
  VerificationResult,
} from "./types";

import { checkDomainExists } from "./domain";
import {
  intelligenceProviders,
  runIntelligenceProviders,
} from "./intelligence";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function riskFromScore(score: number) {
  if (score >= 70) return "high" as const;
  if (score >= 35) return "medium" as const;
  return "low" as const;
}

function sanitizeUrlForThreatIntelligence(parsed: URL): { url: string; redacted: boolean } {
  const safe = new URL(parsed.href);
  let redacted = false;

  if (safe.username || safe.password) {
    safe.username = "";
    safe.password = "";
    redacted = true;
  }

  if (safe.hash) {
    safe.hash = "";
    redacted = true;
  }

  const sensitiveParameter = /^(access_token|auth|authorization|code|email|key|otp|password|phone|pin|secret|session|signature|sig|token|verification_code)$/i;
  for (const key of Array.from(safe.searchParams.keys())) {
    if (sensitiveParameter.test(key)) {
      safe.searchParams.delete(key);
      redacted = true;
    }
  }

  return { url: safe.href, redacted };
}

export async function analyzeUrlStructure(
  input: string
): Promise<VerificationResult> {
  const value = /^https?:\/\//i.test(input.trim())
    ? input.trim()
    : `https://${input.trim()}`;

  const parsed = new URL(value);
  const hostname = parsed.hostname
  .toLowerCase()
  .replace(/\.$/, "");
  const intelligenceInput = sanitizeUrlForThreatIntelligence(parsed);
  /*
   * DOMAIN / EXTERNAL INTELLIGENCE
   *
   * Domain checks and intelligence providers are deliberately
   * kept separate. New intelligence providers can be added
   * without changing this verification engine.
   */

  const [domainCheck, intelligenceResults] = await Promise.all([
    checkDomainExists(hostname),
    runIntelligenceProviders(
      intelligenceInput.url,
      intelligenceProviders
    ),
  ]);

  /*
   * Aggregate intelligence-provider output.
   */

  const intelligenceFindings =
    intelligenceResults.flatMap(
      (result) => result.findings
    );

  const intelligenceEvidence =
    intelligenceResults.flatMap(
      (result) => result.evidence
    );

    const intelligenceCoverage: IntelligenceCoverage[] =
  intelligenceResults.map((result) => {
    const provider = intelligenceProviders.find(
      (item) => item.name === result.provider
    );

    return {
      provider: result.provider,
      status: result.status,
      access: provider?.access ?? "paid",
      checked: result.status === "checked",
      detail:
        result.status === "checked"
          ? `The ${result.provider} intelligence check completed successfully.`
          : result.status === "not-configured"
            ? `The ${result.provider} intelligence check is not configured.`
            : result.status === "billing-required"
              ? `The ${result.provider} intelligence check requires billing-enabled access.`
              : `The ${result.provider} intelligence check could not be completed.`,
    };
  });

  const findings: VerificationFinding[] = [];

  let score = 8;

  /*
   * DOMAIN / DNS
   */

  if (domainCheck.status === "unresolved") {
    score += 35;

    findings.push({
      id: "domain-not-resolving",
      category: "domain",
      title: "Domain could not be resolved",
      severity: "high",
      explanation:
        "The supplied hostname did not resolve to a network address when checked by the server. This may mean the domain does not currently exist, its DNS is unavailable, or the domain is temporarily unreachable.",
      recommendation:
        "Do not provide information, make payments or rely on this destination until the domain can be independently verified.",
    });
  }

  /*
   * EXTERNAL INTELLIGENCE
   *
   * Provider-specific findings are now returned through the
   * common intelligence architecture.
   */

  for (const intelligenceFinding of intelligenceFindings) {
    findings.push(intelligenceFinding);

    /*
     * A high-severity intelligence finding represents a
     * significant threat signal. The exact provider remains
     * responsible for determining the finding severity.
     */

    if (intelligenceFinding.severity === "high") {
  score += 70;
} else if (intelligenceFinding.severity === "medium") {
  score += 25;
} else if (intelligenceFinding.severity === "low") {
  score += 10;
}
  }

  /*
   * URL STRUCTURE
   */

  if (parsed.protocol !== "https:") {
    score += 18;

    findings.push({
      id: "https",
      category: "url-structure",
      title: "HTTPS is not being used",
      severity: "medium",
      explanation:
        "The supplied address is not using HTTPS. This does not by itself prove malicious intent, but it reduces the protection expected for normal web traffic.",
      recommendation:
        "Do not enter sensitive information until the destination has been independently verified.",
    });
  }

  if (hostname.includes("--")) {
    score += 12;

    findings.push({
      id: "double-hyphen",
      category: "url-structure",
      title: "Double hyphen in the hostname",
      severity: "low",
      explanation:
        "Double hyphens are not automatically malicious, but unusual domain construction deserves closer inspection.",
      recommendation:
        "Compare the registered domain with the organisation's known genuine domain.",
    });
  }

  if (hostname.split(".").length > 3) {
    score += 15;

    findings.push({
      id: "subdomains",
      category: "url-structure",
      title: "Multiple subdomain levels",
      severity: "low",
      explanation:
        "Multiple subdomains can be legitimate, but long or unexpected structures can make a deceptive address look familiar.",
      recommendation:
        "Read the actual registered domain from right to left rather than trusting the first words in the address.",
    });
  }

  if (
    hostname.includes("xn--") ||
    /[^\x00-\x7F]/.test(hostname)
  ) {
    score += 28;

    findings.push({
      id: "internationalized-domain",
      category: "url-structure",
      title: "Internationalized or encoded hostname",
      severity: "high",
      explanation:
        "Internationalized or encoded domain characters can sometimes be used to create look-alike addresses.",
      recommendation:
        "Compare the domain character-by-character with the genuine organisation's address.",
    });
  }

  if (parsed.username || parsed.password) {
    score += 32;

    findings.push({
      id: "embedded-credentials",
      category: "url-structure",
      title: "Credentials embedded in the URL",
      severity: "high",
      explanation:
        "The URL contains username or password information. This is unusual for ordinary browsing and can expose sensitive information if the URL is shared.",
      recommendation:
        "Do not continue through a suspicious URL containing embedded credentials.",
    });
  }

  if (
    parsed.port &&
    !["80", "443"].includes(parsed.port)
  ) {
    score += 16;

    findings.push({
      id: "non-standard-port",
      category: "url-structure",
      title: `Non-standard port (${parsed.port})`,
      severity: "medium",
      explanation:
        "The destination uses a port other than the common HTTP/HTTPS ports.",
      recommendation:
        "Verify the destination independently before entering credentials or making a payment.",
    });
  }

  score = clamp(score, 0, 95);

  /*
   * EVIDENCE
   */

  const evidence: VerificationEvidence[] = [
    {
      category: "Domain",
      label: "DNS resolution",
      status: domainCheck.checked
        ? "checked"
        : "unavailable",
      result: domainCheck.checked
        ? domainCheck.exists
          ? "negative"
          : "positive"
        : "inconclusive",
      detail: domainCheck.detail,
      source: "Server DNS resolver",
    },

    /*
     * External intelligence evidence is supplied by the
     * intelligence providers themselves.
     */

    ...intelligenceEvidence,

    {
      category: "URL structure",
      label: "Protocol",
      status: "checked",
      result:
        parsed.protocol === "https:"
          ? "negative"
          : "positive",
      detail:
        `${parsed.protocol.replace(":", "").toUpperCase()} is being used.`,
    },

    {
      category: "Domain",
      label: "Hostname",
      status: "checked",
      result: "negative",
      detail:
        `The hostname identified for this check is ${hostname}.`,
    },

    {
      category: "URL structure",
      label: "Pattern checks",
      status: "checked",
      result: findings.some(
        (finding) =>
          finding.category === "url-structure"
      )
        ? "positive"
        : "negative",
      detail:
        "The URL was examined for the structural warning patterns currently implemented.",
    },
  ];

  /*
   * VERIFICATION SCOPE
   */

  const couldVerify = [
    "URL syntax and protocol",
    "Hostname structure",
    "Several technical URL characteristics visible directly in the supplied address",
    "Whether the hostname currently resolves through DNS",
    ...(
      intelligenceResults
        .filter(
          (result) =>
            result.status === "checked"
        )
        .map(
          (result) =>
            `Results returned by ${result.provider}`
        )
    ),
  ];

  const couldNotVerify = [
    "Who owns or controls the domain",
    "Domain registration age and history",
    "Independent reputation outside the intelligence sources currently connected",
    "Whether the organisation represented by the site is genuine",
    "Whether the destination content is safe",
    ...(intelligenceInput.redacted
      ? ["Sensitive URL credentials, fragments or query parameters were removed before external threat-intelligence checks."]
      : []),
  ];

  /*
   * Record providers that could not complete their checks.
   */

  for (const result of intelligenceResults) {
    if (result.status !== "checked") {
      couldNotVerify.push(
        result.status === "not-configured"
          ? `${result.provider} is not configured for this deployment`
          : result.status === "billing-required"
            ? `${result.provider} requires billing-enabled access`
            : `${result.provider} could not complete its intelligence check`
      );
    }
  }

  /*
   * NEXT ACTIONS
   */

  const hasHighIntelligenceFinding =
    intelligenceFindings.some(
      (finding) =>
        finding.category === "threat-intelligence" &&
        finding.severity === "high"
    );

  const nextActions = hasHighIntelligenceFinding
    ? [
        "Do not open or interact with the destination.",
        "Do not provide passwords, OTPs, PINs, recovery phrases or private keys.",
        "Do not make payments or download files from the destination.",
        "Verify the organisation through an independently obtained official source.",
        "If the link came from a message, analyse the message context as well.",
      ]
    : findings.length > 0
      ? [
          "Do not provide passwords, OTPs, PINs, recovery phrases or private keys.",
          "Verify the organisation through an independently obtained official source.",
          "If the link came from a message, analyse the message context as well.",
        ]
      : [
          "Verify the organisation through an independently obtained official source.",
          "Do not treat HTTPS or a clean structural result as proof of legitimacy.",
          "If the link came from a message, analyse the message context as well.",
        ];

  /*
   * CONFIDENCE
   *
   * Confidence refers to the available evidence,
   * not the probability that the website is fraudulent.
   */

  /*
 * CONFIDENCE
 *
 * Confidence represents the completeness and quality
 * of the evidence that was actually available.
 *
 * It is NOT the probability that the website is fraudulent.
 */

const totalIntelligenceProviders =
  intelligenceCoverage.length;

const checkedIntelligenceProviders =
  intelligenceCoverage.filter(
    (coverage) =>
      coverage.checked
  ).length;

const intelligenceCoverageRatio =
  totalIntelligenceProviders > 0
    ? checkedIntelligenceProviders /
      totalIntelligenceProviders
    : 0;

/*
 * Base confidence comes from the verification layers
 * that are always available: URL parsing, structural
 * analysis and DNS.
 */

let confidence = 55;

/*
 * Add up to 30 points for completed external
 * intelligence coverage.
 */

confidence += Math.round(
  intelligenceCoverageRatio * 30
);

/*
 * Structural findings provide additional evidence
 * quality, but do not make confidence unlimited.
 */

if (findings.length > 0) {
  confidence += Math.min(
    findings.length * 2,
    10
  );
}

/*
 * A high-confidence external threat match means the
 * available threat signal itself is strong.
 */

if (hasHighIntelligenceFinding) {
  confidence = Math.max(
    confidence,
    85
  );
}

/*
 * If an external provider could not be checked,
 * confidence must not imply complete coverage.
 */

const hasUnavailableIntelligence =
  intelligenceCoverage.some(
    (coverage) =>
      !coverage.checked
  );

if (hasUnavailableIntelligence) {
  confidence = Math.min(
    confidence,
    85
  );
}

confidence = clamp(
  confidence,
  0,
  95
);

  return {
    version: "1.0",
    url: parsed.href,
    domain: hostname,
    overallRisk: riskFromScore(score),
    overallScore: score,
    confidence,
    intelligenceCoverage,
    findings,
    evidence,
    couldVerify,
    couldNotVerify,
    nextActions,
  };
}