# Identity Protection — Module 11 Review

**Module:** Protect Personal Information  
**Source:** `lib/academy/lesson-content/protect-personal-information.ts`  
**Branch reviewed:** `feature/pi-network-integration`  
**Review scope:** All 24 Academy knowledge-check questions across lessons 01–06  
**Source status:** Academy lesson content is in recovery-required status. This review does not approve or publish formal assessment items.

## Executive result

All 24 knowledge-check questions were extracted and reviewed. The module covers personal-information definitions, minimum-necessary disclosure, authentication secrets, public oversharing, family and children's privacy, location exposure, workplace records, safe data sharing, and privacy-respecting assistance.

The strongest questions are contextual and test practical disclosure decisions. The main weakness is repetition: OTP protection appears in several lessons and overlaps with earlier account/payment modules; multiple questions repeat “verify the requester and share only what is necessary”; family-photo/location items revisit the same oversharing principle; and redaction/data-minimisation questions overlap with the next identity-document module.

**Recommendation:** retain the core learning objectives but make the formal assessment copies more distinct. Module 11 should concentrate on personal information lifecycle, contextual disclosure, public and group exposure, data minimisation, and privacy-aware handling. OTP mechanics should remain primarily in account-security assessments; identity-document handling and secure redaction should be examined more deeply in Module 12; app permissions and digital footprint controls belong primarily in Module 13.

## Review rubric

Each question was checked for a single defensible best answer, alignment with its lesson objective, scenario realism, distractor quality, explanation usefulness, technical accuracy, and distinction from other questions in this module and from Modules 03–10.

## Findings and dispositions

### 1. Definition of personal information and minimum-necessary disclosure

Related items:
- `CT-A04-M11-L01-Q01`
- `CT-A04-M11-L01-Q04`
- `CT-A04-M11-L01-Q02`
- `CT-A04-M11-L03-Q02`
- `CT-A04-M11-L06-Q01`
- `CT-A04-M11-L06-Q03`

**Finding:** L01-Q01 and L01-Q04 are useful foundational questions but are abstract. L01-Q02 and L03-Q02 both involve an organisation requesting more sensitive information than appears necessary. L06-Q01 tests a clear delivery-task minimisation example; L06-Q03 tests organisational form design, access restriction and retention.

**Disposition**
- Keep `L01-Q01` as the definition anchor. Strengthen the wording to emphasise that combinations of seemingly ordinary details may identify a person.
- Keep `L01-Q04` as the direct minimum-necessary principle question, but use it as a concise concept check rather than another long scenario.
- Revise `L01-Q02` to focus on assessing proportionality and purpose in a training registration, not simply spotting an unverified organiser. The correct response should ask which fields are genuinely required and verify the programme before providing sensitive details.
- Revise `L03-Q02` to test recruitment data handling: distinguish legitimate later-stage identity checks from an implausibly early request for bank statements and identity documents, and verify the employer and vacancy.
- Keep `L06-Q01` as a clear task-to-data proportionality question, with the task explicitly limited to delivery coordination.
- Keep `L06-Q03` as a distinct organisational privacy-design scenario. Specify the workshop's actual operational need and require minimised collection, restricted access and a defined retention period.

### 2. OTPs, passwords and recovery codes — excessive overlap

Related items:
- `CT-A04-M11-L01-Q03`
- `CT-A04-M11-L02-Q01`
- `CT-A04-M11-L02-Q04`
- `CT-A04-M11-L03-Q01`
- `CT-A04-M11-L03-Q04`
- `CT-A04-M11-L06-Q04`

**Finding:** Six questions repeat the same core rule: authentication secrets must not be disclosed. Several also overlap with Module 04 (MFA/OTP), Module 05 (recovery codes), Module 07 (payment authorisation), Module 08 (fake payment support) and Module 10 (bank impersonation).

