# Verify Before You Trust — Achievement Specification (Draft)

**Status:** Draft for review; not yet a production migration.
**Target branch:** `game-development`
**Scope:** 30 unique achievement records in five categories.
**Important:** XP rewards and several detailed trigger rules are intentionally marked **TBD** rather than invented. Confirm them before implementing the database seed/migration.

## Naming rules
- Achievement display names must be unique across all 30 records.
- Achievement slugs must be unique and stable; never derive identity from a mutable display name.
- `Trust Guardian` remains the Level 7 player rank and is not an achievement.
- The campaign-completion achievement is named `Season Conqueror` to avoid duplicating `Scam Slayer`.
- `Recovery Hero` is retained in Account Security. `Scam Interceptor` is used in Fraud Prevention to avoid duplicating `Transaction Tracker`/the recovery-related entry.
- This draft does not modify or deactivate existing production records.

## A. Scam Detection — 7

| # | Name | Proposed slug | Unlock condition |
|---:|---|---|---|
| 1 | Scam Slayer | `scam-slayer-detection` | Correctly identify scams in the designated scam-detection challenge set. Exact threshold: TBD. |
| 2 | Phish Finder | `phish-finder` | Correctly identify phishing attempts in designated challenges. Threshold: TBD. |
| 3 | Impersonator Exposed | `impersonator-exposed` | Correctly detect impersonation attempts. Threshold: TBD. |
| 4 | Bait Breaker | `bait-breaker` | Correctly identify deceptive offers and scam bait. Threshold: TBD. |
| 5 | Link Detective | `link-detective` | Correctly classify suspicious or malicious links. Threshold: TBD. |
| 6 | Spoof Spotter | `spoof-spotter` | Correctly detect spoofed identities or communications. Threshold: TBD. |
| 7 | Red Flag Hunter | `red-flag-hunter` | Correctly identify scam warning signs. Threshold: TBD. |

## B. Fraud Prevention — 7

| # | Name | Proposed slug | Unlock condition |
|---:|---|---|---|
| 8 | Fraud Fighter | `fraud-fighter` | Complete designated fraud-prevention challenges. Exact set/threshold: TBD. |
| 9 | Payment Protector | `payment-protector` | Correctly identify suspicious payment requests. Threshold: TBD. |
| 10 | OTP Guardian | `otp-guardian` | Correctly respond to designated OTP-threat scenarios. Exact set/threshold: TBD. |
| 11 | Money Shield | `money-shield` | Successfully complete designated financial-fraud scenarios. Exact set: TBD. |
| 12 | Wallet Watcher | `wallet-watcher` | Correctly identify suspicious cryptocurrency wallets or transactions. Threshold: TBD. |
| 13 | Impersonation Exposer | `impersonation-exposer` | Detect people or organisations being impersonated in fraud scenarios. Threshold: TBD. |
| 14 | Scam Interceptor | `scam-interceptor` | Correctly identify and stop a designated fraudulent activity before loss. Exact scenario/threshold: TBD. |

## C. Account Security — 8

| # | Name | Proposed slug | Unlock condition |
|---:|---|---|---|
| 15 | Account Fortress | `account-fortress` | Complete account-protection challenges. Exact set/threshold: TBD. |
| 16 | Password Pro | `password-pro` | Identify weak passwords and select stronger alternatives in designated challenges. Threshold: TBD. |
| 17 | MFA Master | `mfa-master` | Correctly apply multi-factor authentication in designated challenges. Threshold: TBD. |
| 18 | Recovery Hero | `recovery-hero` | Successfully handle designated account-recovery scenarios. Exact set/threshold: TBD. |
| 19 | Session Sentinel | `session-sentinel` | Identify suspicious sessions and unauthorised access. Threshold: TBD. |
| 20 | Privacy Protector | `privacy-protector` | Make safe privacy and account-permission decisions. Threshold: TBD. |
| 21 | Access Defender | `access-defender` | Recognise and prevent unauthorised account access. Threshold: TBD. |
| 22 | Credential Guardian | `credential-guardian` | Protect login credentials from theft or exposure in designated challenges. Threshold: TBD. |

## D. Consistency and Participation — 4

| # | Name | Proposed slug | Unlock condition |
|---:|---|---|---|
| 23 | Challenge Regular | `challenge-regular` | Complete 10 eligible challenges. |
| 24 | Steady Learner | `steady-learner` | Complete 25 eligible challenges. |
| 25 | 3-Day Defender | `three-day-defender` | Complete at least one eligible challenge on three consecutive calendar days, using one consistent timezone rule. |
| 26 | 7-Day Defender | `seven-day-defender` | Complete at least one eligible challenge on seven consecutive calendar days, using the same timezone rule. |

