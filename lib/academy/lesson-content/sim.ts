import type { AcademyLessonContentRecord } from "../lesson-content";

export const SIM_LESSON_CONTENT: AcademyLessonContentRecord = {
"CT-A06-M20-L01":   {
    "lessonId": "CT-A06-M20-L01",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Your SIM connects a mobile subscription to a phone number. That number may also receive banking alerts, account-recovery messages and one-time passwords. Protecting the subscription therefore helps protect more than your ability to make calls. A SIM is one part of your mobile identity, not proof that every account linked to the number is secure."
      },
      {
        "type": "heading",
        "text": "Understand what a SIM does"
      },
      {
        "type": "paragraph",
        "text": "A Subscriber Identity Module (SIM), or its embedded equivalent (eSIM), contains information that helps a device and mobile operator authenticate a subscription to the network. The operator manages the number and associated services. A SIM does not store every password or automatically grant access to every account, but control of the number can influence services that rely on calls, SMS or number-based recovery."
      },
      {
        "type": "bullet-list",
        "title": "A mobile number may be connected to",
        "items": [
          "Banking alerts and some transaction-verification processes.",
          "Email, social media and messaging account recovery.",
          "Mobile money and other financial services, depending on the provider.",
          "Work contacts, customer communications and identity records.",
          "Password-reset links, one-time codes and account notifications."
        ]
      },
      {
        "type": "paragraph",
        "text": "Different services use different authentication methods. Some still send SMS codes; others support authenticator apps, passkeys, security keys or in-app approval. SMS is convenient, but it depends on the security of the phone number and delivery channel. A message arriving on a phone is not, by itself, proof that the person requesting access is the legitimate account owner."
      },
      {
        "type": "heading",
        "text": "Understand the risks around your number"
      },
      {
        "type": "bullet-list",
        "title": "Ways a number can become exposed or misused",
        "items": [
          "Social engineering: a criminal persuades a user or support worker to reveal information or approve a change.",
          "SIM swap: a mobile operator is tricked or manipulated into activating the victim's number on a different SIM or eSIM.",
          "Unauthorised replacement or account changes: someone attempts to alter the subscription using stolen identity information.",
          "Number porting abuse: a criminal attempts to move the number to another provider without the account holder's permission.",
          "Physical access: someone with access to an unlocked phone or SIM may read messages or alter settings."
        ]
      },
      {
        "type": "paragraph",
        "text": "These events are different from ordinary loss of mobile coverage. A network outage, damaged SIM, unpaid account or local coverage problem can also interrupt service. A sudden loss of signal is a reason to investigate promptly, not conclusive proof of a SIM swap."
      },
      {
        "type": "heading",
        "text": "Protect the SIM and operator account"
      },
      {
        "type": "steps",
        "title": "Build a safer mobile-number setup",
        "items": [
          "Set a SIM PIN if supported and understand how it works. A SIM PIN can restrict use of the SIM after a restart or insertion into another device; it does not stop a network-level SIM swap.",
          "Keep the PUK code secure. Repeated incorrect SIM PIN attempts can lock the SIM and require the PUK to unlock it. Never guess the PUK repeatedly.",
          "Protect the mobile operator's online account with a unique password and multi-factor authentication where available.",
          "Ask the operator which identity checks, account PINs, port-out restrictions, replacement alerts or other safeguards it offers. Availability differs by provider and country.",
          "Keep your identity records and account contact details accurate, and protect copies of identity documents.",
          "Do not disclose OTPs, SIM PINs, PUKs, passwords or banking PINs to unsolicited callers or messages.",
          "Use official operator channels to make or confirm changes to your subscription."
        ]
      },
      {
        "type": "heading",
        "text": "Reduce reliance on SMS for important accounts"
      },
      {
        "type": "paragraph",
        "text": "Review the accounts that use your number for sign-in, password reset or recovery. Where a service supports it, consider a passkey, hardware security key or authenticator app. Keep recovery email accounts secure and ensure recovery options are current. Do not remove a recovery method until you have set up and tested a safe alternative; otherwise you could lock yourself out."
      },
      {
        "type": "scenario",
        "title": "One number protects a small business",
        "setting": "A small-business owner in Cross River State uses one mobile number for customer calls, bank alerts, email recovery and business messaging.",
        "situation": "The owner assumes a strong screen lock is enough to protect every service connected to the number. A caller claiming to be from the mobile operator asks for an OTP to prevent an alleged line suspension.",
        "evidence": [
          "The caller initiated contact and created urgency.",
          "The caller asks for an authentication code.",
          "Several important accounts rely on the same number.",
          "A screen lock does not prevent network-level number changes or social engineering."
        ],
        "decision": "What should the owner do before responding to the caller?",
        "consequence": "Sharing the code may help the caller access an account or approve an action. If the number is later transferred or its recovery channel manipulated, other linked accounts may also be at risk.",
        "response": "Do not disclose the OTP or follow the caller's instructions. End the call and contact the operator using a number or channel obtained independently. Review account recovery settings and use stronger authentication for important services where available."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "An OTP is an authentication secret",
        "body": "A caller claiming to represent a network provider, bank, regulator or delivery company does not need you to read out a one-time code. Do not share it, even if the caller knows your name, number or other personal details."
      },
      {
        "type": "heading",
        "text": "Know what a SIM PIN can and cannot do"
      },
      {
        "type": "paragraph",
        "text": "A SIM PIN helps prevent someone from using the SIM in another device without the PIN. It does not stop an attacker from persuading a mobile operator to replace or transfer the subscription, and it does not protect accounts whose passwords or recovery sessions have already been stolen. Use it as one layer alongside operator-account protection and strong authentication on linked services."
      },
      {
        "type": "professional-insight",
        "title": "Treat the number as an identity dependency",
        "body": "Security teams map which accounts depend on SMS, which recovery channels can reset those accounts and how a mobile subscription can be changed. This dependency mapping helps prioritise stronger authentication, operator safeguards and a response plan for suspected number takeover."
      },
      {
        "type": "practical-action",
        "title": "Map your phone-number dependencies",
        "body": "List your most important accounts that use your mobile number for sign-in, alerts or recovery. Identify which support passkeys, security keys or authenticator apps. Secure the email account that can reset other services, then ask your operator which safeguards are available for SIM replacement and number porting. Do not share any OTP or SIM credentials while carrying out this review."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Protect the subscription and the accounts behind it",
        "body": "Secure your operator account, reduce unnecessary reliance on SMS, protect recovery channels and verify every unexpected request for a code or subscription change."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M20-L01-Q01",
        "prompt": "Why can SIM security affect more than phone calls?",
        "options": [
          "A number may receive recovery messages and banking alerts",
          "A SIM stores every password for every account",
          "A SIM prevents all online fraud",
          "A SIM replaces a bank account"
        ],
        "correctOption": 0,
        "explanation": "Services may link a phone number to alerts or account recovery, so unauthorised control of the number can affect other accounts."
      },
      {
        "id": "CT-A06-M20-L01-Q02",
        "prompt": "What is the safest response to an unsolicited caller asking for an OTP?",
        "options": [
          "Read it out if the caller knows your name",
          "Share only the last few digits",
          "Do not disclose it; independently contact the organisation if concerned",
          "Send it by text instead of speaking"
        ],
        "correctOption": 2,
        "explanation": "An OTP is an authentication secret. Verify the caller's claim through a trusted channel without disclosing the code."
      },
      {
        "id": "CT-A06-M20-L01-Q03",
        "prompt": "Which is a stronger alternative to SMS verification when a service supports it?",
        "options": [
          "A code requested by an unknown caller",
          "A passkey or security key",
          "A recovery code shared publicly",
          "A predictable personal PIN"
        ],
        "correctOption": 1,
        "explanation": "Passkeys and security keys reduce reliance on control of a phone number as the authentication factor."
      },
      {
        "id": "CT-A06-M20-L01-Q04",
        "prompt": "What protection does a SIM PIN provide?",
        "options": [
          "It can restrict use of the SIM without the PIN but does not prevent a network-level SIM swap",
          "It prevents every attempt to transfer a number",
          "It encrypts every message sent to the phone",
          "It proves the identity of whoever holds the handset"
        ],
        "correctOption": 0,
        "explanation": "A SIM PIN can help protect the SIM if it is moved or the device restarts, but it does not stop an operator-level replacement or porting attack."
      }
    ]
  },