**Disposition**
- Revise `L01-Q03` to test the distinction between knowing personal details and proving authority to make a SIM-related account change. The primary competency should be independent verification of the caller, not another generic OTP refusal question.
- Revise `L02-Q01` to focus on identifying categories of information that must remain confidential, but do not repeat a generic “which should never be shared” MCQ. Use a scenario in which a person is preparing a public awareness post and must remove a recovery code from a screenshot.
- Revise `L02-Q04` to focus on how publicly exposed profile information can be used to personalise a social-engineering approach. The action should be to stop the interaction, avoid disclosure and independently contact the provider, but avoid making OTP refusal the entire tested competency.
- Merge the generic “strongest protection” concept in `L03-Q01` into the better contextual questions or revise it to classify direct identifiers, sensitive personal data and authentication secrets. Do not keep another interchangeable OTP/password/recovery-code definition question.
- Keep `L03-Q04` as the canonical post-OTP-disclosure incident response item. It is the only question in this group that tests what to do after a secret has already been disclosed; retain immediate bank contact, account securing and activity review.
- Revise `L06-Q04` to focus on the privacy boundary during customer support: what transaction information may be appropriate to provide through verified support and what authentication information must remain secret. Avoid repeating the generic OTP rule.

### 3. Children's information, photographs and location exposure

Related items:
- `CT-A04-M11-L02-Q02`
- `CT-A04-M11-L02-Q03`
- `CT-A04-M11-L04-Q04`
- `CT-A04-M11-L05-Q01`

**Finding:** All four address information exposed by photographs, location posts or predictable routines. They are related but can test different decisions: image metadata/content, real-time location, delayed sharing and the privacy of other children.

**Disposition**
- Keep `L02-Q02` as the canonical child-photo scenario. Ensure the answer covers visible identifiers such as school badges, full names, uniforms and timetables, and that privacy settings alone do not remove the information from the image.
- Keep `L02-Q03` as the location and travel-risk concept question. Avoid implying that a post automatically reveals that a home is empty; phrase this as information that may help infer routines or periods of absence.
- Revise `L04-Q04` to test delayed publication of a recurring location pattern, rather than repeating the same general “delay location posts” answer. For example, a weekly public check-in can expose a predictable routine even if each post is delayed.
- Keep `L05-Q01` as the distinct privacy/permission scenario involving other people's children. Emphasise consent/authorisation and avoiding disclosure of children's identifying details and routines.

### 4. Family and community sharing

Related items:
- `CT-A04-M11-L04-Q01`
- `CT-A04-M11-L05-Q02`
- `CT-A04-M11-L05-Q03`
- `CT-A04-M11-L05-Q04`

**Finding:** These are useful Nigerian everyday contexts, but they currently test overlapping ideas about familiarity, group membership, consent and forwarding.

**Disposition**
- Keep `L04-Q01` as the family impersonation scenario. Its primary competency is verifying an urgent request through a separate known contact, not general privacy settings.
- Keep `L05-Q02` as the sensitive-record exposure scenario, but make the first response include limiting further group access and contacting the data subject privately. Avoid suggesting that the person who posted the record can always delete copies already downloaded by group members.
- Revise `L05-Q03` to test group membership change and forwarding risk. The learner should understand that a group is not a confidential storage location and should move sensitive information to an authorised, suitably protected channel.
- Keep `L05-Q04` as the consent/authority scenario when helping a relative. Explicitly distinguish practical assistance from permission to access, retain or redistribute all of the relative's records.

### 5. Workplace and file-sharing exposure

Item:
- `CT-A04-M11-L04-Q03`

**Disposition:** Keep. This is a strong, distinct workplace privacy scenario. The question should make clear that a photograph can expose information in the background, including access badges, customer records, screens, whiteboards or printed documents. The correct action is to avoid publishing the unedited image and follow workplace confidentiality rules.

### 6. Hidden spreadsheet information and sanitised reporting

Item:
- `CT-A04-M11-L03-Q03`

**Disposition:** Keep. This tests an important file-sharing misconception: hidden columns or filtered data are not necessarily removed from the file. Retain the instruction to create a separate report with only the necessary aggregate figures and inspect the exported file before sharing. Do not imply that changing a filename or placing visual shapes over data sanitises a workbook.

### 7. Redaction and document handling — boundary with Module 12

