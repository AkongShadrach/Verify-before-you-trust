# Identity Protection — Module 12 Review

**Module:** Identity Documents and Verification  
**Source:** `lib/academy/lesson-content/identity-documents-and-verification.ts`  
**Branch reviewed:** `feature/pi-network-integration`  
**Review scope:** All 24 Academy knowledge-check questions across lessons 01–06  
**Source status:** Academy lesson content is recovery-required. This review does not approve or publish formal assessment items.

## Executive result

All 24 questions were extracted and reviewed. The module covers physical and digital identity-document protection, NIN exposure, legitimate verification, suspicious document requests, secure redaction, controlled document sharing, identity-information harvesting and early indicators of identity misuse.

The questions are broadly relevant and include strong Nigerian contexts. The main editorial issue is repeated safe-response patterns: independently verify a requester, do not share OTPs, avoid excessive document disclosure, securely redact copies and respond to accidental exposure. There is also a boundary overlap with Module 11's general personal-information minimisation and Module 05's account recovery/SIM-related response.

**Recommendation:** preserve the module's document-specific focus. Formal assessment copies should test distinct stages: deciding whether a document is needed, verifying the organisation and destination, minimising/redacting the copy, controlling access, and responding to suspected identity misuse. Do not let multiple questions collapse into the same generic “verify independently and do not share” answer.

## Review rubric

Each question was checked for one defensible best answer, lesson alignment, scenario realism, plausible distractors, explanation quality, technical accuracy, and distinction within Module 12 and against Modules 05, 10 and 11.

## Findings and dispositions

### 1. Digital identity-document copies and exposure response

Related items:
- `CT-A04-M12-L01-Q01`
- `CT-A04-M12-L01-Q04`
- `CT-A04-M12-L04-Q04`

**Finding:** L01-Q01 is a useful foundational point: digital copies can be copied and reused. L01-Q04 and L04-Q04 both test accidental disclosure to an unintended recipient and limiting further exposure.

**Disposition**
- Keep `L01-Q01` as the canonical physical-versus-digital document risk question.
- Keep `L01-Q04` as the general exposure-response item, but specify whether the document was sent to an unknown recipient or made publicly accessible. The learner should identify the exact document and exposure, restrict access where possible, preserve evidence and seek relevant official guidance.
- Revise `L04-Q04` to test the distinct operational problem of an email sent to the wrong recipient: use the organisation's approved incident/reporting route, request non-retention/non-forwarding without relying on that request as a guarantee, revoke any accessible cloud link, and preserve evidence. Avoid duplicating L01-Q04's generic response.

### 2. Grant, benefit and community document-harvesting requests

Related items:
- `CT-A04-M12-L01-Q02`
- `CT-A04-M12-L02-Q02`
- `CT-A04-M12-L05-Q01`

**Finding:** These all feature urgency, official-sounding benefits/services, requests for identity information and an unverified WhatsApp or message link. L05-Q01 is the strongest combined red-flag scenario because it includes NIN, bank details and an OTP.

**Disposition**
- Keep `L05-Q01` as the canonical high-risk community benefit scam, preserving the combination of urgency, excessive data and authentication-secret request.
- Revise `L01-Q02` to focus on how to verify whether the grant itself exists and identify the authorised application channel before any document is sent. Keep the Ugep/business-support setting but avoid repeating the same OTP/urgent-threat pattern.
- Revise `L02-Q02` to focus on an unexpected service-suspension notice that requests a NIN slip and OTP. The primary competency should be recognising that identity evidence and an authentication code serve different purposes and neither should be sent to an unverified personal number.

### 3. NIN and authentication secrets

Related items:
- `CT-A04-M12-L02-Q01`
- `CT-A04-M12-L02-Q03`
- `CT-A04-M12-L02-Q04`
- `CT-A04-M12-L03-Q04`
- `CT-A04-M12-L05-Q04`

**Finding:** L02-Q01 appropriately explains that NIN is persistent identity information, not a password. L02-Q03 distinguishes NIN from OTP. L03-Q04 repeats a generic prohibition on disclosing secrets. L02-Q04 is a useful response to NIN exposure without credentials; L05-Q04 is a separate, higher urgency case involving both password and OTP disclosure.