## E. Season and Mission Completion — 4

| # | Name | Proposed slug | Unlock condition |
|---:|---|---|---|
| 27 | Season Conqueror | `season-conqueror` | Complete Season 1. Confirm the authoritative season/campaign completion signal before implementation. |
| 28 | Master of Deception | `master-of-deception` | Complete the designated advanced security missions. Exact mission IDs: TBD. |
| 29 | Scam Survivor | `scam-survivor` | Complete the designated high-difficulty challenge sequence. Exact sequence: TBD. |
| 30 | Deception Destroyer | `deception-destroyer` | Complete the designated advanced scam-detection mission sequence. Exact mission IDs: TBD. |

## XP rewards

**TBD for all 30 achievements.** Preserve existing approved XP values where they exist; do not invent replacements. Confirm whether achievement XP is awarded once, how it interacts with challenge/missions XP, and whether existing earned-badge records must be backfilled.

## Implementation gates

Before creating a database migration:
1. Compare this draft with the original agreed requirements and existing award logic.
2. Confirm the exact challenge IDs, mission IDs, category-specific thresholds, and XP rewards for the TBD entries.
3. Check current production schema (including whether `updated_at` exists on `challenge_badges`) and inspect existing slugs/earned-badge foreign keys.
4. Use a reversible, idempotent migration that preserves earned records and avoids duplicate names/slugs.
5. Implement and test each unlock condition on `game-development`; do not merge to `main` or mutate production until reviewed and approved.

## Implementation audit update (2026-10-15)

Read-only review of `app/api/challenges/[challengeId]/route.ts` on `game-development` found these existing trigger paths:

- `first-verification`: explicitly attempted when persisted total attempts are at least 1.
- `three-day-defender`: explicitly attempted when the computed activity streak is at least 3.
- `seven-day-defender`: explicitly attempted when the computed activity streak is at least 7.
- Mission completion: based on every active challenge in a mission having a completed attempt; configured `completion_badge_id` is then eligible for award.
- Campaign completion: based on completion of all active missions in the campaign; configured campaign badge is eligible for award.
- The route also calls `evaluate_challenge_achievements(p_user_id, p_earned_at)` for additional rule evaluation.

### Production RPC blocker — do not deploy badge additions yet

A read-only lookup of `pg_proc` in the production project found `finalize_challenge_submission` and `claim_mission_completion_reward`, but did **not** find these functions that the route calls:

- `award_challenge_badge_once`
- `evaluate_challenge_achievements`

The route's badge awarding/evaluation path therefore needs reconciliation with the production database and the migration history before achievement seeding or production release. This finding is not proof of the current deployed runtime behavior by itself, but it is a concrete schema/function mismatch to resolve. No production data was changed.

The production `challenge_badges` table currently has no `updated_at` column. Do not use that column in migrations targeting this table.

### Still unconfirmed

- Exact XP rewards for new achievements.
- Which challenge IDs constitute each specialist achievement and the minimum correct-answer threshold.
- Which mission IDs/sequence define the advanced and high-difficulty achievements.
- Whether campaign completion is the final trigger for `Season Conqueror`, or whether Season 1 has a separate completion source.

### Corrected production-vs-development comparison (2026-10-15)

A direct comparison of `app/api/challenges/[challengeId]/route.ts` resolved the apparent missing-RPC mystery:

- **Production/default branch `main`** uses direct, idempotent upserts into `challenge_user_badges`; it does not call `award_challenge_badge_once` or `evaluate_challenge_achievements`.
- **`game-development`** calls those two RPCs instead.

So the production function catalogue is consistent with the code currently on `main`; this is not evidence of a production outage. The risk is that the development branch depends on RPCs that have not been found in production and need matching migration definitions on the development branch before that branch can be safely deployed.

**Implementation direction:** preserve the proven idempotent badge insertion behavior, and ensure the new evaluator/award RPCs are introduced in versioned migrations together with the route change. The award function must award XP exactly once and preserve the `(user_id, badge_id)` uniqueness guarantee. Do not deploy the development route by itself.


### Development implementation progress (2026-10-15)

Two development-only database migrations have now been committed:
- `20261015220000_award_challenge_badge_once.sql`: atomic/idempotent badge insert and XP award.
- `20261015223000_evaluate_challenge_achievements.sql`: requirement-based evaluator for `challenge_count`, `streak`, `mission_slug`, and `campaign_slug`.

These migrations are committed to `game-development` only and have **not** been executed against production or a test database. They have not yet been validated by running Postgres integration tests. The evaluator deliberately does not invent category-specific challenge mappings; the specialist achievements remain blocked until their requirement JSON, scenario/challenge IDs, and XP rewards are agreed and configured. The award RPC must be reviewed and tested with concurrent requests before release.


