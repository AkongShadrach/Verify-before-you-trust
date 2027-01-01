# CybaKong Academy — 38 Business Knowledge Center Articles Crosswalk

**Date:** 2027-01-01
**Branch:** `feature/cybakong-ai-gateway`
**Source:** Read-only production Knowledge Center inventory (`public.knowledge_articles`, category `Business & Organization`) compared with Academy modules 33–40 in `lib/academy/curriculum.ts`.
**Count verified:** 38 source articles.
**Status:** Module/lesson-level destination crosswalk based on article subject and existing curriculum titles. Full article-body comparison remains required before marking individual items fully reconciled.

## Source-to-Academy register

| # | Knowledge Center article | Academy destination | Candidate lesson IDs | Preliminary disposition |
|---:|---|---|---|---|
| 1 | Business Security Essentials: Make Security Part of How Your Business Operates (`business-security-essentials`) | M33 | CT-A09-M33-L01–L06 | Expand/map; foundations |
| 2 | Critical Business Information: Decide What Must Be Recoverable (`business-critical-information`) | M33 | CT-A09-M33-L02 | Map/expand; information inventory |
| 3 | Administrator Accounts: Protect the Keys to Your Business Systems (`business-administrator-accounts`) | M34 | CT-A09-M34-L02 | Map/expand; privileged accounts |
| 4 | Business Account Security: Protect the Accounts That Run Your Organization (`business-account-security-explained`) | M34 | CT-A09-M34-L01–L06 | Primary source; map across module |
| 5 | MFA for Business Accounts: Add Another Layer of Protection (`business-mfa-explained`) | M34 | CT-A09-M34-L03 | Map/expand; business MFA |
| 6 | MFA During Onboarding: Establish Strong Authentication Early (`business-mfa-onboarding`) | M36 | CT-A09-M36-L03; CT-A09-M34-L03 | Split/map; onboarding setup plus account controls |
| 7 | Business Account Recovery: Protect the Way Back Into Your Accounts (`business-recovery-methods`) | M34 | CT-A09-M34-L04 | Map/expand; account recovery |
| 8 | Shared Accounts & Credentials: A Business Security Risk (`business-shared-accounts-credentials`) | M34 | CT-A09-M34-L05 | Map/expand; shared credential risks |
| 9 | Business Roles & Permissions: Match Access to Responsibilities (`business-roles-and-permissions`) | M35 | CT-A09-M35-L01 | Map/expand; role-based access |
| 10 | Least Privilege for Businesses: Give Access Based on Need (`business-least-privilege-explained`) | M35 | CT-A09-M35-L02 | Map/expand; least privilege |
| 11 | Business Access Reviews: Regularly Check Who Can Access What (`business-access-reviews`) | M35 | CT-A09-M35-L03 | Map; access reviews |
| 12 | Business Device Assignment: Keep Track of the Devices You Trust (`business-device-assignment`) | M35 | CT-A09-M35-L04; CT-A09-M36-L04 | Split/map; device inventory and assignment |
| 13 | Employee Role Changes: Reassess Access When Responsibilities Change (`business-role-change-access`) | M35 | CT-A09-M35-L05 | Map; role-change access review |
| 14 | Business Account Creation: Establish Controlled Digital Access (`business-account-creation`) | M36 | CT-A09-M36-L02 | Map/expand; account provisioning |
| 15 | Secure Employee Onboarding: Start Access the Right Way (`business-secure-onboarding`) | M36 | CT-A09-M36-L01–L04 | Primary/supporting source; onboarding |
| 16 | Secure Employee Offboarding: Remove Access When It Is No Longer Needed (`business-secure-offboarding`) | M36 | CT-A09-M36-L05–L06 | Map/expand; offboarding and access removal |
| 17 | Payment Verification for Businesses: Verify Before Money Moves (`business-payment-verification`) | M37 | CT-A09-M37-L01 | Primary/supporting source; payment verification |
| 18 | Payment Approval Controls: Separate Preparation From Authorization (`business-payment-approval-controls`) | M37 | CT-A09-M37-L02 | Map/expand; separation of duties |
| 19 | Invoice Fraud: Check the Payment Before You Approve It (`business-invoice-fraud`) | M37 | CT-A09-M37-L03 | Map; invoice fraud |
| 20 | Executive Impersonation: Verify Unusual Payment Requests (`business-executive-impersonation-payments`) | M37 | CT-A09-M37-L04 | Map; executive impersonation |
| 21 | Supplier Bank-Detail Changes: Verify Before Updating Payment Records (`business-supplier-bank-detail-changes`) | M37 | CT-A09-M37-L05 | Map/expand; independent supplier verification |
| 22 | Business Incident Response Explained: Know What to Do When Something Goes Wrong (`business-incident-response-explained`) | M38 | CT-A09-M38-L01 | Primary/supporting source; response framework |
| 23 | Business Account Compromise: Secure the Account and Escalate Safely (`business-account-compromise-incident`) | M38 | CT-A09-M38-L02–L03 | Map/expand; account compromise |
| 24 | Suspected Business Account Compromise: What to Do First (`business-account-compromise-response`) | M38 | CT-A09-M38-L02–L03 | Map/compare for overlap with compromise incident article |
| 25 | Data Exposure Incident: Identify, Contain and Escalate (`business-data-exposure-incident`) | M38 | CT-A09-M38-L04 | Map; data exposure |
| 26 | Lost or Stolen Business Device: Protect the Accounts Behind It (`business-lost-stolen-device-incident`) | M38 | CT-A09-M38-L05; CT-A06-M21-L01–L06 | Split/map; business response plus device controls |
| 27 | Malware & Ransomware Incident: Contain, Report and Recover Carefully (`business-malware-ransomware-incident`) | M38 | CT-A09-M38-L05; CT-A09-M39-L04 | Split/map; incident containment and recovery |
| 28 | Payment Incident Response: What to Do When a Business Payment Looks Wrong (`business-payment-incident-response`) | M38 | CT-A09-M38-L06; CT-A09-M37-L01–L05 | Split/map; incident escalation plus payment controls |
| 29 | Suspicious Payment Incident: Act Quickly Without Acting Blindly (`business-suspicious-payment-incident`) | M38 | CT-A09-M38-L06; CT-A09-M37-L01–L05 | Map/compare with payment incident response |
| 30 | When a Business Security Incident Should Be Escalated (`business-incident-escalation`) | M38 | CT-A09-M38-L01; CT-A09-M38-L06 | Map; escalation criteria |
| 31 | Business Backups Explained: Protect What the Organization Cannot Afford to Lose (`business-backups-explained`) | M39 | CT-A09-M39-L01–L06 | Primary/supporting source; backup foundations |
| 32 | Protecting Business Backups: Secure the Recovery Copies (`business-backup-protection`) | M39 | CT-A09-M39-L02 | Map; backup protection |
| 33 | Testing Backup Restoration: Prove That Recovery Works (`business-backup-restoration-testing`) | M39 | CT-A09-M39-L03 | Map; restoration testing |
| 34 | Ransomware & Business Data Recovery: Prepare Before Data Becomes Unavailable (`business-ransomware-data-recovery`) | M39 | CT-A09-M39-L04 | Map; ransomware recovery |
| 35 | Business Recovery Planning: Decide How the Organization Will Recover (`business-recovery-planning`) | M39 | CT-A09-M39-L05 | Map; recovery plan |
| 36 | Recovery Responsibility: Know Who Can Restore Critical Business Systems (`business-recovery-responsibility`) | M39 | CT-A09-M39-L06 | Map; recovery roles |
| 37 | Preserving Evidence After a Security Incident (`business-evidence-preservation`) | M40 | CT-A09-M40-L01–L02; supporting M38 | Split/map; evidence capture and incident records |
| 38 | Post-Incident Review: Turn a Security Event Into Better Protection (`business-post-incident-review`) | M40 | CT-A09-M40-L03–L06 | Map/expand; lessons learned and corrective actions |

