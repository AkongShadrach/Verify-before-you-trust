# CyberTrust Assessment Candidate Import

This workflow imports the Academy knowledge-check inventory into the independent formal assessment bank. It does not modify Academy lesson content. Paid AI review is not required.

## Safety properties

- Exactly 960 unique source question IDs are required.
- Every candidate must have a matching source-manifest record, lesson ID, registry membership and 40-character Git blob SHA.
- Numeric Academy answer indexes are converted into stable option IDs (A, B, ...).
- Formal assessment IDs are generated independently by the database as UUIDs.
- Default execution stages rows as `pending`, `draft` and inactive.
- An explicit `publish_questions` workflow choice can import structurally valid Academy source questions as `approved`, `published` and active, based on the product decision to reuse existing lesson knowledge checks. This is a source-reuse decision, not an AI editorial review.
- Validation requires non-empty prompts and explanations, 2–8 non-empty options, unique option text, a valid correct-option index, unique IDs, and verified source provenance.
- Existing rows are not overwritten on reruns; conflicts on `source_question_id` are ignored.
- No import operation approves or publishes a question.

## Run a dry run

1. Open GitHub Actions for the repository.
2. Select **CyberTrust Assessment Candidate Import**.
3. Choose **Run workflow** on `feature/pi-network-integration`.
4. Leave **execute_import** unchecked and **publish_questions** unchecked.
5. Inspect the workflow log. It must report 960 candidates and 960 verified provenance records.

## Execute the import

Before execution, configure these GitHub Actions repository secrets:

- `SUPABASE_URL`: the project's Supabase URL.
- `SUPABASE_SECRET_KEY`: the server-side Supabase secret key. Never use a `NEXT_PUBLIC_` key here.

Then repeat the workflow dispatch with **execute_import** checked. Keep **publish_questions** unchecked to stage drafts. Check **publish_questions** only when you intend all structurally valid source questions to become learner-available immediately. The workflow regenerates the inventory from the feature branch, validates it, and writes in batches of 100. It checks the final bank row count is exactly 960.

If the secret values are not configured, execution fails without importing. A dry run does not need secrets.

## After import

Verify in Supabase:

```sql
select
  count(*) as total_candidates,
  count(*) filter (where editorial_review_status = 'pending') as pending_review,
  count(*) filter (where publication_status = 'draft') as drafts,
  count(*) filter (where active = false) as inactive,
  count(*) filter (where source_manifest_verified = true) as provenance_verified
from public.cybertrust_assessment_questions;
```

Expected result for a clean first import: 960 / 960 / 960 / 960 / 960.

The Assessment Centre API selects only active, published and approved questions. With `publish_questions` enabled, the imported source questions become eligible immediately; with it disabled, the learner-facing page continues to report that the bank is being prepared.

## Important limitation

A verified source hash proves which Academy source file the candidate came from; structural validation does not independently prove the technical correctness of every answer key. Reusing the existing lesson knowledge checks is the chosen launch approach. Questions can be improved later through manual corrections and a future optional AI review. Keep the publication choice deliberate.
