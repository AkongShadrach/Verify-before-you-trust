# General Learning Center Page 18 Audit — Verify the Website

**Source page:** `verify-the-website` (Page 18)  
**Learning path:** Devices  
**Source area:** Network & Internet Security  
**Primary Academy destination:** Module 23 — Safe Browsing and Website Verification (`CT-A06-M23-L01` through `CT-A06-M23-L06`) in `lib/academy/lesson-content/browsing.ts`.

## Source objective

Teach learners to inspect the exact domain, destination, redirects and trust signals before entering credentials, payment details or personal information. The source also recommends independent verification and, where appropriate, the VBYT link checker.

Knowledge article: `website-verification`.

Source scenario slugs:
- `lookalike-domain`
- `misleading-subdomain`
- `http-login`
- `padlock-is-not-proof`
- `browser-security-warning`
- `shortened-link-destination`
- `search-result-ad-link`
- `qr-code-login`
- `malicious-download-button`
- `domain-expiry-warning`
- `bank-alert-link`
- `fake-grant-link`
- `delivery-fee-link`
- `bank-kyc-link`

## Academy lesson-by-lesson comparison

The Academy registry exports and imports `BROWSING_LESSON_CONTENT` in `lib/academy/index.ts`, and `getAcademyLessonContent` includes it in the lookup chain. Unlike the unusual Module 19 placement flagged in Page 17, the six M23 lesson IDs are distinct top-level records in the browsing content file.

| Academy lesson | Verified coverage | Knowledge-check decision |
|---|---|---|
| M23 L01 — Safe browsing foundations | Browser role and limits, common risks, exact domain, links/shorteners/redirects, HTTPS limitations, site requests, downloads, permissions, privacy and response after interaction. | Reach the bank independently; understand that HTTPS proves an encrypted connection, not legitimacy; refuse irrelevant microphone permission; understand incognito limitations. |
| M23 L02 — HTTPS, TLS and certificates | Connection encryption, certificates, browser indicators, certificate warnings, mixed content, limits of encryption and independent organisation verification. | Interpret a valid certificate on a suspicious investment site correctly; stop at a bank certificate warning rather than bypassing it. |
| M23 L03 — Domain and identity verification | Complete hostname, registered domain, subdomains, paths, search results, copied identities, page behaviour, independent evidence and careful use of URL reputation tools. | Identify the registered domain in a misleading hostname; reject requests for card PIN and OTP; do not rely on one clean reputation result. |
| M23 L04 — Browser security warnings | Certificate, deceptive-site, phishing and download warnings; permission prompts; fake virus alerts; public/managed network warnings and safe response. | Do not bypass a deceptive-site warning; reject fake support alerts that ask for remote-access software; grant camera/microphone only when justified and trusted. |
| M23 L05 — Redirects and shortened links | Redirect chains, suspicious patterns, shortened/tracking links, final destination checks, sensitive information in URLs, safe response and authorised security analysis. | Understand that redirects can be legitimate; reject a wallet page asking for a recovery phrase; do not submit private password-reset/invitation URLs to public scanners. |
| M23 L06 — Safe-browsing routine | Risk-based checks, repeatable `STOP, CHECK, VERIFY, DECIDE, REPORT` routine, browser/device readiness, shared-device safety, responsible forwarding and incident response. | Verify a grant form independently; respond to exposed credentials; apply the five-step routine under pressure. |

## Scenario coverage and practical relevance

The 14 source scenarios map naturally to the six M23 skills: lookalike and misleading domains; HTTP and padlock misconceptions; browser warnings; shortened links and redirects; search advertisements and QR logins; malicious download buttons; and Nigerian-facing bank alert, KYC, grant and delivery-fee lures.

Academy scenarios include a fake delivery notice requesting a small fee, a fake investment portal with a valid certificate, a cloned mobile banking login, a browser-blocked supposed bank login, a wallet destination change, and a grant link shared in a community group. These examples directly exercise the source page's intended decisions.

## Important technical and safety distinctions

- HTTPS/TLS encrypts the connection and helps authenticate a domain under the certificate system; it does not certify that the organisation, offer, page content or payment request is honest.
- Read the hostname from right to left to identify the registrable domain; a trusted brand name appearing as a subdomain or path does not make the attacker-controlled domain genuine.
- Redirects are not inherently malicious. Check the final destination and the reason for the redirect.
- A URL reputation scanner is one signal, not a guarantee. A clean result cannot prove safety, and private reset/invitation URLs may contain secrets and should not be submitted to public scanners.
- Browser warnings should not be casually bypassed, especially on banking or account sign-in pages.
- Do not enter card PINs, OTPs or wallet recovery phrases into unsolicited pages. Verify through an independently reached official service.
- QR codes, search ads and shortened links conceal the destination until inspected; treat them as links, not as proof of trust.

## Editorial quality assessment

The six lessons provide a coherent progression from basic browsing decisions to connection security, domain verification, browser warnings, redirect analysis and a repeatable safety routine. Their four-question checks test concrete decisions rather than vocabulary alone.

The source page's concise outcome is fully represented; no additional lesson is justified. Future editorial compression may reduce repeated cautions across L01–L06, but should preserve the distinct technical skills and the privacy warning about submitting secret-bearing URLs to public scanners.

The source points to `/link-checker` as an optional verification aid. This audit confirms that recommendation in the source curriculum, not the current runtime availability or correctness of that route/tool. That requires a separate route and end-to-end product check.

## Disposition

**Existing Module 23 content covers the Page 18 objective; no new lesson or runtime code change is required.** The six M23 records are explicitly exported and included in the Academy lesson resolver. No production deployment or production database mutation was performed.

**General Learning Center detailed audits:** 18 of 24 completed; 6 remain.