## Business learning modules already available

- Module 33: Business Security Foundations.
- Module 34: Business Account Protection.
- Module 35: Business Access Management.
- Module 36: Employee Onboarding and Offboarding.
- Module 37: Business Payment Security.
- Module 38: Business Incident Response.
- Module 39: Business Backup and Recovery.
- Module 40: Business Evidence and Improvement.

## Duplicate clusters to consolidate

- Business account compromise: `business-account-compromise-incident` and `business-account-compromise-response` should be compared and merged into the appropriate existing M38 lesson(s), not taught as duplicate standalone lessons.
- Business payment incidents: `business-payment-incident-response` and `business-suspicious-payment-incident` should be reconciled into M38 L06 with M37 payment-control links.
- Business account protection: `business-account-security-explained`, administrator accounts, MFA, recovery methods and shared credentials are related but distinct subtopics within M34.
- Backup and recovery: the six backup-related sources should enrich the existing M39 sequence rather than produce new modules.
- Evidence and post-incident improvement: `business-evidence-preservation` and `business-post-incident-review` belong in M40, with response-specific containment retained in M38.

## Audience and adaptation rules

1. Keep this material in CybaKong's existing Business & Work Security learning path. Do not mix business-only governance advice into personal consumer lessons without a clear learner context.
2. Use Nigerian/African business scenarios where supported (SMEs, schools, clinics, retailers, suppliers, payment processors and service providers), but do not invent regulatory requirements or provider procedures.
3. Preserve separation of duties, approval authority, least privilege, offboarding, backup recovery and incident escalation as distinct business controls.
4. For payment changes, require independent verification through a previously established contact channel, not the changed email/message itself.
5. Distinguish business account compromise, data exposure, malware/ransomware, lost-device and payment incidents; they may share a response framework but need different containment actions.
6. Validate all operational and regulatory advice against current official sources before learner publication.

