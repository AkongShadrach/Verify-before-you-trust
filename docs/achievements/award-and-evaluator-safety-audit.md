# Achievement Award and Evaluator Safety Audit

**Branch:** `game-development`  
**Status:** Static/read-only code review; not a test report.  
**Production:** No database writes or migrations performed.

## Reviewed files

- `app/api/challenges/[challengeId]/route.ts`
- `supabase/migrations/20261015220000_award_challenge_badge_once.sql`
- `supabase/migrations/20261015223000_evaluate_challenge_achievements.sql`
- `lib/game-levels.ts`

## Positive safeguards observed

1. Challenge finalization is delegated to `finalize_challenge_submission`, intended to persist the attempt, daily bonus claim and stats in one transaction.
2. The route rejects an attempt that is already completed and validates selected answer indexes against the option count.
3. Badge awards use a unique `(user_id, badge_id)` conflict target; the badge-award RPC applies XP only when it inserted a new earned-badge row.
4. The badge-award RPC is restricted to `service_role` and sets `search_path = public`.
5. The route re-reads persisted XP after mission and badge awards before returning the displayed player level.
6. The award migration's initial-stat insert and update paths now use all 20 thresholds defined in `lib/game-levels.ts`.

## Risks and gaps that block release

### 1. No automated validation yet
The migrations have not been applied to a disposable test database, and no Postgres integration tests or gameplay tests have been run. Static review cannot establish that the SQL compiles against the actual schema or that concurrency behavior is correct.

### 2. Challenge submission and badge awards are separate transactions
The challenge finalization RPC commits before the route awards badges. If an award RPC fails, the API can return an error after the challenge has already been persisted. The route includes recovery paths on subsequent submissions, but recovery is not immediate if the player stops playing. Consider a durable pending-award/outbox design or a safe retry mechanism before release.

### 3. The award RPC's idempotency depends on the database constraint
The award function relies on a unique constraint/index for `challenge_user_badges(user_id, badge_id)`. Verify that exact constraint exists in the target schema and test two concurrent award requests. Do not assume the migration's conflict target will work until schema-checked.

### 4. Existing earned rows do not reconcile historical XP
If an earned-badge row already exists, the award RPC returns `false` without adding XP. This prevents duplicate payment, but it also means it cannot repair a historical case where the badge row exists and its XP was never applied. Any historical repair needs a separate audited reconciliation process; do not make the award RPC pay existing rows again.

### 5. Specialist achievements are not implemented by the generic evaluator
The evaluator supports only `challenge_count`, `streak`, `mission_slug`, and `campaign_slug`. It does not yet evaluate mapped challenge IDs, correct-answer thresholds, challenge difficulty, or ordered mission sequences. The 22 specialist achievements must not be seeded with unsupported requirement types and assumed to work.

### 6. Streak eligibility semantics need explicit approval and tests
The route counts completed attempts (including wrong answers) as activity days, using a client-supplied timezone with UTC fallback. This can be valid for a participation streak, but it must be an explicit product rule. Test timezone changes, invalid timezones, attempts around midnight, missed days, duplicate submissions and concurrent submissions. Ensure badge evaluator and displayed streak use the same definition.

### 7. Evaluator correctness and idempotency
The generic evaluator calls the award RPC inside a loop. It should be tested with no stats row, inactive badges, malformed/unknown requirement types, repeated invocation, and simultaneous invocations. Unknown requirement types currently do not award, which is safer than guessing but can silently leave a badge unreachable.

### 8. XP/level invariants
Badge XP updates total XP and level but intentionally does not update challenge-attempt counters, accuracy, streaks or `last_challenge_at`. Test that the UI and all downstream systems expect those semantics. Verify the level at each threshold and one XP below/at/above each threshold against `getGameLevel`.

## Required disposable-database test matrix

- First badge award with no stats row.
- First badge award with an existing stats row at each level boundary.
- Repeat award for the same user/badge.
- Two concurrent awards for the same user/badge.
- Two different badge awards concurrently for one user.
- Badge inactive or nonexistent.
- Existing earned row with deliberately mismatched stats XP (verify no silent double payment).
- First challenge correct; first challenge incorrect; retry correct after wrong.
- Duplicate submission of one attempt.
- Concurrent submissions of two attempts for the same challenge.
- Mission completion reward and badge retry after a simulated failure between steps.
- Campaign completion with inactive missions, no missions, incomplete missions and all missions completed.
- Participation count with repeated challenge retries and wrong answers.
- Streak across timezone midnight, daylight-saving transitions, invalid timezone, one missed day, and duplicate attempts on a day.
- Unknown/malformed requirement JSON.
- All 20 XP level thresholds.

