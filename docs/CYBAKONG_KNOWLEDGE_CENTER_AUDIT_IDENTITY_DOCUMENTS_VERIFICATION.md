# CybaKong Knowledge Center Audit — Identity Documents and Verification Requests

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Source:** Published production Knowledge Center article bodies retrieved with a read-only query; Academy lesson source and resolver inspected on the active branch.  
**Disposition:** All three sources are covered by existing Module 12 lessons. Map only; no new lesson or runtime expansion.

## 1. ID Documents: Protect Copies as Carefully as Originals
- Source slug: `id-documents`; inventory length: 271 characters.
- Primary destination: `CT-A04-M12-L01` — Identity Documents and Safe Handling.
- Lesson file: `lib/academy/lesson-content/identity-documents-and-verification.ts`.
- Review: The source's four central controls—secure storage, avoiding unnecessary copies, verifying recipients and using permitted redaction—are all directly covered. L01 also covers physical originals, digital photographs, metadata and cloud sharing, secure submission channels, purpose limitation, lawful redaction, handling at photocopy shops/cybercafés, group sharing, lost/exposed documents and response.
- Scenario: A trader in Ugep is asked through WhatsApp to send an identity-card image to a personal number to reserve a grant place. The learner must independently verify the programme and official submission route.
- Knowledge check: Four questions (Q01–Q04) test digital-copy exposure, an unverified WhatsApp request, safe redaction and response to misdirected document sharing.
- Finding: Covered in greater practical detail; no distinct objective is missing.

## 2. Identity Verification: Verify the Verifier
- Source slug: `identity-verification`; inventory length: 324 characters.
- Primary destination: `CT-A04-M12-L03` — Verify the Verifier.
- Supporting destination: `CT-A04-M12-L05` — Respond to Sensitive Identity Requests.
- Review: L03 directly teaches independent organisation verification, checking the individual's authority, official domains and upload pages, recognising spoofed caller IDs/logos, avoiding unsolicited links and never surrendering credentials or approving unexplained actions. It also covers Nigerian NIN/BVN requests and the distinction between identity information and authentication secrets. L05 reinforces urgency, fake forms, compromised familiar accounts and excessive data requests.
- Knowledge checks: Four questions each in L03 and L05 (eight total) test verification of the organisation/requester, unsafe identity collection, authentication-secret boundaries and response to suspicious requests.
- Finding: Covered across the two existing lessons; no additional lesson is justified.

## 3. Sensitive Identity Requests
- Source slug: `sensitive-identity-requests`; inventory length: 265 characters.
- Primary destination: `CT-A04-M12-L05` — Respond to Sensitive Identity Requests.
- Supporting destinations: `CT-A04-M12-L02` — Protect NIN Information; `CT-A04-M12-L03` — Verify the Verifier.
- Review: L05 addresses requests for identity data through calls, WhatsApp, social media, email, forms and familiar contacts; urgency and threats; excessive information; independent official-channel verification; and what to do after disclosure. L02 specifically covers NIN and Nigerian identity context; L03 covers NIN/BVN requests and verifying the organisation and representative.
- Knowledge checks: Four questions each in L02, L03 and L05 (12 total) test unsafe NIN/OTP requests, official-channel verification, suspicious forms and requests from apparently familiar accounts.
- Finding: Covered across existing lessons. The short source adds no distinct learning objective.

## Registry and resolver validation
- The six Module 12 records are present in `IDENTITY_DOCUMENTS_AND_VERIFICATION_LESSON_CONTENT`.
- The registry is exported from `lib/academy/index.ts`, imported by the resolver and included in `getAcademyLessonContent`.
- The reviewed lesson IDs are unique within the inspected registry; each has four structured knowledge-check questions.
- Internal `contentStatus` values are not treated as learner-access gates. The 240 Academy lessons remain live and active as previously confirmed.

## Outcome
- `id-documents`: **Covered — map only** to M12 L01.
- `identity-verification`: **Covered — map only** to M12 L03, supported by L05.
- `sensitive-identity-requests`: **Covered — map only** to M12 L05, supported by L02/L03.
- No new lesson, runtime change, production database mutation or production deployment.
- Preserve the distinction between identity information (such as NIN/BVN) and authentication secrets (such as passwords, PINs and OTPs). Do not suggest that possession of an identity number proves identity or authorises a transaction.
