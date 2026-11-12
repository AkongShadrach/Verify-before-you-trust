# Global Formal Assessment Canonical and Provenance Crosswalk

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Scope:** Academy Modules 01–40; 960 source questions  
**Status:** Phase 1 exact-ID crosswalk; editorial candidate register, not formal-bank publication

## 1. Purpose and rules

This register consolidates source-to-canonical mappings recorded in the 40 module review documents. It prevents duplicate assessment items, circular merge references, dangling source IDs and loss of Academy provenance.

**Exact-ID checkpoint:** 147 source-to-canonical mappings are currently explicit. A graph check found 147 unique source IDs, no source mapped to multiple destinations, no cycles and no unflattened chains. This result covers the explicit-ID subset only; module-named destinations listed in Section 4 remain open.

- Every merged source ID must resolve to one final retained or revised canonical assessment copy.
- Preserve every merged Academy source ID as provenance; do not delete or modify Academy lesson questions.
- If a destination is itself merged, follow the chain to its terminal canonical.
- A destination marked **Revise** remains a candidate canonical only after its independent formal-bank rewrite is completed.
- A merge recommendation is not formal approval or publication.
- The source manifest confirms all 960 IDs exist, but does not by itself prove every merge target is editorially suitable.

## 2. Exact source-ID mappings

