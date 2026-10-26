# Achievement Inventory and Reconciliation

**Branch:** `game-development`  
**Status:** Audit draft; no database writes performed.  
**Source of existing records:** Read-only production query on 2026-10-16.  
**Goal:** Exactly 30 unique achievement definitions across the five agreed categories, preserving existing earned records and rewards.

## Agreed 30-achievement target

| # | Category | Achievement | Proposed slug | Trigger status |
|---:|---|---|---|---|
| 1 | Scam Detection | Scam Slayer | `scam-slayer-detection` | Specialist mapping required |
| 2 | Scam Detection | Phish Finder | `phish-finder` | Specialist mapping required |
| 3 | Scam Detection | Impersonator Exposed | `impersonator-exposed` | Specialist mapping required |
| 4 | Scam Detection | Bait Breaker | `bait-breaker` | Specialist mapping required |
| 5 | Scam Detection | Link Detective | `link-detective` | Specialist mapping required |
| 6 | Scam Detection | Spoof Spotter | `spoof-spotter` | Specialist mapping required |
| 7 | Scam Detection | Red Flag Hunter | `red-flag-hunter` | Specialist mapping required |
| 8 | Fraud Prevention | Fraud Fighter | `fraud-fighter` | Specialist mapping required |
| 9 | Fraud Prevention | Payment Protector | `payment-protector` | Specialist mapping required |
| 10 | Fraud Prevention | OTP Guardian | `otp-guardian` | Existing record candidate; verify mission |
| 11 | Fraud Prevention | Money Shield | `money-shield` | Specialist mapping required |
| 12 | Fraud Prevention | Wallet Watcher | `wallet-watcher` | Specialist mapping required |
| 13 | Fraud Prevention | Impersonation Exposer | `impersonation-exposer` | Specialist mapping required |
| 14 | Fraud Prevention | Scam Interceptor | `scam-interceptor` | Specialist mapping required |
| 15 | Account Security | Account Fortress | `account-fortress` | Specialist mapping required |
| 16 | Account Security | Password Pro | `password-pro` | Specialist mapping required |
| 17 | Account Security | MFA Master | `mfa-master` | Specialist mapping required |
| 18 | Account Security | Recovery Hero | `recovery-hero` | Specialist mapping required |
| 19 | Account Security | Session Sentinel | `session-sentinel` | Specialist mapping required |
| 20 | Account Security | Privacy Protector | `privacy-protector` | Specialist mapping required |
| 21 | Account Security | Access Defender | `access-defender` | Specialist mapping required |
| 22 | Account Security | Credential Guardian | `credential-guardian` | Specialist mapping required |
| 23 | Consistency & Participation | Challenge Regular | `challenge-regular` | Count 10 distinct eligible challenges |
| 24 | Consistency & Participation | Steady Learner | `steady-learner` | Count 25 distinct eligible challenges |
| 25 | Consistency & Participation | 3-Day Defender | `three-day-defender` | Streak/timezone logic must be validated |
| 26 | Consistency & Participation | 7-Day Defender | `seven-day-defender` | Existing record candidate; validate streak logic |
| 27 | Season & Mission Completion | Season Conqueror | `season-conqueror` | Existing campaign row candidate; verify season source |
| 28 | Season & Mission Completion | Master of Deception | `master-of-deception` | Exact mission IDs required |
| 29 | Season & Mission Completion | Scam Survivor | `scam-survivor` | Exact high-difficulty sequence required |
| 30 | Season & Mission Completion | Deception Destroyer | `deception-destroyer` | Exact mission sequence required |

## Existing production definitions

These rows were read only. Earned-user counts are included to highlight records whose identity/history must be preserved.

