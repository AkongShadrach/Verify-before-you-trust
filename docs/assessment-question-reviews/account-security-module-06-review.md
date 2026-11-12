# Account Security — Module 06 Question Review: Account Sessions and Connected Applications

**Branch:** feature/pi-network-integration  
**Source:** Academy Module 06, six lessons, 24 knowledge-check questions  
**Purpose:** AI-led editorial review for independent formal-assessment copies. Original Academy source content remains unchanged.

## Batch result

All 24 Module 06 source questions were screened together. The main repeated or overlapping concepts are:
- approximate sign-in location should not be treated as proof by itself;
- unfamiliar connected applications and their permission scopes;
- revoking an application grant does not erase data already copied;
- removing unused integrations without disrupting business workflows;
- account-access review and response to suspicious forwarding rules.

The questions are not all duplicates: session revocation, application authorisation, local browser traces and data already copied by a third party are different controls. The formal assessment should make those distinctions explicit.

## 1. Unfamiliar session and location interpretation

**Canonical source:** CT-A02-M06-L01-Q02  
**Related source:** CT-A02-M06-L05-Q01  
**Related source:** CT-A02-M06-L01-Q03

Keep one question on how to investigate and revoke an unfamiliar session. Merge the two location-interpretation questions into one stronger question that makes clear location is only one signal.

**Rewritten assessment item — assess several sign-in signals**

A business owner reviews an email account and sees a successful sign-in from a city they have not recently visited. The device type and time are unfamiliar too. The owner sometimes uses mobile data and a VPN. What is the best response?

- Treat the city name alone as proof of compromise and delete the account.
- Ignore the entry because VPNs can change locations.
- Compare device, browser, time and related security events, then use the provider's official controls to revoke the session if it cannot be explained and investigate possible compromise.
- Contact the device shown in the session list and ask its owner to sign out.

**Correct answer:** Compare device, browser, time and related security events, then use the provider's official controls to revoke the session if it cannot be explained and investigate possible compromise.

This retains the nuance: location may be inaccurate, but an unfamiliar device and time are additional signals that deserve investigation.

## 2. Connected application permission scope

**Canonical source:** CT-A02-M06-L02-Q02  
**Related source:** CT-A02-M06-L05-Q02

Keep one direct item about excessive permissions. Rewrite the related item to test the correct response to an unknown grant on a work account, including organisational reporting.

**Rewritten assessment item — unfamiliar work integration**

An employee discovers an application they do not recognise has permission to read and send messages from the company's email account. What should happen first?

- Assume the grant is safe because the account provider displayed an authorisation screen.
- Share the mailbox password with the application publisher to confirm the connection.
- Use the provider's official security controls to review and revoke the unauthorised grant, notify the authorised IT/security team and investigate related account activity.
- Delete the entire company mailbox before informing anyone.

**Correct answer:** Use the provider's official security controls to review and revoke the unauthorised grant, notify the authorised IT/security team and investigate related account activity.

## 3. Revoking an application does not erase previously copied data

**Canonical source:** CT-A02-M06-L02-Q03  
**Related source:** CT-A02-M06-L05-Q04

These are near duplicates. Keep one item testing the limitation of revocation. Rewrite the second to test the follow-up action when the third party may have received sensitive information.

**Rewritten assessment item — assess possible prior data exposure**

A former marketing tool has been disconnected from a company's cloud account. The tool previously had permission to read customer contact records. What should the company understand and do next?

- Disconnection proves the tool never accessed the records.
- The company should assess what data the tool could have accessed, review available access logs and follow its vendor and incident-handling process if sensitive data may have been exposed.
- Every copy of the records is automatically erased when the permission is revoked.
- The company should reconnect the tool to check whether it still has the data.

**Correct answer:** The company should assess what data the tool could have accessed, review available access logs and follow its vendor and incident-handling process if sensitive data may have been exposed.

The canonical item explains that revocation stops future access through the grant but cannot guarantee deletion of prior copies. The rewrite tests responsible data-exposure follow-up.

## 4. Removing unused business integrations

**Canonical source:** CT-A02-M06-L03-Q01  
**Related source:** CT-A02-M06-L03-Q03  
**Related source:** CT-A02-M06-L06-Q02

These questions share the idea that integrations should be checked before revocation. Keep one item on verifying business ownership and dependencies. Rewrite the second to test a safe decommissioning sequence; retain the third only if it tests a distinct approval and accountability decision.

**Rewritten assessment item — planned integration retirement**

A small business stops using a social-media scheduling platform. The platform still has permission to publish posts on the business account. What is the safest decommissioning process?

- Change the social account password and assume the integration loses access.
- Delete all business posts before disconnecting the tool.
- Confirm that no scheduled work or required workflow depends on it, revoke its authorisation through the official account settings, and verify that the grant is no longer active.
- Leave it connected because the business no longer opens the application.

**Correct answer:** Confirm that no scheduled work or required workflow depends on it, revoke its authorisation through the official account settings, and verify that the grant is no longer active.

## 5. Browser sessions versus connected-application grants

**Source:** CT-A02-M06-L03-Q02