## Release gates

1. Run the migrations against a disposable Supabase/Postgres environment with the actual schema.
2. Add automated SQL tests for award uniqueness, XP consistency, evaluator behavior and level boundaries.
3. Test the challenge route end-to-end, including simulated RPC failure and retry recovery.
4. Complete the 30-item definition reconciliation and specialist mappings.
5. Review and approve the final migration set before any production execution or merge.

No production data has been changed by this audit.


## Production schema check (read-only, 2026-10-16)

A fresh read-only inspection of production constraints confirmed:

- `challenge_user_badges` has primary key `(user_id, badge_id)`. This supports the award function's idempotency conflict target and enforces one earned row per user/badge.
- `challenge_user_stats` has primary key `(user_id)`, so the award function's stats upsert conflict target is supported.
- `challenge_badges.slug` is unique.
- `challenge_mission_progress` has primary key `(user_id, mission_id)`.

These confirm the relevant conflict targets against the current production schema, but do not substitute for testing the new RPCs against the exact schema on a disposable database.

## Static level-threshold parity check

The 20 thresholds in `lib/game-levels.ts` are:
`0, 500, 1200, 2000, 3000, 4500, 6500, 10000, 14000, 19000, 25000, 32000, 40000, 50000, 62000, 76000, 92000, 110000, 132000, 160000`.

A static comparison of the two CASE expressions in `award_challenge_badge_once` found the same upper-bound thresholds in descending order, and the initial-insert path now includes Level 8 through Level 20. This is a source-level comparison only; boundary and database execution tests remain outstanding.


## Follow-up read-only database inspection (2026-10-16)

The production database was queried read-only for the challenge submission RPCs and their helper functions.

- `public.finalize_challenge_submission(...)` exists in production and returns JSONB. Its body changes a started attempt to completed, records the answer, awards correct-answer XP/daily bonus, and delegates stats updates to `public.apply_challenge_stats_delta(...)`. The attempt update is guarded by attempt ID, user ID, challenge ID, and `status = 'started'`, which prevents a second finalization of the same attempt.
- `public.apply_challenge_stats_delta(...)` exists in production, but its currently inspected function body calculates stored levels only through level 7 (6,500 XP).
- The development migration `20261015090000_expand_challenge_levels_to_20.sql` adds `challenge_level_for_xp` plus a trigger that synchronizes `challenge_user_stats.level` from total XP through level 20. This is an important migration dependency: the development migration must be applied before release if the 20-level progression is expected to remain consistent for normal challenge XP as well as badge XP.
- Repository-wide tree/search did not find a migration defining `finalize_challenge_submission` or `apply_challenge_stats_delta`. They are present in production, but their source migration is not currently represented in the inspected development migration files. Before release, locate their original migration/source of truth or explicitly document that they are pre-existing managed database functions. Do not recreate them from a partial production definition without a reviewed migration.
- No production writes were performed. No migrations or automated tests were run.

### Additional release check

In a disposable database, apply the migration chain in order and verify: (1) the trigger upgrades levels consistently at every threshold through level 20; (2) challenge finalization updates XP and stats exactly once; and (3) badge awards do not alter challenge attempt counters or activity timestamps. The trigger and badge RPC both touch the stored level, so test them together rather than in isolation.


## Critical follow-up: migration-chain conflict and catalogue reconciliation (2026-10-16)

Static comparison of the achievement migrations found release-blocking issues:

1. **The final evaluator migration regresses specialist support.** Migration `20261015180000_evaluate_challenge_achievements.sql` supports `correct_challenges`, `topic_correct_count`, `category_correct_count`, `mission_count`, and `campaign_completion` in addition to basic progress types. The later migration `20261015223000_evaluate_challenge_achievements.sql` replaces that same function but only supports `challenge_count`, `streak`, `mission_slug`, and `campaign_slug`. Because the later migration runs last, specialist achievement requirements become unreachable. The final evaluator must merge the necessary behavior instead of overwriting it with the reduced implementation.

2. **The intended achievement names do not fully match the final migration data.** The reconciliation migration renames a number of definitions to the agreed names, but several catalogue decisions remain mismatched or absent compared with the current 30-name plan. The final seed + reconciliation result must be audited as one combined catalogue, not reviewed migration-by-migration.