| Merged source ID | Canonical source ID | Mapping basis |
|---|---|---|
| CT-A01-M02-L01-Q02 | CT-A05-M15-L01-Q01 | Caller claiming to be bank security and requesting an OTP |
| CT-A01-M02-L03-Q02 | CT-A01-M02-L01-Q03 | Duplicate family-emergency/secrecy scenario |
| CT-A01-M02-L03-Q03 | CT-A05-M17-L01-Q03 | Sextortion/extortion threat and safe response |
| CT-A01-M02-L04-Q01 | CT-A05-M15-L04-Q03 | Executive impersonation and urgent payment-change control |
| CT-A01-M02-L04-Q02 | CT-A05-M15-L01-Q01 | Caller knowledge of transaction details does not authenticate caller |
| CT-A01-M02-L04-Q03 | CT-A05-M15-L05-Q01 | Suspicious message supplies its own verification number |
| CT-A01-M02-L04-Q04 | CT-A02-M04-L01-Q01 | Authentication versus authorisation |
| CT-A01-M02-L05-Q03 | CT-A07-M28-L02-Q03 | Crypto claim page asks for recovery phrase |
| CT-A01-M02-L06-Q03 | CT-A05-M15-L03-Q04 | OTP already disclosed to fake bank support |
| CT-A06-M18-L03-Q01 | CT-A06-M18-L03-Q04 | Duplicate official update-channel instruction |
| CT-A06-M18-L03-Q03 | CT-A06-M19-L01-Q04 | Unsolicited APK security patch and protection bypass |
| CT-A06-M18-L04-Q02 | CT-A06-M19-L03-Q04 | Excessive permissions and high-risk accessibility access |
| CT-A06-M18-L04-Q04 | CT-A08-M30-L01-Q04 | Exposed password and session review after suspected malware |
| CT-A06-M18-L05-Q02 | CT-A05-M17-L05-Q01 | Unsolicited remote-control software installation |
| CT-A06-M18-L05-Q03 | CT-A02-M03-L01-Q01 | Password reuse |
| CT-A06-M18-L05-Q04 | CT-A08-M30-L01-Q04 | Combined device/account compromise and persistence review |
| CT-A06-M18-L06-Q01 | CT-A08-M32-L04-Q03 | Backup restore testing |
| CT-A06-M18-L06-Q02 | CT-A06-M21-L05-Q01 | IMEI as a device identifier |
| CT-A06-M19-L01-Q03 | CT-A07-M28-L02-Q04 | Verify wallet download/announcement from a messaging group |
| CT-A06-M19-L02-Q04 | CT-A06-M19-L05-Q01 | Duplicate sideloading-source/definition item |
| CT-A06-M19-L03-Q02 | CT-A04-M13-L03-Q01 | Same calculator permission scenario |
| CT-A06-M19-L03-Q03 | CT-A04-M13-L03-Q04 | Temporary/while-in-use app permission |
| CT-A06-M19-L04-Q01 | CT-A06-M23-L01-Q01 | Independently reach bank website and follow its app listing |
| CT-A06-M19-L04-Q03 | CT-A07-M24-L02-Q02 | Wallet support must not request recovery phrase |
| CT-A06-M19-L05-Q02 | CT-A06-M19-L01-Q04 | Modified APK/security-protection bypass |
| CT-A06-M19-L06-Q02 | CT-A08-M30-L01-Q04 | Password exposure and session review after suspicious app |
| CT-A06-M19-L06-Q03 | CT-A06-M21-L01-Q03 | Factory reset/remote erase can destroy evidence |
| CT-A06-M19-L06-Q04 | CT-A07-M24-L03-Q04 | Exposed wallet recovery phrase means compromise |
| CT-A06-M20-L03-Q02 | CT-A06-M20-L01-Q02 | OTP disclosure |
| CT-A06-M20-L03-Q03 | CT-A06-M20-L01-Q04 | SIM PIN limitation |
| CT-A06-M20-L04-Q04 | CT-A06-M20-L01-Q04 | SIM PIN versus operator-side safeguard |
| CT-A06-M20-L05-Q02 | CT-A06-M20-L01-Q02 | OTP disclosure to support caller |
| CT-A06-M20-L05-Q04 | CT-A06-M20-L02-Q02 | Sudden service loss is not proof of SIM swap |
| CT-A06-M20-L06-Q02 | CT-A06-M20-L04-Q02 | Primary email as recovery hub |
| CT-A06-M22-L02-Q03 | CT-A06-M22-L04-Q03 | VPN limitations and trust model |
| CT-A06-M22-L03-Q02 | CT-A06-M22-L02-Q02 | Unexpected hotspot credential-harvesting portal |
| CT-A06-M23-L03-Q01 | CT-A06-M23-L01-Q01 | Safe navigation to bank website |
| CT-A06-M23-L04-Q04 | CT-A06-M23-L01-Q03 | Unnecessary website permission |
| CT-A07-M24-L03-Q01 | CT-A07-M24-L02-Q02 | Fake support requesting recovery phrase |
| CT-A07-M24-L05-Q01 | CT-A07-M24-L02-Q02 | Unsolicited support recovery-phrase request |
| CT-A07-M24-L06-Q01 | CT-A07-M24-L03-Q04 | Phrase exposure is compromise even if balance is unchanged |
| CT-A07-M25-L04-Q02 | CT-A07-M25-L05-Q03 | Confirmation/finality distinction |
| CT-A07-M25-L04-Q04 | CT-A07-M25-L05-Q02 | Match transaction record to intended payment |
| CT-A07-M26-L03-Q03 | CT-A07-M26-L05-Q03 | RPC setup must not require recovery phrase/private key |
| CT-A07-M27-L01-Q04 | CT-A07-M27-L05-Q01 | Recovery-secret disclosure; flattened to the terminal canonical item |
| CT-A07-M27-L02-Q03 | CT-A07-M27-L02-Q01 | Verify token identity by network and contract |
| CT-A07-M27-L04-Q01 | CT-A07-M27-L01-Q02 | Missing token/balance first-check scenario |
| CT-A07-M27-L05-Q03 | CT-A07-M27-L05-Q01 | Fake recovery/support secret-disclosure scenario |
| CT-A07-M28-L02-Q02 | CT-A06-M22-L04-Q01 | HTTPS/TLS limitation flattened from Module 23 into Module 22 |
| CT-A08-M29-L01-Q03 | CT-A08-M30-L01-Q04 | Unauthorised recovery-number change and account persistence |
| CT-A08-M29-L02-Q04 | CT-A08-M30-L01-Q04 | Account containment and persistent-access review |
| CT-A08-M29-L03-Q01 | CT-A08-M31-L01-Q02 | Active unauthorised debit requires prompt official reporting |
| CT-A08-M30-L02-Q03 | CT-A08-M30-L01-Q04 | Consolidated sessions/recovery/forwarding/connected-app review |
| CT-A08-M30-L06-Q02 | CT-A08-M30-L01-Q04 | Same persistence checklist |
| CT-A08-M31-L03-Q01 | CT-A08-M31-L01-Q02 | Prompt reporting after unauthorised transfer |
| CT-A08-M31-L03-Q03 | CT-A08-M31-L02-Q03 | Transfer recall limitation |
| CT-A08-M32-L03-Q04 | CT-A05-M15-L05-Q01 | Suspicious message supplies its own verification number |
| CT-A09-M34-L01-Q04 | CT-A08-M30-L01-Q04 | Account persistence after mailbox compromise |
| CT-A09-M34-L03-Q01 | CT-A02-M04-L01-Q02 | Authentication factor categories |
| CT-A09-M34-L03-Q02 | CT-A02-M04-L01-Q03 | Unexpected authentication prompt |
| CT-A09-M34-L04-Q02 | CT-A02-M05-L01-Q04 | Backup-code storage |
| CT-A09-M34-L04-Q03 | CT-A05-M15-L03-Q04 | Fake support requesting an authentication secret |
| CT-A09-M34-L06-Q03 | CT-A08-M30-L01-Q04 | Sessions, tokens and delegated permissions after account changes |
| CT-A09-M35-L01-Q02 | CT-A02-M04-L01-Q01 | Authentication versus authorisation |
| CT-A09-M35-L04-Q01 | CT-A09-M36-L04-Q03 | Employee device handover record |
| CT-A09-M35-L05-Q03 | CT-A09-M35-L06-Q02 | Sensitive access approval; L06-Q02 is the fuller manager-plus-resource-owner item |
| CT-A09-M36-L02-Q01 | CT-A09-M36-L01-Q02 | Named employee identity/accountability |
| CT-A09-M36-L03-Q01 | CT-A02-M04-L01-Q02 | Authentication factor categories |
| CT-A09-M36-L03-Q02 | CT-A02-M04-L01-Q03 | Unexpected authentication prompt |
| CT-A09-M36-L03-Q04 | CT-A05-M15-L03-Q04 | Fake IT/support OTP request |
| CT-A09-M36-L05-Q01 | CT-A08-M30-L01-Q04 | Account persistence after disabling email |
| CT-A09-M36-L06-Q03 | CT-A09-M36-L05-Q03 | Business-record transfer/preservation at departure |
| CT-A09-M36-L06-Q04 | CT-A09-M36-L05-Q04 | Final access-removal and successor-ownership check |
| CT-A09-M37-L01-Q02 | CT-A03-M07-L03-Q01 | Changed supplier beneficiary verification |
| CT-A09-M37-L03-Q01 | CT-A03-M07-L03-Q01 | Replacement invoice/new bank details |
| CT-A09-M37-L03-Q03 | CT-A09-M37-L01-Q03 | Three-way match of purchase, delivery and invoice |
| CT-A09-M37-L05-Q01 | CT-A03-M07-L03-Q01 | Fraudulent replacement beneficiary |
| CT-A09-M37-L05-Q04 | CT-A09-M37-L02-Q01 | Separation of payment preparation and approval |
| CT-A09-M37-L06-Q04 | CT-A03-M07-L03-Q01 | Supplier contact, beneficiary validation and approval |
| CT-A09-M38-L01-Q03 | CT-A08-M30-L01-Q04 | Session revocation and persistence after account compromise |
| CT-A09-M38-L02-Q02 | CT-A08-M30-L01-Q04 | Password reset may leave sessions/tokens/forwarding |
| CT-A09-M38-L04-Q04 | CT-A09-M38-L03-Q03 | Incomplete logging and inability to establish export/access |
| CT-A09-M38-L05-Q04 | CT-A08-M30-L01-Q04 | Review sessions, tokens, credentials and connected services |
| CT-A09-M39-L01-Q01 | CT-A08-M32-L04-Q01 | Synchronisation is not an independent backup |
| CT-A09-M39-L01-Q02 | CT-A08-M32-L04-Q04 | RPO definition |
| CT-A09-M39-L01-Q03 | CT-A08-M32-L04-Q04 | RTO definition |
| CT-A09-M39-L01-Q04 | CT-A08-M32-L04-Q03 | Backup restore testing |
| CT-A09-M39-L04-Q03 | CT-A08-M32-L04-Q02 | Select a safe pre-incident ransomware restore point |
| CT-A09-M40-L01-Q03 | CT-A08-M32-L01-Q02 | Hash integrity does not establish authorship or truth |
| CT-A09-M40-L02-Q02 | CT-A08-M32-L03-Q02 | Preserve original timestamps/time zones in incident timelines |
| CT-A09-M40-L03-Q03 | CT-A09-M40-L05-Q02 | Supplier beneficiary-change corrective action |
| CT-A09-M40-L03-Q04 | CT-A09-M40-L05-Q04 | Test corrective action against acceptance criteria |
| CT-A09-M40-L04-Q04 | CT-A09-M40-L05-Q04 | Control-effectiveness testing |

