# CybaKong Academy — Existing 240-Lesson Inventory

**Date:** 2027-01-01
**Source:** `lib/academy/curriculum.ts`, `lib/academy/index.ts`, and `lib/academy/lesson-content/*.ts` on `feature/cybakong-ai-gateway`.
**Purpose:** Exact destinations for the cross-source reconciliation. This is a source-code inventory, not an access-control or publishing-status report.

## Inventory summary

- 9 learning paths.
- 40 Academy modules.
- 240 lesson slots (six per module).
- The lesson-content directory contains 39 TypeScript files; `devices.ts` serves modules 18, 19 and 21, explaining why there are fewer content files than modules.
- Lesson-content records are keyed by exact `CT-Axx-Mxx-Lxx` lesson IDs. Preserve these IDs when expanding existing lessons.
- The project owner confirms all learner-facing Academy lessons are live and active. Internal `contentStatus` labels are editorial metadata and must not be used to hide lessons or infer learner access.

## Exact Academy lesson inventory

| Module | Path | Module title | Exact module slug | Lesson ID | Existing lesson title | Content source file |
|---|---|---|---|---|---|---|
| 01 | start-here | The Verification Mindset | `the-verification-mindset` | `CT-A01-M01-L01` | Verify Before You Trust: The Security Mindset | `verification-mindset.ts` |
| 01 | start-here | The Verification Mindset | `the-verification-mindset` | `CT-A01-M01-L02` | Evidence Versus Appearance: What Should You Believe? | `verification-mindset.ts` |
| 01 | start-here | The Verification Mindset | `the-verification-mindset` | `CT-A01-M01-L03` | Identify the Claim Before Accepting It | `verification-mindset.ts` |
| 01 | start-here | The Verification Mindset | `the-verification-mindset` | `CT-A01-M01-L04` | Verify Information Through Independent Channels | `verification-mindset.ts` |
| 01 | start-here | The Verification Mindset | `the-verification-mindset` | `CT-A01-M01-L05` | Check the Source, Context and Destination | `verification-mindset.ts` |
| 01 | start-here | The Verification Mindset | `the-verification-mindset` | `CT-A01-M01-L06` | Make Verification a Daily Security Habit | `verification-mindset.ts` |
| 02 | start-here | Recognising Pressure and Manipulation | `recognising-pressure-and-manipulation` | `CT-A01-M02-L01` | Slow Down Under Pressure | `pressure-manipulation.ts` |
| 02 | start-here | Recognising Pressure and Manipulation | `recognising-pressure-and-manipulation` | `CT-A01-M02-L02` | Urgency: Why Scammers Want You to Rush | `pressure-manipulation.ts` |
| 02 | start-here | Recognising Pressure and Manipulation | `recognising-pressure-and-manipulation` | `CT-A01-M02-L03` | Fear, Threats and Emotional Manipulation | `pressure-manipulation.ts` |
| 02 | start-here | Recognising Pressure and Manipulation | `recognising-pressure-and-manipulation` | `CT-A01-M02-L04` | Authority and Familiarity: When Trust Is Exploited | `pressure-manipulation.ts` |
| 02 | start-here | Recognising Pressure and Manipulation | `recognising-pressure-and-manipulation` | `CT-A01-M02-L05` | Rewards, Promises and the Attraction of Easy Gains | `pressure-manipulation.ts` |
| 02 | start-here | Recognising Pressure and Manipulation | `recognising-pressure-and-manipulation` | `CT-A01-M02-L06` | Recognising Manipulation Before Making a Decision | `pressure-manipulation.ts` |
| 03 | accounts | Password Security | `password-security` | `CT-A02-M03-L01` | Understanding Password Security | `password-security.ts` |
| 03 | accounts | Password Security | `password-security` | `CT-A02-M03-L02` | Create Strong and Unique Passwords | `password-security.ts` |
| 03 | accounts | Password Security | `password-security` | `CT-A02-M03-L03` | Why Password Reuse Puts Multiple Accounts at Risk | `password-security.ts` |
| 03 | accounts | Password Security | `password-security` | `CT-A02-M03-L04` | Password Managers and Secure Storage | `password-security.ts` |
| 03 | accounts | Password Security | `password-security` | `CT-A02-M03-L05` | Recognising Password Exposure and Credential Leaks | `password-security.ts` |
| 03 | accounts | Password Security | `password-security` | `CT-A02-M03-L06` | Protecting Passwords from Theft and Exposure | `password-security.ts` |
| 04 | accounts | Strong Authentication and MFA | `strong-authentication-and-mfa` | `CT-A02-M04-L01` | Understanding Strong Authentication | `strong-authentication.ts` |
| 04 | accounts | Strong Authentication and MFA | `strong-authentication-and-mfa` | `CT-A02-M04-L02` | How Multi-Factor Authentication Works | `strong-authentication.ts` |
| 04 | accounts | Strong Authentication and MFA | `strong-authentication-and-mfa` | `CT-A02-M04-L03` | Authenticator Apps, SMS Codes and Security Keys | `strong-authentication.ts` |
| 04 | accounts | Strong Authentication and MFA | `strong-authentication-and-mfa` | `CT-A02-M04-L04` | Protect OTPs, PINs and Authentication Secrets | `strong-authentication.ts` |
| 04 | accounts | Strong Authentication and MFA | `strong-authentication-and-mfa` | `CT-A02-M04-L05` | Recognising MFA Fatigue and Approval Scams | `strong-authentication.ts` |
| 04 | accounts | Strong Authentication and MFA | `strong-authentication-and-mfa` | `CT-A02-M04-L06` | Responding to Unexpected MFA Prompts | `strong-authentication.ts` |
| 05 | accounts | Secure Account Recovery | `secure-account-recovery` | `CT-A02-M05-L01` | Secure the Recovery Route | `secure-account-recovery.ts` |
| 05 | accounts | Secure Account Recovery | `secure-account-recovery` | `CT-A02-M05-L02` | Protect Recovery Email Addresses and Phone Numbers | `secure-account-recovery.ts` |
| 05 | accounts | Secure Account Recovery | `secure-account-recovery` | `CT-A02-M05-L03` | Recovery Codes and Backup Access Methods | `secure-account-recovery.ts` |
| 05 | accounts | Secure Account Recovery | `secure-account-recovery` | `CT-A02-M05-L04` | Recognising Fake Account Recovery Requests | `secure-account-recovery.ts` |
| 05 | accounts | Secure Account Recovery | `secure-account-recovery` | `CT-A02-M05-L05` | What to Do When Your Recovery Details Are Compromised | `secure-account-recovery.ts` |
| 05 | accounts | Secure Account Recovery | `secure-account-recovery` | `CT-A02-M05-L06` | Build a Safe Account Recovery Plan | `secure-account-recovery.ts` |
| 06 | accounts | Account Sessions and Connected Applications | `account-sessions-and-connected-applications` | `CT-A02-M06-L01` | Active Sessions: Who Is Signed In? | `account-sessions-and-connected-applications.ts` |
| 06 | accounts | Account Sessions and Connected Applications | `account-sessions-and-connected-applications` | `CT-A02-M06-L02` | Connected Apps: What Has Access to Your Account? | `account-sessions-and-connected-applications.ts` |
| 06 | accounts | Account Sessions and Connected Applications | `account-sessions-and-connected-applications` | `CT-A02-M06-L03` | Review and Revoke Unnecessary Access | `account-sessions-and-connected-applications.ts` |
| 06 | accounts | Account Sessions and Connected Applications | `account-sessions-and-connected-applications` | `CT-A02-M06-L04` | Protect Accounts on Shared Devices | `account-sessions-and-connected-applications.ts` |
| 06 | accounts | Account Sessions and Connected Applications | `account-sessions-and-connected-applications` | `CT-A02-M06-L05` | Recognising Unfamiliar Sessions and Connected-App Activity | `account-sessions-and-connected-applications.ts` |
| 06 | accounts | Account Sessions and Connected Applications | `account-sessions-and-connected-applications` | `CT-A02-M06-L06` | Maintain a Regular Account Access Review | `account-sessions-and-connected-applications.ts` |
| 07 | money | Verify Before You Pay | `verify-before-you-pay` | `CT-A03-M07-L01` | Verify Before You Pay | `verify-before-you-pay.ts` |
| 07 | money | Verify Before You Pay | `verify-before-you-pay` | `CT-A03-M07-L02` | Confirm the Recipient Before Sending Money | `verify-before-you-pay.ts` |
| 07 | money | Verify Before You Pay | `verify-before-you-pay` | `CT-A03-M07-L03` | Independently Verify New or Changed Payment Details | `verify-before-you-pay.ts` |
| 07 | money | Verify Before You Pay | `verify-before-you-pay` | `CT-A03-M07-L04` | Verify Payment Requests Through Trusted Channels | `verify-before-you-pay.ts` |
| 07 | money | Verify Before You Pay | `verify-before-you-pay` | `CT-A03-M07-L05` | Recognise Payment Pressure and Last-Minute Changes | `verify-before-you-pay.ts` |
| 07 | money | Verify Before You Pay | `verify-before-you-pay` | `CT-A03-M07-L06` | Make a Safe Payment Decision | `verify-before-you-pay.ts` |
| 08 | money | Payment Confirmation and Evidence | `payment-confirmation-and-evidence` | `CT-A03-M08-L01` | A Payment Screenshot Is Not Proof | `payment-confirmation-and-evidence.ts` |
| 08 | money | Payment Confirmation and Evidence | `payment-confirmation-and-evidence` | `CT-A03-M08-L02` | Confirm Transactions Through Your Bank or Wallet | `payment-confirmation-and-evidence.ts` |
| 08 | money | Payment Confirmation and Evidence | `payment-confirmation-and-evidence` | `CT-A03-M08-L03` | Check Transaction Statuses Before Releasing Goods or Services | `payment-confirmation-and-evidence.ts` |
| 08 | money | Payment Confirmation and Evidence | `payment-confirmation-and-evidence` | `CT-A03-M08-L04` | Understand Pending, Failed and Reversed Transactions | `payment-confirmation-and-evidence.ts` |
| 08 | money | Payment Confirmation and Evidence | `payment-confirmation-and-evidence` | `CT-A03-M08-L05` | Preserve Verifiable Payment Records | `payment-confirmation-and-evidence.ts` |
| 08 | money | Payment Confirmation and Evidence | `payment-confirmation-and-evidence` | `CT-A03-M08-L06` | Build a Reliable Payment Confirmation Routine | `payment-confirmation-and-evidence.ts` |
| 09 | money | POS Transaction Safety in Nigeria | `pos-transaction-safety-in-nigeria` | `CT-A03-M09-L01` | Check the POS Amount Before Approving | `pos-transaction-safety-in-nigeria.ts` |
| 09 | money | POS Transaction Safety in Nigeria | `pos-transaction-safety-in-nigeria` | `CT-A03-M09-L02` | Confirm the Amount Displayed on the Terminal | `pos-transaction-safety-in-nigeria.ts` |
| 09 | money | POS Transaction Safety in Nigeria | `pos-transaction-safety-in-nigeria` | `CT-A03-M09-L03` | Understand POS Receipts and Transaction Evidence | `pos-transaction-safety-in-nigeria.ts` |
| 09 | money | POS Transaction Safety in Nigeria | `pos-transaction-safety-in-nigeria` | `CT-A03-M09-L04` | Failed, Pending and Reversed POS Transactions | `pos-transaction-safety-in-nigeria.ts` |
| 09 | money | POS Transaction Safety in Nigeria | `pos-transaction-safety-in-nigeria` | `CT-A03-M09-L05` | The ₦1,000 to ₦10,000 POS Manipulation Scam | `pos-transaction-safety-in-nigeria.ts` |
| 09 | money | POS Transaction Safety in Nigeria | `pos-transaction-safety-in-nigeria` | `CT-A03-M09-L06` | Protect Yourself When Using POS Agents and Merchants | `pos-transaction-safety-in-nigeria.ts` |
| 10 | money | Banking, Transfer and Marketplace Scams | `banking-transfer-and-marketplace-scams` | `CT-A03-M10-L01` | Banking Scams: Protect the Account, Not the Caller | `banking-transfer-and-marketplace-scams.ts` |
| 10 | money | Banking, Transfer and Marketplace Scams | `banking-transfer-and-marketplace-scams` | `CT-A03-M10-L02` | Transfer Scams: Verify Who Is Asking You to Send Money | `banking-transfer-and-marketplace-scams.ts` |
| 10 | money | Banking, Transfer and Marketplace Scams | `banking-transfer-and-marketplace-scams` | `CT-A03-M10-L03` | Marketplace Payments: Verify Inside the Transaction | `banking-transfer-and-marketplace-scams.ts` |
| 10 | money | Banking, Transfer and Marketplace Scams | `banking-transfer-and-marketplace-scams` | `CT-A03-M10-L04` | Payment Fraud: Stop When the Details Change | `banking-transfer-and-marketplace-scams.ts` |
| 10 | money | Banking, Transfer and Marketplace Scams | `banking-transfer-and-marketplace-scams` | `CT-A03-M10-L05` | Marketplace Buyer and Seller Deception | `banking-transfer-and-marketplace-scams.ts` |
| 10 | money | Banking, Transfer and Marketplace Scams | `banking-transfer-and-marketplace-scams` | `CT-A03-M10-L06` | Recognising Suspicious Banking and Marketplace Requests | `banking-transfer-and-marketplace-scams.ts` |
| 11 | identity | Protect Personal Information | `protect-personal-information` | `CT-A04-M11-L01` | Personal Information: Know What You Are Giving Away | `protect-personal-information.ts` |
| 11 | identity | Protect Personal Information | `protect-personal-information` | `CT-A04-M11-L02` | What Not to Share Online | `protect-personal-information.ts` |
| 11 | identity | Protect Personal Information | `protect-personal-information` | `CT-A04-M11-L03` | Sensitive Information and Its Security Risks | `protect-personal-information.ts` |
| 11 | identity | Protect Personal Information | `protect-personal-information` | `CT-A04-M11-L04` | Oversharing: How Small Details Can Be Exploited | `protect-personal-information.ts` |
| 11 | identity | Protect Personal Information | `protect-personal-information` | `CT-A04-M11-L05` | Protect Personal and Family Information | `protect-personal-information.ts` |
| 11 | identity | Protect Personal Information | `protect-personal-information` | `CT-A04-M11-L06` | Share Only What Is Necessary | `protect-personal-information.ts` |
| 12 | identity | Identity Documents and Verification | `identity-documents-and-verification` | `CT-A04-M12-L01` | Identity Documents: Protect Copies as Carefully as Originals | `identity-documents-and-verification.ts` |
| 12 | identity | Identity Documents and Verification | `identity-documents-and-verification` | `CT-A04-M12-L02` | NIN and Sensitive Identity Documents | `identity-documents-and-verification.ts` |
| 12 | identity | Identity Documents and Verification | `identity-documents-and-verification` | `CT-A04-M12-L03` | Identity Verification: Verify the Verifier | `identity-documents-and-verification.ts` |
| 12 | identity | Identity Documents and Verification | `identity-documents-and-verification` | `CT-A04-M12-L04` | Safe Handling and Sharing of Identity Documents | `identity-documents-and-verification.ts` |
| 12 | identity | Identity Documents and Verification | `identity-documents-and-verification` | `CT-A04-M12-L05` | Recognising Suspicious Requests for Identity Information | `identity-documents-and-verification.ts` |
| 12 | identity | Identity Documents and Verification | `identity-documents-and-verification` | `CT-A04-M12-L06` | Identity Theft: Recognise the Warning Signs | `identity-documents-and-verification.ts` |
| 13 | identity | Privacy, Permissions and Digital Exposure | `privacy-permissions-and-digital-exposure` | `CT-A04-M13-L01` | Understand Your Digital Footprint | `privacy-permissions-and-digital-exposure.ts` |
| 13 | identity | Privacy, Permissions and Digital Exposure | `privacy-permissions-and-digital-exposure` | `CT-A04-M13-L02` | Privacy Settings: Control Who Can See Your Information | `privacy-permissions-and-digital-exposure.ts` |
| 13 | identity | Privacy, Permissions and Digital Exposure | `privacy-permissions-and-digital-exposure` | `CT-A04-M13-L03` | App and Website Permissions | `privacy-permissions-and-digital-exposure.ts` |
| 13 | identity | Privacy, Permissions and Digital Exposure | `privacy-permissions-and-digital-exposure` | `CT-A04-M13-L04` | Location Privacy, Photos and Metadata | `privacy-permissions-and-digital-exposure.ts` |
| 13 | identity | Privacy, Permissions and Digital Exposure | `privacy-permissions-and-digital-exposure` | `CT-A04-M13-L05` | Data Exposure: Find Information You No Longer Need to Publish | `privacy-permissions-and-digital-exposure.ts` |
| 13 | identity | Privacy, Permissions and Digital Exposure | `privacy-permissions-and-digital-exposure` | `CT-A04-M13-L06` | Forgotten Accounts and Unnecessary Digital Exposure | `privacy-permissions-and-digital-exposure.ts` |
| 14 | messages | Recognise Phishing Messages | `recognise-phishing-messages` | `CT-A05-M14-L01` | Spot a Phishing Message | `recognise-phishing-messages.ts` |
| 14 | messages | Recognise Phishing Messages | `recognise-phishing-messages` | `CT-A05-M14-L02` | Recognise Suspicious Senders and Message Details | `recognise-phishing-messages.ts` |
| 14 | messages | Recognise Phishing Messages | `recognise-phishing-messages` | `CT-A05-M14-L03` | Suspicious Links: Verify the Destination Before Opening | `recognise-phishing-messages.ts` |
| 14 | messages | Recognise Phishing Messages | `recognise-phishing-messages` | `CT-A05-M14-L04` | Malicious Attachments and Unexpected Files | `recognise-phishing-messages.ts` |
| 14 | messages | Recognise Phishing Messages | `recognise-phishing-messages` | `CT-A05-M14-L05` | Phishing Through Email, SMS and Messaging Apps | `recognise-phishing-messages.ts` |
| 14 | messages | Recognise Phishing Messages | `recognise-phishing-messages` | `CT-A05-M14-L06` | Reporting and Safely Handling Suspicious Messages | `recognise-phishing-messages.ts` |
| 15 | messages | Impersonation and Fake Support | `impersonation-and-fake-support` | `CT-A05-M15-L01` | Verify a Person Separately | `impersonation-and-fake-support.ts` |
| 15 | messages | Impersonation and Fake Support | `impersonation-and-fake-support` | `CT-A05-M15-L02` | Fake Profiles and Impersonation | `impersonation-and-fake-support.ts` |
| 15 | messages | Impersonation and Fake Support | `impersonation-and-fake-support` | `CT-A05-M15-L03` | Fake Customer Support and Bank Impersonation | `impersonation-and-fake-support.ts` |
| 15 | messages | Impersonation and Fake Support | `impersonation-and-fake-support` | `CT-A05-M15-L04` | Fake Bank and Platform Representatives | `impersonation-and-fake-support.ts` |
| 15 | messages | Impersonation and Fake Support | `impersonation-and-fake-support` | `CT-A05-M15-L05` | Verify Requests Through Official Channels | `impersonation-and-fake-support.ts` |
| 15 | messages | Impersonation and Fake Support | `impersonation-and-fake-support` | `CT-A05-M15-L06` | Responding Safely to Suspected Impersonation | `impersonation-and-fake-support.ts` |
| 16 | messages | Recognise Fake Opportunities | `recognise-fake-opportunities` | `CT-A05-M16-L01` | Recognise Fake Offers | `recognise-fake-opportunities.ts` |
| 16 | messages | Recognise Fake Opportunities | `recognise-fake-opportunities` | `CT-A05-M16-L02` | Recruitment Scams: Verify the Job Before You Pay | `recognise-fake-opportunities.ts` |
| 16 | messages | Recognise Fake Opportunities | `recognise-fake-opportunities` | `CT-A05-M16-L03` | Grant Scams: Verify the Programme and Application Channel | `recognise-fake-opportunities.ts` |
| 16 | messages | Recognise Fake Opportunities | `recognise-fake-opportunities` | `CT-A05-M16-L04` | Investment Scams: Returns Are Not Proof | `recognise-fake-opportunities.ts` |
| 16 | messages | Recognise Fake Opportunities | `recognise-fake-opportunities` | `CT-A05-M16-L05` | Charity and Giveaway Scams | `recognise-fake-opportunities.ts` |
| 16 | messages | Recognise Fake Opportunities | `recognise-fake-opportunities` | `CT-A05-M16-L06` | Verify an Opportunity Before Sharing Money or Information | `recognise-fake-opportunities.ts` |
| 17 | messages | Specialised Social Engineering Scams | `specialised-social-engineering-scams` | `CT-A05-M17-L01` | Romance Scams: Trust Must Not Replace Verification | `specialised-social-engineering-scams.ts` |
| 17 | messages | Specialised Social Engineering Scams | `specialised-social-engineering-scams` | `CT-A05-M17-L02` | AI Voice, Video and Deepfake Scams | `specialised-social-engineering-scams.ts` |
| 17 | messages | Specialised Social Engineering Scams | `specialised-social-engineering-scams` | `CT-A05-M17-L03` | Recovery Scams: When Fraudsters Target Victims Again | `specialised-social-engineering-scams.ts` |
| 17 | messages | Specialised Social Engineering Scams | `specialised-social-engineering-scams` | `CT-A05-M17-L04` | QR-Code Scams and Hidden Destinations | `specialised-social-engineering-scams.ts` |
| 17 | messages | Specialised Social Engineering Scams | `specialised-social-engineering-scams` | `CT-A05-M17-L05` | Remote Access Scams: Do Not Hand Over Control | `specialised-social-engineering-scams.ts` |
| 17 | messages | Specialised Social Engineering Scams | `specialised-social-engineering-scams` | `CT-A05-M17-L06` | Recognising Multi-Stage and Personalised Manipulation | `specialised-social-engineering-scams.ts` |
| 18 | devices | Protect Your Devices | `protect-your-devices` | `CT-A06-M18-L01` | Understanding Device Security | `devices.ts` |
| 18 | devices | Protect Your Devices | `protect-your-devices` | `CT-A06-M18-L02` | Understanding Screen Locks and Device Authentication | `devices.ts` |
| 18 | devices | Protect Your Devices | `protect-your-devices` | `CT-A06-M18-L03` | Why Software and Security Updates Matter | `devices.ts` |
| 18 | devices | Protect Your Devices | `protect-your-devices` | `CT-A06-M18-L04` | Understanding Malware and Device Infection | `devices.ts` |
| 18 | devices | Protect Your Devices | `protect-your-devices` | `CT-A06-M18-L05` | Common Ways Devices Become Compromised | `devices.ts` |
| 18 | devices | Protect Your Devices | `protect-your-devices` | `CT-A06-M18-L06` | Building a Device Security Routine | `devices.ts` |
| 19 | devices | Safe Applications and Permissions | `safe-applications-and-permissions` | `CT-A06-M19-L01` | Understanding Application Download Safety | `devices.ts` |
| 19 | devices | Safe Applications and Permissions | `safe-applications-and-permissions` | `CT-A06-M19-L02` | How Mobile Applications Are Distributed | `devices.ts` |
| 19 | devices | Safe Applications and Permissions | `safe-applications-and-permissions` | `CT-A06-M19-L03` | Understanding Application Permissions | `devices.ts` |
| 19 | devices | Safe Applications and Permissions | `safe-applications-and-permissions` | `CT-A06-M19-L04` | Recognising Malicious and Fake Applications | `devices.ts` |
| 19 | devices | Safe Applications and Permissions | `safe-applications-and-permissions` | `CT-A06-M19-L05` | Understanding Sideloading and Untrusted APK Files | `devices.ts` |
| 19 | devices | Safe Applications and Permissions | `safe-applications-and-permissions` | `CT-A06-M19-L06` | Removing Suspicious Applications Safely | `devices.ts` |
| 20 | devices | SIM and Mobile Security | `sim-and-mobile-security` | `CT-A06-M20-L01` | Understanding SIM and Mobile Security | `sim.ts` |
| 20 | devices | SIM and Mobile Security | `sim-and-mobile-security` | `CT-A06-M20-L02` | How SIM Swapping Attacks Work | `sim.ts` |
| 20 | devices | SIM and Mobile Security | `sim-and-mobile-security` | `CT-A06-M20-L03` | Understanding SIM Replacement and Number Porting Risks | `sim.ts` |
| 20 | devices | SIM and Mobile Security | `sim-and-mobile-security` | `CT-A06-M20-L04` | Protecting Accounts Linked to Your Phone Number | `sim.ts` |
| 20 | devices | SIM and Mobile Security | `sim-and-mobile-security` | `CT-A06-M20-L05` | Recognising Suspicious Mobile Network Activity | `sim.ts` |
| 20 | devices | SIM and Mobile Security | `sim-and-mobile-security` | `CT-A06-M20-L06` | Responding to Suspected SIM Compromise | `sim.ts` |
| 21 | devices | Lost, Stolen and Shared Devices | `lost-stolen-and-shared-devices` | `CT-A06-M21-L01` | Understanding Lost and Stolen Device Risks | `devices.ts` |
| 21 | devices | Lost, Stolen and Shared Devices | `lost-stolen-and-shared-devices` | `CT-A06-M21-L02` | Protecting Accounts on Shared Devices | `devices.ts` |
| 21 | devices | Lost, Stolen and Shared Devices | `lost-stolen-and-shared-devices` | `CT-A06-M21-L03` | Understanding Device Location and Remote Locking | `devices.ts` |
| 21 | devices | Lost, Stolen and Shared Devices | `lost-stolen-and-shared-devices` | `CT-A06-M21-L04` | Securing Your Accounts After Device Loss | `devices.ts` |
| 21 | devices | Lost, Stolen and Shared Devices | `lost-stolen-and-shared-devices` | `CT-A06-M21-L05` | Understanding IMEI and Device Identification | `devices.ts` |
| 21 | devices | Lost, Stolen and Shared Devices | `lost-stolen-and-shared-devices` | `CT-A06-M21-L06` | Recovering and Replacing a Compromised Device | `devices.ts` |
| 22 | devices | Network and Internet Safety | `network-and-internet-safety` | `CT-A06-M22-L01` | Understanding Network and Internet Security | `network.ts` |
| 22 | devices | Network and Internet Safety | `network-and-internet-safety` | `CT-A06-M22-L02` | Understanding Public Wi-Fi Risks | `network.ts` |
| 22 | devices | Network and Internet Safety | `network-and-internet-safety` | `CT-A06-M22-L03` | How Attackers Exploit Insecure Networks | `network.ts` |
| 22 | devices | Network and Internet Safety | `network-and-internet-safety` | `CT-A06-M22-L04` | Understanding Secure Connections | `network.ts` |
| 22 | devices | Network and Internet Safety | `network-and-internet-safety` | `CT-A06-M22-L05` | Safe Internet Use on Shared Networks | `network.ts` |
| 22 | devices | Network and Internet Safety | `network-and-internet-safety` | `CT-A06-M22-L06` | Building a Safer Network Usage Routine | `network.ts` |
| 23 | devices | Website Verification and Safe Browsing | `website-verification-and-safe-browsing` | `CT-A06-M23-L01` | Understanding Safe Browsing | `browsing.ts` |
| 23 | devices | Website Verification and Safe Browsing | `website-verification-and-safe-browsing` | `CT-A06-M23-L02` | Understanding Secure Website Connections | `browsing.ts` |
| 23 | devices | Website Verification and Safe Browsing | `website-verification-and-safe-browsing` | `CT-A06-M23-L03` | Identifying Suspicious Websites | `browsing.ts` |
| 23 | devices | Website Verification and Safe Browsing | `website-verification-and-safe-browsing` | `CT-A06-M23-L04` | Understanding Browser Security Warnings | `browsing.ts` |
| 23 | devices | Website Verification and Safe Browsing | `website-verification-and-safe-browsing` | `CT-A06-M23-L05` | Recognising Redirects and Malicious Web Pages | `browsing.ts` |
| 23 | devices | Website Verification and Safe Browsing | `website-verification-and-safe-browsing` | `CT-A06-M23-L06` | Building a Safe Browsing Routine | `browsing.ts` |
| 24 | crypto | Protect Your Wallet Recovery Phrase | `protect-your-wallet-recovery-phrase` | `CT-A07-M24-L01` | Understanding Cryptocurrency Wallets | `wallet-recovery.ts` |
| 24 | crypto | Protect Your Wallet Recovery Phrase | `protect-your-wallet-recovery-phrase` | `CT-A07-M24-L02` | Understanding Wallet Recovery Phrases | `wallet-recovery.ts` |
| 24 | crypto | Protect Your Wallet Recovery Phrase | `protect-your-wallet-recovery-phrase` | `CT-A07-M24-L03` | How Recovery Phrase Theft Happens | `wallet-recovery.ts` |
| 24 | crypto | Protect Your Wallet Recovery Phrase | `protect-your-wallet-recovery-phrase` | `CT-A07-M24-L04` | Secure Storage of Recovery Phrases | `wallet-recovery.ts` |
| 24 | crypto | Protect Your Wallet Recovery Phrase | `protect-your-wallet-recovery-phrase` | `CT-A07-M24-L05` | Fake Wallet Support and Recovery Requests | `wallet-recovery.ts` |
| 24 | crypto | Protect Your Wallet Recovery Phrase | `protect-your-wallet-recovery-phrase` | `CT-A07-M24-L06` | Responding to Recovery Phrase Exposure | `wallet-recovery.ts` |
| 25 | crypto | Verify Crypto Transactions | `verify-crypto-transactions` | `CT-A07-M25-L01` | Understanding Cryptocurrency Transactions | `transactions.ts` |
| 25 | crypto | Verify Crypto Transactions | `verify-crypto-transactions` | `CT-A07-M25-L02` | Understanding Wallet Addresses | `transactions.ts` |
| 25 | crypto | Verify Crypto Transactions | `verify-crypto-transactions` | `CT-A07-M25-L03` | Verifying Transaction Amounts | `transactions.ts` |
| 25 | crypto | Verify Crypto Transactions | `verify-crypto-transactions` | `CT-A07-M25-L04` | How Blockchain Transaction Verification Works | `transactions.ts` |
| 25 | crypto | Verify Crypto Transactions | `verify-crypto-transactions` | `CT-A07-M25-L05` | Understanding Transaction Hashes and Confirmations | `transactions.ts` |
| 25 | crypto | Verify Crypto Transactions | `verify-crypto-transactions` | `CT-A07-M25-L06` | Responding to Incorrect or Suspicious Transactions | `transactions.ts` |
| 26 | crypto | Understand Blockchain Networks and RPCs | `understand-blockchain-networks-and-rpcs` | `CT-A07-M26-L01` | Understanding Blockchain Networks | `networks-rpc.ts` |
| 26 | crypto | Understand Blockchain Networks and RPCs | `understand-blockchain-networks-and-rpcs` | `CT-A07-M26-L02` | Understanding Mainnet and Testnet | `networks-rpc.ts` |
| 26 | crypto | Understand Blockchain Networks and RPCs | `understand-blockchain-networks-and-rpcs` | `CT-A07-M26-L03` | What Is a Remote Procedure Call (RPC)? | `networks-rpc.ts` |
| 26 | crypto | Understand Blockchain Networks and RPCs | `understand-blockchain-networks-and-rpcs` | `CT-A07-M26-L04` | How Wallets Communicate With Blockchain Networks | `networks-rpc.ts` |
| 26 | crypto | Understand Blockchain Networks and RPCs | `understand-blockchain-networks-and-rpcs` | `CT-A07-M26-L05` | Recognising Suspicious Network Configuration | `networks-rpc.ts` |
| 26 | crypto | Understand Blockchain Networks and RPCs | `understand-blockchain-networks-and-rpcs` | `CT-A07-M26-L06` | Verifying Network and Transaction Information | `networks-rpc.ts` |
| 27 | crypto | Token Visibility and Wallet Troubleshooting | `token-visibility-and-wallet-troubleshooting` | `CT-A07-M27-L01` | Understanding Token Visibility | `token-troubleshooting.ts` |
| 27 | crypto | Token Visibility and Wallet Troubleshooting | `token-visibility-and-wallet-troubleshooting` | `CT-A07-M27-L02` | How Wallets Display Digital Assets | `token-troubleshooting.ts` |
| 27 | crypto | Token Visibility and Wallet Troubleshooting | `token-visibility-and-wallet-troubleshooting` | `CT-A07-M27-L03` | Understanding Token and Network Compatibility | `token-troubleshooting.ts` |
| 27 | crypto | Token Visibility and Wallet Troubleshooting | `token-visibility-and-wallet-troubleshooting` | `CT-A07-M27-L04` | Common Wallet Troubleshooting Problems | `token-troubleshooting.ts` |
| 27 | crypto | Token Visibility and Wallet Troubleshooting | `token-visibility-and-wallet-troubleshooting` | `CT-A07-M27-L05` | Recognising Fake Wallet Recovery Solutions | `token-troubleshooting.ts` |
| 27 | crypto | Token Visibility and Wallet Troubleshooting | `token-visibility-and-wallet-troubleshooting` | `CT-A07-M27-L06` | Troubleshooting Wallet Problems Safely | `token-troubleshooting.ts` |
| 28 | crypto | Recognise Crypto-Specific Scams | `recognise-crypto-specific-scams` | `CT-A07-M28-L01` | Understanding Cryptocurrency Scams | `crypto-scams.ts` |
| 28 | crypto | Recognise Crypto-Specific Scams | `recognise-crypto-specific-scams` | `CT-A07-M28-L02` | Recognising Crypto Phishing Attacks | `crypto-scams.ts` |
| 28 | crypto | Recognise Crypto-Specific Scams | `recognise-crypto-specific-scams` | `CT-A07-M28-L03` | Understanding Cryptocurrency Recovery Scams | `crypto-scams.ts` |
| 28 | crypto | Recognise Crypto-Specific Scams | `recognise-crypto-specific-scams` | `CT-A07-M28-L04` | Fake Wallet Support and Impersonation | `crypto-scams.ts` |
| 28 | crypto | Recognise Crypto-Specific Scams | `recognise-crypto-specific-scams` | `CT-A07-M28-L05` | Malicious Wallet Websites and Transaction Requests | `crypto-scams.ts` |
| 28 | crypto | Recognise Crypto-Specific Scams | `recognise-crypto-specific-scams` | `CT-A07-M28-L06` | Responding to Cryptocurrency Fraud | `crypto-scams.ts` |
| 29 | incidents | First Response to a Security Incident | `first-response-to-a-security-incident` | `CT-A08-M29-L01` | Understanding Cybersecurity Incidents | `incident-response.ts` |
| 29 | incidents | First Response to a Security Incident | `first-response-to-a-security-incident` | `CT-A08-M29-L02` | Recognising Signs of a Security Incident | `incident-response.ts` |
| 29 | incidents | First Response to a Security Incident | `first-response-to-a-security-incident` | `CT-A08-M29-L03` | Assessing Immediate Security Risks | `incident-response.ts` |
| 29 | incidents | First Response to a Security Incident | `first-response-to-a-security-incident` | `CT-A08-M29-L04` | Containing an Active Security Incident | `incident-response.ts` |
| 29 | incidents | First Response to a Security Incident | `first-response-to-a-security-incident` | `CT-A08-M29-L05` | What to Do Before Attempting Recovery | `incident-response.ts` |
| 29 | incidents | First Response to a Security Incident | `first-response-to-a-security-incident` | `CT-A08-M29-L06` | Building a Personal Incident Response Plan | `incident-response.ts` |
| 30 | incidents | Account and Device Compromise | `account-and-device-compromise` | `CT-A08-M30-L01` | Understanding Account Compromise | `account-device-compromise.ts` |
| 30 | incidents | Account and Device Compromise | `account-and-device-compromise` | `CT-A08-M30-L02` | Identifying Unauthorised Account Access | `account-device-compromise.ts` |
| 30 | incidents | Account and Device Compromise | `account-and-device-compromise` | `CT-A08-M30-L03` | Responding to a Compromised Email or Social Account | `account-device-compromise.ts` |
| 30 | incidents | Account and Device Compromise | `account-and-device-compromise` | `CT-A08-M30-L04` | Responding to a Lost or Compromised Device | `account-device-compromise.ts` |
| 30 | incidents | Account and Device Compromise | `account-and-device-compromise` | `CT-A08-M30-L05` | Understanding Account Data Recovery | `account-device-compromise.ts` |
| 30 | incidents | Account and Device Compromise | `account-and-device-compromise` | `CT-A08-M30-L06` | Securing Accounts After Recovery | `account-device-compromise.ts` |
| 31 | incidents | Financial Incident Response | `financial-incident-response` | `CT-A08-M31-L01` | Understanding Financial Security Incidents | `financial-incident-response.ts` |
| 31 | incidents | Financial Incident Response | `financial-incident-response` | `CT-A08-M31-L02` | Responding to Unauthorised Bank Transactions | `financial-incident-response.ts` |
| 31 | incidents | Financial Incident Response | `financial-incident-response` | `CT-A08-M31-L03` | Reporting Fraudulent Transfers to Financial Institutions | `financial-incident-response.ts` |
| 31 | incidents | Financial Incident Response | `financial-incident-response` | `CT-A08-M31-L04` | Responding to Card and POS Fraud | `financial-incident-response.ts` |
| 31 | incidents | Financial Incident Response | `financial-incident-response` | `CT-A08-M31-L05` | Protecting Remaining Funds After Suspected Fraud | `financial-incident-response.ts` |
| 31 | incidents | Financial Incident Response | `financial-incident-response` | `CT-A08-M31-L06` | Documenting Financial Incidents and Following Up | `financial-incident-response.ts` |
| 32 | incidents | Evidence, Reporting and Recovery | `evidence-reporting-and-recovery` | `CT-A08-M32-L01` | Understanding Digital Evidence | `evidence-reporting-recovery.ts` |
| 32 | incidents | Evidence, Reporting and Recovery | `evidence-reporting-and-recovery` | `CT-A08-M32-L02` | Preserving Screenshots, Messages and Transaction Records | `evidence-reporting-recovery.ts` |
| 32 | incidents | Evidence, Reporting and Recovery | `evidence-reporting-and-recovery` | `CT-A08-M32-L03` | Understanding Incident Reporting and Escalation | `evidence-reporting-recovery.ts` |
| 32 | incidents | Evidence, Reporting and Recovery | `evidence-reporting-and-recovery` | `CT-A08-M32-L04` | Understanding Backups and Data Recovery | `evidence-reporting-recovery.ts` |
| 32 | incidents | Evidence, Reporting and Recovery | `evidence-reporting-and-recovery` | `CT-A08-M32-L05` | Restoring Information Safely | `evidence-reporting-recovery.ts` |
| 32 | incidents | Evidence, Reporting and Recovery | `evidence-reporting-and-recovery` | `CT-A08-M32-L06` | Learning from Incidents and Preventing Recurrence | `evidence-reporting-recovery.ts` |
| 33 | business | Business Security Foundations | `business-security-foundations` | `CT-A09-M33-L01` | Understanding Business Security | `business-security-foundations.ts` |
| 33 | business | Business Security Foundations | `business-security-foundations` | `CT-A09-M33-L02` | Identifying Critical Business Information | `business-security-foundations.ts` |
| 33 | business | Business Security Foundations | `business-security-foundations` | `CT-A09-M33-L03` | Understanding Business Cybersecurity Risks | `business-security-foundations.ts` |
| 33 | business | Business Security Foundations | `business-security-foundations` | `CT-A09-M33-L04` | Understanding the CIA Triad in Business Security | `business-security-foundations.ts` |
| 33 | business | Business Security Foundations | `business-security-foundations` | `CT-A09-M33-L05` | Establishing Business Security Responsibilities | `business-security-foundations.ts` |
| 33 | business | Business Security Foundations | `business-security-foundations` | `CT-A09-M33-L06` | Developing a Basic Business Security Policy | `business-security-foundations.ts` |
| 34 | business | Business Account Protection | `business-account-protection` | `CT-A09-M34-L01` | Understanding Business Account Security | `business-account-protection.ts` |
| 34 | business | Business Account Protection | `business-account-protection` | `CT-A09-M34-L02` | Securing Business Administrator Accounts | `business-account-protection.ts` |
| 34 | business | Business Account Protection | `business-account-protection` | `CT-A09-M34-L03` | Understanding Business MFA | `business-account-protection.ts` |
| 34 | business | Business Account Protection | `business-account-protection` | `CT-A09-M34-L04` | Managing Business Recovery Methods | `business-account-protection.ts` |
| 34 | business | Business Account Protection | `business-account-protection` | `CT-A09-M34-L05` | Risks of Shared Business Accounts | `business-account-protection.ts` |
| 34 | business | Business Account Protection | `business-account-protection` | `CT-A09-M34-L06` | Creating and Maintaining Secure Business Accounts | `business-account-protection.ts` |
| 35 | business | Business Access Management | `business-access-management` | `CT-A09-M35-L01` | Understanding Business Roles and Permissions | `business-access-management.ts` |
| 35 | business | Business Access Management | `business-access-management` | `CT-A09-M35-L02` | Understanding Principle of Least Privilege | `business-access-management.ts` |
| 35 | business | Business Access Management | `business-access-management` | `CT-A09-M35-L03` | Conducting Business Access Reviews | `business-access-management.ts` |
| 35 | business | Business Access Management | `business-access-management` | `CT-A09-M35-L04` | Managing Business Device Assignments | `business-access-management.ts` |
| 35 | business | Business Access Management | `business-access-management` | `CT-A09-M35-L05` | Managing Access When Employee Roles Change | `business-access-management.ts` |
| 35 | business | Business Access Management | `business-access-management` | `CT-A09-M35-L06` | Building an Effective Access Management Process | `business-access-management.ts` |
| 36 | business | Employee Onboarding and Offboarding | `employee-onboarding-and-offboarding` | `CT-A09-M36-L01` | Understanding Secure Employee Onboarding | `employee-onboarding-offboarding.ts` |
| 36 | business | Employee Onboarding and Offboarding | `employee-onboarding-and-offboarding` | `CT-A09-M36-L02` | Creating Employee Accounts | `employee-onboarding-offboarding.ts` |
| 36 | business | Employee Onboarding and Offboarding | `employee-onboarding-and-offboarding` | `CT-A09-M36-L03` | Setting Up Employee MFA | `employee-onboarding-offboarding.ts` |
| 36 | business | Employee Onboarding and Offboarding | `employee-onboarding-and-offboarding` | `CT-A09-M36-L04` | Assigning Access and Devices to Employees | `employee-onboarding-offboarding.ts` |
| 36 | business | Employee Onboarding and Offboarding | `employee-onboarding-and-offboarding` | `CT-A09-M36-L05` | Understanding Secure Employee Offboarding | `employee-onboarding-offboarding.ts` |
| 36 | business | Employee Onboarding and Offboarding | `employee-onboarding-and-offboarding` | `CT-A09-M36-L06` | Managing Access During Employee Departure | `employee-onboarding-offboarding.ts` |
| 37 | business | Business Payment Security | `business-payment-security` | `CT-A09-M37-L01` | Understanding Business Payment Verification | `business-payment-security.ts` |
| 37 | business | Business Payment Security | `business-payment-security` | `CT-A09-M37-L02` | Business Payment Approval Controls | `business-payment-security.ts` |
| 37 | business | Business Payment Security | `business-payment-security` | `CT-A09-M37-L03` | Recognising Business Invoice Fraud | `business-payment-security.ts` |
| 37 | business | Business Payment Security | `business-payment-security` | `CT-A09-M37-L04` | Executive Impersonation and Payment Fraud | `business-payment-security.ts` |
| 37 | business | Business Payment Security | `business-payment-security` | `CT-A09-M37-L05` | Verifying Supplier Bank Detail Changes | `business-payment-security.ts` |
| 37 | business | Business Payment Security | `business-payment-security` | `CT-A09-M37-L06` | Establishing Secure Business Payment Procedures | `business-payment-security.ts` |
| 38 | business | Business Incident Response | `business-incident-response` | `CT-A09-M38-L01` | Understanding Business Incident Response | `business-incident-response.ts` |
| 38 | business | Business Incident Response | `business-incident-response` | `CT-A09-M38-L02` | Responding to Business Account Compromise | `business-incident-response.ts` |
| 38 | business | Business Incident Response | `business-incident-response` | `CT-A09-M38-L03` | Investigating Business Account Compromise | `business-incident-response.ts` |
| 38 | business | Business Incident Response | `business-incident-response` | `CT-A09-M38-L04` | Responding to Business Data Exposure | `business-incident-response.ts` |
| 38 | business | Business Incident Response | `business-incident-response` | `CT-A09-M38-L05` | Responding to Lost Devices and Malware Incidents | `business-incident-response.ts` |
| 38 | business | Business Incident Response | `business-incident-response` | `CT-A09-M38-L06` | Business Payment Incidents and Escalation | `business-incident-response.ts` |
| 39 | business | Business Backup and Recovery | `business-backup-and-recovery` | `CT-A09-M39-L01` | Understanding Business Backups | `business-backup-recovery.ts` |
| 39 | business | Business Backup and Recovery | `business-backup-and-recovery` | `CT-A09-M39-L02` | Protecting Business Backup Systems | `business-backup-recovery.ts` |
| 39 | business | Business Backup and Recovery | `business-backup-and-recovery` | `CT-A09-M39-L03` | Testing Business Backup Restoration | `business-backup-recovery.ts` |
| 39 | business | Business Backup and Recovery | `business-backup-and-recovery` | `CT-A09-M39-L04` | Responding to Ransomware and Data Loss | `business-backup-recovery.ts` |
| 39 | business | Business Backup and Recovery | `business-backup-and-recovery` | `CT-A09-M39-L05` | Developing a Business Recovery Plan | `business-backup-recovery.ts` |
| 39 | business | Business Backup and Recovery | `business-backup-and-recovery` | `CT-A09-M39-L06` | Assigning Business Recovery Responsibilities | `business-backup-recovery.ts` |
| 40 | business | Business Evidence and Improvement | `business-evidence-and-improvement` | `CT-A09-M40-L01` | Understanding Business Evidence Preservation | `business-evidence-improvement.ts` |
| 40 | business | Business Evidence and Improvement | `business-evidence-and-improvement` | `CT-A09-M40-L02` | Documenting Business Security Incidents | `business-evidence-improvement.ts` |
| 40 | business | Business Evidence and Improvement | `business-evidence-and-improvement` | `CT-A09-M40-L03` | Conducting a Post-Incident Review | `business-evidence-improvement.ts` |
| 40 | business | Business Evidence and Improvement | `business-evidence-and-improvement` | `CT-A09-M40-L04` | Identifying Security Control Failures | `business-evidence-improvement.ts` |
| 40 | business | Business Evidence and Improvement | `business-evidence-and-improvement` | `CT-A09-M40-L05` | Developing Corrective and Preventive Actions | `business-evidence-improvement.ts` |
| 40 | business | Business Evidence and Improvement | `business-evidence-and-improvement` | `CT-A09-M40-L06` | Measuring and Improving Business Security | `business-evidence-improvement.ts` |

