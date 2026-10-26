# Canonical Achievement Migration — Release Checklist

**Branch:** `game-development`  
**Status:** Planning artifact only. No SQL is executed by this document.  
**Last reviewed:** 2026-10-16

## Non-negotiable target

The final active catalogue must contain exactly the agreed 30 achievements:

- Scam Detection: 7
- Fraud Prevention: 7
- Account Security: 8
- Consistency and Participation: 4
- Season and Mission Completion: 4

Use the canonical names and proposed slugs in `achievement-specification-draft.md`. `Trust Guardian` remains a player rank, not an achievement.

## Do not run the current expansion migration

`supabase/migrations/20261015170000_expand_achievements_to_30.sql` is provisional. It introduces names/slugs that do not match the canonical catalogue and assigns unapproved XP rewards. The current chain is not a releasable 30-achievement implementation.

## Preserve history

1. Never delete rows from `challenge_badges` or `challenge_user_badges` as part of this rollout.
2. Do not rename a previously earned badge to a new skill-specific meaning unless the original trigger proves that meaning.
3. Keep existing IDs, earned links and XP for valid reuses:
   - `otp-guardian`: preserve ID, 100 XP and earned links; confirm the mission content.
   - `seven-day-defender`: preserve ID, 200 XP and earned links; validate streak behavior.
   - `trust-guardian` campaign row: preserve ID, 500 XP and earned links; the canonical target is Season Conqueror, subject to checking all slug references.
4. Keep other historical records intact until their display and active/inactive policy is explicitly reviewed. The profile has a legacy-achievements section, but its behavior still needs runtime testing.
5. Do not deactivate legacy or provisional rows until the canonical replacements are fully seeded and the profile presentation is verified.

## Approval gates before an executable seed can be finalized

- [ ] Approve XP rewards for all new canonical achievements. Do not copy provisional values.
- [ ] Approve each specialist challenge set and threshold; current mappings and the proposed threshold of three correct distinct challenges are drafts.
- [ ] Confirm the exact mission IDs and sequence for Master of Deception, Scam Survivor and Deception Destroyer.
- [ ] Confirm Season 1's authoritative completion signal and the Season Conqueror trigger.
- [ ] Confirm eligibility for participation counts and the timezone/calendar-day semantics for streaks.
- [ ] Confirm whether historical badge XP should ever be backfilled (current award migration does not backfill).
- [ ] Confirm legacy badge visibility/deactivation policy.

## Migration-chain checks

- [ ] Inspect the full ordered migration chain; do not deploy only selected files.
- [ ] Confirm the later `award_challenge_badge_once` and `evaluate_challenge_achievements` definitions are the final intended definitions.
- [ ] Verify no migration targets unsupported columns; production `challenge_badges` has no `updated_at`.
- [ ] Verify the campaign badge's slug is not referenced by hard-coded code or external data before changing it.
- [ ] Avoid editing migration files that may already have been applied in any shared database; if needed, add a forward corrective migration after checking migration history.

## Disposable-database acceptance tests

- [ ] Fresh ordered migration run succeeds.
- [ ] Final active catalogue contains exactly 30 canonical rows, split 7/7/8/4/4.
- [ ] Active canonical slugs and normalized names are unique.
- [ ] All requirement types are supported and all mapped challenge slugs exist and are active.
- [ ] Correct-answer specialist thresholds count distinct challenge IDs, not retries.
- [ ] Campaign and mission achievements only award for the exact approved campaign/mission scope.
- [ ] Existing badge UUIDs, earned-user links and XP are unchanged for reused records.
- [ ] Legacy earned badges remain visible after any approved deactivation.
- [ ] Concurrent/repeated award attempts pay badge XP at most once.
- [ ] Missing stats rows, evaluator failures and post-submission retry/recovery paths behave safely.
- [ ] Level values match the approved XP thresholds.
- [ ] Run application build and gameplay regression tests after database tests pass.

## Release boundary

Until every approval and test above passes: do not execute the migrations against production, do not merge to `main`, and do not describe the achievement rollout as complete.
