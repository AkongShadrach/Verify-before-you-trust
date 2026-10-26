# Challenge topic mapping — batch 02

Status: **proposed mappings for review; no database changes made**  
Branch: `game-development`  
Scope: next 25 active challenges with an area but no topic, ordered by slug (offset 25). This is batch 2 of 272.

Topic slugs are proposals and must be resolved against the exact area/topic catalogue before any migration. Some mappings may need the full challenge text/options checked; title alone is not enough to certify a mapping.

| Challenge slug | Title | Current area | Proposed area | Proposed topic slug | Rationale / review note |
|---|---|---|---|---|---|
| friendly-stranger-second-v1 | The Helpful Stranger | Scam, Phishing & Social Engineering | Scam, Phishing & Social Engineering | social-engineering | Assess a friendly approach that may be manipulating the target. |
| friendly-stranger-third-v1 | The Familiar Introduction | Scam, Phishing & Social Engineering | Scam, Phishing & Social Engineering | social-engineering | Verify a claimed introduction rather than relying on familiarity. |
| gauntlet-access-app-v1 | The Helpful App | Account Security | Device & Mobile Security | app-download-safety | If the core risk is installing an untrusted app, the device area is a better fit; confirm full prompt. |
| gauntlet-access-approval-v1 | The Approval Prompt | Account Security | Account Security | mfa-authentication | Likely an unexpected authentication approval prompt; confirm whether this is MFA fatigue or a different app approval. |
| gauntlet-access-extension-v1 | The Browser Extension | Account Security | Device & Mobile Security | app-download-safety | Assess a browser extension before installation; confirm that the lesson is download/install safety rather than permissions. |
| gauntlet-access-link-v1 | The Login Link | Account Security | Network & Internet Security | website-verification | Verify a login destination before entering credentials; review whether phishing is the main lesson. |
| gauntlet-access-password-v1 | The Reused Password | Account Security | Account Security | password-credential-security | Avoid credential reuse and reduce cross-account compromise risk. |
| gauntlet-contact-bank-v1 | The Bank Call | Scam, Phishing & Social Engineering | Scam, Phishing & Social Engineering | fake-support | Verify an unexpected caller claiming to represent a bank. |
| gauntlet-contact-family-v1 | The Family Emergency | Scam, Phishing & Social Engineering | Scam, Phishing & Social Engineering | social-engineering | Verify an urgent family request using an independent contact path. |
| gauntlet-contact-manager-v1 | The Manager Message | Scam, Phishing & Social Engineering | Scam, Phishing & Social Engineering | impersonation | Independently verify a message attributed to a manager. |
| gauntlet-contact-official-v1 | The Official Notice | Scam, Phishing & Social Engineering | Scam, Phishing & Social Engineering | impersonation | Verify an unexpected official-looking notice through a trusted route. |
| gauntlet-contact-support-v1 | The Support Chat | Scam, Phishing & Social Engineering | Scam, Phishing & Social Engineering | fake-support | Verify support identity and refuse requests for secrets or remote access. |
| gauntlet-identity-id-v1 | The Identity Copy | Privacy & Personal Data | Identity Protection | id-documents | Protect copies of identity documents and restrict their use; confirm if the focus is instead document sharing/privacy. |
| gauntlet-identity-phone-v1 | The Number Change | Privacy & Personal Data | Identity Protection | identity-verification | Verify a phone-number change request where identity or account recovery may be at stake. |
| gauntlet-identity-profile-v1 | The Familiar Profile | Privacy & Personal Data | Scam, Phishing & Social Engineering | impersonation | A familiar profile may be impersonated; verify the person through another channel. |
| gauntlet-identity-public-v1 | The Public Clue | Privacy & Personal Data | Privacy & Personal Data | oversharing | Reduce information exposed publicly that could support targeting or account recovery attacks. |
| gauntlet-identity-scholarship-v1 | The Scholarship Form | Privacy & Personal Data | Scam, Phishing & Social Engineering | grant-scams | Verify scholarship legitimacy and avoid fee or data-harvesting scams; check if personal-data minimization is the primary objective instead. |
| gauntlet-money-investment-v1 | The Guaranteed Profit | Financial & Payment Security | Scam, Phishing & Social Engineering | investment-scams | Guaranteed-return claims are a common investment scam indicator; proposed area change fits scam recognition. |
| gauntlet-money-pos-v1 | The POS Confirmation | Financial & Payment Security | Financial & Payment Security | pos-safety | Verify the amount and transaction result during POS payments. |
| gauntlet-money-qr-v1 | The Payment QR | Financial & Payment Security | Financial & Payment Security | payment-verification | Confirm the payment destination and amount before paying through a QR code. |
| gauntlet-money-refund-v1 | The Refund Request | Financial & Payment Security | Scam, Phishing & Social Engineering | impersonation | Verify refund claims and requests before disclosing information or making a payment; confirm whether payment-verification is more precise. |
| gauntlet-money-vendor-v1 | The Changed Vendor Account | Financial & Payment Security | Business & Organization Security | supplier-vendor-payment-verification | Independently verify changed supplier bank details; confirm this is intended as a business/vendor scenario. |
| gauntlet-recovery-device-v1 | The Strange Device | Incident Response & Recovery | Incident Response & Recovery | device-loss-compromise | Assess an unfamiliar device connected to a possible compromise; confirm scenario context. |
| gauntlet-recovery-evidence-v1 | The Evidence Request | Incident Response & Recovery | Incident Response & Recovery | evidence-preservation | Verify the request and preserve relevant incident evidence without exposing secrets. |
| gauntlet-recovery-login-v1 | The Unknown Login | Incident Response & Recovery | Incident Response & Recovery | account-compromise | Investigate and contain a suspicious login using trusted account controls. |

## Validation status
- [x] Confirmed these 25 slugs are active, have a security area, and lack a topic at the time of read-only query.
- [x] Confirmed current area labels for all 25 records.
- [ ] Validate each proposed topic against the exact topic ID in the proposed area.
- [ ] Review flagged area changes and uncertain topics against full challenge text, options, and explanations.
- [ ] Continue with remaining 222 challenges in subsequent batches.
- [ ] Prepare a migration only after all mappings are validated and reviewed.

No production records were modified. This is a review document only.
