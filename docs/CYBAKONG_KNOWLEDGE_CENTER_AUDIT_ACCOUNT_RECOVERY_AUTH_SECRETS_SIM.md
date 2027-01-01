# CybaKong Knowledge Center Audit — Account Recovery, Authentication Secrets and SIM Security

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Sources:** Three published records read from production `public.knowledge_articles` using read-only SQL.  
**Disposition:** All three are covered by existing Academy lessons; map only. No runtime content change is justified.

## Source-to-Academy findings

| Published source slug | Primary Academy destination | Supporting destinations | Disposition |
|---|---|---|---|
| `account-recovery-explained` | M05 `CT-A02-M05-L01`–`L06` | M04 L02–L04; M06 L01–L03; M30 L03–L06 | Covered — map only |
| `protect-otp-and-pins` | M04 `CT-A02-M04-L04` | M04 L02/L05/L06; M05 L03/L04/L05; M15 fake-support lessons; M07/M10 financial examples | Covered — map only |
| `sim-mobile-security-explained` | M20 `CT-A06-M20-L01`–`L06` | M05 L02/L05; M04 L02–L04; M30 L04/L06 | Covered — map only |

## Source-body comparison

### Account recovery — `account-recovery-explained` (21,049 characters)

The source explains the full recovery lifecycle: recovery email and phone dependencies, backup codes, security questions, trusted devices, security keys and passkeys; recovery scams and fake support; independently initiated recovery; compromised recovery settings; email forwarding rules; lost phones/authenticators; and a practical recovery checklist.

M05 already teaches these objectives across six lessons:
- L01 recovery routes, weakest-link risks, setup and unexpected changes.
- L02 securing recovery email/phone, mobile-network controls, recycled contacts and safe updates.
- L03 backup codes, keys, trusted devices and exposed/lost recovery codes.
- L04 fake recovery requests, independent verification, fake support and what to do after disclosure.
- L05 compromised recovery details, account/phone compromise, containment and evidence.
- L06 account dependencies, recovery foundations, backup methods and a personal/family/team plan.

All six M05 records contain four knowledge-check questions (24 total). The source's lifecycle framing and checklist are already represented. M30 remains the supporting destination for recovery after compromise; ordinary lockout and post-compromise containment stay distinct.

### Authentication secrets — `protect-otp-and-pins` (19,400 characters)

The source covers passwords, ATM/card and mobile-banking PINs, OTPs, verification/authenticator codes, recovery and backup codes, security questions, wallet recovery phrases and private keys. It distinguishes entering a credential into a legitimate service from disclosing it to another person, explains unexpected codes and approval prompts, gives a bank-impersonation example, and describes response after an OTP, password or recovery phrase has been exposed.

M04 L04 directly teaches OTP privacy, PIN protection, recovery/authenticator secrets and social-engineering techniques. M04 L02/L05/L06 add MFA approval and response; M05 L03–L05 covers backup/recovery secrets and compromise; the fake-support module and financial modules supply applied impersonation and banking scenarios.

All six M04 records contain four knowledge-check questions (24 total). The primary lesson has the correct focused learning objective; splitting OTP, PIN and recovery-code protection into separate lessons would fragment an already integrated security skill and duplicate M05.

### SIM and mobile security — `sim-mobile-security-explained` (1,100 characters)

The short source advises protecting the mobile-provider account, verifying unexpected SIM changes, identifying accounts dependent on the number, refusing unexpected code requests and contacting the provider through a trusted route.

M20 is a dedicated six-lesson sequence:
- L01 SIM/eSIM purpose, mobile identity, SIM PIN/PUK, operator-account controls and reduced SMS reliance.
- L02 SIM-swap mechanics, attacker goals, distinguishing a swap from ordinary service loss and response.
- L03 SIM replacement versus number porting, provider terminology, unauthorised-change risks and safe verification.
- L04 account dependencies, inventory, alternatives to SMS and operator safeguards.
- L05 ordinary network faults versus suspicious activity, evidence correlation and safe checks.
- L06 operator escalation, linked-account containment, financial/identity impact and recovery.

The six M20 lessons each contain four knowledge-check questions (24 total). They also explicitly avoid two dangerous oversimplifications: a sudden loss of signal alone does not prove a SIM swap, and control of a phone number does not automatically grant access to every linked account. Operator procedures and available safeguards vary, so the lessons appropriately avoid asserting one universal Nigerian provider process.

## Registry and learner-path validation

- Confirmed the M05 recovery, M04 authentication and M20 SIM content registries are exported and imported in `lib/academy/index.ts`.
- Confirmed M05 and M04 are included directly in the Academy resolver fallback chain and M20 is also included.
- Reviewed all six lesson records in each of M04, M05 and M20: 18 lesson records and 72 knowledge-check questions total.
- Existing lesson IDs and learner routes remain unchanged. Internal `contentStatus` values do not change the fact that these lessons are live for learners.

## Editorial decision

All three sources are covered. No additional lesson is needed, and no source wording should be bulk-copied into the Academy. The SIM module is already comprehensive; its current estimated lesson durations are relatively long, so it should be considered in the broader editorial compression pass the Academy needs. That is a readability improvement across existing lessons, not a missing-topic gap caused by this short source.

**Result:** Three sources reconciled, zero new lessons, zero runtime content changes. No production database mutation, paid API call or production deployment.