**Disposition**
- Keep `L02-Q01` as the canonical NIN sensitivity concept.
- Keep `L02-Q03` only if it is rewritten to test classification: identity reference versus authentication/transaction authorisation secret. Avoid implying that a NIN itself authenticates or authorises a transaction.
- Keep `L02-Q04` as the canonical response to NIN-document exposure without evidence that an account credential was disclosed. Emphasise that exposure is not proof of completed identity theft.
- Revise `L03-Q04` into a specific identity-verification boundary case: an unexpected caller says that a full identity document plus a password or OTP is needed to “match records”. The question should test which parts of a legitimate identity check can be provided through an approved process, while secrets must never be handed to the caller.
- Keep `L05-Q04` as the post-credential-disclosure incident-response item. It should remain distinct from document-only exposure and direct the learner to the affected provider immediately.

### 4. Verifying the organisation, website and request

Related items:
- `CT-A04-M12-L03-Q01`
- `CT-A04-M12-L03-Q02`
- `CT-A04-M12-L03-Q03`
- `CT-A04-M12-L05-Q03`

**Finding:** These questions cover separate but adjacent verification signals: an incoming bank caller, HTTPS, a branded scholarship letter/payment demand and combined identity-harvesting warning signs.

**Disposition**
- Keep `L03-Q01` as the canonical callback/independent-channel verification question, but keep the bank-fraud-officer example distinct from identity-document collection by asking what to do before providing a document or personal details.
- Keep `L03-Q02` as a technical concept check. HTTPS encrypts the connection but does not authenticate the organisation or prove that the request is legitimate. Keep this precise.
- Keep `L03-Q03` as a distinct scholarship/payment fraud scenario. Verify the scholarship, institution, recruiter and any fee through independently published institutional contacts; do not imply every legitimate programme is necessarily fee-free.
- Revise `L05-Q03` into a structured red-flag assessment in which the learner must distinguish multiple independent signals (unknown sender, urgency, disproportionate document demand, OTP request, personal account) from legitimate indicators such as a verified portal and clear purpose. Avoid a distractor set where only one answer is obviously positive.

### 5. Data minimisation and secure redaction

Related items:
- `CT-A04-M12-L04-Q01`
- `CT-A04-M12-L04-Q02`

**Finding:** These are related but distinct. L04-Q01 asks whether the organisation needs a complete document; L04-Q02 asks how to redact when redaction is permitted.

**Disposition**
- Keep `L04-Q01` as the canonical least-revealing verification question. Ask whether the required fact (for example, date of birth) can be confirmed through a less revealing method or an approved redacted copy.
- Keep `L04-Q02` as the technical redaction question. Correct answer must permanently remove only permitted fields, preserve official details and inspect the exported copy. Never alter official document details to misrepresent identity.

### 6. Cloud sharing and access control

Item:
- `CT-A04-M12-L04-Q03`

**Disposition:** Keep. It tests access-control settings rather than whether a document should be shared. Keep recipient-specific access, expiry where supported and revocation when no longer needed. Do not imply every cloud provider supports identical expiry/revocation features; use “where available”.

### 7. Requests from familiar accounts and relatives

Item:
- `CT-A04-M12-L05-Q02`

**Disposition:** Keep. A familiar messaging account can be compromised. The distinct competency is independent verification of an unusual request before sharing another person's or one's own identity document. The alternative contact must be previously trusted, not a new number supplied in the same chat.

### 8. Identity-theft warning signs and response

Related items:
- `CT-A04-M12-L06-Q01`
- `CT-A04-M12-L06-Q02`
- `CT-A04-M12-L06-Q03`
- `CT-A04-M12-L06-Q04`

**Finding:** These cover unexpected reset/registration alerts, possible SIM replacement, social-account misuse and evidence preservation. They are a strong set, but should not imply that one alert conclusively proves identity theft.

