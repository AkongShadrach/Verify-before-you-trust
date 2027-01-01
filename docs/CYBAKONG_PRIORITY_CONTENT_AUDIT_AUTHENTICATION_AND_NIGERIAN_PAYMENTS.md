# CybaKong Academy — First-Pass Source-to-Lesson Content Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Six priority Knowledge Center articles compared with the existing Academy lesson curriculum and content files.  
**Status:** Initial content-level crosswalk. This is not a complete audit of all 109 Knowledge Center articles or all 24 general learning pages.

## Why these six were audited first

They cover authentication, OTP/PIN protection, Nigerian POS use, payment confirmation, payment fraud and transfers. These are high-value everyday and financial-safety topics, and the existing Academy already has dedicated modules in these areas.

## Crosswalk

| Knowledge Center source | Existing Academy destination | Disposition | First-pass finding |
|---|---|---|---|
| `mfa-explained` — MFA: What Does It Mean? | Module 04 `strong-authentication-and-mfa`; `CT-A02-M04-L01`–`L06` | **Expand existing lessons** | Strong subject overlap: factors, authenticator apps, SMS codes, security keys, passkeys, MFA fatigue and unexpected prompts are already represented in Academy lesson titles/content. The Academy content should be checked and enriched with clear Nigerian bank/fintech/mobile-money examples and a careful distinction between login MFA, transaction OTPs and transaction PINs. |
| `protect-otp-and-pins` — Never Share Authentication Secrets | Primarily `CT-A02-M04-L04`; supporting `L01`, `L03`, `L05`, `L06`; also relevant to Module 10 banking scams and Module 20 SIM security | **Expand/map to existing lessons** | The source covers passwords, ATM/card PINs, mobile-banking PINs, OTPs, verification codes, authenticator codes, recovery codes, wallet recovery phrases and social-engineering requests. Keep the core credential-handling lesson in M04; cross-reference banking and SIM-specific consequences in M10/M20 rather than duplicating the whole topic. |
| `pos-safety-nigeria` — POS Transaction Safety in Nigeria | Module 09 `pos-transaction-safety-in-nigeria`; `CT-A03-M09-L01`–`L06` | **Covered; targeted expansion only if detailed review finds gaps** | Strong overlap is confirmed. Both source and Academy cover amount verification, the extra-zero pattern, transaction type, operator trust, receipts/evidence and failed/pending/reversed outcomes. Academy already has a six-lesson Nigeria-specific module. Do not create another POS lesson or module. Compare the full source against each destination lesson and add only omitted practical detail. |
| `payment-confirmation-explained` — Payment Confirmation: Verify the Transaction Before You Treat It as Complete | Module 08 `payment-confirmation-and-evidence`; `CT-A03-M08-L01`–`L06` | **Covered / map; expand only for source-specific omissions** | Strong overlap is confirmed. The Academy already teaches sender claims versus receiving-side confirmation, trusted starting points, premature release of goods/services, pending/failed/reversed states, preserving evidence and disputed payments. Map the source to the exact relevant lesson IDs; avoid creating a duplicate payment-confirmation module. |
| `payment-fraud` — Payment Fraud: Stop When the Details Change | Module 10 `banking-transfer-and-marketplace-scams`, especially `CT-A03-M10-L04`; Module 37 `business-payment-security` for organisational supplier controls | **Covered for consumer scenarios; split/map business controls separately** | The source's central rule—treat changed payment details as a new claim and verify through an independent pre-existing channel—is already reflected in M10 L04. Business invoice, supplier and approval controls belong in M37. Do not collapse the consumer and business learning objectives into one lesson. |
| `transfer-scams-explained` — Transfer Scams: Verify Who Is Really Asking You to Send Money | Module 10, especially `CT-A03-M10-L02`; Module 31 for response after a suspected financial incident | **Covered / map** | Existing M10 L02 explicitly addresses transfer requests, requester identity and independent verification. M31 is the post-incident destination. The short source article is supporting material, not a reason to create a standalone lesson. |

