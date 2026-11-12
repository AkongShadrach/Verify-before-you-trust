# Module 02 Assessment Question Review — Recognising Pressure and Manipulation

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 02 — Recognising Pressure and Manipulation  
**Source:** `lib/academy/lesson-content/pressure-manipulation.ts`  
**Source SHA:** `ba35181f6944c69929bed5d8271769b2c59e8936`  
**Question ID prefix:** `CT-A01-M02`  
**Expected questions:** 24 across 6 lessons  
**Available questions reviewed:** 8 across Lessons 1–2

## 1. Source-coverage finding

The curriculum defines six lessons:

1. Slow Down Under Pressure
2. Urgency: Why Scammers Want You to Rush
3. Fear, Threats and Emotional Manipulation
4. Authority and Familiarity: When Trust Is Exploited
5. Rewards, Promises and the Attraction of Easy Gains
6. Recognising Manipulation Before Making a Decision

The registered content source currently contains question records only for Lessons 1 and 2: four questions each. Lessons 3–6 have no question records in this source. Therefore, **8 of the expected 24 questions are available; 16 are missing**.

This is a source-content completeness finding, not a judgement that the missing questions are poor quality. The six lesson content outlines may exist, but the formal assessment review cannot mark the absent knowledge-check questions as reviewed. Do not invent 16 source IDs or claim the module is complete.

The available source lesson content is marked draft. Academy content status is separate from formal assessment approval.

## 2. Review outcome for available questions

| Disposition | Count |
|---|---:|
| Keep | 2 |
| Revise | 0 |
| Merge | 6 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Available questions reviewed** | **8** |
| **Expected but unavailable** | **16** |

### Lesson 1 — Slow Down Under Pressure

| Source ID | Decision | Finding |
|---|---|---|
| CT-A01-M02-L01-Q01 | Keep | Clear foundational explanation of artificial urgency: it reduces the time available for independent verification. Retain as the canonical Module 02 concept. |
| CT-A01-M02-L01-Q02 | Merge into Module 15 fake-bank-support/OTP canonical | Caller pressure to disclose an OTP is a specific fake-support and authentication-secret scenario already assessed in stronger specialist content. |
| CT-A01-M02-L01-Q03 | Merge into Module 15 impersonation/emergency-request canonical | Urgent family money request plus secrecy is an impersonation scenario. The specialist module should own the identity-verification response. |
| CT-A01-M02-L01-Q04 | Keep | Useful general rule: urgency is a risk signal, not proof of fraud or authenticity; verify high-impact requests independently. Retain as a distinct principle only if its formal-bank version tests decision-making rather than repeating the definition in Q01. |

### Lesson 2 — Urgency: Why Scammers Want You to Rush

| Source ID | Decision | Finding |
|---|---|---|
| CT-A01-M02-L02-Q01 | Merge into CT-A01-M02-L01-Q01 | Near-duplicate of the artificial-deadline concept. Keep Lesson 1 Q01 as the Module 02 canonical item and retain this source ID as provenance. |
| CT-A01-M02-L02-Q02 | Merge into Module 16 grant/opportunity verification canonical | Grant activation fee, NIN request and countdown are a grant/opportunity verification scenario. |
| CT-A01-M02-L02-Q03 | Merge into Module 07 supplier-beneficiary-change canonical | Urgent supplier bank-detail change is already covered by the supplier-payment verification module. |
| CT-A01-M02-L02-Q04 | Merge into Module 01 independent-verification canonical | A potentially genuine deadline carried by an unverified message should be checked through an independently located official route. Module 01 owns the general verification principle. |

## 3. Consolidation and provenance map

| Canonical item | Merged source ID | Reason |
|---|---|---|
| CT-A01-M02-L01-Q01 | CT-A01-M02-L02-Q01 | Repeated artificial-deadline purpose. |
| Module 15 fake-support/OTP canonical | CT-A01-M02-L01-Q02 | OTP disclosure to an impersonated bank caller. |
| Module 15 impersonation/emergency-request canonical | CT-A01-M02-L01-Q03 | Urgent family emergency request and secrecy pressure. |
| Module 16 grant/opportunity canonical | CT-A01-M02-L02-Q02 | Grant activation fee, identity-data request and countdown. |
| Module 07 supplier-beneficiary-change canonical | CT-A01-M02-L02-Q03 | Urgent supplier bank-detail change. |
| Module 01 independent-verification canonical | CT-A01-M02-L02-Q04 | Verify a deadline and process through an independently located official channel. |

