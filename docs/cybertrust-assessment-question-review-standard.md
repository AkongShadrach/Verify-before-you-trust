# CyberTrust Assessment Question Review Standard

**Status:** Review policy for the feature/pi-network-integration workstream  
**Scope:** Academy knowledge-check questions considered for the independent CyberTrust formal assessment bank

## 1. Purpose and separation

The Academy and the formal Assessment Centre have different purposes and lifecycles.

- Academy questions support lesson-level learning checks.
- Assessment-bank questions are independently reviewed items selected for formal measurement.
- Academy completion, lesson status and lesson-question publication status do not approve a formal assessment item.
- The original Academy question must remain unchanged when an assessment-bank copy is revised, merged or excluded.

The current extraction contains 960 candidate questions from 240 lessons (four per lesson). This is an inventory, not an approved exam bank. The source status of an Academy lesson is provenance only and must not be used as the formal assessment approval status.

**Review operating model:** This is an AI-led editorial review, not a requirement for the user to manually inspect all 960 items. The review process should examine the full question set in batches, identify repeated concepts and weak wording, then improve the independent assessment copies. The user should only be asked to decide genuine policy choices or exceptional cases that cannot be responsibly resolved from the source material.

## 2. Required review outcomes

Every candidate receives one explicit editorial outcome:

| Outcome | Meaning | Next action |
| --- | --- | --- |
| Keep | Accurate, clear, relevant and suitable as written | Continue to domain and metadata review |
| Revise | Useful objective but needs changes to prompt, scenario, options or explanation | Revise the assessment copy and review again |
| Merge | Materially duplicates another item and adds no distinct competency | Select a canonical item; preserve provenance for both sources |
| Exclude | Unsuitable, incorrect, redundant or outside the assessment scope | Record reason; retain the Academy source |
| Specialist review | Requires domain expertise or authoritative validation | Hold from approval until resolved |

Use automated similarity screening to find related items, then evaluate their actual learning objectives and answer logic. Similarity alone is not proof of duplication.

**Default improvement rule:** When two questions test substantially the same concept, retain the stronger and clearer version as the canonical item. Rewrite the other assessment-bank copy so it tests a distinct, useful context or decision while preserving the intended learning objective. For example, distinguish personal-account security from business-account controls, or immediate fraud reporting from evidence preservation and escalation. If a meaningful distinction cannot be created without repetition, merge the items and retain both source references. Do not keep near-identical questions merely to reach a target question count.

Apply the same improvement-first approach to weak distractors, vague prompts, thin explanations and overly obvious scenarios. Strengthen them using the source lesson's intended meaning; do not invent unsupported facts or change the correct security principle. Keep original Academy lesson content unchanged.

The AI-led pass should flag uncertainty rather than silently guess. Questions involving potentially outdated technical claims, legal/regulatory advice, high-impact incident response, ambiguous answer keys or specialist crypto/security details should be marked for focused expert attention. The user does not need to manually review every ordinary item.

## 3. Review rubric

Review each item against all criteria. Record a finding and reviewer note for any criterion that fails.

1. **Technical accuracy:** The keyed answer is correct, current and defensible. Security advice must not create additional risk.
2. **Unambiguous answer:** One best answer is clearly supported by the prompt. If multiple answers could reasonably be correct, revise or exclude.
3. **Prompt clarity:** Language is concise, self-contained and understandable by the intended audience.
4. **Distractor quality:** Incorrect options are plausible enough to test understanding, but are demonstrably incorrect in the stated context. Avoid joke answers, obvious giveaways and overlapping options.
5. **Practical relevance:** The item tests a useful decision or competency, preferably grounded in realistic Nigerian/African or broadly applicable digital-security situations where appropriate.
6. **Assessment suitability:** The item tests knowledge, interpretation or judgement rather than merely recalling a sentence from a lesson.
7. **Explanation quality:** The explanation teaches why the answer is correct and, where useful, why the tempting alternatives are unsafe or unsuitable.
8. **Duplication and coverage:** The item adds a distinct competency and does not over-represent a narrow concept already tested elsewhere.
9. **Fairness and accessibility:** Avoid unnecessary jargon, cultural assumptions, trick wording and reading complexity unrelated to the competency.

A question cannot be approved while any critical accuracy, ambiguity or answer-key issue remains unresolved.

## 4. Domain classification

Assign exactly one **primary domain** to every approved item. Secondary tags may be added for discovery and reporting, but must not affect domain scoring.

The current provisional module mapping is:

| Primary domain | Academy modules |
| --- | --- |
| Account security | 03–06 |
| Device and mobile security | 18–21 |
| Scam, phishing and social engineering | 02, 14–17 |
| Financial and payment security | 07–10 |
| Identity protection | 11–12 |
| Privacy and personal data | 13 |
| Network and internet security | 22–23 |
| Crypto and digital asset security | 24–28 |
| Incident response and recovery | 29–32 |
| Business and organisational security | 33–40 |

