# Achievement Staging Validation Findings

**Checked:** 2026-10-22  
**Target:** `VERIFY_BEFORE_YOU_TRUST_STAGING` (`ffelpdbhnskvomgzprkd`)  
**Method:** Read-only schema, migration-history, and row-count queries. No database writes were performed.

## Findings

- Staging migration history currently contains only four migrations: test badge tables, two level helpers, and the badge award RPC.
- `public.challenge_badges` has the columns `id`, `slug`, `name`, `description`, `xp_reward`, `active`, and `created_at`; it does not yet have the `category`, `requirement`, or `sort_order` columns expected by the full achievement catalogue/evaluator migrations.
- The badge table currently has zero rows.
- `award_challenge_badge_once(uuid, uuid, timestamptz)` exists and returns boolean.
- `evaluate_challenge_achievements` and `finalize_challenge_submission` are not present in this staging project.

## Gate

Do not run the full achievement reconciliation SQL or the new evaluator against this staging schema yet. It is an isolated RPC-test scaffold, not a staging copy of the application schema. First provision the required application schema/migration chain in a disposable branch/database, then run catalogue and RPC integration tests there. Production was not queried or changed as part of this check.