Related items:
- `CT-A04-M11-L06-Q02`
- `CT-A04-M11-L03-Q03`

**Finding:** L06-Q02 tests safe redaction; Module 12 is explicitly dedicated to identity documents, copies and verification. L03-Q03 tests hidden workbook data and is a different file-disclosure issue.

**Disposition**
- Revise `L06-Q02` to a general personal-data redaction case only if Module 12 retains the detailed identity-document redaction competency. Otherwise merge the technical redaction mechanics into Module 12 and use this Module 11 slot for another data-minimisation scenario.
- Keep `L03-Q03` in Module 11 because hidden spreadsheet data is a distinct information-sharing risk, not merely document redaction.

## Cross-module comparison with Modules 03–10

| Theme | Earlier module coverage | Module 11 boundary |
|---|---|---|
| OTP/MFA/recovery secrets | Module 04: MFA prompts and OTP; Module 05: recovery codes and recovery channels | Teach privacy classification and exposure context, not repeat account-authentication mechanics |
| SIM-related impersonation | Account/device protection topics; Module 10 bank/network impersonation patterns | Focus on how personal details create false credibility; technical SIM-swap response belongs in device/account lessons |
| Family impersonation | Module 10: urgent family transfer to third-party beneficiary | Keep the identity and publicly sourced personal-detail angle; avoid re-teaching payment verification |
| Identity-document disclosure | Module 12: document copies, NIN, verifier legitimacy and safe submission | Module 11 should teach broader personal-data minimisation; leave document-specific controls to Module 12 |
| Marketplace/bank support | Modules 08–10: payment confirmation, fake support, OTP and bank contact | Avoid repeating payment or bank incident steps |
| Digital footprint and permissions | Module 13: privacy settings, application permissions and digital exposure | Keep basic public oversharing principles; reserve detailed settings/permission review for Module 13 |
| Evidence and file sharing | Module 08: payment evidence; Module 06: connected apps and access | Keep workplace file sanitisation and hidden spreadsheet data as information-disclosure competencies |

**Boundary rule:** Module 11 should teach what personal information is, why context and combinations matter, and how to minimise disclosure across daily life. Module 12 should handle identity-document-specific verification and protection. Module 13 should handle privacy settings, app permissions and digital footprint controls.

## Proposed assessment-copy rewrites

These are proposals for independent formal assessment copies only. Academy source files remain unchanged.

### Rewrite A — proportional registration data (`CT-A04-M11-L01-Q02`)

**Proposed stem:** A community skills programme asks applicants for a phone number and preferred training location, but its form also requires a bank statement, NIN and card photograph before showing the organiser's identity or explaining the programme. What is the most appropriate response?

**Best-answer direction:** Do not submit the excessive data. Verify the organiser and programme independently, ask why each field is necessary, and provide only proportionate information through a verified process.

### Rewrite B — public screenshot hygiene (`CT-A04-M11-L02-Q01`)

**Proposed stem:** You want to post a screenshot showing that you successfully recovered an account. The screenshot includes a recovery code in one corner. What should you do before publishing?

**Best-answer direction:** Do not publish the code. Remove the secret securely from the image or choose a different screenshot, inspect the final image and never expose recovery material publicly.

### Rewrite C — personal details used to impersonate support (`CT-A04-M11-L02-Q04`)

**Proposed stem:** An unsolicited support account mentions your employer and recent public event attendance, then asks you to confirm additional private account details. What should you infer?

**Best-answer direction:** Publicly available facts can be used to personalise an impersonation attempt; they do not authenticate the account. Stop sharing information and verify through the provider's independently located official channel.

### Rewrite D — predictable routine exposure (`CT-A04-M11-L04-Q04`)

**Proposed stem:** You publish a location update every Friday after leaving work. Even when you post later, the repeated pattern reveals where you regularly go and when you are away. Which adjustment best reduces this exposure?

**Best-answer direction:** Avoid publishing predictable location routines, limit the audience and share only what is necessary; delaying a post alone may not remove the pattern.

### Rewrite E — group membership and sensitive information (`CT-A04-M11-L05-Q03`)

