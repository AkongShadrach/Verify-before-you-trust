# Module 22 Assessment Question Review — Network and Internet Safety

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum module:** 22 — Network and Internet Safety  
**Source:** `lib/academy/lesson-content/network.ts`  
**Questions reviewed:** 24 across 6 lessons

## 1. Review outcome

| Disposition | Count |
|---|---:|
| Keep | 18 |
| Revise | 4 |
| Merge | 2 |
| Exclude | 0 |
| Specialist review required | 0 |
| **Total** | **24** |

All six lessons and all 24 source questions are available. The module has a sound progression from network fundamentals through public Wi-Fi, attacker techniques, TLS/HTTPS, shared networks and ongoing network hygiene.

Two pairs repeat the same core competency closely enough to consolidate in the independent formal bank:
- L02-Q03 and L04-Q03 both test the limitations and trust model of a VPN.
- L02-Q02 and L03-Q02 both test an unexpected hotspot portal asking for a primary/work password and one-time code.

Four other questions are recommended for revision to make their decision-making more specific and reduce overlap with the website-verification, privacy and network-monitoring topics in adjacent modules.

Merges apply only to independent formal-assessment copies. All original Academy questions and source IDs remain unchanged and traceable.

## 2. Question-by-question review

### Lesson 1 — Understanding Network and Internet Security

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M22-L01-Q01 | Revise | The definition is correct but broad. A scenario should test how network controls protect traffic and connected assets without promising that they authenticate every website or prevent every attack. |
| CT-A06-M22-L01-Q02 | Keep | Strong segmentation example with clear business relevance: guest devices should not have unnecessary paths to POS equipment. |
| CT-A06-M22-L01-Q03 | Keep | Good foundational router hygiene: change default administrator credentials and apply trusted firmware updates. |
| CT-A06-M22-L01-Q04 | Revise | The conclusion is correct but overlaps Module 23's website-verification scope. Refocus on the fact that joining a familiar Wi-Fi network does not make other devices on it trustworthy. |

**Proposed rewrite — CT-A06-M22-L01-Q01**

A small organisation connects staff laptops, payment equipment and visitor phones to the internet. Which approach best reduces the chance that a problem on one less-trusted device spreads to sensitive systems?

A. Put every device on one unrestricted network  
B. Separate systems according to their purpose and trust level, restrict unnecessary traffic between them and maintain secure configurations  
C. Hide the Wi-Fi network name and leave all devices unrestricted  
D. Use one shared administrator password for every device

**Correct option:** B  
**Explanation:** Network segmentation and access restrictions reduce unnecessary paths between less-trusted devices and sensitive systems. They are layers of protection, not a guarantee that compromise is impossible.

**Proposed rewrite — CT-A06-M22-L01-Q04**

You connect to the genuine guest Wi-Fi at a hotel. Which assumption should you avoid?

A. The network may provide internet access  
B. Other devices on the same network should automatically be treated as trusted  
C. Your device should still use its firewall and current security settings  
D. You should continue checking the legitimacy of services you access

**Correct option:** B  
**Explanation:** A genuine guest network does not make every connected device trustworthy. Use appropriate device protections and avoid unnecessary local sharing.

### Lesson 2 — Understanding Public Wi-Fi Risks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M22-L02-Q01 | Keep | Good practical method for confirming the exact hotspot name through a venue's independently verified channel. |
| CT-A06-M22-L02-Q02 | Keep — canonical credential-harvesting item | Clear and useful warning against a captive portal requesting an email password and OTP. Retain as the canonical unexpected-hotspot credential request question. |
| CT-A06-M22-L02-Q03 | Merge into CT-A06-M22-L04-Q03 | Both questions test what a VPN does and does not guarantee. Retain L02-Q03 as merged provenance; use the more complete VPN trust-model item in L04-Q03 as canonical. |
| CT-A06-M22-L02-Q04 | Keep | Appropriate response after entering a password into a suspicious hotspot portal: use a trusted connection, change exposed credentials, revoke unfamiliar sessions and review activity. |

### Lesson 3 — How Attackers Exploit Insecure Networks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M22-L03-Q01 | Keep | Correct definition of an evil-twin hotspot. |
| CT-A06-M22-L03-Q02 | Merge into CT-A06-M22-L02-Q02 | It tests essentially the same unexpected portal credential-and-OTP harvesting decision as L02-Q02. The work-password setting does not create a sufficiently different competency. Retain this source ID as merged provenance. |
| CT-A06-M22-L03-Q03 | Keep | Accurate explanation of DNS manipulation and the risk of being directed to an unintended destination. |
| CT-A06-M22-L03-Q04 | Keep | Strong authorisation boundary: record observations and report through the network owner/security team rather than intercepting traffic or scanning other users. |