## Existing Academy lesson titles verified

### Module 04 — Strong Authentication and MFA

- `CT-A02-M04-L01` — Understanding Strong Authentication
- `CT-A02-M04-L02` — How Multi-Factor Authentication Works
- `CT-A02-M04-L03` — Authenticator Apps, SMS Codes and Security Keys
- `CT-A02-M04-L04` — Protect OTPs, PINs and Authentication Secrets
- `CT-A02-M04-L05` — Recognising MFA Fatigue and Approval Scams
- `CT-A02-M04-L06` — Responding to Unexpected MFA Prompts

### Module 09 — POS Transaction Safety in Nigeria

- `CT-A03-M09-L01` — Check the POS Amount Before Approving
- `CT-A03-M09-L02` — Confirm the Amount Displayed on the Terminal
- `CT-A03-M09-L03` — Understand POS Receipts and Transaction Evidence
- `CT-A03-M09-L04` — Failed, Pending and Reversed POS Transactions
- `CT-A03-M09-L05` — The ₦1,000 to ₦10,000 POS Manipulation Scam
- `CT-A03-M09-L06` — Protect Yourself When Using POS Agents and Merchants

### Module 10 — Banking, Transfer and Marketplace Scams

- `CT-A03-M10-L01` — Banking Scams: Protect the Account, Not the Caller
- `CT-A03-M10-L02` — Transfer Scams: Verify Who Is Asking You to Send Money
- `CT-A03-M10-L03` — Marketplace Payments: Verify Inside the Transaction
- `CT-A03-M10-L04` — Payment Fraud: Stop When the Details Change
- `CT-A03-M10-L05` — Marketplace Buyer and Seller Deception
- `CT-A03-M10-L06` — Recognising Suspicious Banking and Marketplace Requests

### Module 08 — Payment Confirmation and Evidence

- `CT-A03-M08-L01` — Common Forms of Payment Evidence
- `CT-A03-M08-L02` — Trusted Starting Points
- `CT-A03-M08-L03` — Examples of Value That Should Not Be Released Prematurely
- `CT-A03-M08-L04` — Possible Reasons a Transaction Remains Pending
- `CT-A03-M08-L05` — Payment Evidence You May Need to Preserve
- `CT-A03-M08-L06` — Examples of Payment Problems

## Nigeria/Africa expansion checklist

The first-pass comparison suggests that the existing curriculum already has the correct structural homes. During the detailed lesson edits, review whether the following are explained accurately and practically:

- Difference between bank-login MFA, transaction OTPs, ATM/card PINs and mobile-banking PINs.
- Why an OTP must not be disclosed to a caller or support agent, even when the caller knows account details.
- SIM replacement, SIM swap and number-porting risks for accounts that rely on SMS or phone-number recovery.
- USSD safety: use only the bank's verified official USSD channel and do not disclose PINs or OTPs to another person; verify current provider-specific instructions before naming a code.
- Bank app, USSD, POS, transfer and fintech/mobile-money scenarios, without assuming all providers use the same processes.
- Receiving-side confirmation of transfers, including pending, failed and reversed states.
- Independent verification of changed beneficiary details, using a previously verified contact method.
- Practical response after suspected unauthorised transfers: contact the relevant provider promptly through its official channel, preserve records and follow the provider's incident process.

## Important distinction

The presence of a keyword in a lesson file is not proof of adequate teaching. The audit must assess the complete learning objective, explanatory blocks, scenarios, response steps and knowledge-check explanations. This document records the strongest initial mappings and prevents unnecessary duplicate lessons; it does not certify the six sources as fully reconciled.

## Next audit batch

Continue with account recovery, active sessions, connected applications, security notifications, SIM/mobile security, phishing/fake support, identity documents, device/app safety, crypto and incident-response sources. Then audit the remaining business articles with an explicit public-learner versus business-audience decision.