## Confirmed coverage clusters for reconciliation

| Source topic family | Existing Academy destination(s) | Reconciliation starting point |
|---|---|---|
| MFA, authentication factors, OTPs and PINs | Module 04, `CT-A02-M04-L01`–`L06`; Module 34 for business MFA | Expand existing authentication lessons with source detail and Nigerian banking examples; do not add a duplicate MFA module. |
| Account recovery, sessions, connected apps and notifications | Modules 05–06; Module 30 for compromise response | Map recovery and access-management objectives separately; distinguish sessions from connected-app permissions. |
| Banking scams, transfers and marketplace fraud | Module 10; Module 31 for post-fraud response | Existing dedicated banking/transfer content is present. Review source coverage and strengthen local bank/fintech channels where validated. |
| Payment confirmation and screenshots | Module 08 | Existing payment-evidence lesson family; map screenshot-not-proof source material here. |
| POS transaction safety in Nigeria | Module 09 | Existing Nigeria-specific module; map POS source material here and preserve local scenarios. |
| SIM security and number takeover | Module 20 | Existing six-lesson SIM module; review source details and add operator-neutral Nigerian response steps. |
| Identity documents and verification | Modules 11–13 | Separate personal information, document handling and digital exposure objectives; avoid collapsing them into one lesson. |
| Phishing, impersonation and fake support | Modules 14–15; selected Module 17 scam types | Map each source to exact lesson(s); do not assume fake support and phishing are identical. |
| Crypto wallet recovery and transaction verification | Modules 24–28 | Existing crypto path covers recovery phrases, transactions, networks, token visibility and crypto scams. |
| Incident response and evidence | Modules 29–32 | Existing personal/financial incident response and evidence modules; map each source by learning objective. |
| Business account security, payments, incidents and recovery | Modules 33–40 | Extensive business curriculum exists. Public learner audience and business-specific applicability require explicit review before adaptation. |

## Important audit caveat

This inventory proves the existence of lesson slots and code-backed lesson content records for the modules identified by their source files. It does not prove that every source article's full learning objectives are already covered, that all provider instructions are current, or that each source has been mapped at subtopic level. The next reconciliation register must assess each of the 109 Knowledge Center articles and 24 general VBYT learning pages against the full content blocks and knowledge checks of these exact lesson IDs.

## Required content-quality checks

- Compare learning objectives, steps, warnings, examples, scenario decisions and knowledge checks—not titles alone.
- Keep distinct objectives separate (e.g. authentication vs account recovery; POS safety vs transfer scams; active sessions vs connected apps).
- Adapt Nigeria/Africa examples where source material supports them; verify current provider-specific procedures before publishing.
- Avoid turning business-only controls into consumer instructions without audience review.
- Record source provenance and exact lesson IDs for all changes.
- Preserve existing lesson IDs and routes when expanding content.
- Keep CybaKong learner experience native to CybaKong; do not send learners to general VBYT lesson pages as a substitute.