### Lesson 4 — Understanding Secure Connections

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M22-L04-Q01 | Keep | Accurate summary of HTTPS/TLS protections and the limit of what a certificate establishes. |
| CT-A06-M22-L04-Q02 | Keep | Good distinction between encrypted connection and legitimacy of an investment offer or organisation. |
| CT-A06-M22-L04-Q03 | Keep — canonical VPN item | Retain as the canonical VPN question because it explicitly tests the encrypted tunnel and the trust placed in the VPN endpoint/provider. |
| CT-A06-M22-L04-Q04 | Keep | Correct action for an unexpected certificate warning on a sensitive banking service. Avoids teaching users to bypass the warning. |

### Lesson 5 — Safe Internet Use on Shared Networks

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M22-L05-Q01 | Keep | Correct use of a public/untrusted network profile where the operating system offers this choice. |
| CT-A06-M22-L05-Q02 | Revise | Useful least-privilege sharing scenario, but it is more directly about data access than network safety. Make the network-sharing consequence and approved channel explicit. |
| CT-A06-M22-L05-Q03 | Keep | Good reason to disable unneeded file/printer sharing on unfamiliar networks; explanation appropriately avoids promising complete protection. |
| CT-A06-M22-L05-Q04 | Keep | Technically balanced: same-network presence does not automatically expose all traffic or devices, but exposed services can create vulnerabilities. |

**Proposed rewrite — CT-A06-M22-L05-Q02**

A school employee needs to send one approved report while connected to the school's shared Wi-Fi. The folder containing the report also includes confidential student records. What is the safest method?

A. Enable broad network discovery and share the whole folder with every connected device  
B. Use the school's approved file-sharing service, select only the intended report and grant access only to the authorised recipient  
C. Rename the folder to make it difficult to find  
D. Disable the device firewall so the recipient can connect directly

**Correct option:** B  
**Explanation:** Use an approved service and the narrowest necessary access. A shared network is not a reason to expose an entire folder or disable device protections.

### Lesson 6 — Building a Safer Network Usage Routine

| Source ID | Decision | Finding |
|---|---|---|
| CT-A06-M22-L06-Q01 | Keep | Good purpose of a network baseline: compare expected configuration with later changes that warrant investigation. |
| CT-A06-M22-L06-Q02 | Revise | Correctly cautions against accusing someone based on an unfamiliar device name, but the safest response should include checking the router's device details and asking the authorised owner/admin to validate it. |
| CT-A06-M22-L06-Q03 | Keep | Strong fake-ISP support scenario and independent verification response. |
| CT-A06-M22-L06-Q04 | Keep | Appropriate routine maintenance question that respects authorisation and avoids weakening encryption. |

**Proposed rewrite — CT-A06-M22-L06-Q02**

A router's device list shows an unfamiliar name. You do not recognise it, but several family members and visitors use the network. What is the best next step?

A. Assume it is an attacker and publicly accuse a neighbour  
B. Attempt to connect to the unfamiliar device and inspect its files  
C. Check available device details and ask the network owner or administrator to confirm whether it is an authorised device before taking proportionate action  
D. Disable Wi-Fi security so the device disconnects

**Correct option:** C  
**Explanation:** Device names may be generic, randomised or changed by privacy features. Confirm ownership and authorisation before acting; do not probe another person's device without permission.

## 3. Consolidation and provenance map

| Canonical formal-bank item | Source retained | Source merged |
|---|---|---|
| Unexpected hotspot portal asks for email/work password and OTP | CT-A06-M22-L02-Q02 | CT-A06-M22-L03-Q02 |
| VPN encrypted tunnel and provider trust limitations | CT-A06-M22-L04-Q03 | CT-A06-M22-L02-Q03 |

Keep both merged source IDs in the formal assessment provenance map. Do not delete or alter their Academy lesson records. If the formal-bank authoring system requires a source record for every assessment item, store the merged source IDs as aliases/provenance references to the canonical item rather than publishing duplicate questions.

## 4. Cross-module boundaries

| Related module | Shared subject | Module 22 boundary |
|---|---|---|
| Module 06 — Account Sessions and Connected Applications | Session revocation after credential exposure | Module 22 identifies credential exposure through a hotspot portal; Module 06 owns the broader session and connected-app lifecycle. |
| Module 13 — Privacy, Permissions and Digital Exposure | Data exposure and permissions | Module 22 covers network sharing and local network exposure; Module 13 owns privacy settings and broader digital-footprint controls. |
| Module 14 — Recognise Phishing Messages | Fake login pages and credential harvesting | Module 14 owns message-based phishing. Module 22 tests captive portals, hotspot impersonation and network context. |
| Module 17 — Specialised Social Engineering Scams | Fake ISP support and remote-access pressure | Module 17 owns the impersonation technique; Module 22 owns safe network administration and independent provider verification. |
| Module 18 — Protect Your Devices | Firewalls, updates and device configuration | Module 18 owns general device security. Module 22 applies those controls to network profiles, sharing and router settings. |
| Module 20 — SIM and Mobile Security | Mobile-network and telecom protections | Module 20 owns SIM/number security. Module 22 owns Wi-Fi, DNS, local networks, routers and VPNs. |
| Module 21 — Lost, Stolen and Shared Devices | Shared computers and public-device use | Module 21 owns shared-device session safety. Module 22 owns the risks and controls of shared network environments. |
| Module 23 — Website Verification and Safe Browsing | HTTPS, certificates, domain authenticity and browser warnings | Module 22 explains transport/network protections; Module 23 owns domain inspection, suspicious redirects and website legitimacy. |
| Module 36 — Business Security Foundations | Network segmentation and business asset protection | Module 22 teaches baseline network controls; business modules may apply them to organisation-wide risk management. |

