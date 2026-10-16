# Specialist Achievement Mapping Draft

**Branch:** `game-development`  
**Status:** Proposed mapping based on a read-only catalogue query; not a database migration.  
**Important:** Slugs below identify active challenge definitions. Before implementation, verify each challenge's scenario and answer key, and confirm the selected challenge set with the product owner. Award specialist achievements only for correct completed attempts (`challenge_attempts.status = 'completed' AND is_correct = true`), not merely completed attempts.

## A. Scam Detection — proposed challenge mapping

Use a first-pass rule of **3 distinct mapped challenges answered correctly** for each achievement, unless the user approves a different threshold. Distinct challenge IDs count once even if replayed. This is a proposal, not a previously approved XP/threshold decision.

| Achievement | Proposed challenge slugs | Rationale / review note |
|---|---|---|
| Scam Slayer | `mission01-familiar-profile`, `friendly-stranger-second-v1`, `friendly-stranger-third-v1`, `mission02-reward-deadline`, `urgency-second-v1`, `mission02-grant-deadline`, `urgency-third-v1` | Broad scam detection across familiar-contact, urgency and grant scams. Confirm all mapped challenge answer keys represent scam identification. |
| Phish Finder | `mission03-delivery-fee-link`, `phishing-second-v1`, `phishing-third-v1`, `mission03-grant-registration-link`, `mission04-account-verification-notice` | Phishing, delivery-fee and account-verification lures. `mission04-account-verification-notice` is in the bank mission; ensure it is a phishing decision, not merely mission completion. |
| Impersonator Exposed | `m04-impersonation-cloned-profile`, `m04-impersonation-community-leader`, `m04-impersonation-fake-relative`, `m04-impersonation-manager-request`, `m04-impersonation-perfect-copy`, `m04-verification-profile-check` | Focused on false identity, cloned profiles and impersonation. |
| Bait Breaker | `m03-investment-guaranteed`, `m03-investment-celebrity`, `m03-investment-dashboard`, `m03-investment-recruitment`, `mission02-grant-deadline`, `mission03-grant-registration-link` | Deceptive offers, guaranteed returns, fake recruitment and grant bait. Confirm each mapped scenario includes a deceptive bait element. |
| Link Detective | `mission03-delivery-fee-link`, `mission03-grant-registration-link`, `mission03-bank-alert-link`, `m03-payment-link-support`, `m03-payment-link-amount`, `m03-payment-link-qr`, `m06-qr-sticker` | Suspicious links, domain/link lures and QR redirection. QR-payment scenarios may be better classified under payment verification; inspect content before final inclusion. |
| Spoof Spotter | `mission04-bank-whatsapp-account`, `mission04-bank-support-agent`, `m04-verification-bank-update`, `mission04-ussd-security-alert`, `m04-impersonation-perfect-copy`, `m04-impersonation-cloned-profile` | Fake bank channels, spoofed support and copied identities. Overlaps with impersonation by design; avoid counting a challenge toward this achievement unless its core learning objective is spoofing. |
| Red Flag Hunter | `mission02-reward-deadline`, `urgency-second-v1`, `mission02-grant-deadline`, `urgency-third-v1`, `m03-investment-guaranteed`, `m03-payment-overpayment`, `m03-money-third-party-account` | Urgency, guaranteed returns, overpayment and third-party account warning signs. Validate that each scenario explicitly teaches red-flag recognition. |

## Cross-category candidate mapping

These candidates were found in the active challenge catalogue and can support the remaining specialist categories after the Scam Detection mapping is reviewed.