3. **Requirement taxonomy needs validation against the actual schema.** Specialist evaluator matching depends on exact `security_topics.slug` and `security_areas.slug` values. Several aliases are hard-coded. Validate every mapped slug against active production taxonomy and ensure each achievement's description matches the challenges counted. Do not assume similar names imply matching slugs.

4. **Campaign completion semantics differ between evaluator versions.** The earlier evaluator's `campaign_completion` counts campaigns completed by a player; the later generic evaluator's `campaign_slug` evaluates a specific campaign. Keep the intended Season 1 achievement tied to the exact `the-art-of-deception` campaign and ensure the final evaluator does not accidentally award it for any other campaign.

5. **The 3-day streak uses two definitions.** The earlier evaluator calculates a maximum UTC consecutive-day streak from completed attempts; the route also awards the three-day achievement using the player's selected timezone and a current-streak value. These may disagree around midnight/timezone changes. Define one canonical rule and test it.

No migrations were applied, no data was changed, and no automated tests were run. These are static findings from reading the migration files.


## Evaluator consolidation update (2026-10-16)

Updated `supabase/migrations/20261015223000_evaluate_challenge_achievements.sql` on `game-development` to restore support for the specialist requirement types previously present in the earlier evaluator, while retaining generic `mission_slug` and `campaign_slug` requirements. Added support for `correct_challenges`, `mission_count`, `campaign_completion`, `category_correct_count`, and `topic_correct_count`; the specialist counts use distinct challenge IDs with completed correct attempts.

- Commit: `93b9a9bec02609dc818fbebfeb1efc0ea9a595e3`
- This is a code/migration-file edit only. It has not been applied to any database.
- Static text inspection confirms the migration contains the specialist requirement branches, but SQL compilation and runtime behavior have not been tested.
- Remaining blockers: validate exact taxonomy slugs against the live catalogue; replace broad regex category matching with explicit approved mappings; reconcile the final 30 names and requirements; unify UTC vs player-timezone streak semantics; test in a disposable database before release.


## Taxonomy validation and evaluator count bug (2026-10-16)

A read-only query of production `security_areas` and `security_topics` confirmed the following exact slugs used by the current taxonomy:

- Scam area: `scam-phishing-social-engineering`
- Account area: `account-security`
- Payment area: `financial-payment-security`
- Device area: `device-mobile-security`
- Privacy area: `privacy-personal-data`
- Crypto area: `crypto-digital-asset-security`
- Relevant topic slugs include `phishing`, `crypto-phishing`, `social-engineering`, `urgency-pressure`, `fake-support`, `payment-verification`, `transfer-safety`, `pos-safety`, `banking-scams`, `payment-evidence`, `marketplace-payments`, `payment-fraud`, `supplier-vendor-payment-verification`, `payment-controls`, `invoice-supplier-fraud`, `impersonation`, `identity-verification`, `sensitive-identity-requests`, `evidence-preservation`, `reporting-escalation`, `first-response`, `account-recovery`, `account-data-recovery`, `backups-data-recovery`, `recovery-phrases-private-keys`, `password-credential-security`, `mfa-authentication`, `otp-authentication-secrets`, and `business-mfa`.

This confirms the aliases in the evaluator's topic CASE are present in the current taxonomy. It does **not** establish that every challenge is correctly assigned to those topics, nor that the broad regex used for category-level achievements is sufficiently precise. Category matching still needs to be replaced with approved, explicit mapping rules and tested against actual challenge assignments.

The review also found a concrete evaluator bug: the function stored the user's completed-challenge count in `v_progress`, then reset `v_progress` to zero at the start of each badge loop. That made `challenge_count` achievements unreachable. The evaluator now stores the snapshot in a dedicated `v_total_completed` variable and uses that value for `challenge_count`.

- Fix commit: `a754a28c5ffe893d916fe6d41972a5ce28d81e10`
- This is a migration-file change on `game-development` only.
- No database writes or migration execution occurred. SQL compilation and runtime tests remain outstanding.


## Explicit challenge-set requirement support (2026-10-16)

Added a new evaluator requirement type, `challenge_slugs_correct_count`, to `20261015223000_evaluate_challenge_achievements.sql`. It reads an explicit JSON array named `challenge_slugs`, counts distinct mapped challenge IDs with completed correct attempts, and compares that count to the configured `value` threshold. Replaying the same challenge does not increase the count.

- Commit: `3c3f0b59e54a9b92d67f3a609bf63657b739c0cc`
- This change adds evaluator capability only; existing seed definitions have not yet been converted to the new requirement type.
- SQL compilation/runtime, malformed JSON behavior and award idempotency remain untested. A complete migration-chain test is still required.