"CT-A06-M20-L02":   {
    "lessonId": "CT-A06-M20-L02",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A SIM-swap attack happens when a criminal fraudulently persuades or manipulates a mobile operator into moving a victim's phone number to a SIM or eSIM controlled by the criminal. Calls and messages intended for the victim may then reach the attacker. The goal is often to exploit accounts that still rely on the phone number for sign-in, recovery or verification."
      },
      {
        "type": "heading",
        "text": "How a SIM-swap attack works"
      },
      {
        "type": "steps",
        "title": "A common attack sequence",
        "items": [
          "The attacker selects a target whose phone number is connected to valuable accounts.",
          "The attacker gathers identity clues from public posts, data leaks, phishing, stolen documents or previous conversations.",
          "The attacker contacts the mobile operator or abuses a compromised account or support process, pretending to be the subscriber or an authorised representative.",
          "The attacker requests a SIM replacement, eSIM activation or another change that transfers the number.",
          "If the operator accepts the request, the number may become active on the attacker's SIM while the victim's original service is interrupted.",
          "The attacker tests calls or messages and may attempt to reset passwords, intercept SMS codes or impersonate the victim.",
          "The attacker may use access to one account to reach other services, contacts or financial accounts."
        ]
      },
      {
        "type": "paragraph",
        "text": "The attack does not require the criminal to physically take the victim's phone. It targets the process that links a mobile subscription and number to a SIM or eSIM. Exact procedures and safeguards differ between operators and countries."
      },
      {
        "type": "heading",
        "text": "Information criminals may exploit"
      },
      {
        "type": "bullet-list",
        "title": "Information that can help an impersonation attempt",
        "items": [
          "Full name, phone number, date of birth or address shared publicly or exposed in a breach.",
          "Identity-document details or photographs obtained through phishing, theft or unsafe sharing.",
          "Account numbers, recent top-up details or other information an operator may use in customer-support checks.",
          "Answers to security questions that can be guessed from social media or public records.",
          "Access to an email account or other channel used to receive operator notifications.",
          "A convincing story about a lost, damaged or inaccessible SIM that pressures support staff to act quickly."
        ]
      },
      {
        "type": "paragraph",
        "text": "Knowing personal details does not prove that a caller owns a number. Information may be copied, leaked or guessed. Never assume that a person is legitimate simply because they know your name, address or recent activity."
      },
      {
        "type": "heading",
        "text": "What attackers may do after taking control"
      },
      {
        "type": "bullet-list",
        "title": "Potential follow-on activity",
        "items": [
          "Receive SMS one-time codes or password-reset messages sent to the number.",
          "Attempt to access email, social media, messaging or financial services that use SMS recovery.",
          "Impersonate the victim to family members, colleagues, customers or business partners.",
          "Change recovery details to make it harder for the victim to regain access.",
          "Use access to one account to attempt further account takeovers or financial fraud."
        ]
      },
      {
        "type": "paragraph",
        "text": "A successful SIM swap does not automatically give access to every account linked to the number. Each service has its own authentication and recovery controls. However, if SMS is a recovery factor or the attacker already has other information, number takeover can become an important step in a wider attack."
      },
      {
        "type": "scenario",
        "title": "The phone suddenly loses network service",
        "setting": "A trader in Lagos notices that calls and SMS stop arriving. A business contact then reports receiving a message from the trader's number asking for urgent financial help.",
        "situation": "The trader did not request a SIM replacement and cannot tell whether the cause is a network outage, a damaged SIM or an unauthorised number transfer.",
        "evidence": [
          "The loss of service is unexpected.",
          "A contact received an unusual request apparently from the trader's number.",
          "The trader did not authorise a SIM or eSIM change.",
          "The cause has not yet been confirmed by the mobile operator."
        ],
        "decision": "Should the trader assume the SIM has definitely been swapped, or ignore the signs until service returns?",
        "consequence": "A network outage or device fault can also interrupt service, but delay during a real takeover may allow the attacker to target linked accounts and contacts.",
        "response": "Treat the combination as urgent but unconfirmed. Use another phone or trusted channel to contact the operator and ask whether a SIM or account change occurred. Contact the bank through its official channel, warn contacts through another route and secure important accounts from a separate trusted device."
      },
      {
        "type": "heading",
        "text": "Distinguish a SIM swap from ordinary service loss"
      },
      {
        "type": "paragraph",
        "text": "A sudden loss of signal is a warning sign to investigate, not proof by itself. Coverage problems, outages, unpaid service, a damaged SIM, handset faults or account suspension can produce similar symptoms. Suspicion increases when service loss coincides with an unexpected SIM-change notification, unexplained operator-account activity, password-reset alerts or messages sent from your number that you did not write."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "No signal alone is not proof",
        "body": "Verify with the operator and look for corroborating evidence. Do not make public accusations or assume the cause before checking, but respond promptly when important accounts may be at risk."
      },
      {
        "type": "heading",
        "text": "Reduce the risk before an attack"
      },
      {
        "type": "steps",
        "title": "Protect your mobile subscription and linked accounts",
        "items": [
          "Ask your operator which safeguards are available for SIM replacement, eSIM activation and number porting.",
          "Protect the operator account with a unique password and any additional authentication or account PIN the provider offers.",
          "Keep identity information private and avoid publishing several identity clues together.",
          "Use passkeys, security keys or authenticator apps for important accounts where supported, rather than relying only on SMS.",
          "Secure the email account that can reset other accounts and review its recovery methods and active sessions.",
          "Enable transaction and account-change alerts through independent channels where available.",
          "Keep a safe recovery method that does not depend entirely on the same mobile number.",
          "Treat unexpected operator calls, messages and requests for OTPs as unverified until you contact the provider independently."
        ]
      },
      {
        "type": "heading",
        "text": "Respond quickly if a SIM swap is suspected"
      },
      {
        "type": "steps",
        "title": "Initial response actions",
        "items": [
          "Use another phone or trusted device to contact the mobile operator through its official channel. Ask whether a replacement, eSIM activation or porting request was processed and request suspension or reversal of an unauthorised change where possible.",
          "Contact your bank and other critical services through verified channels. Explain that your number may be compromised and ask what account protections or transaction controls are available.",
          "Secure your primary email and other important accounts from a separate trusted device. Change exposed passwords and revoke unfamiliar sessions.",
          "Warn family, colleagues and customers through another channel that messages from your number may not be genuine until service is restored and control is confirmed.",
          "Preserve operator notifications, messages, timestamps, transaction records and case references. Report suspected fraud to relevant providers and authorities as appropriate.",
          "After the operator restores the number, review account recovery settings, authentication methods and recent activity. Do not assume service restoration alone has secured every account."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Beware of follow-up recovery impostors",
        "body": "After a SIM incident, another criminal may claim to be able to reverse the transfer or restore your line. Do not use numbers or links supplied by unexpected callers. Contact the operator independently."
      },
      {
        "type": "professional-insight",
        "title": "SIM swapping is an identity-provider compromise",
        "body": "The attacker targets the process that binds a subscriber identity to a number. Effective defence spans operator account controls, robust identity verification, phishing-resistant authentication and recovery processes for downstream services. Organisations should not treat SMS delivery as strong proof of identity on its own."
      },
      {
        "type": "practical-action",
        "title": "Prepare for a number-takeover incident",
        "body": "Save your mobile operator's official contact route somewhere accessible without your primary SIM. Identify your bank's verified emergency contact channel and list the critical accounts that use your number for recovery. Check which accounts support a passkey, security key or authenticator app. Do not share actual account numbers, passwords or OTPs while doing this exercise."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Treat unexpected number loss as a signal to verify quickly",
        "body": "A SIM swap can redirect calls and messages without taking your handset. Investigate unusual service loss promptly, confirm changes with the operator and secure the accounts that depend on the number."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M20-L02-Q01",
        "prompt": "What happens in a SIM-swap attack?",
        "options": [
          "The battery is replaced",
          "A phone number is fraudulently transferred to a SIM or eSIM controlled by an attacker",
          "The phone's IMEI is automatically changed",
          "A bank reverses a completed transfer"
        ],
        "correctOption": 1,
        "explanation": "A SIM swap fraudulently transfers control of a mobile number to a SIM or eSIM controlled by someone else."
      },
      {
        "id": "CT-A06-M20-L02-Q02",
        "prompt": "A phone suddenly shows no mobile service. What is the most accurate conclusion?",
        "options": [
          "A SIM swap is certain",
          "The phone is definitely being tracked",
          "It is a warning sign to investigate, but not proof by itself",
          "The linked bank account has already been emptied"
        ],
        "correctOption": 2,
        "explanation": "Network outages, coverage problems and device faults can also interrupt service. Confirm with the operator and check for other evidence."
      },
      {
        "id": "CT-A06-M20-L02-Q03",
        "prompt": "Why might an attacker want control of a victim's phone number?",
        "options": [
          "To receive SMS codes and account-recovery messages",
          "To increase the victim's data allowance",
          "To repair the victim's handset remotely",
          "To change the victim's screen resolution"
        ],
        "correctOption": 0,
        "explanation": "If services rely on SMS for verification or recovery, control of the number may help an attacker attempt account takeover."
      },
      {
        "id": "CT-A06-M20-L02-Q04",
        "prompt": "After an operator confirms an unauthorised SIM replacement, what should the subscriber prioritise?",
        "options": [
          "Wait several days before contacting anyone",
          "Contact the operator and critical service providers through verified channels, then secure linked accounts",
          "Post the SIM PIN publicly to warn others",
          "Assume restoring the phone signal automatically secures every account"
        ],
        "correctOption": 1,
        "explanation": "The operator must address the unauthorised subscription change, while banks and other services may need separate account protections and session reviews."
      }
    ]
  },
