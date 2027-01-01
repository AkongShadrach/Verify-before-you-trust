# CybaKong Knowledge Center Audit — Remote Access and Romance Scams

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Sources:** Read-only production SELECT from `public.knowledge_articles`; Academy source files and resolver inspected on the active branch.  
**Disposition:** Both source articles are covered by existing Academy lessons. Map only; no new lesson or runtime expansion.

## Source-to-lesson review

### 1. Remote Access Scams: Do Not Hand Over Control
- Source slug: `remote-access-scams`
- Published source length: 333 characters.
- Primary destination: Module 17, `CT-A05-M17-L05` (Remote-access scams).
- Supporting destination: Module 19 device/software security lessons, where relevant to approved software and device safeguards.
- Lesson file: `lib/academy/lesson-content/specialised-social-engineering-scams.ts`
- Review: The lesson directly covers unexpected bank, telecom, software and workplace support calls; fake warning pop-ups; unsolicited installation links; session codes; screen control; unattended access; exposure of passwords/OTPs/recovery phrases; financial account manipulation; independent verification; approved workplace support; and incident containment if access was granted.
- Scenario: A small-business owner receives an unexpected bank fraud call and is asked to install remote support and share a session code. The correct decision is to end the contact and call the bank independently.
- Knowledge check: Four questions (Q01–Q04) test rejecting unexpected access, risk to banking sessions, recovery from possible exposure and safe support verification.
- Finding: The source's core controls are already taught more fully and operationally in L05. No distinct objective is missing.

### 2. Romance Scams: Trust Must Not Replace Verification
- Source slug: `romance-scams`
- Published source length: 368 characters.
- Primary destination: Module 17, `CT-A05-M17-L01` (Romance scams).
- Lesson file: `lib/academy/lesson-content/specialised-social-engineering-scams.ts`
- Review: The lesson covers emotional grooming, fabricated or misused identities, requests for money/investment/travel/customs costs, secrecy and isolation, identity checks, money-mule recruitment, gift cards and cryptocurrency, intimate-image blackmail, safe boundaries, evidence preservation, reporting, bank/provider contact and recovery scams.
- Scenario: An overseas romantic contact requests an urgent customs fee to an individual account and asks the learner to keep it secret. The learner is directed not to pay and to verify the parcel claim through independently found official courier/customs channels.
- Knowledge check: Four questions (Q01–Q04) test an urgent customs payment, receiving and forwarding money, sextortion response and the limits of online identity signals.
- Finding: The existing lesson substantially exceeds the short source note while preserving its central decision: emotional trust does not verify identity, claims or payment requests. No distinct objective is missing.

## Registry and runtime checks
- Both lesson IDs are present in `SPECIALISED_SOCIAL_ENGINEERING_SCAMS_LESSON_CONTENT`.
- The module content file is exported from `lib/academy/index.ts`, imported into the resolver, and included in `getAcademyLessonContent`.
- Each reviewed lesson has four structured knowledge-check questions.
- The internal `contentStatus: "draft"` label is not treated as a learner-access gate; the 240 Academy lessons remain live and active as previously confirmed.

## Outcome
- `remote-access-scams`: **Covered — map only** to `CT-A05-M17-L05`.
- `romance-scams`: **Covered — map only** to `CT-A05-M17-L01`.
- No new lesson, lesson-ID change, learner-facing runtime change or production database mutation.
- Avoid copying these short source summaries into already comprehensive Academy lessons. Any later editorial compression should reduce repetition while retaining the distinct decision steps and safety controls.

