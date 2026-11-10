import type { AcademyLessonContentRecord } from "./lesson-content";

export const ACCOUNT_DEVICE_COMPROMISE_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A08-M30-L01": {
    "lessonId": "CT-A08-M30-L01",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Account compromise occurs when someone gains access to an account or its functions without the owner's permission. The attacker may use stolen credentials, a reused password, a stolen session, a compromised device, social engineering or a weak recovery process. Compromise can affect email, social media, banking, work systems and cryptocurrency services."
      },
      {
        "type": "heading",
        "text": "Understand how account access is taken"
      },
      {
        "type": "bullet-list",
        "title": "Common routes to compromise",
        "items": [
          "Phishing pages that collect passwords, recovery codes or one-time passwords.",
          "Password reuse after another website or service suffers a data breach.",
          "Malware or malicious browser extensions that capture information or sessions.",
          "SIM swap or phone-number takeover that weakens SMS-based recovery.",
          "Stolen devices with unlocked sessions or weak screen protection.",
          "OAuth or connected-app permissions granted to an untrusted service.",
          "Social engineering that persuades a person or support team to reset access."
        ]
      },
      {
        "type": "heading",
        "text": "Understand what an attacker may do"
      },
      {
        "type": "paragraph",
        "text": "An attacker may read private messages, reset other passwords, impersonate the owner, steal files, redirect payments, create forwarding rules or use the account to target contacts. Email is especially important because it often controls password resets for other services. A compromised email account can therefore become a route into many connected accounts."
      },
      {
        "type": "scenario",
        "title": "One reused password, several exposed accounts",
        "setting": "A trader in Uyo receives a warning that an unfamiliar device has accessed an email account.",
        "situation": "The trader used the same password for email, a social account and an online exchange. Friends also report messages asking them to send money.",
        "evidence": [
          "An unfamiliar successful sign-in is reported.",
          "The same password protects several services.",
          "Contacts are receiving unauthorised messages.",
          "The email account may be used to reset other passwords."
        ],
        "decision": "Should the trader change only the email password and continue using the others?",
        "consequence": "An attacker may still access other accounts or retain active sessions and recovery methods.",
        "response": "Use a trusted device to secure the email account, revoke unknown sessions, change reused passwords on other services and review recovery details and connected applications."
      },
      {
        "type": "heading",
        "text": "Account compromise versus account lockout"
      },
      {
        "type": "paragraph",
        "text": "Being unable to sign in does not by itself prove an attacker has control. A service outage, forgotten password, expired session or provider security lock can also prevent access. Verify through the official provider route, inspect security activity and look for unauthorised changes or messages before drawing conclusions."
      },
      {
        "type": "steps",
        "title": "Understand the account's exposure",
        "items": [
          "Identify the account and the information or services it controls.",
          "Determine whether the issue is a failed login, suspected unauthorised access or confirmed compromise.",
          "Check whether the password is reused on other services.",
          "Review recovery email, phone number, active sessions and connected applications.",
          "Check whether contacts or customers have received suspicious messages.",
          "Record non-secret evidence and the time the activity occurred."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Protect email and recovery channels early",
        "body": "Email and phone accounts often control recovery for other services. If either is compromised, other accounts may also be at risk."
      },
      {
        "type": "heading",
        "text": "Understand the different forms of account compromise"
      },
      {
        "type": "paragraph",
        "text": "Account compromise is broader than someone discovering a password. An attacker may obtain a password, take over a logged-in session, change recovery information, abuse an authorised connection or persuade a provider to grant access. In some cases, the owner can still sign in while the attacker also has access. In others, the owner may be locked out after the attacker changes credentials or recovery details. Recognising these differences helps identify what must be checked and secured."
      },
      {
        "type": "bullet-list",
        "title": "Common compromise types",
        "items": [
          "Credential compromise: a password, PIN or other authentication secret is stolen or exposed.",
          "Session compromise: an attacker obtains a valid login session and may access the account without knowing the password.",
          "Recovery compromise: an attacker changes or controls the email address, phone number or other method used to regain access.",
          "Permission compromise: a malicious or over-privileged connected application is allowed to access account data or perform actions.",
          "Identity impersonation: an attacker convinces a provider, colleague or contact that they are the legitimate account owner.",
          "Device-assisted compromise: malware, a stolen unlocked device or remote-access software exposes account activity.",
          "Administrative compromise: an attacker obtains access to an account that can manage other users, settings or services."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the attacker's objectives"
      },
      {
        "type": "bullet-list",
        "title": "What an attacker may seek",
        "items": [
          "Financial gain through transfers, purchases, fraudulent invoices or cryptocurrency theft.",
          "Identity information such as contact details, identity documents and private correspondence.",
          "Access to other accounts through password resets and linked recovery channels.",
          "Impersonation to deceive family members, customers, colleagues or business partners.",
          "Sensitive business or school information that can be sold, leaked or used for extortion.",
          "Long-term access through hidden sessions, forwarding rules, connected applications or newly created accounts.",
          "Disruption by deleting data, changing settings or preventing the legitimate owner from signing in."
        ]
      },
      {
        "type": "paragraph",
        "text": "The visible activity may not reveal the full objective. A fraudulent message from a social account may be an attempt to steal money, while a compromised email account may be used quietly to monitor conversations and reset other accounts. Do not assume that changing one password has removed every access path."
      },
      {
        "type": "heading",
        "text": "Identify high-value accounts and dependencies"
      },
      {
        "type": "paragraph",
        "text": "Some accounts are more important because they control access to many others. Primary email, mobile-network accounts, password managers and administrator identities often have a high recovery impact. A compromised email account may receive password-reset links for banking, social media and cloud services. A phone number may receive authentication messages. A work administrator account may create users, change permissions or access shared records."
      },
      {
        "type": "steps",
        "title": "Map account dependencies",
        "items": [
          "Identify the affected account and the services or information it controls.",
          "List the email addresses, phone numbers and authentication methods used to recover it.",
          "Identify other accounts that use the same password or depend on the affected email or phone number.",
          "Check whether the account can approve payments, manage users or access confidential information.",
          "Determine whether connected applications or delegated users have access.",
          "Prioritise accounts that can be used to reset or control other important accounts.",
          "Record the dependency map without writing passwords, OTPs or recovery phrases into it."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Secure the root of account recovery",
        "body": "An account may appear secure while its recovery email, phone number or administrator identity remains under attacker control. Review the full recovery chain."
      },
      {
        "type": "heading",
        "text": "Recognise signs that an attacker may still have access"
      },
      {
        "type": "bullet-list",
        "title": "Persistence indicators",
        "items": [
          "An unfamiliar session or device remains active after a password change.",
          "A forwarding rule, inbox filter or automatic reply appears without authorisation.",
          "A new recovery phone number, email address or multi-factor method has been added.",
          "An unfamiliar connected application, delegated user or access token remains authorised.",
          "Messages continue to be sent or settings continue to change after the owner regains access.",
          "Security alerts show repeated sign-in attempts or new sessions.",
          "A new administrator or secondary account appears unexpectedly."
        ]
      },
      {
        "type": "paragraph",
        "text": "A password change is important but may not automatically revoke every active session, application permission or recovery method. Use the provider's official security controls to review and revoke unfamiliar access. If the account is managed by an employer or school, follow its incident process and avoid making unauthorised administrative changes."
      },
      {
        "type": "heading",
        "text": "Distinguish compromise from ordinary access problems"
      },
      {
        "type": "bullet-list",
        "title": "Alternative explanations to consider",
        "items": [
          "A provider outage or maintenance window may prevent sign-in.",
          "A forgotten password or expired session may trigger a normal recovery process.",
          "A new phone, browser or travel location may generate an unfamiliar-device alert.",
          "Mobile-network routing can make a sign-in location appear inaccurate.",
          "A legitimate application update may request renewed permissions.",
          "A provider may temporarily lock an account after repeated failed attempts."
        ]
      },
      {
        "type": "paragraph",
        "text": "Verify alerts by opening the provider's official application or entering its known website address yourself. Compare the alert with your actual activity and review the genuine account security page. Treat an unexplained successful sign-in, unauthorised settings change or messages sent without your knowledge as stronger evidence than an isolated failed login or unfamiliar location."
      },
      {
        "type": "scenario",
        "title": "The owner can still sign in, but the attacker may remain",
        "setting": "A community organisation in Calabar regains access to its shared email account after a suspicious login.",
        "situation": "The administrator changes the password and can sign in again. A colleague then notices that some incoming messages are being forwarded to an unfamiliar address.",
        "evidence": [
          "The account had an unexplained successful sign-in.",
          "The password has been changed, but an unfamiliar forwarding rule remains.",
          "The account contains sensitive organisational correspondence.",
          "The administrator has not yet reviewed connected applications or active sessions."
        ],
        "decision": "Can the organisation assume the account is secure because the password was changed?",
        "consequence": "The attacker may continue receiving copies of messages or retain access through another authorised connection.",
        "response": "Use the provider's official security controls and the organisation's incident procedure to remove unauthorised forwarding, review sessions and connected applications, secure recovery methods and preserve relevant records. Confirm the account is safe before returning it to normal use."
      },
      {
        "type": "heading",
        "text": "Understand the wider impact on people and organisations"
      },
      {
        "type": "paragraph",
        "text": "A compromised personal account can expose family conversations, photos, financial notifications and identity details. A compromised business account may expose customer records, invoices, supplier details or internal documents. A school account may provide access to learner or staff information. Consider the people who may be affected, the information involved and whether the account can be used to target others. Follow the relevant provider or organisation's reporting and privacy procedures."
      },
      {
        "type": "scenario",
        "title": "A compromised social account targets customers",
        "setting": "A small business owner in Port Harcourt notices that the business social media page has posted an investment offer that the owner did not approve.",
        "situation": "Customers begin sending messages asking whether the offer is genuine. The owner can still access the page, but an unfamiliar administrator is listed.",
        "evidence": [
          "A post was published without authorisation.",
          "An unfamiliar administrator account has access.",
          "Customers may be responding to a fraudulent offer.",
          "The legitimate owner still has some access to the page."
        ],
        "decision": "What risks should the owner address beyond changing the password?",
        "consequence": "The unauthorised administrator may continue publishing fraudulent content or regain access, while customers may lose money.",
        "response": "Use the platform's official security and recovery process to review administrators, sessions and connected applications. Warn customers through a verified alternative channel, preserve the post and relevant records, and report the compromise to the platform."
      },
      {
        "type": "heading",
        "text": "Respond without exposing additional secrets"
      },
      {
        "type": "steps",
        "title": "Initial actions after suspected compromise",
        "items": [
          "Stop interacting with suspicious links, callers or support messages related to the incident.",
          "Use a trusted device and navigate independently to the genuine provider.",
          "Preserve relevant alerts and record the time and nature of the activity.",
          "Secure the primary email and recovery channels if they may be affected.",
          "Review active sessions, recovery methods, connected applications and account permissions.",
          "Change exposed or reused passwords and revoke unauthorised access using official controls.",
          "Contact the bank, mobile operator, employer or service provider if financial, phone or organisational systems are involved.",
          "Warn contacts who may have received fraudulent messages through a separate trusted channel."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never share an OTP or recovery phrase to prove ownership",
        "body": "A genuine provider should not need you to disclose your password, one-time code, PIN, private key or wallet recovery phrase to a caller or chat agent. Use official account-recovery controls instead."
      },
      {
        "type": "practical-action",
        "title": "Create an account compromise exposure map",
        "items": [
          "Choose a fictional email, social media, banking or work account.",
          "Identify the account's recovery email, phone number and authentication methods.",
          "List other accounts that depend on the affected account or reuse the same password.",
          "Identify any connected applications, delegated users or administrator permissions.",
          "Describe what an attacker could access, change, impersonate or steal.",
          "List the signs that would indicate the attacker still has access.",
          "Write the first safe verification and containment actions.",
          "Identify the provider or responsible organisation that should be notified."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Identity compromise can spread across services",
        "body": "Responders map account dependencies, sessions, recovery channels and delegated permissions. Containing the first compromised identity can prevent an attacker from using it to expand access."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Understand the access path and connected accounts",
        "body": "Account compromise is not limited to a stolen password. Check sessions, recovery details, linked apps and accounts that depend on the affected identity."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M30-L01-Q01",
          "prompt": "Which is a common route to account compromise?",
          "options": [
            "A normal screen brightness change",
            "Password reuse after another service is breached",
            "A scheduled software update",
            "Using a strong unique password"
          ],
          "correctOption": 1,
          "explanation": "Attackers may test exposed credentials against other services."
        },
        {
          "id": "CT-A08-M30-L01-Q02",
          "prompt": "Why is a compromised email account especially serious?",
          "options": [
            "It automatically encrypts all devices",
            "It cannot receive security alerts",
            "It has no connection to other services",
            "It may control password resets for other accounts"
          ],
          "correctOption": 3,
          "explanation": "Email often acts as a recovery channel for many other accounts."
        },
        {
          "id": "CT-A08-M30-L01-Q03",
          "prompt": "Does being unable to sign in prove an account has been compromised?",
          "options": [
            "No; outages, expired sessions or provider locks can also cause access problems",
            "Yes, always",
            "Only if the user is travelling",
            "Yes, if a password was forgotten"
          ],
          "correctOption": 0,
          "explanation": "Verify account activity and unauthorised changes before concluding that compromise occurred."
        },
        {
          "id": "CT-A08-M30-L01-Q04",
          "prompt": "What should be reviewed after suspected account compromise?",
          "options": [
            "Only the profile picture",
            "Only the account theme",
            "Active sessions, recovery details and connected applications",
            "Only the number of followers"
          ],
          "correctOption": 2,
          "explanation": "Attackers may retain access through sessions, recovery methods or delegated permissions."
        }
      ]
  },
  "CT-A08-M30-L02": {
    "lessonId": "CT-A08-M30-L02",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Unauthorised account access can be visible through security alerts, unfamiliar sessions, changed settings or actions the owner did not take. Attackers may also try to hide their activity, so review account security records and the effects of access—not only the most recent login alert."
      },
      {
        "type": "heading",
        "text": "Recognise signs of unauthorised access"
      },
      {
        "type": "bullet-list",
        "title": "Account indicators",
        "items": [
          "Successful sign-ins from devices or sessions you cannot explain.",
          "Password, recovery email, phone number or multi-factor settings changed without permission.",
          "Messages, posts, purchases or transfers you did not initiate.",
          "New forwarding rules, filters, delegates or connected applications.",
          "Unexpected password-reset notifications or repeated authentication prompts.",
          "Contacts report receiving unusual messages or requests from your account.",
          "Security notifications stop arriving or are redirected without your knowledge."
        ]
      },
      {
        "type": "heading",
        "text": "Check session and account records"
      },
      {
        "type": "paragraph",
        "text": "A login location may be approximate and a device name may be unfamiliar because of browser updates or shared devices. Compare the time, device, session and activity with your own usage. Look for actions that cannot be explained, such as a new recovery phone number, a new mail forwarding rule or messages sent while you were offline."
      },
      {
        "type": "scenario",
        "title": "An email forwarding rule appears",
        "setting": "A teacher in Yakurr notices that important email replies are missing.",
        "situation": "The mailbox settings contain a forwarding address the teacher does not recognise. There is also a successful sign-in from an unfamiliar browser.",
        "evidence": [
          "An unknown forwarding destination exists.",
          "A successful sign-in is not recognised.",
          "Messages may have been copied outside the mailbox.",
          "The forwarding rule could allow continuing access to incoming messages."
        ],
        "decision": "Is changing the password alone enough?",
        "consequence": "The attacker may continue receiving forwarded messages even after a password change if the rule or other persistence mechanism remains.",
        "response": "Use a trusted device and official account settings to secure the account, revoke unknown sessions, remove unauthorised forwarding and connected apps, review recovery methods and notify the provider if needed."
      },
      {
        "type": "heading",
        "text": "Investigate without alerting or helping an attacker"
      },
      {
        "type": "steps",
        "title": "Safe account review",
        "items": [
          "Navigate independently to the provider's official security page.",
          "Review recent sign-ins, active sessions and devices.",
          "Check recovery email, phone number, multi-factor methods and backup codes.",
          "Inspect mail forwarding, filters, delegates, connected apps and authorised integrations.",
          "Review recent messages, posts, downloads, purchases or financial activity.",
          "Record dates, session descriptions and unauthorised changes without copying secrets.",
          "Secure the account promptly if compromise is credible; do not delay containment to complete every check."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A password change may not remove every access path",
        "body": "Unknown sessions, forwarding rules, recovery methods and connected applications may need separate review and removal."
      },
      {
        "type": "heading",
        "text": "Review sign-in history and active sessions"
      },
      {
        "type": "paragraph",
        "text": "A successful sign-in is an event to investigate, not automatic proof of malicious activity. Compare the time, approximate location, device or browser description and activity that followed with what you remember doing. Shared networks, mobile routing, travel, browser updates and provider errors can produce unfamiliar details. Stronger evidence includes actions you did not take, recovery settings you did not change or messages sent while you could not have used the account."
      },
      {
        "type": "steps",
        "title": "Review account activity methodically",
        "items": [
          "Open the provider's genuine application or type its known website address yourself.",
          "Find the security, privacy or recent-activity area using the provider's official help guidance.",
          "Review successful sign-ins, active sessions, trusted devices and recent security events.",
          "Compare event times with your own activity, travel, devices and network use.",
          "Look for actions after the sign-in, such as new messages, downloads, purchases or setting changes.",
          "Record the date, time, device description and relevant event details without copying passwords or authentication codes.",
          "If credible compromise is present, secure the account promptly rather than delaying containment to complete every review."
        ]
      },
      {
        "type": "heading",
        "text": "Inspect account settings attackers may change"
      },
      {
        "type": "bullet-list",
        "title": "Settings worth reviewing",
        "items": [
          "Recovery email addresses and phone numbers.",
          "Multi-factor authentication methods, trusted devices and backup authentication options.",
          "Email forwarding addresses, inbox rules, filters, delegates and automatic replies.",
          "Connected applications, third-party permissions and authorised integrations.",
          "New users, administrators, shared access and delegated account roles.",
          "Payment methods, saved beneficiaries, transaction limits and notification preferences.",
          "Privacy, sharing and visibility settings that may expose information."
        ]
      },
      {
        "type": "paragraph",
        "text": "Review settings using the service's official controls. Do not remove unfamiliar access blindly if the account belongs to an organisation and you are not authorised to administer it. Report the finding to the responsible IT or security contact and preserve relevant details. For a personal account, use trusted account-recovery guidance and remove access that you can confidently identify as unauthorised."
      },
      {
        "type": "heading",
        "text": "Understand persistence after an initial compromise"
      },
      {
        "type": "paragraph",
        "text": "Attackers may try to remain connected after the password is changed. Depending on the service, access may persist through existing sessions, refresh tokens, connected applications, forwarding rules, recovery methods or another account with delegated permission. This is why a password change alone may not fully resolve a compromise. Use the provider's session and permission controls to revoke access, review recovery settings and check whether security alerts continue."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not assume every session ends when a password changes",
        "body": "Session revocation, connected-app removal and recovery-setting review may be separate actions. Check the provider's official security guidance for the controls available."
      },
      {
        "type": "heading",
        "text": "Correlate multiple indicators"
      },
      {
        "type": "bullet-list",
        "title": "Evidence combinations that deserve attention",
        "items": [
          "An unfamiliar successful sign-in together with a recovery phone number changed without permission.",
          "A new email forwarding rule together with missing replies or reports that private messages were disclosed.",
          "Messages sent without the owner's knowledge together with unfamiliar active sessions.",
          "A new connected application together with unexpected account permissions or activity.",
          "An unrecognised financial transaction together with a new device registration or changed notification settings.",
          "Repeated password-reset alerts together with contacts reporting impersonation messages."
        ]
      },
      {
        "type": "paragraph",
        "text": "One observation can have an ordinary explanation, but several independent indicators that support the same account of events increase confidence. Keep the distinction between fact and interpretation: record what the provider shows, what the owner confirms and what remains uncertain. Do not attempt to identify or confront a suspected attacker based only on a location estimate or device label."
      },
      {
        "type": "scenario",
        "title": "A familiar account sends messages the owner did not write",
        "setting": "A small business owner in Ugep receives calls from customers asking about a new payment request sent from the business email address.",
        "situation": "The owner can still sign in. The sent folder contains the message, and the security page lists a new browser session the owner does not recognise.",
        "evidence": [
          "Customers received a payment request that the owner did not create.",
          "The message appears in the account's sent activity.",
          "A new browser session is not recognised.",
          "The business email account is used for supplier and customer communication."
        ],
        "decision": "Which checks help establish whether unauthorised access is continuing?",
        "consequence": "If the account remains under attacker control, more customers may receive fraudulent instructions and private correspondence may be exposed.",
        "response": "Use a trusted device to access the provider independently, preserve the message and activity details, review and revoke unfamiliar sessions, inspect recovery settings and connected applications, secure the account and warn customers through a separately verified channel."
      },
      {
        "type": "heading",
        "text": "Recognise account-specific warning signs"
      },
      {
        "type": "bullet-list",
        "title": "Email accounts",
        "items": [
          "Unexpected forwarding destinations, inbox rules or delegates.",
          "Messages in the sent folder or deleted folder that the owner did not handle.",
          "Password-reset notifications for other services that the owner did not request.",
          "Security alerts that are missing because notification or filtering settings changed."
        ]
      },
      {
        "type": "bullet-list",
        "title": "Social and messaging accounts",
        "items": [
          "Unfamiliar linked devices, active sessions or administrator roles.",
          "Posts, stories, messages or group invitations the owner did not create.",
          "Changed profile details, recovery methods or privacy settings.",
          "Contacts reporting unusual requests, investment offers or emergency money messages."
        ]
      },
      {
        "type": "bullet-list",
        "title": "Banking, payment and exchange accounts",
        "items": [
          "Unrecognised beneficiaries, devices, withdrawals or transactions.",
          "Changed contact details, payment limits or notification settings.",
          "Unexpected authentication prompts or device-registration alerts.",
          "A mismatch between the owner's records and the provider's transaction history."
        ]
      },
      {
        "type": "heading",
        "text": "Investigate safely without exposing more information"
      },
      {
        "type": "steps",
        "title": "Safe verification and documentation",
        "items": [
          "Do not click links in unexpected security messages or reply with credentials.",
          "Access the provider through a trusted application or known address.",
          "Use a device you believe is safe, especially if malware or remote access is suspected.",
          "Record relevant events and settings with dates and times; redact secrets from screenshots.",
          "Do not forward sensitive records to personal accounts or public groups for convenience.",
          "Notify the provider or organisation's response contact when findings indicate credible compromise.",
          "Warn affected contacts through a separate trusted channel if they may be targeted."
        ]
      },
      {
        "type": "scenario",
        "title": "A new device appears on a messaging account",
        "setting": "A student in Calabar sees an unfamiliar linked device in a messaging application's account settings.",
        "situation": "The student does not recognise the device and a friend reports receiving a message asking for a verification code. The student is still signed in on their own phone.",
        "evidence": [
          "A linked device is unfamiliar to the account owner.",
          "A contact received a request for a verification code.",
          "The account remains accessible from the owner's phone.",
          "The sender of the code request has not been verified."
        ],
        "decision": "What should the student do before responding to anyone asking for a code?",
        "consequence": "Sharing a verification code may allow another person to register or access the account and continue impersonating the student.",
        "response": "Do not share the code. Use the application's official linked-device controls to review and remove access the student does not recognise, secure available account protections and warn contacts through another trusted route."
      },
      {
        "type": "heading",
        "text": "Know when to escalate"
      },
      {
        "type": "bullet-list",
        "title": "Escalate promptly when",
        "items": [
          "The account controls money, customer information, school records or business administration.",
          "Unauthorised transfers, purchases or payment instructions are present.",
          "The owner has lost access or recovery details have been changed.",
          "Sensitive personal or organisational information may have been viewed or copied.",
          "Unauthorised activity continues after initial protective steps.",
          "The account is managed by an employer, school or other organisation with a formal incident process."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Contain credible compromise while preserving evidence",
        "body": "Do not wait for a complete forensic explanation before taking proportionate protective action. Preserve useful records and involve the responsible provider or incident team."
      },
      {
        "type": "practical-action",
        "title": "Complete an unauthorised-access review",
        "items": [
          "Choose a personal or fictional account such as email, social media, messaging or online banking.",
          "List the sign-in events and active sessions that should be checked.",
          "Identify recovery details, multi-factor methods and trusted devices that should be reviewed.",
          "Identify forwarding rules, delegates, connected applications or linked devices relevant to that account type.",
          "Write down two combinations of indicators that would increase concern about unauthorised access.",
          "Describe how you would verify an alert independently without using its embedded link.",
          "List the evidence to preserve and the provider or responsible person to notify.",
          "State one action that could expose more secrets or delay necessary containment and explain how to avoid it."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Look for persistence, not just initial entry",
        "body": "Attackers may retain access through refresh tokens, forwarding rules, delegated access, recovery channels or malicious applications. A response should inspect these mechanisms as well as the password."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Review the full account, not just the password",
        "body": "Check sessions, recovery settings, forwarding rules, connected apps and activity you did not initiate."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M30-L02-Q01",
          "prompt": "Which account change may allow an attacker to keep receiving email?",
          "options": [
            "A new wallpaper",
            "A larger font size",
            "A scheduled calendar reminder",
            "An unauthorised forwarding rule"
          ],
          "correctOption": 3,
          "explanation": "A forwarding rule can copy incoming messages to an attacker-controlled address."
        },
        {
          "id": "CT-A08-M30-L02-Q02",
          "prompt": "Why should login location data be interpreted carefully?",
          "options": [
            "It can be approximate due to network routing and provider data",
            "It is always exact",
            "It proves an account is safe",
            "It shows the user's password"
          ],
          "correctOption": 0,
          "explanation": "Location estimates are one indicator and should be correlated with other evidence."
        },
        {
          "id": "CT-A08-M30-L02-Q03",
          "prompt": "What should be checked in addition to the password?",
          "options": [
            "Only profile colour",
            "Only the account creation date",
            "Sessions, recovery methods, forwarding rules and connected applications",
            "Only the contact list"
          ],
          "correctOption": 2,
          "explanation": "Attackers may maintain access through several mechanisms."
        },
        {
          "id": "CT-A08-M30-L02-Q04",
          "prompt": "When should containment begin?",
          "options": [
            "Only after every possible log is collected",
            "Promptly when compromise is credible, while preserving relevant evidence",
            "After the attacker sends a warning",
            "Never before contacting a group chat"
          ],
          "correctOption": 1,
          "explanation": "Do not delay protective action when there is credible ongoing compromise."
        }
      ]
  },
  "CT-A08-M30-L03": {
    "lessonId": "CT-A08-M30-L03",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A compromised email or social account can be used to impersonate its owner, steal information, redirect payments and target contacts. Respond from a trusted device and use the provider's official recovery and security controls. Prioritise the email account if it controls password resets for other services."
      },
      {
        "type": "heading",
        "text": "Contain the compromised account"
      },
      {
        "type": "steps",
        "title": "Immediate response sequence",
        "items": [
          "Use a trusted device and independently navigate to the provider's official website or application.",
          "If you can still sign in, change the password to a unique, strong one that is not reused elsewhere.",
          "Revoke unfamiliar sessions and sign out other devices using the provider's official controls.",
          "Verify and correct recovery email addresses, phone numbers and multi-factor authentication methods.",
          "Remove unknown forwarding rules, delegates, connected apps and suspicious integrations.",
          "Check recent messages, posts and account actions for unauthorised activity.",
          "Warn contacts through another trusted channel if fraudulent messages may have been sent."
        ]
      },
      {
        "type": "heading",
        "text": "Secure linked accounts"
      },
      {
        "type": "paragraph",
        "text": "If the compromised email account was used to reset other services, review those accounts too. Change reused passwords, revoke unknown sessions and check payment, banking, cloud storage and social accounts for unauthorised changes. If you cannot regain access, use the provider's documented recovery process and report the compromise through a verified support route."
      },
      {
        "type": "scenario",
        "title": "A social account asks friends for emergency money",
        "setting": "A community volunteer in Calabar learns that their social media account is sending private requests for urgent transfers.",
        "situation": "The volunteer can still access the account from one device but sees another active session and unfamiliar recovery details.",
        "evidence": [
          "Messages are being sent without consent.",
          "An unknown session is active.",
          "Recovery details may have been changed.",
          "Contacts may be at risk of financial loss."
        ],
        "decision": "What should the volunteer prioritise?",
        "consequence": "If the attacker remains active, more contacts may be deceived and the owner may lose account access.",
        "response": "Use a trusted device to secure the account, revoke unknown sessions, restore verified recovery methods and alert contacts through a separate channel. Report the impersonation to the platform."
      },
      {
        "type": "heading",
        "text": "If normal sign-in is no longer possible"
      },
      {
        "type": "paragraph",
        "text": "Do not trust people who claim they can bypass the provider's recovery process. Start account recovery from the official application or website, use a previously configured recovery method and follow the provider's instructions. If the phone number or email used for recovery is also compromised, secure those channels through their providers."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not pay an account-unlock agent",
        "body": "Unsolicited recovery agents may be scammers. Use the platform's official recovery process and never disclose passwords, OTPs or recovery codes to a person claiming to help."
      },
      {
        "type": "heading",
        "text": "Understand why email and social accounts are high-value targets"
      },
      {
        "type": "paragraph",
        "text": "Email and social accounts are often trusted by family members, customers, colleagues and other services. An email inbox may receive password-reset links, invoices and private documents. A social account may provide direct access to a large network of contacts and customers. An attacker who controls either account can impersonate the owner, distribute fraudulent links, request money, gather information or attempt to take over additional services. Treat the incident as both an access problem and a possible impersonation or information-exposure event."
      },
      {
        "type": "bullet-list",
        "title": "Potential consequences of a compromised email account",
        "items": [
          "Password-reset messages may be intercepted to take over other online accounts.",
          "Private correspondence, attachments, identity information or business records may be exposed.",
          "Fraudulent invoices or payment-detail changes may be sent to suppliers and customers.",
          "Mailbox rules or forwarding settings may allow an attacker to monitor future messages.",
          "The account may be used to impersonate the owner and deceive people who trust the address."
        ]
      },
      {
        "type": "bullet-list",
        "title": "Potential consequences of a compromised social or messaging account",
        "items": [
          "Contacts may receive urgent requests for money, OTPs or sensitive information.",
          "Fraudulent investment offers, links or impersonation messages may be published.",
          "Private conversations, group information and shared media may be exposed.",
          "An attacker may change profile details, remove administrators or lock out the owner.",
          "A business or community page may lose trust while customers are targeted by fake offers."
        ]
      },
      {
        "type": "heading",
        "text": "Prepare before making recovery changes"
      },
      {
        "type": "paragraph",
        "text": "Use a device you believe is safe. If the phone or computer may contain malware or remote-access software, do not use it to enter new passwords or recovery codes. Navigate independently to the provider's official website or application. Preserve useful alerts, suspicious messages, unfamiliar session details and the times of important events. Avoid deleting the account or wiping the device as a first response, because those actions may remove useful records or make recovery harder."
      },
      {
        "type": "steps",
        "title": "Establish a safe recovery position",
        "items": [
          "Choose a trusted device and a secure internet connection where possible.",
          "Open the provider's official application or type its known address yourself.",
          "Record the time the compromise was discovered and the main suspicious activity.",
          "Identify whether the owner can still sign in and whether recovery details remain under their control.",
          "Check whether the primary email account or phone number used for recovery is also affected.",
          "If the account belongs to an organisation, notify the authorised IT or incident contact before making administrative changes.",
          "Do not share passwords, OTPs, backup codes or recovery links with callers or unofficial helpers."
        ]
      },
      {
        "type": "heading",
        "text": "Secure an account when you can still sign in"
      },
      {
        "type": "steps",
        "title": "Account recovery and containment sequence",
        "items": [
          "Change the compromised password to a strong, unique password from the trusted device.",
          "Use the provider's controls to sign out other sessions or revoke devices that are not recognised.",
          "Review and correct recovery email addresses, phone numbers and multi-factor authentication methods.",
          "Remove unauthorised forwarding rules, inbox filters, delegates and connected applications.",
          "Check for unfamiliar administrators, linked devices, app passwords and third-party permissions.",
          "Review recent sent messages, posts, direct messages, deleted items and other account activity.",
          "Enable a supported strong multi-factor method and store backup codes securely without sharing them.",
          "Confirm that security notifications and recovery alerts are directed to channels the owner controls."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not stop after changing the password",
        "body": "Existing sessions, connected applications, forwarding rules and altered recovery methods may provide separate access paths. Review the whole account using the provider's official security controls."
      },
      {
        "type": "heading",
        "text": "Recover an account when you have been locked out"
      },
      {
        "type": "paragraph",
        "text": "If the attacker changed the password or recovery details, use the provider's official account-recovery process. Start from the genuine application or website, follow its identity-verification steps and provide information only through the provider's legitimate process. If the recovery email or phone number is compromised, contact that provider separately using a verified route. Do not repeatedly submit guesses or pay someone who promises to bypass security checks."
      },
      {
        "type": "steps",
        "title": "When normal sign-in is unavailable",
        "items": [
          "Open the provider's official recovery page from a trusted device.",
          "Follow the documented steps for a hacked or inaccessible account.",
          "Use a recovery method that you still control and can independently verify.",
          "Secure the email account and mobile number that the provider uses to contact you.",
          "If recovery details were changed without permission, report that fact through the provider's official compromised-account route.",
          "Preserve case numbers, recovery notifications and the dates of attempted recovery.",
          "After regaining access, review sessions, recovery settings, connected applications and account activity before resuming normal use."
        ]
      },
      {
        "type": "heading",
        "text": "Protect linked accounts and recovery dependencies"
      },
      {
        "type": "paragraph",
        "text": "A compromised email account may be the recovery route for banking, cloud storage, social media, shopping and work accounts. Make a list of services that depend on it, especially those that use the same password or send password-reset messages to the affected inbox. Secure the primary email and mobile recovery channels, then review linked services for password changes, new sessions, payment activity and unfamiliar recovery details. Prioritise financial and administrator accounts because they can cause wider harm."
      },
      {
        "type": "bullet-list",
        "title": "Linked services to review",
        "items": [
          "Banking, card, mobile-money and payment applications.",
          "Cryptocurrency exchanges and accounts used to manage digital assets.",
          "Cloud storage, document-sharing and password-manager accounts.",
          "Social media, messaging and business pages.",
          "Work, school and administrator-managed platforms.",
          "Shopping, delivery and subscription accounts with saved payment methods."
        ]
      },
      {
        "type": "heading",
        "text": "Stop impersonation and protect contacts"
      },
      {
        "type": "paragraph",
        "text": "Assume that contacts may trust messages sent from a familiar account. Warn people through a separate channel that the account may have been compromised and that they should not act on recent unusual payment requests, links or requests for verification codes. Keep the warning factual and concise. If a business or community page is affected, use another verified page, phone number or established communication route. Do not publish private investigation details or sensitive account information."
      },
      {
        "type": "steps",
        "title": "Issue a safe warning",
        "items": [
          "Identify which contacts, groups, customers or colleagues may have received suspicious messages.",
          "Use a phone number, in-person contact or other channel that is independently known to be genuine.",
          "State that the account may have been compromised and that unusual recent requests should be verified.",
          "Tell recipients not to send money, share OTPs or open suspicious links based only on the affected account's messages.",
          "Provide a safe alternative contact route for urgent communication.",
          "If fraudulent content was posted publicly, report it to the platform and publish a correction through a verified channel.",
          "Record when and how warnings were sent, especially when an organisation is involved."
        ]
      },
      {
        "type": "scenario",
        "title": "A compromised business email changes supplier payment details",
        "setting": "A small business in Port Harcourt uses email to communicate with suppliers and approve invoices.",
        "situation": "A supplier calls to confirm a new bank account mentioned in an email thread. The business owner did not send the change, and the mailbox shows an unfamiliar sign-in.",
        "evidence": [
          "The supplier independently says the payment change was not authorised.",
          "An unfamiliar successful sign-in appears in the mailbox activity.",
          "The message requests that future payments go to different bank details.",
          "The email account may contain other invoices and sensitive correspondence."
        ],
        "decision": "What should the business do before paying or continuing normal email communication?",
        "consequence": "A payment may be diverted to an attacker-controlled account, and further fraudulent instructions may be sent if mailbox access remains active.",
        "response": "Stop the payment change and verify supplier details through a known, independent contact. Secure the email account from a trusted device, revoke unfamiliar sessions, inspect forwarding and connected applications, preserve the message and notify the relevant bank or incident contact if funds may be at risk."
      },
      {
        "type": "heading",
        "text": "Respond to fraudulent content sent from the account"
      },
      {
        "type": "paragraph",
        "text": "Preserve representative examples of fraudulent messages, posts or payment requests. Record sender details, timestamps, message identifiers and the recipients who report receiving them. Report the content using the platform's official abuse or compromised-account process. If a recipient has sent money or disclosed financial credentials, advise them to contact their bank or payment provider immediately through a verified channel. Avoid forwarding malicious links widely as a warning; describe the message or share a safely redacted record instead."
      },
      {
        "type": "heading",
        "text": "Consider organisational and privacy responsibilities"
      },
      {
        "type": "paragraph",
        "text": "When an account belongs to a school, business, NGO or other organisation, involve the authorised incident lead and follow internal procedures. Determine whether confidential or personal information may have been accessed, whether customers or staff need to be notified and whether formal reporting requirements apply. Limit access to the investigation, keep records securely and avoid making unsupported claims about the number of affected people or the identity of an attacker."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Account recovery and incident reporting are different tasks",
        "body": "Regaining access does not automatically resolve possible data exposure, fraudulent messages or financial harm. Complete the provider's recovery process and separately assess who or what may have been affected."
      },
      {
        "type": "scenario",
        "title": "A community page is used to promote a fake investment",
        "setting": "A youth association in Yakurr discovers that its social media page has published an investment offer that its administrators did not approve.",
        "situation": "Members have begun sharing the post, and some people are asking for payment details. The legitimate administrator can still access the page but sees an unfamiliar linked application.",
        "evidence": [
          "The investment post was not authorised by the association.",
          "An unfamiliar application has access to the page.",
          "Members may believe the offer is endorsed by the association.",
          "The page remains accessible to the legitimate administrator."
        ],
        "decision": "How should the association contain the account and protect members?",
        "consequence": "The fraudulent offer may continue circulating and members may send money or personal information to the attacker.",
        "response": "Use the platform's official controls to review and revoke unauthorised application access and sessions. Preserve the post and relevant account records, report the compromise to the platform and warn members through a verified alternative channel not to act on the offer."
      },
      {
        "type": "heading",
        "text": "Verify that recovery is complete"
      },
      {
        "type": "bullet-list",
        "title": "Before returning to normal use",
        "items": [
          "The owner can sign in using a trusted device and a unique password.",
          "Unfamiliar sessions and devices have been reviewed and revoked where appropriate.",
          "Recovery email addresses, phone numbers and multi-factor methods are under the owner's control.",
          "Unauthorised forwarding rules, delegates, linked devices and connected applications have been removed.",
          "Recent messages, posts and activity have been checked for further misuse.",
          "Important linked accounts have been reviewed and secured.",
          "Contacts or customers who may have been targeted have received a verified warning.",
          "Any organisational, financial or privacy incident has been escalated through the appropriate process."
        ]
      },
      {
        "type": "practical-action",
        "title": "Build an email or social account recovery checklist",
        "items": [
          "Choose a fictional compromised email or social media account.",
          "Identify a trusted device and the provider's official recovery route.",
          "List the sessions, recovery methods, connected applications and permissions that must be reviewed.",
          "Identify linked accounts that may rely on the compromised inbox or phone number.",
          "Write a short warning for contacts that does not reveal secrets or repeat a dangerous link.",
          "Describe what evidence should be preserved and who should receive an incident report.",
          "List the checks that would show the account is safe to use again.",
          "Identify one situation that requires immediate escalation to a bank, provider or organisational incident lead."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Contain the identity and its downstream trust",
        "body": "Responders review identity-provider sessions, delegated permissions, recovery channels and connected services. They also assess whether the compromised account was used to send malicious content or change payment instructions."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Secure access and protect your contacts",
        "body": "Recover through official channels, revoke attacker access, secure linked accounts and warn people who may receive fraudulent messages."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M30-L03-Q01",
          "prompt": "What should you do first if you can still access a compromised email account?",
          "options": [
            "Send your password to a support agent",
            "Delete the account immediately",
            "Use a trusted device to secure it through official controls",
            "Ignore unfamiliar sessions"
          ],
          "correctOption": 2,
          "explanation": "Secure the account, revoke unknown access and verify recovery details."
        },
        {
          "id": "CT-A08-M30-L03-Q02",
          "prompt": "Why should contacts be warned through a separate channel?",
          "options": [
            "The compromised account may still be used to impersonate the owner",
            "It increases the attacker's access",
            "It automatically restores the account",
            "It removes the need to report"
          ],
          "correctOption": 0,
          "explanation": "A separate channel helps prevent contacts from trusting fraudulent messages."
        },
        {
          "id": "CT-A08-M30-L03-Q03",
          "prompt": "What if the compromised email account was used to reset other accounts?",
          "options": [
            "Ignore all linked services",
            "Only change the email display name",
            "Share the new password with contacts",
            "Review and secure those linked accounts as well"
          ],
          "correctOption": 3,
          "explanation": "The email account may be a recovery path into other services."
        },
        {
          "id": "CT-A08-M30-L03-Q04",
          "prompt": "Where should you begin if you can no longer sign in?",
          "options": [
            "An unsolicited account-unlock agent",
            "The provider's official recovery process",
            "A random social media comment",
            "A website asking for an OTP"
          ],
          "correctOption": 1,
          "explanation": "Use the genuine provider recovery process rather than unofficial bypass services."
        }
      ]
  },
  "CT-A08-M30-L04": {
    "lessonId": "CT-A08-M30-L04",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A lost or compromised phone, tablet or computer may expose active sessions, stored files, messages, authentication methods and business information. The response depends on whether the device is merely missing, physically stolen or suspected of being controlled by someone else. Protect accounts and people first, then use trusted device-management tools."
      },
      {
        "type": "heading",
        "text": "Assess the device risk"
      },
      {
        "type": "bullet-list",
        "title": "Questions to consider",
        "items": [
          "Was the device locked with a strong passcode or biometric protection?",
          "Were email, banking, social or wallet sessions active?",
          "Did the device contain work files, identity documents or sensitive messages?",
          "Could the SIM or eSIM receive password-reset or one-time codes?",
          "Was device encryption and remote lock enabled?",
          "Is there evidence of malware, remote control or unauthorised changes?"
        ]
      },
      {
        "type": "heading",
        "text": "Respond to a missing device"
      },
      {
        "type": "steps",
        "title": "Lost-device response",
        "items": [
          "Use another trusted device to locate or lock the missing device through the manufacturer's official service, if configured.",
          "Contact the mobile operator through a verified channel to suspend or replace a missing SIM when appropriate.",
          "Notify banks, exchanges, employers or other providers if the device could expose accounts or sensitive data.",
          "Change important account passwords from a trusted device and revoke sessions associated with the missing device.",
          "Review recovery methods and multi-factor authentication; move authentication to a secure replacement device when appropriate.",
          "Consider remote erase only after weighing evidence, backup and recovery implications.",
          "Record the device details and report theft through appropriate official channels."
        ]
      },
      {
        "type": "scenario",
        "title": "A phone is stolen at a transport stop",
        "setting": "A small business owner travelling from Lagos to Abeokuta discovers that their phone has been stolen.",
        "situation": "The phone contains email, banking notifications and an active business messaging account. The SIM is still active.",
        "evidence": [
          "The physical device is missing.",
          "The SIM may receive account recovery messages.",
          "Several important sessions may remain active.",
          "The owner has access to a trusted family member's device."
        ],
        "decision": "Should the owner wait until the phone is returned before securing accounts?",
        "consequence": "An attacker may access messages, intercept recovery codes or impersonate the owner while the device remains active.",
        "response": "Use a trusted alternative device, contact the operator and relevant financial providers, secure critical accounts, revoke sessions and warn important contacts through verified channels."
      },
      {
        "type": "heading",
        "text": "Respond to suspected device compromise"
      },
      {
        "type": "paragraph",
        "text": "If a device shows signs of malware or remote control, stop using it for sensitive account changes. Use a separate trusted device to secure accounts and seek qualified technical help. Avoid installing unknown cleanup applications or deleting files before considering evidence and organisational reporting requirements."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not rely on IMEI as a public live-location tool",
        "body": "IMEI is a device identifier used in certain operator and law-enforcement processes. It does not give the public a way to track a phone's live GPS location."
      },
      {
        "type": "heading",
        "text": "Distinguish loss, theft and technical compromise"
      },
      {
        "type": "paragraph",
        "text": "A device can be missing without being accessed, stolen with a risk of physical access, or technically compromised while it remains in the owner's possession. These situations overlap but do not require identical responses. A forgotten phone may be recoverable through a trusted location service. A stolen unlocked phone requires urgent protection of accounts and the SIM. A device showing suspicious remote-control activity should not be trusted for password changes or sensitive communications until it has been assessed."
      },
      {
        "type": "bullet-list",
        "title": "Three common device incidents",
        "items": [
          "Lost device: its location is unknown, but there may be no evidence that another person has accessed it.",
          "Stolen device: another person may possess it and may attempt to bypass its lock or misuse active sessions.",
          "Compromised device: malware, unauthorised remote access or malicious configuration may allow activity even while the owner still has the device."
        ]
      },
      {
        "type": "heading",
        "text": "Prioritise people, accounts and critical services"
      },
      {
        "type": "paragraph",
        "text": "Start with the likely consequences rather than trying to recover the hardware first. A phone used for banking, email, work administration or cryptocurrency may expose several important identities. A SIM may receive calls, SMS verification codes and account-recovery messages. A laptop may hold saved browser sessions, business files, customer information or administrator credentials. Consider the sensitivity of the data, the device's lock and encryption, the time since it went missing and whether suspicious activity has already occurred."
      },
      {
        "type": "steps",
        "title": "First actions from a trusted alternative device",
        "items": [
          "Use a separate device that you trust and that is not suspected of compromise.",
          "Use the manufacturer's official device-finding service to locate, lock or mark the device as lost if the feature was enabled.",
          "Contact the mobile network operator through a verified channel to suspend a missing SIM or protect the number against unauthorised replacement.",
          "Secure the primary email account and other accounts that can reset passwords or approve transactions.",
          "Contact banks, payment providers or exchanges promptly if the device could expose financial access.",
          "Revoke sessions and remove the missing device from account security settings where the provider supports it.",
          "Tell your employer or organisation's incident contact if the device contains work accounts or information.",
          "Keep a record of actions, provider case numbers and the times of important events."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never use a stranger's tracking or recovery link",
        "body": "Scammers may exploit a stressful loss by sending fake tracking pages, remote-support applications or account-recovery links. Navigate independently to the manufacturer's or provider's official service."
      },
      {
        "type": "heading",
        "text": "Protect the SIM and mobile number"
      },
      {
        "type": "paragraph",
        "text": "A stolen SIM or hijacked mobile number can weaken account recovery, especially where services rely on SMS codes or phone calls. Contact the operator using its official customer-care channel and ask about suspending the SIM, issuing a replacement after identity checks and securing the number against unauthorised SIM replacement. Do not share an OTP or account PIN with a caller who claims to be an operator representative. If the number suddenly loses service unexpectedly, treat it as a possible SIM-swap warning and contact the operator from another phone."
      },
      {
        "type": "heading",
        "text": "Secure accounts that were accessible from the device"
      },
      {
        "type": "bullet-list",
        "title": "Accounts and access paths to review",
        "items": [
          "Primary email and recovery accounts.",
          "Banking, payment, mobile-money and cryptocurrency services.",
          "Messaging, social media and business pages.",
          "Password managers, authenticator applications and passkeys.",
          "Cloud storage, work collaboration and administrator accounts.",
          "Browser sessions, saved passwords, app passwords and connected devices."
        ]
      },
      {
        "type": "paragraph",
        "text": "Change passwords from a trusted device, prioritising accounts that control recovery for others. Use unique passwords and revoke sessions associated with the missing or compromised device. Review recovery details and multi-factor authentication methods, then move authentication to a replacement device that you control. If a password manager or authenticator may have been accessible, follow its official lost-device guidance and review the accounts protected by it."
      },
      {
        "type": "heading",
        "text": "Use location, lock and erase features safely"
      },
      {
        "type": "paragraph",
        "text": "Manufacturer services may show a last known or current location, play a sound, lock a device, display a lost-mode message or erase data, depending on the model, settings and connectivity. Location information may be delayed or unavailable. Do not confront a suspected thief or travel to a location to retrieve a device yourself. Share relevant information with appropriate authorities. Remote erase can protect sensitive data, but it may remove evidence or affect the ability to locate the device, so consider backups, incident requirements and the risk of exposure before using it."
      },
      {
        "type": "steps",
        "title": "Decide whether remote erase is appropriate",
        "items": [
          "Assess whether the device contains highly sensitive information or can access high-impact accounts.",
          "Check whether the device is encrypted and protected by a strong screen lock.",
          "Consider whether the device may be offline and whether a pending erase will occur when it reconnects.",
          "Review whether important evidence or records need to be preserved first.",
          "Confirm that critical data is backed up or that the consequences of losing local data are understood.",
          "Follow the manufacturer's official instructions and record the decision and time.",
          "After erasure, continue securing accounts because remote erase does not replace password changes or session revocation."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Location is not proof of safe recovery",
        "body": "A map location can be approximate, stale or affected by network conditions. Do not use it to confront anyone or make accusations. Prioritise personal safety and report suspected theft through appropriate channels."
      },
      {
        "type": "heading",
        "text": "Respond when the device may be technically compromised"
      },
      {
        "type": "paragraph",
        "text": "Warning signs may include unfamiliar applications, unexpected accessibility permissions, unexplained administrator profiles, unusual data use, persistent pop-ups, unknown remote-management software or account activity that continues after a password change. A single symptom does not prove compromise. Record what you observe and seek qualified support, particularly when the device belongs to an organisation. Avoid entering new credentials on a device that may be monitored."
      },
      {
        "type": "steps",
        "title": "Contain a suspected compromised device",
        "items": [
          "Stop using the device for banking, account recovery and other sensitive activity.",
          "Use a separate trusted device to secure important accounts and revoke suspicious sessions.",
          "If safe and appropriate, disconnect the affected device from Wi-Fi and mobile data to limit remote communication; consider organisational incident guidance before changing its state.",
          "Do not install random antivirus, cleaner or remote-support applications suggested by pop-ups or strangers.",
          "Preserve relevant alerts, application names, permission details and approximate timestamps.",
          "Contact the device manufacturer, a trusted service professional or the organisation's security team through a verified route.",
          "Allow a qualified responder to advise on isolation, examination, reset or reinstallation."
        ]
      },
      {
        "type": "heading",
        "text": "Preserve evidence and report the incident"
      },
      {
        "type": "paragraph",
        "text": "Record the device make and model, serial number or IMEI where available, the date and place it was last seen, its lock status and the accounts it could access. Keep purchase or ownership records and provider case references. Save relevant security alerts and suspicious communications without exposing passwords, OTPs or recovery codes. Report theft through appropriate official channels and notify organisations whose data or systems may be affected. An IMEI can help identify a device in certain operator or law-enforcement processes, but it is not a public tool for viewing live GPS location."
      },
      {
        "type": "scenario",
        "title": "A staff laptop goes missing after a field visit",
        "setting": "A programme officer working with a community organisation in Cross River State cannot find a laptop used for donor reports and participant records.",
        "situation": "The laptop may have been left in a vehicle. It has a screen lock, but the officer is unsure whether disk encryption was enabled and the work email may still be signed in.",
        "evidence": [
          "The laptop's physical location is unknown.",
          "It may contain personal information and organisational documents.",
          "A work email session may remain active.",
          "The officer can contact the organisation's IT lead from another device."
        ],
        "decision": "What should the officer do before assuming the laptop is safely recoverable?",
        "consequence": "Unauthorised access could expose participant information, donor records or organisational accounts.",
        "response": "Notify the organisation's incident contact promptly, use approved device-management controls to locate or lock the laptop, revoke relevant sessions and assess data exposure. Preserve records and follow organisational guidance before deciding whether to erase the device."
      },
      {
        "type": "heading",
        "text": "Recover safely when the device is returned"
      },
      {
        "type": "paragraph",
        "text": "Do not immediately resume sensitive activity on a device that may have been handled by an unauthorised person or technically compromised. Check whether its physical condition, lock settings, installed applications, user accounts or security notifications have changed. If theft or tampering is suspected, obtain qualified assessment before using it for sensitive work. Update the operating system and applications through official channels, review account sessions and confirm that backups are usable. For an organisational device, follow the IT team's re-enrolment or reinstallation process."
      },
      {
        "type": "practical-action",
        "title": "Create a personal lost-device response plan",
        "items": [
          "List the devices you rely on and the important accounts each can access.",
          "Identify the official device-finding and remote-lock service for each device.",
          "Record how to contact your mobile operator and financial providers using verified channels.",
          "Identify which email account and phone number control password recovery.",
          "Check whether device encryption, screen lock, backups and multi-factor authentication are enabled.",
          "Write down the first three actions you would take from a trusted alternative device.",
          "Decide who you would notify if a work or school device containing other people's information went missing.",
          "Explain why remote erase and IMEI-based identification each have limitations."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Device loss is also an identity incident",
        "body": "A missing endpoint may contain authentication sessions, tokens, recovery channels and cached data. Incident response should assess both the physical device and the identities that were accessible from it."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Secure accounts even if the device is not recovered",
        "body": "Use trusted device-management and provider controls, protect the SIM and linked accounts, and preserve evidence before destructive actions."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M30-L04-Q01",
          "prompt": "Why is a lost phone also an account-security risk?",
          "options": [
            "It automatically reveals every blockchain key",
            "It cannot access email",
            "It disables all account recovery",
            "It may contain active sessions, messages and authentication methods"
          ],
          "correctOption": 3,
          "explanation": "A device may provide access to several connected accounts and recovery channels."
        },
        {
          "id": "CT-A08-M30-L04-Q02",
          "prompt": "What is a sensible response when a phone containing banking and email sessions is stolen?",
          "options": [
            "Wait for the thief to return it",
            "Use a trusted alternative device to secure accounts and contact relevant providers",
            "Post passwords publicly",
            "Install a tracking APK sent by a stranger"
          ],
          "correctOption": 1,
          "explanation": "Secure linked accounts and the SIM promptly through verified channels."
        },
        {
          "id": "CT-A08-M30-L04-Q03",
          "prompt": "What does an IMEI provide?",
          "options": [
            "A device identifier used in certain operator and law-enforcement processes",
            "A public live GPS location",
            "A wallet recovery phrase",
            "A password reset code"
          ],
          "correctOption": 0,
          "explanation": "IMEI identifies a device; it is not a public live-tracking service."
        },
        {
          "id": "CT-A08-M30-L04-Q04",
          "prompt": "When should remote erase be considered?",
          "options": [
            "Before checking backups or evidence",
            "Whenever a phone is slow",
            "After weighing evidence, backup and recovery implications",
            "Only after sharing the password"
          ],
          "correctOption": 2,
          "explanation": "Remote erase is a consequential action and should be considered carefully."
        }
      ]
  },
  "CT-A08-M30-L05": {
    "lessonId": "CT-A08-M30-L05",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Account data recovery means restoring access to an account or retrieving information through the provider's legitimate processes. It is not the same as reversing a fraudulent transaction or recovering every deleted message. Recovery options vary by service, and success may depend on previously configured recovery details, provider policies and available evidence."
      },
      {
        "type": "heading",
        "text": "Understand recovery methods"
      },
      {
        "type": "bullet-list",
        "title": "Common legitimate recovery options",
        "items": [
          "Password reset using a previously verified email address or phone number.",
          "Multi-factor recovery codes generated and stored securely in advance.",
          "Provider identity verification or documented account recovery review.",
          "Restoring files from a verified cloud or local backup.",
          "Recovering an account through an organisation's administrator or identity team.",
          "Restoring access to a lost phone number through the mobile operator's verified process."
        ]
      },
      {
        "type": "heading",
        "text": "Understand recovery limitations"
      },
      {
        "type": "paragraph",
        "text": "A provider may be unable to restore an account if ownership cannot be established or recovery information is no longer available. Some deleted data has a limited retention window or cannot be restored. Account recovery does not guarantee that money transferred to a fraudster can be returned. Never use a third-party service that promises to bypass the provider's controls."
      },
      {
        "type": "scenario",
        "title": "A recovery email is no longer accessible",
        "setting": "A student in Abuja loses access to a learning account after changing phone numbers.",
        "situation": "The account's recovery email is an old address the student cannot access. A person on social media offers to bypass verification for a fee.",
        "evidence": [
          "The recovery method is outdated.",
          "The provider has a documented recovery process.",
          "The third party is not affiliated through a verified channel.",
          "The third party asks for payment before assessing the case."
        ],
        "decision": "Should the student pay for the bypass service?",
        "consequence": "The student may lose money or expose other account details without regaining access.",
        "response": "Use the provider's official recovery process, supply only requested non-secret evidence and update recovery methods after access is restored."
      },
      {
        "type": "heading",
        "text": "Prepare for successful recovery"
      },
      {
        "type": "steps",
        "title": "Recovery preparation",
        "items": [
          "Keep recovery email addresses and phone numbers current.",
          "Generate and securely store recovery codes where the provider offers them.",
          "Maintain backups and test that important files can be restored.",
          "Know the provider's official recovery route before an incident occurs.",
          "Keep proof of account ownership or organisational authority where appropriate.",
          "Use a trusted device and network for sensitive recovery activity.",
          "Do not share passwords, OTPs or recovery codes with an unsolicited helper."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not bypass account recovery controls",
        "body": "A service offering to bypass identity checks or recover an account for an upfront fee may be fraudulent. Use the provider's documented process."
      },
      {
        "type": "heading",
        "text": "Separate account access recovery from data recovery"
      },
      {
        "type": "paragraph",
        "text": "Account access recovery restores your ability to sign in and control a service. Data recovery restores information such as files, messages, contacts or settings, if the provider still retains it or a valid backup exists. These are related but separate processes. You may regain access without recovering deleted files, or restore files from a backup without regaining access to the original online account. A successful password reset also does not reverse a bank transfer, cryptocurrency transaction or other payment already completed."
      },
      {
        "type": "bullet-list",
        "title": "Different recovery goals",
        "items": [
          "Account recovery: prove entitlement to an account and regain control of sign-in.",
          "File recovery: restore documents, photos or other files from provider retention or a backup.",
          "Message recovery: retrieve messages only where the service retains them or a supported backup exists.",
          "Device recovery: restore data or settings to a replacement device using a verified backup.",
          "Financial dispute: report an unauthorised or fraudulent transaction to the relevant bank or payment provider; this is not the same as account recovery."
        ]
      },
      {
        "type": "heading",
        "text": "Understand how providers establish account ownership"
      },
      {
        "type": "paragraph",
        "text": "Providers may consider previously verified email addresses or phone numbers, recovery codes, trusted devices, passkeys, identity checks, organisational administrator approval or other account-specific signals. Requirements differ by provider and may change. Submit only information requested through the provider's genuine recovery process. A screenshot or document should be shared only through a verified secure channel, and sensitive information that is not required should be withheld or redacted."
      },
      {
        "type": "steps",
        "title": "Prepare a legitimate recovery request",
        "items": [
          "Navigate independently to the provider's official website or application.",
          "Select the documented option for a forgotten password, lost access or compromised account.",
          "Use a recovery email, phone number, passkey or recovery code that you still control.",
          "Follow the provider's identity-verification instructions without guessing or fabricating details.",
          "If the account belongs to an organisation, contact the authorised administrator or identity team through a known channel.",
          "Record the case reference and follow-up instructions without publishing them.",
          "If recovery fails, use the provider's official appeal or support route rather than an unofficial intermediary."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Recovery codes are credentials",
        "body": "A backup code, password-reset link or one-time code can grant account access. Enter it only into the genuine provider flow that you initiated. Do not read it to a caller, send it in a chat or upload it to an unverified website."
      },
      {
        "type": "heading",
        "text": "Know what evidence can help"
      },
      {
        "type": "paragraph",
        "text": "Depending on the service, useful ownership evidence may include an established recovery address, a trusted device, an account creation period, previous billing records or an organisation's administrator confirmation. Use only the evidence the provider requests. Do not send a full payment card number, identity document or private correspondence to someone who contacts you unexpectedly. A genuine provider should explain its accepted recovery process through its official support documentation."
      },
      {
        "type": "bullet-list",
        "title": "Evidence-handling principles",
        "items": [
          "Keep recovery evidence accurate and consistent; never invent account history.",
          "Submit documents only through a verified provider channel.",
          "Redact unrelated personal or financial details where permitted.",
          "Preserve recovery emails and case references in a secure location.",
          "Do not share passwords, OTPs, authenticator seeds, private keys or wallet recovery phrases as proof of ownership.",
          "For organisational accounts, follow internal authorisation and data-handling rules."
        ]
      },
      {
        "type": "heading",
        "text": "Restore files from backups carefully"
      },
      {
        "type": "paragraph",
        "text": "Before restoring files, identify which backup is available, when it was created and whether it predates the incident. A recent backup may contain corrupted files, malicious software or data altered by an attacker. Use a trusted device and the provider's official restore process. Keep an untouched copy of important evidence where appropriate, and avoid overwriting the only available copy of data before checking what it contains."
      },
      {
        "type": "steps",
        "title": "A safer file-restoration process",
        "items": [
          "Identify whether the data is stored in cloud storage, on a local drive or in an application-specific backup.",
          "Check the backup date, scope and integrity before relying on it.",
          "Confirm that the account or storage location used for the backup is secure.",
          "Choose a restore point that is appropriate to the incident timeline.",
          "Restore to a trusted device or a separate location when possible.",
          "Check restored files and applications before reconnecting them to critical systems.",
          "Keep a record of what was restored and what remains unavailable."
        ]
      },
      {
        "type": "heading",
        "text": "Understand retention windows and recovery limits"
      },
      {
        "type": "paragraph",
        "text": "Some services retain deleted items for a limited period, while others permanently remove data or provide no user-accessible recovery. A cloud recycle bin, archived folder or device backup may help, but availability depends on the service, settings, account type and elapsed time. Do not assume that a provider can restore every deleted message or file. If information is business-critical, contact the provider promptly through its official support channel and avoid making changes that could overwrite available recovery points."
      },
      {
        "type": "scenario",
        "title": "A student loses access to course files and email",
        "setting": "A student in Abuja changes phone numbers and then loses access to the email account used for a learning platform.",
        "situation": "The student can no longer receive password-reset messages at the old number. Important assignments may also exist in a cloud drive connected to the email account. A social media contact offers to recover everything for an upfront fee.",
        "evidence": [
          "The old recovery number is no longer controlled by the student.",
          "The learning account and cloud files may depend on the same email identity.",
          "The third party has no verified relationship with the provider.",
          "The student may have copies of some assignments on another device."
        ],
        "decision": "What should the student do to recover access and protect available coursework?",
        "consequence": "Paying an unverified agent may cause further loss, while careless restoration may overwrite the only remaining copy of important work.",
        "response": "Use the provider's official account recovery process, contact the learning platform's authorised support route if necessary and check existing local or cloud backups from a trusted device. After regaining access, update recovery methods and verify that restored files are complete."
      },
      {
        "type": "heading",
        "text": "Financial and cryptocurrency recovery are separate"
      },
      {
        "type": "paragraph",
        "text": "If an attacker used a compromised account to make a bank transfer or card payment, contact the financial institution immediately using a verified number or application and follow its fraud-reporting process. Provide transaction references and preserve relevant communications. A bank may investigate or attempt appropriate intervention, but a refund is not guaranteed. Cryptocurrency transfers confirmed on a blockchain are generally not reversed by a password reset or wallet restoration. Secure the wallet and related accounts, preserve transaction identifiers and report the incident through appropriate official channels. Treat anyone promising guaranteed fund recovery for an upfront payment as a serious warning sign."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Restoring access does not undo what happened",
        "body": "Account recovery, file restoration, transaction disputes and incident investigation are distinct workstreams. Complete each through the appropriate provider or authority."
      },
      {
        "type": "heading",
        "text": "Avoid recovery scams and secondary compromise"
      },
      {
        "type": "bullet-list",
        "title": "Warning signs of fraudulent recovery offers",
        "items": [
          "A stranger claims to have an insider at a provider or the ability to bypass identity checks.",
          "The person demands an upfront fee, cryptocurrency payment or gift card.",
          "They request an OTP, password, recovery code, private key or wallet phrase.",
          "They send an unfamiliar application or ask for remote access to your device.",
          "They pressure you to act secretly or discourage you from contacting the provider.",
          "They guarantee recovery of deleted data or stolen funds without examining the case."
        ]
      },
      {
        "type": "paragraph",
        "text": "If you have already shared a password or recovery code with an untrusted person, treat the information as exposed. From a trusted device, change affected credentials, revoke sessions, replace compromised recovery methods and contact the relevant provider. If you installed remote-access software, disconnect the affected device from sensitive activity and seek qualified assistance."
      },
      {
        "type": "scenario",
        "title": "A business owner is offered guaranteed payment recovery",
        "setting": "A shop owner in Ugep reports a fraudulent transfer to their bank and later receives a message from someone claiming to be a specialist recovery investigator.",
        "situation": "The sender promises to retrieve the money within hours but asks for an upfront cryptocurrency payment and the owner's banking OTP.",
        "evidence": [
          "The sender contacted the owner without being requested.",
          "The sender asks for an OTP that could authorise account activity.",
          "The payment is requested through an unrelated cryptocurrency wallet.",
          "The promise of guaranteed recovery is unsupported."
        ],
        "decision": "Should the owner provide the OTP or pay the recovery fee?",
        "consequence": "The owner could lose additional money or expose banking access to another attacker.",
        "response": "Do not reply with credentials or pay. Preserve the message, block or report the sender as appropriate, and continue the case directly with the bank through its verified fraud-reporting channel."
      },
      {
        "type": "heading",
        "text": "After recovery, rebuild secure access"
      },
      {
        "type": "paragraph",
        "text": "Once access is restored, review active sessions, devices, recovery email addresses, phone numbers, multi-factor methods, connected applications and recent account activity. Change any reused or exposed passwords, remove unauthorised access and check whether data or payment settings were altered. Confirm that backups are current and that you can access them independently. For a work or school account, obtain confirmation from the responsible administrator before returning the account to normal use."
      },
      {
        "type": "practical-action",
        "title": "Create a personal account and data recovery plan",
        "items": [
          "Choose an important account and identify its official recovery route.",
          "List the recovery email, phone number, passkey or backup-code options currently available.",
          "Identify which files or messages depend on the account and where independent backups exist.",
          "Record the provider's known retention or restore options without assuming data can always be recovered.",
          "Write down how you would report a fraudulent financial transaction separately from an account-access problem.",
          "Identify warning signs that would make you reject an unofficial recovery offer.",
          "List the security checks you would complete after regaining access.",
          "Choose one safe place to store recovery instructions and backup codes without exposing them."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Recovery verifies identity and entitlement",
        "body": "Account providers use recovery signals to decide whether a claimant should regain control. Responders should preserve proof of ownership while avoiding disclosure of secrets to unverified intermediaries."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Use legitimate recovery and prepare in advance",
        "body": "Keep recovery methods current, maintain tested backups and understand that restoring account access does not guarantee reversal of financial loss."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M30-L05-Q01",
          "prompt": "What is a legitimate account recovery route?",
          "options": [
            "An unsolicited bypass agent",
            "A public social media comment",
            "A provider's documented password reset or identity review",
            "A website asking for a private key"
          ],
          "correctOption": 2,
          "explanation": "Use the account provider's genuine recovery process."
        },
        {
          "id": "CT-A08-M30-L05-Q02",
          "prompt": "Does recovering an account guarantee that a fraudulent transfer will be returned?",
          "options": [
            "Yes, always",
            "Only if a recovery agent is paid",
            "Yes, if the password is changed",
            "No; account access and transaction recovery are separate issues"
          ],
          "correctOption": 3,
          "explanation": "Restoring access does not reverse a completed financial transfer."
        },
        {
          "id": "CT-A08-M30-L05-Q03",
          "prompt": "What should be maintained before an incident?",
          "options": [
            "Current recovery methods and tested backups",
            "Outdated recovery details",
            "A public list of OTPs",
            "A shared password document"
          ],
          "correctOption": 0,
          "explanation": "Prepared recovery options reduce disruption when access is lost."
        },
        {
          "id": "CT-A08-M30-L05-Q04",
          "prompt": "Why should an account bypass service be treated with suspicion?",
          "options": [
            "It is always operated by the provider",
            "It may evade identity controls and steal money or information",
            "It guarantees data restoration",
            "It replaces official support"
          ],
          "correctOption": 1,
          "explanation": "Unverified bypass claims are common recovery-scam tactics."
        }
      ]
  },
  "CT-A08-M30-L06": {
    "lessonId": "CT-A08-M30-L06",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "After recovering an account or replacing a device, security work is not finished. You must confirm that the attacker no longer has access, restore trusted recovery methods, review connected services and monitor for repeated activity. A recovered account can remain vulnerable if old sessions, forwarding rules or compromised devices are left unchanged."
      },
      {
        "type": "heading",
        "text": "Re-establish trusted account access"
      },
      {
        "type": "steps",
        "title": "Post-recovery security checklist",
        "items": [
          "Set a unique, strong password from a trusted device.",
          "Revoke unknown sessions and remove devices you no longer control.",
          "Verify recovery email addresses, phone numbers and multi-factor methods.",
          "Remove unknown forwarding rules, delegates, OAuth connections and connected applications.",
          "Review recent activity, messages, purchases, transfers and security settings.",
          "Check linked accounts that may have been exposed through the compromised identity.",
          "Update the operating system and applications using official sources.",
          "Enable available security alerts and monitor for repeated unauthorised activity."
        ]
      },
      {
        "type": "heading",
        "text": "Secure a replacement device"
      },
      {
        "type": "paragraph",
        "text": "Install applications only from official stores or the provider's verified distribution channel. Apply system updates, use a strong screen lock and enable device encryption where supported. Restore only necessary data from trusted backups and avoid copying unknown applications or suspicious configuration profiles from a compromised device."
      },
      {
        "type": "scenario",
        "title": "Access restored but attacker still has a session",
        "setting": "A small organisation in Calabar regains access to a shared email account after a suspected compromise.",
        "situation": "The administrator changes the password but does not review active sessions, connected applications or forwarding rules.",
        "evidence": [
          "The password is now different.",
          "An old session remains active.",
          "A forwarding rule still sends copies to an unfamiliar address.",
          "The account contains sensitive customer correspondence."
        ],
        "decision": "Is the account now fully secured?",
        "consequence": "The attacker may continue receiving information or acting through a retained session or rule.",
        "response": "Revoke unknown sessions, remove unauthorised forwarding and connected apps, verify recovery methods, review linked accounts and monitor the mailbox for further suspicious activity."
      },
      {
        "type": "heading",
        "text": "Monitor and learn"
      },
      {
        "type": "paragraph",
        "text": "Keep a timeline of recovery actions and any repeated alerts. Review financial statements and account activity for changes that occurred during the compromise. If the incident affected an organisation, follow its notification, record-retention and post-incident review requirements. Use the lessons to improve backups, authentication and user awareness."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A new password does not prove the attacker is gone",
        "body": "Sessions, recovery channels, forwarding rules and connected applications may provide continued access. Review them explicitly after recovery."
      },
      {
        "type": "heading",
        "text": "Understand attacker persistence"
      },
      {
        "type": "paragraph",
        "text": "An attacker may retain access through more than a password. Existing browser or application sessions, added recovery addresses, unknown phone numbers, app passwords, mailbox forwarding, delegated access, OAuth permissions, linked devices or administrator accounts can survive a password change. Some services also have separate sign-in tokens or trusted-device settings. Post-recovery work must examine the access paths supported by the specific provider rather than assuming that one password reset has removed every foothold."
      },
      {
        "type": "bullet-list",
        "title": "Persistence points to review",
        "items": [
          "Active sessions, remembered browsers and devices.",
          "Recovery email addresses, phone numbers, passkeys and multi-factor methods.",
          "Mailbox rules, forwarding addresses, delegates and automatic replies.",
          "Connected applications, OAuth grants, app passwords and third-party integrations.",
          "New administrators, shared users, linked accounts and device-management profiles.",
          "Security questions, backup codes and other recovery mechanisms where supported."
        ]
      },
      {
        "type": "heading",
        "text": "Re-establish a trusted identity"
      },
      {
        "type": "steps",
        "title": "Complete the account security reset",
        "items": [
          "Use a trusted, updated device and navigate to the provider's official security settings.",
          "Set a unique password that has not been used on another service.",
          "Review the full list of active sessions and revoke those that are unknown or no longer needed.",
          "Check recovery email addresses and phone numbers; remove unauthorised entries and confirm each remaining method is controlled by the owner.",
          "Review multi-factor authentication, passkeys, authenticator devices and backup codes; replace methods that may have been exposed.",
          "Inspect forwarding rules, filters, delegates, app passwords and connected applications, removing unauthorised access.",
          "Review recent security events and account activity for changes that require further investigation.",
          "Store new recovery codes securely and update the account recovery plan."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not destroy useful evidence unnecessarily",
        "body": "Before removing suspicious rules, applications or settings, preserve relevant details when an investigation or organisational procedure requires it. Record what was found and when it was removed."
      },
      {
        "type": "heading",
        "text": "Secure linked accounts and downstream access"
      },
      {
        "type": "paragraph",
        "text": "An account compromise can affect other services that trust the recovered identity. Review accounts that use the compromised email address or phone number for password resets, share the same password, or were accessed from the affected device. Prioritise financial services, cryptocurrency accounts, cloud storage, business administration and accounts holding personal information. Change exposed credentials, revoke suspicious sessions and verify payment or recovery settings through each provider's official controls."
      },
      {
        "type": "steps",
        "title": "Review accounts connected to the incident",
        "items": [
          "Identify services that use the recovered email address or phone number for sign-in or password resets.",
          "Change passwords that were reused or may have been exposed.",
          "Review recent sign-ins, recovery settings, linked devices and payment instructions on important services.",
          "Contact banks or payment providers immediately if unauthorised financial activity is identified.",
          "Check cryptocurrency exchange and wallet access separately; never disclose a recovery phrase or private key to a recovery agent.",
          "Remove unknown sessions and integrations from each affected service.",
          "Record which accounts were reviewed, what changes were made and which require follow-up."
        ]
      },
      {
        "type": "heading",
        "text": "Harden a replacement or recovered device"
      },
      {
        "type": "paragraph",
        "text": "A device should be trusted before it is used to manage important accounts. Apply operating-system and application updates from official sources, use a strong screen lock and enable device encryption where supported. Install only necessary applications from official stores or verified provider distribution channels. Review device administrator privileges, accessibility permissions, browser extensions, profiles and remote-management tools. If malware or unauthorised remote access is suspected, seek qualified assessment before restoring sensitive data or entering credentials."
      },
      {
        "type": "bullet-list",
        "title": "Device security baseline",
        "items": [
          "Current operating-system and security updates.",
          "Strong screen lock and automatic locking.",
          "Device encryption and secure backup where supported.",
          "Applications installed from official or verified sources.",
          "No unknown administrator profiles, remote-control tools or suspicious accessibility permissions.",
          "Secure screen notifications and lock-screen privacy settings.",
          "A verified backup and a documented method for restoring the device."
        ]
      },
      {
        "type": "heading",
        "text": "Restore data without restoring the compromise"
      },
      {
        "type": "paragraph",
        "text": "Select a backup that is appropriate to the incident timeline and comes from a source you trust. Avoid restoring unknown applications, configuration profiles or files that may have introduced the compromise. Where possible, restore essential documents separately and inspect them before reconnecting to sensitive systems. Keep an untouched copy of relevant incident evidence where required. For an organisation-managed device, follow the approved re-imaging and re-enrolment process."
      },
      {
        "type": "scenario",
        "title": "A shared mailbox remains exposed after a password reset",
        "setting": "A small organisation in Calabar regains access to its shared email account after an incident.",
        "situation": "The administrator changes the password but an unfamiliar forwarding rule remains, and an old application still has permission to read messages.",
        "evidence": [
          "The account owner can sign in with the new password.",
          "Messages are still being forwarded to an unknown address.",
          "A connected application has mailbox permissions.",
          "The mailbox contains sensitive customer correspondence."
        ],
        "decision": "What must be done before the incident can be treated as contained?",
        "consequence": "The attacker or an unauthorised third party may continue receiving messages even though the password has changed.",
        "response": "Preserve relevant details, remove the unauthorised forwarding rule and application permission, revoke unknown sessions, verify recovery methods, review linked accounts and monitor for further suspicious activity."
      },
      {
        "type": "heading",
        "text": "Validate recovery with evidence"
      },
      {
        "type": "paragraph",
        "text": "Do not close an incident solely because the owner can log in. Confirm that known unauthorised access paths have been removed, recovery details are controlled by the owner, linked accounts have been reviewed and the device is safe for use. Review security alerts and activity over an appropriate period. A lack of new alerts is useful but does not prove that no data was accessed earlier. Document what was checked, what remains uncertain and who accepted any residual risk."
      },
      {
        "type": "bullet-list",
        "title": "Post-recovery validation checklist",
        "items": [
          "The owner can authenticate using a trusted device and unique credentials.",
          "Unknown sessions, devices and connected applications have been reviewed and revoked where appropriate.",
          "Recovery email addresses, phone numbers and multi-factor methods are verified.",
          "Forwarding rules, delegates, app passwords and permissions are authorised.",
          "Important linked accounts and financial activity have been checked.",
          "The replacement or recovered device meets the required security baseline.",
          "Backups are verified and sensitive data has been restored safely.",
          "Contacts or customers affected by impersonation have received appropriate warnings.",
          "Outstanding risks, notifications and follow-up actions are recorded."
        ]
      },
      {
        "type": "heading",
        "text": "Monitor for recurrence and suspicious activity"
      },
      {
        "type": "paragraph",
        "text": "Enable available sign-in and security notifications and review them through the provider's official interface. Watch for unexpected password-reset messages, unfamiliar devices, new recovery details, suspicious sent messages, payment changes or renewed account lockouts. If the same indicators return, treat them as a possible continuing incident rather than repeatedly changing passwords without investigating the cause. Escalate to the provider or qualified security support when the source of access is unclear."
      },
      {
        "type": "steps",
        "title": "Set a practical monitoring routine",
        "items": [
          "Review security alerts and recent sign-in activity after recovery.",
          "Check important financial and business accounts for unauthorised changes.",
          "Confirm that contacts are no longer receiving fraudulent messages from the recovered identity.",
          "Keep a dated record of suspicious events and actions taken.",
          "Escalate repeated or unexplained access attempts through verified support channels.",
          "Reassess account recovery methods and backups after the incident is closed."
        ]
      },
      {
        "type": "heading",
        "text": "Complete an incident review and improve resilience"
      },
      {
        "type": "paragraph",
        "text": "A short review helps identify how the compromise happened and what would reduce the chance of recurrence. Consider whether a reused password, phishing message, lost device, SIM-swap event, malicious application or weak recovery process contributed. Focus on verifiable evidence, not blame. Update relevant procedures, staff guidance, backup arrangements and account ownership records. For organisations, record decisions, responsible owners and deadlines for outstanding improvements."
      },
      {
        "type": "scenario",
        "title": "A community organisation restores its administrator account",
        "setting": "A youth organisation in Yakurr recovers the administrator account for its public social media page.",
        "situation": "Members can sign in again, but the incident involved unauthorised posts and an unfamiliar page manager. The organisation also uses the same email account to administer a shared cloud drive.",
        "evidence": [
          "The social page is accessible to the legitimate administrator.",
          "An unknown manager may still have page privileges.",
          "The connected email account controls access to shared files.",
          "Members may have received fraudulent messages during the incident."
        ],
        "decision": "What should the organisation do before declaring the recovery complete?",
        "consequence": "The unknown manager could continue changing the page, and the connected cloud drive may remain exposed.",
        "response": "Review and remove unauthorised page roles, sessions and integrations, secure the linked email and cloud accounts, preserve incident records, warn affected members through a verified channel and document remaining risks."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Close the incident only after validation",
        "body": "Successful sign-in is one recovery milestone. Account control, removal of unauthorised persistence, linked-account security, device trust and appropriate monitoring must also be addressed."
      },
      {
        "type": "practical-action",
        "title": "Perform a post-recovery security review",
        "items": [
          "Choose an account that has recently been recovered or use a fictional account for practice.",
          "List every sign-in session, recovery method and connected application that should be reviewed.",
          "Identify linked services that could be reached through the account.",
          "Create a checklist for securing the device used to manage the account.",
          "Define what evidence would demonstrate that unauthorised access has been removed.",
          "Write a short monitoring plan covering alerts, account activity and financial changes.",
          "Identify who should approve closure if the account belongs to an organisation.",
          "Record one improvement that would reduce the chance of the same incident recurring."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Recovery should end with validation",
        "body": "A responder validates account control, revokes persistence, checks downstream identities, restores trusted devices and monitors for recurrence. The incident is not closed merely because the owner can sign in again."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Secure, validate and monitor",
        "body": "Remove retained access, verify recovery settings, secure linked accounts and watch for repeat compromise."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M30-L06-Q01",
          "prompt": "Why is changing a password alone insufficient after account compromise?",
          "options": [
            "Passwords do not protect accounts",
            "An attacker may retain sessions, forwarding rules or connected app access",
            "The provider deletes all sessions automatically",
            "It makes backups unusable"
          ],
          "correctOption": 1,
          "explanation": "Other persistence mechanisms may continue to provide access."
        },
        {
          "id": "CT-A08-M30-L06-Q02",
          "prompt": "What should be checked after recovering an account?",
          "options": [
            "Only the profile photo",
            "Only the account's theme",
            "Only the contact count",
            "Sessions, recovery methods, forwarding rules and connected applications"
          ],
          "correctOption": 3,
          "explanation": "Review all routes that could allow continued access."
        },
        {
          "id": "CT-A08-M30-L06-Q03",
          "prompt": "Where should replacement-device applications be obtained?",
          "options": [
            "Official stores or verified provider distribution channels",
            "An unknown APK website",
            "A link from an unsolicited support agent",
            "A random file-sharing group"
          ],
          "correctOption": 0,
          "explanation": "Official distribution channels reduce the risk of installing modified applications."
        },
        {
          "id": "CT-A08-M30-L06-Q04",
          "prompt": "When can an account be considered more securely recovered?",
          "options": [
            "Immediately after one successful login",
            "After deleting all logs",
            "After access is validated, unauthorised persistence is removed and monitoring is in place",
            "After paying an unlock agent"
          ],
          "correctOption": 2,
          "explanation": "Recovery includes validation, removal of retained access and monitoring."
        }
      ]
  }
};
