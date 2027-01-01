# CybaKong Academy — General Learning Center Page 22 Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source page:** `preserve-evidence-and-report` — Preserve Evidence and Report  
**Knowledge Center source:** `evidence-preservation-explained`  
**Primary Academy destination:** Module 32 — Evidence, Reporting and Recovery  
**Supporting destinations:** M29 incident triage/containment, M30 account and device compromise, M31 financial incident response, and M21 lost-device response.

## Source objective and scope

The general Learning Center page teaches learners to document an incident in a way that helps a bank, platform, service provider or appropriate authority understand what happened, without hacking, threatening anyone or exposing information unlawfully. Its core actions are to retain original messages and records, capture useful identifiers and timestamps, avoid unnecessary alteration or deletion, and report factually through the appropriate official channel.

The source maps these 12 scenario slugs:

- `whatsapp-payment-evidence`
- `fake-payment-screenshot`
- `suspicious-bank-transfer`
- `incident-crypto-stolen-response`
- `incident-password-exposed`
- `malicious-apk`
- `email-attachment-invoice`
- `leaked-password-alert`
- `incident-fake-investigator`
- `incident-factory-reset-evidence`
- `incident-money-scammer`
- `incident-suspicious-link-only`

These slugs identify the source page's practice coverage. This audit maps their learning objectives to Academy content; it does not claim that every slug has an individually verified one-to-one published simulation record.

## Academy registry and lesson inspection

Inspected all six Module 32 records in `lib/academy/lesson-content/evidence-reporting-recovery.ts` and verified that `EVIDENCE_REPORTING_RECOVERY_LESSON_CONTENT` is exported, imported and included in the `getAcademyLessonContent` lookup chain in `lib/academy/index.ts`. The six IDs are distinct top-level records and each contains four knowledge-check questions (24 questions total).

| Academy lesson | Audited coverage |
|---|---|
| `CT-A08-M32-L01` — Understanding Digital Evidence | Evidence types and sources; integrity, authenticity and context; original preservation; provenance and collection details; screenshot limitations; privacy, authorisation and specialist assistance. |
| `CT-A08-M32-L02` — Preserving Screenshots, Messages and Transaction Records | Conversation context and original email details; responsible screenshots; bank/card/mobile-money/POS records; payment claims versus confirmed receipt; secure storage, access control, separate redacted copies, handovers and avoiding destructive actions. |
| `CT-A08-M32-L03` — Understanding Incident Reporting and Escalation | Correct provider or authority route; urgency; factual report preparation; secure evidence submission; multi-provider reporting; case references; follow-up; and secondary reporting scams. |
| `CT-A08-M32-L04` — Understanding Backups and Data Recovery | Backup types, synchronisation limits, 3-2-1 principle, protection, retention, recovery planning and restoration testing. Supporting recovery material rather than the primary evidence-preservation objective. |
| `CT-A08-M32-L05` — Restoring Information Safely | Containment before recovery, trusted restoration environment/source, prioritisation, credential/key protection, validation, permissions, monitoring and recovery records. Supporting recovery material. |
| `CT-A08-M32-L06` — Learning from Incidents and Preventing Recurrence | Evidence-led timeline, facts versus assumptions, contributing conditions, corrective actions, ownership, effectiveness checks and responsible sharing of lessons. |

## Content comparison and practical decisions

- **Evidence capture:** M32 L01–L02 go beyond the source page's short checklist by explaining why originals, context, sender identifiers, timestamps, transaction references and source/provenance matter. They caution against clicking suspicious links or opening attachments merely to collect evidence.
- **Payments and Nigerian relevance:** M32 L02 explicitly covers bank, card, mobile-money and POS records and tests the case where a buyer supplies a transfer screenshot but the trader's own account shows no credit. The safe decision is to verify the actual account/transaction record and retain the relevant official reference, not release goods based on a screenshot. This supports Nigerian retail and payment contexts.
- **Privacy and secret handling:** The inspected lesson material and checks distinguish useful evidence from authentication secrets. OTPs, PINs, passwords and recovery secrets must not be included in evidence bundles or disclosed to supposed support staff. Redaction belongs on a separate sharing copy; retain the original securely.
- **Reporting route:** M32 L03 directs users to the bank/payment provider, mobile network operator, account provider, workplace or appropriate authority according to the incident. It says to use independently verified channels, not a phone number or link supplied by the suspicious message. It also teaches prompt first reporting rather than waiting to collect every possible detail.
- **Factual and fair reporting:** M32 L01 and L06 distinguish direct observations from reported information and hypotheses. A phone number, display name or IP address is not proof of a person's identity. Learners are not encouraged to investigate, hack, threaten or publicly accuse a suspected person.
- **Case tracking:** M32 L03 covers case references, response records and documented follow-up. It avoids promising reimbursement, reversal or identification of a suspect.
- **Immediate safety boundary:** Evidence collection must never delay stopping active harm. M29 contains the incident triage and containment sequence; M30/M31 provide account and financial protection. A learner should promptly contact the relevant provider if money or account access is actively at risk, then preserve remaining evidence. Do not continue engaging an attacker to obtain more material.
- **Recovery boundary:** M32 L04–L05 support backup and restoration but should not distract from the page's primary evidence/reporting objective. Do not wipe/reset a potentially compromised device before considering whether evidence must be preserved or specialist/provider guidance is needed.

## Disposition

**Covered by existing Academy content — map; no new lesson and no runtime change recommended.** M32 L01–L03 directly cover the page's evidence, preservation and reporting objective. M29–M31 and M21 provide the necessary incident-specific containment and escalation boundaries. The inspected M32 lessons have substantial detail (approximately 24 minutes each in their current estimates and roughly 9–10 content sections per lesson); a later concise editorial pass should remove repeated explanations while retaining the distinct evidence, privacy, reporting and recovery decisions. Do not add material simply to duplicate the existing coverage.

## Audit limits

- This is a source-to-content audit, not an end-to-end UI test of lesson navigation, reporting links or provider integrations.
- The source's `/verify/evidence-preservation` and `/emergency` routes were recorded but not runtime-tested here.
- No database scenario records were individually inspected or asserted to correspond one-to-one with all 12 source slugs.
- No production database mutation, paid API call or production deployment was performed.