**Disposition**
- Keep `L06-Q01` as the canonical “warning sign, not proof” question. Unexpected codes may indicate attempted account actions; verify through the provider and never disclose codes.
- Keep `L06-Q02` as the distinct possible SIM-swap/line-takeover scenario. Loss of service has multiple causes, but combined with account alerts warrants prompt operator contact and protection of accounts that rely on the number. Avoid declaring a SIM swap confirmed.
- Keep `L06-Q03` as the social-account impersonation response: secure access, review sessions and recovery settings, and warn contacts through a separate trusted route.
- Revise `L06-Q04` to test building a reliable incident timeline and preserving original records, rather than simply identifying a list. Include dates/times, original alerts/messages, provider case references and relevant transaction or account activity where applicable. Do not encourage public accusations.

## Cross-module comparison with Modules 05, 10 and 11

| Theme | Earlier module coverage | Module 12 boundary |
|---|---|---|
| General personal data and minimisation | Module 11: personal information, proportional disclosure, family/workplace privacy | Module 12 applies minimisation specifically to identity documents and verification requests |
| OTP and recovery codes | Modules 04–05: MFA and account recovery; Module 10: bank impersonation | Include only where a document request is combined with credential harvesting; do not repeat OTP mechanics |
| Family impersonation | Module 10: urgent payment request from impersonated relative | Module 12 focuses on document disclosure requested through a familiar but potentially compromised account |
| Secure file sharing | Module 11: hidden spreadsheet data and sanitised reporting | Module 12 focuses on access-controlled transfer of identity-document copies |
| Redaction | Module 11: general personal-data minimisation and sanitisation | Module 12 covers permitted identity-document redaction and preservation of official accuracy |
| Incident response | Module 05: account recovery and compromised recovery channels | Module 12 distinguishes document exposure, credential exposure and identity misuse indicators |
| Digital footprint and app permissions | Module 13: privacy settings, permissions and digital exposure | Do not duplicate detailed privacy-setting or app-permission review here |

**Boundary rule:** Module 12 should teach safe handling and verification of identity evidence. Module 11 covers broader personal information; Module 13 covers privacy controls and digital exposure. Account compromise mechanics should remain in the account-security modules.

## Proposed assessment-copy rewrites

These proposals apply only to independent formal assessment copies. Academy source questions remain unchanged.

### Rewrite A — verify the grant programme (`CT-A04-M12-L01-Q02`)

**Proposed stem:** A trader in Ugep receives a message offering a business grant. The sender asks for an identity-card image through a personal WhatsApp number but does not identify the administering agency or provide an official application reference. What should the trader do before sharing any document?

**Best-answer direction:** Independently identify the claimed agency and verify the programme using its published official contact or portal. Only then follow the verified application process and disclose the minimum required information.

### Rewrite B — NIN and OTP are different kinds of information (`CT-A04-M12-L02-Q03`)

**Proposed stem:** A form asks for a NIN to identify an applicant and also asks the applicant to type an OTP received during a separate account sign-in. Which assessment is correct?

**Best-answer direction:** A NIN is identity information and may be requested through a verified, proportionate process; an OTP is an authentication secret and should only be entered into the genuine service flow the user initiated, never supplied to an unrelated requester.

### Rewrite C — identity check versus caller demand (`CT-A04-M12-L03-Q04`)

**Proposed stem:** An incoming caller says they need your passport number, banking PIN and OTP to match your identity record. Which part of the request is unacceptable?

**Best-answer direction:** Never disclose a PIN or OTP to the caller. End the incoming interaction and verify the identity-check requirement with the organisation through a separately located official channel.

### Rewrite D — recipient-specific cloud sharing (`CT-A04-M12-L04-Q03`)

**Proposed stem:** A verified institution needs a copy of your identity document for an application. You must submit it using a cloud link. Which sharing arrangement best limits unintended access?

**Best-answer direction:** Use a verified recipient-specific permission, apply an expiry or revoke access where supported, and avoid public or unrestricted “anyone with the link” access.

### Rewrite E — document exposure versus identity theft (`CT-A04-M12-L02-Q04`)