| CT-A01-M01-L01-Q02 | CT-A05-M15-L05-Q01 | Do not use the verification phone number supplied by the suspicious message |
| CT-A01-M01-L01-Q03 | CT-A03-M07-L03-Q01 | Familiar supplier account sends changed bank details |
| CT-A01-M01-L01-Q04 | CT-A06-M22-L04-Q01 | HTTPS does not prove website legitimacy |
| CT-A01-M01-L02-Q02 | CT-A03-M08-L01-Q01 | Sender screenshot is not proof of recipient-side credit |
| CT-A01-M01-L02-Q04 | CT-A05-M14-L02-Q04 | Unusual payment request from a familiar colleague account |
| CT-A01-M01-L03-Q03 | CT-A05-M16-L01-Q02 | Scholarship/grant application fee and independent verification |
| CT-A01-M01-L04-Q01 | CT-A05-M15-L05-Q01 | Second phone number supplied by the same suspicious message |
| CT-A01-M01-L04-Q02 | CT-A03-M07-L03-Q01 | Supplier beneficiary-change callback |
| CT-A01-M01-L04-Q03 | CT-A03-M08-L01-Q01 | Receiving account is authoritative for incoming payment |
| CT-A01-M01-L05-Q01 | CT-A05-M16-L06-Q01 | Genuine foundation logo does not validate a grant offer |
| CT-A01-M01-L05-Q03 | CT-A06-M22-L04-Q01 | HTTPS and bank branding do not prove legitimacy |
| CT-A01-M01-L05-Q04 | CT-A03-M07-L03-Q01 | Supplier invoice with new bank details |
| CT-A01-M01-L06-Q02 | CT-A05-M14-L02-Q04 | Pressure to bypass normal verification |
| CT-A01-M01-L06-Q03 | CT-A03-M08-L05-Q03 | Payment evidence handling and provenance |
| CT-A01-M02-L02-Q02 | CT-A05-M16-L03-Q01 | Grant activation fee and identity-data request |
| CT-A01-M02-L02-Q03 | CT-A03-M07-L03-Q01 | Urgent supplier bank-detail change |
| CT-A01-M02-L02-Q04 | CT-A05-M14-L02-Q04 | Genuine deadline delivered with pressure to bypass verification |
| CT-A01-M02-L03-Q01 | CT-A05-M15-L04-Q01 | Threat of arrest and demand for immediate payment |
| CT-A01-M02-L03-Q04 | CT-A05-M14-L02-Q04 | Fear used to pressure a target into rushed action |
| CT-A01-M02-L05-Q01 | CT-A05-M16-L03-Q01 | Grant fee and countdown |
| CT-A01-M02-L05-Q02 | CT-A05-M16-L01-Q01 | Fake job offer with urgent personal-account onboarding fee |
| CT-A01-M02-L06-Q04 | CT-A05-M14-L02-Q04 | General pressure to bypass normal verification |