"CT-A06-M20-L03":{
lessonId:"CT-A06-M20-L03",version:"1.0",estimatedMinutes:22,contentStatus:"draft",
blocks:[
{type:"lead",text:"SIM replacement and mobile number porting are legitimate services, but both change how a mobile number is connected to a subscriber or network. If a change is initiated by someone else, the consequences can extend beyond calls and data: an attacker may receive messages, intercept some recovery codes or impersonate the subscriber. Learn what each process means, how to recognise an unauthorised change and how to challenge it safely."},
{type:"heading",text:"Understand the two different processes"},
{type:"paragraph",text:"A SIM replacement generally transfers an existing mobile subscription from one SIM to another SIM or eSIM while remaining with the same mobile operator. It may be needed when a SIM is damaged, lost, stolen or being moved to a supported device. The old SIM may stop working once the replacement is activated. The number and operator relationship generally remain the same."},
{type:"paragraph",text:"Number porting, also called mobile number portability, moves a phone number from one mobile operator to another while allowing the subscriber to keep the number. The subscriber is changing the network provider, not simply replacing a damaged SIM. Porting procedures, eligibility checks, timing, notifications and cancellation windows depend on national rules and the operators involved."},
{type:"bullet-list",title:"Compare the processes",items:["SIM replacement: a new SIM or eSIM is issued for an existing subscription, usually with the same operator.","Number porting: the number is transferred to a different participating operator.","eSIM transfer or reissue: the operator changes the digital SIM profile associated with a device or subscription; exact procedures vary.","Number reassignment: a disconnected number may eventually be assigned to another subscriber under the operator's and regulator's rules; this is not the same as a customer-requested port." ]},
{type:"callout",tone:"principle",title:"Terminology can vary",body:"Providers and countries may use different labels for replacement, SIM swap, eSIM activation and porting. Ask the operator what action is being requested, whether the number will remain with the same provider and when the old SIM will stop working."},
{type:"heading",text:"Why these changes matter to account security"},
{type:"paragraph",text:"A phone number may receive calls, SMS messages, bank alerts, password-reset codes and account-verification messages. If an unauthorised SIM replacement or port succeeds, the person controlling the new SIM may receive communications intended for you. This does not automatically give them access to every account, but it can weaken accounts that rely heavily on the number."},
{type:"paragraph",text:"The impact depends on the services you use and their authentication design. Some services require additional passwords, device approval or stronger authentication. Others may allow recovery through SMS or telephone support. Treat a mobile-number change as a potentially important identity event, and review the accounts that depend on that number."},
{type:"heading",text:"How an unauthorised request may be attempted"},
{type:"bullet-list",title:"Common risk factors",items:["Impersonation: someone claims to be the subscriber and attempts to pass an operator's identity checks.","Stolen personal information: identity details gathered through phishing, data exposure or oversharing may be misused in a fraudulent request.","Compromised operator account: an attacker who gains access to an online telecom account may attempt to change account or SIM settings.","Social engineering: a fraudster pressures a customer or support worker to disclose information or approve an action.","Process or insider abuse: a legitimate workflow may be misused or a control may fail. Report concerns through formal provider channels rather than making unsupported accusations." ]},
{type:"paragraph",text:"These are threat categories, not proof that a particular operator or employee has acted improperly. Do not share identity documents, account passwords, SIM PINs, PUKs or one-time codes with an unsolicited caller or message. An operator may request identity verification through its established official process, but you should initiate contact independently when a request is unexpected."},
{type:"scenario",title:"A porting request you did not make",setting:"A small-business owner in Cape Town receives an official-looking notification that a request to move the business number to another network has been submitted.",situation:"The owner has not requested a change. Shortly afterwards, a caller claims to be from the current provider and says an OTP is needed to cancel the transfer immediately.",evidence:["The subscriber did not initiate a porting request.","The notification refers to a change between network operators, not an ordinary handset setting.","The caller's identity has not been verified independently.","The caller asks for an authentication code and creates urgency."],decision:"What is the safest response to the caller and the notification?",consequence:"Sharing the code could approve an action or expose an authentication step. Following a link or number in the message could also direct the customer to a fraudulent support channel.",response:"Do not disclose the code or use the caller's contact details. Contact the current operator through its independently verified official app, published support number or service centre. Ask whether a port request exists, request an immediate security review and follow the provider's documented cancellation or dispute process."},
{type:"heading",text:"Protect yourself before requesting a legitimate change"},
{type:"steps",title:"A safer SIM replacement or porting checklist",items:["Start from the operator's official app, website typed into your browser, published telephone number or recognised service centre.","Ask whether the request is a SIM replacement, eSIM reissue or number port, and confirm which operator will control the number afterwards.","Ask what identity checks apply and what notifications you should expect. Do not send documents to an unverified chat account.","Ask whether the provider offers an account PIN, port-out lock, number-port protection, SIM-change restriction or additional verification. Availability and names differ by provider.","Check that your registered email address and contact details are current so you can receive legitimate security notifications.","Record the date, channel, reference number and confirmation for a change you initiated.","After completion, confirm that your number works and review important account recovery settings and security alerts." ]},
{type:"paragraph",text:"A SIM PIN protects access to the physical SIM when a device is restarted or the SIM is inserted elsewhere. A PUK is used in specific SIM-lock recovery situations. Neither one should be assumed to block an operator-side replacement or number port. Ask the provider which account-level safeguards are available; do not confuse device-level SIM controls with the operator's subscriber-verification process."},
{type:"callout",tone:"warning",title:"Never disclose an OTP to cancel a change",body:"A caller who asks you to read out a code, approve a login or reveal your PUK may be trying to take control. End the interaction and contact the operator independently. A genuine support process should be confirmed through an official channel."},
{type:"heading",text:"What to do when a change is unexpected"},
{type:"steps",title:"Challenge the request promptly",items:["Use a different trusted phone or internet connection if your service is already affected.","Contact the operator's official support team and state clearly that you did not authorise the replacement, eSIM activation or port request.","Ask whether the request is pending or completed, what type of change occurred and what immediate safeguards or cancellation process are available.","Request that the provider secure the subscription, investigate the account and give you a case or complaint reference.","Contact your bank, email provider and other high-impact services separately through their official channels if the number may have been taken over.","From a trusted device, review account recovery details, active sessions, authentication methods and recent transactions. Replace SMS-only recovery where a stronger supported option is available.","Preserve notifications, emails, timestamps, call details, transaction alerts and all provider reference numbers." ]},
{type:"paragraph",text:"Do not assume that restoring the number automatically restores the security of every linked account. An attacker may have changed passwords, added a device, altered recovery details or initiated transactions while the number was unavailable. Each affected service needs its own review and recovery process."},
{type:"professional-insight",title:"Separate telecom recovery from account recovery",body:"An incident responder tracks two related but distinct workstreams. The telecom workstream establishes who controls the number and whether a replacement or port request was authorised. The account workstream checks email, financial services, identity providers, sessions and recovery settings for downstream changes. Record a common timeline, but obtain a separate case reference from each provider."},
{type:"callout",tone:"takeaway",title:"Know what is changing and verify who requested it",body:"SIM replacement changes the SIM associated with a subscription; number porting moves the number to another operator. Protect your identity information, challenge unrequested changes through official channels and secure every important account that relies on the number."},
{type:"practical-action",title:"Map your mobile-number safeguards",text:"Write down your mobile operator's official support route, the account-level protections it offers and the important accounts that use your number for recovery. Check the provider's current instructions rather than assuming a particular lock or feature is available."}
],
knowledgeCheck:[
{id:"CT-A06-M20-L03-Q01",prompt:"What is the general difference between SIM replacement and number porting?",options:["They are always identical","Replacement moves a subscription to a new SIM with the same operator; porting moves the number to another operator","Porting changes the phone's IMEI","Replacement automatically closes online accounts"],correctOption:1,explanation:"SIM replacement generally changes the SIM associated with an existing subscription. Number porting transfers the number between participating operators. Exact processes vary."},
{id:"CT-A06-M20-L03-Q02",prompt:"An unknown caller says they can cancel an unexpected SIM change if you provide an OTP. What should you do?",options:["Provide it because the caller knows your name","Ask the caller to send a second code","End the interaction and contact the operator through a verified channel","Post the code so the operator can identify it"],correctOption:2,explanation:"A caller's claim does not establish identity. Never disclose authentication codes to an unsolicited caller; independently contact the operator."},
{id:"CT-A06-M20-L03-Q03",prompt:"What is the main limitation of a SIM PIN when considering unauthorised number porting?",options:["It protects the physical SIM but does not necessarily prevent an operator-side port request","It automatically blocks every account reset","It prevents an operator from contacting you","It replaces the provider's subscriber-verification process"],correctOption:0,explanation:"A SIM PIN is a device/SIM-level control. Porting is handled through operator processes, so ask the provider about account-level safeguards."},
{id:"CT-A06-M20-L03-Q04",prompt:"You receive a notification about a port request you did not initiate. What is the safest first response?",options:["Click the message link and enter your details","Wait until your number stops working","Contact the operator through independently verified official contact details and dispute the request","Share your PUK with the person who calls"],correctOption:2,explanation:"Promptly verify the request with the operator through a trusted channel, ask it to secure the subscription and retain the case reference."}
]},
"CT-A06-M20-L04":{
lessonId:"CT-A06-M20-L04",version:"1.0",estimatedMinutes:13,contentStatus:"draft",
blocks:[
{type:"lead",text:"A mobile number often acts as a recovery route for other accounts. Protecting the number matters, but it is equally important to reduce the damage if that number becomes unavailable or is taken over."},
{type:"heading",text:"Map the accounts connected to your number"},
{type:"paragraph",text:"Identify services that use your number for sign-in, password resets, transaction alerts or identity checks. These may include email, social networks, messaging applications, banks, payment services, cryptocurrency exchanges and work accounts. Your most important recovery account may be email rather than the phone number itself."},
{type:"bullet-list",title:"Prioritise these account protections",items:["Secure primary email with a unique password and phishing-resistant authentication where supported.","Add an authenticator app, passkey or security key to important services where available.","Review recovery email addresses, phone numbers and trusted devices.","Store backup codes securely, separate from the phone.","Use transaction notifications and review account activity.","Remove old phone numbers and devices when you no longer control them."]},
{type:"scenario",title:"A number is the only recovery option",setting:"A student uses one mobile number as the only recovery method for email, social media and a cryptocurrency exchange.",situation:"After changing phones, the student discovers that the old SIM is inactive and several accounts still send codes to it.",evidence:["The number is no longer reliably available.","Accounts have no verified alternative recovery method.","Email controls resets for other services.","No backup codes were stored."],decision:"What should the student do before losing access becomes an emergency?",consequence:"A future SIM failure or number reassignment could prevent recovery and may expose accounts if another person acquires the number.",response:"While access remains available, update recovery methods through official settings, add stronger authentication, securely store backup codes and verify the new methods before removing old ones."},
{type:"heading",text:"Do not let one channel control everything"},
{type:"paragraph",text:"If your email password can be reset by SMS and your bank or exchange also relies on that email, the phone number may sit at the beginning of a chain of access. Add independent controls where possible. Avoid password reuse and keep recovery codes in a protected password manager or secure offline location."},
{type:"steps",title:"Create a recovery plan",items:["List important accounts and their recovery methods.","Secure your primary email account first.","Enable passkeys, authenticator apps or security keys where supported.","Generate backup codes and store them securely away from the phone.","Review active sessions and remove devices you no longer recognise.","Know how to report an unauthorised SIM change to your operator."]},
{type:"callout",tone:"principle",title:"Recovery should not depend on one point of failure",body:"Where practical, use more than one independent, secure recovery method. Do not add weak recovery options simply to increase the number of options."},
{type:"callout",tone:"warning",title:"Do not install a network repair app from a message",body:"A fake support message may exploit a service problem to persuade you to install remote-access software or disclose credentials. Use the operator's official support route."},
{type:"professional-insight",title:"Model recovery as an account dependency graph",body:"An analyst maps which identity provider can reset which downstream accounts. Protecting the root email and reducing SMS-only recovery can prevent one mobile-number incident from cascading."},
{type:"callout",tone:"takeaway",title:"Secure the accounts that trust your number",body:"Inventory recovery dependencies, strengthen primary email and prepare backup access before your SIM is lost or changed."}
],
knowledgeCheck:[
{id:"CT-A06-M20-L04-Q01",prompt:"What should you identify when reviewing accounts linked to your number?",options:["Only apps installed this week","Services using the number for sign-in, recovery or alerts","The phone wallpaper","Other people's passwords"],correctOption:1,explanation:"Mapping number dependencies helps identify accounts affected by loss of number access."},
{id:"CT-A06-M20-L04-Q02",prompt:"Why is protecting your primary email account important?",options:["It may reset access to other services","It controls network coverage","It changes your SIM PIN","It prevents every phishing message"],correctOption:0,explanation:"Email often acts as a recovery hub for other online accounts."},
{id:"CT-A06-M20-L04-Q03",prompt:"Where should backup codes be kept?",options:["In a public post","In a secure place separate from the phone","In an unsolicited chat","On a shared noticeboard"],correctOption:1,explanation:"Backup codes should remain accessible to you but protected from anyone who might access the phone."}
,
      {
        "id": "CT-A06-M20-L04-Q04",
        "prompt": "Which account should be prioritised when protecting accounts linked to a mobile number?",
        "options": [
          "The primary email account used for recovery",
          "An unrelated public forum",
          "A game account with no linked services",
          "A weather application"
        ],
        "correctOption": 0,
        "explanation": "The primary email account often controls recovery and security notifications for other important services."
      }
    ]},