Module 01 (Verification Mindset) is cross-cutting. Do not automatically classify all its questions under scams. Review each item and assign a primary domain based on the competency actually tested. If no single domain is defensible, retain it as cross-cutting material outside domain quotas until the assessment taxonomy is explicitly revised.

Module-based mapping is a starting point only. Reviewers must verify the item itself; module placement alone does not determine its final domain.

## 5. Required item metadata

Before approval, each independent assessment item must have:

- permanent assessment question ID, independent of the Academy ID;
- source Academy question ID;
- source lesson ID and source lesson content version;
- prompt and optional scenario context;
- stable option IDs and option text;
- server-held correct option ID;
- explanation;
- one primary domain and optional secondary tags;
- difficulty (foundational, intermediate or advanced);
- competency or learning objective;
- item type (knowledge or scenario/judgement);
- editorial outcome and review status;
- reviewer identity and review timestamp;
- revision/version information and, where relevant, a reason for revision.

Convert the Academy's numeric correct-option index into a stable option ID during import. Do not rely on option array position as the permanent answer identity.

## 6. Formal review lifecycle

Use these distinct formal-bank states:

1. **Imported:** Copied into the independent review workflow with provenance.
2. **Under review:** A reviewer is evaluating content and metadata.
3. **Revision required:** Changes are needed before a new review.
4. **Specialist review:** Held for subject-matter validation.
5. **Approved:** Editorial and technical criteria have been met.
6. **Published:** Eligible for server-side assessment selection.
7. **Retired:** No longer eligible for new attempts, while historical records remain intact.

Approval and publication are separate actions. Publishing must be deliberate; importing, Academy publication or a successful structural audit must never publish an item automatically.

## 7. Duplicate and overlap handling

The initial automated screen identified six potential overlap pairs. They are not confirmed duplicates and must be reviewed individually:

- Authentication-factor categories: account-security and business-security contexts.
- Reporting an unauthorised bank transfer: immediate reporting versus evidence and complaint escalation.
- Password reuse: account-level risk versus device/account compromise context.
- Unexpected bank-blocking phishing messages: differentiate the attack context and competency.
- POS amount discrepancy: test distinct decisions or consequences rather than repeat the same decision.
- Banking credentials entered on a suspicious page: distinguish prevention from post-entry containment.

Where two items test the same competency, prefer a stronger, more contextually useful item. Where they test different stages of a response, revise them so that distinction is explicit. Preserve both Academy source records and record all source IDs when assessment copies are merged.

## 8. Assessment-bank selection and delivery safeguards

- Only published formal-bank items may be selected for a new attempt.
- Do not select from Academy content directly at runtime.
- Do not return correct option IDs, answer keys or scoring metadata to the browser before submission.
- Randomise question order and option order per attempt while preserving the server-side mapping to the correct option.
- Store immutable question and option snapshots with each attempt so later edits cannot change historical scoring or review.
- Keep the formal assessment attempt history separate from Academy lesson progress and practical simulation attempts.
- Do not count a domain as zero when it has no eligible scored items; report it as Not assessed.
- Retiring an item must not alter completed attempts that used it.

## 9. Review and release gates

An item may move to **Approved** only when its rubric review, answer-key validation, domain assignment and required metadata are complete. It may move to **Published** only after the release owner deliberately authorises it for selection.

For an assessment release, also verify:
- the approved item count meets the intended domain blueprint;
- no domain quota is silently filled with unreviewed items;
- duplicate and coverage checks have been reviewed;
- question and option randomisation preserve scoring correctness;
- browser responses contain no answer-key data;
- historical attempt snapshots are immutable.

## 10. Current audit interpretation

The structural audit verified 240 of 240 planned lessons and extracted 960 questions, with unique question IDs and no structural defects. This does not establish technical correctness or formal suitability.

The audit found 936 source questions associated with draft lesson content and 24 associated with published lesson content. These are Academy source-content statuses, not formal assessment approval statuses.

The next editorial pass should process all 960 candidates in manageable batches, applying the improvement-first rule consistently. The output should be a refined independent assessment bank with traceable source IDs, rewritten variants where needed, duplicate/merge decisions, domain and competency metadata, and a concise exception list for items needing user or specialist judgement. This avoids asking the user to read and approve hundreds of routine questions individually.

The AI review is an editorial and analytical quality-control pass, not a substitute for authoritative validation where a claim is uncertain or specialist-dependent. Do not label an item fully verified or publish it merely because it has been rewritten.

No production database changes are authorised by this document. Schema deployment, data import, assessment APIs and publication remain separate implementation decisions requiring explicit approval.
