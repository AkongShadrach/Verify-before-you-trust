# CybaKong Academy Source-to-Lesson Mapping
Date: 2027-01-01
Branch: feature/cybakong-ai-gateway
Status: Initial mapping proposal; no content imported or published.

## Why this mapping exists
The VBYT Knowledge Center is the source library. CybaKong Academy is the learner-facing structured curriculum. A VBYT article is not automatically an Academy lesson, and a curriculum lesson title is not proof that its lesson content is complete or published.

This mapping links existing VBYT source articles to the closest existing CybaKong lesson records. It is a reuse plan for review, adaptation and eventual retrieval. It does not authorise bulk copying or public exposure of draft material.

## Account protection and recovery

| VBYT source article | Existing Academy destination | Proposed relationship | Notes |
|---|---|---|---|
| `password-security-explained` | Module 03 `password-security`; lessons `CT-A02-M03-L01` to `L06` | Primary source for password fundamentals, reuse, managers and exposure | Existing lesson records are marked draft. |
| `mfa-explained` | Module 04 `strong-authentication-and-mfa`; `CT-A02-M04-L01` to `L06` | Primary source for MFA, factors and limitations | Adapt for everyday consumer examples; retain explicit warning that SMS codes are not a universal protection. |
| `protect-otp-and-pins` | Module 04, especially `CT-A02-M04-L04` and `L06` | Primary/supporting source | Map exact subtopics after lesson review. |
| `account-recovery-explained` | Module 05 `secure-account-recovery`; `CT-A02-M05-L01` to `L06` | Primary source | Existing lesson content records are draft; source article is long-form. |
| `active-sessions-explained` | Module 06 `account-sessions-and-connected-applications`; `CT-A02-M06-L01`, `L03`, `L05`, `L06` | Primary source | Exact lesson-content blocks should be checked against module title and sequence before mapping final recommendations. |
| `connected-apps-explained` | Module 06; `CT-A02-M06-L02`, `L03`, `L06` | Primary source | Distinguish active sessions from third-party app permissions. |
| `security-notifications-explained` | Module 06 and Module 29 | Supporting source | Use for suspicious login and account-change alerts; not proof of compromise by itself. |
| `shared-device-account-safety` | Module 06 and Module 18 | Supporting source; expand first | Source is only 356 characters; do not use as a standalone AI answer or complete lesson without expansion. |

## Messaging, phishing and impersonation

| VBYT source article | Existing Academy destination | Proposed relationship | Notes |
|---|---|---|---|
| `phishing-messages-explained` | Module 14 `recognise-phishing-messages` | Primary source | Adapt examples to SMS, email and messaging apps; don't conflate phishing with account recovery. |
| `fake-support-scam` | Module 15 `impersonation-and-fake-support` | Primary source | Include fake WhatsApp support and fraudulent recovery assistance as distinct examples. |
| `impersonation-scams-explained` | Module 15 | Primary/supporting source | Helps distinguish impersonation from actual account takeover. |
| `social-engineering-explained` | Module 15 and Module 17 | Supporting source | Use to explain how attackers obtain codes or persuade victims to link devices. |
| `suspicious-links-explained` | Module 14 | Supporting source; expand first | Source is only 852 characters; short-form reference rather than standalone lesson. |

## Devices, SIM and incident response

| VBYT source article | Existing Academy destination | Proposed relationship | Notes |
|---|---|---|---|
| `device-security-explained` | Module 18 `protect-your-devices` (confirm exact slug from curriculum) | Primary source | Consumer adaptation needed. |
| `app-download-safety` | Module 19 | Primary source | Covers unsafe apps and APKs; do not imply every account takeover is malware. |
| `sim-mobile-security-explained` | Module 20 `sim-and-mobile-security`; `CT-A06-M20-L01` to `L06` | Primary source; expand | Source is only 1,100 characters; especially important to expand Nigerian carrier/SIM replacement and number-porting guidance. |
| `lost-stolen-phone-explained` | Module 21 `lost-stolen-and-shared-devices`; `CT-A06-M21-L01` to `L06` | Primary source | Source is 1,163 characters; use as outline and enrich carefully. |
| `account-compromise-explained` | Module 30 `account-device-compromise`; `CT-A08-M30-L01` to `L06` | Primary source | Source is 2,341 characters; likely needs expansion for platform-specific recovery. |
| `incident-first-response` | Module 29 `incident-response`; `CT-A08-M29-L01` to `L06` | Primary source | Long source article; contains a WhatsApp account-takeover reference, but it is general incident guidance rather than a WhatsApp recovery manual. |
| `evidence-preservation-explained` | Module 29 and relevant incident-response modules | Supporting source | Preserve messages, alerts and evidence before deleting or resetting where safe. |
| `lost-device-response-explained` | Module 21 and Module 30 | Supporting source | Use for device-loss branches of account compromise. |
| `reporting-escalation-explained` | Module 29 | Supporting source | Include independent official contact channels and escalation boundaries. |

