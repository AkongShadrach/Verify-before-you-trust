# CybaKong Academy — Incident Response and Recovery Source Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Six Knowledge Center sources compared with existing Academy modules 21 and 29–32.  
**Status:** Initial content-level crosswalk.

## Crosswalk

| Knowledge Center source | Existing Academy destination | Disposition | Finding |
|---|---|---|---|
| `incident-first-response` — What To Do When Something Goes Wrong | Module 29 `first-response-to-a-security-incident`; supporting M30, M31 and M32 | **Covered / map** | Academy M29 has a dedicated first-response sequence and related incident scenarios. The source's STOP → PRESERVE → SECURE → REPORT → VERIFY → RECOVER → ESCALATE sequence should be compared with the exact lesson blocks and retained as a clear learner framework if it is not already explicit. Do not create a second generic first-response module. |
| `account-compromise-explained` — Account Compromise | Module 30 `account-and-device-compromise`; supporting M05 and M06 | **Covered / map; targeted expansion if needed** | Academy M30 covers warning signs, unauthorised access, recovery, sessions, connected access and post-recovery security. Source gives a concise response checklist and reinforces use of trusted devices and official channels. Map it to M30 and link recovery/session-specific details to M05/M06. |
| `financial-scam-response-explained` — Financial Scam Response | Module 31 `financial-incident-response`; supporting M10 and M32 | **Expand existing lessons if needed** | Academy M31 already covers unauthorised bank transactions, fraudulent transfers, card/POS fraud, protecting remaining funds and documenting incidents. The source adds a strong anti-recovery-scam warning and a clear reminder not to send additional money. Ensure those points appear in the appropriate M31 lessons. |
| `evidence-preservation-explained` — Evidence Preservation | Module 32 `evidence-reporting-and-recovery`; supporting M29–M31 | **Covered / map** | Academy M32 is dedicated to evidence, records, reporting, escalation and recovery. The source's important caveat is that preservation must not delay immediate containment or require continued interaction with an attacker. Keep this caveat explicit. |
| `lost-device-response-explained` — Lost or Stolen Device Response | Module 21 `lost-stolen-and-shared-devices`; Module 30 for account compromise; Module 20 where SIM risk applies | **Split/map** | Device-level containment and remote lock belong in M21; securing accounts and terminating sessions belong in M30; mobile-number/SIM consequences belong in M20. The source is short-form support content, not a new lesson. |
| `reporting-escalation-explained` — Reporting & Escalation | Module 29 and Module 32; Module 31 for financial incidents; Module 30 for account compromise | **Split/map** | Reporting and escalation are context-dependent. Teach general triage in M29, evidence and reporting records in M32, financial provider contact in M31, and account recovery in M30. Keep the anti-fake-support warning linked to M15. |

## Exact Academy destinations

### Module 29 — First Response to a Security Incident

- `CT-A08-M29-L01` — Understanding Cybersecurity Incidents
- `CT-A08-M29-L02` — Recognising Signs of a Security Incident
- `CT-A08-M29-L03` — Assessing Immediate Security Risks
- `CT-A08-M29-L04` — Containing an Active Security Incident
- `CT-A08-M29-L05` — What to Do Before Attempting Recovery
- `CT-A08-M29-L06` — Building a Personal Incident Response Plan

### Module 30 — Account and Device Compromise

- `CT-A08-M30-L01` — Understanding Account Compromise
- `CT-A08-M30-L02` — Identifying Unauthorised Account Access
- `CT-A08-M30-L03` — Responding to a Compromised Email or Social Account
- `CT-A08-M30-L04` — Responding to a Lost or Compromised Device
- `CT-A08-M30-L05` — Understanding Account Data Recovery
- `CT-A08-M30-L06` — Securing Accounts After Recovery

### Module 31 — Financial Incident Response

- `CT-A08-M31-L01` — Understanding Financial Security Incidents
- `CT-A08-M31-L02` — Responding to Unauthorised Bank Transactions
- `CT-A08-M31-L03` — Reporting Fraudulent Transfers to Financial Institutions
- `CT-A08-M31-L04` — Responding to Card and POS Fraud
- `CT-A08-M31-L05` — Protecting Remaining Funds After Suspected Fraud
- `CT-A08-M31-L06` — Documenting Financial Incidents and Following Up

### Module 32 — Evidence, Reporting and Recovery

- `CT-A08-M32-L01` — Understanding Digital Evidence
- `CT-A08-M32-L02` — Preserving Screenshots, Messages and Transaction Records
- `CT-A08-M32-L03` — Understanding Incident Reporting and Escalation
- `CT-A08-M32-L04` — Understanding Backups and Data Recovery
- `CT-A08-M32-L05` — Restoring Information Safely
- `CT-A08-M32-L06` — Learning from Incidents and Preventing Recurrence

## Nigeria/Africa adaptation checks

- For suspected fraudulent bank transfers, teach prompt contact with the relevant bank/payment provider using its independently verified official channel. Do not promise reversal or recovery.
- Preserve transaction references, account statements, messages, phone numbers, dates and times without sharing secrets publicly.
- Distinguish bank transfer disputes, POS reversals, card disputes, mobile-money issues and crypto transfers; the response route differs by provider and payment rail.
- Include SIM and mobile-network escalation where a lost phone or number compromise may affect authentication.
- Warn explicitly about second-stage recovery scams targeting people who have already lost money.
- Do not present a generic list of authorities or provider phone numbers as universally current. Validate official reporting routes before adding them to learner content.
- Preserve the evidence caveat: stop the harmful action first; do not keep interacting with an attacker merely to collect evidence.

## Audit boundary

These six sources have clear existing Academy destinations. No additional generic incident-response module is recommended. The next step is detailed lesson-by-lesson comparison of the source examples, response actions and caveats with the exact Academy blocks and knowledge checks.