"CT-A06-M20-L05":{
lessonId:"CT-A06-M20-L05",version:"1.0",estimatedMinutes:12,contentStatus:"draft",
blocks:[
{type:"lead",text:"Unexpected changes in mobile service can result from ordinary network conditions, device faults or account activity. Recognising suspicious patterns helps you investigate early without treating every dropped call as proof of an attack."},
{type:"heading",text:"Understand normal service problems"},
{type:"paragraph",text:"Weak coverage, congestion, maintenance, a damaged SIM, incorrect network settings, unpaid service or a device fault can affect calls, data and SMS. A temporary outage may affect an entire area or several subscribers. Compare what is happening with other users and check official network notices when available."},
{type:"bullet-list",title:"Signals that deserve prompt verification",items:["A sudden unexplained loss of service while other nearby subscribers have normal coverage.","An unexpected notification about SIM replacement, eSIM activation or number porting.","An operator message about an account change you did not request.","Friends report messages or calls from your number that you did not send.","Important SMS alerts stop while account settings or sign-in notifications change.","Password-reset or authentication notifications you did not initiate."]},
{type:"paragraph",text:"No single symptom confirms a SIM swap. Look for corroborating evidence and verify directly with the operator. Avoid numbers in suspicious messages or links supplied by unexpected callers."},
{type:"scenario",title:"A suspicious combination of alerts",setting:"A business owner in Abuja loses mobile service and later receives an email alert that a financial account recovery number was changed.",situation:"A person calling through a messaging app claims to be from the network provider and asks the owner to confirm a code.",evidence:["Mobile service is unexpectedly unavailable.","An account recovery setting changed without authorisation.","The caller requests an OTP.","The caller's identity is not independently verified."],decision:"Which evidence should drive the response?",consequence:"The account-change alert and OTP request increase concern. Sharing the code could allow further takeover.",response:"Do not share the code. Contact the operator and financial provider through verified channels, secure accounts from a trusted device, review sessions and preserve notifications and timestamps."},
{type:"steps",title:"Check the situation safely",items:["Check whether other subscribers nearby also have an outage.","Restart the device once and inspect SIM or network settings without installing unknown tools.","Check official operator notices or contact support through a trusted channel.","Review email and financial-account alerts from a separate trusted device.","Ask the operator whether SIM, eSIM, replacement or porting activity occurred.","Record dates, times, notification text and case reference numbers."]},

{type:"callout",tone:"warning",title:"Network loss is a signal to investigate, not proof",body:"Coverage problems, outages, device faults and SIM changes can all interrupt service. Confirm the cause with your operator and check linked accounts if the interruption is unexplained."},
{type:"professional-insight",title:"Correlate signals instead of guessing",body:"Incident responders compare network symptoms with operator account events, authentication alerts, recovery changes and reports from contacts. A timeline helps distinguish a connectivity fault from a possible identity takeover."},
{type:"callout",tone:"takeaway",title:"Notice, corroborate and verify",body:"Treat unusual service changes as a prompt to check evidence. Escalate quickly when they coincide with unauthorised account activity."}
],
knowledgeCheck:[
{id:"CT-A06-M20-L05-Q01",prompt:"Which combination most strongly warrants urgent investigation?",options:["One dropped call during bad weather","Unexpected service loss plus an unauthorised SIM-change notification","A low battery","A familiar maintenance notice"],correctOption:1,explanation:"Multiple independent indicators, especially an unrequested account change, justify urgent operator verification."},
{id:"CT-A06-M20-L05-Q02",prompt:"What should you do with an OTP requested by an unknown support caller?",options:["Share it to restore service","Share it if they sound professional","Do not share it; contact the operator independently","Send it to a group chat"],correctOption:2,explanation:"A caller's claim does not establish identity. Keep authentication codes secret."},
{id:"CT-A06-M20-L05-Q03",prompt:"Why record times and notifications during a suspected incident?",options:["To build a timeline for investigation and follow-up","To increase data speed","To change your number automatically","To avoid contacting the operator"],correctOption:0,explanation:"A timeline and case references help providers investigate what happened."}
,
      {
        "id": "CT-A06-M20-L05-Q04",
        "prompt": "Does sudden loss of mobile network service prove that a SIM swap has occurred?",
        "options": [
          "Yes, always",
          "No; outages, coverage problems or device faults can also cause service loss",
          "Only if the phone is old",
          "Yes, if a message was received yesterday"
        ],
        "correctOption": 1,
        "explanation": "Network loss is a warning sign to investigate, not proof. Check with the operator through its official channels."
      }
    ]},
