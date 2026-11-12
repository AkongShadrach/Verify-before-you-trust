# Formal Assessment Question Review — Consolidated Inventory (Phase 1)

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Scope:** Academy Modules 01–40  
**Purpose:** Central index of the question-level editorial review documents and source-coverage exceptions.  
**Status:** Phase 1 inventory; not formal-bank approval or publication.

## 1. Executive inventory

The review-document directory now contains one review or source-gap record for each of the 40 curriculum modules.

| Review status | Modules | Expected questions | Available questions reviewed |
|---|---:|---:|---:|
| Complete question-level review | 40 | 960 | 960 |
| Partial source review | 0 | 0 | 0 |
| Source unavailable | 0 | 0 | 0 |
| **Total** | **40** | **960** | **960** |

**Current verified position:** the corrected audit manifest resolves all 240 curriculum lessons and all 960 expected question slots. All 960 source question records are mapped to their registered source file and Git blob SHA, with zero duplicate IDs, zero provenance mismatches, zero question-ID/lesson mismatches, and four question records per lesson. The earlier 900 figure represented review-document coverage, not source availability. The remaining 60 questions were present in Academy exports but had not yet received question-level editorial review. Modules 02, 18 and 19 have now been reviewed in full and their earlier source-gap documents corrected.

## 2. Module-by-module review index

| Module | Subject | Review status | Review document |
|---:|---|---|---|
| 01 | Verification Mindset | Complete — 24/24 | [Review](verification-mindset-module-01-review.md) |
| 02 | Pressure and Manipulation | Complete — 24/24 | [Review](pressure-manipulation-module-02-source-gap.md) |
| 03 | Password Security | Complete — 24/24 | [Review](account-security-module-03-review.md) |
| 04 | Strong Authentication | Complete — 24/24 | [Review](account-security-module-04-review.md) |
| 05 | Secure Account Recovery | Complete — 24/24 | [Review](account-security-module-05-review.md) |
| 06 | Account Sessions and Connected Applications | Complete — 24/24 | [Review](account-security-module-06-review.md) |
| 07 | Verify Before You Pay | Complete — 24/24 | [Review](financial-payment-module-07-review.md) |
| 08 | Payment Confirmation and Evidence | Complete — 24/24 | [Review](financial-payment-module-08-review.md) |
| 09 | POS Transaction Safety in Nigeria | Complete — 24/24 | [Review](financial-payment-module-09-review.md) |
| 10 | Banking, Transfer and Marketplace Scams | Complete — 24/24 | [Review](financial-payment-module-10-review.md) |
| 11 | Protect Personal Information | Complete — 24/24 | [Review](identity-protection-module-11-review.md) |
| 12 | Identity Documents and Verification | Complete — 24/24 | [Review](identity-protection-module-12-review.md) |
| 13 | Privacy, Permissions and Digital Exposure | Complete — 24/24 | [Review](identity-protection-module-13-review.md) |
| 14 | Recognise Phishing Messages | Complete — 24/24 | [Review](scam-phishing-module-14-review.md) |
| 15 | Impersonation and Fake Support | Complete — 24/24 | [Review](scam-phishing-module-15-review.md) |
| 16 | Recognise Fake Opportunities | Complete — 24/24 | [Review](scam-phishing-module-16-review.md) |
| 17 | Specialised Social Engineering Scams | Complete — 24/24 | [Review](scam-phishing-module-17-review.md) |
| 18 | Protect Your Devices | Complete — 24/24 | [Review](device-security-module-18-review.md) |
| 19 | Safe Applications and Permissions | Complete — 24/24 | [Review](device-security-module-19-source-gap.md) |
| 20 | SIM and Mobile Security | Complete — 24/24 | [Review](device-security-module-20-review.md) |
| 21 | Lost, Stolen and Shared Devices | Complete — 24/24 | [Review](device-security-module-21-review.md) |
| 22 | Network and Internet Safety | Complete — 24/24 | [Review](device-security-module-22-review.md) |
| 23 | Website Verification and Safe Browsing | Complete — 24/24 | [Review](device-security-module-23-review.md) |
| 24 | Protect Your Wallet Recovery Phrase | Complete — 24/24 | [Review](crypto-security-module-24-review.md) |
| 25 | Verify Crypto Transactions | Complete — 24/24 | [Review](crypto-security-module-25-review.md) |
| 26 | Blockchain Networks and RPCs | Complete — 24/24 | [Review](crypto-security-module-26-review.md) |
| 27 | Token Visibility and Wallet Troubleshooting | Complete — 24/24 | [Review](crypto-security-module-27-review.md) |
| 28 | Recognise Crypto-Specific Scams | Complete — 24/24 | [Review](crypto-security-module-28-review.md) |
| 29 | First Response to a Security Incident | Complete — 24/24 | [Review](incident-response-module-29-review.md) |
| 30 | Account and Device Compromise | Complete — 24/24 | [Review](incident-response-module-30-review.md) |
| 31 | Financial Incident Response | Complete — 24/24 | [Review](incident-response-module-31-review.md) |
| 32 | Evidence, Reporting and Recovery | Complete — 24/24 | [Review](incident-response-module-32-review.md) |
| 33 | Business Security Foundations | Complete — 24/24 | [Review](business-security-module-33-review.md) |
| 34 | Business Account Protection | Complete — 24/24 | [Review](business-security-module-34-review.md) |
| 35 | Business Access Management | Complete — 24/24 | [Review](business-security-module-35-review.md) |
| 36 | Employee Onboarding and Offboarding | Complete — 24/24 | [Review](business-security-module-36-review.md) |
| 37 | Business Payment Security | Complete — 24/24 | [Review](business-security-module-37-review.md) |
| 38 | Business Incident Response | Complete — 24/24 | [Review](business-security-module-38-review.md) |
| 39 | Business Backup and Recovery | Complete — 24/24 | [Review](business-security-module-39-review.md) |
| 40 | Business Evidence and Improvement | Complete — 24/24 | [Review](business-security-module-40-review.md) |

