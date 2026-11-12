# Module 19 Assessment Question Review — Safe Applications and Permissions

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 19 — Safe Applications and Permissions  
**Curriculum slug:** `safe-applications-and-permissions`  
**Review scope:** Source-content availability and assessment-readiness audit

## 1. Review outcome: source questions unavailable

The curriculum defines six lessons for Module 19:

1. Understanding Application Download Safety
2. How Mobile Applications Are Distributed
3. Understanding Application Permissions
4. Recognising Malicious and Fake Applications
5. Understanding Sideloading and Untrusted APK Files
6. Removing Suspicious Applications Safely

However, the registered Academy lesson-content sources do not currently contain any Module 19 question IDs (`CT-A06-M19-...`). The current branch was rechecked during the consolidated inventory pass. The registered content source `lib/academy/lesson-content/devices.ts` (blob SHA `972b6e853df7c6971b2749b8815ac78d2822a8dd`) contains Module 18 Lesson 1 (4 questions) and Module 21 Lessons 1–6 (24 questions), but no Module 19 question IDs. The adjacent privacy source `lib/academy/lesson-content/privacy-permissions-and-digital-exposure.ts` (blob SHA `9aa14baf9bbe068037a4ecf403735ed41c49f9f2`) also contains no Module 19 question IDs. A fresh listing of the entire `lib/academy/lesson-content/` directory found no separately named Module 19 lesson-content file. The curriculum itself still defines all six Module 19 lessons.

**Available Module 19 questions: 0 of the expected 24. This finding was reconfirmed on the current `feature/pi-network-integration` branch.**

This is a source-content availability finding, not a question-quality judgement. No question can honestly be classified as Keep, Revise, Merge, Exclude or Specialist Review when the source question itself is unavailable.

## 2. Curriculum lesson map and missing source records

| Lesson | Curriculum status | Assessment questions found |
|---|---|---:|
| Understanding Application Download Safety | expand | 0 |
| How Mobile Applications Are Distributed | new | 0 |
| Understanding Application Permissions | expand | 0 |
| Recognising Malicious and Fake Applications | new | 0 |
| Understanding Sideloading and Untrusted APK Files | new | 0 |
| Removing Suspicious Applications Safely | new | 0 |
| **Total** | **6 lessons** | **0 / 24** |

The curriculum status labels describe the Academy lesson-content plan; they are not formal assessment-bank review statuses.

## 3. Review boundary and overlap risks

When Module 19 lesson content is supplied, its questions should be compared against:

- **Module 18 — Protect Your Devices:** broad device security, screen locks, software updates, malware concepts and device-security routines. Module 19 should own the application-specific controls.
- **Module 14 — Recognise Phishing Messages:** malicious links and deceptive messages. Module 19 should test the safety of the application package, publisher, distribution channel and permissions after a download prompt.
- **Module 17 — Specialised Social Engineering Scams:** fake support agents persuading users to install remote-access software. Module 17 owns the impersonation tactic; Module 19 owns the app source, permission and removal decisions.
- **Module 06 — Account Sessions and Connected Applications:** OAuth grants and connected service access. Module 19 owns permissions requested by applications on the device; Module 06 owns account-level authorisations and session revocation.
- **Module 13 — Privacy, Permissions and Digital Exposure:** privacy settings, location sharing and data exposure. Module 19 should focus on application-specific permission decisions and the principle of granting only what is necessary.
- **Module 21 — Lost Devices:** response to a missing or stolen device. Module 19 should focus on suspicious application installation and safe removal, not the full lost-device incident procedure.

## 4. Coverage requirements for the future review

When the six lesson records and their 24 knowledge-check questions become available, the review should test distinct competencies:

1. **Download safety:** distinguish trusted distribution routes from lookalike pages, sponsored results, cloned listings and unsolicited installation prompts.
2. **Application distribution:** understand official app stores, vendor websites, enterprise distribution and other legitimate channels without claiming that any channel guarantees safety.
3. **Permissions:** evaluate whether requested access is proportionate to the application's stated function; recognise that permission prompts are not proof of maliciousness by themselves.
4. **Malicious and fake applications:** identify impersonation, misleading publisher names, cloned branding, suspicious behaviour and deceptive reviews while avoiding overreliance on any single signal.
5. **Sideloading and APKs:** understand that an APK is an Android application package, not inherently malware; evaluate the source, publisher, integrity and necessity before installation. Avoid blanket claims that all sideloading is malicious or all store apps are safe.
6. **Safe removal:** distinguish an ordinary uninstall from situations involving device administrator privileges, accessibility access, management profiles or suspected persistent compromise. Escalate where safe removal cannot be completed through normal settings.

## 5. Formal assessment-bank safeguards

- Do not create invented placeholders and count them as reviewed questions.
- Do not borrow questions from Module 18 or other modules merely to fill the 24-question expectation.
- Preserve the Academy source questions once the missing records are supplied.
- Create independent formal assessment copies with stable assessment IDs and source provenance.
- Review every available question against the above boundaries and earlier reviewed modules.
- Keep answer keys server-side and do not expose correct option IDs in learner payloads.
- Require formal-bank approval before publication.
- Preserve immutable question and option snapshots for completed attempts.

## 6. Final recommendation

**Module 19 cannot yet receive a question-level editorial disposition.** Its curriculum specifies 24 expected knowledge-check questions, but no Module 19 question records were found in the registered Academy lesson-content sources inspected for this review.

The Academy content team should create or register the six missing lesson records and their knowledge checks. Once available, the 24 questions can be reviewed in the same AI-led process used for the preceding modules.

This report does not modify Academy lesson content, assessment data, database schema, production data or deployment configuration. It records a gap so the audit does not mistake absent source material for completed review.

**Module 19 status: BLOCKED — source questions not available.**
