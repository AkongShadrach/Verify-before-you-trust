# Achievement Migration-Chain Audit

**Branch:** `game-development`  
**Audit date:** 2026-10-16  
**Status:** Static source review only. No SQL was executed and no production data was changed.

## Findings

### 1. The current seed does not implement the canonical 30-name catalogue

`20261015170000_expand_achievements_to_30.sql` seeds 22 definitions, but its names/slugs include provisional entries such as Scam Pattern Reader, Phishing Proof, Payment Sentinel, Account Locksmith, and Mission Trailblazer. These do not match the canonical names in `achievement-specification-draft.md`.

The migration also writes unapproved XP values (75–300) and provisional specialist mappings/thresholds. It must not be treated as release-ready.

### 2. Existing rows cannot be repurposed wholesale

Production's eight active definitions include historical awards. The defensible semantic reuses are:
- OTP Guardian: existing `otp-guardian` row, 100 XP, mission requirement `the-missing-otp`.
- 7-Day Defender: existing `seven-day-defender` row, 200 XP, streak requirement 7.
- Season Conqueror: existing campaign-completion row, 500 XP, campaign `the-art-of-deception`.

Keep those row IDs and earned links. The other five existing rows (First Verification, Friendly Stranger, Urgency Defender, Phishing Spotter, Bank Impersonation Defender) must not be relabelled as specialist achievements because their existing unlock definitions do not prove the new meaning.

### 3. The campaign rename is duplicated across two migrations

- `20261015150000_name_campaign_completion_achievement_scam_slayer.sql` renames the verified campaign row's name and slug, retaining its existing category.
- `20261015200000_reconcile_achievement_display_names.sql` performs the same rename and also normalizes the category to `season_mission_completion`.

The second statement is guarded and can complete the normalization, but maintaining two migrations for the same identity change is redundant and makes review harder. Do not delete or rewrite already shared migration history casually; consolidate only if migration deployment history confirms it is safe.

### 4. The badge-award RPC is defined twice

- `20261015160000_award_badge_xp_once.sql` defines `award_challenge_badge_once(uuid, uuid, timestamptz)`.
- `20261015220000_award_challenge_badge_once.sql` defines the same function signature again, with a default argument and different stats-upsert/level logic.

In a fresh ordered migration run, the later definition replaces the earlier one. The earlier file is therefore confusing and can mislead reviewers about which implementation is authoritative. Before release, retain one clear authoritative definition in the migration history plan and test its behavior against the actual schema. Do not assume an already-applied migration can simply be edited.

### 5. The 30-row final-state invariant is not yet enforced

The current seed's comment says it expands the catalogue to 30, but it does not assert that the final active set consists of exactly the 30 canonical slugs and names. It also does not safely deactivate the provisional records that are replaced by canonical entries. A final preflight should fail if:
- there are not exactly 30 active canonical definitions;
- active canonical names or slugs are duplicated;
- a requirement type is unsupported;
- a specialist challenge slug is missing or inactive;
- reused rows change ID, earned-user links, or approved XP;
- historical badges are hidden or deactivated before the legacy profile view has been checked.

### 6. Profile handling now distinguishes legacy earned badges

The profile page on this branch has a separate “LEGACY ACHIEVEMENTS” section for earned badges whose definitions are inactive, and the active progress count is based only on active definitions. This is intended to keep historical earned awards visible if superseded definitions are later made inactive. The UI change is source-reviewed only; it has not been built or tested.

## Safe next implementation sequence

1. Finalize the canonical 30 definitions and their exact stable slugs.
2. Review the specialist challenge sets and correct-answer threshold; mappings remain proposals, not approved requirements.
3. Approve XP rewards for the 27 entries without a defensible existing reward, and confirm how existing earned rows are handled.
4. Specify mission/campaign completion semantics for Master of Deception, Scam Survivor, and Deception Destroyer.
5. Produce a new, idempotent canonical seed/reconciliation migration plus a read-only preflight. Preserve the existing earned history and do not silently rename historical awards.
6. Test the complete migration chain and award/evaluator RPCs against a disposable database, including duplicate/concurrent awards and failure recovery.
7. Review profile behavior, then ask for approval before any production application or merge to `main`.

## Explicit non-actions

- No migration executed.
- No production write or XP change.
- No merge to `main`.
- No automated build, SQL integration test, or gameplay test run.


### 7. The achievement evaluator is also defined twice

- `20261015180000_evaluate_challenge_achievements.sql` defines `evaluate_challenge_achievements(uuid, timestamptz)`.
- `20261015223000_evaluate_challenge_achievements.sql` defines the same signature again and is the later consolidated version.

The earlier definition calculates streaks independently in UTC and contains a generic `campaign_completion` branch that counts completed active campaigns. The later definition uses the persisted streak and deliberately fails closed for generic `campaign_completion`. In a fresh ordered migration run, the later function replaces the earlier one; only that final definition should be treated as authoritative. The earlier migration remains in history for now, so verify the complete ordered result and do not deploy only a subset of these migrations.

### 8. One legacy campaign-name migration is an intermediate rename

`20261015120000_distinguish_achievement_names_from_levels.sql` first renames the campaign badge to `Deception Campaign Finisher`; the later campaign-name migrations rename that same row to `Season Conqueror`. This intermediate value is not the intended final display name. It is harmless only if the complete migration sequence runs in order; a partial deployment could leave the unintended label. Confirm deployment history before consolidating or rewriting migration files.
