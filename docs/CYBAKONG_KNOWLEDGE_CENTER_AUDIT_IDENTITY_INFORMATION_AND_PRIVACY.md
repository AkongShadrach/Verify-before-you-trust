# CybaKong Knowledge Center Audit — Identity Information, Oversharing and Privacy Controls

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Sources:** Five published records inspected from production `public.knowledge_articles` using read-only SQL.  
**Disposition:** All five are covered by existing Academy lessons; map only. No new lesson or runtime expansion is justified.

## Source-to-Academy findings

| Published source slug | Primary Academy destination | Supporting destinations | Disposition |
|---|---|---|---|
| `identity-information` | M11 L01/L03/L06 | M12 L01–L05; M04 L04; M13 L03/L05 | Covered — map only |
| `oversharing-explained` | M11 L02/L04 | M13 L01/L04; M11 L05 | Covered — map only |
| `privacy-settings-explained` | M13 L02 | M13 L01/L03/L04; M06 L02 | Covered — map only |
| `sensitive-information-explained` | M11 L03 | M04 L04; M12 L01/L02/L05; M13 L05 | Covered — map only |
| `what-not-to-share-explained` | M11 L02/L03 | M04 L04; M12 L02/L05; M11 L06 | Covered — map only |

## Source-body comparison

### Identity information — `identity-information` (19,355 characters)

The source teaches information classification and risk, purpose and necessity, requester and channel verification, data minimisation, careful handling of identity documents and screenshots, redaction limits, authentication-secret boundaries, NIN/BVN caution, social engineering, online forms, job/grant/giveaway requests, workplace/customer data, children's information and post-disclosure response.

M11 L01 directly covers personal-information types, sensitivity, legitimate purposes, minimum-necessary disclosure and suspicious requests. M11 L03 covers high-impact/sensitive information and exposure consequences. M11 L06 teaches data minimisation, optional versus necessary fields, safer alternatives, redaction and trusted sharing channels. M12 L01–L05 provide the specific identity-document, NIN, requester-verification, secure-submission and suspicious-request controls; M04 L04 covers OTP/PIN boundaries. M13 L03/L05 cover app permissions and digital exposure. The source's six-question decision sequence is therefore already distributed across existing focused lessons rather than absent from the curriculum.

### Oversharing — `oversharing-explained` (2,416 characters)

The source covers posts, photos/screenshots and their backgrounds, real-time location, old posts, audience limits and the risk of combining ordinary details. M11 L02 covers publication choices, photos, location/travel, family, groups and privacy controls. M11 L04 expands the attacker's ability to combine details for social engineering, recovery clues, workplace exposure and physical-location risks. M13 L01/L04 cover digital footprints and location/metadata. The article is a concise summary of these existing objectives.

### Privacy settings — `privacy-settings-explained` (2,273 characters)

The source covers profile visibility, location permissions, search/discoverability, connected apps, contact/data syncing and periodic reviews after platform changes. M13 L02 directly covers audience visibility, profile discoverability, tagging, changing settings and limitations of privacy controls. M13 L03 covers app permissions; M13 L04 covers location; M06 L02 covers connected applications. The key warning—that privacy settings do not protect information voluntarily sent to the wrong recipient—is consistent with the existing lessons. No gap warrants a new lesson.

### Sensitive information — `sensitive-information-explained` (2,506 characters)

The source classifies high-impact information, protects authentication secrets, verifies document recipients and channels, limits copies/storage and recommends prompt action after exposure. M11 L03 covers sensitivity and consequences, authentication and financial information, document handling and exposure response. M04 L04 and M12 L01/L02/L05 provide deeper secret and identity-request controls; M13 L05 supports digital exposure review. The source does not introduce a separate learning objective.

### What not to share — `what-not-to-share-explained` (2,518 characters)

The source focuses on authentication secrets, financial information, identity documents, recovery details, unexpected requests and official submission channels. M11 L02/L03 address what should not be published or disclosed; M04 L04 covers authentication secrets; M12 L02/L05 cover NIN and suspicious identity requests; M11 L06 teaches minimum-necessary sharing and safe channels. The article is a concise reminder, not a missing standalone lesson.

## Academy content and assessment validation

- Reviewed all six M11 lesson records: L01–L06, including their headings and structured content, two practical scenarios per lesson and four knowledge-check questions per lesson (24 questions).
- Reviewed all six M13 lesson records: L01–L06, including their headings and structured content, one practical scenario per lesson and four knowledge-check questions per lesson (24 questions).
- Reviewed M12 L01–L05 and M04 L04 as supporting destinations; their four-question assessment structures were confirmed in the corresponding source files.
- Confirmed the M11, M12 and M13 content files are imported into `lib/academy/index.ts` and included in the lesson resolver.
- No duplicate lesson IDs or registry conflict was identified in these source paths.

## Editorial decision

All five sources are **covered — map only**. Their content is already taught across focused Academy lessons. In particular, the long identity-information article should not be copied wholesale into M11: its identity-document, NIN/BVN, OTP, channel-verification and minimisation material is deliberately distributed across M11, M12 and M04. This preserves clear learning objectives and avoids repeating the same warnings.

**Result:** Five sources reconciled, zero new lessons, zero runtime content changes. No production database mutation, paid API call or production deployment.
