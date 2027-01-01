# CybaKong Academy — Identity, Device and Website Safety Source Audit

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Scope:** Six Knowledge Center sources compared with Academy modules 11, 12, 13, 18, 19 and 23.  
**Status:** Initial content-level crosswalk; remaining sources still require audit.

## Crosswalk

| Knowledge Center source | Existing Academy destination | Disposition | Finding |
|---|---|---|---|
| `identity-information` — Identity Information: Share Only What Is Needed | Module 11 `protect-personal-information`; supporting Module 12 and Module 13 | **Covered / expand for local identifier detail** | Academy M11 already covers personal information, minimal disclosure, identity risks and safer sharing. Source explicitly names Nigerian identifiers such as NIN and BVN, plus passport, driver's licence, financial identifiers and document images. Verify that BVN and relevant Nigerian identity-document examples are explained accurately in M11/M12, rather than relying only on a keyword match. |
| `data-exposure` — Data Exposure: Find Information You No Longer Need to Publish | Module 13 `privacy-permissions-and-digital-exposure`; supporting M11 | **Covered / map; targeted expansion if needed** | Academy M13 is the natural destination for digital footprint, public exposure, permissions and cleanup. The source's FIND → DECIDE → REMOVE → RESTRICT → CHECK AGAIN process and examples (old posts, cloud files, public business listings, images, code repositories and location details) should be checked against M13 and added where absent. |
| `id-documents` — ID Documents: Protect Copies as Carefully as Originals | Module 12 `identity-documents-and-verification`, especially `CT-A04-M12-L01`–`L06` | **Reference-only / map to existing lesson** | The source is only 271 characters and gives a short principle: minimise copies, verify recipients, store securely and ask whether redaction/reduced copies are acceptable. Academy M12 already has a dedicated six-lesson document-handling curriculum. Use the short source as a supporting checklist, not a new lesson. |
| `device-security-explained` — Device Security | Module 18 `protect-your-devices`; supporting M19, M20 and M21 | **Covered / map; check local financial-device scenarios** | Academy device content covers the device as a gateway to email, banking, messaging, authentication, recovery and identity information; device locks, updates, permissions and exposure are represented. Keep device fundamentals in M18, unsafe installation in M19, SIM exposure in M20 and lost/stolen-device response in M21/M30. |
| `app-download-safety` — Safe Apps, APKs and Software Downloads | Module 19 `safe-applications-and-permissions`; supporting M18 | **Expand existing lessons if needed** | Academy device content already covers APKs, official app stores, permissions, accessibility, remote access and app-installation risks. The source adds a useful PAUSE → IDENTIFY → CHECK SOURCE → CHECK PUBLISHER → CHECK PURPOSE → REVIEW PERMISSIONS sequence. Ensure the existing M19 lessons teach this practical sequence and distinguish official distribution channels from links sent in messages. |
| `website-verification` — Website Verification: Check the Destination | Module 23 `website-verification-and-safe-browsing`; supporting M14 phishing and M22 network security | **Covered / map; expand for Nigerian service examples where useful** | Academy M23 is the exact destination for domain reading, destination verification, browser warnings, redirects and safe browsing. The source's key distinction—visual similarity is not proof and the actual destination matters—fits the existing lesson structure. Avoid duplicating this content in M14 beyond the message/link handoff. |

## Exact destination guidance

- M11: `CT-A04-M11-L01`–`L06` — personal information and minimising disclosure.
- M12: `CT-A04-M12-L01`–`L06` — identity documents and verification.
- M13: `CT-A04-M13-L01`–`L06` — privacy, permissions and digital exposure.
- M18: `CT-A06-M18-L01`–`L06` — device protection fundamentals.
- M19: `CT-A06-M19-L01`–`L06` — safe applications and permissions.
- M23: `CT-A06-M23-L01`–`L06` — website verification and safe browsing.

## Nigeria/Africa adaptation checks

- Explain NIN, BVN, passport, driver's licence and other identifiers accurately, and avoid suggesting that a legitimate organisation always needs a full unredacted copy.
- Teach users to verify the recipient and purpose before sending identity documents through WhatsApp, email or web forms.
- Include familiar Nigerian Android/APK distribution risks without claiming every APK is malicious; emphasise publisher, source and permissions.
- Explain how a compromised phone can expose banking apps, mobile-number recovery, OTPs and messaging sessions.
- Include local financial-service and government-service impersonation examples only when they are clearly labelled as examples and do not invent provider procedures.
- For website checks, teach learners to inspect the actual registered domain and use independently reached official apps/sites for sensitive actions.

## Audit boundary

The existing Academy curriculum has clear homes for these subjects. No new module is recommended from this batch. Final disposition depends on full comparison of the source article's steps, scenarios and caveats with each exact Academy lesson and knowledge check.