"CT-A06-M20-L06":{
lessonId:"CT-A06-M20-L06",version:"1.0",estimatedMinutes:14,contentStatus:"draft",
blocks:[
{type:"lead",text:"If you suspect someone has taken control of your mobile number, act quickly through trusted channels. The goals are to regain control of the subscription, protect accounts that depend on it, limit financial harm and preserve useful evidence."},
{type:"heading",text:"Prioritise containment"},
{type:"paragraph",text:"Use another phone or trusted internet connection to contact the operator. Ask it to investigate recent SIM or eSIM activations, replacement or porting requests, secure the subscription and explain how to restore your number. Follow the provider's identity-verification process."},
{type:"steps",title:"Immediate response checklist",items:["Contact the operator through its official app, published support number or verified service centre; report suspected unauthorised number takeover.","Ask the operator to secure or suspend the subscription if appropriate, investigate recent changes and provide a case reference.","Contact your bank, wallet provider or financial service through official channels; report possible exposure of SMS authentication.","From a trusted device, secure primary email, change exposed passwords and revoke unfamiliar sessions.","Review important accounts for changed recovery details, new devices, password resets and unauthorised transactions.","Warn close contacts and business partners through another channel that messages from your number may not be genuine.","Preserve notifications, messages, call details, transaction records and operator case references."]},
{type:"heading",text:"Secure accounts in the right order"},
{type:"paragraph",text:"Start with accounts that can reset other accounts, especially primary email. Then address financial services and other high-impact accounts. Use official recovery procedures and stronger authentication where available. Do not use a link or telephone number supplied by an unexpected caller, and do not pay an unofficial person who promises instant recovery."},
{type:"scenario",title:"A suspected takeover during a workday",setting:"A shop owner in Calabar loses service. Staff report that customers are receiving messages from the owner's number requesting transfers to a new account.",situation:"The owner also sees an unfamiliar email sign-in alert and a bank notification that an attempted transaction was blocked.",evidence:["The number may be under someone else's control.","Contacts report impersonation messages.","There is an unfamiliar email sign-in.","A financial provider detected an attempted transaction."],decision:"Should the owner first message the suspected attacker from the affected number?",consequence:"The attacker may control the number and could use the conversation to gather information or delay the response.",response:"Use another trusted phone to contact the operator and bank. Secure primary email from a trusted device, revoke unknown sessions, warn contacts through another channel and preserve alerts and transaction evidence."},
{type:"heading",text:"Preserve evidence and follow up"},
{type:"paragraph",text:"Keep original messages and notifications where possible. Record when service stopped, when you contacted the operator, official support reference numbers and any financial activity. Do not edit screenshots in a way that removes relevant details. If money was lost or identity information misused, follow the financial institution's reporting process and appropriate authorities."},
{type:"callout",tone:"warning",title:"Never pay an unofficial recovery agent",body:"A person who promises to recover your number or money for an upfront fee may be exploiting the incident. Work with the operator, financial institution and recognised authorities."},
{type:"professional-insight",title:"Recovery is a coordinated incident response",body:"A SIM-swap incident may involve a telecom provider, email provider, bank, exchange and reporting authorities. Maintain one timeline, record each case reference and confirm recovery methods are secure before closing the incident."},
{type:"callout",tone:"takeaway",title:"Regain the number, secure the accounts and preserve evidence",body:"Do not rely on the affected number to coordinate recovery. Use trusted alternative channels and work with each provider through its official process."}
],
knowledgeCheck:[
{id:"CT-A06-M20-L06-Q01",prompt:"What is an appropriate first step after suspecting an unauthorised SIM swap?",options:["Wait several days","Contact the operator through an independently verified channel","Share your OTP with the caller","Install a repair app from a text"],correctOption:1,explanation:"The operator controls the subscription and can investigate and secure the number through its official process."},
{id:"CT-A06-M20-L06-Q02",prompt:"Which account should often be prioritised when securing downstream accounts?",options:["A public forum","The primary email account used for recovery","An unlinked game","A weather app"],correctOption:1,explanation:"Primary email commonly enables password resets and security notifications for other services."},
{id:"CT-A06-M20-L06-Q03",prompt:"Why warn contacts through another channel?",options:["The attacker may control the affected number and impersonate you","It automatically restores the SIM","It deletes fraudulent messages","It cancels every bank transfer"],correctOption:0,explanation:"If an attacker controls the number, messages from it may not come from you."},
{id:"CT-A06-M20-L06-Q04",prompt:"What evidence should you preserve?",options:["Only a rewritten summary","Relevant notifications, messages, timestamps, transaction records and case references","Nothing until the phone works","An OTP posted publicly"],correctOption:1,explanation:"Preserve original records and a timeline; keep authentication secrets private."}
]}
};