| CT-A09-M34-L03-Q03 | CT-A02-M04-L01-Q04 | Business phishing-resistant authentication method selection |
| CT-A09-M34-L04-Q01 | CT-A02-M05-L01-Q02 | Obsolete business recovery phone number |
| CT-A09-M34-L04-Q04 | CT-A02-M05-L06-Q03 | Review recovery ownership when a staff member leaves |
| CT-A09-M34-L05-Q03 | CT-A09-M36-L05-Q04 | Volunteer departure and delegated-access removal |
| CT-A09-M36-L03-Q03 | CT-A02-M04-L01-Q04 | Employee passkey/security-key method selection |
| CT-A09-M36-L04-Q01 | CT-A09-M35-L02-Q01 | Assign access based on approved duties and least privilege |
| CT-A09-M36-L04-Q02 | CT-A09-M34-L05-Q02 | Avoid generic shared employee logins |

| CT-A09-M33-L02-Q04 | CT-A09-M35-L03-Q03 | Remove access when a former employee no longer needs it |
| CT-A09-M33-L03-Q01 | CT-A09-M37-L02-Q01 | One employee must not both change and approve supplier payment details |
| CT-A09-M33-L03-Q04 | CT-A03-M07-L03-Q01 | Independent verification of changed supplier bank details |
| CT-A09-M33-L05-Q02 | CT-A09-M37-L02-Q01 | Separate payment preparation and approval |
| CT-A09-M33-L05-Q04 | CT-A08-M29-L02-Q02 | Verify an unexpected account-security alert through a trusted route |
| CT-A09-M37-L01-Q01 | CT-A03-M07-L06-Q01 | Verify purchase, delivery, amount and beneficiary before payment |
| CT-A09-M37-L03-Q04 | CT-A08-M31-L01-Q02 | Prompt reporting after a suspected fraudulent transfer |
| CT-A09-M37-L04-Q01 | CT-A05-M15-L04-Q03 | Executive impersonation and payment-control bypass |
| CT-A09-M37-L04-Q02 | CT-A05-M15-L04-Q03 | Independently verify an unusual director transfer request |
| CT-A09-M37-L04-Q04 | CT-A05-M15-L04-Q03 | Seniority does not exempt payment requests from controls |
| CT-A09-M37-L05-Q02 | CT-A05-M15-L05-Q01 | Do not use a phone number supplied with a bank-change request |
| CT-A09-M37-L06-Q02 | CT-A05-M15-L04-Q03 | Director request outside approved payment workflow |

