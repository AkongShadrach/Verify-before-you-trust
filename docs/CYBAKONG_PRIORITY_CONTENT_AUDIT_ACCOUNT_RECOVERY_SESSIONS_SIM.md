# CybaKong Academy — Account Recovery, Access and SIM Source Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Six Knowledge Center sources compared with existing Academy modules 05, 06, 20 and 30.  
**Status:** Initial content-level crosswalk; remaining 103 Knowledge Center articles and 24 general VBYT pages still require disposition and detailed review.

## Crosswalk

| Knowledge Center source | Existing Academy destination | Disposition | Finding |
|---|---|---|---|
| `account-recovery-explained` — What Is a Recovery Method? | Module 05 `secure-account-recovery`, `CT-A02-M05-L01`–`L06`; Module 30 for recovery after compromise | **Expand existing lessons** | Strong conceptual overlap: recovery email/phone, backup codes, trusted devices, security keys, passkeys and compromised recovery details are already present in the Academy content. The source provides a useful account-lifecycle framing. Enrich the recovery plan and compromised recovery route lessons where the source has clearer practical guidance; preserve the distinction between ordinary lockout and recovery after compromise. |
| `active-sessions-explained` — Active Sessions & Devices: Who Is Signed In? | Module 06, especially `CT-A02-M06-L01`, `L04`, `L05`, `L06`; Module 30 for incident response | **Covered / map; targeted expansion if needed** | Existing M06 explicitly covers active sessions, shared devices, unfamiliar activity and ongoing access review. Source cautions that unfamiliar location/device signals are not proof by themselves and recommends checking multiple signals. Preserve this nuance and map the lost/stolen-device response to M30 where appropriate. |
| `connected-apps-explained` — Connected Apps & Permissions | Module 06, especially `CT-A02-M06-L02`, `L03`, `L05`, `L06` | **Expand existing lessons** | Academy content already includes connected applications, permissions and OAuth. The source's least-privilege explanation, permission-screen questions, stale integration review and token/access-grant framing should be checked against the exact lesson blocks and added where missing. Do not merge app permissions with active sessions; they are different access paths. |
| `security-notifications-explained` — Security Notifications: What Should You Pay Attention To? | Module 06 and Module 30; Module 04 for unexpected MFA prompts | **Split/map to existing lessons** | Notifications are signals to verify, not instructions to obey. New sign-in, password-change, recovery-change, connected-app and MFA alerts each point to different Academy controls. Use M06 for access review, M04 for unexpected MFA prompts and M30 for suspected compromise. Do not create a generic duplicate alert module. |
| `sim-mobile-security-explained` — SIM & Mobile Security | Module 20 `sim-and-mobile-security`, `CT-A06-M20-L01`–`L06`; Module 04 for SMS factor limitations | **Expand existing lessons** | The Knowledge Center article is short (1,100 characters), while the Academy already has a dedicated six-lesson SIM module with SIM swap, replacement, number porting, linked accounts, suspicious network activity and response. Keep the Academy module as the primary learner experience; use the short article as supporting source material, not a standalone lesson. |
| `fake-support-scam` — Fake Support and Bank Impersonation | Module 15 `impersonation-and-fake-support`, especially `CT-A05-M15-L01`–`L06`; Module 10 for banking-specific examples; Module 04 for OTP/PIN disclosure | **Covered / map; expand locally where needed** | Strong existing Academy coverage of fake support, authority claims, independent verification, bank impersonation and requests for codes, approvals or transfers. Map the source's examples to the existing lesson sequence. Add only distinct scenarios or safety steps not already taught. |

## Exact Academy destinations

### Module 05 — Secure Account Recovery

- `CT-A02-M05-L01` — Secure the Recovery Route
- `CT-A02-M05-L02` — Protect Recovery Email Addresses and Phone Numbers
- `CT-A02-M05-L03` — Recovery Codes and Backup Access Methods
- `CT-A02-M05-L04` — Recognising Fake Account Recovery Requests
- `CT-A02-M05-L05` — What to Do When Your Recovery Details Are Compromised
- `CT-A02-M05-L06` — Build a Safe Account Recovery Plan