| Achievement | Candidate challenge slugs | Review note |
|---|---|---|
| Fraud Fighter | `m03-payment-fake-alert`, `m03-payment-screenshot`, `m03-pos-fake-reversal`, `m03-pos-transfer-mismatch`, `m03-payment-wrong-recipient`, `m03-payment-overpayment` | Broad financial-fraud prevention; agree whether a general threshold or mission completion is intended. |
| Payment Protector | `m03-payment-screenshot`, `m03-payment-fake-alert`, `m03-payment-link-amount`, `m03-payment-link-qr`, `m03-payment-wrong-recipient`, `m03-pos-transfer-mismatch`, `m03-pos-fake-reversal` | Payment proof, destination, amount and POS verification. |
| OTP Guardian | `mission05-bank-otp-call`, `mission05-login-code-request`, `mission05-whatsapp-registration-code`, `otp-second-v1`, `otp-third-v1`, `m03-code-screen-share` | Existing production achievement already uses the `the-missing-otp` mission; preserve its row and 100 XP pending trigger validation. |
| Money Shield | `m03-money-emergency-transfer`, `m03-money-third-party-account`, `m03-investment-guaranteed`, `m03-investment-celebrity`, `m03-investment-recruitment`, `m03-payment-overpayment` | Broad financial-loss prevention. |
| Wallet Watcher | `m07-browser-wallet`, `m07-compromise`, `m07-new-device`, `m07-wallet-password`, `m07-address-check`, `m07-explorer`, `m07-network-mismatch`, `m07-fake-rpc` | Wallet, address and network verification. |
| Impersonation Exposer | `m04-impersonation-cloned-profile`, `m04-impersonation-community-leader`, `m04-impersonation-fake-relative`, `m04-impersonation-manager-request`, `m04-impersonation-perfect-copy`, `mission04-bank-whatsapp-account` | Similar to Impersonator Exposed. The two achievement names overlap semantically; confirm whether both should remain separate and how their challenge sets differ. |
| Scam Interceptor | `m03-money-safe-account`, `m03-payment-link-support`, `m07-fake-support`, `m08-second-scam`, `mission04-bank-support-agent` | Fake support / intervention scenarios; confirm that the mapped action actually prevents a scam before loss. |
| Account Fortress | `m02-02-password-manager`, `m02-05-breach-notice`, `m05-lock-backup`, `m05-lock-checkup`, `m08-security-email` | General account-hardening decisions. |
| Password Pro | `m02-01-reused-password`, `gauntlet-access-password-v1`, `m02-02-password-manager`, `m08-new-credential` | Password reuse, manager and safer credential choices. |
| MFA Master | `m03-code-authenticator`, `m03-code-push`, `m08-mfa-reset`, `gauntlet-access-approval-v1`, `m06-qr-login` | MFA setup, approval fatigue and unsafe reset prompts. |
| Recovery Hero | `m02-04-recovery-email`, `m04-verification-recovery-alert`, `m05-lock-backup`, `m08-recovery-channel` | Account recovery; distinguish legitimate recovery from recovery scams. |
| Session Sentinel | `m02-03-login-alert`, `m04-session-force-signout`, `m04-session-security-alert`, `m04-session-unknown-device`, `m08-session-reset`, `m08-session-review` | Suspicious sessions and unknown devices. |
| Privacy Protector | `privacy-reset-account-cleanup-v1`, `m06-sensitive-action`, `m04-session-public-computer`, `m06-shared-exit` | Privacy settings, shared devices and sensitive actions. |
| Access Defender | `m08-login`, `m08-security-email`, `m04-session-unknown-device`, `m04-session-security-alert`, `m08-session-reset` | Account takeover and unauthorised access. |
| Credential Guardian | `m02-01-reused-password`, `m02-05-breach-notice`, `m08-new-credential`, `m03-code-screen-share`, `mission05-login-code-request` | Credential exposure, reuse and secret-code theft. |

## Completion achievements still need explicit definitions

- **Challenge Regular:** 10 distinct eligible completed challenge IDs; decide whether incorrect completed attempts count (recommended yes for participation).
- **Steady Learner:** 25 distinct eligible completed challenge IDs; same eligibility rule as Challenge Regular.
- **3-Day Defender / 7-Day Defender:** use a single timezone and calendar-day definition, and test gaps, retries and concurrent submissions. Existing 7-Day Defender record has 200 XP and should be reused.
- **Season Conqueror:** use the authoritative Season 1/campaign completion source. Existing campaign completion record has 500 XP and three earned users; preserve the row ID and earned links if renaming.
- **Master of Deception / Scam Survivor / Deception Destroyer:** exact advanced mission IDs and sequence still require explicit approval; do not infer from difficulty labels alone.

## Trigger implementation requirements

1. Store stable challenge slugs or IDs in the badge requirement JSON, not fuzzy title matching.
2. For specialist achievements, count only distinct mapped challenge IDs with completed **correct** attempts.
3. Define a threshold per achievement; do not grant all achievements after one correct mapped answer unless explicitly intended.
4. Avoid unintended overlap: a challenge may support multiple achievements only when it genuinely assesses both skills.
5. Keep XP rewards unchanged for existing records; new XP values remain unapproved and must not be invented.
6. Test first award, retry, wrong answer, duplicate submission, concurrent submissions, missing stats row, inactive challenge, and failed award RPC recovery.
7. Do not apply migrations to production until the mapping and XP table are reviewed and the user explicitly approves release.