| CT-A09-M38-L01-Q01 | CT-A08-M29-L01-Q01 | Business event reporting and incident identification |
| CT-A09-M38-L01-Q02 | CT-A08-M29-L01-Q04 | Initial triage separates observed facts from assumptions |
| CT-A09-M38-L01-Q04 | CT-A08-M32-L02-Q01 | Preserve original messages and evidence records |
| CT-A09-M38-L03-Q02 | CT-A08-M32-L01-Q02 | Original logs and collection provenance support evidence integrity |
| CT-A09-M38-L05-Q01 | CT-A06-M21-L01-Q01 | Missing encrypted laptop still requires lost-device response |
| CT-A09-M38-L05-Q03 | CT-A08-M29-L04-Q03 | Avoid immediate wipe/reboot of suspected infected device |
| CT-A09-M38-L06-Q01 | CT-A08-M31-L01-Q02 | Prompt reporting of an unauthorised business debit |
| CT-A09-M38-L06-Q02 | CT-A08-M31-L05-Q01 | Refuse safe-account transfer instructions from an unverified caller |
| CT-A09-M38-L06-Q03 | CT-A08-M31-L06-Q02 | Preserve original receipts and messages in financial incident |
| CT-A09-M39-L04-Q01 | CT-A08-M29-L05-Q02 | Do not restore before attacker access is contained |
| CT-A09-M39-L04-Q04 | CT-A08-M29-L05-Q02 | Safe ransomware restoration sequence |
| CT-A09-M40-L01-Q04 | CT-A08-M29-L04-Q01 | Containment purpose and evidence-aware response |
| CT-A09-M40-L06-Q01 | CT-A08-M32-L04-Q03 | Backup usability evidenced by restore testing; flattened to the terminal Module 32 canonical |