| Existing slug | Current name | XP | Earned users | Proposed disposition |
|---|---|---:|---:|---|
| `first-verification` | First Verification | 50 | 3 | Legacy definition not represented by the agreed names. Do not delete or silently repurpose; decide whether to retain as a legacy achievement outside the 30-count, or explicitly approve a rename/trigger change preserving its ID and earned history. |
| `friendly-stranger` | Friendly Stranger | 100 | 3 | Legacy mission-specific definition. No safe one-to-one match to the 30 agreed names; requires an explicit disposition decision. |
| `urgency-defender` | Urgency Defender | 100 | 3 | Legacy mission-specific definition. No safe one-to-one match to the 30 agreed names; requires an explicit disposition decision. |
| `phishing-spotter` | Phishing Spotter | 100 | 3 | Strong semantic candidate to become **Phish Finder**, preserving row ID and earned links; requires approval because display name, slug and unlock copy change. |
| `bank-impersonation-defender` | Bank Impersonation Defender | 100 | 3 | Could align with **Impersonator Exposed** or **Impersonation Exposer**, but these are distinct agreed slots. Do not choose automatically; confirm intended category and trigger. |
| `otp-guardian` | OTP Guardian | 100 | 3 | Reuse as Fraud Prevention #10. Preserve ID, slug, XP and earned history; verify `the-missing-otp` mission content matches the approved OTP-threat rule. |
| `seven-day-defender` | 7-Day Defender | 200 | 0 | Reuse as Consistency #26. Preserve ID, slug and XP. Validate current-streak computation and timezone/calendar-day semantics. |
| `trust-guardian` | Trust Guardian | 500 | 3 | Campaign completion row is a candidate for **Season Conqueror**. A development-only migration renames the same row ID/slug; verify slug references before release. Trust Guardian remains the Level 7 player rank, not an achievement. |

## Key reconciliation decision

The target is 30 achievements total, but the existing eight do not all map cleanly onto the agreed list. There are two possible policies:

1. **Strict 30 active definitions:** explicitly approve the five legacy definitions' dispositions and map the matching existing definitions to target slots. If a legacy row is renamed/reconfigured, preserve its UUID and earned-user relations, and assess whether its historical unlock remains truthful under the new description.
2. **30 new agreed achievements plus legacy records:** this would result in more than 30 active definitions and contradicts the current target unless the user changes that decision.

**Recommendation:** Keep the target at exactly 30 active achievements. Reuse the three strongest matches (OTP Guardian, 7-Day Defender, and the campaign completion row as Season Conqueror); review Phishing Spotter as a likely rename to Phish Finder; obtain a decision for the remaining four legacy rows before writing the seed migration. Do not deactivate/delete anything as a shortcut.

## Implementation constraints

- Preserve all existing row IDs, earned-user links, and XP rewards for reused/renamed rows.
- Keep names and slugs unique across active achievement definitions.
- Do not invent XP rewards for new definitions; the agreed values remain unconfirmed.
- Specialist unlocks must be based on explicit challenge IDs and correct answers where the name implies successful detection/prevention, not merely completed attempts.
- Participation achievements may count distinct completed challenges, with the exact eligibility rule confirmed.
- Validate consecutive-day streak behavior and timezone before enabling 3-Day Defender and 7-Day Defender.
- Validate campaign/season completion against the authoritative active mission set.
- Implement only on `game-development`; no production migration until reviewed, tested and explicitly approved.


## Combined migration-chain audit (2026-10-16)

The seed migration plus display-name reconciliation migration were compared as one proposed result. The seed creates 22 new slugs alongside the eight existing production rows (30 intended rows total), but the resulting display names do **not** equal the approved 30-name list. The current proposed result contains duplicate/incorrect identity assignments and several target names are absent.

### Confirmed name/identity mismatches

- The existing `phishing-spotter` row remains **Phishing Spotter**, while the new `phishing-proof` row becomes **Phish Finder**. This is not necessarily a duplicate display name, but it leaves a strong existing candidate unmapped and may create two near-identical phishing achievements.
- `scam-interceptor` is renamed to **Fraud Fighter**, even though **Scam Interceptor** is a separately agreed target achievement. This loses the target name and incorrectly conflates two distinct slots.
- `evidence-preserver` is renamed to **Transaction Tracker**, which is not in the current agreed 30-name list; **Wallet Watcher** is missing.
- `mission-complete-three` is renamed to **Scam Survivor**, but its current requirement is only `mission_count >= 3`; this does not prove completion of the designated high-difficulty challenge sequence.
- `mission-complete-ten` is renamed to **Deception Destroyer**, but its current requirement is only `mission_count >= 10`; this does not prove completion of the designated advanced scam-detection mission sequence.
- `master-of-deception` uses generic `campaign_completion`, which can award for any qualifying active campaign, not specifically the designated advanced security missions.
- `secure-by-habit` becomes **Session Sentinel**, but its requirement is a broad account-security category count of 15; it does not specifically require identifying suspicious sessions.
- The target names **Scam Slayer**, **Impersonator Exposed**, **Link Detective**, **Spoof Spotter**, and **Wallet Watcher** are not represented by their intended distinct definitions in the current seed/reconciliation result. **Season Conqueror** is separately handled by the campaign-row migration.
- The new definitions assign XP rewards (75–300 XP) despite the specification stating new achievement rewards are TBD/unapproved. Those values must not be treated as approved.

