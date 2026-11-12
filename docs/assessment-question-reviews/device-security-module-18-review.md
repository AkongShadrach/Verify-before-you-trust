# Module 18 Assessment Question Review — Protect Your Devices

**Repository:** `AkongShadrach/Verify-before-you-trust`  
**Branch:** `feature/pi-network-integration`  
**Source:** `lib/academy/lesson-content/devices.ts`  
**Source blob SHA:** `972b6e853df7c6971b2749b8815ac78d2822a8dd`  
**Question prefix:** `CT-A06-M18`  
**Expected and verified:** 24 questions across six lessons  
**Review status:** Complete — all 24 source questions reviewed

## 1. Source reconciliation

The earlier finding that only Module 18 Lesson 1 existed was incorrect. The corrected source manifest maps all 24 Module 18 questions in Lessons 1–6 to the registered `devices.ts` export. The same audit confirms Module 19 also has 24 questions in that file. See audit run [43184063616](https://github.com/AkongShadrach/Verify-before-you-trust/actions/runs/43184063616), commit `35c8df02d1d5500931560e08391046cb918f919e`: 240/240 lessons resolved, 960 question slots populated, zero provenance mismatches and zero question-ID/lesson mismatches.

This corrects the previous source-gap statement; no Academy source was modified.

## 2. Disposition

| Disposition | Count |
|---|---:|
| Keep | 7 |
| Revise | 7 |
| Merge | 10 |
| Exclude | 0 |
| Specialist review | 0 |
| **Total** | **24** |

## 3. Question-level review

| Source ID | Decision | Finding / destination |
|---|---|---|
| CT-A06-M18-L01-Q01 | Keep | Foundational layered-device-security definition; retain as the module's introductory competency. |
| CT-A06-M18-L01-Q02 | Keep | Correctly distinguishes a nonspecific symptom from proof of malware; retain. |
| CT-A06-M18-L01-Q03 | Revise | Reframe away from the generic unknown-APK scenario, which belongs in Module 19; test response to a deceptive device-security warning and use of built-in settings. |
| CT-A06-M18-L01-Q04 | Revise | Focus the formal copy on protecting a recovery mailbox on an accessible/shared device; avoid repeating generic password and recovery procedures from Modules 03–06. |
| CT-A06-M18-L02-Q01 | Keep | PIN as biometric fallback is a useful device-authentication competency; clarify that fallback behaviour varies by OS/device. |
| CT-A06-M18-L02-Q02 | Revise | Combine a unique device passcode with lock-screen privacy; avoid implying that one universal passcode format is suitable for every device. |
| CT-A06-M18-L02-Q03 | Revise | Use a realistic one-task lending scenario and test restricted/guest mode where available; otherwise keep the device unlocked only under the owner's control. |
| CT-A06-M18-L02-Q04 | Merge | Lock-screen previews exposing private messages or codes overlap Module 11 privacy/data exposure; preserve this source ID as provenance there. |
| CT-A06-M18-L03-Q01 | Merge | Manually opening built-in update settings is the same core action as L03-Q04; keep the more complete official-source version. |
| CT-A06-M18-L03-Q02 | Keep | Updates can remediate known vulnerabilities without guaranteeing safety; retain this precise limitation. |
| CT-A06-M18-L03-Q03 | Merge | Unsolicited APK security patch overlaps Module 19 sideloading and untrusted application-source coverage. |
| CT-A06-M18-L03-Q04 | Keep | Official update settings/manufacturer source is a clear, actionable update-channel item; retain as canonical for the lesson. |
| CT-A06-M18-L04-Q01 | Keep | Clear definition of malware; retain without suggesting that ordinary data use or battery drain is malware. |
| CT-A06-M18-L04-Q02 | Merge | Loan app requesting excessive contacts/SMS/accessibility permissions overlaps Module 19 application permissions and Module 17 deceptive installation pressure. |
| CT-A06-M18-L04-Q03 | Revise | Retain the diagnostic caution, but improve the scenario to require corroborating indicators and safe checks rather than listing generic symptoms alone. |
| CT-A06-M18-L04-Q04 | Merge | Changing an exposed password and reviewing sessions from a trusted device belongs with Module 30 compromised-account response; retain device isolation as context only. |
| CT-A06-M18-L05-Q01 | Revise | The generic compromise chain is too broad. Rewrite to test a distinct device compromise path and separate the deceptive contact, user action, resulting access and evidence. |
| CT-A06-M18-L05-Q02 | Merge | Unsolicited remote-control installation and connection code is covered by Module 17 remote-access social engineering; preserve the device safety angle in that canonical. |
| CT-A06-M18-L05-Q03 | Merge | Password reuse is already covered by Module 03 password-security canonicals; do not repeat it in a device module. |
| CT-A06-M18-L05-Q04 | Merge | Combined device/account compromise response belongs with Module 30; do not create a second general account-recovery procedure. |
| CT-A06-M18-L06-Q01 | Merge | Backup restore testing belongs with Module 39 business backup/recovery or the relevant general backup canonical in Module 32; choose the destination based on audience and avoid a business-only canonical for a personal-device competency. |
| CT-A06-M18-L06-Q02 | Merge | IMEI as a device identifier, not a public live tracker, is covered in Module 21 lost/stolen-device safety; preserve this source ID there. |
| CT-A06-M18-L06-Q03 | Keep | Preparing remote-lock capability before loss is a distinct preventive competency not directly duplicated by Module 21's incident-time remote-lock/erase decisions. Retain as a preparedness item or revise to include pre-incident setup and a safe test. |
| CT-A06-M18-L06-Q04 | Revise | Retain as a periodic personal-device maintenance routine, but distinguish it from Module 39 backup governance and Module 21 lost-device response. |

## 4. Cross-module boundaries

- **Module 03:** password creation, reuse, managers and credential exposure. Module 18 covers device-local controls.
- **Module 04:** authentication factors and MFA. Module 18 covers device unlock and local access.
- **Module 11:** lock-screen disclosure and personal information exposure.
- **Module 17:** deceptive remote-support and social-engineering techniques. Module 18 covers the device-side protection response.
- **Module 19:** app distribution, APKs, permissions, sideloading and safe app removal.
- **Module 21:** lost/stolen devices, IMEI limitations, remote lock and device recovery preparation.
- **Module 30:** compromised accounts/devices, session revocation and account recovery.
- **Module 32/39:** backup verification and restoration. Personal-device copies must not be routed into a business-only question where the competency differs.

## 5. Technical accuracy safeguards

1. A slow, hot or fast-draining phone is not proof of malware; assess corroborating evidence.
2. Biometrics may fall back to a PIN/passcode after restart, failed attempts or other platform-defined events; do not state identical behaviour for every device.
3. Updates reduce known vulnerabilities but do not guarantee that attacks cannot succeed.
4. An APK is a package format, not inherently malicious; evaluate source, publisher, integrity and update channel in Module 19.
5. Remote access should not be granted to unsolicited callers. Do not imply that knowing a bank name authenticates a caller.
6. Removing an app does not reverse credential exposure or automatically revoke sessions.
7. IMEI identifies a device for legitimate carrier/support processes; it is not a public live GPS tracking tool.
8. A factory reset may destroy evidence and does not itself secure online accounts.

## 6. Formal-bank readiness

All 24 source records have been reviewed. Candidate dispositions are not approval or publication. Any revised formal copy must preserve the source ID and lesson version, have stable independent option IDs, keep the correct answer server-side, and pass independent formal-bank review before publication.