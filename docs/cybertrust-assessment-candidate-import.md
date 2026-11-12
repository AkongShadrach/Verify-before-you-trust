# CyberTrust Assessment Candidate Import

This workflow stages the Academy knowledge-check inventory into the independent formal assessment bank. It does not modify Academy lesson content.

## Safety properties

- Exactly 960 unique source question IDs are required.
- Every candidate must have a matching source-manifest record, lesson ID, registry membership and 40-character Git blob SHA.
- Numeric Academy answer indexes are converted into stable option IDs (A, B, ...).
- Formal assessment IDs are generated independently by the database as UUIDs.
- Imported rows are always `editorial_review_status = pending`, `publication_status = draft` and `active = false`.
- Existing rows are not overwritten on reruns; conflicts on `source_question_id` are ignored.
- No import operation approves or publishes a question.

## Run a dry run

1. Open GitHub Actions for the repository.
2. Select **CyberTrust Assessment Candidate Import**.
3. Choose **Run workflow** on `feature/pi-network-integration`.
4. Leave **execute_import** unchecked.
5. Inspect the workflow log. It must report 960 candidates, 960 verified provenance records and 960 inactive drafts.

## Execute the import

Before execution, configure these GitHub Actions repository secrets:

- `SUPABASE_URL`: the project's Supabase URL.
- `SUPABASE_SECRET_KEY`: the server-side Supabase secret key. Never use a `NEXT_PUBLIC_` key here.

Then repeat the workflow dispatch with **execute_import** checked. The workflow regenerates the inventory from the checked-out feature branch, validates it, and writes in batches of 100. It checks the final bank row count is exactly 960.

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

The Assessment Centre API deliberately selects only active, published and approved questions. Therefore the learner-facing page should continue to report that the question bank is being prepared until a separate review and deliberate publication process is completed.

## Important limitation

A verified source hash proves which Academy source file the candidate came from; it does not prove that the question is technically correct or suitable for a formal assessment. The import is staging only. The editorial review and specialist exception process remain separate release gates.
