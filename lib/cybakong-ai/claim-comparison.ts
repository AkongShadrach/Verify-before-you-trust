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

const CHANGE_EXPLANATIONS: Record<ExplicitClaim["kind"], RegExp[]> = {
  location: [
    /\b(?:i\s+)?(?:moved|relocated|transferred)\s+(?:to|from)\b/i,
    /\b(?:i\s+)?(?:returned|came back|travelled|traveled)\s+to\b/i,
    /\bmy\s+(?:new|current)\s+(?:home|location|base)\s+is\b/i,
  ],
  "job-role": [
    /\b(?:i\s+)?(?:changed|switched)\s+(?:jobs?|roles?|careers?)\b/i,
    /\b(?:i\s+)?(?:left|resigned from)\s+my\s+(?:job|role|position)\b/i,
    /\b(?:i\s+)?(?:started|began)\s+(?:working|a new role)\b/i,
    /\bmy\s+(?:new|current)\s+(?:job|role|position)\s+is\b/i,
  ],
};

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

    const firstIndex = relevant[0].sourceMessageIndex;
    const lastIndex = relevant[relevant.length - 1].sourceMessageIndex;
    const interveningMessages = messages
      .slice(Math.max(0, firstIndex), Math.min(messages.length, lastIndex + 1));

    const hasChangeExplanation = interveningMessages.some((message) =>
      CHANGE_EXPLANATIONS[kind].some((expression) => expression.test(message)),
    );

    if (hasChangeExplanation) {
      return {
        kind,
        status: "possible-change",
        values,
        sourceMessageIndexes,
        needsClarification: false,
        explanation: "The messages include language that may explain a move or role change. The change should not be treated as suspicious by itself.",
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