## WhatsApp account takeover: explicit gap

No dedicated WhatsApp account-hijacking article was found in the published Knowledge Center title/slug inventory. Existing articles provide supporting material, but the Academy needs a dedicated, reviewed lesson with separate response paths:

1. **Still signed in:** check Linked Devices, remove unknown sessions, protect the phone and account PIN, and assess whether the number itself remains under the user's control.
2. **Logged out / registration taken over:** explain the official WhatsApp re-registration and verification process using current official instructions; do not promise that an SMS code will always restore access.
3. **Suspected SIM swap or loss of number control:** contact the mobile operator through an independently verified channel, ask about unauthorised SIM replacement/porting, secure email and financial accounts that rely on the number, and avoid sharing further OTPs.
4. **Linked-device compromise:** remove unfamiliar linked sessions and secure the device used to manage the account.
5. **Stolen or compromised phone:** prioritise device lock/remote controls where available, SIM/operator contact, account recovery and other accounts accessible from the device.
6. **Contacts targeted by the attacker:** warn contacts through another channel; tell them not to send money, codes or follow payment instructions from the compromised account.
7. **After recovery:** set up two-step verification and recovery email where available, review linked devices, update the app and device, and preserve relevant evidence.

Proposed new Academy lesson:
- Module: 30, Account and Device Compromise (or an explicitly named lesson under Module 30 after confirming the curriculum seed).
- Suggested lesson title: **WhatsApp Account Hijacking: Contain, Recover and Secure Your Account**.
- Suggested ID: assign through the Academy's existing lesson-ID convention only after the curriculum and content record are updated together; do not reserve an ID informally or create a broken route.
- Status: new; technical review and educational review required before publication.
- Sources: adapt the VBYT WhatsApp Secure Your Account guide, `incident-first-response`, `account-compromise-explained`, `account-recovery-explained`, `active-sessions-explained`, `protect-otp-and-pins`, and `sim-mobile-security-explained`.

## AI Coach recommendation targets (proposed)

The server-side lesson resolver should return exact Academy routes only after checking the module and lesson records and confirming that the content is available to the authenticated public CybaKong learner.

| User intent | Recommended primary lesson | Supporting lesson |
|---|---|---|
| “How do I secure my WhatsApp?” | New WhatsApp account security lesson (to be authored) | Module 04 authentication; Module 06 sessions |
| “My WhatsApp was hijacked” | New WhatsApp takeover/recovery lesson (to be authored) | Module 30 account compromise; Module 05 recovery; Module 20 SIM security |
| “Someone linked my WhatsApp to another device” | Module 06 active sessions / connected applications | WhatsApp account security lesson |
| “Someone stole my verification code” | Module 04 authentication secrets | Module 30 account compromise |
| “My SIM suddenly stopped working” | Module 20 SIM and mobile security | Module 05 recovery; Module 30 compromise |
| “I lost my phone” | Module 21 lost/stolen devices | Module 30 account compromise |
| “I received a fake WhatsApp support message” | Module 15 impersonation and fake support | Module 14 phishing messages |

All destinations above are proposals until the exact lesson ID, module slug, content status and learner access check are verified. No URL should be generated from a title alone.

## Publication and AI-retrieval gates
A source or Academy lesson is eligible for AI retrieval only after:
- source ownership and intended audience are confirmed;
- the content is adapted for CybaKong rather than exposing a VBYT-only page;
- factual details and official recovery steps are checked against current service guidance;
- Nigerian/African carrier, banking and support examples are accurate and non-speculative;
- technical and educational review are complete;
- publication/access state is verified;
- the lesson resolver can return a real exact lesson URL;
- evaluation tests confirm that the recommendation fits the user's intent.

## Current technical observation
The curriculum has 40 modules and 240 lesson slots. Lesson content records exist for relevant modules, but sampled records are marked `draft`. The module curriculum seed also includes `draft` and `recovery-required` statuses. Therefore, do not treat lesson presence in source control as proof of publication or learner access.

