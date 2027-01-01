# General Learning Center Page 21 Audit — First Response When Something Goes Wrong

**Source page:** `first-response-when-something-goes-wrong` (Page 21)  
**Learning path:** Incidents  
**Source area:** Incident Response & Recovery  
**Knowledge article:** `incident-first-response` — What To Do When Something Goes Wrong  
**Primary Academy destination:** Module 29 — First Response to a Security Incident (`CT-A08-M29-L01` through `L06`).  
**Supporting destinations:** Module 30 — Account and Device Compromise; Module 31 — Financial Incident Response; Module 32 — Evidence, Reporting and Recovery; and Module 21 for lost-device containment.

## Source objective

When an account, device, payment or credential may be compromised, prevent further damage first. Stop unsafe activity, secure affected accounts or payment channels, preserve useful evidence, contact the affected service through an independently verified official channel, and proceed to legitimate recovery. Do not follow recovery instructions or contact details supplied by the suspected attacker.

The source lists 20 practice scenario slugs:
- `incident-breach`
- `incident-password-exposed`
- `bank-call-otp`
- `incident-lost-phone`
- `incident-whatsapp-takeover`
- `email-compromise-first-step`
- `malware-after-install`
- `incident-money-scammer`
- `incident-wrong-recipient`
- `incident-debited-failed-transaction`
- `incident-suspicious-link-only`
- `incident-zero-wallet-balance`
- `incident-crypto-stolen-response`
- `crypto-recovery`
- `account-recovery-scam`
- `data-breach-password`
- `password-reset-surprise`
- `whatsapp-payment-evidence`
- `suspicious-bank-transfer`
- `leaked-password-alert`

These are source curriculum practice references. This audit maps their learning objectives to existing Academy material; it does not claim that every slug was individually verified as a published simulation database row.

## Academy resolver and lesson comparison

The six M29 records are distinct top-level entries in `INCIDENT_RESPONSE_LESSON_CONTENT`. The registry is imported and included in the `getAcademyLessonContent` lookup chain in `lib/academy/index.ts`. Each inspected M29 record contains four knowledge-check questions (24 total).

| Academy lesson | Verified coverage | Knowledge-check decision |
|---|---|---|
| M29 L01 — Understanding Cybersecurity Incidents | What an incident is; security impact; incident versus ordinary fault or vulnerability; response lifecycle; priority, roles, escalation and preparation; factual communication. | Recognise a real incident, assess its security impact and separate observations from assumptions. |
| M29 L02 — Recognising Signs of a Security Incident | Account, device, financial, identity, SIM, social-engineering and service warning signs; alert verification; correlating evidence; proportionate response. | Verify suspicious alerts rather than reacting to them blindly; respond when account activity or outgoing messages indicate compromise. |
| M29 L03 — Assessing Immediate Security Risks | Scope, urgency, severity versus priority, dependencies, confidence and evidence; people, privacy and operational impact; action selection and communication. | Prioritise urgent harm reduction and independently verify unexpected supplier payment changes. |
| M29 L04 — Containing an Active Security Incident | Safe containment boundaries; account, financial, crypto, malware/ransomware and data incidents; coordination and recording actions. | Contain without destroying evidence or taking unsafe action on critical systems outside one's authority. |
| M29 L05 — What to Do Before Attempting Recovery | Recovery readiness; evidence preservation; backup integrity; account and access recovery; self-custody wallet care; controlled restoration and monitoring. | Check recovery sources before restoring; do not assume an app-password change protects an exposed wallet recovery phrase. |
| M29 L06 — Building a Personal Incident Response Plan | Asset mapping, communication alternatives, short playbooks, evidence notes, secure plan storage, family/work responsibilities and practice. | Make a usable plan, store recovery materials safely and keep trusted provider contacts available independently. |

## Supporting coverage and boundaries

- **Account and device compromise (M30):** account warning signs, email/social takeover, lost or compromised devices, session and access security, recovery and post-recovery hardening. The source scenarios involving exposed passwords, email, WhatsApp, lost phones and suspicious links map here as well as to M29's general triage.
- **Financial incidents (M31):** unauthorised debits/transfers, fraudulent invoices, card/POS disputes, protecting remaining funds, official bank contact, complaint references and factual incident timelines. This supplies the financial-specific actions for bank-call OTP, suspicious transfer, failed debit, wrong recipient and money-scammer cases.
- **Evidence and reporting (M32):** preserve original messages, email, URLs, phone numbers, transaction references and timestamps; document provenance and context; protect secrets and privacy; report through appropriate official routes. M32 is the detailed evidence destination, not a reason to overload M29 with forensic procedure.
- **Lost devices (M21):** device-level loss response and remote lock/erase guidance; M30 handles the accounts and sessions accessible from the device.
- **Crypto incidents:** M25/M26 address transaction evidence and network status; M29/M30 cover incident containment and wallet compromise; M31 and M32 support financial reporting and evidence as applicable.

## Coverage findings and safety details

- The source's first-response sequence—stop unsafe activity, preserve useful evidence, secure affected access/payment channels, report through trusted channels, verify what happened, recover safely and escalate where necessary—is represented across M29 and its specialist supporting modules. Do not create a second generic incident-response module.
- Containment must be proportionate. Preserve evidence where possible, but do not let evidence collection delay urgent safety or account/payment containment. Do not wipe or reset an affected device reflexively.
- Official contact routes must be obtained independently from the provider's known website, application or published number. Never use a callback number, link or recovery agent supplied by the suspected attacker.
- Financial response includes securing remaining funds and refusing instructions to move money to a caller's supposed “safe account”. Do not share OTPs, PINs, passwords, private keys or recovery phrases to reverse a payment.
- A delayed, pending or failed-looking transaction is not a reason to send a duplicate payment. Establish the original transaction status with the relevant institution first.
- A security incident report is not a guarantee of a refund or reversal. Preserve references, communicate factually and follow the provider's complaint and escalation process.
- Nigerian contexts are present in Academy scenarios, including an unauthorised debit, a supplier invoice redirection and POS/card discrepancies. These should remain practical and locally recognisable.

## Disposition

**Covered by existing Academy lessons; no new lesson and no runtime code change.**

M29 provides the general response framework. M30, M31 and M32 provide the account/device, financial and evidence/reporting actions that should not be collapsed into one oversized generic lesson. The source objective is therefore met by a deliberate cross-module mapping.

M29 lessons are estimated at 23–24 minutes, and M31 lessons at 24 minutes. A later editorial pass should look for repeated definitions and generic warnings across M29–M32, while retaining the different actions required for account compromise, device loss, unauthorised banking activity, crypto loss and evidence preservation.

The internal `contentStatus` values do not determine learner availability; existing Academy lessons are already live and active. This audit makes no learner-access or publication-status change.

## Verification scope and limitations

Inspected the exact Page 21 curriculum block and its 20 source scenario references, the incident-response source crosswalk, all six M29 records, all six M31 records, the M32 evidence/reporting registry structure, and the Academy resolver/export/import chain. M29 and M31 knowledge-check prompts were compared at source-code level. This was not an end-to-end learner UI test, a live banking/payment test, or a published simulation database audit for each scenario slug.

- Branch: `feature/cybakong-ai-gateway`
- No production database mutation.
- No production deployment.
