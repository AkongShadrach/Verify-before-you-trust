# Advanced achievement mapping review

Branch: `game-development`  
Status: review specification only; no production changes.

## Why these achievements must remain blocked until mapped

The live evaluator currently supports generic completed-challenge and completed-mission thresholds. Those rules do not prove that a player completed the specific advanced sequence described by an achievement.

## Required mapping before activation

### Master of Deception
- Intended meaning: complete the designated advanced security missions.
- Required rule: explicit allowlist of mission slugs, all required missions completed.
- Do not use a generic `mission_count` threshold.

### Scam Survivor
- Intended meaning: complete the designated high-difficulty challenge sequence.
- Required rule: explicit allowlist of challenge slugs and a defined completion/correctness policy for each challenge.
- Do not use a generic `challenge_count` threshold.

### Deception Destroyer
- Intended meaning: complete the designated advanced scam-detection mission sequence.
- Required rule: explicit allowlist of mission slugs, all required missions completed; validate each mission's theme and difficulty against the live catalogue.
- Do not treat three correct answers from a broad list as equivalent to completing the mission sequence.

## Safe implementation requirements

1. Keep all three achievements inactive while their exact mappings are unresolved.
2. Add evaluator support for explicit allowlist requirements, with fail-closed behavior for empty or malformed lists.
3. Count distinct completed records; retries must not inflate progress.
4. Award through `award_challenge_badge_once` so earned rows and XP remain idempotent.
5. Test below-threshold, exact-threshold, wrong-sequence, repeated-attempt, and already-earned cases in a non-production database.
6. Do not apply migrations to production without explicit approval.

## Current catalogue evidence

The production mission catalogue includes advanced missions such as `the-impersonation-file`, `protect-your-identity`, `the-first-response`, `contain-the-damage`, `secure-the-account`, `the-evidence-trail`, `back-from-the-breach`, `the-investment-hook`, `follow-the-money`, `the-session-hijack`, `lock-it-down`, `the-wallet-door`, `the-recovery-phrase`, `the-approval-trap`, `the-network-switch`, `the-irreversible-choice`, `the-invoice-trap`, `the-executive-impersonation`, `the-shared-account`, `the-data-exit`, `the-business-under-attack`, `contain-the-breach`, and `the-incident-report`.

This list is evidence that advanced content exists, not approval of any specific subset for an achievement. The exact mission sequence must be selected and reviewed before a mapping is committed or activated.
