# CybaKong Knowledge Center Audit — Recruitment Scams and Crypto Transaction/Recovery Checks

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Sources:** Four published records inspected from production `public.knowledge_articles` using read-only SQL.  
**Disposition:** All four are covered by existing Academy lessons; map only. No new lesson or runtime expansion is justified.

## Source-to-Academy findings

| Published source slug | Primary Academy destination | Supporting destinations | Disposition |
|---|---|---|---|
| `recruitment-scams` | `CT-A05-M16-L02` — Recruitment Scams | M16 L01/L06; M12 L01–L05; M04 L04; M07/M10 payment verification; M18/M19 software safety; M32 evidence/reporting | Covered — map only |
| `wrong-crypto-amount-explained` | `CT-A07-M25-L03` — Verifying Transaction Amounts | M25 L01/L02/L06; M28 L01/L05 | Covered — map only |
| `crypto-phishing` | `CT-A07-M28-L02` — Recognising Crypto Phishing Attacks | M28 L04/L05; M23 browsing; M24 recovery phrases | Covered — map only |
| `crypto-recovery-scams` | `CT-A07-M28-L03` — Understanding Cryptocurrency Recovery Scams | M28 L04/L06; M24 L05/L06; M32 evidence/reporting | Covered — map only |

## Source-body comparison

### Recruitment scams — `recruitment-scams` (20,588 characters)

The published article covers fake vacancies, impersonated employers and recruiters, genuine companies with unauthorised recruiters, interview/registration/processing/training fees, personal-account payments, fake agencies and appointment letters, urgent offers, unusually attractive salaries, malicious application links/apps, identity-document requests, authentication-secret boundaries, independent verification of employer/role/person/request, and response after payment or disclosure.

M16 L02 is a dedicated recruitment-scam lesson. Its structured content covers recruitment deception, starting verification with the employer rather than the message, evaluating recruitment costs, protecting identity documents and employment records, overseas recruitment and response after payment or disclosure. It includes practical scenarios (including a remote-work equipment payment and a recruitment payment request) and four knowledge-check questions. M16 L01/L06 supply the shared opportunity-verification framework. M12, M04, M07/M10, M18/M19 and M32 support identity, authentication, payment, software and evidence decisions.

The article is longer and contains many repeated examples of the same verification principle. Its additional examples do not establish a separate learning objective. A separate lesson or bulk expansion would duplicate M16 L02; use the article as a reference source and preserve the Academy lesson's concise sequence.

### Wrong crypto amount — `wrong-crypto-amount-explained` (1,556 characters)

The source focuses on verifying the asset, decimal amount, network fee and final transaction screen before signing; resisting pressure; and recognising that confirmed on-chain transactions may not be reversible through ordinary support.

M25 L03 directly teaches asset identification, units and decimal precision, amount fields, transfer-versus-fee distinctions, final summary review, fiat estimates and amount discrepancies. M25 L01/L02/L06 add transaction purpose, destination and incident response; M28 L05 covers wallet prompts, signatures, approvals and transaction details. L03 contains four knowledge-check questions. The source is a concise checklist for an existing, focused learning objective; no lesson addition or expansion is needed.

### Crypto phishing — `crypto-phishing` (302 characters)

The source warns about wallet/exchange/airdrop/support impersonation, unsolicited links, recovery-phrase/private-key theft, independent domain verification and wallet prompts. M28 L02 teaches crypto phishing channels, requested actions, safe link verification, domain reading, wallet-prompt exposure, QR/attachment/mobile links and response after opening a suspicious link. M28 L04/L05 and M24 provide support-impersonation, wallet interaction and recovery-secret context. Four M28 L02 knowledge-check questions were confirmed. The short source is a reference note, not a missing lesson.

### Crypto recovery scams — `crypto-recovery-scams` (356 characters)

The source warns about upfront-fee recovery promises, requests for recovery phrases/private keys or remote access, evidence preservation and official service channels. M28 L03 directly teaches recovery fraud, recovery limits, tracing versus recovery, upfront/staged fees, official channels, evidence and response after payment; M28 L04/L06 and M24 L05/L06 provide supporting fake-support and wallet-containment coverage. Four M28 L03 knowledge-check questions were confirmed. No distinct learning objective is absent.

## Registry and assessment validation

- Reviewed M16 L02, M25 L03, M28 L02 and M28 L03 structured lesson content, with the corresponding scenarios where present.
- Confirmed four question IDs in each primary lesson (16 total).
- Confirmed the relevant M16 opportunity, M25 transaction and M28 crypto registries are exported/imported in `lib/academy/index.ts` and included in the Academy resolver.
- Existing lesson IDs and learner routes remain unchanged.

## Editorial decision

All four sources are **covered — map only**. Keep the recruitment article as a reference for the dedicated M16 L02 lesson rather than copying its many repeated examples into the learner experience. The amount article is already represented by a dedicated transaction-amount lesson. The two short crypto notes map cleanly to the existing M28 phishing and recovery-scam lessons.

**Result:** Four sources reconciled, zero new lessons, zero runtime content changes. No production database mutation, paid API call or production deployment.
