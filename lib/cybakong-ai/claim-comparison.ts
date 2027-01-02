import type { ExplicitClaim } from "./claim-extraction";

export type ClaimComparisonStatus =
  | "consistent"
  | "possible-change"
  | "unexplained-difference"
  | "insufficient-evidence";

export type ClaimComparison = {
  kind: ExplicitClaim["kind"];
  status: ClaimComparisonStatus;
  values: string[];
  sourceMessageIndexes: number[];
  needsClarification: boolean;
  explanation: string;
};

function normalise(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function isFirstPersonChangeStatement(message: string): boolean {
  const trimmed = message.trim();
  if (/\b(?:if|suppose|imagine|hypothetically)\b/i.test(trimmed)) return false;
  if (/\b(?:i\s+(?:did not|didn't|never|have not|haven't)\s+(?:move|relocate|transfer|change|switch|leave|resign|start|begin)|i am not changing)\b/i.test(trimmed)) return false;
  return /^\s*(?:actually\s+)?i\s+(?:moved|relocated|transferred|returned|came back|travelled|traveled|changed|switched|left|resigned|started|began)\b/i.test(trimmed)
    || /^\s*my\s+(?:new|current)\s+(?:home|location|base|job|role|position)\s+is\b/i.test(trimmed);
}

function explainsLocationChange(message: string, values: string[]): boolean {
  if (!isFirstPersonChangeStatement(message)) return false;
  const destination = message.match(/\bi\s+(?:moved|relocated|transferred)\s+(?:from\s+.+?\s+)?to\s+([A-Za-z][A-Za-z ,.'-]{1,48})/i)?.[1]
    ?? message.match(/\bi\s+(?:returned|came back|travelled|traveled)\s+to\s+([A-Za-z][A-Za-z ,.'-]{1,48})/i)?.[1]
    ?? message.match(/\bmy\s+(?:new|current)\s+(?:home|location|base)\s+is\s+([A-Za-z][A-Za-z ,.'-]{1,48})/i)?.[1];
  if (!destination) return false;
  const cleanedDestination = normalise(destination.split(/\s+(?:last|this|in|on|since|for)\s+/i)[0]);
  return values.some((value) => {
    const normalisedValue = normalise(value);
    return cleanedDestination === normalisedValue
      || cleanedDestination.startsWith(normalisedValue + " ")
      || normalisedValue.startsWith(cleanedDestination + " ");
  });
}

function explainsJobChange(message: string, laterClaim: ExplicitClaim): boolean {
  if (!isFirstPersonChangeStatement(message)) return false;
  const normalisedRole = normalise(laterClaim.value);
  const rolePattern = normalisedRole.replace(/\s+/g, "\\s+");
  const hasChangeLanguage = /\bi\s+(?:changed|switched)\s+(?:jobs?|roles?|careers?)\b|\bi\s+(?:left|resigned from)\s+my\s+(?:job|role|position)\b|\bi\s+(?:started|began)\s+(?:working|a new role)\b|\bmy\s+(?:new|current)\s+(?:job|role|position)\s+is\b/i.test(message);
  const roleEvidence = new RegExp(
    "(?:working\\s+as|became|new\\s+role\\s+as|new\\s+(?:job|position)\\s+as|role\\s+is)\\s+(?:(?:a|an)\\s+)?" + rolePattern + "\\b",
    "i",
  ).test(message);
  return hasChangeLanguage && roleEvidence;
}

/**
 * Compares already-extracted first-person claims without deciding whether
 * any claim is true or whether a person is deceptive. It is not risk scoring.
 */
export function compareExplicitClaims(
  claims: ExplicitClaim[],
  messages: string[] = [],
): ClaimComparison[] {
  return (["location", "job-role"] as const).map((kind) => {
    const relevant = claims
      .filter((claim) => claim.kind === kind)
      .slice()
      .sort((a, b) => a.sourceMessageIndex - b.sourceMessageIndex);
    const values = [...new Set(relevant.map((claim) => claim.normalisedValue))];
    const sourceMessageIndexes = [...new Set(relevant.map((claim) => claim.sourceMessageIndex))];

    if (relevant.length < 2) {
      return {
        kind,
        status: "insufficient-evidence",
        values,
        sourceMessageIndexes,
        needsClarification: false,
        explanation: "There are not enough separate explicit statements to compare.",
      };
    }

    if (values.length < 2) {
      return {
        kind,
        status: "consistent",
        values,
        sourceMessageIndexes,
        needsClarification: false,
        explanation: "The explicit statements agree.",
      };
    }

    const firstClaim = relevant[0];
    const lastClaim = relevant[relevant.length - 1];
    const interveningMessages = messages.slice(
      Math.max(0, firstClaim.sourceMessageIndex + 1),
      Math.min(messages.length, lastClaim.sourceMessageIndex + 1),
    );

    const hasChangeExplanation = kind === "location"
      ? interveningMessages.some((message) => explainsLocationChange(message, values))
      : interveningMessages.some((message) => explainsJobChange(message, lastClaim));

    if (hasChangeExplanation) {
      return {
        kind,
        status: "possible-change",
        values,
        sourceMessageIndexes,
        needsClarification: false,
        explanation: "A first-person statement appears to explain the change and aligns with the later claim. This is not suspicious by itself.",
      };
    }

    return {
      kind,
      status: "unexplained-difference",
      values,
      sourceMessageIndexes,
      needsClarification: true,
      explanation: "The explicit statements differ, but the available messages do not explain why. Ask the person to clarify; this difference alone is not evidence of deception.",
    };
  });
}