### Module 06 — Account Sessions and Connected Applications

- `CT-A02-M06-L01` — Active Sessions: Who Is Signed In?
- `CT-A02-M06-L02` — Connected Apps: What Has Access to Your Account?
- `CT-A02-M06-L03` — Review and Revoke Unnecessary Access
- `CT-A02-M06-L04` — Protect Accounts on Shared Devices
- `CT-A02-M06-L05` — Recognising Unfamiliar Sessions and Connected-App Activity
- `CT-A02-M06-L06` — Maintain a Regular Account Access Review

### Module 20 — SIM and Mobile Security

- `CT-A06-M20-L01` — Understanding SIM and Mobile Security
- `CT-A06-M20-L02` — How SIM Swapping Attacks Work
- `CT-A06-M20-L03` — Understanding SIM Replacement and Number Porting Risks
- `CT-A06-M20-L04` — Protecting Accounts Linked to Your Phone Number
- `CT-A06-M20-L05` — Recognising Suspicious Mobile Network Activity
- `CT-A06-M20-L06` — Responding to Suspected SIM Compromise

### Module 30 — Account and Device Compromise

- `CT-A08-M30-L01` — Understanding Account Compromise
- `CT-A08-M30-L02` — Identifying Unauthorised Account Access
- `CT-A08-M30-L03` — Responding to a Compromised Email or Social Account
- `CT-A08-M30-L04` — Responding to a Lost or Compromised Device
- `CT-A08-M30-L05` — Understanding Account Data Recovery
- `CT-A08-M30-L06` — Securing Accounts After Recovery

## Regional adaptation and quality checks

- Keep SIM-swap, SIM replacement and number-porting explanations distinct; provider terminology and procedures vary.
- Explain that control of a phone number can affect accounts that rely on SMS or number-based recovery, but it does not automatically grant access to every linked account.
- Include operator-neutral advice to contact the mobile provider through an independently verified official channel when unauthorised SIM activity is suspected.
- For Nigerian mobile-money and bank accounts, distinguish account authentication, transaction authorisation and account recovery. Do not imply that all banks or fintechs use the same OTP, USSD or recovery process.
- Teach learners to open the service's official app/site themselves rather than follow links in unexpected security alerts.
- Treat unfamiliar location/device information as a signal requiring context, not conclusive proof of compromise.
- Distinguish active sessions, connected applications/OAuth grants, recovery methods and MFA approvals as separate ways an account can remain exposed.

## Audit boundary

The initial review supports reusing existing Academy lessons rather than adding duplicate modules for these six sources. A full completion claim requires comparing every source section and example against the corresponding Academy lesson blocks and knowledge-check explanations. This audit does not certify provider-specific procedures as current.


## Detailed source-body and lesson audit — account recovery, authentication secrets and SIM security

The following three published articles have now been compared against actual Academy lesson blocks, practical scenarios and knowledge-check questions:

- `account-recovery-explained` — **Covered / map only** by M05 L01–L06, supported by M04/M06/M30. All six M05 lessons and their 24 knowledge-check questions were reviewed. The source's recovery lifecycle, recovery contacts, backup methods, fake recovery requests, compromise response, email forwarding and recovery planning are already represented.
- `protect-otp-and-pins` — **Covered / map only** by M04 L04, supported by M04 L02/L05/L06, M05 L03–L05, fake-support and financial lessons. All six M04 lessons and their 24 questions were reviewed. OTP/PIN/recovery-secret protection is an existing focused learning objective; splitting it would duplicate content.
- `sim-mobile-security-explained` — **Covered / map only** by M20 L01–L06, supported by M05/M04/M30. All six M20 lessons and their 24 questions were reviewed. The Academy already covers SIM/eSIM, SIM swap, replacement, number porting, account dependencies, ordinary network faults versus compromise signals, operator verification and incident response.

Confirmed M04, M05 and M20 registry export/import and resolver inclusion. No new lesson or runtime expansion is justified. M20's existing lesson durations are relatively long and should be considered in the Academy-wide compression pass; this is not a gap requiring source-text duplication. Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_ACCOUNT_RECOVERY_AUTH_SECRETS_SIM.md`.