| CT-A09-M33-L02-Q04 | CT-A09-M35-L03-Q03 | Remove access when a former employee no longer needs it |
| CT-A09-M33-L03-Q01 | CT-A09-M37-L02-Q01 | One employee must not both change and approve supplier payment details |
| CT-A09-M33-L03-Q04 | CT-A03-M07-L03-Q01 | Independent verification of changed supplier bank details |
| CT-A09-M33-L05-Q02 | CT-A09-M37-L02-Q01 | Separate payment preparation and approval |
| CT-A09-M33-L05-Q04 | CT-A08-M29-L02-Q02 | Verify an unexpected account-security alert through a trusted route |
| CT-A09-M37-L01-Q01 | CT-A03-M07-L06-Q01 | Verify purchase, delivery, amount and beneficiary before payment |
| CT-A09-M37-L03-Q04 | CT-A08-M31-L01-Q02 | Prompt reporting after a suspected fraudulent transfer |
| CT-A09-M37-L04-Q01 | CT-A05-M15-L04-Q03 | Executive impersonation and payment-control bypass |
| CT-A09-M37-L04-Q02 | CT-A05-M15-L04-Q03 | Independently verify an unusual director transfer request |
| CT-A09-M37-L04-Q04 | CT-A05-M15-L04-Q03 | Seniority does not exempt payment requests from controls |
| CT-A09-M37-L05-Q02 | CT-A05-M15-L05-Q01 | Do not use a phone number supplied with a bank-change request |
| CT-A09-M37-L06-Q02 | CT-A05-M15-L04-Q03 | Director request outside approved payment workflow |
| CT-A09-M38-L01-Q01 | CT-A08-M29-L01-Q01 | Business event reporting and incident identification |
| CT-A09-M38-L01-Q02 | CT-A08-M29-L01-Q04 | Initial triage separates observed facts from assumptions |
| CT-A09-M38-L01-Q04 | CT-A08-M32-L02-Q01 | Preserve original messages and evidence records |
| CT-A09-M38-L03-Q02 | CT-A08-M32-L01-Q02 | Original logs and collection provenance support evidence integrity |
| CT-A09-M38-L05-Q01 | CT-A06-M21-L01-Q01 | Missing encrypted laptop still requires lost-device response |
| CT-A09-M38-L05-Q03 | CT-A08-M29-L04-Q03 | Avoid immediate wipe/reboot of suspected infected device |
| CT-A09-M38-L06-Q01 | CT-A08-M31-L01-Q02 | Prompt reporting of an unauthorised business debit |
| CT-A09-M38-L06-Q02 | CT-A08-M31-L05-Q01 | Refuse safe-account transfer instructions from an unverified caller |
| CT-A09-M38-L06-Q03 | CT-A08-M31-L06-Q02 | Preserve original receipts and messages in financial incident |
| CT-A09-M39-L04-Q01 | CT-A08-M29-L05-Q02 | Do not restore before attacker access is contained |
| CT-A09-M39-L04-Q04 | CT-A08-M29-L05-Q02 | Safe ransomware restoration sequence |
| CT-A09-M40-L01-Q04 | CT-A08-M29-L04-Q01 | Containment purpose and evidence-aware response |
| CT-A09-M40-L06-Q01 | CT-A08-M32-L04-Q03 | Backup usability evidenced by restore testing; terminal Module 32 canonical |

## 3. Canonical chains flattened or corrected

