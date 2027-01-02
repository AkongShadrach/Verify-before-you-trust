export type ExplicitClaim = {
  kind: "location" | "job-role";
  value: string;
  normalisedValue: string;
  sourceMessageIndex: number;
  evidenceText: string;
  confidence: "high";
};

type ClaimPattern = {
  kind: ExplicitClaim["kind"];
  expression: RegExp;
};

const CLAIM_PATTERNS: ClaimPattern[] = [
  {
    kind: "location",
    expression: /\bI(?:\s+am|['’]m)\s+(?:(?:currently|now)\s+)?(?:living|based|located|staying)\s+in\s+([A-Za-z][A-Za-z ,.'-]{1,48})/i,
  },
  {
    kind: "location",
    expression: /\bI(?:\s+currently)?\s+live\s+in\s+([A-Za-z][A-Za-z ,.'-]{1,48})/i,
  },
  {
    kind: "location",
    expression: /\bI(?:\s+am|['’]m)\s+(?:currently\s+)?in\s+([A-Za-z][A-Za-z ,.'-]{1,48})/i,
  },
  {
    kind: "job-role",
    expression: /\bI\s+work\s+as\s+(?:a|an)\s+([A-Za-z][A-Za-z -]{1,38})/i,
  },
  {
    kind: "job-role",
    expression: /\bI\s+(?:am|['’]m)\s+(?:a|an)\s+([A-Za-z][A-Za-z -]{1,38})/i,
  },
  {
    kind: "job-role",
    expression: /\bmy\s+(?:job|role|position)\s+is\s+([A-Za-z][A-Za-z -]{1,38})/i,
  },
];

function normaliseClaim(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function isQuoted(message: string, matchIndex: number, matchLength: number): boolean {
  const before = message.slice(0, matchIndex);
  const openingDouble = before.lastIndexOf('"');
  const closingDouble = message.indexOf('"', matchIndex);
  if (openingDouble >= 0 && closingDouble >= matchIndex + matchLength - 1) return true;

  const openingCurly = Math.max(before.lastIndexOf("“"), before.lastIndexOf("‘"));
  const closingCurly = Math.min(
    ...[message.indexOf("”", matchIndex), message.indexOf("’", matchIndex)].filter((index) => index >= 0),
  );
  return openingCurly >= 0 && Number.isFinite(closingCurly) && closingCurly >= matchIndex + matchLength - 1;
}

function isHypotheticalOrAttributed(message: string, matchIndex: number): boolean {
  const sentenceStart = Math.max(
    message.lastIndexOf(".", matchIndex - 1),
    message.lastIndexOf("!", matchIndex - 1),
    message.lastIndexOf("?", matchIndex - 1),
    message.lastIndexOf("\n", matchIndex - 1),
  ) + 1;
  const prefix = message.slice(sentenceStart, matchIndex).toLowerCase();
  return /\b(if|suppose|imagine|hypothetically|someone said|they said|he said|she said|the message says|the profile says)\b/.test(prefix);
}

function cleanValue(raw: string): string {
  const sentenceBoundary = /[.!?](?=\s+[A-Z]|$)/g;
  let boundary: RegExpExecArray | null;
  while ((boundary = sentenceBoundary.exec(raw)) !== null) {
    const precedingWord = raw.slice(0, boundary.index).trim().split(/\s+/).at(-1)?.toLowerCase();
    if (boundary[0] === "." && ["st", "mt", "ft"].includes(precedingWord ?? "")) continue;
    raw = raw.slice(0, boundary.index);
    break;
  }

  return raw
    .replace(/\s+(?:and|but|because|while|when|so)\b.*$/i, "")
    .replace(/[\s,;:]+$/, "")
    .trim()
    .split(/\s+/)
    .slice(0, 5)
    .join(" ");
}

/**
 * Extracts only narrow, first-person claims stated explicitly in one message.
 * It does not compare claims, infer truth, or change a risk assessment.
 */
export function extractExplicitClaims(messages: string[]): ExplicitClaim[] {
  const claims: ExplicitClaim[] = [];

  messages.forEach((message, sourceMessageIndex) => {
    if (typeof message !== "string" || !message.trim()) return;

    for (const pattern of CLAIM_PATTERNS) {
      const match = pattern.expression.exec(message);
      if (!match || !match[1]) continue;
      if (isQuoted(message, match.index, match[0].length)) continue;
      if (isHypotheticalOrAttributed(message, match.index)) continue;

      const value = cleanValue(match[1]);
      const normalisedValue = normaliseClaim(value);
      if (normalisedValue.length < 2) continue;
      if (claims.some((claim) => claim.sourceMessageIndex === sourceMessageIndex && claim.kind === pattern.kind)) continue;

      claims.push({
        kind: pattern.kind,
        value,
        normalisedValue,
        sourceMessageIndex,
        evidenceText: match[0].trim(),
        confidence: "high",
      });
    }
  });

  return claims;
}
