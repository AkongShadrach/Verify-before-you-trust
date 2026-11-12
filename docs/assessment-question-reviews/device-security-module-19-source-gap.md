# Module 19 Assessment Question Review — Safe Applications and Permissions

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Curriculum slug:** `safe-applications-and-permissions`  
**Source:** `lib/academy/lesson-content/devices.ts`  
**Source blob SHA:** `972b6e853df7c6971b2749b8815ac78d2822a8dd`  
**Question prefix:** `CT-A06-M19`  
**Expected and verified:** 24 questions across six lessons  
**Review status:** Complete — all 24 source questions reviewed

## 1. Source reconciliation

The earlier source-gap finding (0/24) was incorrect. The corrected source manifest maps all 24 Module 19 questions in Lessons 1–6 to the registered `ACADEMY_LESSON_CONTENT` export in `devices.ts`. The same file contains Module 18 and Module 21 records. Audit run [43184063616](https://github.com/AkongShadrach/Verify-before-you-trust/actions/runs/43184063616), commit `35c8df02d1d5500931560e08391046cb918f919e`, verifies all 960 question slots, all 240 lessons, and zero provenance or lesson-ID mismatches.

This supersedes the previous source-gap conclusion. It does not modify Academy lesson content or imply that these draft Academy questions are approved for formal assessment publication.

## 2. Disposition

| Disposition | Count |
|---|---:|
| Keep | 11 |
| Revise | 2 |
| Merge | 11 |
| Exclude | 0 |
| Specialist review | 0 |
| **Total** | **24** |

## 3. Question-level review

| Source ID | Decision | Finding / destination |
|---|---|---|
| CT-A06-M19-L01-Q01 | Keep | Trusted distribution route plus independent publisher confirmation is a sound starting competency. |
| CT-A06-M19-L01-Q02 | Keep | Correctly states that app-store presence is not a safety guarantee; retain the nuanced qualification. |
| CT-A06-M19-L01-Q03 | Merge | Wallet download link and bonus in a messaging group overlaps Module 27 wallet troubleshooting and Module 28 crypto scams; preserve recovery-phrase safety in Module 24. |
| CT-A06-M19-L01-Q04 | Keep — canonical | Retain as the canonical scenario for an urgent request to disable built-in protections and install an unknown package. Merge the repeated L05-Q02 and route the Module 18 APK-patch variant here. |
| CT-A06-M19-L02-Q01 | Keep | Accurate definition of APK; explicitly state that APK format itself is neither proof of malware nor proof of safety. |
| CT-A06-M19-L02-Q02 | Keep | School attendance-app deployment from an unverified WhatsApp contact is a useful organisation-specific authorisation and distribution scenario. |
| CT-A06-M19-L02-Q03 | Keep | Correctly extends supply-chain verification to future updates; retain with emphasis on trusted update channel. |
| CT-A06-M19-L02-Q04 | Merge into CT-A06-M19-L05-Q01 | General sideloading-source risk duplicates the more direct sideloading definition in L05-Q01. |
| CT-A06-M19-L03-Q01 | Keep — canonical | Retain the general least-privilege principle as the module's foundational app-permission item; more specific permission scenarios should not duplicate this definition. |
| CT-A06-M19-L03-Q02 | Merge into CT-A04-M13-L03-Q01 | This is substantively the same calculator-versus-unrelated-contacts/microphone permission scenario already canonical in Module 13. Preserve both source IDs as provenance. |
| CT-A06-M19-L03-Q03 | Merge | One-time/while-in-use permissions overlap Module 13 privacy and permission controls; preserve the temporary-access distinction there. |
| CT-A06-M19-L03-Q04 | Revise | Retain the high-risk accessibility-permission competency but make the app's stated function and required accessibility feature explicit; avoid assuming every accessibility request is malicious. Keep distinct from the generic excessive-permission scenario. |
| CT-A06-M19-L04-Q01 | Merge | Following the bank's independently reached website to its app listing is a website/domain verification competency covered in Module 23; retain the best bank-app example there. |
| CT-A06-M19-L04-Q02 | Revise | Fake app copying a trusted interface is valid but broad. Rewrite to test publisher/package identity and distinguish visual branding from independent publisher verification. |
| CT-A06-M19-L04-Q03 | Merge | Wallet support requesting recovery phrase duplicates Module 24 recovery-secret protection; retain the strongest crypto-specific canonical there. |
| CT-A06-M19-L04-Q04 | Keep | Publisher identity, independent confirmation and permission fit form a useful multi-signal assessment; retain as a synthesis item. |
| CT-A06-M19-L05-Q01 | Merge | Definition of sideloading duplicates L02-Q04; retain one concise canonical definition. |
| CT-A06-M19-L05-Q02 | Merge into CT-A06-M19-L01-Q04 | Modified APK plus request to disable protections duplicates the L01-Q04 canonical scenario. |
| CT-A06-M19-L05-Q03 | Keep | Checksum comparison using an independently verified publisher value is a distinct integrity competency. Explanation must say a matching checksum supports file-integrity comparison; it does not prove the app is benign or vulnerability-free. |
| CT-A06-M19-L05-Q04 | Keep | Internal organisation APK requires exact package/version confirmation through an authorised administrator and controlled distribution; useful enterprise-specific competency. |
| CT-A06-M19-L06-Q01 | Keep | Special accessibility/device-administrator privileges complicating removal is a distinct safe-removal scenario; direct user to documented OS guidance or trusted support. |
| CT-A06-M19-L06-Q02 | Merge | Password entered into suspicious app and post-exposure session review belongs with Module 30 compromised-account response. |
| CT-A06-M19-L06-Q03 | Merge | Factory reset may destroy evidence and does not revoke remote sessions; preserve the incident-evidence distinction in Module 32/21. |
| CT-A06-M19-L06-Q04 | Merge | Exposed wallet recovery phrase means wallet compromise; canonical secret-protection and migration response belongs with Module 24. |

## 4. Cross-module boundaries

- **Module 06:** account-level connected applications, OAuth grants and session permissions; Module 19 focuses on permissions granted on the device.
- **Module 13:** privacy settings, personal-data exposure and temporary permission choices.
- **Module 17:** social engineering that persuades users to install remote-control or malicious apps.
- **Module 18:** general device security, malware symptoms and safe device response.
- **Module 23:** website/domain verification and independently navigating to a provider's app listing.
- **Module 24:** wallet recovery phrase secrecy and response to phrase exposure.
- **Module 27/28:** wallet app authenticity, token/crypto scams and misleading reward links.
- **Module 30:** credential exposure and compromised-account response.
- **Module 32:** evidence preservation and recovery decisions.

## 5. Technical accuracy safeguards

1. An APK is an Android application package format, not inherently malware.
2. Official app-store presence is one signal, not a guarantee of safety.
3. Sideloading is not automatically malicious; assess source, publisher, integrity, need, permissions and update channel.
4. A checksum is useful only when the expected value comes from an independently verified publisher channel. A match does not prove software is safe.
5. Accessibility and device-administrator privileges can be powerful; do not imply that every app requesting accessibility access is malicious. Evaluate the stated function and trustworthiness.
6. Permission fit depends on the application's actual feature set and OS behaviour; avoid universal claims based solely on app category.
7. Uninstalling an app does not undo credential or wallet-secret disclosure and does not automatically revoke online sessions.
8. A factory reset can destroy evidence and does not automatically secure remote accounts or revoke sessions.
9. Once a wallet recovery phrase is exposed, do not reuse it or send it to support; follow trusted wallet guidance to secure remaining assets using new recovery material.

## 6. Formal-bank readiness

All 24 questions have editorial dispositions. Merges must resolve to one final canonical assessment item, preserving every source ID as provenance. Revised copies remain independent from Academy source content. No item is approved or published by this review alone.