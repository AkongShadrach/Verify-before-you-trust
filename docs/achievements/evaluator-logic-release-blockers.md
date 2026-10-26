# Achievement Evaluator — Logic and Release Blockers

**Branch:** `game-development`  
**Date:** 2026-10-16  
**Review type:** Static source inspection; no runtime tests or database writes.

## Findings

### Critical — generic `campaign_completion` is not tied to a named campaign

In `supabase/migrations/20261015223000_evaluate_challenge_achievements.sql`, the `campaign_completion` branch counts every active campaign for which all active missions are completed, then compares that count to `requirement.value`. A requirement such as `{"type":"campaign_completion","value":1}` can therefore award the badge after completing *any one* qualifying campaign. It cannot express “complete the designated advanced missions” or “complete Season 1” reliably.

**Resolution:** use an explicit `campaign_slug` requirement for a single named campaign, or add a validated `campaign_slugs`/mission-set requirement for multi-campaign/mission rules. Do not use the generic count for Master of Deception, Scam Survivor, or Deception Destroyer until their exact scope is agreed.

### High — evaluator streak semantics differ from the route's streak calculation

The evaluator calculates the longest run of UTC calendar days from all persisted completed attempts. The route computes the user's activity streak using a user timezone and stores `nextStreak`, then directly awards `three-day-defender` and `seven-day-defender` using that value.

This can cause the route and evaluator to disagree around midnight and for users outside UTC. The evaluator also calculates a **maximum historical streak**, so a past seven-day run can qualify a badge later even if the current streak has ended. That may be intended for a lifetime milestone, but it is not documented as the policy.

**Resolution:** choose and document one policy: timezone (UTC or user-local), activity eligibility (any completed attempt vs correct attempt), and whether the requirement means longest-ever streak or current streak. Make route and evaluator use the same source of truth.

### High — award RPC failure can turn a successful challenge response into an error

The route persists challenge submission first, then awards badges and calls the evaluator. If an award/evaluator RPC fails, the handler throws after the attempt has already been persisted. A client may receive an error despite a completed attempt. The next retry may be safe from duplicate XP because of the unique earned-badge key, but the client-visible state and recovery path need a deliberate design.

**Resolution:** add integration tests that simulate failure after submission; verify that the next request retries badge evaluation without replaying challenge XP or daily bonuses. Consider returning the completed submission while recording a retryable award failure, or use a durable retry mechanism.

### Medium — campaign completion logic and route completion logic must be tested together

The evaluator's `campaign_slug` branch checks that all active missions have completed progress. The route also has mission/campaign completion paths and calls the evaluator after submission. Test empty campaigns, campaigns with no active missions, partially completed missions, duplicate submissions, and the last challenge in a mission. The evaluator correctly prevents an empty campaign from passing its own `campaign_slug` check, but other campaign completion paths should be checked for the same rule.

### Medium — challenge mappings are not ready for production

The `challenge_slugs_correct_count` evaluator counts distinct challenge IDs with completed, correct attempts, which avoids replay inflation. However, this validates only the mechanics, not whether the mapped scenarios teach the intended skill or have reliable answer keys. The draft mappings and threshold of three correct challenges remain unapproved.

**Resolution:** approve scenario-by-scenario mappings, validate answer keys and active status, then add a preflight assertion for every mapped slug. Do not treat a successful slug-existence query as semantic approval.

## Required disposable-database test cases

1. Award the same badge twice and concurrently; assert one earned row and one XP payment.
2. Complete the same challenge repeatedly; assert a specialist count increments only once per challenge ID.
3. Complete a challenge incorrectly, then correctly; assert only the correct completed attempt qualifies specialist progress.
4. Simulate submission success followed by award-RPC failure; retry and assert no duplicate challenge XP and eventual badge award.
5. Test UTC midnight and a non-UTC timezone for three-day and seven-day streaks.
6. Test a previously achieved streak followed by a gap, according to the approved “current vs longest-ever” policy.
7. Test named campaign completion, incomplete campaigns, empty campaigns, and campaigns with inactive missions.
8. Test all 30 canonical requirements after the final seed, including exactly 30 active canonical definitions and no duplicate names/slugs.

## Explicit non-actions

- No SQL was executed.
- No production rows/functions were changed.
- No migration was run against a disposable database.
- No build or gameplay test was run.
- No merge to `main`.