## Audit boundary

All 38 business articles have candidate Academy homes across existing modules 33–40. This supports reuse and targeted expansion rather than creating 38 new lessons. The table is a preliminary structural crosswalk; each article must still be checked against the exact lesson blocks, scenarios and knowledge checks. Items marked as overlap clusters need explicit deduplication decisions before content edits.


## Detailed audit update — business incident response

- `business-incident-response-explained` — **Covered / map only** by M38 L01.
- `business-account-compromise-incident` and `business-account-compromise-response` — both **Covered / map only** by M38 L02/L03, supported by M34. Keep as source references; do not duplicate the Academy lessons.
- `business-data-exposure-incident` — **Covered / map only** by M38 L04, supported by M38 L01/L03 and M40.
- `business-lost-stolen-device-incident` and `business-malware-ransomware-incident` — **Covered / map only** by M38 L05, supported by M21 and M39 L04.
- `business-payment-incident-response` and `business-suspicious-payment-incident` — both **Covered / map only** by M38 L06, supported by M37 L01–L05 and M38 L02. Do not create duplicate payment-incident lessons.
- `business-incident-escalation` — **Covered / map only** by M38 L01/L06, supported by the incident-specific M38 lessons.
- Reviewed all six M38 lesson records and supporting M37/M21 coverage; confirmed M38 and supporting registries are in the resolver. The shared lesson builder creates four knowledge-check questions per M38 lesson (24 total).
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_BUSINESS_INCIDENT_RESPONSE.md`.


## Detailed audit update — business backup, recovery and post-incident improvement

- `business-backups-explained` — **Covered / map only** by M39 L01.
- `business-backup-protection` — **Covered / map only** by M39 L02.
- `business-backup-restoration-testing` — **Covered / map only** by M39 L03.
- `business-ransomware-data-recovery` — **Covered / map only** by M39 L04.
- `business-recovery-planning` — **Covered / map only** by M39 L05.
- `business-recovery-responsibility` — **Covered / map only** by M39 L06.
- `business-evidence-preservation` — **Covered / map only** by M40 L01/L02.
- `business-post-incident-review` — **Covered / map only** across M40 L03–L06.
- Compared all eight published source bodies with the complete M39 and M40 lesson registries: 12 lesson records and 48 knowledge-check questions. Confirmed both registries are imported and included in the central resolver.
- No new lesson or runtime expansion is justified. Preserve the distinction between backup completion and successful service restoration, and between evidence preservation and urgent containment.
- Full findings: `docs/CYBAKONG_KNOWLEDGE_CENTER_AUDIT_BUSINESS_BACKUP_RECOVERY_IMPROVEMENT.md`.