| Chain / conflict | Final resolution |
|---|---|
| Module 40 backup-test chain | `CT-A09-M40-L06-Q01` maps directly to terminal `CT-A08-M32-L04-Q03`; Module 39's corresponding source already maps to the same terminal backup-test item. |
| Module 27 recovery-secret chain | Both `CT-A07-M27-L01-Q04` and `CT-A07-M27-L05-Q03` map directly to terminal canonical `CT-A07-M27-L05-Q01`; no intermediate canonical is published separately. |
| Module 23 HTTPS chain | Module 23 TLS/HTTPS items already merge into Module 22. Module 28's HTTPS source `CT-A07-M28-L02-Q02` now maps directly to `CT-A06-M22-L04-Q01`. |
| Module 35 sensitive-access cycle | Earlier docs incorrectly mapped L05-Q03 to L06-Q02 and L06-Q02 back to L05-Q03. Corrected: L06-Q02 is the canonical manager-plus-resource-owner decision; L05-Q03 merges into it. |
| Module 20 primary-email cycle | Corrected: L04-Q02 is the canonical linked-account recovery-hub question; L06-Q02 merges into L04-Q02. |
| Module 02 family-emergency self-reference | L01-Q03 is the canonical family-emergency/secrecy question; L03-Q02 merges into L01-Q03. |
| Module 29 provisional destinations | L01-Q03 and L02-Q04 map to Module 30 L01-Q04; L03-Q01 maps to Module 31 L01-Q02. |
| Module 19 APK permission loop | L01-Q04 is the canonical disable-protection/unknown-package item; L05-Q02 merges into it. Module 18's APK-patch variant points to this Module 19 canonical. |
| Module 19 calculator permission overlap | L03-Q02 maps to the exact Module 13 calculator permission item `CT-A04-M13-L03-Q01`. |

## 4. Module-level destinations still needing exact-ID normalization

Some review tables name a destination module or competency but do not identify its exact canonical question ID. These must not be silently treated as resolved. The next crosswalk pass must normalise:

- **Module 01:** the principal payment, phishing, opportunity and HTTPS destinations now have exact IDs. Remaining lesson-relative source dispositions and revised candidates still need terminal-status checks.
- **Module 02:** exact IDs are now recorded for family emergency, sextortion, authority threats, caller impersonation, contact-number verification, authentication/authorisation, crypto claim, grant/job fees, supplier-beneficiary changes and OTP response. The composite grant/OTP rewrite remains a distinct revision candidate rather than a merge.
- **Modules 03–06:** within-module near-duplicate recommendations and cross-module recovery/session destinations described by competency rather than one final source ID.
- **Modules 07–17:** lesson-relative references (for example `L03-Q01`) must be normalised to full `CT-Axx-Mxx-Lxx-Qxx` IDs.
- **Module 18:** exact IDs are recorded for Module 19 app permissions, Module 30 account compromise, Module 32 backup testing, Module 17 remote support, Module 03 password reuse and Module 21 IMEI. Lock-screen preview/privacy remains a module-named destination needing exact-ID confirmation.
- **Modules 26–28:** module-named destinations to Modules 25, 24, 17, 15 and 27 must be flattened to terminal IDs.
- **Modules 29–40:** remaining module-named targets include Modules 07, 08, 09, 15, 21, 24, 29, 31, 32 and 38.

## 5. Validation gates before formal-bank import

1. Every source question ID appears exactly once in the 960-row source manifest.
2. Every merged source ID maps to exactly one terminal canonical ID.
3. Every terminal canonical exists in the inventory and is marked Keep or has a completed approved rewrite.
4. No canonical is itself merged unless the chain is flattened and its terminal item is explicitly recorded.
5. The explicit-ID subset has been checked for cycles and multiple destinations; no cycles remain in that subset. Full validation remains open until every module-named destination is normalized.
6. Each terminal item preserves all merged source IDs, lesson IDs and source versions as lineage.
7. Every revised candidate has a complete independent formal-bank rewrite, correct answer, explanation, stable option IDs and question-level primary domain.
8. Formal approval and publication remain separate from editorial review.

## 6. Scope and safety

This document is an editorial/provenance register only. It does not modify Academy question content, formal assessment tables, Supabase schema or production data. It does not publish any question. Browser answer-key protection, immutable attempt snapshots and separation of Academy lesson progress from formal assessment attempts remain mandatory.
