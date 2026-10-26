# Challenge mapping review: missing security areas

Status: **proposed mapping; no database changes made**  
Target branch: `game-development`  
Scope: the 25 active challenge records that currently have no `security_area_id`. This file does not yet cover the 272 challenges that have an area but no topic.

Use existing taxonomy records only. Resolve topics by both area and topic slug because some slugs are duplicated across areas. Validate every proposed pair against the live catalogue before generating any migration. Do not update production without explicit approval.

| Challenge slug | Title | Proposed area | Proposed topic slug | Rationale |
|---|---|---|---|---|
| contain-breach-recognise-compromise | Recognise the Signs of Compromise | Incident Response & Recovery | account-compromise | Recognize and investigate a suspicious sign-in. |
| evidence-suspicious-login-alert | The Unexpected Login Alert | Incident Response & Recovery | account-compromise | Verify the alert and investigate possible account compromise through trusted controls. |
| evidence-trail-build-timeline | Build the Timeline | Incident Response & Recovery | evidence-preservation | Preserve and order incident records without overclaiming causation. |
| incident-report-establish-facts | Establish What Happened | Incident Response & Recovery | reporting-escalation | Document known facts and distinguish unknowns. |
| preserve-evidence-capture-the-screen | Capture the Full Picture | Incident Response & Recovery | evidence-preservation | Capture relevant message context and preserve the original. |
| contain-breach-limit-further-damage | Limit Further Damage | Incident Response & Recovery | account-compromise | Contain a confirmed unfamiliar account session. |
| evidence-check-login-details | Check the Login Details | Incident Response & Recovery | account-compromise | Investigate activity using the account's own security records. |
| evidence-trail-source-check | Check the Source of Each Record | Incident Response & Recovery | evidence-preservation | Distinguish primary records from forwarded, unverified material. |
| incident-report-build-timeline | Build the Incident Timeline | Incident Response & Recovery | evidence-preservation | Record events in order with accurate sources and timestamps. |
| preserve-evidence-keep-original-records | Keep the Original Record | Incident Response & Recovery | evidence-preservation | Retain the original suspicious message for reporting. |
| contain-breach-secure-trusted-device | Secure the Account from a Trusted Device | Incident Response & Recovery | account-compromise | Recover safely when the device may itself be compromised. |
| evidence-trail-preserve-notes | Record What You Observed | Incident Response & Recovery | evidence-preservation | Keep observations separate from suspicions. |
| evidence-verify-support-contact | Verify the Support Contact | Scam, Phishing & Social Engineering | fake-support | An impostor posing as support asks for an authentication code. |
| incident-report-separate-facts-assumptions | Separate Facts from Assumptions | Incident Response & Recovery | reporting-escalation | Prepare a factual report without unsupported accusations. |
| preserve-evidence-record-timestamps-references | Record the Key Details | Incident Response & Recovery | evidence-preservation | Record transaction details and references accurately. |
| contain-breach-contact-provider | Contact the Appropriate Provider | Incident Response & Recovery | financial-scam-response | Report an unauthorized transfer through verified bank channels. |
| evidence-correlate-account-activity | Connect the Account Activity | Incident Response & Recovery | account-compromise | Compare related account-security events without claiming certainty. |
| evidence-trail-correlate-alerts | Compare Independent Signals | Incident Response & Recovery | evidence-preservation | Correlate independent records carefully. |
| incident-report-prepare-clear-report | Prepare a Clear Incident Report | Incident Response & Recovery | reporting-escalation | Report scope, timeline, evidence, actions, impact and unknowns. |
| preserve-evidence-avoid-altering-device | Do Not Destroy the Trail | Incident Response & Recovery | evidence-preservation | Preserve relevant records while prioritizing account safety. |
| contain-breach-confirm-recovery | Confirm Recovery and Containment | Incident Response & Recovery | account-compromise | Verify sessions, recovery methods, MFA and connected apps after recovery. |
| evidence-avoid-false-conclusion | Avoid the False Conclusion | Incident Response & Recovery | evidence-preservation | Avoid treating approximate geolocation as proof of identity. |
| evidence-trail-supported-conclusion | Choose a Supported Conclusion | Incident Response & Recovery | evidence-preservation | Draw only conclusions supported by reliable records. |
| incident-report-lessons-prevention | Identify Lessons and Preventive Actions | Incident Response & Recovery | reporting-escalation | Convert incident findings into owned preventive actions. |
| preserve-evidence-share-securely | Share Evidence Safely | Incident Response & Recovery | evidence-preservation | Share relevant evidence only through verified channels and avoid public disclosure. |

## Validation checklist
- [ ] Confirm all 25 slugs still exist and are active.
- [ ] Resolve each topic using the proposed area plus topic slug and confirm the topic belongs to that area.
- [ ] Confirm there are no duplicate topic matches within an area.
- [ ] Review the full challenge text for the two entries assigned to Scam/Phishing or Financial response, especially `evidence-verify-support-contact` and `contain-breach-contact-provider`.
- [ ] After area mapping, assign topics to all remaining active challenges that have an area but no topic.
- [ ] Run a read-only preview and verify counts before preparing a separate migration.

## Important notes
- This is a review artifact, not a database migration.
- It intentionally preserves challenge IDs, XP, mission links, scenario links, and progress; only taxonomy references are in scope for any future migration.
- The proposed area/topic pairs still require catalogue validation. No production records have been changed.
