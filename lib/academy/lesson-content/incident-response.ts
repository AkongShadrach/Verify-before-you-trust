import type { AcademyLessonContentRecord } from "./lesson-content";

export const INCIDENT_RESPONSE_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A08-M29-L01": {
    "lessonId": "CT-A08-M29-L01",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A cybersecurity incident is an event that threatens the confidentiality, integrity or availability of information, accounts, devices or services. Some incidents are obvious, such as an unauthorised bank transfer. Others begin as small warning signs, such as an unexpected login alert, a missing file or an unusual account setting. A calm, structured response can reduce harm."
      },
      {
        "type": "heading",
        "text": "Understand an incident"
      },
      {
        "type": "paragraph",
        "text": "An event becomes a security incident when there is a credible indication that security has been compromised or may be compromised. A failed login attempt may be routine background activity; a successful login from an unfamiliar location followed by changed recovery details is more concerning. Assess the evidence and context rather than treating every alert as proof of a breach."
      },
      {
        "type": "bullet-list",
        "title": "Examples of security incidents",
        "items": [
          "An email, social or messaging account accessed without permission.",
          "A phishing link followed by credential entry or an unexpected authentication prompt.",
          "A device infected with suspected malware or controlled remotely by an unknown person.",
          "A lost phone or laptop containing active sessions or sensitive data.",
          "Unauthorised bank, mobile-money or cryptocurrency transactions.",
          "Sensitive documents shared with the wrong recipient or exposed publicly.",
          "A business system unavailable because of ransomware or another attack."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the security impact"
      },
      {
        "type": "bullet-list",
        "title": "Three core security objectives",
        "items": [
          "Confidentiality: information is seen only by authorised people.",
          "Integrity: information and transactions remain accurate and are not changed without permission.",
          "Availability: systems and information remain accessible when needed."
        ]
      },
      {
        "type": "scenario",
        "title": "An unexpected account change",
        "setting": "A small business owner in Calabar receives an email alert about a change to the recovery phone number on the business email account.",
        "situation": "The owner did not request the change. A second alert reports a new sign-in, and staff say they cannot access shared invoices.",
        "evidence": [
          "The recovery detail changed without authorisation.",
          "A new sign-in was reported.",
          "Access to business information is affected.",
          "The owner has not yet verified whether the alert itself is genuine."
        ],
        "decision": "Should the owner dismiss the alert as a routine notification?",
        "consequence": "An attacker may retain access, change further settings or use the account to target customers and suppliers.",
        "response": "Use a trusted device and navigate independently to the email provider's official account-security page. Verify account activity, secure access and begin the organisation's incident-response process."
      },
      {
        "type": "heading",
        "text": "Incident, vulnerability or ordinary fault?"
      },
      {
        "type": "paragraph",
        "text": "A vulnerability is a weakness that could be exploited. A security event is an observable occurrence. An incident is an event assessed as having compromised or credibly threatened security. A technical fault may affect availability without being malicious. These categories can overlap, so record what is known and avoid unsupported conclusions."
      },
      {
        "type": "steps",
        "title": "A first incident record",
        "items": [
          "Write down what happened and when it was first noticed.",
          "Identify the affected account, device, service or information.",
          "Record the alert or symptom using non-secret details.",
          "Note what changed immediately before the event.",
          "Separate confirmed facts from assumptions.",
          "Identify who needs to be informed and whether urgent safety or financial risks exist."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not investigate by making the situation worse",
        "body": "Avoid clicking suspicious links, confronting a suspected attacker, deleting evidence or sharing passwords and recovery codes. Start with safe verification and containment."
      },
      {
        "type": "heading",
        "text": "Understand the incident response lifecycle"
      },
      {
        "type": "paragraph",
        "text": "Incident response is a structured process for preparing for, recognising, assessing, containing and recovering from security events. It is not limited to large organisations or sophisticated cyberattacks. An individual who notices an unauthorised account change, a family member whose phone is stolen or a small business facing a suspicious payment can use the same basic discipline: protect people and essential services, limit further harm, preserve reliable evidence and seek appropriate help."
      },
      {
        "type": "bullet-list",
        "title": "Common incident categories",
        "items": [
          "Account compromise: someone gains or may have gained unauthorised access to an email, social, cloud or financial account.",
          "Malware or device compromise: malicious software or unauthorised remote access may affect a phone, laptop or business computer.",
          "Data exposure: personal, customer, identity or business information is disclosed to an unauthorised person.",
          "Financial fraud: an unauthorised transfer, payment request, card transaction or wallet interaction occurs.",
          "Service disruption: an account, device, website or business system becomes unavailable or unreliable.",
          "Physical and digital loss: a stolen device, SIM compromise or misplaced storage device creates a risk to accounts or information.",
          "Insider or access misuse: a person with legitimate access uses it outside the authority or purpose granted."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish an incident from an ordinary problem"
      },
      {
        "type": "paragraph",
        "text": "A slow application, failed login or missing notification may result from a service outage, configuration error, network problem or user mistake. The same symptom may also be part of an attack. Consider whether there is evidence of unauthorised access, unexplained changes, unexpected disclosure, financial impact or deliberate disruption. Verify alerts by opening the genuine service independently rather than following links in the alert itself."
      },
      {
        "type": "steps",
        "title": "A simple incident assessment",
        "items": [
          "Describe the observable event without guessing who caused it.",
          "Identify which account, device, person, payment, service or information may be affected.",
          "Check whether the event is confirmed or only suspected, and identify the evidence supporting that assessment.",
          "Consider whether harm is continuing, such as an active session, ongoing transfer, exposed secret or spreading malware.",
          "Identify immediate safety, financial, privacy or business consequences.",
          "Decide whether the incident requires urgent help from a service provider, financial institution, technical responder or relevant authority.",
          "Record what is known, what remains uncertain and what action has already been taken."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Classify with care; do not delay urgent protection",
        "body": "You do not need to prove an attack before taking proportionate protective action. If an account or payment may be actively at risk, use verified channels to protect it while continuing to establish the facts."
      },
      {
        "type": "heading",
        "text": "Understand the impact and priority"
      },
      {
        "type": "paragraph",
        "text": "Not every incident has the same urgency. A suspicious login to an account containing financial and identity information may require faster action than an isolated failed login with no other evidence. Consider the sensitivity of the information, the number of people affected, the value or importance of assets, whether the attacker may still have access and whether essential services are disrupted. A small event can still be serious when it affects a critical account or a vulnerable person."
      },
      {
        "type": "bullet-list",
        "title": "Factors that influence incident priority",
        "items": [
          "Continuing access: an unknown person may still be signed in or controlling a device.",
          "Sensitive information: identity documents, customer records, health details or account credentials may be exposed.",
          "Financial impact: unauthorised transactions or payment instructions may still be in progress.",
          "Scope: multiple accounts, devices, employees, customers or family members may be affected.",
          "Availability: important services or business operations may be unavailable.",
          "Safety: the event may involve threats, stalking, coercion or physical danger.",
          "Time sensitivity: a bank, exchange or service provider may have a limited opportunity to investigate or intervene."
        ]
      },
      {
        "type": "scenario",
        "title": "A suspicious alert or a genuine account incident?",
        "setting": "A student in Ugep receives an email claiming that their school email password was changed.",
        "situation": "The student does not recognise the change and sees a link in the email inviting them to restore access. They are unsure whether the message is genuine or a phishing attempt.",
        "evidence": [
          "The student did not request a password change.",
          "The email contains a link and creates concern about losing access.",
          "The student has not yet checked the account through the official school portal.",
          "There is not yet confirmed evidence that an attacker accessed the account."
        ],
        "decision": "Should the student click the email link or dismiss the alert?",
        "consequence": "Clicking an unverified link may expose credentials, while ignoring a genuine account change may allow unauthorised access to continue.",
        "response": "Do not use the email link. Open the school's known official portal independently, check account security and contact the authorised school IT contact if the change is confirmed or cannot be explained. Preserve the email as evidence."
      },
      {
        "type": "heading",
        "text": "Know your role and when to escalate"
      },
      {
        "type": "paragraph",
        "text": "An individual user can take sensible first steps, but should not attempt complex forensic work or confront a suspected attacker. A workplace incident may need to be escalated to a supervisor, IT team, security lead, data-protection contact or management according to organisational procedures. Financial incidents should be reported promptly to the relevant bank, payment provider or exchange through independently verified channels. Suspected crimes may require reporting to the appropriate authority. If there is immediate physical danger, prioritise personal safety and contact local emergency assistance."
      },
      {
        "type": "bullet-list",
        "title": "Escalate when",
        "items": [
          "You cannot regain control of an important account or device.",
          "Money has moved or a payment instruction may still be in progress.",
          "Sensitive personal, customer or organisational information may have been exposed.",
          "Malware, ransomware or unauthorised remote access may be active.",
          "Several people, systems or locations are affected.",
          "The incident involves threats, coercion, physical safety or suspected criminal activity.",
          "You are unsure how to contain the issue without destroying evidence or causing more harm."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not take risky investigative action",
        "body": "Do not retaliate, hack back, threaten a suspected attacker, publish private information or run unknown recovery tools. Do not delete devices, messages or logs simply to make the problem disappear. Seek qualified help when the response is beyond your role."
      },
      {
        "type": "heading",
        "text": "Prepare before an incident occurs"
      },
      {
        "type": "steps",
        "title": "Basic personal and small-business readiness",
        "items": [
          "Know how to reach official support for important email, banking, wallet and cloud accounts without using a link from a suspicious message.",
          "Keep devices, applications and security tools updated through trusted sources.",
          "Use unique passwords and strong multi-factor authentication for important accounts.",
          "Maintain backups of important files and periodically check that they can be restored.",
          "Know who to contact at work or school when an account, device or service is compromised.",
          "Keep essential account recovery information securely stored and never place recovery phrases or passwords in an incident report.",
          "Agree how to communicate if email or a primary messaging account becomes unavailable.",
          "Record key service-provider contacts and reporting routes in a secure, accessible place."
        ]
      },
      {
        "type": "scenario",
        "title": "A small business prepares for an incident",
        "setting": "A retail business in Calabar relies on email, a POS terminal, mobile banking and a shared laptop.",
        "situation": "The owner realises that staff do not know whom to contact if the business email is compromised or a suspicious transfer occurs. There is no written response process and important records are stored only on the shared laptop.",
        "evidence": [
          "Several essential business services depend on a small number of accounts and devices.",
          "Staff are unsure who has authority to report an incident.",
          "There is no tested backup of important business records.",
          "The business has not documented official support contacts."
        ],
        "decision": "Should the owner wait for an incident before creating a response plan?",
        "consequence": "Confusion during an incident may delay containment, increase financial loss and make evidence harder to preserve.",
        "response": "Assign response responsibilities, record verified support and reporting routes, protect account access and create tested backups. Make sure staff know how to report suspicious activity promptly."
      },
      {
        "type": "heading",
        "text": "Communicate clearly during an incident"
      },
      {
        "type": "paragraph",
        "text": "Use a communication channel that is not known to be compromised. Tell affected people what is confirmed, what action they should take and where they can obtain verified updates. Avoid speculation about who is responsible, exaggerated claims or promises that everything will be restored. In a business or school, follow the authorised reporting and communication process and protect personal information when sharing incident details."
      },
      {
        "type": "practical-action",
        "title": "Create a first-response incident snapshot",
        "items": [
          "Choose a realistic incident involving an account, device, payment, information exposure or service disruption.",
          "Describe what happened using observable facts and identify what remains uncertain.",
          "List the people, accounts, devices, services and information that may be affected.",
          "Assess whether harm may still be continuing and identify the most urgent risk.",
          "Write two proportionate protective actions that do not depend on trusting an unverified message or person.",
          "Identify the appropriate service provider, workplace contact or authority for escalation.",
          "List non-secret evidence to preserve and explain how you will keep it secure.",
          "Record one preparation step that would make the next incident easier to manage."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Incident classification is evidence-led",
        "body": "Responders assess impact, scope, confidence and business consequences. Early classification is provisional and should be updated as reliable evidence becomes available."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Recognise, record and respond",
        "body": "A security incident can affect accounts, devices, money, information or service availability. Record evidence and take proportionate action rather than guessing."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M29-L01-Q01",
          "prompt": "Which statement best describes a cybersecurity incident?",
          "options": [
            "Any slow computer",
            "An event that compromises or credibly threatens information, accounts, devices or services",
            "Every failed password attempt",
            "A scheduled software update"
          ],
          "correctOption": 1,
          "explanation": "An incident involves a credible security impact or threat, not simply an ordinary technical issue."
        },
        {
          "id": "CT-A08-M29-L01-Q02",
          "prompt": "Which security objective concerns preventing unauthorised viewing of information?",
          "options": [
            "Availability",
            "Integrity",
            "Convenience",
            "Confidentiality"
          ],
          "correctOption": 3,
          "explanation": "Confidentiality limits information access to authorised people."
        },
        {
          "id": "CT-A08-M29-L01-Q03",
          "prompt": "A recovery phone number changes without the account owner's permission. What should they do?",
          "options": [
            "Verify the alert independently and secure the account",
            "Ignore it",
            "Forward the alert to everyone",
            "Delete all account records"
          ],
          "correctOption": 0,
          "explanation": "An unauthorised recovery change may allow an attacker to maintain access."
        },
        {
          "id": "CT-A08-M29-L01-Q04",
          "prompt": "Why should an incident record separate facts from assumptions?",
          "options": [
            "It makes reports longer",
            "It hides important details",
            "It helps responders assess evidence without treating guesses as confirmed events",
            "It guarantees recovery"
          ],
          "correctOption": 2,
          "explanation": "Evidence-led reporting improves classification and response decisions."
        }
      ]
  },
  "CT-A08-M29-L02": {
    "lessonId": "CT-A08-M29-L02",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Recognising an incident means noticing unusual activity, checking whether it is genuine and understanding what may be affected. No single symptom proves a compromise in every situation. Look for combinations of evidence, changes you did not make and activity that cannot be explained by normal use."
      },
      {
        "type": "heading",
        "text": "Recognise account warning signs"
      },
      {
        "type": "bullet-list",
        "title": "Possible account compromise indicators",
        "items": [
          "Successful sign-in alerts from an unfamiliar device or location that cannot be explained.",
          "Password, recovery email, phone number or multi-factor settings changed without permission.",
          "Messages sent, posts published or files shared that the user did not create.",
          "Unexpected password-reset messages or authentication prompts.",
          "New devices, sessions, forwarding rules or connected applications.",
          "Contacts reporting unusual requests or messages from the account."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise device and financial warning signs"
      },
      {
        "type": "bullet-list",
        "title": "Other possible indicators",
        "items": [
          "Unknown applications, browser extensions or device-management profiles.",
          "Security tools disabled unexpectedly or persistent suspicious pop-ups.",
          "Unexplained changes to files, permissions or system settings.",
          "Bank or wallet transactions the user did not authorise.",
          "Unexpected SIM service loss combined with account recovery or banking alerts.",
          "Business systems encrypting files, becoming unavailable or showing ransom demands."
        ]
      },
      {
        "type": "paragraph",
        "text": "Some symptoms have benign explanations: travel, mobile-network routing, shared devices, software updates or provider outages can produce unfamiliar alerts. Verify the event through the service's official interface and compare it with your own activity. Do not assume that an alert is genuine merely because it contains a familiar logo."
      },
      {
        "type": "scenario",
        "title": "A suspicious sign-in and outgoing message",
        "setting": "A student in Yakurr receives an email sign-in alert while attending class.",
        "situation": "The alert reports a device the student does not recognise. Friends then ask why the student's account is sending a message requesting emergency money.",
        "evidence": [
          "The student did not initiate the sign-in.",
          "Contacts report messages the student did not send.",
          "The account may be actively used to impersonate the student.",
          "The alert needs independent verification to rule out spoofing."
        ],
        "decision": "Should the student wait until the end of the day to investigate?",
        "consequence": "The attacker may continue sending fraudulent requests, access personal files or change account recovery settings.",
        "response": "Use a trusted device to navigate directly to the provider's official security page, review active sessions, secure the account and warn contacts through another trusted channel."
      },
      {
        "type": "heading",
        "text": "Verify an alert before acting"
      },
      {
        "type": "steps",
        "title": "Check suspicious activity safely",
        "items": [
          "Do not click the alert's embedded link; open the official application or type the known address yourself.",
          "Review sign-in history, active sessions and account changes.",
          "Compare timestamps, devices and locations with your own activity.",
          "Ask a trusted contact through a separate channel if they received unusual messages from you.",
          "Check financial and mobile-network notifications if they may be connected.",
          "Record the exact alert and relevant public details, redacting secrets.",
          "Escalate promptly if there is evidence of unauthorised access, financial loss or ongoing harm."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A single warning sign may have several explanations",
        "body": "Verify suspicious activity through the genuine service. But do not delay when independent evidence shows unauthorised access or active financial harm."
      },
      {
        "type": "heading",
        "text": "Recognise identity and account warning signs"
      },
      {
        "type": "bullet-list",
        "title": "Signs that account control may have changed",
        "items": [
          "A password, recovery email, recovery phone number or multi-factor setting changes without the owner's action.",
          "A new forwarding rule, inbox filter, delegated user or connected application appears unexpectedly.",
          "Security notifications report successful sign-ins or new sessions that the owner cannot explain.",
          "Messages, posts, payment requests or password-reset messages appear that the owner did not create.",
          "Friends, customers or colleagues report unusual messages from the account.",
          "The legitimate owner is unexpectedly signed out or cannot use the usual recovery method.",
          "An account's profile, contact details, privacy settings or payment instructions change without authorisation."
        ]
      },
      {
        "type": "paragraph",
        "text": "An attacker who gains access to email may use it to reset other accounts, intercept notifications or impersonate the owner. Treat unexpected changes to recovery details, forwarding rules and connected applications seriously. Verify them through the genuine provider, not through links or telephone numbers supplied in a suspicious alert."
      },
      {
        "type": "heading",
        "text": "Recognise device and application indicators"
      },
      {
        "type": "bullet-list",
        "title": "Possible device compromise indicators",
        "items": [
          "An unfamiliar application, browser extension or device-management profile appears.",
          "A security tool, firewall or protection setting is disabled without an authorised reason.",
          "The device displays persistent pop-ups, unexpected redirects or browser changes.",
          "The device requests unusual accessibility, administrator or remote-control permissions.",
          "Files become inaccessible, are renamed unexpectedly or display ransom instructions.",
          "A device sends messages, opens applications or performs actions the user did not initiate.",
          "Unexpected camera, microphone, location or account activity appears and cannot be explained by normal application use."
        ]
      },
      {
        "type": "paragraph",
        "text": "Battery drain, overheating, slow performance and high data usage are not proof of malware on their own. Updates, ageing batteries, poor network coverage and ordinary background activity can cause similar symptoms. Look for corroborating evidence such as unknown applications, changed permissions, security alerts or unauthorised account activity."
      },
      {
        "type": "heading",
        "text": "Recognise financial and payment warning signs"
      },
      {
        "type": "bullet-list",
        "title": "Possible financial incident indicators",
        "items": [
          "A bank, card, mobile-money or wallet transaction appears that the account holder did not authorise.",
          "A beneficiary, withdrawal address, transaction limit or payment instruction changes unexpectedly.",
          "A payment confirmation arrives for a transaction that does not appear in the genuine account record.",
          "A bank or exchange sends a security notification about a new device, session or withdrawal request.",
          "A POS or transfer dispute involves a mismatch between the amount shown, the amount authorised and the account statement.",
          "A SIM loses service unexpectedly at the same time as password-reset or banking alerts.",
          "A business supplier reports that payment instructions were changed through an email account."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not wait when money may still be moving",
        "body": "If you identify an unauthorised transaction or active payment instruction, contact the relevant bank, payment provider or exchange immediately using an independently verified channel. Preserve the transaction reference and do not share OTPs or passwords with callers."
      },
      {
        "type": "heading",
        "text": "Recognise data exposure and service disruption"
      },
      {
        "type": "bullet-list",
        "title": "Information and availability indicators",
        "items": [
          "A private document, customer list or identity record appears in a location where it should not be accessible.",
          "A file-sharing link becomes public or grants access to unknown people.",
          "A colleague or customer receives confidential information that was not intended for them.",
          "Important files are deleted, encrypted or modified unexpectedly.",
          "A website, business application or shared service becomes unavailable alongside unusual security activity.",
          "A system displays ransom instructions or demands payment to restore access.",
          "A cloud account reports bulk downloads, sharing changes or deletion activity that no authorised user initiated."
        ]
      },
      {
        "type": "paragraph",
        "text": "A service outage can result from maintenance, infrastructure failure or network disruption rather than an attack. Check the provider's independently accessed service-status information and compare it with local evidence. If the outage occurs alongside unauthorised account changes, suspicious downloads or ransom messages, escalate it as a possible security incident."
      },
      {
        "type": "heading",
        "text": "Understand SIM and mobile-network warning signs"
      },
      {
        "type": "paragraph",
        "text": "Unexpected loss of mobile service can have ordinary causes, including network outages, damaged SIM cards or coverage problems. It becomes more concerning when it occurs together with account recovery messages, banking notifications, unexpected OTP activity or reports that the phone number has been transferred or replaced. Contact the mobile network provider through an official route and secure important accounts through alternative trusted methods if a SIM takeover is suspected."
      },
      {
        "type": "scenario",
        "title": "A phone loses service during unusual account activity",
        "setting": "A trader in Port Harcourt suddenly cannot make calls or receive SMS on a number linked to banking and email accounts.",
        "situation": "At the same time, the trader receives an email notification about a password-reset attempt and a bank alert about a new device registration.",
        "evidence": [
          "The mobile service loss is unexpected.",
          "A password-reset attempt was not initiated by the trader.",
          "The bank reports an unfamiliar device registration.",
          "The same phone number is used for account recovery and financial authentication."
        ],
        "decision": "Should the trader assume it is only a network fault and wait?",
        "consequence": "If the number has been taken over, an attacker may attempt to receive authentication messages or reset linked accounts.",
        "response": "Use another trusted phone or internet connection to contact the mobile provider and bank through verified channels. Ask the provider to check for unauthorised SIM replacement or number transfer, secure the bank account and preserve all alerts."
      },
      {
        "type": "heading",
        "text": "Recognise social engineering and human warning signs"
      },
      {
        "type": "bullet-list",
        "title": "People and communication indicators",
        "items": [
          "A colleague is pressured to bypass normal approval procedures or share credentials.",
          "A supplier suddenly changes bank details or requests urgent payment to a new account.",
          "A supposed manager asks for gift cards, transfers or confidential files outside normal channels.",
          "A support representative asks for remote access, recovery phrases or one-time codes.",
          "A family member reports receiving messages that appear to come from a compromised account.",
          "A person threatens account closure or financial loss unless the user acts immediately."
        ]
      },
      {
        "type": "paragraph",
        "text": "Social engineering can be the first sign of a wider incident even when no technical compromise has yet been confirmed. Preserve the request and verify it through a separate trusted channel. For workplace payment changes, use the organisation's established independent confirmation process rather than replying to the same email thread."
      },
      {
        "type": "heading",
        "text": "Correlate evidence instead of relying on one alert"
      },
      {
        "type": "steps",
        "title": "Build a clearer picture from multiple indicators",
        "items": [
          "Start with the original report or alert and record when it was received.",
          "Verify the event inside the genuine account, device or service interface.",
          "Compare the event with the user's known actions, devices, travel and normal activity.",
          "Look for related evidence such as changed settings, unfamiliar sessions, outgoing messages or transaction records.",
          "Check whether other people, accounts or devices report connected symptoms.",
          "Record the source and time of each piece of evidence and note any uncertainty.",
          "Escalate when multiple indicators support a credible risk or when the possible impact is urgent."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Correlated evidence is stronger than an isolated symptom",
        "body": "An unfamiliar login location may be inaccurate. An unfamiliar successful login combined with changed recovery settings and messages the owner did not send is a much stronger warning pattern."
      },
      {
        "type": "scenario",
        "title": "A business supplier reports changed payment details",
        "setting": "A small business in Calabar receives an invoice from a regular supplier with new bank details.",
        "situation": "The email appears in the existing conversation and uses familiar wording. The supplier later calls using a known number and says no payment change was requested.",
        "evidence": [
          "The payment details differ from the previously verified supplier account.",
          "The supplier independently denies making the change.",
          "The email may have been sent from a compromised or spoofed account.",
          "The requested transfer would be difficult to recover once completed."
        ],
        "decision": "Should the business pay because the message appears in a familiar email conversation?",
        "consequence": "The payment may be diverted to an attacker-controlled account.",
        "response": "Stop the payment, preserve the email and invoice, notify the relevant internal contact and investigate the account through the authorised IT or email provider process. Continue supplier payments only after independently verifying the correct details."
      },
      {
        "type": "heading",
        "text": "Respond proportionately when an indicator is confirmed"
      },
      {
        "type": "steps",
        "title": "Initial protective actions",
        "items": [
          "If an account change is unauthorised, secure the account through the genuine provider and review active sessions.",
          "If a financial transaction is unauthorised, contact the bank, exchange or payment provider promptly through a verified route.",
          "If a device may be infected, avoid using it for sensitive account changes and seek trusted technical assistance.",
          "If information was exposed, identify what data and people may be affected and follow applicable reporting procedures.",
          "If a business service is disrupted, notify the authorised incident contact and protect essential operations using approved procedures.",
          "Preserve relevant evidence and record each action without including passwords, OTPs or recovery phrases.",
          "Warn people who may be targeted using a separate trusted communication channel."
        ]
      },
      {
        "type": "practical-action",
        "title": "Classify a set of incident indicators",
        "items": [
          "Use a fictional or redacted set of alerts, messages or activity records.",
          "Group each observation under account, device, financial, data, service, mobile-network or social-engineering indicators.",
          "Mark which observations are confirmed, suspected or have a plausible ordinary explanation.",
          "Identify which combinations provide stronger evidence of a possible incident.",
          "For each credible risk, write one proportionate action that can reduce harm without relying on an unverified contact.",
          "Identify the evidence that should be preserved and the appropriate person or organisation to notify.",
          "Explain what additional information would help distinguish an ordinary fault from a security incident."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Correlate indicators across sources",
        "body": "A responder compares identity-provider logs, device events, transaction records and user reports. Several consistent indicators can raise confidence that an incident is occurring, while isolated alerts require validation."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Look for patterns and verify independently",
        "body": "Unfamiliar activity deserves attention. Confirm it through official channels, record what you find and escalate credible compromise."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M29-L02-Q01",
          "prompt": "Which combination most strongly suggests an account may be compromised?",
          "options": [
            "A routine software update",
            "A low battery warning",
            "A single failed login from an unknown IP",
            "An unfamiliar successful sign-in and messages sent without the owner's knowledge"
          ],
          "correctOption": 3,
          "explanation": "An unexplained successful login combined with unauthorised account activity is strong evidence."
        },
        {
          "id": "CT-A08-M29-L02-Q02",
          "prompt": "How should you check a suspicious sign-in alert?",
          "options": [
            "Open the official service independently and review account activity",
            "Click the embedded link immediately",
            "Reply with your password",
            "Forward your OTP"
          ],
          "correctOption": 0,
          "explanation": "Independent navigation reduces the risk of following a phishing link."
        },
        {
          "id": "CT-A08-M29-L02-Q03",
          "prompt": "Does an unfamiliar location in a sign-in alert always prove an attacker is present?",
          "options": [
            "Yes, always",
            "Only if the alert has a logo",
            "No; network routing, travel and provider data can affect location estimates",
            "It proves the account is safe"
          ],
          "correctOption": 2,
          "explanation": "Location information can be imprecise; compare multiple indicators."
        },
        {
          "id": "CT-A08-M29-L02-Q04",
          "prompt": "What should you do if contacts receive fraudulent messages from your account?",
          "options": [
            "Ignore them",
            "Secure the account and warn contacts through another trusted channel",
            "Ask them to send money to test it",
            "Delete all evidence"
          ],
          "correctOption": 1,
          "explanation": "Contain the account and reduce harm to people who may be targeted."
        }
      ]
  },
  "CT-A08-M29-L03": {
    "lessonId": "CT-A08-M29-L03",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Before taking action, assess how urgent the incident is, what is affected and whether harm is continuing. Risk assessment is not about delaying response until every detail is known. It helps choose safe, proportionate actions and identify when a bank, service provider, employer, emergency service or specialist responder must be contacted immediately."
      },
      {
        "type": "heading",
        "text": "Assess impact and urgency"
      },
      {
        "type": "bullet-list",
        "title": "Questions to ask",
        "items": [
          "Is there an active unauthorised session, transfer or device-control event?",
          "Are funds, identity documents, sensitive records or safety-critical systems at risk?",
          "Which accounts, devices, people or business processes may be affected?",
          "Does the attacker appear to retain access or have the ability to cause more harm?",
          "Are other accounts linked through the same email, phone number or password?",
          "Is the incident personal, organisational or both?"
        ]
      },
      {
        "type": "heading",
        "text": "Use a practical priority model"
      },
      {
        "type": "paragraph",
        "text": "Treat ongoing financial transfers, exposed recovery phrases, active ransomware, compromised administrator accounts and threats to personal safety as urgent. A suspicious message that was not opened may require reporting and monitoring, but may not carry the same immediate impact as an account with confirmed unauthorised access. When uncertain, seek help from the relevant provider or responsible security team."
      },
      {
        "type": "scenario",
        "title": "A compromised business email account",
        "setting": "A small supplier in Lagos notices that a customer received a changed bank account number in an email thread.",
        "situation": "The supplier's email account may have been accessed. An invoice payment is due that afternoon, and the customer is asking whether to use the new account details.",
        "evidence": [
          "A payment instruction changed unexpectedly.",
          "The supplier did not authorise the change.",
          "The email account may be compromised.",
          "A financial transfer is imminent."
        ],
        "decision": "What is the most urgent risk to address?",
        "consequence": "If the customer pays the fraudulent account, funds may be difficult to recover and further customers may be targeted.",
        "response": "Immediately warn the customer through a separately verified phone number or channel not taken from the suspicious email. Ask them to pause payment, then secure the email account and notify the bank and relevant service providers."
      },
      {
        "type": "heading",
        "text": "Assess scope without overexposing data"
      },
      {
        "type": "steps",
        "title": "A proportionate risk assessment",
        "items": [
          "Identify the asset or person at risk: account, device, money, identity, data or service.",
          "Determine whether the threat is active, completed or only suspected.",
          "Estimate the potential impact if no action is taken immediately.",
          "Identify dependencies such as email-based password resets, shared devices or linked financial accounts.",
          "Prioritise actions that stop ongoing harm without destroying evidence.",
          "Decide who must be notified and use a verified contact route.",
          "Record uncertainty and reassess when new evidence appears."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not wait when money or safety is at immediate risk",
        "body": "Pause suspicious payments and contact the relevant bank, service provider or emergency support through a verified channel. Preserve evidence while taking urgent protective action."
      },
      {
        "type": "heading",
        "text": "Understand the difference between severity and priority"
      },
      {
        "type": "paragraph",
        "text": "Severity describes how serious the consequences could be. Priority describes how quickly the response should act, considering severity, likelihood, scope and time. A severe weakness may need planned remediation if it is not currently exposed, while a moderate issue may become urgent when an attacker is actively exploiting it. Priority is therefore a decision about what must happen first, not simply a label attached to a technical finding."
      },
      {
        "type": "bullet-list",
        "title": "Factors that influence incident priority",
        "items": [
          "Impact: possible financial loss, privacy harm, operational disruption, safety consequences or damage to trust.",
          "Likelihood: how credible the threat is, based on available evidence and exposure.",
          "Activity: whether unauthorised access, data transfer, encryption or financial movement is happening now.",
          "Scope: the number of people, accounts, devices, systems or locations affected.",
          "Exposure: whether sensitive information, privileged access or critical services are involved.",
          "Time sensitivity: whether a short response window exists before harm becomes harder to prevent.",
          "Recoverability: whether the affected asset or transaction can be restored or reversed.",
          "Dependencies: whether one compromised account or service can provide access to other important assets."
        ]
      },
      {
        "type": "heading",
        "text": "Use a simple priority classification"
      },
      {
        "type": "bullet-list",
        "title": "Illustrative response levels",
        "items": [
          "Critical: active theft, ongoing ransomware, exposed cryptocurrency recovery phrase with assets at risk, or a threat to personal safety. Act immediately and engage the relevant specialist or authority.",
          "High: confirmed unauthorised account access, sensitive data exposure or a compromised business account that could enable further harm. Contain promptly and escalate to the responsible team or provider.",
          "Moderate: credible suspicious activity with no confirmed ongoing access or loss, where further verification and timely protective action are needed.",
          "Low: an isolated, unverified alert with no supporting evidence and no apparent ongoing impact. Validate, document and monitor according to policy."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Priority labels are guides, not excuses to delay",
        "body": "Use your organisation's incident policy where one exists. When the impact could be severe or the situation is uncertain, escalate rather than independently downgrading the incident."
      },
      {
        "type": "heading",
        "text": "Identify what is affected and what depends on it"
      },
      {
        "type": "paragraph",
        "text": "A compromised email account can create risk beyond the inbox. It may be used to reset banking, social media, cloud storage or work accounts. A compromised phone number may affect accounts that rely on SMS recovery. A business administrator account may control multiple users, customer records or production services. Risk assessment should therefore map the affected asset and the important accounts or services connected to it."
      },
      {
        "type": "steps",
        "title": "Map the scope of a suspected incident",
        "items": [
          "Name the directly affected asset, such as a phone, email account, wallet, bank account, laptop or business service.",
          "Identify the owner and the person or team authorised to make decisions about it.",
          "List connected accounts and recovery methods that may also be exposed.",
          "Determine whether customer, employee, student or other third-party information may be involved.",
          "Check whether the event affects one person, a team, a whole organisation or an external service.",
          "Avoid accessing unrelated accounts or collecting personal information that is not needed for the assessment.",
          "Record what is known, what is suspected and what remains unknown."
        ]
      },
      {
        "type": "heading",
        "text": "Assess evidence and confidence carefully"
      },
      {
        "type": "paragraph",
        "text": "Separate observations from conclusions. 'A new sign-in appears at 09:14' is an observation. 'A named person stole the account' is an attribution claim that may not be supported. Preserve the original notification, record where it came from and verify it in the official service. Consider ordinary explanations such as shared networks, travel, synchronisation, software updates or provider errors. Do not let uncertainty about attribution prevent protective action when the risk itself is credible."
      },
      {
        "type": "bullet-list",
        "title": "A useful confidence scale",
        "items": [
          "Unverified: a report or alert has been received, but it has not yet been checked independently.",
          "Supported: one or more reliable sources support the concern, but important details remain unclear.",
          "Confirmed: reliable records or direct observations establish that unauthorised activity or an incident occurred.",
          "Unknown: the available information is insufficient to classify the event. State this openly and identify the next safe verification step."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not confuse confidence with impact",
        "body": "A low-confidence report can still describe a potentially critical event. Treat credible immediate danger cautiously, verify quickly and escalate while facts are being established."
      },
      {
        "type": "heading",
        "text": "Consider people, privacy and operational consequences"
      },
      {
        "type": "paragraph",
        "text": "Risk is not limited to the device or account. A compromised school account may expose learner records. A small business email incident may divert supplier payments and expose customer information. A personal identity-document leak may create risks of impersonation. Consider who could be harmed, what information is involved, whether essential services are affected and whether a formal reporting obligation may apply. Follow the relevant organisation's privacy, legal and incident-reporting procedures rather than making unsupported public claims."
      },
      {
        "type": "scenario",
        "title": "A school administrator account may be exposed",
        "setting": "A secondary school in Cross River State receives a warning that an administrator account downloaded a large number of learner records late at night.",
        "situation": "The administrator says they were not working at that time. The account has permission to access student details and staff records, but the school has not yet established whether the download was successful.",
        "evidence": [
          "The activity occurred outside the administrator's normal working pattern.",
          "The account has access to sensitive personal information.",
          "The account owner does not recognise the activity.",
          "The extent of any data access or copying is not yet confirmed."
        ],
        "decision": "What should determine the urgency and who should be involved?",
        "consequence": "If the account remains accessible to an unauthorised person, more records could be viewed or copied. Premature public claims could also expose private information or spread inaccurate details.",
        "response": "Escalate to the authorised school technology or incident lead immediately, verify the activity using approved logs, protect the account and preserve relevant records. Limit access to the investigation and follow the school's privacy and reporting procedures."
      },
      {
        "type": "heading",
        "text": "Choose actions that reduce harm without destroying evidence"
      },
      {
        "type": "steps",
        "title": "Turn assessment into safe priorities",
        "items": [
          "Stop an imminent payment or transfer using the bank's or provider's verified process.",
          "Protect a compromised account using a trusted device and the provider's official recovery or security procedure.",
          "Escalate suspected business, school or organisational incidents to the designated incident lead.",
          "Avoid wiping, factory-resetting or reinstalling a potentially affected device before appropriate evidence and response needs are considered.",
          "Do not confront a suspected attacker or attempt unauthorised counter-access.",
          "Preserve relevant messages, timestamps, transaction references and system records securely.",
          "Assign an owner and a next review time for every important action."
        ]
      },
      {
        "type": "paragraph",
        "text": "Protective action and evidence preservation can happen together. For example, a bank can be asked to secure an account while the account holder records transaction references and alert times. A security team can restrict a compromised account while retaining relevant authentication logs. If an immediate threat to life or physical safety exists, contact the appropriate emergency service first and follow its instructions."
      },
      {
        "type": "heading",
        "text": "Communicate the risk clearly"
      },
      {
        "type": "bullet-list",
        "title": "What an incident update should contain",
        "items": [
          "A short description of the observed event without speculation about who caused it.",
          "The time first observed and the time zone where relevant.",
          "The assets, accounts, people or services potentially affected.",
          "The known or possible impact, including whether harm appears ongoing.",
          "Actions already taken and any action that must happen immediately.",
          "The person or team responsible for the next step and how to reach them securely.",
          "A clear statement of what is not yet known."
        ]
      },
      {
        "type": "scenario",
        "title": "A crypto wallet recovery phrase may have been exposed",
        "setting": "A user in Ugep enters a wallet recovery phrase into a website advertised as a wallet synchronisation service.",
        "situation": "The user realises the website was not the wallet provider's official service. No unauthorised transfer is visible yet, but the phrase may have been copied.",
        "evidence": [
          "The recovery phrase was entered into an unverified website.",
          "A recovery phrase can provide control over the wallet.",
          "No theft has been confirmed, but an attacker may act later.",
          "The user's remaining assets may still be at risk."
        ],
        "decision": "Should the user classify this as low priority because no transaction has appeared?",
        "consequence": "Waiting for a visible loss may give an attacker time to move assets. A recovery phrase should be treated as compromised once disclosed to an untrusted party.",
        "response": "Use a clean, trusted device and a genuine wallet application to seek a safe recovery path. If assets remain, move them to a newly created secure wallet whose recovery phrase has never been exposed, following trusted wallet guidance. Never enter the old phrase into another recovery website or share it with support agents."
      },
      {
        "type": "practical-action",
        "title": "Create a short incident risk assessment",
        "items": [
          "Choose a fictional incident such as a suspicious bank transfer, compromised email account or exposed school record.",
          "Identify the affected asset, its owner and the important accounts or services connected to it.",
          "Describe the possible impact on money, privacy, operations, identity or safety.",
          "State whether the threat appears active, completed, suspected or unverified.",
          "Choose a provisional priority and explain which evidence supports it.",
          "List the first safe action, the person or provider to notify and the evidence to preserve.",
          "Write one important unknown and the next safe way to verify it.",
          "Review the assessment when new evidence changes the scope, impact or urgency."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Prioritisation balances impact, likelihood and time",
        "body": "Incident teams assess asset criticality, exposure, attacker capability, scope and ongoing activity. A high-impact event with active exploitation receives immediate containment even while the full investigation continues."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Prioritise ongoing harm first",
        "body": "Identify what is at risk, whether the threat is active and which action will reduce harm fastest without compromising evidence."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M29-L03-Q01",
          "prompt": "Which incident normally requires urgent action?",
          "options": [
            "A routine software update",
            "A harmless display preference change",
            "An active unauthorised financial transfer",
            "A planned password rotation"
          ],
          "correctOption": 2,
          "explanation": "An active financial transfer can cause immediate and difficult-to-reverse loss."
        },
        {
          "id": "CT-A08-M29-L03-Q02",
          "prompt": "A supplier receives an unexpected bank-account change request by email. What is the safest immediate action?",
          "options": [
            "Verify the change through a separately known contact route and pause payment",
            "Pay the new account",
            "Reply to the email asking for confirmation",
            "Assume the sender is genuine"
          ],
          "correctOption": 0,
          "explanation": "A separate verified channel helps prevent business email compromise payment fraud."
        },
        {
          "id": "CT-A08-M29-L03-Q03",
          "prompt": "Why should risk assessment be updated as evidence changes?",
          "options": [
            "The first assessment is always final",
            "It removes the need to preserve records",
            "It guarantees attribution",
            "New evidence can change the incident's scope, impact and urgency"
          ],
          "correctOption": 3,
          "explanation": "Incident assessment is provisional and should reflect reliable new information."
        },
        {
          "id": "CT-A08-M29-L03-Q04",
          "prompt": "What should guide immediate response priority?",
          "options": [
            "The loudest person in a group chat",
            "Potential impact, whether harm is active and the time available to act",
            "The number of screenshots",
            "The attacker's claimed identity"
          ],
          "correctOption": 1,
          "explanation": "Prioritisation focuses on harm, scope and ongoing threat."
        }
      ]
  },
  "CT-A08-M29-L04": {
    "lessonId": "CT-A08-M29-L04",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Containment aims to limit an incident and prevent it from spreading or causing additional harm. The correct action depends on the system, the type of compromise and the risk of destroying evidence. For a personal account, containment may mean ending unauthorised sessions. For a business network, it may require isolating affected devices under an approved response plan."
      },
      {
        "type": "heading",
        "text": "Understand containment"
      },
      {
        "type": "paragraph",
        "text": "Containment is different from eradication and recovery. Containment limits current exposure; eradication removes the cause or attacker access; recovery restores trusted operation. These activities should be planned so that a quick response does not destroy evidence or cause unnecessary disruption."
      },
      {
        "type": "bullet-list",
        "title": "Examples of proportionate containment",
        "items": [
          "Pause a suspicious payment and contact the bank through a verified number.",
          "Use a trusted device to secure an account and revoke unfamiliar sessions.",
          "Disable a compromised account through the provider's official process.",
          "Disconnect a suspected infected device from Wi-Fi or wired networks when safe and appropriate.",
          "Ask an organisation's IT or incident-response team to isolate an affected system.",
          "Warn contacts or customers through a verified alternate channel if they are being targeted."
        ]
      },
      {
        "type": "scenario",
        "title": "A ransomware warning on an office computer",
        "setting": "A staff member at a small organisation in Cross River sees a ransom message and files changing names.",
        "situation": "The staff member is tempted to keep using the computer to search for a decryption tool. Shared folders are accessible from the device.",
        "evidence": [
          "Files appear to be changing unexpectedly.",
          "A ransom message is visible.",
          "The device is connected to shared resources.",
          "The staff member is not authorised to administer the network."
        ],
        "decision": "What should the staff member do first?",
        "consequence": "Continuing to use the device or experimenting with tools may spread the impact or destroy useful evidence.",
        "response": "Stop using the device, disconnect it from network connections if this can be done safely under organisational guidance, do not delete files or run unknown tools, and immediately notify the authorised IT or incident-response contact."
      },
      {
        "type": "heading",
        "text": "Contain safely"
      },
      {
        "type": "steps",
        "title": "Containment checklist",
        "items": [
          "Stop the activity that may be causing immediate harm, such as a suspicious payment or unauthorised approval.",
          "Use a trusted device and verified service channel for account containment.",
          "Revoke unauthorised sessions or credentials using the provider's official controls.",
          "Isolate affected devices or network segments when safe and authorised.",
          "Notify the responsible organisation, bank, provider or response team promptly.",
          "Preserve relevant logs, alerts, transaction hashes and timestamps.",
          "Record each containment action, who performed it and when.",
          "Avoid wiping, reinstalling, deleting logs or confronting the suspected attacker unless directed by qualified responders."
        ]
      },
      {
        "type": "heading",
        "text": "Consider safety and authority"
      },
      {
        "type": "paragraph",
        "text": "Do not disconnect critical medical, industrial or safety systems without following the responsible organisation's emergency procedure. A personal user should not attempt disruptive actions on a network they do not own or administer. If there is a risk to physical safety, prioritise people and contact appropriate emergency support."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Containment is not permission to destroy evidence",
        "body": "Do not wipe or reset affected devices as a first reaction. Preserve evidence and involve the responsible technical team, especially in business or safety-critical environments."
      },
      {
        "type": "heading",
        "text": "Choose the right containment boundary"
      },
      {
        "type": "paragraph",
        "text": "Containment should be broad enough to stop the threat but narrow enough to avoid unnecessary damage. A single compromised personal account may require session revocation and credential recovery. A business laptop showing signs of ransomware may need network isolation by authorised IT staff. If several systems share credentials, cloud storage or network access, responders must consider whether the incident has moved beyond the first device."
      },
      {
        "type": "bullet-list",
        "title": "Match containment to the affected asset",
        "items": [
          "Email or social account: use the official security controls to end unfamiliar sessions, secure recovery methods and prevent further impersonation.",
          "Bank or payment account: contact the provider through a verified channel, request appropriate account protection and pause suspicious transactions.",
          "Cryptocurrency wallet: treat a disclosed recovery phrase as compromised; seek safe transfer guidance from trusted wallet documentation and never share the phrase again.",
          "Personal device: stop sensitive activity and seek trusted technical help; avoid installing unverified cleaners or remote-access tools.",
          "Business endpoint: follow the organisation's isolation procedure and notify the authorised incident team.",
          "Cloud or shared service: use approved administrative controls to restrict affected access while preserving audit records.",
          "Public-facing website: escalate to the authorised hosting or security team before making changes that could erase logs or disrupt legitimate users."
        ]
      },
      {
        "type": "heading",
        "text": "Contain account compromise"
      },
      {
        "type": "steps",
        "title": "Secure an account using trusted access",
        "items": [
          "Use a device you believe is safe and access the service through its official application or a known address.",
          "If you can still sign in, review active sessions and revoke sessions you cannot recognise.",
          "Change the password to a unique one that is not reused elsewhere, following the provider's recovery guidance.",
          "Check recovery email addresses, phone numbers, multi-factor methods, forwarding rules and connected applications for unauthorised changes.",
          "Enable or restore strong multi-factor authentication using a method supported by the provider.",
          "Secure the email account and phone number used to recover other important accounts.",
          "Notify contacts who may have received fraudulent messages, using a separate trusted channel.",
          "If access has been lost, use the official account-recovery process and warn the provider about suspected compromise."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not change passwords from a device you still suspect is compromised",
        "body": "A malicious application or remote-access attacker may capture new credentials. Use a trusted device and seek technical assistance where necessary."
      },
      {
        "type": "heading",
        "text": "Contain financial and cryptocurrency incidents"
      },
      {
        "type": "paragraph",
        "text": "Speed matters when money may still be moving. Contact the bank, card issuer, mobile-money provider, exchange or payment service using contact details independently obtained from its official source. Ask what protective steps are available, such as blocking a card, restricting transfers, securing a profile or flagging a transaction. Provide transaction references and relevant times, but never disclose a password, OTP, PIN or recovery phrase to someone claiming to help."
      },
      {
        "type": "bullet-list",
        "title": "Financial containment priorities",
        "items": [
          "Pause or stop a pending payment where the provider's process allows it.",
          "Report unauthorised transactions immediately and request a case or reference number.",
          "Secure compromised banking, email and mobile-network accounts that may enable further access.",
          "Preserve receipts, transaction IDs, wallet addresses and relevant timestamps.",
          "For cryptocurrency, understand that confirmed blockchain transfers are generally difficult or impossible to reverse; alert the relevant exchange or service promptly if one is involved.",
          "Beware of recovery agents who demand upfront fees, remote access or secret credentials."
        ]
      },
      {
        "type": "scenario",
        "title": "A suspicious transfer from a mobile banking account",
        "setting": "A market trader in Port Harcourt notices a transfer notification for a transaction they did not authorise.",
        "situation": "The trader still has access to the banking application and is receiving calls from someone claiming to be bank support who asks for an OTP to stop the transfer.",
        "evidence": [
          "A transaction was not authorised by the account holder.",
          "The caller's identity has not been verified.",
          "The caller is requesting a one-time authentication code.",
          "The account may remain exposed to further transactions."
        ],
        "decision": "What should the trader do immediately?",
        "consequence": "Sharing the OTP could authorise another transaction or give the caller additional account access.",
        "response": "End the call without sharing any code. Contact the bank using the number in its official application, card or independently verified website. Report the transaction, request appropriate account protection and preserve the transaction reference and alert."
      },
      {
        "type": "heading",
        "text": "Contain suspected malware and ransomware"
      },
      {
        "type": "paragraph",
        "text": "For a personal device, stop entering passwords or conducting financial activity on it and seek help from a trusted technician. For an organisation, notify the authorised response team and follow its isolation procedure. Disconnecting a device from Wi-Fi or wired networks may reduce communication or spread, but do not improvise on medical, industrial, public-safety or other critical systems. Follow the responsible operator's emergency instructions."
      },
      {
        "type": "bullet-list",
        "title": "Actions to avoid during malware containment",
        "items": [
          "Do not download random removal tools or decryptors from search results or social media.",
          "Do not delete ransom notes, suspicious files or system logs simply to make the screen look normal.",
          "Do not connect backup drives to a device that may still be infected.",
          "Do not continue using shared folders or removable media without guidance.",
          "Do not power off or restart critical equipment unless the authorised response procedure directs it.",
          "Do not pay a ransom or negotiate on behalf of an organisation without authorised decision-makers and expert advice."
        ]
      },
      {
        "type": "heading",
        "text": "Contain data exposure and impersonation"
      },
      {
        "type": "steps",
        "title": "Reduce further exposure",
        "items": [
          "Identify the exposed link, account, folder or communication channel.",
          "Use authorised controls to revoke public sharing or restrict access where safe.",
          "Preserve the sharing settings, relevant access records and a copy of the notification.",
          "Notify the organisation's privacy, security or incident lead if personal or confidential information may be involved.",
          "Warn affected people only through an approved communication route and avoid publishing sensitive details.",
          "Check whether the exposed information enables password resets, impersonation, financial fraud or physical risk.",
          "Follow the organisation's incident reporting and legal requirements; do not make unsupported claims about the number of affected people."
        ]
      },
      {
        "type": "scenario",
        "title": "A public link exposes learner records",
        "setting": "A school staff member discovers that a cloud folder containing learner records can be opened by anyone with its link.",
        "situation": "The folder was shared to make a report easier to distribute. The staff member does not know who has opened or downloaded the files.",
        "evidence": [
          "The folder contains personal information.",
          "The sharing setting permits access beyond the intended recipients.",
          "The link may already have been forwarded.",
          "The number of people who accessed the information is not yet known."
        ],
        "decision": "How can the school reduce exposure without destroying useful records?",
        "consequence": "Leaving the link public may allow further access, while deleting the folder could destroy information needed to understand the incident.",
        "response": "Notify the authorised school technology or privacy lead. Use approved controls to restrict the link, preserve relevant sharing and access records, identify the information involved and follow the school's reporting procedure."
      },
      {
        "type": "heading",
        "text": "Coordinate containment in an organisation"
      },
      {
        "type": "bullet-list",
        "title": "Good coordination practices",
        "items": [
          "Assign a clear incident lead or use the organisation's established escalation structure.",
          "Give staff simple instructions about what to stop, what to preserve and whom to contact.",
          "Use a trusted communication channel if email or collaboration accounts may be compromised.",
          "Record who approved significant containment decisions and when they occurred.",
          "Coordinate with service providers, banks, hosting companies or network operators through verified contacts.",
          "Keep containment actions proportionate to the affected system and its operational importance.",
          "Avoid public speculation, blame or disclosure of sensitive technical details."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Authority matters",
        "body": "Only people with the appropriate responsibility should make disruptive changes to organisational systems. An employee who notices an incident should report it promptly and follow safe instructions rather than independently administering the network."
      },
      {
        "type": "heading",
        "text": "Record containment actions and reassess"
      },
      {
        "type": "paragraph",
        "text": "Containment is not complete simply because one alert disappears. Confirm whether the unauthorised activity has stopped, whether other accounts or devices remain exposed and whether new evidence changes the scope. Keep a concise action log with the time, person responsible, system affected, action taken, reason and result. This helps the response team avoid repeating risky steps and provides a reliable handover to investigation and recovery."
      },
      {
        "type": "practical-action",
        "title": "Build a safe containment plan",
        "items": [
          "Choose a fictional incident involving an account, device, payment, data exposure or business service.",
          "Identify the asset at risk and whether the threat is still active.",
          "Select the narrowest safe containment action that can reduce further harm.",
          "Identify who is authorised to carry out or approve the action.",
          "Name the trusted device, provider or communication channel that should be used.",
          "List evidence that must be preserved before, during or after containment.",
          "Identify one action that should not be taken because it could destroy evidence or create safety or operational harm.",
          "Write how you would confirm that the immediate exposure has been reduced and when the risk should be reassessed."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Containment decisions are environment-specific",
        "body": "Responders balance lateral movement, data exfiltration, service availability and evidence preservation. Isolation can reduce spread, but poorly planned shutdowns may destroy volatile evidence or interrupt essential services."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Limit harm without making new harm",
        "body": "Stop ongoing exposure, use authorised controls, preserve evidence and involve the right response team."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M29-L04-Q01",
          "prompt": "What is the main purpose of containment?",
          "options": [
            "To punish the attacker",
            "To limit ongoing exposure and prevent additional harm",
            "To erase every log",
            "To restore all systems immediately"
          ],
          "correctOption": 1,
          "explanation": "Containment limits the incident; eradication and recovery are separate stages."
        },
        {
          "id": "CT-A08-M29-L04-Q02",
          "prompt": "A staff member sees ransomware on a work computer. What is the safest response?",
          "options": [
            "Run an unknown decryption tool",
            "Delete the ransom note and logs",
            "Continue using shared folders",
            "Notify the authorised response team and follow safe isolation guidance"
          ],
          "correctOption": 3,
          "explanation": "Unauthorised experimentation can worsen spread or destroy evidence."
        },
        {
          "id": "CT-A08-M29-L04-Q03",
          "prompt": "Why should a user avoid wiping an affected device immediately?",
          "options": [
            "It may destroy evidence needed to understand and investigate the incident",
            "It always makes the device faster",
            "It automatically restores backups",
            "It is required by every provider"
          ],
          "correctOption": 0,
          "explanation": "Evidence and logs may be important for investigation and recovery decisions."
        },
        {
          "id": "CT-A08-M29-L04-Q04",
          "prompt": "Should an ordinary employee disconnect a critical safety system without guidance?",
          "options": [
            "Yes, always",
            "Only if a chat group recommends it",
            "No; follow the responsible emergency procedure and prioritise physical safety",
            "Yes, then delete the logs"
          ],
          "correctOption": 2,
          "explanation": "Containment must account for safety, authority and operational impact."
        }
      ]
  },
  "CT-A08-M29-L05": {
    "lessonId": "CT-A08-M29-L05",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Recovery should begin only after the immediate threat is understood and controlled. Rushing to reset devices, restore backups or reconnect accounts can reintroduce the attacker or permanently remove evidence. Prepare a safe recovery plan, confirm that recovery sources are trustworthy and change exposed credentials from a trusted environment."
      },
      {
        "type": "heading",
        "text": "Understand the stages before recovery"
      },
      {
        "type": "bullet-list",
        "title": "A careful sequence",
        "items": [
          "Contain: limit ongoing access, transfers or spread.",
          "Preserve: secure relevant records and evidence.",
          "Assess: understand likely entry point, affected assets and exposed credentials.",
          "Eradicate: remove malicious access or software using qualified guidance.",
          "Recover: restore clean systems and accounts using trusted backups and verified configurations.",
          "Monitor: watch for repeat access, suspicious activity or failed recovery controls."
        ]
      },
      {
        "type": "heading",
        "text": "Protect backups and restoration sources"
      },
      {
        "type": "paragraph",
        "text": "A backup is useful only if it is available, intact and not itself compromised. Confirm its date, integrity and separation from the affected environment. Do not reconnect a restored device to a network until the cause of compromise has been addressed and security controls are in place."
      },
      {
        "type": "scenario",
        "title": "A compromised laptop and an old backup",
        "setting": "A small organisation in Ugep suspects that a staff laptop was infected after an attachment was opened.",
        "situation": "A manager wants to wipe the laptop and restore every file from a USB drive that has remained connected to the laptop throughout the incident.",
        "evidence": [
          "The device may contain useful evidence.",
          "The USB drive was connected during the suspected compromise.",
          "The backup has not been checked for integrity or malware.",
          "The entry point and scope are not yet understood."
        ],
        "decision": "Should the manager immediately restore the USB backup?",
        "consequence": "The backup may be infected or altered, and restoration may erase evidence needed to determine what happened.",
        "response": "Preserve the affected device and evidence, isolate it under authorised guidance, assess the backup separately and involve the responsible technical team before restoring data."
      },
      {
        "type": "heading",
        "text": "Recover accounts and services safely"
      },
      {
        "type": "steps",
        "title": "Before restoring access",
        "items": [
          "Confirm the incident is contained and the recovery environment is trusted.",
          "Preserve logs, alerts, transaction records and other relevant evidence.",
          "Identify which passwords, recovery channels, API keys, sessions or wallet secrets may be exposed.",
          "Change compromised credentials from a trusted device and revoke unauthorised sessions.",
          "Restore from a verified clean backup or reinstall using official software and approved procedures.",
          "Apply updates and re-establish multi-factor authentication and least-privilege access.",
          "Validate important files, account settings, payment details and security controls before resuming normal use.",
          "Monitor for recurring alerts, unauthorised access and unexpected changes."
        ]
      },
      {
        "type": "heading",
        "text": "Special care with self-custody wallets"
      },
      {
        "type": "paragraph",
        "text": "If a wallet recovery phrase or private key may have been exposed, changing an application password is not enough. Treat the wallet as compromised and follow the genuine wallet's documented process to establish a new secure wallet and move remaining assets only after verifying the destination, network and transaction. Never enter the exposed phrase into a recovery website."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not restore from an unverified backup",
        "body": "A connected backup may have been affected by the same incident. Verify its integrity and obtain qualified guidance before restoring or wiping systems."
      },
      {
        "type": "heading",
        "text": "Confirm that recovery can safely begin"
      },
      {
        "type": "paragraph",
        "text": "Recovery is not simply switching a device back on or signing in again. Before restoration, establish that the immediate threat has been contained, the affected systems and accounts are understood well enough to make safe decisions, and the recovery source can be trusted. If an attacker still controls an administrator account, remote-access tool, email recovery channel or network service, restored systems may be compromised again."
      },
      {
        "type": "bullet-list",
        "title": "Questions to answer before recovery",
        "items": [
          "Has the known unauthorised activity stopped, and how was that confirmed?",
          "Are affected accounts, devices and services identified, including connected systems?",
          "Has the likely entry point or active access path been addressed?",
          "Have relevant logs, alerts, messages and transaction records been preserved?",
          "Are recovery backups or installation sources independent of the affected environment?",
          "Are exposed passwords, tokens, keys and recovery methods identified for replacement?",
          "Who is authorised to approve restoration and communicate that services are safe to use?"
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not confuse a quiet system with a clean system",
        "body": "An attacker may stop activity temporarily or lose one access path while retaining another. Look for reliable confirmation and involve qualified responders before reconnecting important systems."
      },
      {
        "type": "heading",
        "text": "Preserve evidence before changing the environment"
      },
      {
        "type": "paragraph",
        "text": "Reinstallation, factory reset, log deletion and restoration can change or remove information that responders need. Before making destructive changes, preserve relevant records using the organisation's process or a qualified specialist's guidance. For a personal user, keep original alerts, emails, transaction references and a written timeline. Do not attempt complex forensic collection if doing so could worsen the incident or exceed your authority."
      },
      {
        "type": "bullet-list",
        "title": "Useful recovery-related records",
        "items": [
          "The date and time the incident was discovered and when important actions were taken.",
          "Security alerts, sign-in notifications and relevant account activity records.",
          "Transaction references, payment receipts, wallet addresses and blockchain transaction IDs where relevant.",
          "Device identifiers and a description of unusual behaviour, without exposing passwords or secret keys.",
          "Backup names, creation dates, storage locations and verification results.",
          "The names or roles of people who approved containment, restoration or credential changes.",
          "A record of what has been changed, rebuilt, restored or left offline."
        ]
      },
      {
        "type": "heading",
        "text": "Evaluate backups and recovery sources"
      },
      {
        "type": "paragraph",
        "text": "A backup should be assessed for integrity, age, completeness and exposure. A copy stored on the same computer or continuously connected drive may have been encrypted, deleted or altered by the same attacker. A cloud backup may also be affected if the compromised account controlled it. Use an independent, trusted environment and approved scanning or validation procedures. Do not assume a file is clean solely because it has a familiar name or was created before the incident."
      },
      {
        "type": "steps",
        "title": "Check a backup before relying on it",
        "items": [
          "Identify the backup's source, creation time, owner and storage location.",
          "Determine whether the backup was connected to or accessible from affected systems during the incident.",
          "Check that the storage account and administrative controls have not been compromised.",
          "Verify integrity using approved checks, such as trusted provider validation or organisation-approved integrity checks.",
          "Scan or test restoration in an isolated environment where qualified staff can do so safely.",
          "Confirm that required files and configurations are present and that the backup predates the compromise where appropriate.",
          "Document limitations and obtain approval before using the backup for production restoration."
        ]
      },
      {
        "type": "heading",
        "text": "Plan credential and access recovery"
      },
      {
        "type": "paragraph",
        "text": "Credential changes should happen from a trusted device and in a deliberate order. Secure the primary email account and recovery phone number because they may control password resets for other services. Revoke unauthorised sessions, replace exposed passwords and rotate affected API keys, access tokens, certificates or service credentials through the authorised process. Do not reuse a password that may have been exposed, and do not paste secrets into tickets, chat messages or incident reports."
      },
      {
        "type": "bullet-list",
        "title": "Access items that may need review or replacement",
        "items": [
          "Passwords for affected accounts and any other account where the same password was reused.",
          "Active sessions, remembered devices and trusted browser sessions.",
          "Recovery email addresses, phone numbers and multi-factor authentication methods.",
          "API keys, application passwords, service tokens and cloud access credentials.",
          "Administrator and privileged user accounts, including delegated access.",
          "Remote-access tools, connected applications, mailbox forwarding rules and authorised devices.",
          "Wallet recovery phrases or private keys that may have been disclosed, handled only through trusted wallet procedures."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Prioritise the accounts that control other accounts",
        "body": "Secure primary email, mobile-number recovery and administrator access before treating downstream accounts as fully trusted. Otherwise, an attacker may use a remaining recovery path to regain access."
      },
      {
        "type": "heading",
        "text": "Rebuild and restore in a controlled way"
      },
      {
        "type": "steps",
        "title": "A safer restoration sequence",
        "items": [
          "Use official installation media, trusted software repositories or the organisation's approved deployment images.",
          "Apply supported security updates before exposing the restored system to untrusted networks.",
          "Remove or disable unnecessary accounts, services, extensions and remote-access paths.",
          "Restore only the required data from a verified source, following the approved sequence.",
          "Recreate access using unique credentials, multi-factor authentication and least-privilege permissions.",
          "Validate configurations, security tools, network rules and backup jobs before returning the system to normal use.",
          "Test essential business or personal functions in a controlled way and record the results.",
          "Reconnect systems in stages with monitoring and an agreed rollback or escalation plan."
        ]
      },
      {
        "type": "paragraph",
        "text": "For a business, restoration should be coordinated with system owners and the incident lead. A critical service may need a staged return so that one clean system is validated before dependent services reconnect. For a personal device, use the manufacturer's or provider's official recovery guidance and seek qualified support if there is uncertainty about persistent malware or account compromise."
      },
      {
        "type": "heading",
        "text": "Special considerations for cryptocurrency wallets"
      },
      {
        "type": "paragraph",
        "text": "A wallet recovery phrase or private key is a control secret, not merely a password for an application. If it has been entered into an untrusted website, sent to another person or stored in an exposed location, assume it may be compromised. Use a trusted device and the wallet's genuine documentation to create a new wallet with a newly generated phrase. Verify the application, network and destination address carefully before moving remaining assets. Never type the exposed phrase into a recovery service, browser form or support chat, and never assume changing the app PIN protects the old wallet."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Beware of fake recovery assistance",
        "body": "Scammers target people after wallet theft or account compromise. Do not pay an unsolicited recovery agent, install remote-access software for a stranger or disclose a phrase, private key, password or OTP."
      },
      {
        "type": "scenario",
        "title": "A business backup may share the same compromise",
        "setting": "A small business in Calabar discovers that its shared files were encrypted after a staff account was compromised.",
        "situation": "The manager finds a backup drive that was connected to the file server throughout the incident and wants to restore it immediately so staff can resume work.",
        "evidence": [
          "The backup drive was accessible from the affected environment.",
          "The cause and full scope of the compromise are still under investigation.",
          "The backup has not been tested or checked for integrity.",
          "The business needs its records but must avoid restoring malicious or encrypted content."
        ],
        "decision": "What should happen before the backup is used?",
        "consequence": "Restoring an affected backup may reintroduce encrypted or malicious files and cause another outage.",
        "response": "Keep the backup separate, preserve the affected systems and involve the authorised technical responder. Verify the backup's integrity and test restoration in an isolated environment before approving its use."
      },
      {
        "type": "heading",
        "text": "Validate recovery before declaring the incident resolved"
      },
      {
        "type": "bullet-list",
        "title": "Recovery validation checks",
        "items": [
          "Confirm that the original suspicious activity has stopped and no known unauthorised session remains.",
          "Check that restored data is complete, usable and from a trusted source.",
          "Verify that security updates, protection tools and access controls are active.",
          "Confirm that exposed credentials and recovery methods have been replaced or secured.",
          "Test important account, business and user functions with authorised people.",
          "Check that backups, logging and alerts are operating as expected.",
          "Agree who will monitor the restored environment and how new suspicious activity will be escalated."
        ]
      },
      {
        "type": "heading",
        "text": "Prepare for a monitored return to normal operations"
      },
      {
        "type": "paragraph",
        "text": "Recovery should include a period of heightened monitoring. Watch for repeated sign-in attempts, newly created accounts, unusual outbound traffic, unexpected payment instructions, altered security settings or recurrence of the original symptoms. Keep a record of monitoring ownership and the conditions that would trigger renewed containment. A service should be declared restored only by the responsible owner or incident lead, based on evidence that it is operating safely."
      },
      {
        "type": "scenario",
        "title": "A compromised email account appears normal again",
        "setting": "A community organisation in Yakurr regains access to its email account after an unauthorised sign-in.",
        "situation": "The password has been changed, but the team has not reviewed forwarding rules, connected applications or recovery phone numbers. Members are ready to resume sending sensitive documents.",
        "evidence": [
          "The account can be accessed again.",
          "Other access paths have not yet been reviewed.",
          "The organisation has not confirmed that unfamiliar sessions were revoked.",
          "Sensitive documents are regularly exchanged through the account."
        ],
        "decision": "Is successful sign-in enough to declare recovery complete?",
        "consequence": "An attacker may retain access through a forwarding rule, connected application or recovery method and continue receiving information.",
        "response": "Review account settings, revoke unauthorised sessions and connected access, secure recovery methods and validate the account through the provider's official controls. Resume sensitive use only after the responsible person confirms the account is secure."
      },
      {
        "type": "practical-action",
        "title": "Prepare a pre-recovery decision checklist",
        "items": [
          "Choose a fictional incident involving a compromised account, infected device, data exposure or wallet compromise.",
          "List the evidence that must be preserved before any reset, wipe or restoration.",
          "Identify the likely entry point and the access paths that must be closed.",
          "Describe how the backup or recovery source will be checked for integrity and exposure.",
          "List credentials, sessions and recovery methods that need to be secured or replaced.",
          "Write the order in which systems or accounts should be restored and who must approve each step.",
          "Define the tests that will show the restored service is safe and usable.",
          "Specify what activity should be monitored and who will respond if suspicious activity returns."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Recovery is a controlled return to trust",
        "body": "A recovery plan validates the restoration source, removes persistence, rotates exposed credentials, rebuilds controls and monitors for recurrence. Restoring service without addressing the root cause can allow the incident to return."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Recover only from trusted sources",
        "body": "Preserve evidence, verify backups, remove the cause and monitor restored accounts and systems."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M29-L05-Q01",
          "prompt": "Why should a backup connected during a suspected malware incident be checked before restoration?",
          "options": [
            "All USB drives are automatically clean",
            "It always contains the newest files",
            "It removes the need to investigate",
            "It may have been affected by the same compromise"
          ],
          "correctOption": 3,
          "explanation": "Connected backups may be exposed to the same malware or unauthorised changes."
        },
        {
          "id": "CT-A08-M29-L05-Q02",
          "prompt": "What should happen before restoring normal operations?",
          "options": [
            "Restore immediately without checking",
            "Confirm containment, assess the cause and verify clean recovery sources",
            "Delete all evidence",
            "Reconnect every device at once"
          ],
          "correctOption": 1,
          "explanation": "Recovery should follow containment and assessment."
        },
        {
          "id": "CT-A08-M29-L05-Q03",
          "prompt": "If a wallet recovery phrase is exposed, is changing the wallet app password sufficient?",
          "options": [
            "No; treat the wallet as compromised and follow trusted wallet recovery guidance",
            "Yes, always",
            "Yes, if the phone is restarted",
            "No action is possible"
          ],
          "correctOption": 0,
          "explanation": "The phrase may allow wallet restoration independently of the app password."
        },
        {
          "id": "CT-A08-M29-L05-Q04",
          "prompt": "Why monitor after recovery?",
          "options": [
            "To guarantee that no attack can ever happen",
            "To delete old transaction records",
            "To detect repeat access or unresolved weaknesses",
            "To avoid applying updates"
          ],
          "correctOption": 2,
          "explanation": "Monitoring can reveal persistence, recurrence or incomplete remediation."
        }
      ]
  },
  "CT-A08-M29-L06": {
    "lessonId": "CT-A08-M29-L06",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A personal incident response plan helps you act under pressure without guessing. It records who to contact, which accounts and devices matter, how to preserve evidence and how to protect money and identity. A useful plan is short, accessible offline and reviewed when your devices, providers or circumstances change."
      },
      {
        "type": "heading",
        "text": "Build your personal response plan"
      },
      {
        "type": "bullet-list",
        "title": "Include these essentials",
        "items": [
          "A trusted secondary email or contact method.",
          "Official support links and phone numbers for banks, exchanges, mobile operators and important account providers.",
          "A list of critical accounts and the recovery channels they depend on, without storing passwords or recovery phrases in the plan.",
          "Steps for securing email, banking, social, cloud and wallet accounts.",
          "A safe place to preserve incident notes, transaction hashes and screenshots.",
          "Trusted family, workplace or organisational contacts who may need to be warned.",
          "Local reporting and emergency contacts appropriate to the incident."
        ]
      },
      {
        "type": "heading",
        "text": "Prepare before an incident"
      },
      {
        "type": "paragraph",
        "text": "Keep recovery information in a secure, separate location. Use a password manager and multi-factor authentication where appropriate. Ensure backups are current and tested. Know how to contact your bank and mobile operator without relying on the potentially compromised phone or email account. For an organisation, define who can authorise device isolation, customer notification and service restoration."
      },
      {
        "type": "scenario",
        "title": "A phone is lost during a trip",
        "setting": "A user travelling between Calabar and Uyo discovers that their phone is missing.",
        "situation": "The phone contains active email, banking and social sessions. The user cannot access their usual authentication app and does not remember the official support numbers.",
        "evidence": [
          "The device is physically missing.",
          "Several important accounts may remain signed in.",
          "The primary authentication device is unavailable.",
          "The user has no readily accessible response contact list."
        ],
        "decision": "What would make the response faster and safer?",
        "consequence": "Without a prepared plan, the user may waste time searching for unofficial support contacts or fail to secure exposed sessions promptly.",
        "response": "Use a trusted alternative device and pre-identified official support channels. Contact the mobile operator and relevant financial providers, secure critical accounts, revoke sessions where supported and record the incident."
      },
      {
        "type": "heading",
        "text": "Keep the plan practical"
      },
      {
        "type": "steps",
        "title": "Create and maintain your plan",
        "items": [
          "List your most important accounts, devices and financial services.",
          "Identify a secure secondary contact method that does not depend on your primary phone.",
          "Save verified support routes offline in a protected location.",
          "Document how to report a lost SIM, phone, bank card or compromised account.",
          "Decide where non-secret incident evidence will be stored.",
          "Test your backup and account recovery arrangements without exposing secrets.",
          "Review the plan after changing providers, devices, phone numbers or recovery methods.",
          "For work accounts, know the organisation's incident escalation route and your authority limits."
        ]
      },
      {
        "type": "heading",
        "text": "Protect the plan itself"
      },
      {
        "type": "paragraph",
        "text": "Do not place passwords, OTPs, private keys, wallet recovery phrases or full payment credentials in an ordinary incident checklist. The plan should tell you where to find secure recovery material, not expose the material itself. Limit access to sensitive incident records and avoid posting details publicly."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "An incident plan must not become a secrets list",
        "body": "Keep passwords, OTPs, recovery phrases and private keys out of the plan. Store recovery material separately using a secure method."
      },
      {
        "type": "heading",
        "text": "Understand what your plan is designed to do"
      },
      {
        "type": "paragraph",
        "text": "A personal incident response plan is a practical guide for the first hours of a security problem. It helps you remember what to protect, which trusted contacts to use, how to avoid common mistakes and where to record important facts. It is not a guarantee that an attack will never happen, a substitute for professional assistance or a place to store passwords and wallet secrets. Keep it short enough to use under pressure and detailed enough to guide your first safe decisions."
      },
      {
        "type": "bullet-list",
        "title": "The plan should answer five questions",
        "items": [
          "What matters most? Identify the accounts, devices, financial services, records and people that would cause the greatest harm if compromised.",
          "How will I get help? Record independently verified support routes and trusted people who can assist.",
          "What should I do first? Write simple steps for a lost device, compromised account, suspicious transaction or exposed information.",
          "What evidence should I preserve? Note how to record alerts, dates, transaction references and relevant messages without exposing secrets.",
          "How will I continue if my main phone or email is unavailable? Identify safe alternative access and communication arrangements."
        ]
      },
      {
        "type": "heading",
        "text": "Map your most important digital assets"
      },
      {
        "type": "paragraph",
        "text": "Start with the accounts and services that control access to other things. Your primary email may reset social, cloud and financial accounts. Your phone number may receive authentication messages. A password manager may contain credentials for many services. A business administrator account may control staff access and customer information. A self-custody wallet may be controlled by a recovery phrase. Record the service name, purpose, recovery dependency and official support route—but never write the secret itself in the plan."
      },
      {
        "type": "bullet-list",
        "title": "Prioritise assets by their role",
        "items": [
          "Identity and recovery: primary email, mobile number, password manager and identity-provider accounts.",
          "Financial: bank accounts, cards, payment applications, mobile money and cryptocurrency exchange accounts.",
          "Personal and communication: social media, messaging, photo storage and cloud documents.",
          "Devices: phones, laptops, tablets and any device used to approve sign-ins or payments.",
          "Work and education: organisation email, school platforms, shared drives and administrator-managed accounts.",
          "Digital assets: self-custody wallets, hardware wallets and the trusted documentation needed to use them safely."
        ]
      },
      {
        "type": "heading",
        "text": "Prepare independent ways to communicate"
      },
      {
        "type": "paragraph",
        "text": "If your email account or phone is compromised, messages sent through that same account may reach the attacker. Choose at least one trusted alternative route for contacting family, your employer, your bank or other essential providers. Store official support details in a protected offline location and verify them before an incident. Do not rely on phone numbers sent by an unknown caller, a suspicious message or a search advertisement."
      },
      {
        "type": "steps",
        "title": "Prepare trusted contact routes",
        "items": [
          "Identify a trusted person who can help you communicate if your primary device is lost.",
          "Record official support routes for your bank, mobile operator and important account providers.",
          "Check each contact route using the provider's genuine website, application, card or official documentation.",
          "Save essential details in a protected offline location that is accessible when your main phone is unavailable.",
          "Agree on a simple way for family or colleagues to verify an urgent request that appears to come from you.",
          "Avoid publishing the contact list or storing it in an account that depends entirely on the device it is meant to protect."
        ]
      },
      {
        "type": "heading",
        "text": "Write short response playbooks for likely incidents"
      },
      {
        "type": "bullet-list",
        "title": "Lost or stolen phone",
        "items": [
          "Use a trusted alternative device to contact the mobile operator through a verified route.",
          "Ask about suspending the SIM or protecting the number if unauthorised use is suspected.",
          "Contact financial providers if banking or payment applications may be exposed.",
          "Secure primary email and important accounts, revoke sessions where supported and use official device-finding or locking features.",
          "Record when and where the device was last known to be safe and what actions were taken."
        ]
      },
      {
        "type": "bullet-list",
        "title": "Compromised email or social account",
        "items": [
          "Use a trusted device and open the provider's official application or known website address.",
          "Review unfamiliar sessions, recovery details, forwarding rules and connected applications.",
          "Secure the account and revoke unauthorised access using official controls.",
          "Secure the email or phone recovery channels that protect other accounts.",
          "Warn contacts through another trusted channel if fraudulent messages may have been sent."
        ]
      },
      {
        "type": "bullet-list",
        "title": "Suspicious bank or payment transaction",
        "items": [
          "Do not share an OTP, PIN, password or card security code with a caller or message sender.",
          "Contact the bank or payment provider using an independently verified official route.",
          "Ask what protective steps are available and report the transaction promptly.",
          "Preserve the transaction reference, amount, time and relevant notification.",
          "Keep the case or report reference and follow the provider's official dispute process."
        ]
      },
      {
        "type": "bullet-list",
        "title": "Exposed cryptocurrency wallet recovery phrase",
        "items": [
          "Assume the phrase may be compromised if it was entered into an untrusted website or disclosed to another person.",
          "Do not enter it into another recovery service or share it with anyone claiming to provide support.",
          "Use a trusted device and genuine wallet documentation to establish a new secure wallet where appropriate.",
          "Verify the destination address and network carefully before moving any remaining assets.",
          "Record transaction identifiers and beware of unsolicited recovery offers or upfront-fee demands."
        ]
      },
      {
        "type": "heading",
        "text": "Plan for evidence and incident notes"
      },
      {
        "type": "paragraph",
        "text": "A simple incident log can help you explain what happened to a bank, provider, employer or technical responder. Record facts rather than assumptions. Include the time and date, what you observed, the account or device involved, the action taken and the reference number provided by a service provider. Store the record securely and share it only with people who need it. Redact account numbers and personal information when they are not required."
      },
      {
        "type": "steps",
        "title": "Use a simple incident log format",
        "items": [
          "Date and time: when the event was noticed, including the time zone if relevant.",
          "Observation: what happened, such as an unfamiliar sign-in, missing phone or unrecognised transaction.",
          "Affected asset: the account, device, service or person involved.",
          "Evidence: alert, message, transaction reference or screenshot stored securely.",
          "Action: what was done, by whom and at what time.",
          "Contact: the verified provider or responsible person notified and any case reference.",
          "Outstanding risk: what is not yet known and what needs to be checked next."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Keep facts separate from assumptions",
        "body": "Write 'a transfer of this amount appeared at this time' rather than naming an attacker without evidence. Accurate records help responders investigate and make decisions."
      },
      {
        "type": "heading",
        "text": "Protect your plan and recovery materials"
      },
      {
        "type": "paragraph",
        "text": "The plan itself may reveal which accounts matter and how you recover them. Protect it from public access and limit who can read it. Keep passwords, PINs, OTPs, private keys, wallet recovery phrases and full payment credentials out of ordinary notes. Use an appropriate password manager or secure physical storage for secrets, with a separate backup and access arrangements that do not depend on one lost device. Consider what a trusted person should be able to do and what must remain under your control."
      },
      {
        "type": "bullet-list",
        "title": "Never include these secrets in the response plan",
        "items": [
          "Passwords or password-manager master passwords.",
          "One-time passwords, authentication codes or banking PINs.",
          "Cryptocurrency seed phrases, private keys or wallet backup files.",
          "Full card numbers and security codes unless stored in a provider-approved secure system.",
          "Security-question answers or other account recovery secrets.",
          "Unprotected copies of identity documents or sensitive personal records."
        ]
      },
      {
        "type": "heading",
        "text": "Prepare for work, school and family responsibilities"
      },
      {
        "type": "paragraph",
        "text": "A personal plan should distinguish between accounts you own and systems managed by an employer, school or service provider. Do not independently disable business systems, investigate other people's accounts or contact customers unless authorised. Record the correct internal reporting route and the person responsible for decisions. For family preparedness, agree how to verify urgent requests for money or sensitive information using a separate known channel. For children or dependants, use age-appropriate guidance and the organisation's safeguarding procedures where relevant."
      },
      {
        "type": "scenario",
        "title": "A family member receives an urgent money request",
        "setting": "A family in Ugep receives a WhatsApp message that appears to come from a relative travelling outside the area.",
        "situation": "The message claims the relative has lost a phone and needs an urgent transfer to a new account. The writing style is familiar, but the request arrives from a different number.",
        "evidence": [
          "The request involves urgent payment.",
          "The message comes from an unfamiliar number.",
          "The sender discourages calling and asks for secrecy.",
          "The family has previously agreed on a separate way to verify unusual requests."
        ],
        "decision": "How should the family verify the request?",
        "consequence": "Sending money without independent confirmation could transfer funds to an impersonator.",
        "response": "Do not send money or share sensitive information based only on the message. Contact the relative through a previously known number or another trusted family member, and use the agreed verification method before taking action."
      },
      {
        "type": "heading",
        "text": "Test the plan before an incident occurs"
      },
      {
        "type": "steps",
        "title": "Run a short preparedness exercise",
        "items": [
          "Choose one realistic event, such as a lost phone, compromised email account or suspicious bank transfer.",
          "Pretend your primary phone and email are unavailable.",
          "Find the offline contact details and identify the first trusted person or provider to contact.",
          "Explain the first three safe actions without using an unverified link or sharing a secret.",
          "Locate the place where incident notes and non-secret evidence would be stored.",
          "Check whether you can access essential accounts through a safe alternative method.",
          "Write down any missing contact, unclear instruction or recovery dependency and correct the plan."
        ]
      },
      {
        "type": "heading",
        "text": "Review the plan as your digital life changes"
      },
      {
        "type": "paragraph",
        "text": "Review your plan after changing your phone number, bank, email provider, device, password manager, wallet or multi-factor method. Review it after a real incident, a failed recovery attempt or a change in family or work responsibilities. Check that support details are still official, backups are accessible and the people listed still have the right role. A plan that contains old contact details can create delay at exactly the wrong time."
      },
      {
        "type": "scenario",
        "title": "The recovery contact is no longer available",
        "setting": "A small business owner in Calabar has kept an incident plan for two years.",
        "situation": "The plan lists a former technology contractor as the only person to contact if the business email is compromised. The contractor no longer works with the business, and the support number for the email provider has changed.",
        "evidence": [
          "The named responder is no longer responsible.",
          "The listed support details have not been verified recently.",
          "The business has added new cloud and payment accounts since the plan was written.",
          "The plan has never been tested."
        ],
        "decision": "What should the business do to make the plan useful again?",
        "consequence": "During an incident, staff may contact the wrong person or waste time searching for a legitimate support route.",
        "response": "Assign a current responsible contact, verify provider support details independently, add the new critical accounts and conduct a short tabletop exercise. Set a review date and update the plan when roles or services change."
      },
      {
        "type": "practical-action",
        "title": "Create your personal incident response plan",
        "items": [
          "List your five most important accounts, devices or financial services and explain why each matters.",
          "Identify which email address, phone number or administrator account can recover access to them.",
          "Record at least one independently verified offline support route for your bank and mobile operator.",
          "Choose a trusted alternative communication method if your primary phone or email is unavailable.",
          "Write short first-response steps for a lost phone, compromised account and suspicious financial transaction.",
          "Describe where you will securely record incident dates, alerts and transaction references.",
          "Confirm that no password, OTP, PIN, private key or recovery phrase appears in the plan.",
          "Identify who should be notified for any work or school account and what actions require their approval.",
          "Test one scenario with your primary device unavailable and correct any gaps.",
          "Set a reminder to review the plan whenever a device, provider, phone number or recovery method changes."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Preparedness reduces decision time",
        "body": "A tested contact list, defined responsibilities and known escalation route reduce confusion during an incident. Organisations should rehearse plans and update them after lessons learned."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Prepare before pressure arrives",
        "body": "Keep trusted contacts, safe recovery steps and evidence procedures ready—but never store wallet or account secrets in the plan."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A08-M29-L06-Q01",
          "prompt": "What makes a personal incident response plan useful?",
          "options": [
            "It stores every password in plain text",
            "It guarantees that incidents cannot occur",
            "It lists trusted contacts, account priorities and safe response steps",
            "It depends entirely on the lost phone"
          ],
          "correctOption": 2,
          "explanation": "A plan should make safe action possible when normal access is disrupted."
        },
        {
          "id": "CT-A08-M29-L06-Q02",
          "prompt": "Where should wallet recovery phrases be stored?",
          "options": [
            "In a secure, separate storage method, not in the response plan",
            "Inside an ordinary incident checklist",
            "In a public cloud document",
            "In a support chat"
          ],
          "correctOption": 0,
          "explanation": "The plan should point to secure storage without exposing the secret."
        },
        {
          "id": "CT-A08-M29-L06-Q03",
          "prompt": "Why should official support contacts be available offline?",
          "options": [
            "Offline contacts are always more accurate",
            "They replace multi-factor authentication",
            "They make transactions reversible",
            "The primary phone or email may be lost or compromised"
          ],
          "correctOption": 3,
          "explanation": "A separate contact route remains useful if the primary device or account is unavailable."
        },
        {
          "id": "CT-A08-M29-L06-Q04",
          "prompt": "When should an incident response plan be reviewed?",
          "options": [
            "Never after creation",
            "When devices, providers, contact details or recovery methods change",
            "Only after a major breach",
            "Whenever a stranger requests it"
          ],
          "correctOption": 1,
          "explanation": "Plans must reflect current accounts, providers and recovery arrangements."
        }
      ]
  }
};
