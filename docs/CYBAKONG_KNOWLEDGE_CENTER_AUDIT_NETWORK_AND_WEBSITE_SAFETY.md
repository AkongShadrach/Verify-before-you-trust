# CybaKong Academy — Knowledge Center Audit: Network and Website Safety

**Date:** 2027-01-01  
**Branch:** `feature/cybakong-ai-gateway`  
**Sources:** Five published rows from production `public.knowledge_articles`, read-only.  
**Disposition:** All five are covered by existing Academy lessons; map only. No new lesson or runtime expansion is justified.

## Sources and exact Academy destinations

| Published Knowledge Center source | Existing Academy destination | Disposition |
|---|---|---|
| `network-internet-security-explained` — Network & Internet Security: Verify the Connection Before You Trust It | M22 L01–L06 (`CT-A06-M22-L01`–`L06`) | Covered — map only |
| `public-wifi` — Public Wi-Fi: Verify Before You Connect | M22 L02 and L05 | Covered — map only |
| `safe-browsing` — Safe Browsing: Treat the Web as Untrusted | M23 L01–L06 (`CT-A06-M23-L01`–`L06`) | Covered — map only |
| `secure-connections` — Secure Connections: Respect Browser Warnings | M22 L04; M23 L02 and L04 | Covered — map only |
| `website-verification` — Website Verification: Check the Destination | M23 L01, L03, L04, L05 and L06 | Covered — map only |

## Comparison findings

### Network security and public Wi-Fi

The long-form network source covers network components and trust boundaries, router and Wi-Fi configuration, public and shared networks, lookalike hotspots, HTTPS and VPN limitations, DNS, browser warnings, device and application risks, downloads, and safe response after credential exposure.

Module 22 addresses these objectives across six distinct lessons:
- L01 establishes network components, trust boundaries, router security, device protection and safe response.
- L02 focuses on public Wi-Fi verification, captive portals, VPN/HTTPS limitations and credential exposure.
- L03 covers evil-twin hotspots, interception, DNS manipulation, local-network deception and safe investigation.
- L04 explains HTTPS/TLS, certificates, encryption, VPNs and browser warnings without confusing connection security with destination trust.
- L05 covers shared-device and shared-network exposure, file/printer sharing, guest isolation and safe handling of sensitive information.
- L06 consolidates a repeatable network-security baseline, review routine and incident response.

The concise public-Wi-Fi source adds no distinct learning objective beyond M22 L02/L05. The existing lessons include a practical airport lookalike-hotspot scenario and four decision-based questions each.

### Safe browsing, secure connections and website verification

The long-form website-verification source stresses exact-domain inspection, subdomains, lookalike domains, destination and purpose matching, independent verification, URL-analysis limitations, redirects, shortened links and QR codes, sensitive login/payment/document requests, and recovery after interacting with a suspicious page.

Module 23 provides a coherent progression:
- L01 establishes safe browsing, link and domain checks, downloads, permissions and recovery after interaction.
- L02 explains HTTPS/TLS, certificates, browser indicators and the limits of encryption.
- L03 teaches detailed domain and destination verification, subdomain interpretation, independent evidence and careful use of URL reputation tools.
- L04 covers certificate, deceptive-site, download and permission warnings, including fake security pop-ups.
- L05 focuses on redirects, shortened links, final destinations, sensitive URL exposure and authorised investigation.
- L06 integrates a practical STOP, CHECK, VERIFY, DECIDE, REPORT routine and safe sharing/reporting behaviour.

The concise safe-browsing and secure-connections sources are supporting references for these existing lessons, not separate lesson objectives. The detailed website-verification source is already represented by the M23 sequence and its scenario-based assessments.

## Assessment and registry verification

- Inspected all six lesson records in `network.ts` and all six in `browsing.ts`.
- Confirmed all 12 lesson IDs are unique and present in the Academy resolver.
- Confirmed 24 knowledge-check questions in M22 and 24 in M23 (48 total), with four questions per lesson.
- Confirmed six practical scenarios in each module (12 total), including the two airport hotspots, a lookalike hotspot targeting a business, a fake investment portal with a valid certificate, a cloned mobile-banking login, a blocked bank-login page and a suspicious grant application link.
- Confirmed both module registries are exported and imported by `lib/academy/index.ts`, and both are included in `getAcademyLessonContent`.

## Editorial decision

**No runtime change.** Existing coverage is more substantial than the short reference articles and sufficiently addresses the long-form source objectives. Adding another lesson would duplicate the curriculum. The existing content is comprehensive; any later compression should remove repeated explanations without collapsing the distinct network, connection, browsing and destination-verification skills.

No production database rows were changed. No paid API was called. No production deployment was performed.
