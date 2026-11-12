# CyberTrust AI Question Review Engine

## Purpose

Run a controlled AI-led editorial quality-control pass over the 960 Academy question candidates. The engine produces recommendations and proposed revisions; it does not approve, publish, import, or modify any database rows.

## Inputs

1. Run `node scripts/audit-academy-question-bank.mjs` to regenerate the authoritative source inventory.
2. The engine reads `artifacts/academy-question-audit/academy-question-inventory.json`.
3. It includes a bounded excerpt of the global canonical/provenance crosswalk as duplicate context. The complete crosswalk remains the authoritative human-authored source reference.

## Safe preparation

```bash
node scripts/run-cybertrust-ai-question-review.mjs
```

This creates 48 input packets of 20 candidates each under `artifacts/cybertrust-ai-question-review/`. No AI provider is called.

## Run the AI review

Configure an OpenAI-compatible chat-completions endpoint:

```bash
export CYBERTRUST_AI_API_KEY="..."
export CYBERTRUST_AI_MODEL="..."
# Optional:
export CYBERTRUST_AI_BASE_URL="https://api.openai.com/v1"
export CYBERTRUST_AI_BATCH_SIZE="20"
node scripts/run-cybertrust-ai-question-review.mjs --review
```

Use a model/provider that supports JSON-object responses. Keep the API key in the local environment or a CI secret; never commit it, place it in client-side code, or expose it to the browser.

## Review rubric

Every item is reviewed for:
- technical accuracy;
- answer-key correctness;
- prompt clarity;
- distractor quality;
- practical relevance;
- assessment suitability;
- explanation quality;
- duplication and coverage;
- fairness and accessibility.

Each review also returns a single primary domain, difficulty, competency, item type, confidence, uncertainty flags, answer-key assessment, and a complete proposed revision when revision is recommended.

## Batch safety and resumability

- Batch size is configurable from 1 to 40; default is 20.
- Every response must contain exactly the expected source IDs once each.
- Stable option IDs must be preserved.
- The recommended correct option must exist in the option set.
- Rubric fields, classifications and confidence are validated before the batch is saved.
- A failed batch is not appended to the results file.
- Completed question IDs are skipped on rerun, allowing interrupted runs to resume.
- The script checks the current inventory count and prepared manifest before processing.

## Outputs

- `batch-NNN.input.json`: prepared candidate packets.
- `review-results.json`: validated AI editorial recommendations.
- `review-manifest.json`: run progress and non-authoritative status.

These are review artifacts, not a formal assessment-bank import payload. The results must be reconciled with the 40 existing module review documents and global crosswalk. Disagreements, low-confidence answers, major answer-key issues and specialist flags require focused adjudication.

## Non-negotiable release gates

- AI output is never formal approval.
- No automatic status transition to `approved`.
- No automatic publication or activation.
- No Supabase/database writes.
- No Academy source edits.
- Only a separate deliberate approval and publication workflow can make an item eligible for learner attempts.