Retain this as a distinct concept. A browser session and an OAuth/application grant are different access mechanisms. Improve the assessment copy to test a concrete case rather than asking for a definition only.

**Rewritten assessment item — separate access paths**

An employee signs out of a cloud account on a laptop but later discovers that a third-party reporting integration still appears in the account's authorised-applications list. Why?

- Signing out the browser does not necessarily revoke a separate application authorisation; the grant must be reviewed and removed through the provider's connected-app controls if no longer needed.
- Every application grant is stored only in the browser tab.
- Signing out automatically deletes every application grant, so the list must be a display error.
- The employee must share the account password with the integration developer.

**Correct answer:** Signing out the browser does not necessarily revoke a separate application authorisation; the grant must be reviewed and removed through the provider's connected-app controls if no longer needed.

## 6. Shared and public computer session hygiene

**Sources:** CT-A02-M06-L04-Q01 and CT-A02-M06-L04-Q04

Keep one question on why closing a tab is not equivalent to signing out. Rewrite the second to test remote containment after the user has already left the cybercafé or shared workstation.

**Rewritten assessment item — forgotten cybercafé session**

A student uses a cybercafé computer to access a personal email account and realises after leaving that they closed the browser tab without signing out. What should they do?

- Return the next day and ask an unknown customer to close the session.
- Use a trusted phone or computer to open the genuine email provider's security settings, revoke the cybercafé session and change the password if it may have been exposed.
- Assume the session ended because the tab was closed.
- Send the account password to the cybercafé attendant.

**Correct answer:** Use a trusted phone or computer to open the genuine email provider's security settings, revoke the cybercafé session and change the password if it may have been exposed.

Keep the private-browsing question distinct: private browsing limits some local browser traces but does not guarantee safety from malware, monitoring or screen observation. Keep the sensitive local-file question distinct and align deletion advice with organisational retention policy.

## 7. Suspicious forwarding rules and persistence

**Source:** CT-A02-M06-L06-Q03

Retain this as a high-value scenario. It tests a persistence and data-exfiltration route that is not equivalent to revoking a session or application grant. Strengthen the independent assessment copy so the learner must preserve useful evidence while containing exposure.

**Rewritten assessment item — unauthorised mailbox forwarding**

During a routine review, a business owner finds a mailbox rule that silently forwards incoming supplier invoices to an unfamiliar external address. Nobody on the current team recognises the rule. What is the most appropriate response?

- Delete the rule and take no further action because the password has not changed.
- Preserve relevant details such as the rule, timestamps and related account activity, then contain the unauthorised forwarding, review sessions and recovery settings, and report the suspected compromise through the proper channel.
- Create another forwarding rule to a personal mailbox as a backup.
- Wait for the next monthly review to see whether the rule remains.

**Correct answer:** Preserve relevant details such as the rule, timestamps and related account activity, then contain the unauthorised forwarding, review sessions and recovery settings, and report the suspected compromise through the proper channel.

## 8. Distinct questions to retain

These test different competencies and should not be merged solely because they all concern account access:
- definition of an account session: CT-A02-M06-L01-Q01;
- response after revoking a session when a password may be stolen: CT-A02-M06-L01-Q04;
- identifying what a connected application is: CT-A02-M06-L02-Q01;
- private browsing limitations: CT-A02-M06-L04-Q02;
- handling sensitive local files on shared workstations: CT-A02-M06-L04-Q03;
- verifying an unexpected security alert without using its embedded link: CT-A02-M06-L05-Q03;
- account prioritisation and documented organisational access reviews: CT-A02-M06-L06-Q01 and CT-A02-M06-L06-Q04.

## 9. Cross-module boundaries and editorial cautions

- Module 03 covers password protection and Module 04 covers authentication. Module 06 should focus on session lifecycle, connected-app grants, permission scope, persistence and access governance rather than repeating password or MFA basics.
- Module 05 covers recovery contacts and recovery methods. Keep recovery-method review in Module 06 only where it forms part of a broader access review or compromise investigation.
- Do not equate an OAuth/application grant with a browser session, API token or application password; they are different mechanisms and provider interfaces vary.
- Revoking a grant prevents future access through that authorisation but does not prove that previously copied data has been erased.
- A location label is approximate and must be assessed with device, browser, time and related events. Do not tell learners to ignore unfamiliar locations automatically.
- Private browsing does not make a shared computer trustworthy and does not protect against malware, keylogging, screen monitoring or network observation.
- Signing out a session does not necessarily remove malware or stop an attacker using stolen credentials to sign in again.
- Before revoking a business integration, verify ownership and operational dependencies. During suspected compromise, prioritise containment while coordinating with the responsible administrator.
- Preserve evidence where useful, but do not delay urgent containment of an active data leak.
- Use precise language: "revoke access through the provider's official controls" rather than assuming all services have identical menus or revocation behaviour.

## Batch disposition

All 24 Module 06 questions have been screened for repeated concepts, context, domain fit and assessment suitability. This is an AI-led editorial review, not formal publication approval. The independent assessment copies still require permanent IDs, stable option IDs, primary domain, difficulty, competency, server-held answer key and immutable attempt snapshots. Escalate only genuine technical uncertainty or high-impact exceptions for focused human judgement.
