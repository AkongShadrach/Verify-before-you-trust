# Challenge topic mapping — batch 01

Status: **proposed mappings for review; no database changes made**  
Branch: `game-development`  
Scope: first 25 active challenges with a security area but no topic, ordered by slug. This is batch 1 of 272, not the complete mapping.

Resolve topic records by the pair (area, topic slug). Where the core lesson crosses areas, the proposed area is changed to fit the lesson rather than forcing a mismatched topic under the current area. These assignments still require exact topic-catalogue ID validation before migration.

| Challenge slug | Title | Current area | Proposed area | Proposed topic slug | Rationale / review note |
|---|---|---|---|---|---|
| business-account-contractors-v1 | The Contractor Access | Business & Organization Security | Business & Organization Security | roles-permissions | Scope contractor access to least privilege and a defined end date. |
| business-account-emergency-admin-v1 | The Emergency Admin | Business & Organization Security | Business & Organization Security | administrator-security | Secure emergency administrator access and its controls. |
| business-account-former-staff-v1 | The Former Staff Account | Business & Organization Security | Business & Organization Security | employee-onboarding-offboarding | Remove access promptly when staff leave. |
| business-account-password-spreadsheet-v1 | The Password Spreadsheet | Business & Organization Security | Business & Organization Security | business-account-security | Protect organizational credentials; avoid shared plaintext credential files. |
| business-account-shared-admin-v1 | The Shared Admin Login | Business & Organization Security | Business & Organization Security | roles-permissions | Avoid shared privileged identities and preserve accountability. |
| business-attack-breach-notice-v1 | The Supplier Breach Notice | Business & Organization Security | Business & Organization Security | business-incident-response | Assess a supplier breach and coordinate appropriate organizational response. |
| business-attack-fake-it-support-v1 | The Fake IT Support | Business & Organization Security | Scam, Phishing & Social Engineering | fake-support | The central threat is support impersonation; proposed area change needs review against the full challenge text. |
| business-attack-incident-team-v1 | The Incident Team | Business & Organization Security | Business & Organization Security | business-incident-response | Coordinate an organizational incident response. |
| business-attack-mailbox-rule-v1 | The Strange Mailbox Rule | Business & Organization Security | Business & Organization Security | business-account-security | Investigate an unexpected rule that may redirect or hide business email. |
| business-attack-ransomware-screen-v1 | The Locked Screens | Business & Organization Security | Business & Organization Security | ransomware-data-recovery | Ransomware affects organizational systems and recovery readiness. |
| business-data-customer-export-v1 | The Customer Export | Business & Organization Security | Privacy & Personal Data | data-exposure | Customer-data handling and potential exposure are the core issue; proposed area change needs review. |
| business-data-public-screen-v1 | The Public Screen | Business & Organization Security | Privacy & Personal Data | sensitive-information | Prevent sensitive business or customer data being exposed on a visible screen; proposed area change needs review. |
| business-data-usb-copy-v1 | The USB Copy | Business & Organization Security | Business & Organization Security | business-devices | Control data movement to removable media and manage organizational devices. |
| business-data-vendor-share-v1 | The Vendor Data Request | Business & Organization Security | Privacy & Personal Data | secure-file-sharing | Verify recipient and minimize data shared with an external vendor; proposed area change needs review. |
| business-data-whatsapp-document-v1 | The WhatsApp Document | Business & Organization Security | Privacy & Personal Data | secure-file-sharing | Evaluate whether sensitive organizational documents can safely be shared through the requested channel; proposed area change needs review. |
| business-executive-fake-it-v1 | The Executive IT Request | Business & Organization Security | Scam, Phishing & Social Engineering | impersonation | Executive/IT impersonation is the primary social-engineering risk; proposed area change needs review. |
| business-executive-meeting-link-v1 | The Executive Meeting Link | Business & Organization Security | Network & Internet Security | website-verification | Verify an unexpected meeting link and its destination; proposed area change needs review against scenario details. |
| business-executive-payroll-change-v1 | The Payroll Change | Business & Organization Security | Business & Organization Security | invoice-supplier-fraud | Verify sensitive payment/payroll changes using an established independent process; topic fit needs review because this is payroll rather than supplier invoicing. |
| business-executive-private-email-v1 | The Private Email Request | Business & Organization Security | Scam, Phishing & Social Engineering | impersonation | Treat an unusual request to move work to private email as a potential impersonation tactic; proposed area change needs review. |
| business-executive-secret-transfer-v1 | The Confidential Transfer | Business & Organization Security | Scam, Phishing & Social Engineering | impersonation | Independently verify a confidential or urgent transfer request attributed to an authority figure; proposed area change needs review. |
| business-invoice-bank-change-v1 | The Bank Detail Change | Business & Organization Security | Business & Organization Security | invoice-supplier-fraud | Verify supplier bank-detail changes through a known independent contact. |
| business-invoice-duplicate-v1 | The Duplicate Invoice | Business & Organization Security | Business & Organization Security | invoice-supplier-fraud | Detect and independently validate duplicate invoice/payment requests. |
| business-invoice-new-vendor-v1 | The New Vendor Account | Business & Organization Security | Business & Organization Security | invoice-supplier-fraud | Validate new vendor details before adding or paying the vendor. |
| business-invoice-urgent-payment-v1 | The Urgent Supplier Payment | Business & Organization Security | Business & Organization Security | invoice-supplier-fraud | Resist urgency and verify payment instructions independently. |
| business-invoice-verbal-change-v1 | The Verbal Instruction | Business & Organization Security | Business & Organization Security | invoice-supplier-fraud | Verify verbal instructions that change supplier or payment details using an established process. |

## Validation status
- [x] Confirmed these 25 challenge slugs are active, have a security area, and lack a topic at the time of read-only query.
- [x] Confirmed their current area is Business & Organization Security.
- [ ] Validate each proposed topic slug against the exact topic ID in the proposed area.
- [ ] Review proposed area changes against the full scenario text and available options/explanations.
- [ ] Continue with remaining 247 challenges in subsequent batches.
- [ ] Only prepare a migration after all mappings are validated and reviewed.

No production rows were modified. This file is a review artifact only.