The exact route pattern already supported by the public lesson page is:
`/cybakong/academy/[module-slug]/lessons/[lessonId]`

## Scope of this mapping
- Read-only source article inventory and repository inspection informed this proposal.
- No production database data was changed.
- No VBYT source article was copied into CybaKong in this step.
- No Academy lesson was published.
- Next implementation work: verify exact module slugs/lesson IDs and status, then create the new WhatsApp lesson and resolver integration behind preview-only tests.


## Verified exact Academy destinations and identifiers

The following module slugs and lesson IDs were verified directly against `lib/academy/curriculum.ts` and the corresponding lesson-content maps:

| Module | Exact module slug | Lesson ID pattern | Relevant existing lesson titles |
|---|---|---|---|
| 03 Password Security | `password-security` | `CT-A02-M03-L01`–`L06` | Password security, unique passwords, reuse, managers and exposure |
| 04 Strong Authentication and MFA | `strong-authentication-and-mfa` | `CT-A02-M04-L01`–`L06` | Authentication, MFA, SMS/authenticator methods, OTPs/PINs, MFA fatigue |
| 05 Secure Account Recovery | `secure-account-recovery` | `CT-A02-M05-L01`–`L06` | Recovery routes, recovery contacts, backup codes, compromised recovery details |
| 06 Account Sessions and Connected Applications | `account-sessions-and-connected-applications` | `CT-A02-M06-L01`–`L06` | Active sessions, connected apps, revocation and access reviews |
| 14 Recognise Phishing Messages | `recognise-phishing-messages` | `CT-A05-M14-L01`–`L06` | Phishing messages, sender checks, links, attachments and reporting |
| 15 Impersonation and Fake Support | `impersonation-and-fake-support` | `CT-A05-M15-L01`–`L06` | Fake profiles, support and representative impersonation |
| 18 Protect Your Devices | `protect-your-devices` | `CT-A06-M18-L01`–`L06` | Device security, screen locks, updates and compromise |
| 20 SIM and Mobile Security | `sim-and-mobile-security` | `CT-A06-M20-L01`–`L06` | SIM basics, SIM swapping, number porting and mobile-number protection |
| 21 Lost, Stolen and Shared Devices | `lost-stolen-and-shared-devices` | `CT-A06-M21-L01`–`L06` | Device loss, shared-device risk and account protection |
| 29 First Response to a Security Incident | `first-response-to-a-security-incident` | `CT-A08-M29-L01`–`L06` | Incident recognition, risk assessment, containment and response planning |
| 30 Account and Device Compromise | `account-and-device-compromise` | `CT-A08-M30-L01`–`L06` | Account compromise, unauthorised access, recovery and post-recovery security |
| 32 Evidence, Reporting and Recovery | `evidence-reporting-and-recovery` | `CT-A08-M32-L01`–`L06` | Digital evidence, reporting, escalation and recovery |

Note: `CT-A05` is the path code for the messages learning path; `CT-A06` is devices; `CT-A08` is incident response. Do not derive IDs from module numbers alone.

## Important implementation findings

1. The curriculum's `createLessons()` currently assigns every lesson `assignmentType: "unassigned"` and an empty `supportingArticleSlugs` array. It does not yet encode the source-to-lesson relationships proposed in this document.
2. The AI Coach's current `CoachLearningRecommendation` only supports broad destinations such as `/cybakong/academy`, assessment, simulations and the Personal Security Clinic. It has no exact lesson ID or module slug field. This explains why the current Coach cannot reliably recommend a specific lesson.
3. The public lesson page accepts a module slug and lesson ID, verifies that the lesson belongs to that module, and loads content using the lesson ID. The exact route is therefore suitable for direct recommendations:
   `/cybakong/academy/{moduleSlug}/lessons/{lessonId}`.
4. The sampled Academy lesson-content records in modules 03–06, 18, 20–21 and 29–30 are marked `draft`; curriculum entries also include `new`, `expand` and `recovery-required`. No sampled record should be treated as approved/published solely because its content file exists.
5. The current recommendation builder bases suggestions on aggregate learning history, not on the current question's topic. A separate query-intent lesson resolver is required to recommend a relevant lesson for a specific user question.

## Corrected module 18 destination
Module 18's exact slug is `protect-your-devices` (not an inferred variant). Use this slug in all links and mapping records.
