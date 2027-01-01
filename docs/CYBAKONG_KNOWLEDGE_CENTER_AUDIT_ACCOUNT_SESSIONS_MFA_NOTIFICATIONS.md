# CybaKong Knowledge Center Audit — Account Sessions, Connected Applications, MFA and Security Notifications

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source:** Four published records read from production `public.knowledge_articles` using read-only SQL.  
**Disposition:** All four are covered by existing Academy lessons; map only. No runtime expansion or new lesson is justified.

## Source-to-Academy findings

| Published source slug | Primary Academy destination | Supporting destinations | Disposition |
|---|---|---|---|
| `active-sessions-explained` | `CT-A02-M06-L01` — account sessions | `CT-A02-M06-L03`, `CT-A02-M06-L05`, `CT-A08-M30-L06` | Covered — map only |
| `connected-apps-explained` | `CT-A02-M06-L02` — connected applications | `CT-A02-M06-L03`, `CT-A02-M06-L05`, `CT-A08-M30-L06` | Covered — map only |
| `mfa-explained` | `CT-A02-M04-L02` — multi-factor authentication | `CT-A02-M04-L01`, `L03`, `L04`, `L05`, `L06`; `CT-A02-M05-L03` | Covered — map only |
| `security-notifications-explained` | `CT-A02-M06-L05` — unfamiliar account activity | `CT-A02-M04-L05`, `L06`; `CT-A08-M30-L05`, `L06` | Covered — map only |

## What was checked

The four published source bodies were inspected, not inferred from titles.

- **Active sessions:** The source explains persistent sign-in across phones, browsers and applications; checking device, time, activity and approximate location; shared/public computers; remote sign-out; and reviewing MFA, recovery methods, connected applications and alerts after a suspicious session. M06 L01 teaches session mechanics and review, L03 teaches removal of unnecessary access, and L05 teaches investigation of unfamiliar activity. M30 L06 reinforces post-compromise removal of retained access.
- **Connected applications:** The source covers permission scope, least privilege, OAuth/access grants, API keys and app passwords, old integrations, email/cloud/social-media access and revocation after compromise. M06 L02 covers connected apps and authorisation decisions; L03 covers justified access and safe revocation; L05 covers suspicious integrations. M30 L06 covers persistence and post-incident validation.
- **MFA:** The source explains authentication factors, why two passwords are not MFA, SMS/authenticator/security-key/passkey methods, method strength, phishing and approval manipulation, unexpected prompts, recovery codes and recovery planning. M04 L01–L06 cover authentication foundations, MFA, authenticator choices, secret protection, MFA fatigue and unexpected-prompt response. M05 L03 adds backup/recovery methods.
- **Security notifications:** The source distinguishes genuine alerts from phishing, advises independent verification through the official app/site, covers new-login/password/recovery/MFA/payment alerts, approximate-location caveats, repeated prompts and MFA fatigue, and post-alert containment. M06 L05 covers unfamiliar activity and investigation; M04 L05–L06 cover unexpected MFA prompts and response; M30 L05–L06 cover containment, persistence review and monitoring.

## Lesson and registry validation

- Reviewed all six records in M06, including the structured lesson content and four-question checks in L01–L05; L06 supplies the ongoing account-review objective.
- Reviewed all six M04 authentication records and their four-question checks (24 questions).
- Reviewed all six M05 recovery records and their four-question checks (24 questions).
- Reviewed M30 post-compromise recovery content for persistence, sessions, connected applications, alerts and monitoring.
- Confirmed the M04, M05 and M06 registries are exported and imported in `lib/academy/index.ts`, and their records are included in the Academy lesson resolver. M30 is also included in the resolver.
- The Academy's lesson IDs and learner routes remain unchanged.

## Editorial decision

The Knowledge Center articles provide useful concise reference material, but the Academy already teaches the relevant distinct skills in a sequenced and more practical form. Creating a separate notification lesson would duplicate unfamiliar-activity investigation and unexpected-MFA response. Expanding the existing lessons with the source text would add repetition rather than a missing learning objective.

**Result:** Four sources reconciled, zero new lessons, zero runtime content changes. No production database mutation, paid API call or production deployment.