**Proposed stem:** You discover that an image of your NIN slip was sent to an unknown contact, but you have no evidence that an account was accessed. What is the most accurate conclusion and response?

**Best-answer direction:** Treat the document as exposed, not as proof that identity theft is complete. Stop further disclosure, preserve the communication, monitor relevant activity and seek guidance from affected providers or the issuing authority through verified channels.

### Rewrite F — preserve a useful identity-incident timeline (`CT-A04-M12-L06-Q04`)

**Proposed stem:** You suspect someone is using your identity details to attempt account registrations. Which record would best help providers investigate?

**Best-answer direction:** Preserve original alerts and messages, dates/times, suspicious links, affected service names, provider case numbers and relevant activity records in a secure, organised timeline. Do not edit evidence or publicly accuse an unverified person.

## Technical and editorial accuracy notes

1. **NIN:** It is a persistent identity reference, not a password or an authentication code. Exposure can increase impersonation and social-engineering risk, but does not automatically prove identity theft.
2. **OTP:** It is an authentication code that can approve or verify an action. It should only be entered into a genuine service flow the user independently initiated and trusts, not read to a caller or sent to an unrelated person.
3. **Identity documents:** Physical originals and clear digital copies can expose identifying details. A copy can be forwarded or reused; do not claim every copy can be recalled after sending.
4. **HTTPS:** It protects data in transit but does not prove that a site belongs to the claimed organisation or that the request is legitimate.
5. **Verification:** Independently located contact details are stronger than numbers, links or account handles supplied in an unsolicited request. A logo, branded letter or familiar account is not proof of authority.
6. **Legitimate checks:** Avoid suggesting that no legitimate organisation may ever request identity documents. The assessment should ask whether the purpose, necessity, recipient and submission channel are verified and proportionate.
7. **Redaction:** Use a suitable method that permanently removes permitted fields; inspect the exported copy. Do not alter names, photographs, dates or document numbers to misrepresent official information.
8. **Cloud sharing:** Recipient-specific access, expiry and revocation depend on provider features. Phrase these as controls “where supported”.
9. **Accidental disclosure:** Requesting deletion or non-forwarding may help, but cannot guarantee that a recipient has not copied the document. Preserve evidence and follow the relevant provider/organisation incident process.
10. **SIM loss:** Sudden loss of mobile service has several possible causes. In combination with unexpected account alerts it warrants urgent verification, but does not by itself confirm a SIM swap.
11. **Unexpected codes:** They can indicate an attempted registration or reset, not necessarily a successful compromise. Never share the code with anyone offering help.
12. **Legal claims:** If questions later assert specific Nigerian NIMC, data-protection, banking or telecom obligations, verify the current official position and escalate uncertain legal interpretations for specialist review.

## Formal assessment-bank recommendations

- Primary domain: **Identity Protection**.
- Optional secondary tags: identity documents, NIN, identity verification, document minimisation, secure redaction, controlled sharing, identity theft, SIM-swap indicators, evidence preservation.
- Retain source Academy question ID and lesson/version lineage for every independent assessment copy.
- Use stable option IDs; keep answer mappings server-side and randomise question and option order server-side.
- Never expose correct-answer keys or option IDs to browser payloads.
- Store immutable question/option snapshots for completed attempts.
- Do not automatically publish on the basis of this review; approval and publication remain separate lifecycle stages.
- Specialist escalation is not required for the current core principles. Escalate future jurisdiction-specific claims about NIN administration, identity-verification authority, telecom obligations or statutory reporting.

## Final disposition summary

| Review outcome | Questions |
|---|---:|
| Keep as distinct competency (some light refinement) | 10 |
| Revise assessment copy to remove overlap / sharpen competency | 14 |
| Exclude outright | 0 |
| Specialist escalation required from this review | 0 |

These are editorial recommendations for independent formal assessment copies, not publication approvals. No Academy source question was deleted, modified or approved for publication.

## Next step

Proceed to **Identity Protection — Module 13: Privacy, Permissions and Digital Exposure**. Review all 24 questions and compare them with Modules 11–12, especially public digital footprints, privacy settings, application permissions, location exposure and information retained by online services.
