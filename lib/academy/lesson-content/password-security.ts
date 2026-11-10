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
      }
    ]
  }
};