### Existing-definition reconciliation (2026-10-15)

A fresh read-only query of production `challenge_badges` confirmed that the 30-item collection must be treated as **30 total achievements**, not 30 new rows added on top of the existing eight. Two exact display-name collisions already exist:
- `OTP Guardian` (`otp-guardian`, existing mission-specific badge, 100 XP).
- `7-Day Defender` (`seven-day-defender`, existing streak badge, 200 XP).

Implementation must reuse these existing records as members of the 30-achievement set rather than insert duplicate names or slugs. Preserve their IDs, earned-user links, and current XP rewards. The OTP Guardian definition's current mission-specific trigger (`the-missing-otp`) is a valid candidate for its designated OTP-threat achievement, subject to confirming that the mission content matches the agreed unlock rule. The existing 7-Day Defender definition already matches the consecutive-day streak concept, but the route's streak calculation and timezone/calendar-day semantics still need validation.

The remaining six existing production records also need explicit disposition in the 30-item inventory before seeding. Do not simply add 30 rows or deactivate old badges: map each existing record to an approved slot, rename/reconfigure only after reviewing its earned-history implications, and preserve every existing earned record. In particular, campaign completion currently uses `trust-guardian` for Campaign 01; the development-only rename migration changes that display name/slug to `Season Conqueror` but retains its row ID. Review the slug change against any code or external references before release.

### Evaluator review notes

- The generic evaluator supports `challenge_count`, `streak`, `mission_slug`, and `campaign_slug` only. It cannot yet award the 22 specialist achievements by challenge IDs, correctness counts, difficulty, or ordered mission sequence.
- `challenge_count` currently counts distinct challenges with `status = 'completed'`; it does not require a correct answer. That is appropriate only for participation milestones, not scam-detection or fraud-prevention achievements.
- `streak` reads `challenge_user_stats.current_streak`; validate how that value is computed, especially timezone and consecutive calendar days, before relying on it for the 3-Day and 7-Day achievements.
- The evaluator and award function have not been executed in a test database. The award function was corrected to use all 20 level thresholds and to avoid updating `last_challenge_at`, but schema/function behavior still requires automated database tests.
- Badge XP is applied after challenge submission in a separate RPC call. The badge row and badge XP are atomic with each other, but not part of the original challenge-submission transaction. Verify recovery behavior when an award RPC fails after the attempt is completed, and confirm the route can safely retry without double-paying challenge or badge XP.
- No production database rows or functions were changed during this audit.


## Migration design decision — canonical records and legacy records (2026-10-16)

The production audit confirms only eight badge definitions are active. The existing expansion seed adds 22 records, but their provisional names/slugs do not match the agreed canonical catalogue. The safe target should therefore be **30 canonical active definitions**, not “whatever 30 rows happen to exist after the old seed”.

### Required final-state rules

1. Canonical active names/slugs must match the 30-row table in this document exactly.
2. Reuse existing rows only when the existing unlock requirement proves the same achievement meaning. Currently the defensible matches are:
   - OTP Guardian (otp-guardian, existing mission_slug = the-missing-otp) — preserve the existing ID, 100 XP and earned rows; review mission suitability before release.
   - 7-Day Defender (seven-day-defender, existing streak requirement of 7) — preserve ID, 200 XP and earned rows.
   - Season Conqueror (season-conqueror, existing campaign requirement for the-art-of-deception) — preserve ID, 500 XP and earned rows.
3. Do **not** relabel First Verification, Friendly Stranger, Urgency Defender, Phishing Spotter, or Bank Impersonation Defender as specialist achievements. Their existing requirements do not prove the new specialist skill.
4. Keep all historical rows and earned links for auditability. Once canonical replacements are seeded and the profile treatment of legacy awards is verified, superseded rows may be made inactive in a separately reviewed migration. Do not delete earned history.
5. XP rewards for new canonical records remain TBD. Do not carry over arbitrary provisional seed rewards or apply a migration until the owner approves an XP table.
6. Specialist triggers must use reviewed explicit challenge sets; the current 3-correct-challenge threshold is still provisional. Completion achievements need explicit mission/campaign identifiers and agreed eligibility semantics.
7. A release preflight must assert: exactly 30 active canonical badges; no duplicate active display names/slugs; all requirement types supported; all mapped challenge slugs active; and no change to existing badge UUIDs or earned rows for the three reused records.

### Blocker

A fully executable migration cannot safely be finalized until the new-record XP table and legacy badge presentation/deactivation behavior are decided. The current migrations are draft artifacts and must not be applied to production.
