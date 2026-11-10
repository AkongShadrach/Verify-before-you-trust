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
  },

  "CT-A02-M04-L02": {
    "lessonId": "CT-A02-M04-L02",
    "version": "1.0",
    "estimatedMinutes": 20,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Multi-factor authentication (MFA) adds protection by requiring an account holder to prove control of more than one independent type of authenticator. If a criminal obtains a password, a second factor can prevent that password alone from being enough to enter the account. However, MFA is not simply an extra screen or another code: the factor types, how they are delivered, how they are approved and how recovery is managed all affect the protection it provides."
      },
      {
        "type": "heading",
        "text": "What multi-factor authentication means"
      },
      {
        "type": "paragraph",
        "text": "MFA is an authentication approach that requires two or more factors from different categories. The categories are something you know, something you have and something you are. For example, a password combined with a code generated by an authenticator app uses a knowledge factor and a possession factor. A password combined with a PIN is not MFA because both are knowledge factors. The objective is to make access depend on independent evidence, not simply to increase the number of questions a user must answer."
      },
      {
        "type": "bullet-list",
        "title": "Examples of factor combinations",
        "items": [
          "Password plus a registered authenticator application: something you know and something you have.",
          "Password plus a registered hardware security key: something you know and something you have.",
          "A device-held passkey unlocked with the device owner's biometric or PIN: a cryptographic authenticator protected by a local user-verification step; the exact factor and assurance depend on the implementation.",
          "Password plus another password or security question: generally two knowledge checks, not two different factor categories."
        ]
      },
      {
        "type": "heading",
        "text": "How an MFA sign-in works"
      },
      {
        "type": "paragraph",
        "text": "The exact sequence depends on the service and authentication method, but a typical password-and-code sign-in follows a clear process. The service first identifies the account and checks the password. If that step succeeds, it requests a second factor linked to the account, such as a time-based code from an enrolled authenticator application. The service validates the response before granting access. If the second check fails, the sign-in should not be completed merely because the password was correct."
      },
      {
        "type": "steps",
        "title": "A typical MFA sign-in sequence",
        "items": [
          "Open the genuine service using its official application, a trusted bookmark or a known website address.",
          "Enter the account identifier and password.",
          "The service requests the additional factor registered to the account.",
          "Provide the required response using the enrolled authenticator, security key or other supported method.",
          "The service validates the factor and grants access only if the required checks succeed.",
          "Review any security alert or device-registration prompt and reject activity you did not initiate."
        ]
      },
      {
        "type": "heading",
        "text": "Why the second factor changes the attacker's task"
      },
      {
        "type": "paragraph",
        "text": "When MFA is correctly implemented, possession of a password is no longer sufficient by itself. An attacker may also need access to the registered device, authenticator or security key. This reduces the usefulness of passwords stolen through data breaches, password reuse or some forms of phishing. The additional factor is not an absolute guarantee: attackers may still target the user, the device, the recovery process or an active authenticated session."
      },
      {
        "type": "bullet-list",
        "title": "Attacks MFA can make harder",
        "items": [
          "Credential stuffing using passwords stolen from unrelated services.",
          "Password guessing when the attacker does not also control the second factor.",
          "Some forms of account takeover using a password obtained through a data breach.",
          "Unauthorised access by someone who has learned a password but does not possess the enrolled authenticator."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "MFA reduces risk; it does not remove responsibility",
        "body": "A second factor is valuable only when it remains under the legitimate account holder's control. Never share codes, approve unfamiliar prompts or treat an MFA-enabled account as immune to phishing and compromise."
      },
      {
        "type": "heading",
        "text": "Understand common MFA methods"
      },
      {
        "type": "paragraph",
        "text": "Services may offer SMS codes, email codes, authenticator applications, push approvals, hardware security keys or passkeys. These methods differ in how they prove control and how well they resist phishing, interception, device compromise and social engineering. Where available and appropriate, phishing-resistant passkeys or hardware security keys are generally preferable for important accounts. An authenticator application can be a useful option when stronger methods are not supported."
      },
      {
        "type": "bullet-list",
        "title": "Common methods and important limitations",
        "items": [
          "SMS codes: convenient, but exposed to risks such as phone-number takeover, message interception and social engineering.",
          "Email codes: depend on the security of the email account receiving them; if that inbox is compromised, the code may be exposed.",
          "Authenticator applications: generate codes on an enrolled device and reduce dependence on SMS, but a code can still be phished and entered into a fake page.",
          "Push approvals: convenient, but users must deny requests they did not initiate; repeated prompts can be used to pressure or confuse them.",
          "Hardware security keys: provide strong phishing resistance when correctly registered and used with a supported service.",
          "Passkeys: use cryptographic credentials associated with the genuine service and can provide strong protection against ordinary fake sign-in pages."
        ]
      },
      {
        "type": "heading",
        "text": "MFA does not make every sign-in request genuine"
      },
      {
        "type": "paragraph",
        "text": "A criminal may try to obtain a code by calling or messaging the account holder, asking the person to read it aloud or enter it on a fraudulent page. Another tactic is to trigger repeated push notifications in the hope that a tired or distracted user will approve one. Some phishing attacks relay information between a victim and a genuine service in real time. Users must therefore verify the website and the reason for each prompt, not just the presence of an MFA step."
      },
      {
        "type": "scenario",
        "title": "A trader is pressured to read out a banking code",
        "setting": "A trader in Lagos receives a call shortly after attempting to log in to an online financial service.",
        "situation": "The caller claims to be from the bank's security department and says an unusual login has been blocked. The caller says a code has been sent to the trader's phone and asks for it to cancel the suspicious activity. At almost the same time, an authentication prompt appears on the phone.",
        "evidence": [
          "The caller contacted the trader unexpectedly and is asking for a confidential code.",
          "The trader did not initiate the new authentication prompt.",
          "The caller is creating urgency and presenting themselves as an authority figure.",
          "The code or approval may be part of an attacker-initiated sign-in attempt."
        ],
        "decision": "Should the trader read out the code or approve the prompt to help the caller stop the alleged attack?",
        "consequence": "Providing the code or approving the prompt could complete an attacker-controlled sign-in. The caller may then access financial information, change account settings or attempt fraudulent transactions.",
        "response": "The trader should refuse to disclose the code and deny the unexpected prompt. End the call and contact the bank using the number on the bank card, official application or verified website. If the trader entered a code on a suspicious page or approved a prompt, they should immediately contact the bank through that trusted channel, secure the account and review recent activity."
      },
      {
        "type": "heading",
        "text": "Protect the second factor and its recovery route"
      },
      {
        "type": "paragraph",
        "text": "The device or key used for MFA becomes an important part of account security. Protect it with a screen lock, keep its software updated and do not lend it to people who should not authenticate as you. Keep recovery codes in a secure location and separate from the device they are intended to recover. Review the phone number, email address and devices registered to the account. If a phone or security key is lost, use the service's official process to revoke or replace the authenticator."
      },
      {
        "type": "steps",
        "title": "Set up MFA responsibly",
        "items": [
          "Open the account's security settings through the genuine service.",
          "Choose the strongest supported method that you can use and recover safely.",
          "Register the authenticator by following the service's official instructions.",
          "Store recovery codes in a protected location; do not leave them in an unprotected photo, chat or shared document.",
          "Test the sign-in and recovery process before relying on it, without sharing the codes with anyone.",
          "Review enrolled devices and recovery methods periodically and remove anything unfamiliar or no longer used."
        ]
      },
      {
        "type": "heading",
        "text": "What to do if an MFA factor is compromised"
      },
      {
        "type": "paragraph",
        "text": "If a phone is lost, a security key disappears, a code is disclosed or an unexpected approval is accepted, act promptly. Use a trusted device and the service's official security process to revoke lost authenticators, terminate unfamiliar sessions, replace compromised factors and review account recovery settings. If the account is financial or business-related, contact the provider through a verified channel and check for unauthorised activity. Do not rely on a phone number or contact detail supplied by the person who made the suspicious request."
      },
      {
        "type": "professional-insight",
        "title": "MFA assurance depends on the full lifecycle",
        "body": "Security teams should evaluate factor independence, phishing resistance, authenticator enrolment, device security, recovery controls, session management and user reporting. A policy that requires MFA but permits routine code sharing, weak recovery verification or unmanaged shared accounts may provide less protection than expected. Strong programmes use phishing-resistant methods for high-impact identities where feasible, maintain individual accountability and monitor changes to authenticators and recovery details."
      },
      {
        "type": "practical-action",
        "title": "Check how your important accounts use MFA",
        "items": [
          "Identify your most important accounts, especially primary email, financial services and administrator accounts.",
          "Check whether MFA is enabled and which method is registered.",
          "Prefer passkeys or hardware security keys where the service supports them and they are practical for your situation.",
          "If using an authenticator app, protect the device and keep recovery information secure.",
          "Never read out, forward or type a one-time code into a page reached through an unexpected message.",
          "Deny sign-in prompts you did not initiate and investigate them through the official service.",
          "Review registered devices, recovery phone numbers, email addresses and active sessions.",
          "Know how to report a lost authenticator or revoke access if a factor may have been compromised."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Keep every factor under your control",
        "body": "MFA makes account takeover harder by requiring independent proof, but that proof must remain private and protected. Verify every sign-in request, safeguard your registered devices and secure the recovery process. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M04-L02-Q01",
        "prompt": "Which statement best describes multi-factor authentication?",
        "options": [
          "Using two different passwords for the same account",
          "Using two or more independent factor categories to verify access",
          "Entering a username twice before signing in",
          "Changing a password every time you open an application"
        ],
        "correctOption": 1,
        "explanation": "MFA requires factors from different categories, such as something you know and something you have. Two passwords remain two knowledge checks, not two independent factor categories."
      },
      {
        "id": "CT-A02-M04-L02-Q02",
        "prompt": "A caller says they need the code sent to your phone to cancel a suspicious bank login. What is the safest response?",
        "options": [
          "Read the code because the caller knows your name",
          "Send the code by text so the caller can verify your identity",
          "Refuse, deny any unexpected prompt and contact the bank through a verified channel",
          "Approve the prompt and ask the caller what happens next"
        ],
        "correctOption": 2,
        "explanation": "A one-time code can complete an attacker-controlled sign-in. Never disclose it to an unexpected caller; deny prompts you did not initiate and contact the provider independently."
      },
      {
        "id": "CT-A02-M04-L02-Q03",
        "prompt": "Which MFA option generally offers the strongest resistance to ordinary phishing when correctly configured and supported?",
        "options": [
          "A code sent by SMS",
          "A code sent to an email inbox",
          "A code copied from a message into any sign-in page",
          "A passkey or hardware security key"
        ],
        "correctOption": 3,
        "explanation": "Passkeys and hardware security keys use cryptographic authentication associated with the genuine service, making them strongly resistant to common credential-phishing pages."
      },
      {
        "id": "CT-A02-M04-L02-Q04",
        "prompt": "Why should recovery codes and registered MFA devices be protected carefully?",
        "options": [
          "They can provide a route to regain or approve account access",
          "They replace the need to use secure passwords forever",
          "They are safe to publish because they are not passwords",
          "They prevent every possible form of account compromise"
        ],
        "correctOption": 0,
        "explanation": "Recovery codes and registered authenticators can be used to regain or approve access. If exposed or misused, they may undermine the protection provided by MFA."
      }
    ]
  },

  "CT-A02-M04-L03": {
    "lessonId": "CT-A02-M04-L03",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Authenticator applications, SMS codes and security keys are common ways to add another layer to account sign-in. They do not provide identical protection. Understanding how each method works, what can go wrong and how to recover safely helps you choose the right option for your important accounts. This lesson compares these methods and shows how to use them without exposing the very secrets they are intended to protect."
      },
      {
        "type": "heading",
        "text": "Why the choice of authenticator matters"
      },
      {
        "type": "paragraph",
        "text": "An additional authentication method should provide evidence that is difficult for an attacker to obtain or imitate. Some methods deliver a code to a phone or inbox, some generate a code on an enrolled device, and others use cryptographic operations with a registered physical key or passkey. Convenience, availability, recovery and phishing resistance all matter. The strongest practical choice is one that the service supports, that fits the account's risk and that you can protect and recover securely."
      },
      {
        "type": "heading",
        "text": "SMS verification codes"
      },
      {
        "type": "paragraph",
        "text": "With SMS-based verification, a service sends a temporary code to a registered mobile number. The user enters the code during sign-in to demonstrate access to that phone number. This method is familiar and works on many basic phones, but the code travels through mobile messaging infrastructure and depends on control of the phone number and SIM."
      },
      {
        "type": "bullet-list",
        "title": "Benefits and limitations of SMS codes",
        "items": [
          "They are widely supported and do not usually require a separate authenticator application.",
          "They can be useful when a service does not offer stronger options.",
          "SIM swap or number-porting fraud may allow an attacker to take control of a victim's number.",
          "Messages may be exposed through compromised devices, message previews, account synchronisation or social engineering.",
          "A code can be phished if a user is tricked into entering it on a fake page or reading it to an impostor.",
          "Mobile coverage, roaming or delayed delivery can make codes unavailable when needed."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A text message is not proof that the caller is genuine",
        "body": "A bank or service provider should not need you to read an unexpected OTP to a caller or send it through chat. Treat every code as a confidential authentication secret, even when the person asking knows your name, account details or phone number."
      },
      {
        "type": "heading",
        "text": "Authenticator applications"
      },
      {
        "type": "paragraph",
        "text": "An authenticator application is enrolled with an online account and generates time-based one-time passwords (TOTP) or, in some systems, event-based codes. During setup, the service and application establish a shared secret, often by scanning a QR code or entering a setup key. The application uses that secret and a time interval or event counter to generate short-lived codes. The service independently calculates or checks the expected code. The code should only be entered into the genuine service during a sign-in you initiated."
      },
      {
        "type": "bullet-list",
        "title": "What to know about authenticator apps",
        "items": [
          "They reduce dependence on SMS delivery and the mobile number's messaging route.",
          "The authenticator is linked to the account during enrolment; the setup QR code or secret must be protected.",
          "A generated code can still be phished or relayed by an attacker in real time.",
          "Losing or replacing the phone can create access problems if no secure recovery method exists.",
          "Cloud backup or synchronisation features should be reviewed carefully and protected with strong account security.",
          "The device running the authenticator should have a screen lock, current software and restricted access."
        ]
      },
      {
        "type": "steps",
        "title": "Set up an authenticator application safely",
        "items": [
          "Open the genuine service's security settings through its official application or known website.",
          "Choose the authenticator-app option and follow the service's enrolment instructions.",
          "Install the authenticator from a trusted app store and verify the app publisher.",
          "Scan the QR code or enter the setup key only into the authenticator you selected; never send it to another person.",
          "Enter the generated code into the genuine service to complete enrolment.",
          "Save the service's recovery codes in a separate protected location and confirm how to replace a lost device.",
          "Remove old or unrecognised authenticator registrations from the account's security settings."
        ]
      },
      {
        "type": "heading",
        "text": "Hardware security keys"
      },
      {
        "type": "paragraph",
        "text": "A hardware security key is a physical authenticator that performs a cryptographic operation when a user signs in to a supported service. Depending on the key and service, it may connect through USB, NFC or another supported interface. Modern FIDO2 and WebAuthn security keys use public-key cryptography: the service stores a public key, while the private key remains protected by the authenticator. During sign-in, the key produces a response to a challenge from the service."
      },
      {
        "type": "paragraph",
        "text": "Because the authentication is bound to the genuine website origin, a correctly implemented security-key sign-in is strongly resistant to ordinary phishing pages. A fake website cannot simply ask the key to authenticate as the real website. Some keys require a touch, PIN or biometric user verification, depending on the model and service. Keep the key physically secure and enrol a backup key where the service supports it."
      },
      {
        "type": "bullet-list",
        "title": "Security key strengths and responsibilities",
        "items": [
          "Provides cryptographic proof rather than relying on a code that can be copied and replayed.",
          "Offers strong resistance to common phishing attacks when the service uses the relevant standards correctly.",
          "Requires a compatible device or connection method and a service that supports security keys.",
          "Can be lost, damaged or unavailable, so recovery planning is essential.",
          "Should be registered only through the genuine service and stored where unauthorised people cannot access it.",
          "A backup key should be enrolled and stored securely if the service allows multiple keys."
        ]
      },
      {
        "type": "heading",
        "text": "Passkeys and the difference from a code"
      },
      {
        "type": "paragraph",
        "text": "A passkey is a phishing-resistant cryptographic credential that can be stored on a phone, computer, password manager or hardware security key. It uses a public-private key pair. The service keeps the public key, while the private key remains protected by the authenticator. A user may unlock the passkey with a fingerprint, face recognition or device PIN. The biometric or PIN generally unlocks the credential locally; it is not sent to the service as the password."
      },
      {
        "type": "paragraph",
        "text": "Passkeys are not the same as a six-digit one-time code. They do not require the user to copy a secret into a sign-in page, and their cryptographic operation is associated with the genuine service. Their availability and synchronisation behaviour depend on the platform and service. Users should understand how passkeys are backed up, synced or recovered and protect the account that manages them."
      },
      {
        "type": "heading",
        "text": "Compare methods before choosing"
      },
      {
        "type": "bullet-list",
        "title": "A practical comparison",
        "items": [
          "SMS code: easy to adopt and broadly supported, but exposed to phone-number takeover, message access and code phishing.",
          "Authenticator application: reduces dependence on SMS and works without mobile coverage after enrolment, but the code can still be phished and the device needs secure recovery.",
          "Hardware security key: strong phishing resistance through cryptographic challenge-response, but requires a compatible key, service support and a safe backup plan.",
          "Passkey: strong phishing resistance and convenient device-based sign-in, but users must protect the device, passkey synchronisation account and recovery route."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Prefer phishing-resistant authentication where practical",
        "body": "For high-impact accounts, use passkeys or hardware security keys where the genuine service supports them and you can manage recovery securely. If they are unavailable, an authenticator application is often a stronger choice than SMS, but every method still requires careful handling."
      },
      {
        "type": "heading",
        "text": "Protect the enrolment and recovery process"
      },
      {
        "type": "paragraph",
        "text": "Attackers may target the moment an authenticator is enrolled or replaced. A fraudulent support agent may ask you to scan a QR code, install an application, disclose a setup key or register a device they control. Only enrol an authenticator while signed in through the genuine service and while you are deliberately making the change. If you receive an unexpected notification that a new authenticator has been registered, treat it as a possible account-security incident."
      },
      {
        "type": "steps",
        "title": "A safe authenticator lifecycle",
        "items": [
          "Register authenticators only from the account's official security settings.",
          "Do not share QR codes, setup keys, recovery codes or one-time codes.",
          "Keep the device, application or physical key under your control.",
          "Register a secure backup method if the service supports one.",
          "Review enrolled authenticators and remove devices you no longer use.",
          "When a device or key is lost, use the official process to revoke it and register a replacement.",
          "After an unexpected enrolment or replacement alert, secure the account from a trusted device and review active sessions."
        ]
      },
      {
        "type": "scenario",
        "title": "A fake support agent attempts to enrol an authenticator",
        "setting": "A small business administrator in Port Harcourt receives a call after trying to access a company email account.",
        "situation": "The caller claims the account's verification method is outdated and says the administrator must install a new authenticator application and scan a QR code sent through WhatsApp. The caller promises that this will prevent the account from being blocked.",
        "evidence": [
          "The contact is unsolicited and creates pressure by threatening account interruption.",
          "The caller wants the administrator to use a QR code delivered through an unofficial channel.",
          "The requested action would register an authenticator that may be controlled by the caller.",
          "The administrator can inspect and change authentication methods through the genuine account security settings."
        ],
        "decision": "Should the administrator install the application and scan the caller's QR code to keep the account active?",
        "consequence": "If the QR code contains an enrolment secret controlled by the attacker, the attacker may gain the ability to generate valid codes for the account. The administrator could unknowingly add an unauthorised authentication method and make account takeover easier.",
        "response": "The administrator should end the call and not scan the QR code or disclose any code. They should access the email account through the official application or a known address, inspect registered authentication methods and active sessions, and remove anything unfamiliar. The organisation's verified IT or security contact should be informed. If the account may already be compromised, reset credentials and revoke sessions from a trusted device."
      },
      {
        "type": "heading",
        "text": "When a method is unavailable or compromised"
      },
      {
        "type": "paragraph",
        "text": "If an SMS code does not arrive, do not respond to unsolicited offers to help. Check the service's official guidance and confirm that the registered number is still under your control. If an authenticator phone is lost, use a protected backup method or the service's official recovery process. If a security key is missing, revoke it from the account when possible and use a separately enrolled backup. If you suspect that an authenticator secret or recovery code has been disclosed, replace the affected method and review account activity."
      },
      {
        "type": "professional-insight",
        "title": "Authenticator selection should reflect risk and recoverability",
        "body": "Security practitioners assess the assurance provided by an authenticator, its phishing resistance, device and key custody, enrolment controls, recovery dependencies and user-operational constraints. High-impact identities should use phishing-resistant authenticators where feasible, with controlled enrolment and tested recovery. Organisations should not treat SMS, authenticator codes, push approvals and cryptographic security keys as interchangeable simply because each adds a sign-in step."
      },
      {
        "type": "practical-action",
        "title": "Review your authentication methods",
        "items": [
          "Open the security settings of your primary email and financial accounts through their official channels.",
          "Record which MFA methods are currently enabled without recording or sharing the secrets themselves.",
          "Check whether passkeys or hardware security keys are supported for important accounts.",
          "If using an authenticator application, confirm that you have a secure recovery route before changing phones.",
          "Check that your registered phone number is still under your control and protected against unauthorised SIM replacement.",
          "Review registered keys, phones and authenticator devices; remove anything unfamiliar or obsolete.",
          "Store recovery codes separately in a protected location.",
          "Never scan an enrolment QR code or enter a setup key because an unexpected caller or message instructs you to do so."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Choose carefully and protect the authenticator",
        "body": "SMS codes, authenticator apps, security keys and passkeys work differently and offer different levels of protection. Prefer phishing-resistant methods where practical, secure every enrolment and plan for recovery before a device is lost. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M04-L03-Q01",
        "prompt": "Which is an important limitation of SMS-based authentication codes?",
        "options": [
          "They can never be intercepted or disclosed",
          "They depend on control of the registered phone number and can be exposed through SIM-swap fraud or social engineering",
          "They are always phishing-resistant",
          "They do not require a phone number"
        ],
        "correctOption": 1,
        "explanation": "SMS codes depend on control of the registered number and can be exposed through SIM swap, message access or social engineering. Treat them as confidential secrets."
      },
      {
        "id": "CT-A02-M04-L03-Q02",
        "prompt": "What should you protect when enrolling an authenticator application?",
        "options": [
          "The QR code or setup key used to establish the authenticator",
          "Only the colour and name of the application icon",
          "A screenshot of the setup QR code shared with colleagues",
          "The code sent by an unknown caller"
        ],
        "correctOption": 0,
        "explanation": "The QR code or setup key contains the secret used to generate valid authenticator codes. It must be handled privately and never shared."
      },
      {
        "id": "CT-A02-M04-L03-Q03",
        "prompt": "Why are hardware security keys and passkeys strongly resistant to ordinary phishing?",
        "options": [
          "They send the same reusable password to every website",
          "They require users to share a code with support staff",
          "Their cryptographic authentication is associated with the genuine service rather than a copied sign-in page",
          "They work only when the user disables device security"
        ],
        "correctOption": 2,
        "explanation": "Passkeys and FIDO security keys use cryptographic authentication bound to the service's origin, preventing ordinary fake pages from simply collecting a reusable code or password."
      },
      {
        "id": "CT-A02-M04-L03-Q04",
        "prompt": "A caller sends you a QR code and asks you to scan it to register a new authenticator. What is the safest response?",
        "options": [
          "Scan it immediately because QR codes are safe",
          "Send the resulting code to the caller",
          "Install any authenticator application the caller recommends",
          "Refuse, then inspect authentication settings through the genuine service"
        ],
        "correctOption": 3,
        "explanation": "An enrolment QR code may contain a secret that allows an attacker to generate valid codes. Register authenticators only through the genuine service's official security settings."
      }
    ]
  }
};
