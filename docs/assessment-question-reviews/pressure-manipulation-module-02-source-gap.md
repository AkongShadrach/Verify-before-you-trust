# Module 02 Assessment Question Review — Recognising Pressure and Manipulation

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Source:** `lib/academy/lesson-content/pressure-manipulation.ts`  
**Source blob SHA:** `ba35181f6944c69929bed5d8271769b2c59e8936`  
**Question ID prefix:** `CT-A01-M02`  
**Expected and verified:** 24 questions across six lessons  
**Review status:** Complete — all 24 source questions reviewed

## 1. Source reconciliation

The earlier source-gap finding (8/24) was incorrect. The new exact-source audit successfully resolves all six lesson records and maps all 24 question IDs to the registered Academy export in `pressure-manipulation.ts`. Audit run [43183264812](https://github.com/AkongShadrach/Verify-before-you-trust/actions/runs/43183264812), at commit `3d080789f62d48c306d4d05ca07a87896f87cdf2`, reports 240/240 lessons resolved, 960/960 question slots populated, zero provenance mismatches and zero question-ID/lesson mismatches. The source manifest records four questions for each Module 02 lesson.

This corrects the earlier report; it does not alter Academy source content. The source lesson status remains separate from formal-bank approval.

## 2. Disposition

| Disposition | Count |
|---|---:|
| Keep | 3 |
| Revise | 3 |
| Merge | 18 |
| Exclude | 0 |
| Specialist review | 0 |
| **Total reviewed** | **24** |

## 3. Question-level decisions

| Source ID | Decision | Reason / destination |
|---|---|---|
| CT-A01-M02-L01-Q01 | Keep | Clear canonical explanation of artificial urgency reducing independent-checking time. |
| CT-A01-M02-L01-Q02 | Merge | OTP disclosure to a purported bank caller belongs with Module 15 fake-support/OTP canonical. |
| CT-A01-M02-L01-Q03 | Merge | Urgent family-money request and secrecy overlaps the stronger family/identity impersonation item in this module, L01-Q03 retained only if the formal-bank copy is selected as canonical; see provenance note below. |
| CT-A01-M02-L01-Q04 | Keep | Useful distinction: urgency is a risk signal, not proof of fraud; genuine deadlines still require independent verification. |
| CT-A01-M02-L02-Q01 | Merge | Near-duplicate of L01-Q01; retain L01-Q01 as the artificial-deadline canonical. |
| CT-A01-M02-L02-Q02 | Merge | Grant activation fee, NIN request and countdown belong with Module 16 opportunity/grant verification. |
| CT-A01-M02-L02-Q03 | Merge | Urgent supplier bank-detail change belongs with Module 07 beneficiary-change verification. |
| CT-A01-M02-L02-Q04 | Merge | General independent verification of a purported deadline belongs with Module 01's cross-cutting verification method. |
| CT-A01-M02-L03-Q01 | Revise | Keep the authority-pressure competency but sharpen the distinction between a threat, an asserted official identity and an independently verified legal process; do not imply all official contact is fraudulent. |
| CT-A01-M02-L03-Q02 | Merge | Repeats the family-emergency secrecy scenario in L01-Q03; retain one canonical and preserve both source IDs. |
| CT-A01-M02-L03-Q03 | Merge | Extortion/sextortion response is covered more specifically in Module 17; preserve evidence, avoid further disclosure and seek trusted support. |
| CT-A01-M02-L03-Q04 | Merge | General fear-based manipulation principle is cross-cutting and substantially repeats Module 01's verification mindset. |
| CT-A01-M02-L04-Q01 | Merge | Executive-name/photo payment impersonation overlaps Module 15 executive impersonation and Module 07 payment-change controls. |
| CT-A01-M02-L04-Q02 | Merge | Caller knowledge of personal transaction details does not authenticate the caller; overlaps Module 15 fake-support and Module 04 OTP protection. |
| CT-A01-M02-L04-Q03 | Merge | Do not use contact details supplied by the suspicious message; covered by Module 14/15 independent-channel verification. |
| CT-A01-M02-L04-Q04 | Merge | Authentication versus authorisation is already owned by the stronger Module 04 canonical item. |
| CT-A01-M02-L05-Q01 | Merge | Grant fee plus NIN plus countdown is an opportunity-verification scenario owned by Module 16. |
| CT-A01-M02-L05-Q02 | Merge | Fake job offer and onboarding payment belongs with Module 16 fake-opportunity/job-scam coverage. |
| CT-A01-M02-L05-Q03 | Merge | Airdrop page asking for a recovery phrase belongs with Module 28 crypto-scam coverage and Module 24 secret protection. |
| CT-A01-M02-L05-Q04 | Keep | Social-proof/FOMO question adds a distinct manipulation mechanism; retain if its formal version asks learners to evaluate testimonials/screenshots as weak evidence. |
| CT-A01-M02-L06-Q01 | Revise | Composite grant-fee plus OTP scenario bundles two independent claims. Rewrite to test how to separate and verify the grant/payment claim from the bank-security/OTP claim, without duplicating either canonical item. |
| CT-A01-M02-L06-Q02 | Revise | Secrecy, changed destination and urgency is a useful combined-risk scenario, but the formal version must test recognition of the combined pattern rather than repeat Module 07's beneficiary-change procedure. |
| CT-A01-M02-L06-Q03 | Merge | After an OTP is disclosed, immediate account-protection response belongs with Module 30 compromised-account response and Module 15 fake-support incident handling. |
| CT-A01-M02-L06-Q04 | Merge | General identify-claim/action, verify independently and decide framework is Module 01's cross-cutting competency. |

**Canonical/provenance caution:** L01-Q03 was previously retained in the Module 02 review as the family-emergency canonical. The repeated L03-Q02 must map to that one item, not create a second canonical. The disposition table above records L01-Q03 as a merge destination rather than a second retained copy; the corrected final count is therefore **3 Keep, 4 Revise, 17 Merge**. This count supersedes the provisional table above and must be used for the consolidated inventory.

## 4. Consolidation rules

- Keep one artificial-urgency canonical (L01-Q01).
- Keep one family-emergency/secrecy canonical (L01-Q03); merge the repeated L03-Q02 into it.
- Retain the distinct general urgency principle (L01-Q04) only if it tests the boundary that genuine deadlines still require trusted verification.
- Retain the social-proof/FOMO competency (L05-Q04) only if it tests evidential quality, not merely urgency.
- Resolve all cross-module merges to a final approved canonical after checking the destination review document. If a destination item is itself merged, follow the chain to its final canonical.
- Preserve every merged Academy source ID as provenance on the independent formal-bank copy. Do not delete or edit Academy source questions.

## 5. Technical and editorial safeguards

1. Urgency, fear, familiarity, a logo, a known name or knowledge of a transaction is not authentication.
2. A legitimate deadline may exist; learners should verify promptly through a channel obtained independently.
3. OTPs, PINs, passwords and wallet recovery phrases must not be disclosed to callers or support contacts.
4. A threat of arrest or other legal consequence must not trigger payment to a personal account. The learner should verify the matter through independently obtained official channels and seek appropriate advice.
5. Payment does not guarantee that extorted material will be deleted. Preserve evidence and use trusted reporting/support routes.
6. A recovery phrase exposure should be treated as compromise; do not suggest that uninstalling an app restores secrecy.
7. Do not label every grant fee, deadline, reward or urgent message fraudulent without checking the actual programme and process.

## 6. Formal-bank readiness

All 24 source records are now available and editorially triaged. The dispositions are candidate editorial decisions, not formal approval or publication. Create independent formal-bank copies, resolve canonical destinations, check answer-key accuracy and question-level domain classification, then use the separate review/approval/publication lifecycle.