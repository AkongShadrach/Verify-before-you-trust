# CybaKong Academy — General Learning Center Page 23 Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source page:** `business-account-security` — Protect the Accounts That Run the Business  
**Knowledge Center source:** `business-account-security-explained`  
**Primary Academy destination:** Module 34 — Business Account Protection  
**Supporting destinations:** Module 35 — Business Access Management; Module 36 — Employee Onboarding and Offboarding; Module 37 — Business Payment Security where payment/beneficiary changes are involved.

## Source objective and scope

The page teaches organisations to identify accounts whose compromise could affect money, customer information, communications or operations, then protect them through suitable authentication, controlled access, secure recovery and regular administrator review. Its central outcome is prioritising high-impact business accounts and matching them with appropriate safeguards.

The source page includes these 12 scenario slugs:

- `shared-business-password`
- `unexpected-business-admin`
- `vendor-bank-change`
- `ceo-payment-request`
- `remote-support-install`
- `employee-offboarding`
- `business-unfamiliar-recovery-email`
- `business-new-cloud-app-integration`
- `business-social-media-admin-request`
- `domain-expiry-warning`
- `business-emergency-security-upgrade`
- `new-staff-access`

The source verification guidance directs learners to open the service through its official website or app, inspect administrator, MFA and recovery settings, and independently verify support requests. The verification route is `/verify/business-account-security`.

## Academy registry and lesson inspection

Inspected all six Module 34 records in `lib/academy/lesson-content/business-account-protection.ts`, all six supporting Module 35 records in `business-access-management.ts`, and the six Module 36 onboarding/offboarding records in `employee-onboarding-offboarding.ts`.

Confirmed that the Module 34, 35 and 36 registries are exported, imported and included in the `getAcademyLessonContent` resolver in `lib/academy/index.ts`. The 18 records inspected are distinct top-level lesson records. Each has four knowledge-check questions (72 questions across the three modules).

### Module 34 — Business Account Protection

| Lesson | Audited coverage |
|---|---|
| `CT-A09-M34-L01` — Understanding Business Account Security | Account types and business impact; account inventory and ownership; compromise routes; least privilege; individual identities; credentials/MFA; recovery and connected services; monitoring and lifecycle review. |
| `CT-A09-M34-L02` — Securing Business Administrator Accounts | Privileged-account risk; separation of routine and admin work; scoped roles; strong authentication; approval and oversight; emergency access; monitoring, review and compromise response. |
| `CT-A09-M34-L03` — Understanding Business MFA | Factor categories; MFA benefits and limits; authenticator apps, SMS, passkeys and security keys; phishing resistance; secure enrolment; recovery; prompt fatigue and suspicious approvals. |
| `CT-A09-M34-L04` — Managing Business Recovery Methods | Recovery dependencies; organisation-controlled contacts; backup-code protection; identity verification; help-desk impersonation; emergency access; lost devices and staff changes; recovery testing and monitoring. |
| `CT-A09-M34-L05` — Risks of Shared Business Accounts | Shared versus delegated access; weak attribution and audit trails; password/session exposure; individual accounts; least privilege and separation of duties; shared mailboxes; legacy exceptions and response. |
| `CT-A09-M34-L06` — Creating and Maintaining Secure Business Accounts | Approved provisioning; least privilege; authentication/recovery setup; account/dependency inventory; role changes; periodic reviews; service accounts/API keys; offboarding, closure and evidence. |

Module 34 uses a 14-minute default estimate in its lesson builder.

### Supporting Module 35 — Business Access Management

- `CT-A09-M35-L01`: role and permission design, authentication versus authorisation, action-level permissions and access boundaries.
- `CT-A09-M35-L02`: least privilege for employees, contractors, administrators, temporary elevation and service identities.
- `CT-A09-M35-L03`: access-review scope, accountable reviewers, effective permissions, remediation and verification.
- `CT-A09-M35-L04`: device ownership, assignment, BYOD/shared-device controls, loss and secure retirement.
- `CT-A09-M35-L05`: role changes, access removal, handover overlap, approvals and completion evidence.
- `CT-A09-M35-L06`: end-to-end access lifecycle, request/approval/provisioning, review schedules, exceptions and performance measures.

Each M35 lesson contains four knowledge-check questions. Its builder defaults to 24 minutes, so it is a priority for a later concise editorial review.

### Supporting Module 36 — Employee Onboarding and Offboarding

- `CT-A09-M36-L01`–`L04` cover pre-start planning, identity verification, individual account provisioning, secure first sign-in/MFA, device assignment and onboarding records.
- `CT-A09-M36-L05`–`L06` cover departure timing, identity/access inventories, account disablement, session/token/factor revocation, asset return, business-record transfer, recovery contacts, third-party access and completion verification.

Each M36 lesson contains four knowledge-check questions. This supports the source scenarios involving new staff access and employee offboarding without duplicating those lifecycle skills inside M34.

## Content comparison and scenario mapping

