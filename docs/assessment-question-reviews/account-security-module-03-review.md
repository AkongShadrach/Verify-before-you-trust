# Account Security — Module 03 Question Review

**Branch:** feature/pi-network-integration  
**Source:** Academy Module 03, 6 lessons, 24 knowledge-check questions  
**Purpose:** Editorial review for independent formal-assessment copies. The Academy source is not modified.

## Batch result

- 24 source questions screened together.
- All 24 have structurally valid source records.
- Repeated password-reuse concepts identified and consolidated into distinct assessment objectives.
- Password-manager purpose questions identified as overlapping.
- Original source IDs are retained below for traceability.
- No source Academy question is deleted or rewritten in place.

## Consolidation and rewrite decisions

### 1. Password reuse and predictable variations

**Canonical source:** CT-A02-M03-L01-Q01  
**Related source:** CT-A02-M03-L02-Q02  
**Related source:** CT-A02-M03-L03-Q02

Keep the canonical item focused on credential stuffing and cross-service exposure. Rework the other two assessment copies to test different decisions rather than repeat the same general warning.

**Rewritten assessment item — predictable password patterns**

A staff member uses the same base password for several services, changing only the final number for each one. One service reports a credential breach. Why should the staff member assume the other accounts may also be at risk?

- The variations may be predictable, allowing attackers to test likely versions against other services.
- Changing one character guarantees that the other passwords cannot be guessed.
- The breach can affect only the service that first reported it.
- The different final numbers automatically activate additional authentication.

**Correct answer:** The variations may be predictable, allowing attackers to test likely versions against other services.

**Rewritten assessment item — credential-stuffing response**

A security alert reports that an email-and-password combination used by an employee appeared in a third-party breach. The employee used a similar password on the organisation's cloud workspace. Which risk should the organisation address first?

- Automated attempts to use the exposed credentials or predictable variants against the workspace.
- Automatic deletion of every file stored in the workspace.
- Immediate loss of the organisation's internet connection.
- Automatic disabling of all employee devices.

**Correct answer:** Automated attempts to use the exposed credentials or predictable variants against the workspace.

These are still related concepts, but the first tests password-pattern predictability while the second tests the operational risk of credential stuffing. If the final bank needs fewer items, they can be merged rather than retained as near duplicates.

### 2. Password-manager purpose

**Canonical source:** CT-A02-M03-L01-Q04  
**Related source:** CT-A02-M03-L04-Q01

Keep one direct knowledge item about the core purpose of a password manager. Use the other assessment copy to test safe operational use rather than asking the same purpose question again.

**Rewritten assessment item — unsafe autofill context**

A password manager offers to fill a saved bank password on a page opened from an unexpected message. What is the safest decision?

- Stop and independently confirm that the page is the bank's genuine website before signing in.
- Accept the autofill because saved passwords are only recognised by genuine websites.
- Enter the password manually instead of using autofill.
- Approve any browser warning because the password manager has identified the page.

**Correct answer:** Stop and independently confirm that the page is the bank's genuine website before signing in.

### 3. Password exposure versus account compromise

**Sources:** CT-A02-M03-L05-Q01, CT-A02-M03-L05-Q03, CT-A02-M03-L05-Q04

Retain the distinction between exposure and confirmed unauthorised access. These are not duplicates if their assessment objectives remain explicit:
- Exposure: a secret may be accessible to an unauthorised person.
- Response to confirmed exposure: change it through the genuine service and anywhere reused.
- Evidence of compromise: unfamiliar successful access or unauthorised recovery changes.

No merge is recommended for this group. Keep the questions focused on these separate stages.

### 4. Shared-device session safety

**Sources:** CT-A02-M03-L06-Q02 and CT-A02-M03-L06-Q03

These test different issues and should remain distinct:
- Closing a tab does not necessarily terminate an authenticated session.
- Suspected malware or credential capture requires containment using a separate trusted device.

Retain both, with the second kept focused on safe containment rather than routine sign-out.

## Remaining Module 03 items

The remaining items cover distinct competencies and may proceed to metadata/domain review, subject to the standard accuracy and clarity checks:
- unique password and passphrase selection;
- avoiding personal information in passwords;
- when to change exposed credentials;
- protecting the primary email account;
- password-manager vault protection;
- independently verifying unexpected breach notices;
- recognising phishing pages;
- phishing-resistant authentication;
- individual staff accounts and least-privilege access;
- active-session review and recovery after suspected compromise.

## Editorial quality notes

- Avoid absolute wording such as "always" unless the security rule genuinely has no relevant exception.
- Keep distractors plausible but clearly unsafe or incorrect in the stated scenario.
- Avoid implying that password-manager autofill is a perfect phishing detector; users must still verify the destination and understand their manager's origin-matching behaviour.
- Avoid suggesting that every breach notification proves an account was accessed. Exposure and confirmed compromise are different conditions.
- Preserve the intended correct security principle when rewriting.

## Batch disposition

This batch is **AI-reviewed for duplication and editorial improvement**, not formally approved or published. Any technical uncertainty must be escalated rather than silently treated as verified. The formal assessment copy must receive its own permanent ID, stable option IDs, primary domain, difficulty, competency, answer key and immutable version snapshot during bank preparation.
