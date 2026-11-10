import type { AcademyLessonContentRecord } from "./lesson-content";

export const PASSWORD_SECURITY_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A02-M03-L01": {
    "lessonId": "CT-A02-M03-L01",
    "version": "1.0",
    "estimatedMinutes": 18,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A password is often the first barrier protecting an email account, social media profile, bank service, work system or online wallet. If someone obtains it, they may read private information, impersonate you, reset access to other accounts or attempt financial fraud. Understanding password security means more than choosing a complicated word. It means creating unique credentials, protecting them from disclosure and using secure methods to store and recover them."
      },
      {
        "type": "heading",
        "text": "What a password does"
      },
      {
        "type": "paragraph",
        "text": "When you sign in, a service checks the credential you provide against the authentication information it holds. A password is intended to demonstrate that you know a secret associated with the account. It does not prove that every person using the account is trustworthy, and it cannot protect an account if the password is stolen, reused elsewhere or entered into a fake sign-in page. Password security is therefore one part of a wider account-protection process."
      },
      {
        "type": "bullet-list",
        "title": "Accounts that deserve strong protection",
        "items": [
          "Your primary email account, because it may be used to reset access to many other services.",
          "Banking and payment accounts that can expose money or financial information.",
          "Social media and messaging accounts that criminals may use to impersonate you or contact your friends.",
          "Work, school and business accounts that may contain confidential records or privileged access.",
          "Cloud storage and device accounts that hold photos, documents, backups and recovery options.",
          "Cryptocurrency exchange and wallet-related accounts, especially services that can control access to digital assets."
        ]
      },
      {
        "type": "heading",
        "text": "How passwords become exposed"
      },
      {
        "type": "paragraph",
        "text": "Passwords can be exposed in several ways. A person may be tricked into entering one on a phishing page, reuse a password that was leaked from another service, install malware that captures keystrokes, share it with someone pretending to provide support or store it in an unsafe note. Attackers may also guess weak passwords using common words, personal details or previously exposed credentials. A password can be strong in isolation and still become unsafe if it is disclosed or reused."
      },
      {
        "type": "bullet-list",
        "title": "Common password weaknesses",
        "items": [
          "Short or predictable passwords based on names, birthdays, phone numbers, football clubs or familiar phrases.",
          "The same password used across email, social media, shopping and financial accounts.",
          "Small variations of one password, such as adding a different number or symbol for each website.",
          "Passwords shared through chats, email or phone calls.",
          "Passwords saved in public or shared documents, unprotected notes or browser profiles on shared devices.",
          "Credentials entered after following an unexpected sign-in link in a message."
        ]
      },
      {
        "type": "heading",
        "text": "Understand password strength"
      },
      {
        "type": "paragraph",
        "text": "Password strength is influenced by length, unpredictability and whether the password has already been exposed. Longer passwords or passphrases made from several unrelated words can be easier to remember and harder to guess than short, predictable combinations. Adding a symbol to a common word does not automatically make it secure. Avoid information that people can discover from your social media profiles or public records. A password should be difficult for others to predict and different for every important account."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Uniqueness matters as much as complexity",
        "body": "If one service is breached and you reuse that password elsewhere, an attacker may try the exposed credential on your other accounts. A unique password limits the damage from a single service's compromise."
      },
      {
        "type": "heading",
        "text": "Password security is a lifecycle"
      },
      {
        "type": "paragraph",
        "text": "A secure password must be created carefully, stored safely, entered only into the genuine service and changed promptly if it is exposed. It should not be shared with support agents, colleagues or friends. Where a service supports multi-factor authentication, enable it as an additional layer. Passwords should be changed when there is evidence of compromise, exposure or unauthorised access; changing them frequently without a reason can encourage predictable patterns."
      },
      {
        "type": "scenario",
        "title": "One password across several accounts",
        "setting": "A small business owner in Ugep uses the same password for a personal email account, a social media page and an online business service.",
        "situation": "The owner receives an alert that an unrelated shopping website used years ago has suffered a data breach. The owner remembers that the password used on that website is the same one used for the business email. A message then arrives asking the owner to sign in through a link to check whether the business page is affected.",
        "evidence": [
          "The same password was reused on multiple services.",
          "A third-party service has reported a possible exposure.",
          "The new sign-in link arrived unexpectedly and has not been verified.",
          "The business email account may be used to reset access to other services."
        ],
        "decision": "What should the owner do first to reduce the risk without following the suspicious link?",
        "consequence": "An attacker may try the exposed password on the business email and other accounts. If the email account is compromised, it may be used to reset passwords or impersonate the business.",
        "response": "Do not use the unexpected link. Access the email provider directly through its official app or a known website address. Change the reused password to a new, unique one, enable multi-factor authentication if available, review active sessions and recovery details, and check for suspicious activity. Replace the reused password on every other account where it was used, using a different password for each."
      },
      {
        "type": "heading",
        "text": "Choose a safe way to manage passwords"
      },
      {
        "type": "paragraph",
        "text": "Remembering a different strong password for every service can be difficult. A reputable password manager can generate and store unique passwords in an encrypted vault protected by a strong master password and, ideally, multi-factor authentication. Use the manager's genuine application or browser extension and protect access to the vault. If you cannot use a password manager, avoid storing passwords in plain text or sharing them through messaging apps. Follow the service's supported security guidance and protect any recovery method for your password vault."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not send passwords to people who contact you",
        "body": "A genuine support agent should not need you to reveal your password, PIN or one-time code. If someone asks you to send a password through WhatsApp, email, SMS or a phone call, stop and contact the service through its official channel."
      },
      {
        "type": "professional-insight",
        "title": "Password security reduces credential-based attack risk",
        "body": "In organisational security, passwords are one control within identity and access management. Defenders reduce risk through unique credentials, multi-factor authentication, secure storage, password screening, access monitoring and prompt response to credential exposure. Strong password practices are important, but they do not replace least privilege, secure recovery processes or monitoring for suspicious sign-ins."
      },
      {
        "type": "practical-action",
        "title": "Complete a basic password-security review",
        "items": [
          "Identify your most important accounts, starting with your primary email and financial services.",
          "Replace weak or reused passwords with unique, unpredictable credentials.",
          "Use a reputable password manager where appropriate and protect its master password and recovery options.",
          "Enable multi-factor authentication on important accounts.",
          "Never share passwords, PINs, OTPs or recovery codes with someone who contacts you unexpectedly.",
          "Access sign-in pages through official apps, bookmarks or addresses you type yourself rather than unexpected message links.",
          "Review account sessions and recovery details after any suspected password exposure.",
          "Change passwords promptly when there is evidence that they have been compromised."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Protect the secret that protects your accounts",
        "body": "Use a unique, unpredictable password for every important account. Store it safely, enter it only into the genuine service and add multi-factor authentication where available. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M03-L01-Q01",
        "prompt": "Why is reusing one password across several accounts dangerous?",
        "options": [
          "It makes passwords easier to remember, so it is always safer",
          "A password exposed by one service may be tried against your other accounts",
          "It prevents attackers from identifying your email address",
          "It automatically enables multi-factor authentication"
        ],
        "correctOption": 1,
        "explanation": "Attackers may use credentials exposed in one breach to attempt access to other services. Unique passwords help contain the impact of a single exposure."
      },
      {
        "id": "CT-A02-M03-L01-Q02",
        "prompt": "Which password is generally the safest approach?",
        "options": [
          "Your first name followed by your birth year",
          "A short common word with an exclamation mark",
          "A unique, long and unpredictable password or passphrase not used on another account",
          "The same password you use for your primary email"
        ],
        "correctOption": 2,
        "explanation": "Length, unpredictability and uniqueness help make a password more resistant to guessing and credential reuse attacks."
      },
      {
        "id": "CT-A02-M03-L01-Q03",
        "prompt": "You learn that a website where you reused your email password has suffered a breach. What should you do?",
        "options": [
          "Wait until someone signs in before acting",
          "Click the link in an unexpected warning message",
          "Change only the breached website password and keep the reused password elsewhere",
          "Access your email provider independently, replace the exposed password and change it anywhere else it was reused"
        ],
        "correctOption": 3,
        "explanation": "Treat the reused credential as exposed. Use a trusted route to secure the email account and replace the password on every other account where it was used."
      },
      {
        "id": "CT-A02-M03-L01-Q04",
        "prompt": "What is a password manager designed to help you do?",
        "options": [
          "Generate and securely store unique passwords for different accounts",
          "Send your passwords to customer support when requested",
          "Guarantee that phishing websites cannot exist",
          "Replace every other account-security control"
        ],
        "correctOption": 0,
        "explanation": "A reputable password manager helps create and store unique credentials. It should itself be protected with a strong master password and additional security where available."
      }
    ]
  }
};