| Source scenario / concern | Existing Academy destination and decision |
|---|---|
| Shared business password | M34 L05 distinguishes shared credentials from delegated access and recommends named identities; M34 L01 supports account inventory and ownership. |
| Unexpected business administrator | M34 L02 covers privileged identity creation, approval, alerts, monitoring and review; M35 L03 supports access review and remediation. |
| Vendor bank change | M37 business payment controls provide the independent supplier verification and approval boundary. This is adjacent to, but not the core account-security lesson. |
| CEO payment request | M37 covers payment authorisation and independent verification; M34/M35 establish role separation and privileged access. |
| Remote support install | M34 L02/L04 cover privileged support and recovery impersonation; the source's scenario objective also relies on established device/software verification habits. |
| Employee offboarding | M34 L06 and M36 L05–L06 cover account, session, token, recovery, ownership and third-party access removal. |
| Unfamiliar recovery email | M34 L04 covers recovery dependencies and suspicious recovery routes; M34 L01/L06 support inventory and review. |
| New cloud app integration | M34 L01/L06 cover connected services, third-party permissions, service identities and integration review; M35 supports scoped access. |
| Social-media administrator request | M34 L05 recommends delegated platform roles instead of password sharing; M34 L02 covers privileged access. |
| Domain expiry warning | M34 L01/L06 identify domain/hosting accounts as high-impact assets and include account ownership and lifecycle; independently verify provider notices through the official registrar. |
| Emergency security upgrade | M34 L01/L02 support risk-based account controls and verified administration; do not install software or grant access based solely on unsolicited urgency. |
| New staff access | M35 role/permission design and M36 onboarding records cover approved, named, least-privilege provisioning and MFA setup. |

The verification guidance page at `app/verify/business-account-security/page.tsx` was also inspected. It gives a practical 12-point check covering high-impact accounts, individual accounts, MFA, recovery, sessions/integrations, administrative separation, least privilege, role/offboarding changes, verified support, payment changes, publishing access and safe recovery testing. It includes 12 corresponding operational examples, including shared passwords, unexpected administrators, supplier changes, fake IT support, former employees, unfamiliar recovery email, cloud integrations, social-media access, domain renewal, emergency upgrades and new staff. This is consistent with the curriculum's scenario set and is not a substitute for Academy lesson resolution.

## Important controls and distinctions retained

- **Account priority is based on impact:** business email, finance, payroll, cloud administration, payment services, customer platforms, domains and social accounts can each be high impact for different reasons.
- **Authentication is not authorisation:** MFA verifies identity; roles and permissions determine what an authenticated identity can do.
- **MFA is not a complete defence:** phishing, session theft, prompt fatigue, weak recovery and SIM-swap/social-engineering risks remain relevant. Prefer passkeys or security keys for critical accounts where supported and correctly implemented.
- **Recovery is another authentication path:** recovery mailboxes, phone numbers, backup codes, support processes and emergency accounts need ownership, strong protection and review.
- **Named identities improve accountability:** where possible, use individual accounts and delegated permissions rather than sharing passwords. If a legacy system makes sharing unavoidable, apply documented compensating controls and a replacement plan.
- **Least privilege and separation of duties are related but distinct:** grant minimum necessary access and separately review who can prepare, approve, administer or change sensitive operations.
- **Offboarding is broader than disabling one login:** revoke sessions, tokens, delegated access, integrations and recovery routes; transfer business records and ownership before closure.
- **Payment changes require their own independent control:** a changed supplier account or urgent executive request must be verified through a previously trusted channel, not merely by relying on access controls or the sender identity.

## Regional and operational relevance

The Academy and verification guidance can be applied to Nigerian SMEs, schools, clinics, retailers and service organisations. Examples such as a shared shop mailbox, a POS/finance administrator, a supplier account change, a former staff member retaining access or a business social-media page are practical in small teams as well as larger organisations. For organisations without a dedicated IT team, an owner or manager can provide documented secondary review as a compensating control; the material does not assume enterprise tooling is available.

## Disposition

**Covered by existing Academy content — map; no new lesson and no runtime change recommended.** M34 directly covers the page's account-protection objective. M35 and M36 supply the distinct access-governance and employee-lifecycle controls; M37 handles payment/beneficiary-change scenarios. The source's verification guidance route exists in the repository, but this audit did not run an end-to-end browser test of the page or service-provider settings.

The current lessons are comprehensive but lengthy: M34 uses a 14-minute default while M35 defaults to 24 minutes. A future editorial pass should remove repeated generic account-security explanations across M34–M36, while retaining the separate skills of privileged administration, MFA, recovery, role permissions, access reviews and employee lifecycle. Do not compress these into one oversized lesson or add another module.

## Audit limits

- This is a source-to-content and resolver-registration audit, not an end-to-end learner UI or production integration test.
- The 12 source scenario slugs were mapped to relevant Academy objectives; no one-to-one published simulation database mapping is asserted.
- No database mutation, paid API call or production deployment was performed.
