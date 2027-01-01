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
  },
  "CT-A02-M03-L02": {
    "lessonId": "CT-A02-M03-L02",
    "version": "1.0",
    "estimatedMinutes": 19,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A strong password should be difficult for another person or a computer to guess, and it should not be used on another account. The safest approach is to create a long, unpredictable credential that does not depend on information people can find about you. This lesson shows how to build strong passwords and passphrases, avoid predictable patterns and create a different credential for each important service."
      },
      {
        "type": "heading",
        "text": "Start with length and unpredictability"
      },
      {
        "type": "paragraph",
        "text": "Password length increases the number of possible combinations an attacker must consider. Unpredictability matters too: a long password made from a name, birthday or familiar quotation may still be guessed if the information is known or commonly used. Avoid predictable substitutions such as replacing the letter 'a' with '@' in a common word. Attackers use dictionaries and lists of common patterns, not just simple trial and error."
      },
      {
        "type": "bullet-list",
        "title": "Avoid these predictable choices",
        "items": [
          "Your name, nickname, spouse's name, child's name or date of birth.",
          "Phone numbers, house or street names, school names or other details visible on social media.",
          "Common sequences such as 123456, qwerty, password or repeated characters.",
          "A familiar word followed by the current year or a simple symbol.",
          "Football club names, favourite musicians, popular slogans or local expressions that others may associate with you.",
          "The same base password with a different final digit for each website."
        ]
      },
      {
        "type": "heading",
        "text": "Use a long passphrase"
      },
      {
        "type": "paragraph",
        "text": "A passphrase is a password made from multiple words. A strong passphrase uses several unrelated words chosen unpredictably, with enough length to resist guessing. It should not be a famous quotation, song lyric, proverb or sentence about your personal life. A password manager can generate and store long random passwords, which is often more practical than memorising many credentials. Where you must remember a password, a unique passphrase can be easier to recall than a short string of complicated characters."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Length is useful when the words are unpredictable",
        "body": "A long phrase made from unrelated words is generally stronger than a short, predictable password with a symbol added. Do not use the examples in this lesson as your actual passwords."
      },
      {
        "type": "heading",
        "text": "Make every account password unique"
      },
      {
        "type": "paragraph",
        "text": "Do not reuse a password across services, even if one account seems unimportant. A weakly protected forum, shopping site or old application can become the starting point for attempts against your primary email, social media or financial accounts. Attackers may use automated tools to test exposed credentials on other popular services. Unique passwords prevent one exposed credential from automatically opening several doors."
      },
      {
        "type": "steps",
        "title": "A practical method for creating a strong password",
        "items": [
          "Choose the account and decide whether a password manager can generate and store its credential.",
          "If creating a memorable passphrase, choose several unrelated words that are not connected to your public identity.",
          "Make the credential long enough to meet the service's requirements; use the manager's random generator when possible.",
          "Do not base it on personal details, common phrases, predictable sequences or simple variations of an older password.",
          "Create a different password for every account, especially email, banking, work and social media.",
          "Save it only in a trusted password manager or another secure storage method supported by the service.",
          "Enable multi-factor authentication where available and keep recovery methods secure."
        ]
      },
      {
        "type": "heading",
        "text": "Understand password rules and password checks"
      },
      {
        "type": "paragraph",
        "text": "Some services require a mixture of uppercase letters, lowercase letters, numbers or symbols. Follow the service's requirements, but do not confuse meeting a composition rule with being secure. A password such as a common word followed by '123!' may satisfy several character categories while remaining predictable. If a service offers a password-strength indicator, treat it as guidance rather than a guarantee. Never paste a real password into an unfamiliar website to test its strength."
      },
      {
        "type": "scenario",
        "title": "The familiar password pattern",
        "setting": "A university student in Calabar has separate accounts for email, social media, an online learning portal and a shopping application.",
        "situation": "The student uses the same base password on every service, changing only the final number. The password includes a favourite football club and birth year. A friend points out that both details appear publicly on the student's social media profile.",
        "evidence": [
          "The password is reused across several services.",
          "The final digit changes, but the underlying pattern remains predictable.",
          "The password is based on personal interests and information visible online.",
          "The accounts include email, which may be used to reset access to other services."
        ],
        "decision": "How should the student replace this password pattern?",
        "consequence": "If one service exposes the credential, attackers may predict the variations and attempt access to the other accounts. Public personal details make guessing easier.",
        "response": "Create a unique, unpredictable password for each service, preferably using a reputable password manager. Secure the primary email account first, enable multi-factor authentication, and review its active sessions and recovery details. Do not simply change the last digit or add another symbol to the old pattern."
      },
      {
        "type": "heading",
        "text": "Generate and store credentials safely"
      },
      {
        "type": "paragraph",
        "text": "A reputable password manager can generate a long random password for each account and store it in an encrypted vault. Protect the vault with a strong, unique master password and multi-factor authentication where supported. Use the genuine application or browser extension obtained from the provider's official source. Keep recovery information secure and understand how the manager handles account recovery. Do not store an unprotected list of passwords in a shared spreadsheet, chat, email draft or public document."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not share the password you just created",
        "body": "A password is a secret credential. Do not send it to a friend, colleague, recruiter or support agent. If someone needs access to a shared service, use the service's own user invitation and permission features rather than sharing your personal sign-in."
      },
      {
        "type": "heading",
        "text": "Password changes: when and how"
      },
      {
        "type": "paragraph",
        "text": "Change a password immediately when you know or reasonably suspect that it has been exposed, reused in a breach, disclosed to another person or entered into a fake sign-in page. Also follow a service's incident instructions after suspicious access. Routine forced changes without evidence of compromise can encourage people to make small predictable variations. When changing a password, create a genuinely new credential, update it through the genuine service and review account sessions and recovery settings."
      },
      {
        "type": "professional-insight",
        "title": "Strong credentials are designed, not improvised",
        "body": "Security teams reduce password risk by enforcing unique credentials, supporting password managers, screening against known compromised passwords, enabling multi-factor authentication and monitoring suspicious authentication activity. Password length and unpredictability are important, but the surrounding controls—secure storage, recovery, session management and user education—determine how well the credential is protected in practice."
      },
      {
        "type": "practical-action",
        "title": "Create a strong-password plan",
        "items": [
          "Start with your primary email account and financial accounts.",
          "Replace passwords based on names, dates, phone numbers or public personal details.",
          "Stop reusing the same password or small variations across services.",
          "Use a reputable password manager to generate and store long random passwords where possible.",
          "For a memorable passphrase, use several unrelated words chosen unpredictably; do not use a famous quotation or personal sentence.",
          "Enable multi-factor authentication on important accounts.",
          "Never share passwords or enter them through unexpected message links.",
          "Review and update any account that used a credential known to be exposed."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Make guessing difficult and reuse impossible",
        "body": "Build long, unpredictable passwords and use a different one for every account. Store them securely and add multi-factor authentication. A strong password is not a personal detail with a symbol attached; it is a carefully protected secret."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M03-L02-Q01",
        "prompt": "Which password approach is generally strongest?",
        "options": [
          "Your name followed by your birth year and an exclamation mark",
          "A long, unpredictable passphrase made from several unrelated words and used only for one account",
          "A popular football club followed by 123",
          "The same password with a different final digit on each website"
        ],
        "correctOption": 1,
        "explanation": "A long, unpredictable and unique passphrase is harder to guess than personal details, common sequences or small variations of a reused password."
      },
      {
        "id": "CT-A02-M03-L02-Q02",
        "prompt": "Why is changing only the last digit of a password for each website unsafe?",
        "options": [
          "It makes the password too long",
          "It prevents password managers from working",
          "Attackers who learn one password may predict the variations used on other accounts",
          "It automatically disables account recovery"
        ],
        "correctOption": 2,
        "explanation": "Small predictable variations do not provide meaningful uniqueness. Use a genuinely different password for every service."
      },
      {
        "id": "CT-A02-M03-L02-Q03",
        "prompt": "Which information should you avoid using as the basis for a password?",
        "options": [
          "Several unrelated words selected unpredictably",
          "A random password generated by a trusted password manager",
          "A long unique credential stored in an encrypted vault",
          "Your birthday, phone number or details visible on your social media profile"
        ],
        "correctOption": 3,
        "explanation": "Personal information can be discovered or guessed. Do not base passwords on details associated with you or publicly available."
      },
      {
        "id": "CT-A02-M03-L02-Q04",
        "prompt": "When is it important to change a password?",
        "options": [
          "When it is known or suspected to be exposed, compromised or disclosed",
          "Every day, even when there is no security reason",
          "Whenever a friend changes theirs",
          "Only when a website sends an unexpected link"
        ],
        "correctOption": 0,
        "explanation": "Change credentials promptly when there is evidence or reasonable suspicion of exposure, and follow the service's incident guidance. Avoid predictable routine changes without a reason."
      }
    ]
  },
  "CT-A02-M03-L03": {
    "lessonId": "CT-A02-M03-L03",
    "version": "1.0",
    "estimatedMinutes": 20,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Password reuse turns one compromised account into a possible route to many others. Attackers know that people often use the same password—or a small variation—on email, social media, shopping, work and financial services. This lesson explains how credential stuffing works, why reused passwords create a chain reaction, and how to break that chain before an incident spreads."
      },
      {
        "type": "heading",
        "text": "How one exposed password becomes many account attempts"
      },
      {
        "type": "paragraph",
        "text": "A service may suffer a data breach, or a criminal may obtain passwords through phishing, malware or a fake sign-in page. Stolen username-and-password pairs can then be tested automatically against other websites and applications. This technique is known as credential stuffing. It relies on password reuse: the attacker is not necessarily guessing a new password but trying a credential that worked somewhere else."
      },
      {
        "type": "steps",
        "title": "The credential-stuffing chain",
        "items": [
          "A password is exposed through a breach, phishing, malware or another compromise.",
          "The attacker obtains a username and password pair, sometimes alongside an email address or phone number.",
          "Automated tools test that pair against other popular services.",
          "If the same password is reused, another account may be accessed without the attacker needing to guess a different password.",
          "The attacker may change recovery details, steal information, send fraudulent messages or attempt to reach additional accounts."
        ]
      },
      {
        "type": "heading",
        "text": "Password spraying is a different attack pattern"
      },
      {
        "type": "paragraph",
        "text": "Credential stuffing uses a known username-and-password pair exposed elsewhere and tests it against other services. Password spraying starts with one or a small set of commonly used passwords and tries them against many different accounts, often limiting attempts per account to reduce the chance of triggering lockouts. It can target weak, default or predictable credentials even when the person has not reused a password from another site. Unique passwords reduce credential-stuffing risk, while strong unpredictable passwords and multi-factor authentication also help defend against password spraying."
      },
      {
        "type": "bullet-list",
        "title": "The difference at a glance",
        "items": [
          "Credential stuffing: reuse of a known exposed password against other services.",
          "Password spraying: a small set of common passwords tried against many accounts.",
          "Brute-force guessing: repeated password guesses directed at an account or a limited set of accounts."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "One password can create several points of failure",
        "body": "A password reused on a low-profile website may also unlock an important account if the same credential is used there. The apparent importance of the original website does not limit the damage."
      },
      {
        "type": "heading",
        "text": "Why small variations are not enough"
      },
      {
        "type": "paragraph",
        "text": "Changing only the final number, adding a symbol or switching the first letter to uppercase does not reliably protect accounts. Attackers use predictable password patterns and variations when testing exposed credentials. If one password is 'ClubName2025!' and another is the same base with '2026!', the relationship may be easy to anticipate. Every account needs a genuinely distinct password, not a predictable variation of a shared template."
      },
      {
        "type": "bullet-list",
        "title": "Common reuse patterns to stop",
        "items": [
          "Using one password for email, social media and online shopping.",
          "Using the same password for a personal and a work account.",
          "Changing only the final digit or year for each new website.",
          "Reusing an old password after changing a username or email address.",
          "Sharing one household password across several people's accounts.",
          "Using a password from an old, forgotten website on a new financial or business service."
        ]
      },
      {
        "type": "heading",
        "text": "Protect the accounts that can unlock others"
      },
      {
        "type": "paragraph",
        "text": "Your primary email account deserves particular attention. It may receive password-reset links and security alerts for other services. If an attacker controls that inbox, they may be able to reset access to accounts connected to it. Secure your email with a unique, strong password, multi-factor authentication, current recovery details and regular session reviews. Apply the same care to your mobile network account and other services used for account recovery."
      },
      {
        "type": "scenario",
        "title": "A shopping-site breach reaches a business account",
        "setting": "A small business owner in Ugep uses one familiar password for an online shopping account, business email and a social media page used to communicate with customers.",
        "situation": "The shopping service later reports that customer credentials may have been exposed. The owner ignores the notice because the shopping account contains no payment card. A few days later, the owner receives an alert about an unfamiliar sign-in to the business email account.",
        "evidence": [
          "The same password was used on three separate services.",
          "The shopping account's exposure may give an attacker a credential to test elsewhere.",
          "The business email account can be used to reset access to other services.",
          "An unfamiliar sign-in alert suggests the risk may already have moved beyond the original website."
        ],
        "decision": "What should the owner do first?",
        "consequence": "If the owner delays, an attacker may use the email account to reset other passwords, impersonate the business or contact customers with fraudulent payment instructions.",
        "response": "From a trusted device, secure the email account first using a new unique password, revoke unfamiliar sessions and enable multi-factor authentication. Then change the reused password everywhere it was used, using a different credential for each service. Review recovery details, forwarding rules and recent account activity. Follow the affected service's official breach guidance and warn customers if business communications may have been compromised."
      },
      {
        "type": "heading",
        "text": "A password breach is not proof that every account was accessed"
      },
      {
        "type": "paragraph",
        "text": "A breach notification means information may have been exposed; it does not automatically prove that an attacker successfully entered every account where the password was reused. However, reuse creates a real opportunity for further attempts. Respond promptly, check account activity and use the official service's security guidance. Avoid panic-driven actions such as clicking links in unexpected breach messages or calling phone numbers supplied in those messages."
      },
      {
        "type": "heading",
        "text": "Break the chain systematically"
      },
      {
        "type": "steps",
        "title": "A safe password-reuse recovery plan",
        "items": [
          "Use a trusted device and reach the service through its official app, saved bookmark or address typed manually.",
          "Secure your primary email account first if its password was reused or it may be affected.",
          "Change every account that used the exposed password; give each account a unique credential.",
          "Use a reputable password manager to generate and store distinct random passwords.",
          "Enable multi-factor authentication, prioritising email, financial, work and social media accounts.",
          "Review active sessions, recent sign-ins, recovery email addresses, phone numbers and forwarding rules.",
          "Check for unauthorised messages, transactions, profile changes or password-reset requests.",
          "If you cannot access an account, use the service's official account-recovery process and contact its verified support channel."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Prioritise by account impact",
        "body": "Secure accounts that can unlock or influence other accounts—especially primary email, mobile network access, financial services and work identity. Then work through every service where the exposed password was reused."
      },
      {
        "type": "heading",
        "text": "Do not create a new security problem while recovering"
      },
      {
        "type": "paragraph",
        "text": "Never send passwords or one-time codes to someone claiming to help with recovery. Do not install remote-access software at the request of an unexpected caller. Avoid password-reset links from unsolicited messages; navigate to the service independently. If money or business accounts may be affected, contact the relevant bank or provider through a verified channel and preserve suspicious messages and alerts as evidence."
      },
      {
        "type": "professional-insight",
        "title": "Unique credentials reduce the blast radius",
        "body": "Security teams treat credential reuse as a systemic risk because one breach can produce authentication attempts against many services. Unique passwords compartmentalise that risk. Multi-factor authentication, breached-password screening, rate limiting, bot detection, session controls and anomaly monitoring provide additional layers, but none makes password reuse a sound practice."
      },
      {
        "type": "practical-action",
        "title": "Audit your password reuse",
        "items": [
          "List your important accounts without writing their passwords in the list.",
          "Identify any accounts that share a password or predictable password pattern.",
          "Secure your primary email account with a unique password and multi-factor authentication.",
          "Replace reused credentials on banking, business, work, social media and shopping accounts.",
          "Use a password manager to create a different random password for each service.",
          "Review active sessions and recovery details on your most important accounts.",
          "Treat breach alerts as a prompt to verify through the service's official channel."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Do not let one breach become many",
        "body": "A unique password for every account prevents a password exposed in one place from automatically becoming a key to another. Protect your email first, replace reused credentials and add multi-factor authentication."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M03-L03-Q01",
        "prompt": "What is credential stuffing?",
        "options": [
          "Trying a stolen username-and-password pair on other services, often automatically",
          "Creating a new password for every account",
          "Sending a password-reset email to yourself",
          "Encrypting a password manager vault"
        ],
        "correctOption": 0,
        "explanation": "Credential stuffing uses credentials exposed elsewhere and tests them against other services, exploiting password reuse."
      },
      {
        "id": "CT-A02-M03-L03-Q02",
        "prompt": "Why is changing only the last digit of a reused password unsafe?",
        "options": [
          "It makes all accounts impossible to recover",
          "Attackers can anticipate common variations and test them",
          "It automatically shares the password with contacts",
          "It disables multi-factor authentication"
        ],
        "correctOption": 1,
        "explanation": "Predictable variations remain related to the original password. Every account needs a genuinely unique credential."
      },
      {
        "id": "CT-A02-M03-L03-Q03",
        "prompt": "Why should a primary email account receive special protection?",
        "options": [
          "It never receives suspicious messages",
          "It cannot be used to reset other accounts",
          "It may receive password-reset links and security alerts for other services",
          "It is always safer than a bank account"
        ],
        "correctOption": 2,
        "explanation": "Control of a primary email inbox may allow an attacker to reset passwords or intercept important account communications."
      },
      {
        "id": "CT-A02-M03-L03-Q04",
        "prompt": "You learn that a password you reused on several services may have been exposed. What is the safest response?",
        "options": [
          "Wait until every service confirms an attack",
          "Change only the password on the original website",
          "Keep the same password but add a symbol",
          "Use a trusted device to secure key accounts, replace every reused password with a unique one, and review sessions"
        ],
        "correctOption": 3,
        "explanation": "Secure key accounts, replace the exposed credential everywhere it was reused, enable MFA and review account activity and recovery settings."
      },
      {
        "id": "CT-A02-M03-L03-Q05",
        "prompt": "Which statement correctly distinguishes password spraying from credential stuffing?",
        "options": [
          "Password spraying tests a leaked username-and-password pair against other services",
          "Password spraying tries one or a few common passwords against many accounts",
          "Password spraying means storing passwords in a manager",
          "Password spraying is the same as changing a password after a breach"
        ],
        "correctOption": 1,
        "explanation": "Credential stuffing reuses a known exposed credential pair across services. Password spraying tries a small set of common passwords against many accounts, often limiting attempts per account to avoid lockouts."
      }
    ]
  },

  "CT-A02-M03-L04": {
    "lessonId": "CT-A02-M03-L04",
    "version": "1.0",
    "estimatedMinutes": 20,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Using a different strong password for every account is one of the most effective ways to limit the damage caused by a breach. The challenge is remembering and managing all those credentials safely. A reputable password manager can generate, store and fill unique passwords, but the vault itself becomes an important security asset. This lesson explains how password managers work, how to choose and configure one safely, and how to protect the information stored inside it."
      },
      {
        "type": "heading",
        "text": "What a password manager does"
      },
      {
        "type": "paragraph",
        "text": "A password manager is an application or service designed to generate, store and retrieve account credentials. Many password managers protect saved information in an encrypted vault. Instead of remembering dozens of passwords, you remember one strong master password or use the provider's supported authentication method to unlock the vault. The manager can then help you use a different password for each website or application. Some managers also store secure notes, passkeys and other sensitive information, but you should understand exactly what a product stores before relying on it."
      },
      {
        "type": "bullet-list",
        "title": "Useful password-manager capabilities",
        "items": [
          "Generate long, random passwords that are different for every account.",
          "Store credentials in an encrypted vault rather than an unprotected document or message.",
          "Fill saved credentials on the correct website or application, reducing manual typing.",
          "Synchronise an encrypted vault across approved devices, where the provider supports it.",
          "Identify weak, reused or known-compromised passwords and help you replace them.",
          "Support secure sharing or organisation-level access controls where those features are available."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the vault and its master password"
      },
      {
        "type": "paragraph",
        "text": "The password manager's vault contains credentials that may unlock many of your other accounts. Protecting the vault is therefore especially important. Choose a long, unique and unpredictable master password or passphrase that you do not use anywhere else. Do not base it on your name, birthday, phone number, favourite team or a phrase visible on your social media. Never share it with another person or send it to someone claiming to be support. If the provider offers multi-factor authentication, enable it and protect the recovery method as carefully as the vault itself."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Your vault is a high-value account",
        "body": "A password manager can improve the security of many accounts, but an exposed master password or compromised vault can put numerous credentials at risk. Use a unique master password, enable additional protection and secure the devices that can unlock the vault."
      },
      {
        "type": "heading",
        "text": "Choose a reputable password manager"
      },
      {
        "type": "paragraph",
        "text": "Do not install a password manager simply because an advert, social media post or unsolicited message recommends it. Research the provider independently. Check that the application comes from the provider's genuine website or the official app store, review its security and privacy documentation, understand its recovery model, and look for a clear update and support process. Consider whether it supports the devices and browsers you actually use. No product should be treated as automatically safe because it is popular or has a professional-looking website."
      },
      {
        "type": "steps",
        "title": "A safe way to select and set up a password manager",
        "items": [
          "Identify your needs: the devices, browsers and accounts for which you need password management.",
          "Research established providers independently and review their security, privacy, recovery and update information.",
          "Download the application or browser extension only from the provider's verified website or the official app store.",
          "Create a strong, unique master password or passphrase that is not used for any other account.",
          "Enable multi-factor authentication and configure recovery options you understand and can protect.",
          "Import or add credentials carefully, then replace reused or weak passwords with unique generated passwords.",
          "Secure the devices and user profiles that can unlock the vault, and install updates through trusted channels."
        ]
      },
      {
        "type": "heading",
        "text": "Use autofill carefully"
      },
      {
        "type": "paragraph",
        "text": "Autofill can save time and reduce the need to type passwords, but it must not replace checking the website or application you are using. Before allowing credentials to be filled, confirm that the domain is the genuine one you intended to visit. A fake website may imitate a bank, email provider or shopping service. Do not force the password manager to fill credentials on an unfamiliar or unexpected page, and do not copy a password into a form just because the page displays a familiar logo. If the saved entry does not match the website's genuine domain, stop and investigate."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A password manager cannot make a fake website genuine",
        "body": "Always verify the destination before signing in. Do not ignore a domain mismatch, unexpected redirect or security warning simply because a page looks familiar or asks you to use a saved password."
      },
      {
        "type": "heading",
        "text": "Protect synchronisation, devices and recovery"
      },
      {
        "type": "paragraph",
        "text": "Some password managers synchronise an encrypted vault across phones, tablets and computers. Synchronisation is convenient, but every device with access to the vault becomes part of its security boundary. Protect devices with screen locks, current software and separate user accounts where appropriate. Do not leave an unlocked vault open on a shared or public computer. Sign out of devices you no longer control, review the devices associated with your vault and understand how to recover access if your main phone is lost. Keep recovery codes or emergency access information in a secure place separate from the device they are intended to recover."
      },
      {
        "type": "scenario",
        "title": "A business owner protects shared account access",
        "setting": "A small business owner in Ugep manages a business email account, online shop, social media page and payment-service account. Two trusted staff members need access to some business services.",
        "situation": "The owner has been keeping passwords in a WhatsApp chat and a spreadsheet shared with staff. After hearing about password managers, the owner downloads an application from a link sent by an unfamiliar social media account. The application asks for the owner's email password and master password before showing any security information.",
        "evidence": [
          "The download link came from an account that has not been independently verified.",
          "The application requests highly sensitive credentials before the owner has confirmed who operates it.",
          "Business passwords are stored in a chat and a shared spreadsheet.",
          "Different staff members need different levels of access to business services.",
          "The business email account may be able to reset access to other business accounts."
        ],
        "decision": "What should the owner do before moving business credentials into a password manager?",
        "consequence": "The unfamiliar application may be fraudulent and could collect the owner's existing credentials. Continuing to share passwords informally also makes it difficult to control access when a staff member changes role or leaves the business.",
        "response": "Stop and do not enter any credentials into the unverified application. Research a reputable provider independently and install its genuine application from an official source. Secure the business email account first, replace any credentials already exposed through unsafe storage, and enable multi-factor authentication. Use the password manager's supported sharing or organisation features where appropriate; otherwise create separate staff accounts and grant each person only the access they need. Remove access promptly when a staff member no longer requires it."
      },
      {
        "type": "heading",
        "text": "Understand the limits of password managers"
      },
      {
        "type": "paragraph",
        "text": "A password manager does not prevent every form of account compromise. It cannot guarantee that a device is free from malware, make a phishing page genuine, stop someone from approving a fraudulent login prompt or protect credentials that you deliberately disclose. A weak master password, unsafe recovery process, malicious browser extension or compromised device can undermine the protection it provides. Continue to verify sign-in destinations, keep devices updated, use multi-factor authentication and respond promptly to suspicious account activity."
      },
      {
        "type": "heading",
        "text": "What to do if your password manager may be compromised"
      },
      {
        "type": "paragraph",
        "text": "If you suspect that someone has accessed your vault, use a trusted device and follow the provider's official incident guidance. Secure the master account and its recovery methods, revoke unfamiliar sessions or devices where supported, and contact verified provider support if you cannot regain control. Prioritise changing credentials for your primary email, financial, work and other high-impact accounts, especially if the vault or device may have exposed them. Review sign-in activity and enable or reset multi-factor authentication as appropriate. Do not follow recovery links or disclose a master password or one-time code to someone who contacts you unexpectedly."
      },
      {
        "type": "professional-insight",
        "title": "Password managers support identity and access management",
        "body": "In professional environments, password managers can reduce credential reuse and support controlled access to shared services. Organisations should assess provider security, administrative controls, audit capabilities, recovery procedures, employee offboarding and integration with multi-factor authentication. Shared business access should use individual identities and role-based permissions wherever possible. A password manager is one layer of an identity and access management programme, not a replacement for least privilege, monitoring or incident response."
      },
      {
        "type": "practical-action",
        "title": "Build a secure password-storage routine",
        "items": [
          "Choose a password manager only after independently checking its provider and genuine download source.",
          "Create a long, unique master password or passphrase and never reuse it elsewhere.",
          "Enable multi-factor authentication and secure the account's recovery options.",
          "Move important credentials out of chats, shared spreadsheets and unprotected notes.",
          "Replace reused and weak passwords with unique passwords generated by the manager.",
          "Check website domains before using autofill or entering credentials.",
          "Protect every device that can unlock the vault with a screen lock and current security updates.",
          "Review signed-in devices and revoke access from devices you no longer control.",
          "For business accounts, use individual staff access and approved sharing features instead of circulating one personal password.",
          "Know the provider's official recovery and incident-reporting process before an emergency occurs."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Store passwords securely, not conveniently",
        "body": "Use a reputable password manager to create and protect unique credentials. Secure the vault with a strong master password and multi-factor authentication, protect every device that can open it, and verify websites before using autofill. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M03-L04-Q01",
        "prompt": "What is the main security benefit of using a reputable password manager?",
        "options": [
          "It makes every website safe to visit",
          "It helps generate and securely store unique passwords for different accounts",
          "It removes the need to protect your devices",
          "It allows you to share one password with everyone"
        ],
        "correctOption": 1,
        "explanation": "A password manager helps create and store distinct credentials in a protected vault, reducing password reuse and the need to remember every password."
      },
      {
        "id": "CT-A02-M03-L04-Q02",
        "prompt": "Which is the safest way to protect a password manager vault?",
        "options": [
          "Use the same password as your email account",
          "Write the master password in a public shared document",
          "Use a long, unique master password, enable multi-factor authentication and protect recovery options",
          "Give the master password to a support agent for safekeeping"
        ],
        "correctOption": 2,
        "explanation": "The vault is a high-value account. A unique master password, additional authentication and secure recovery methods help protect the credentials stored inside it."
      },
      {
        "id": "CT-A02-M03-L04-Q03",
        "prompt": "Your password manager offers to autofill a bank password on a page reached through an unexpected message. What should you do?",
        "options": [
          "Stop and independently verify the website's genuine domain before signing in",
          "Allow autofill because the saved password proves the page is genuine",
          "Enter your master password into the page to confirm your identity",
          "Ignore the browser's warnings if the logo looks familiar"
        ],
        "correctOption": 0,
        "explanation": "Autofill is not proof that a website is genuine. Verify the destination through a trusted route and do not enter credentials on an unfamiliar or suspicious page."
      },
      {
        "id": "CT-A02-M03-L04-Q04",
        "prompt": "A business owner wants staff to access the same online service. What is the safer approach?",
        "options": [
          "Send the owner's personal password to everyone in a group chat",
          "Keep one shared password in an unprotected spreadsheet",
          "Allow former staff to retain access in case they are needed later",
          "Use individual staff accounts and approved access-sharing or permission features where available"
        ],
        "correctOption": 3,
        "explanation": "Individual identities and controlled permissions make access easier to manage, review and revoke. Avoid circulating personal credentials among staff."
      }
    ]
  },

  "CT-A02-M03-L05": {
    "lessonId": "CT-A02-M03-L05",
    "version": "1.0",
    "estimatedMinutes": 20,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A password can be exposed without your knowledge. A company may suffer a data breach, a fake sign-in page may capture credentials, malware may record what you type, or someone may gain access to an account where you reused the same password. Recognising password exposure early gives you an opportunity to contain the damage before an attacker uses the credential elsewhere. This lesson explains how credential leaks happen, how to recognise warning signs, how to verify breach notifications and what to do when a password may no longer be secret."
      },
      {
        "type": "heading",
        "text": "Understand what password exposure means"
      },
      {
        "type": "paragraph",
        "text": "Password exposure occurs when a password becomes accessible to someone who should not have it. It may happen through a service breach, phishing, malware, unsafe storage, accidental disclosure or unauthorised access to a device. Exposure does not always mean that an attacker has successfully signed in. It means the credential can no longer be treated as reliably secret and should be assessed and protected promptly."
      },
      {
        "type": "bullet-list",
        "title": "Common ways passwords become exposed",
        "items": [
          "A website or application suffers a security breach and user credentials are accessed.",
          "A fake bank, email or shopping sign-in page captures a password entered by the user.",
          "Malware or a malicious browser extension records keystrokes or reads information from a device.",
          "A password is stored in an unprotected spreadsheet, document, chat or email draft.",
          "A person shares a password with someone who impersonates a colleague, recruiter or support agent.",
          "A shared or stolen device remains signed in to an account or password vault.",
          "A password is reused on another service whose security has been compromised."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise the warning signs"
      },
      {
        "type": "paragraph",
        "text": "Some services send security alerts when they detect a sign-in from an unfamiliar device, a password reset or other unusual activity. You may also receive a genuine notice that a service has experienced a breach. Other warning signs include unexpected multi-factor authentication prompts, messages sent from your account that you did not write, changed recovery details, unfamiliar forwarding rules or a password that suddenly stops working. These signs require investigation, but they do not all prove the same cause. Check account activity through the service's genuine application or website rather than trusting the alert message alone."
      },
      {
        "type": "bullet-list",
        "title": "Signals that deserve attention",
        "items": [
          "A sign-in notification for a device, browser or location you do not recognise.",
          "A password-reset email or verification code you did not request.",
          "A warning from a service that your information may have been included in a breach.",
          "Unexpected changes to your recovery email, phone number or account settings.",
          "Messages, posts, purchases or other activity you did not authorise.",
          "A password manager or browser warning that a saved password is weak, reused or known to be compromised.",
          "A contact reports receiving suspicious messages from your account."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not trust every breach alert you receive",
        "body": "Criminals can imitate security notifications to make you click a fake recovery link or disclose a password or one-time code. Verify the notice independently through the service's official app, a known website address or a trusted support channel."
      },
      {
        "type": "heading",
        "text": "Understand data breaches and credential leaks"
      },
      {
        "type": "paragraph",
        "text": "A data breach is an incident in which information is accessed, disclosed, altered or taken without authorisation. Depending on the service and the incident, exposed information may include email addresses, usernames, password hashes, personal details or other records. A password hash is a stored representation produced by a one-way cryptographic function; it is not the same as a plain-text password, although weak or poorly protected hashes may still be attacked offline. A breach notice should be taken seriously, but it does not automatically prove that every exposed account has been accessed or that every password can be read directly."
      },
      {
        "type": "heading",
        "text": "Check exposure without creating another risk"
      },
      {
        "type": "paragraph",
        "text": "Use the affected service's official security page or a reputable breach-notification service that you reach independently. Check the provider, its domain and its privacy practices before entering an email address or other information. Never submit your actual password to a website that claims to test whether it has leaked. A legitimate exposure check should not need you to reveal the password you are trying to protect. If you are unsure whether a notification is genuine, sign in through the service's official app or a saved bookmark and review its security notices."
      },
      {
        "type": "steps",
        "title": "Verify a suspected password-exposure notice",
        "items": [
          "Do not click the link or open an attachment in an unexpected security message.",
          "Identify which service the notice claims was affected and what information may have been exposed.",
          "Open the service's official application or type a known website address yourself.",
          "Check the account's security notifications and the provider's official incident information.",
          "If you use an exposure-checking service, independently verify its reputation and never enter your password.",
          "Treat a confirmed or credible exposure as a reason to replace the affected credential and every reused version."
        ]
      },
      {
        "type": "scenario",
        "title": "A leaked shopping password threatens a business",
        "setting": "A business owner in Calabar operates an online shop and uses a personal email account to manage supplier orders, customer enquiries and social media notifications.",
        "situation": "The owner receives an email claiming that a shopping platform has suffered a breach. The message includes a button labelled 'Secure My Account'. The owner remembers using the same password on the shopping account and the business email. Later that day, a customer reports receiving an unusual payment instruction from the business email address.",
        "evidence": [
          "The breach notification arrived by email and its link has not been independently verified.",
          "The same password was used on the shopping account and the business email.",
          "A customer reports an unusual message that may indicate unauthorised account activity.",
          "The business email is used for supplier communication and may control password resets for other services.",
          "The owner has not yet checked the email account's sign-in activity, recovery settings or forwarding rules."
        ],
        "decision": "What should the owner do immediately, and how should the owner verify whether the original breach notice is genuine?",
        "consequence": "If the owner follows a fake security link, the attacker may capture the password again. If the business email is already compromised, the attacker may impersonate the business, redirect payments, reset other accounts or access private customer and supplier communications.",
        "response": "Do not use the link in the email. From a trusted device, open the email provider independently and secure the business email with a new, unique password. Revoke unfamiliar sessions, enable multi-factor authentication, inspect recovery details and forwarding rules, and review recent activity. Replace the reused password on the shopping account and every other service where it was used. Verify the shopping platform's breach notice through its official app or known website. Contact affected customers or suppliers through a trusted channel if unauthorised business messages may have been sent, and preserve relevant alerts and messages."
      },
      {
        "type": "heading",
        "text": "Respond according to the level of exposure"
      },
      {
        "type": "paragraph",
        "text": "If a password may have been exposed but there is no evidence of account access, replace it promptly through the genuine service, change it anywhere it was reused and enable multi-factor authentication. If you see signs of unauthorised access, also revoke unfamiliar sessions, inspect recovery settings and check for changes to account rules, connected applications and recent activity. If you have lost access, use the provider's official recovery process from a trusted device. If financial services or business operations may be affected, contact the relevant provider through a verified channel and follow its incident instructions."
      },
      {
        "type": "steps",
        "title": "A practical password-exposure response",
        "items": [
          "Use a trusted device and access the affected service through its official app or a known address.",
          "Secure the primary email account first when it shares the exposed password or may be used to reset other accounts.",
          "Create a genuinely new, unique password and change it on every account where the exposed credential was reused.",
          "Enable or reset multi-factor authentication using a trusted method supported by the service.",
          "Review recent sign-ins, active sessions, recovery details, forwarding rules and connected applications.",
          "Check for unauthorised messages, purchases, transfers, profile changes or password-reset activity.",
          "Use official account recovery and verified support if you cannot sign in or control the account.",
          "Preserve relevant security alerts and suspicious messages, and notify affected people or organisations when necessary."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Exposure and compromise are different, but both deserve action",
        "body": "A leaked credential creates an opportunity for misuse; an unfamiliar sign-in or unauthorised change may indicate that misuse has already occurred. Do not wait for proof of account takeover before replacing a password known to be exposed."
      },
      {
        "type": "heading",
        "text": "Preserve evidence and avoid further disclosure"
      },
      {
        "type": "paragraph",
        "text": "When investigating suspected compromise, keep relevant alerts, emails, timestamps, screenshots and provider case references. Do not publish passwords, one-time codes, recovery codes or full account details while seeking help. Avoid deleting messages or resetting devices before considering whether evidence is needed for a provider, employer or lawful investigation. Record what happened and when, using a secure location. Share only the information required with verified support or the responsible security team."
      },
      {
        "type": "professional-insight",
        "title": "Credential exposure is an identity-security event",
        "body": "Security teams assess credential exposure by identifying affected identities, determining which systems accepted the credentials, checking authentication logs and reviewing changes to sessions and recovery controls. Defenders may use breached-password screening, multi-factor authentication, anomaly detection, rate limiting and session revocation to reduce risk. Incident handling should distinguish confirmed exposure from confirmed unauthorised access, preserve evidence and prioritise accounts with high privilege or broad recovery influence."
      },
      {
        "type": "practical-action",
        "title": "Create a password-exposure response plan",
        "items": [
          "Know how to reach the official security page for your primary email and important services.",
          "Ensure every important account has a unique password rather than a reused credential.",
          "Enable multi-factor authentication and keep recovery details current.",
          "Learn where each service displays recent sign-ins, active sessions and security alerts.",
          "Decide where you can securely preserve suspicious messages and incident records.",
          "Know how to contact your bank, employer or service provider through verified channels.",
          "If a password is exposed, replace it everywhere it was reused and review account activity without delay.",
          "Never reveal passwords, master passwords, PINs, OTPs or recovery codes to someone who contacts you unexpectedly."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Treat an exposed password as no longer secret",
        "body": "Verify breach notifications independently, replace exposed credentials everywhere they were reused, secure your primary email and review account activity. Act calmly, preserve useful evidence and never disclose another secret while trying to recover the first. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M03-L05-Q01",
        "prompt": "What does password exposure mean?",
        "options": [
          "A password has become accessible to someone who should not have it",
          "A user has forgotten a password and requested a reset",
          "A service has introduced a longer password requirement",
          "A password manager has generated a random credential"
        ],
        "correctOption": 0,
        "explanation": "Password exposure means a credential may no longer be secret. It does not by itself prove that an attacker has successfully signed in."
      },
      {
        "id": "CT-A02-M03-L05-Q02",
        "prompt": "You receive an unexpected email claiming that your shopping account password has leaked. What is the safest way to verify the notice?",
        "options": [
          "Open the email link and enter your password to check the warning",
          "Reply to the sender and request a copy of the exposed password",
          "Open the service's official app or reach its known website independently and review its security information",
          "Forward the email to friends and ask them to test the link"
        ],
        "correctOption": 2,
        "explanation": "Independent access avoids relying on a link supplied by an unverified message. Never disclose the password to confirm whether it has been exposed."
      },
      {
        "id": "CT-A02-M03-L05-Q03",
        "prompt": "A service confirms that your password may have been exposed, but you see no unfamiliar sign-ins. What should you do?",
        "options": [
          "Assume the account is safe and keep using the password",
          "Replace the password through the genuine service and change it anywhere else it was reused",
          "Wait until an attacker sends a message from the account",
          "Add a symbol to the end and keep the same password pattern everywhere"
        ],
        "correctOption": 1,
        "explanation": "Exposure creates an opportunity for misuse even without evidence of a successful sign-in. Replace the credential and every reused version with unique passwords."
      },
      {
        "id": "CT-A02-M03-L05-Q04",
        "prompt": "Which finding most strongly suggests that an account may have been accessed without authorisation, rather than merely appearing in a breach notification?",
        "options": [
          "A general news report about a data breach affecting another company",
          "A password manager recommends using a longer password",
          "A service publishes advice about enabling multi-factor authentication",
          "The account shows an unfamiliar successful sign-in and a recovery email change you did not make"
        ],
        "correctOption": 3,
        "explanation": "An unfamiliar successful sign-in together with an unauthorised recovery change is direct account-activity evidence that access may have occurred."
      }
    ]
  },

  "CT-A02-M03-L06": {
    "lessonId": "CT-A02-M03-L06",
    "version": "1.0",
    "estimatedMinutes": 20,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A strong, unique password can still be stolen if it is entered into a fake website, captured by malware, exposed on an unsafe device or shared with the wrong person. Protecting passwords therefore requires more than creating them carefully: you must control where they are entered, how they are stored, which devices can access them and who is allowed to see them. This lesson examines common password-theft methods and practical controls for reducing the chance that credentials are captured or disclosed."
      },
      {
        "type": "heading",
        "text": "Understand how passwords are stolen"
      },
      {
        "type": "paragraph",
        "text": "Criminals use technical and human methods to obtain passwords. They may imitate a genuine sign-in page, install malicious software, exploit an unsafe device, observe someone typing or persuade a person to disclose a secret. A password does not need to be weak to be stolen. Even a long password generated by a password manager can be exposed if it is entered into a fraudulent page or captured on a compromised device."
      },
      {
        "type": "bullet-list",
        "title": "Common password-theft methods",
        "items": [
          "Phishing pages that imitate banks, email providers, social networks or workplace portals.",
          "Malware and keyloggers that record keystrokes, capture screens or collect information from a device.",
          "Malicious browser extensions or applications that request excessive access to browsing or device information.",
          "Shoulder surfing, in which someone watches a password being entered in a public or shared place.",
          "Social engineering, where an impostor claims to be support staff, an employer or a trusted contact and asks for credentials.",
          "Unsafe storage in plain-text files, shared spreadsheets, chat histories or unprotected notes.",
          "Unattended or shared devices that retain saved passwords, active sessions or an unlocked password vault."
        ]
      },
      {
        "type": "heading",
        "text": "Defend against phishing and fake sign-in pages"
      },
      {
        "type": "paragraph",
        "text": "A fake sign-in page may copy the appearance of a genuine service and use a similar-looking domain. Check the website address carefully and consider how you reached the page. An unexpected message asking you to sign in, confirm a password or prevent account closure should be treated cautiously. Navigate to the service through its official application, a trusted bookmark or an address you enter yourself. Do not assume that a padlock icon, HTTPS connection, familiar logo or professional design proves that a website is genuine."
      },
      {
        "type": "steps",
        "title": "Before entering a password",
        "items": [
          "Pause when a message unexpectedly asks you to sign in, reset a password or confirm account details.",
          "Check the full domain name and look for misspellings, extra words, unusual subdomains or misleading characters.",
          "Reach the service independently through its genuine application, a trusted bookmark or a known address.",
          "Confirm that the sign-in request makes sense in the context of an action you initiated.",
          "Do not enter credentials if the browser displays a security warning or the destination cannot be verified.",
          "Report suspicious pages through the service's official reporting channel when available."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never disclose a password or one-time code to an unexpected contact",
        "body": "A person claiming to be from a bank, employer, technology company or support team should not ask you to send your password, PIN, OTP or recovery code through a call, chat or email. End the interaction and contact the organisation through a verified channel."
      },
      {
        "type": "heading",
        "text": "Reduce the risk of malware capturing credentials"
      },
      {
        "type": "paragraph",
        "text": "Malware is software designed to perform unwanted or harmful actions. Some forms can record keystrokes, capture screenshots, read browser data or steal saved credentials. Reduce this risk by installing applications only from trusted sources, keeping your operating system and browser updated, reviewing application and extension permissions, and using reputable security protection appropriate to your device. Do not open unexpected attachments or install software because an unsolicited caller or message tells you to do so."
      },
      {
        "type": "bullet-list",
        "title": "Safer device habits",
        "items": [
          "Install operating-system, browser and application security updates promptly through trusted update mechanisms.",
          "Download software from official developer websites or recognised app stores, and verify the publisher.",
          "Remove browser extensions and applications you no longer need or cannot confidently identify.",
          "Review permissions and avoid granting an application access that is unrelated to its purpose.",
          "Use a screen lock and do not leave a device unattended while an account or password vault is unlocked.",
          "Avoid entering sensitive credentials on devices you do not control or cannot reasonably trust.",
          "If you suspect malware, stop using the device for sensitive sign-ins and seek trusted technical assistance."
        ]
      },
      {
        "type": "heading",
        "text": "Protect passwords in public and shared environments"
      },
      {
        "type": "paragraph",
        "text": "A public computer, cybercafé workstation, borrowed phone or shared office device may retain browser sessions, saved credentials, downloads or clipboard contents. A person nearby may also observe what you type. Avoid accessing high-impact accounts from devices you do not control. If you must use a shared device for a necessary task, use the service's safer access options where available, do not save the password, sign out completely, close the session and check your account activity later from a trusted device. Private browsing does not make a device secure and does not prevent malware or someone with device access from capturing information."
      },
      {
        "type": "scenario",
        "title": "A business email password is captured at a shared workstation",
        "setting": "A business owner in Ugep visits a cybercafé to print an invoice and briefly signs in to the business email account using a shared computer.",
        "situation": "The browser offers to save the password. The owner declines, but after printing the invoice, closes the browser tab without checking whether the account has signed out. Later, a supplier reports receiving an email from the business requesting payment to a different bank account.",
        "evidence": [
          "The business email was accessed from a shared computer outside the owner's control.",
          "Closing a browser tab does not necessarily end an account session.",
          "The supplier received a payment instruction the owner does not recognise.",
          "The business email may contain invoices, customer details and password-reset messages for other services.",
          "The owner has not yet checked active sessions, sent messages or account recovery settings."
        ],
        "decision": "What should the owner do to contain the possible exposure and protect business communications?",
        "consequence": "An attacker with access to the email session may impersonate the business, intercept sensitive correspondence, reset other account passwords or redirect supplier payments. The suspicious payment instruction could cause financial loss if it is trusted without independent confirmation.",
        "response": "From a trusted device, access the email provider through its official app or known address. Sign out unfamiliar sessions and, if exposure is suspected, change the email password to a new unique credential. Enable multi-factor authentication, review recovery details, forwarding rules and sent messages, and contact the provider through verified support if account control is uncertain. Independently warn the supplier not to act on the payment change and confirm genuine payment details through a previously trusted contact route. Preserve the suspicious message and relevant account alerts."
      },
      {
        "type": "heading",
        "text": "Store and enter credentials safely"
      },
      {
        "type": "paragraph",
        "text": "Use a reputable password manager rather than an unprotected document, spreadsheet or chat to store passwords. Keep its vault protected with a strong unique master password and multi-factor authentication where supported. Use the genuine password-manager application or extension and verify the destination before allowing autofill. Avoid copying passwords onto shared clipboards or leaving them visible on screen. When a service supports passkeys or another phishing-resistant authentication method, consider using it according to the service's security guidance."
      },
      {
        "type": "heading",
        "text": "Add protection beyond the password"
      },
      {
        "type": "paragraph",
        "text": "Multi-factor authentication adds another verification step, so a stolen password alone may not be enough to access an account. Prefer phishing-resistant methods such as passkeys or security keys where they are supported and practical. Authenticator apps can provide an additional layer, while SMS codes may be more exposed to risks involving phone-number control or message interception. Never approve an unexpected sign-in prompt or share a one-time code with someone who contacts you. Additional authentication reduces risk but does not make unsafe password handling acceptable."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Protect the whole sign-in process",
        "body": "Password security depends on the credential, the device, the website, the storage method and the recovery process. A strong password cannot compensate for a compromised device or a fake sign-in page."
      },
      {
        "type": "heading",
        "text": "Respond when you suspect password theft"
      },
      {
        "type": "paragraph",
        "text": "If you entered a password on a suspected phishing page or believe malware captured it, use a different trusted device to secure the affected account. Change the exposed password through the genuine service and replace it anywhere it was reused. Secure the primary email account, revoke unfamiliar sessions, review recovery settings and enable multi-factor authentication. If the device may be infected, do not use it to change sensitive passwords until it has been assessed and made safe. Contact financial or business service providers through verified channels if their accounts or transactions may be affected."
      },
      {
        "type": "professional-insight",
        "title": "Credential protection is a layered security control",
        "body": "Security teams reduce credential theft through phishing-resistant authentication, endpoint protection, browser and application controls, secure credential storage, least privilege, session monitoring and user awareness. Organisations should provide approved password-management tools, restrict access to sensitive systems, maintain device-update processes and define clear reporting procedures. When credentials may be stolen, responders should assess the affected identity and device, revoke exposed sessions, rotate credentials and preserve relevant evidence."
      },
      {
        "type": "practical-action",
        "title": "Strengthen your password-theft defences",
        "items": [
          "Use a unique password for every important account and store credentials in a reputable password manager.",
          "Reach sign-in pages through official applications, trusted bookmarks or known website addresses.",
          "Check domains before entering credentials and stop when a destination or request cannot be verified.",
          "Keep devices, browsers and applications updated through trusted channels.",
          "Review installed applications and browser extensions, removing those that are unnecessary or untrusted.",
          "Avoid signing in to sensitive accounts on public or shared devices.",
          "Use a screen lock and never leave an unlocked password vault or account unattended.",
          "Enable multi-factor authentication and never approve unexpected prompts or disclose one-time codes.",
          "If theft is suspected, use a trusted device to change exposed credentials, revoke sessions and review account activity.",
          "Report suspicious access promptly and preserve relevant evidence without sharing secrets."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Protect passwords wherever they travel",
        "body": "Create unique credentials, enter them only on verified services, store them securely and protect every device that can access them. If a password may have been stolen, act from a trusted device and contain the exposure promptly. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A02-M03-L06-Q01",
        "prompt": "Which situation can expose a strong password even when the password itself is difficult to guess?",
        "options": [
          "Using a different password for every account",
          "Entering it into a convincing but fraudulent sign-in page",
          "Generating it with a reputable password manager",
          "Enabling multi-factor authentication on the account"
        ],
        "correctOption": 1,
        "explanation": "A phishing page can capture a password directly. Password strength does not protect a credential that is disclosed to an impostor."
      },
      {
        "id": "CT-A02-M03-L06-Q02",
        "prompt": "Why is closing a browser tab on a shared computer not enough to guarantee that an account is secure?",
        "options": [
          "The browser tab automatically changes the account password",
          "Shared computers cannot access online services",
          "The account session may remain active after the tab is closed",
          "Closing a tab always removes malware from the device"
        ],
        "correctOption": 2,
        "explanation": "Closing a tab does not necessarily revoke the authenticated session. Users should sign out, close the session properly and review account activity from a trusted device."
      },
      {
        "id": "CT-A02-M03-L06-Q03",
        "prompt": "You suspect that malware on your laptop may have captured your email password. What is the safest immediate approach?",
        "options": [
          "Use a different trusted device to secure the email account and assess the suspected infected laptop",
          "Continue signing in on the laptop to see whether the password still works",
          "Send the password to a friend to check whether it has been stolen",
          "Disable all account security notifications"
        ],
        "correctOption": 0,
        "explanation": "A potentially infected device should not be trusted for sensitive password changes. Use a separate trusted device to secure the account and arrange appropriate device assessment."
      },
      {
        "id": "CT-A02-M03-L06-Q04",
        "prompt": "Which additional authentication approach is designed to provide strong resistance to phishing when supported by the service?",
        "options": [
          "Reusing the same password with a different symbol",
          "Approving every sign-in notification immediately",
          "Sending an OTP to anyone claiming to be support",
          "Using a passkey or security key"
        ],
        "correctOption": 3,
        "explanation": "Passkeys and security keys use cryptographic authentication bound to the genuine service, providing strong resistance to common credential-phishing pages."
      }
    ]
  }
};