## 3. Source manifest reconciliation — resolved

The source-gap conclusions previously recorded for Modules 02, 18 and 19 were false negatives caused by the earlier audit/source-inspection logic. The corrected audit at commit `35c8df02d1d5500931560e08391046cb918f919e` successfully resolves the complete Academy registry and writes standards-compliant JSON artifacts.

**Verified workflow:** [Run 43184063616](https://github.com/AkongShadrach/Verify-before-you-trust/actions/runs/43184063616)  
**Workflow result:** success  
**Branch:** `feature/pi-network-integration`  
**Checked-out commit:** `35c8df02d1d5500931560e08391046cb918f919e`  
**Artifact:** `academy-question-audit-reports` (artifact ID `13927882108`)

| Audit assertion | Verified result |
|---|---:|
| Curriculum modules | 40 |
| Planned lessons | 240 |
| Resolved lessons | 240 |
| Missing lessons | 0 |
| Expected question slots | 960 |
| Extracted question records | 960 |
| Unique question IDs | 960 |
| Duplicate question IDs | 0 |
| Structurally valid questions | 960 |
| Questions requiring structural review | 0 |
| Lessons with other than four questions | 0 |
| Source-manifest rows | 960 |
| Provenance mismatches | 0 |
| Question-ID/lesson mismatches | 0 |
| Source completeness | Passed |

The downloaded final artifact was independently inspected: all five report files parse as valid JSON. Its source manifest contains exactly 960 rows grouped into 240 lesson groups of four. Every row has a source question ID, expected and resolved lesson IDs, source file, source blob SHA, registered-source membership and a passing lesson-ID match.

### Corrected findings for the three affected modules

- **Module 02:** all 24 questions (Lessons 1–6) map to `lib/academy/lesson-content/pressure-manipulation.ts`, blob `ba35181f6944c69929bed5d8271769b2c59e8936`.
- **Module 18:** all 24 questions (Lessons 1–6) map to `lib/academy/lesson-content/devices.ts`, blob `972b6e853df7c6971b2749b8815ac78d2822a8dd`.
- **Module 19:** all 24 questions (Lessons 1–6) map to the same registered `devices.ts` export and blob.

The original 900 count was the number of questions covered by the review documents before the 60 unreviewed source records were completed. It was not evidence that the other 60 questions were absent. The remaining 60 records have now been reviewed in the updated module documents. The 960 source records are therefore both present and covered by the 40 module review records.

### Required distinction

- **Source completeness:** verified — 960/960 records.
- **Editorial review coverage:** complete — 960/960 records have a module-level disposition.
- **Formal-bank approval/publication:** not complete and not implied by this audit. Editorial dispositions remain candidates until independent formal-bank review and approval.
- **Academy source content:** unchanged. This reconciliation updates only audit logic and review documentation.

## 5. Cross-module consolidation rules

The module review documents record canonical question choices and merged source IDs. Their provenance must remain intact during formal-bank import.

- Every merged source ID must map to exactly one retained canonical assessment item or an explicitly documented multi-item split.
- A canonical item referenced from another module must exist in the current review inventory and must not itself be marked for merge elsewhere without a documented chain resolution.
- Resolve chains to a final canonical item; do not leave circular or dangling references.
- Preserve the original Academy source ID(s) as lineage on the independent assessment copy.
- Do not delete Academy questions when their formal assessment copies are merged.
- Do not count a merge as an exclusion. The source question remains in Academy; only redundant independent formal-bank copies are consolidated.
- Use [GLOBAL-CANONICAL-PROVENANCE-CROSSWALK.md](GLOBAL-CANONICAL-PROVENANCE-CROSSWALK.md) as the consolidated register. Module-only destination labels remain open until converted to exact terminal source IDs.
- Do not silently change the primary domain when moving an item between modules. Record the approved domain correction in the independent bank manifest.

## 6. Readiness and outstanding work

| Workstream | Current state | Required before import |
|---|---|---|
| Module review-document coverage | 40/40 documents present | Maintain this index as corrections occur |
| Question-level review coverage | 960/960 complete across 40 module reviews | Maintain and correct editorial dispositions as crosswalk review proceeds |
| Source completeness | 960/960 passed; 240/240 lessons resolved; zero provenance or ID mismatches | Preserve the reproducible audit and manifest |
| Cross-module merge provenance | Phase 1 crosswalk contains 164 exact-ID mappings with no cycles or multi-target source IDs in the explicit subset; some module-named destinations remain | Normalize every remaining target to a terminal source ID and validate all chains |
| Formal-bank schema and lifecycle | Design documented separately | Keep independent from Academy source tables |
| Formal approval/publication | Not completed | Independent review and publication workflow |
| Production import/deployment | Not authorised | Obtain explicit approval before any production change |

## 7. Safety and implementation constraints

- The independent formal assessment bank remains separate from Academy lesson progress and knowledge checks.
- Do not use the parent Academy assessment question tables as the runtime question source for formal assessments.
- Do not introduce foreign-key dependencies on parent `security_assessment_questions`.
- Keep answer keys server-side; never expose correct option IDs in browser payloads.
- Historical attempts must preserve immutable question and option snapshots.
- Only independently approved and published formal-bank items may be selected for new attempts.
- Do not automatically publish questions because Academy content is published or structurally valid.
- Do not modify Academy source questions during editorial consolidation.
- No production database schema/data changes, deployment, PR/merge to `main`, or changes to `main` are included in this inventory task.

## 8. Phase 1 conclusion

The repository now has question-level editorial review records for all 40 curriculum modules and all 960 source questions. The corrected Academy source audit passes at 960/960 questions and 240/240 lessons. The earlier 960-versus-900 discrepancy is resolved: the 60 questions were present in source but had not yet been included in the module reviews. Modules 02, 18 and 19 have now been reviewed in full.

**The formal assessment bank is not yet ready for import.** Phase 1 of the global canonical/provenance crosswalk is recorded in [GLOBAL-CANONICAL-PROVENANCE-CROSSWALK.md](GLOBAL-CANONICAL-PROVENANCE-CROSSWALK.md): 164 exact-ID mappings are recorded, with no cycles, multiple-target source IDs or unflattened chains in that explicit subset. The next audit stage is to normalize remaining module-named destinations to exact terminal question IDs, validate all targets against the review dispositions, and produce the final retained/revised candidate inventory. Formal approval/publication and production import remain separate and unauthorised.