All six merged source IDs remain in provenance. Do not delete or modify Academy source questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 02 boundary |
|---|---|---|
| Module 01 — Verification Mindset | Independent verification before action | Module 01 owns the general method of identifying and testing claims; Module 02 should focus on how pressure distorts decisions. |
| Module 07 — Verify Before You Pay | Urgent supplier payment changes | Module 07 owns beneficiary verification and payment approval. |
| Module 14 — Recognise Phishing Messages | Urgency in suspicious messages | Module 14 owns phishing indicators and safe handling. |
| Module 15 — Impersonation and Fake Support | Fake bank callers, family impersonation and emergency requests | Module 15 owns identity verification and safe response to impersonation. |
| Module 16 — Recognise Fake Opportunities | Grant deadlines and activation fees | Module 16 owns opportunity legitimacy, application and fee checks. |
| Module 17 — Specialised Social Engineering Scams | Emotional manipulation and targeted persuasion | Module 17 owns specialised manipulation scenarios such as romance, sextortion, deepfakes and remote access. |

## 5. Coverage recovery required

Before Module 02 can be considered fully reviewed, the Academy content owner should:

1. Confirm whether Lessons 3–6 are intended to contain four knowledge-check questions each.
2. Restore or author the missing 16 lesson questions in the Academy source using the established question structure and stable IDs `CT-A01-M02-L03-Q01` through `CT-A01-M02-L06-Q04`.
3. Ensure the questions assess distinct competencies: fear/threats/emotional manipulation; authority and familiarity; rewards/promises/easy gains; and an integrated manipulation-recognition decision.
4. Compare new questions against Modules 14–17 and the already-reviewed payment, account and incident-response modules before importing formal-bank copies.
5. Preserve the Academy lesson source as the source of truth. Do not create synthetic questions in the formal bank to disguise missing Academy content.

Suggested coverage for the missing lessons (not yet source questions):

- **Lesson 3:** distinguish a threat from evidence; respond safely to arrest, account closure, family danger or reputational threats; avoid paying or disclosing secrets under fear.
- **Lesson 4:** verify claimed authority and familiar identities; recognise compromised colleague/family accounts; confirm unusual instructions through independent organisational or personal channels.
- **Lesson 5:** evaluate unrealistic rewards, guaranteed returns, scarcity and advance-fee demands without assuming every promotion is fraudulent.
- **Lesson 6:** combine pressure indicators, the requested action, potential harm and an independent verification route into a safe decision.

These are coverage recommendations only, not approved question wording or answer keys.

## 6. Technical accuracy and safety notes

1. Urgency is a risk indicator, not proof that a request is fraudulent. Genuine deadlines can exist; verify them independently and act promptly through trusted channels.
2. Fear, threats, secrecy, authority, familiarity and scarcity can be used to manipulate decisions. Their presence should prompt checking, not automatic accusation.
3. Never disclose OTPs, PINs, passwords or recovery phrases to a caller or message sender.
4. A family or colleague account may be compromised. Familiar profile details and writing style do not authenticate the person or request.
5. A grant or opportunity should be checked through an independently located programme channel. Do not imply that every fee is fraudulent; verify the fee, legal basis, recipient and process.
6. Avoid public accusations or posting personal phone numbers when a suspicious request is received. Preserve relevant evidence and report through appropriate channels.
7. A safe response should not require ignoring a real emergency. Verify the person and request through a separate trusted route while considering immediate physical safety.
8. Legal threats, arrest claims, regulatory authority and official deadlines vary by jurisdiction. Do not teach learners to disregard genuine lawful notices; teach them to confirm the source and obtain appropriate qualified assistance.

No available question requires specialist escalation for this editorial review. The 16 absent questions remain unreviewed because they are not present in the registered source.

## 7. Formal assessment-bank implementation

- Preserve all eight available Academy questions unchanged.
- The two retained items may be candidates for independent formal-bank copies after a distinctness check and formal approval.
- Consolidate the six source items listed in the provenance map; preserve their source IDs.
- Primary domain for retained items: **Scam, Phishing and Social Engineering**, subject to the approved domain mapping. Optional tags: Urgency, Pressure, Independent Verification and Decision-Making.
- Do not create or publish formal-bank items for the 16 missing source questions.
- Keep answer keys server-side; never expose correct option IDs to the browser.
- Require independent formal-bank review and publication. Academy lesson status does not imply assessment approval.

## 8. Final recommendation

**Available-source disposition: 2 keep, 0 revise, 6 merge, 0 exclude and 0 specialist escalation (8 reviewed). Source coverage: 8 / 24; 16 questions remain unavailable.**

Module 02 is **partially reviewed, not complete**. Restore the missing question records for Lessons 3–6 before claiming full module coverage or closing the 40-module assessment inventory.

This is an editorial/source-coverage recommendation only. It does not approve or publish formal assessment items and does not modify Academy source content.
