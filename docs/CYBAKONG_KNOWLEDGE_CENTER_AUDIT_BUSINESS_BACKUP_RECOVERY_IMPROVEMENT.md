# CybaKong Academy — Business Backup, Recovery and Post-Incident Improvement Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Sources:** Eight published Business & Organization Knowledge Center articles, read from production using read-only SELECT.  
**Academy scope:** Module 39 — Business Backup and Recovery; Module 40 — Business Evidence and Improvement.  
**Disposition:** All eight sources are covered by existing Academy lessons. No new lesson or runtime expansion is justified.

## Source-to-lesson findings

| Knowledge Center source | Exact Academy destination | Disposition |
|---|---|---|
| `business-backups-explained` | `CT-A09-M39-L01` — Business Backup Foundations | Covered / map only |
| `business-backup-protection` | `CT-A09-M39-L02` — Protecting Business Backup Systems | Covered / map only |
| `business-backup-restoration-testing` | `CT-A09-M39-L03` — Testing Backup Restoration | Covered / map only |
| `business-ransomware-data-recovery` | `CT-A09-M39-L04` — Safe Ransomware Recovery | Covered / map only |
| `business-recovery-planning` | `CT-A09-M39-L05` — Business Recovery Planning | Covered / map only |
| `business-recovery-responsibility` | `CT-A09-M39-L06` — Recovery Roles and Decision Rights | Covered / map only |
| `business-evidence-preservation` | `CT-A09-M40-L01`–`L02` — Evidence Preservation and Incident Records | Covered / map only |
| `business-post-incident-review` | `CT-A09-M40-L03`–`L06` — Post-Incident Review, Root Causes, Corrective Actions and Security Metrics | Covered / map only |

## Lesson-level verification

Reviewed the complete Module 39 and Module 40 content registries in:

- `lib/academy/lesson-content/business-backup-recovery.ts`
- `lib/academy/lesson-content/business-evidence-improvement.ts`

Each module contains six lesson records and four knowledge-check questions per lesson: **12 lesson records and 48 questions reviewed**. The source content was compared with the structured lesson sections, scenario decisions, warning/insight/takeaway blocks and assessment prompts. Both registries are exported/imported in `lib/academy/index.ts` and included in `getAcademyLessonContent`.

### Coverage retained

- M39 L01 distinguishes backup from synchronisation/replication, identifies critical information, defines RPO/RTO, and covers frequency, retention, separation, ownership and tested restoration.
- M39 L02 covers dedicated backup identities, least privilege, MFA, separation from production, offline/isolated/immutable copies, key protection, deletion controls and monitoring.
- M39 L03 tests actual restoration, dependencies, integrity, usability, recovery time and documented corrective action.
- M39 L04 covers ransomware preparation, containment, evidence, data-theft considerations, trusted recovery points and staged restoration.
- M39 L05 establishes critical operations, dependencies, recovery priorities, decision owners, alternative operations and plan review.
- M39 L06 covers recovery owners, authorised access, deputies, escalation, staff-change reviews and return-to-service authority.
- M40 L01–L02 cover preserving original records, provenance, timestamps, integrity, access control and incident timelines. Evidence collection must not delay urgent containment.
- M40 L03–L06 cover fair post-incident review, root-cause analysis, control gaps, accountable corrective actions, effectiveness verification and meaningful management metrics.

## Editorial and safety decisions

- Keep business recovery objectives and organisational decision rights in M39; do not duplicate personal backup advice in consumer lessons.
- Preserve the distinction between a backup job completing and a service being successfully restored.
- Do not imply immutable storage, cloud synchronisation or a second storage location automatically guarantees recovery.
- Do not advise learners to experiment on live production systems. Restoration tests belong in a controlled, approved environment.
- For suspected ransomware, follow the organisation's incident process and appropriate professional support; do not assume paying a demand restores data or prevents further harm.
- Evidence preservation must not delay immediate containment or require continued contact with an attacker.
- Keep the short Knowledge Center articles as source references; copying them wholesale would lengthen and duplicate already comprehensive Academy lessons.

## Final disposition

**Eight sources: covered / map only.** No distinct learning objective is missing from the existing M39/M40 sequence. No runtime code, lesson text, registry or production data was changed.

**Audit-count note:** This cluster contains eight source slugs. The existing progress record reports 105/109 detailed audits, but the source-level tally must be deduplicated across overlapping priority audits and crosswalks before changing that headline count. This audit does not mechanically add eight to 105.
