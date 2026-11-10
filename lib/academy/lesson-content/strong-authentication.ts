import type { AcademyLessonContentRecord } from "./lesson-content";

export const STRONG_AUTHENTICATION_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A02-M04-L01": {
    "lessonId": "CT-A02-M04-L01",
    "version": "1.0",
    "estimatedMinutes": 20,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A password is only one way of proving who you are. Strong authentication combines appropriate identity checks, secure devices and carefully protected sign-in methods to reduce the chance that an impostor can access an account. This lesson introduces authentication, explains why password-only access is often insufficient and establishes the principles needed to choose and use stronger methods."
      },
      {
        "type": "heading",
        "text": "What authentication actually proves"
      },
      {
        "type": "paragraph",
        "text": "Authentication is the process a service uses to verify that a person or system attempting to sign in is the identity it claims to be. It is different from identification, which is the claim of an identity, and authorisation, which determines what an authenticated identity is allowed to do. For example, entering an email address identifies the account you want to access; successfully completing the required sign-in checks authenticates you; the permissions attached to that account determine which information or actions you can use."
      },
      {
        "type": "bullet-list",
        "title": "Three related but different concepts",
        "items": [
          "Identification: stating or selecting an identity, such as entering an email address or username.",
          "Authentication: proving control of one or more accepted authenticators, such as a password, passkey or security key.",
          "Authorisation: determining which resources and actions the authenticated account may access."
        ]
      },
      {
        "type": "heading",
        "text": "Why password-only access has limits"
      },
      {
        "type": "paragraph",
        "text": "A password is a knowledge-based secret. It can be guessed, reused, phished, captured by malware or exposed in a data breach. A unique and long password makes some attacks harder, but it cannot by itself prove that the person entering it is the legitimate account owner. If an attacker obtains the password, a password-only service may have no additional barrier to stop the attacker from signing in."
      },
      {
        "type": "bullet-list",
        "title": "Risks that stronger authentication helps address",
        "items": [
          "Credential stuffing: attackers try passwords exposed from another service.",
          "Phishing: a victim is tricked into entering a genuine password on an impostor website.",
          "Password guessing: weak or predictable credentials are tested against an account.",
          "Credential theft: malicious software or unsafe devices capture sign-in secrets.",
          "Impersonation: an attacker uses stolen credentials to appear to be a legitimate employee, customer or account holder."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the authentication factors"
      },
      {
        "type": "paragraph",
        "text": "Authentication factors are commonly grouped by the kind of evidence they provide. A service may require one factor or combine two or more independent factor categories. The purpose is not simply to ask for more information; it is to make unauthorised access harder when one factor has been compromised."
      },
      {
        "type": "bullet-list",
        "title": "The main factor categories",
        "items": [
          "Something you know: a password, passphrase or PIN.",
          "Something you have: a registered phone, authenticator device, hardware security key or other enrolled authenticator.",
          "Something you are: a biometric characteristic such as a fingerprint or facial recognition, usually verified by a device."
        ]
      },
      {
        "type": "paragraph",
        "text": "Two passwords are still two knowledge factors, not two-factor authentication. A password and a PIN are generally both something you know. To provide multi-factor authentication, the checks must come from different factor categories. A biometric check performed locally by a phone may unlock a passkey or protected authenticator, while the service receives a cryptographic proof rather than a copy of the biometric itself."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Different factors matter",
        "body": "Adding another step does not automatically create multi-factor authentication. Strong MFA combines independent factor categories, so stealing one factor does not necessarily provide everything required to sign in."
      },
      {
        "type": "heading",
        "text": "What makes an authentication method strong?"
      },
      {
        "type": "paragraph",
        "text": "The strength of an authentication method depends on how reliably it links the sign-in attempt to the legitimate user and how well it resists theft, replay, guessing and impersonation. Phishing-resistant methods are especially valuable because they are designed to bind authentication to the genuine website or service, rather than allowing a captured code or password to be reused on an impostor page."
      },
      {
        "type": "bullet-list",
        "title": "Qualities to look for",
        "items": [
          "Resistance to phishing and replay, so an attacker cannot easily reuse information captured from a fake sign-in page.",
          "Protection of the authenticator, including device locks, secure storage and controlled recovery.",
          "Independent factors where MFA is used, rather than multiple checks based on the same type of secret.",
          "Clear alerts and session controls that help users recognise and stop unfamiliar access.",
          "A recovery process that verifies identity safely without becoming an easier route around the main protection."
        ]
      },
      {
        "type": "heading",
        "text": "Authentication methods are not equally resistant"
      },
      {
        "type": "paragraph",
        "text": "Passwords remain widely used and should be unique and securely stored. SMS codes and email codes can add a second step, but they may be exposed through compromised inboxes, phone-number takeover, message interception or social engineering. Authenticator applications generate time-based or event-based codes and reduce dependence on SMS, but codes can still be phished. Hardware security keys and passkeys can provide stronger phishing resistance when correctly registered and supported by the service. No method removes the need to protect devices and recovery routes."
      },
      {
        "type": "steps",
        "title": "Choose protection for the importance of the account",
        "items": [
          "Identify accounts that could unlock other services, especially your primary email, financial accounts and administrator accounts.",
          "Enable the strongest authentication option the genuine service supports, prioritising passkeys or security keys where suitable.",
          "If those methods are unavailable, use an authenticator application where possible and protect the device with a strong screen lock.",
          "Keep recovery methods current and secure; store recovery codes in a protected location separate from the device they recover.",
          "Review registered devices and active sessions periodically, and remove access you no longer recognise or need."
        ]
      },
      {
        "type": "scenario",
        "title": "A small business protects its shared financial identity",
        "setting": "A small trading business in Calabar uses an online banking portal and a shared business email account to coordinate payments and supplier invoices.",
        "situation": "The business owner has a strong password but receives a notice that the bank now supports an additional sign-in method. A staff member suggests sharing the owner's OTP whenever a transaction needs approval so that work will not be delayed.",
        "evidence": [
          "The business account can authorise payments and reveal sensitive financial information.",
          "The owner is the named account holder and should retain control of the registered authenticator.",
          "Sharing OTPs makes it difficult to identify who approved an action and exposes an authentication secret.",
          "The business needs a secure process for staff access and payment approval rather than shared credentials."
        ],
        "decision": "How should the business strengthen authentication without distributing the owner's sign-in secrets?",
        "consequence": "If OTPs and passwords are shared, an unauthorised person may access the account and the business may struggle to establish who performed an action. A shared secret also weakens accountability and makes access harder to revoke when staff roles change.",
        "response": "The owner should enable the strongest authentication option supported by the bank, keep the registered authenticator under authorised control and never share OTPs. Staff should receive individual accounts and role-appropriate permissions wherever the bank supports them. Payment instructions should be verified through an independent trusted channel, and account activity and registered devices should be reviewed regularly."
      },
      {
        "type": "heading",
        "text": "Protect the authentication process from social engineering"
      },
      {
        "type": "paragraph",
        "text": "Attackers often target the person rather than the technology. They may claim that an account will be blocked, that a payment is waiting or that a support agent needs a code to complete verification. A legitimate authentication prompt should follow an action you initiated. Do not approve a request you did not start, disclose an OTP or recovery code, or install remote-access software at the direction of an unexpected caller. End the interaction and contact the organisation through a verified channel."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "An authentication prompt is a security decision",
        "body": "Do not approve a login simply because a notification appears on your phone. If you did not initiate the sign-in, deny the request, secure the account and investigate through the official service."
      },
      {
        "type": "heading",
        "text": "Authentication must be supported by sound account management"
      },
      {
        "type": "paragraph",
        "text": "Strong authentication works best alongside unique passwords, secure devices, limited permissions, protected recovery methods and session monitoring. Organisations should avoid shared accounts, promptly remove access when a worker leaves or changes role, and provide a clear way to report suspicious prompts. Individuals should understand which devices and methods are registered to their accounts and know how to revoke access if a device is lost."
      },
      {
        "type": "professional-insight",
        "title": "Authentication is an identity control, not a one-time setup task",
        "body": "Security professionals evaluate authentication according to account impact, threat exposure, assurance requirements, phishing resistance, lifecycle management and recovery risk. Effective controls include individual identities, appropriate MFA, secure authenticator registration, device posture, session revocation, least privilege and monitoring for anomalous sign-in activity. A mature programme also tests recovery procedures because attackers frequently target recovery when primary authentication is strong."
      },
      {
        "type": "practical-action",
        "title": "Review the strength of your sign-in protection",
        "items": [
          "Identify your most important accounts, beginning with primary email, financial services and accounts that can reset other passwords.",
          "Check which authentication methods each service supports through its official security settings.",
          "Enable passkeys or security keys where supported and appropriate.",
          "Where phishing-resistant options are unavailable, enable an authenticator app or another supported MFA method.",
          "Never share passwords, PINs, OTPs, recovery codes or approval prompts with another person.",
          "Review registered devices, active sessions and recovery contacts.",
          "Use individual accounts and role-based access instead of shared staff credentials wherever possible.",
          "Know how to revoke a lost device or suspicious session and where to report an unexpected authentication request."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Prove access, do not merely claim identity",
        "body": "Strong authentication makes it harder for someone who has obtained one secret to impersonate you. Choose methods that resist phishing, protect every authenticator and never approve a sign-in you did not initiate. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M04-L01-Q01",
        "prompt": "What is the main purpose of authentication?",
        "options": [
          "To decide what files every internet user may access",
          "To verify that a person or system is the identity it claims to be",
          "To create a username for a new account",
          "To determine the price of an online service"
        ],
        "correctOption": 1,
        "explanation": "Authentication verifies a claimed identity. Identification states which identity is being claimed, while authorisation determines what that authenticated identity is permitted to do."
      },
      {
        "id": "CT-A02-M04-L01-Q02",
        "prompt": "Which combination represents two different authentication factor categories?",
        "options": [
          "A password and a PIN",
          "Two different passwords",
          "A password and a registered security key",
          "A username and an email address"
        ],
        "correctOption": 2,
        "explanation": "A password is something you know, while a registered security key is something you have. Two passwords or a password and PIN are both knowledge factors."
      },
      {
        "id": "CT-A02-M04-L01-Q03",
        "prompt": "You receive an authentication approval request on your phone, but you are not trying to sign in. What should you do?",
        "options": [
          "Approve it so the notification disappears",
          "Send the request details and your OTP to the caller",
          "Deny the request and investigate through the service's official channel",
          "Disable all future security notifications"
        ],
        "correctOption": 2,
        "explanation": "An unexpected prompt may indicate that someone else is attempting to access the account. Deny it and investigate through a verified channel rather than approving or sharing secrets."
      },
      {
        "id": "CT-A02-M04-L01-Q04",
        "prompt": "Which method is designed to provide strong resistance to common phishing attacks when supported and correctly configured?",
        "options": [
          "A passkey or hardware security key",
          "Reusing a password with a different symbol",
          "Sharing an SMS code with a support agent",
          "Using two passwords on the same sign-in page"
        ],
        "correctOption": 0,
        "explanation": "Passkeys and hardware security keys use cryptographic authentication bound to the genuine service, making them strongly resistant to ordinary credential-phishing pages."
      }
    ]
  }
};