## Answer-key and learning-objective validation pass (read-only)

A read-only inspection of the live challenge catalogue checked scenario text, four-option answer sets, configured correct-choice indexes and explanations for the initial Scam Detection mapping.

### Confirmed suitable on content reviewed
- **Scam Slayer:** `mission01-familiar-profile`, `friendly-stranger-second-v1`, `friendly-stranger-third-v1`, `mission02-reward-deadline`, `mission02-grant-deadline`, and `urgency-second-v1` / `urgency-third-v1` all describe a recognizable scam or pressure pattern and a safe verification response. However, the two older friendly-stranger records and two older urgency records reuse generic option wording and a generic explanation; they are valid catalogue rows but weaker learning items. Prefer the more specific mission records when a mapping threshold allows.
- **Phish Finder:** `mission03-delivery-fee-link`, `mission03-grant-registration-link`, `mission03-bank-alert-link`, `mission04-account-verification-notice`, `phishing-second-v1`, and `phishing-third-v1` have phishing-style scenarios and a configured answer key. The two older `phishing-*-v1` records reuse generic choices/explanations; treat them as lower-quality candidates until improved.
- **Impersonator Exposed:** the reviewed cloned-profile, community-leader, fake-relative, manager-request and perfect-copy scenarios have explicit identity-verification decisions and scenario-specific explanations. `m04-verification-profile-check` also fits organization impersonation, but is less directly about a cloned identity.
- **Bait Breaker:** `m03-investment-guaranteed`, `m03-investment-celebrity`, `m03-investment-dashboard`, and `m03-investment-recruitment` are strong, scenario-specific candidates about deceptive investment offers. The grant-deadline scenarios fit offer bait, but overlap with urgency and phishing; use only if the achievement's intended breadth explicitly includes grant scams.
- **Link Detective:** the inspected delivery-fee, bank-alert, payment-support, changed-amount, QR-code-switch and QR-sticker scenarios have configured answers, but the changed-amount and QR payment scenarios primarily test payment verification, not link inspection. Prefer `m03-payment-link-domain` (“The One-Letter Difference”) and `m03-payment-link-lookalike` (“The Lookalike Checkout”) as stronger direct link/domain-detection candidates. Keep QR cases only if the achievement intentionally covers QR destinations.
- **Spoof Spotter:** the bank WhatsApp, bank support-agent, bank-update and USSD-alert scenarios are valid fake-channel / claimed-identity checks. The cloned-profile and perfect-copy challenges overlap more directly with Impersonator Exposed; avoid relying on them for Spoof Spotter when distinct bank-channel examples can meet the threshold.
- **Red Flag Hunter:** the reward deadline, grant deadline, guaranteed return, overpayment and third-party-account scenarios all contain explicit pressure or financial-risk indicators. The grant and reward scenarios overlap with Scam Slayer and Bait Breaker, so the final mapping should minimize unnecessary overlap.

### Important limitations
1. The query confirmed configured answer indexes and the displayed option content for reviewed rows; it did not execute the game's answer-scoring code or test every answer index against gameplay. This is content review, not automated validation.
2. Four older records (`friendly-stranger-second-v1`, `friendly-stranger-third-v1`, `phishing-second-v1`, `phishing-third-v1`, `urgency-second-v1`, `urgency-third-v1`) reuse generic choices and explanations across different scenarios. Keep them as provisional/low-priority candidates until content quality is improved; do not count them as uniquely strong evidence of skill merely because their indexes are populated.
3. Some previously proposed slugs were not included in this validation result or could not be confirmed from the returned rows. They remain unverified and must not be treated as approved mappings.
4. No database rows were changed. This document remains a draft; thresholds, XP rewards and final overlap rules remain unapproved.


## Production slug-existence check (read-only, 2026-10-16)

A read-only query against the production `challenge_definitions` table checked every slug currently used by the 16 explicit specialist sets in migration `20261015170000_expand_achievements_to_30.sql`. **All mapped slugs returned at least one definition and an active definition; the query returned no missing/inactive rows.** This verifies catalogue presence only; it does not validate scenario suitability, answer-key correctness, duplicate slugs, or the draft threshold.

Important alignment issue: the seed migration's generic display names and requirements still do not fully match the agreed 30-name catalogue. The later display-name reconciliation is provisional and can re-label old earned badges without changing their historical meaning. Do not run the migration chain until the 30 canonical names, requirement semantics, XP rewards, and legacy-history treatment are reconciled and approved.
