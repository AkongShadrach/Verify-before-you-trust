import type { AcademyLessonContentRecord } from "./lesson-content";

export const ACCOUNT_DEVICE_COMPROMISE_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A08-M30-L01": {
    "lessonId": "CT-A08-M30-L01",
    "version": "1.0",
    "estimatedMinutes": 14,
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
    "knowledgeCheck": [
      {
        "id": "CT-A08-M30-L01-Q01",
        "prompt": "Which is a common route to account compromise?",
        "options": [
          "Password reuse after another service is breached",
          "A normal screen brightness change",
          "A scheduled software update",
          "Using a strong unique password"
        ],
        "correctOption": 0,
        "explanation": "Attackers may test exposed credentials against other services."
      },
      {
        "id": "CT-A08-M30-L01-Q02",
        "prompt": "Why is a compromised email account especially serious?",
        "options": [
          "It may control password resets for other accounts",
          "It automatically encrypts all devices",
          "It cannot receive security alerts",
          "It has no connection to other services"
        ],
        "correctOption": 0,
        "explanation": "Email often acts as a recovery channel for many other accounts."
      },
      {
        "id": "CT-A08-M30-L01-Q03",
        "prompt": "Does being unable to sign in prove an account has been compromised?",
        "options": [
          "Yes, always",
          "No; outages, expired sessions or provider locks can also cause access problems",
          "Only if the user is travelling",
          "Yes, if a password was forgotten"
        ],
        "correctOption": 1,
        "explanation": "Verify account activity and unauthorised changes before concluding that compromise occurred."
      },
      {
        "id": "CT-A08-M30-L01-Q04",
        "prompt": "What should be reviewed after suspected account compromise?",
        "options": [
          "Only the profile picture",
          "Active sessions, recovery details and connected applications",
          "Only the account theme",
          "Only the number of followers"
        ],
        "correctOption": 1,
        "explanation": "Attackers may retain access through sessions, recovery methods or delegated permissions."
      }
    ]
  },
  "CT-A08-M30-L02": {
    "lessonId": "CT-A08-M30-L02",
    "version": "1.0",
    "estimatedMinutes": 14,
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
    "knowledgeCheck": [
      {
        "id": "CT-A08-M30-L02-Q01",
        "prompt": "Which account change may allow an attacker to keep receiving email?",
        "options": [
          "A new wallpaper",
          "An unauthorised forwarding rule",
          "A larger font size",
          "A scheduled calendar reminder"
        ],
        "correctOption": 1,
        "explanation": "A forwarding rule can copy incoming messages to an attacker-controlled address."
      },
      {
        "id": "CT-A08-M30-L02-Q02",
        "prompt": "Why should login location data be interpreted carefully?",
        "options": [
          "It is always exact",
          "It can be approximate due to network routing and provider data",
          "It proves an account is safe",
          "It shows the user's password"
        ],
        "correctOption": 1,
        "explanation": "Location estimates are one indicator and should be correlated with other evidence."
      },
      {
        "id": "CT-A08-M30-L02-Q03",
        "prompt": "What should be checked in addition to the password?",
        "options": [
          "Only profile colour",
          "Sessions, recovery methods, forwarding rules and connected applications",
          "Only the account creation date",
          "Only the contact list"
        ],
        "correctOption": 1,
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
    "estimatedMinutes": 14,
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
    "knowledgeCheck": [
      {
        "id": "CT-A08-M30-L03-Q01",
        "prompt": "What should you do first if you can still access a compromised email account?",
        "options": [
          "Use a trusted device to secure it through official controls",
          "Send your password to a support agent",
          "Delete the account immediately",
          "Ignore unfamiliar sessions"
        ],
        "correctOption": 0,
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
          "Review and secure those linked accounts as well",
          "Only change the email display name",
          "Share the new password with contacts"
        ],
        "correctOption": 1,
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
    "estimatedMinutes": 14,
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
    "knowledgeCheck": [
      {
        "id": "CT-A08-M30-L04-Q01",
        "prompt": "Why is a lost phone also an account-security risk?",
        "options": [
          "It may contain active sessions, messages and authentication methods",
          "It automatically reveals every blockchain key",
          "It cannot access email",
          "It disables all account recovery"
        ],
        "correctOption": 0,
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
          "A public live GPS location",
          "A device identifier used in certain operator and law-enforcement processes",
          "A wallet recovery phrase",
          "A password reset code"
        ],
        "correctOption": 1,
        "explanation": "IMEI identifies a device; it is not a public live-tracking service."
      },
      {
        "id": "CT-A08-M30-L04-Q04",
        "prompt": "When should remote erase be considered?",
        "options": [
          "Before checking backups or evidence",
          "After weighing evidence, backup and recovery implications",
          "Whenever a phone is slow",
          "Only after sharing the password"
        ],
        "correctOption": 1,
        "explanation": "Remote erase is a consequential action and should be considered carefully."
      }
    ]
  },
  "CT-A08-M30-L05": {
    "lessonId": "CT-A08-M30-L05",
    "version": "1.0",
    "estimatedMinutes": 14,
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
    "knowledgeCheck": [
      {
        "id": "CT-A08-M30-L05-Q01",
        "prompt": "What is a legitimate account recovery route?",
        "options": [
          "A provider's documented password reset or identity review",
          "An unsolicited bypass agent",
          "A public social media comment",
          "A website asking for a private key"
        ],
        "correctOption": 0,
        "explanation": "Use the account provider's genuine recovery process."
      },
      {
        "id": "CT-A08-M30-L05-Q02",
        "prompt": "Does recovering an account guarantee that a fraudulent transfer will be returned?",
        "options": [
          "Yes, always",
          "No; account access and transaction recovery are separate issues",
          "Only if a recovery agent is paid",
          "Yes, if the password is changed"
        ],
        "correctOption": 1,
        "explanation": "Restoring access does not reverse a completed financial transfer."
      },
      {
        "id": "CT-A08-M30-L05-Q03",
        "prompt": "What should be maintained before an incident?",
        "options": [
          "Outdated recovery details",
          "Current recovery methods and tested backups",
          "A public list of OTPs",
          "A shared password document"
        ],
        "correctOption": 1,
        "explanation": "Prepared recovery options reduce disruption when access is lost."
      },
      {
        "id": "CT-A08-M30-L05-Q04",
        "prompt": "Why should an account bypass service be treated with suspicion?",
        "options": [
          "It may evade identity controls and steal money or information",
          "It is always operated by the provider",
          "It guarantees data restoration",
          "It replaces official support"
        ],
        "correctOption": 0,
        "explanation": "Unverified bypass claims are common recovery-scam tactics."
      }
    ]
  },
  "CT-A08-M30-L06": {
    "lessonId": "CT-A08-M30-L06",
    "version": "1.0",
    "estimatedMinutes": 14,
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
    "knowledgeCheck": [
      {
        "id": "CT-A08-M30-L06-Q01",
        "prompt": "Why is changing a password alone insufficient after account compromise?",
        "options": [
          "An attacker may retain sessions, forwarding rules or connected app access",
          "Passwords do not protect accounts",
          "The provider deletes all sessions automatically",
          "It makes backups unusable"
        ],
        "correctOption": 0,
        "explanation": "Other persistence mechanisms may continue to provide access."
      },
      {
        "id": "CT-A08-M30-L06-Q02",
        "prompt": "What should be checked after recovering an account?",
        "options": [
          "Only the profile photo",
          "Sessions, recovery methods, forwarding rules and connected applications",
          "Only the account's theme",
          "Only the contact count"
        ],
        "correctOption": 1,
        "explanation": "Review all routes that could allow continued access."
      },
      {
        "id": "CT-A08-M30-L06-Q03",
        "prompt": "Where should replacement-device applications be obtained?",
        "options": [
          "An unknown APK website",
          "Official stores or verified provider distribution channels",
          "A link from an unsolicited support agent",
          "A random file-sharing group"
        ],
        "correctOption": 1,
        "explanation": "Official distribution channels reduce the risk of installing modified applications."
      },
      {
        "id": "CT-A08-M30-L06-Q04",
        "prompt": "When can an account be considered more securely recovered?",
        "options": [
          "Immediately after one successful login",
          "After access is validated, unauthorised persistence is removed and monitoring is in place",
          "After deleting all logs",
          "After paying an unlock agent"
        ],
        "correctOption": 1,
        "explanation": "Recovery includes validation, removal of retained access and monitoring."
      }
    ]
  }
};