### Next implementation gate

Do not apply the current seed/reconciliation migrations. First revise the migration set so all 30 active display names match the agreed list exactly, with unique slugs and no duplicate display names; preserve existing row IDs, earned records, and XP for any reused legacy rows; and replace generic category/mission-count requirements with the explicit challenge/mission mappings needed for each achievement. The migration must not silently re-purpose a legacy earned badge if its historical unlock no longer supports the new description. Keep all changes on `game-development` until a complete catalogue diff and disposable-database test pass are reviewed.

This audit is based on source-level comparison only. No migration was executed and no production data was changed.


## Name/category reconciliation migration update (2026-10-16)

A development-only reconciliation migration was revised to assign the 30 agreed display names across the existing eight rows plus the 22 seeded definitions, preserving existing row IDs and earned-badge links. The migration also sets canonical slugs for six reused legacy rows and assigns the five agreed categories.

- Commit: `a820032b1362716e186e1a7a827c0654a5336a7d`
- File: `supabase/migrations/20261015200000_reconcile_achievement_display_names.sql`

**Important limitation:** this is a source edit, not an approved production migration. The legacy row-to-name assignments are provisional and require review because a renamed row's historical earned record may not prove the new specialist skill. This edit does not yet fix the achievement trigger requirements or approve any new XP values. The current seed/evaluator combination still uses generic topic/category/mission-count requirements for some achievements; exact challenge-set matching, streak consistency, duplicate-name validation after applying the full migration chain, and disposable-database tests remain release blockers. No migrations were executed and no production data was changed.


## Safety decision — legacy earned-history preservation (2026-10-16)

The previous draft of `20261015200000_reconcile_achievement_display_names.sql` reassigned several existing badge rows to new achievement meanings (for example, changing a first-verification unlock into Scam Slayer). Although the UUID and earned-user link remained unchanged, the old unlock condition did not prove the new specialist skill. That could misrepresent achievements already earned.

The migration has therefore been revised on `game-development`:
- Only the existing Campaign 01 completion badge is renamed to **Season Conqueror**, because its existing `campaign_slug = the-art-of-deception` requirement matches the intended meaning.
- Other legacy names and slugs are preserved for now.
- The canonical 30-name catalogue is **not yet fully reconciled**. Do not run the migration chain or release the 30-achievement set until the legacy badge strategy and the remaining names/requirements are reviewed.
- No database migration was executed and no production data was changed.


## Canonical target vs current seed — reconciliation blocker (2026-10-16)

The current expansion seed does **not** implement the canonical 30 names/slugs in the target table above. It inserts 22 provisional records such as `scam-pattern-reader`, `phishing-proof`, `payment-sentinel`, and `account-locksmith`; the later reconciliation migration deliberately no longer renames these to canonical names because that would re-purpose historical records. As a result, the current migration chain must not be considered a completed 30-achievement implementation.

### Safe reconciliation approach proposed for review

1. Keep the eight original badge records and their earned rows intact as legacy history; do not change their meanings to specialist achievements.
2. Create canonical records for all 30 agreed names with the stable slugs in the target table, using explicit and reviewed requirements.
3. After the canonical records are ready, mark superseded legacy/provisional definitions inactive rather than deleting them. Preserve their UUIDs and earned links so historical awards remain auditable. Confirm how inactive earned badges should appear in the profile UI before rollout.
4. Do not silently carry over XP values from provisional seeds. Preserve existing earned rewards and decide XP for newly created canonical records before applying any migration.
5. Test migration order, duplicate names/slugs, exact active count (30), evaluator compatibility, existing earned rows, and profile rendering in a disposable database.

### Current status

This is a proposed plan, not approval to deactivate records or set XP values. No migration has been run. The next implementation should first add a non-destructive preflight SQL/report that lists each current badge (ID, slug, name, active state, requirement, XP, earned count) against the 30 canonical targets, so the exact migration can be reviewed before execution.