**Proposed stem:** A community group originally had 12 members but now has 38, including people you do not know. Someone asks you to upload a spreadsheet containing members' phone numbers and home addresses. What is the safest approach?

**Best-answer direction:** Do not upload the full spreadsheet to the group. Confirm the authorised recipients and purpose, minimise the data and use a suitably restricted channel.

### Rewrite F — redaction boundary (`CT-A04-M11-L06-Q02`)

**Proposed stem:** A training organiser asks for a report showing attendance totals by location. Your source workbook includes participant names and phone numbers. What is the safest way to prepare the report?

**Best-answer direction:** Create a separate aggregate report containing only the required totals, inspect it for hidden sheets/columns and metadata, and share it only with authorised recipients. Leave detailed identity-document redaction mechanics to Module 12.

## Technical and editorial accuracy notes

1. **Personal information:** It includes direct identifiers and combinations of details that can reasonably identify or be linked to a person. Avoid limiting it to NIN, passport or bank records.
2. **Sensitive information:** Treat authentication secrets, identity records, financial records and other sensitive personal details according to the risk and context. Avoid implying every data category has identical legal classification.
3. **Minimum necessary:** Collect or disclose only what is needed for a specific, legitimate and verified purpose. A field being optional or technically available does not make it necessary.
4. **Public information:** Public availability does not make information harmless. Attackers can combine public details to personalise social engineering or infer routines.
5. **OTP/recovery codes:** These are authentication secrets. Their exposure may permit account access or authorise an action; never ask a user to share them with unsolicited support contacts.
6. **Location and routine:** Avoid deterministic claims that one post proves a home is empty. Explain that repeated or real-time details can help infer movement and absence patterns.
7. **Children and third parties:** Do not assume a parent, relative or group member has unlimited authority to publish another person's information. Consider permission, necessity and foreseeable exposure.
8. **Workplace data:** A background screen, access badge, printed list or whiteboard may expose confidential information even when it is not the subject of the photograph.
9. **Hidden spreadsheet content:** Hidden columns, filtered rows, comments, sheets and metadata may remain in the file. A separate sanitised export is safer than relying on display settings.
10. **Redaction:** A visual overlay is not secure redaction if the underlying text or pixels remain recoverable. Use an appropriate permanent method and inspect the exported file.
11. **Incident response:** If data is exposed, limit further access where possible, preserve evidence and contact relevant providers/authorities through verified channels. Do not promise that deletion can retrieve copies already downloaded or forwarded.
12. **Legal precision:** If future questions make claims about Nigerian data-protection rights, controller obligations, lawful bases or retention duties, verify the current legal position and escalate uncertain legal interpretations for specialist review.

## Formal assessment-bank recommendations

- Primary domain: **Identity Protection**.
- Optional secondary tags: personal information, data minimisation, privacy, oversharing, location exposure, family privacy, workplace confidentiality, file sanitisation, social engineering.
- Keep source Academy question ID and lesson/version lineage for each independent assessment copy.
- Use stable option IDs; keep answer mappings server-side and randomise options server-side.
- Never expose correct-answer keys or option IDs to browser payloads.
- Store immutable question/option snapshots for completed attempts.
- Do not automatically publish on the basis of this review; approval and publication remain separate lifecycle stages.
- Specialist escalation is not required for the current core principles. Escalate future jurisdiction-specific legal claims or unusual data-handling advice.

## Final disposition summary

| Review outcome | Questions |
|---|---:|
| Keep as distinct competency (some light refinement) | 9 |
| Revise assessment copy to remove overlap / sharpen competency | 15 |
| Exclude outright | 0 |
| Specialist escalation required from this review | 0 |

These are editorial recommendations for independent formal assessment copies, not publication approvals. No Academy source question was deleted, modified or approved for publication.

## Next step

Proceed to **Identity Protection — Module 12: Identity Documents and Verification**. Review all 24 questions and compare them against this module, especially document copies, NIN, legitimate verification requests, redaction, identity theft and exposure response. Keep document-specific questions distinct from Module 11's broader personal-information and privacy competencies.
