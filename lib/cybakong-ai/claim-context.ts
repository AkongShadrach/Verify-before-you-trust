import { extractExplicitClaims } from "./claim-extraction";
import { compareExplicitClaims } from "./claim-comparison";

export type ClaimClarification = {
  kind: "location" | "job-role";
  values: string[];
  prompt: string;
  summary: string;
};

/**
 * Reviews recent learner-authored messages for differing explicit claims.
 * This produces a clarification prompt only; it is not a fraud signal or
 * a risk-scoring input.
 */
export function assessExplicitClaimContext(messages: string[]): ClaimClarification | null {
  const recentMessages = messages
    .filter((message): message is string => typeof message === "string" && Boolean(message.trim()))
    .slice(-8);
  const claims = extractExplicitClaims(recentMessages);
  const comparisons = compareExplicitClaims(claims, recentMessages);
  const difference = comparisons.find((item) => item.status === "unexplained-difference");
  if (!difference) return null;

  const subject = difference.kind === "location" ? "location" : "job or professional role";
  return {
    kind: difference.kind,
    values: difference.values,
    prompt: "Please clarify the difference between the earlier and later " + subject + " statements before relying on either detail.",
    summary: "Some explicit " + subject + " details in the recent conversation do not yet align. This may have an ordinary explanation, such as travel or a change of circumstances; the difference alone is not evidence of deception.",
  };
}