## 5. Technical accuracy and safety notes

1. **Network security scope:** Network controls protect infrastructure, traffic and connected assets; they do not guarantee that every destination or user is trustworthy.
2. **Segmentation:** Separating guest, staff and sensitive equipment networks can reduce lateral access paths. Do not claim segmentation alone prevents compromise.
3. **Router security:** Change default administrative credentials, use supported firmware from the vendor's trusted channel, disable unnecessary remote administration and use strong modern Wi-Fi security where supported.
4. **Public hotspot identity:** SSIDs and logos can be copied. Confirm the exact network through venue staff or an independently verified official channel.
5. **Captive portals:** Ordinary guest Wi-Fi should not require a user's primary email password, banking PIN or one-time authentication code. Some legitimate portals may request limited registration information; assess what is being requested and why.
6. **Evil twins:** An evil-twin hotspot imitates a legitimate network to attract connections. Do not imply that every similarly named hotspot is malicious without verification.
7. **VPNs:** A VPN creates a protected tunnel between the device and its endpoint. It changes which provider is trusted with some connection information and does not stop phishing, malware, unsafe downloads or fraudulent services.
8. **DNS manipulation:** DNS changes or forged responses can direct a device to an unintended destination. DNS encryption can protect parts of the resolver path but does not prove that the destination or organisation is legitimate.
9. **HTTPS/TLS:** TLS helps protect confidentiality and integrity in transit and authenticate the domain in the certificate. It does not certify an organisation's honesty, licence, investment claims or safety.
10. **Certificate warnings:** Do not instruct learners to bypass unexpected warnings on sensitive services or install certificates supplied by an unverified pop-up or caller.
11. **Public network profiles:** A public/untrusted profile generally reduces discoverability and sharing defaults where supported. Operating-system wording and controls vary.
12. **Local network visibility:** Devices on the same Wi-Fi do not automatically have access to each other's files or all traffic. Firewalls, encryption, service exposure and permissions matter.
13. **Authorised monitoring:** Learners should not capture other users' traffic, scan devices or attempt router access without explicit authority. Preserve observations and report through the owner or authorised security team.
14. **Device inventory:** Router names and MAC addresses can be randomised or generic. An unfamiliar label alone is not proof of an intruder.
15. **Network baselines:** A baseline helps identify changes for investigation; it does not guarantee that a network is secure or that every unauthorised device will be detected.
16. **ISP support:** A provider representative should not need the subscriber to disclose an administrator password or OTP or disable security controls through an unsolicited call.
17. **Credential exposure:** If a password was entered into a suspicious portal, treat it as exposed. Change it through the official service from a trusted connection, revoke unfamiliar sessions and review account activity.
18. **Shared files:** Grant access to the specific file and recipient required. Do not expose whole folders or disable firewalls simply to make sharing easier.

No current question requires specialist escalation. Any future item making a specific claim about a named ISP's portal, router feature, regulator, public hotspot policy or local network law should be validated against current provider or authoritative documentation before formal publication.

## 6. Formal assessment-bank implementation

- Keep all 24 Academy source questions unchanged.
- Create independent formal assessment copies.
- Apply the four proposed rewrites to L01-Q01, L01-Q04, L05-Q02 and L06-Q02.
- Consolidate L02-Q03 into L04-Q03 and L03-Q02 into L02-Q02, retaining both merged source IDs in provenance.
- Keep the primary domain as **Network and Internet Security**; optional secondary tags may include Device Security, Privacy and Account Security.
- Use stable option IDs and keep correct-answer mappings server-side.
- Randomise question and option order while preserving the answer mapping.
- Require independent formal-bank approval and publication as separate lifecycle steps.
- Preserve immutable question/option snapshots for completed attempts.

## 7. Final recommendation

**Recommended disposition: 18 keep, 4 revise, 2 merge, 0 exclude, 0 specialist escalation.**

Module 22 provides a solid foundation in network security and shared-network safety. The two consolidations remove repeated VPN and captive-portal credential-harvesting questions while preserving provenance. The four rewrites strengthen segmentation, trust boundaries, safe sharing and responsible device identification.

This review is an editorial recommendation only. It does not approve or publish the formal assessment items and does not modify Academy source content.

**Next module:** Module 23 — Website Verification and Safe Browsing.
