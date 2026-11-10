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
"CT-A06-M20-L02":{
lessonId:"CT-A06-M20-L02",version:"1.0",estimatedMinutes:13,contentStatus:"draft",
blocks:[
{type:"lead",text:"A SIM-swap attack occurs when an attacker fraudulently persuades or manipulates a mobile operator into moving a victim's number to a SIM or eSIM controlled by the attacker. The attacker may then receive calls and SMS intended for the victim."},
{type:"heading",text:"How a SIM swap can happen"},
{type:"paragraph",text:"An attacker may collect personal information from data leaks, social media or direct manipulation. They may impersonate the subscriber, exploit weak verification or compromise a support account. The operator then activates the number on another SIM or eSIM. The original handset may lose service while the attacker receives communications sent to the number."},
{type:"bullet-list",title:"Common attacker objectives",items:["Receive SMS one-time codes and password-reset messages.","Take over email, social media or messaging accounts.","Attempt access to financial services that rely on the number.","Impersonate the victim to contacts or business customers.","Use the number to reset other accounts and expand the compromise."]},
{type:"paragraph",text:"A SIM swap is not the same as stealing a phone, cloning a SIM or legitimately porting a number. The process and terminology vary by operator and country; the central risk is unauthorised control of the number."},
{type:"scenario",title:"The phone suddenly loses network service",setting:"A trader in Lagos notices calls and SMS stop arriving. A friend then reports receiving a message from the trader's number asking for urgent financial help.",situation:"The trader did not request a SIM replacement and cannot tell whether the cause is an outage or account takeover.",evidence:["The loss of service is unexpected.","A contact received an unusual request.","No SIM replacement was requested.","The cause has not been confirmed by the operator."],decision:"Should the trader assume the SIM has definitely been swapped?",consequence:"Outages and device faults can also cause service loss, but delay could allow an actual takeover to continue.",response:"Treat the combination as urgent but unconfirmed. Contact the operator and bank using trusted channels, ask about recent SIM changes, warn contacts through another channel and secure linked accounts from a trusted device."},
{type:"callout",tone:"principle",title:"No signal alone is not proof",body:"Coverage problems and device faults can cause service loss. Suspicion increases when it coincides with an unauthorised replacement notification, unexpected account changes or messages sent from your number. Verify with the operator."},
{type:"steps",title:"Reduce the risk before an attack",items:["Ask your operator which safeguards are available for SIM replacement and number porting.","Keep identity details and account credentials private.","Avoid publishing phone number, date of birth and other identity clues together.","Use app-based authentication or passkeys for important accounts where available.","Enable transaction alerts and independent account notifications where offered.","Create a recovery plan that does not depend entirely on the same number."]},
{type:"callout",tone:"warning",title:"Customer-care impersonation may follow an account event",body:"A scammer may contact you after a genuine or attempted SIM change and claim they can reverse it. Do not use a number supplied by an unexpected caller; independently reach the operator."},
{type:"professional-insight",title:"SIM swapping is an identity-provider compromise",body:"The attacker targets the process binding a subscriber identity to a number. Effective defence spans operator account controls, identity verification, phishing resistance and downstream account recovery design."},
{type:"callout",tone:"takeaway",title:"Treat unexpected number loss as a signal to verify quickly",body:"Do not jump to a conclusion, but do not ignore unexplained service loss when other suspicious activity appears."}
],
knowledgeCheck:[
{id:"CT-A06-M20-L02-Q01",prompt:"What happens in a SIM-swap attack?",options:["The battery is replaced","A number is fraudulently moved to a SIM controlled by an attacker","The phone changes its IMEI","A bank reverses a transfer"],correctOption:1,explanation:"The attacker attempts to take control of the victim's number through an unauthorised SIM or eSIM change."},
{id:"CT-A06-M20-L02-Q02",prompt:"A phone suddenly shows no service. What is the most accurate conclusion?",options:["A SIM swap is certain","The phone is definitely tracked","It is a warning sign to investigate, not proof by itself","The bank account is already empty"],correctOption:2,explanation:"Coverage or device faults can also cause service loss. Check with the operator and seek corroborating evidence."},
{id:"CT-A06-M20-L02-Q03",prompt:"Why might an attacker want control of a victim's number?",options:["To receive SMS codes and recovery messages","To increase data allowance","To repair the handset","To change screen resolution"],correctOption:0,explanation:"Number control can expose SMS-based authentication and recovery flows."}
,
      {
        "id": "CT-A06-M20-L02-Q04",
        "prompt": "What is SIM swapping?",
        "options": [
          "Changing a phone wallpaper",
          "An unauthorised or fraudulent transfer of a phone number to another SIM or service",
          "Replacing a damaged charging cable",
          "Moving contacts between phones"
        ],
        "correctOption": 1,
        "explanation": "SIM swapping can transfer control of a number and may expose services that rely on it for authentication or recovery."
      }
    ]},
"CT-A06-M20-L03":{
lessonId:"CT-A06-M20-L03",version:"1.0",estimatedMinutes:12,contentStatus:"draft",
blocks:[
{type:"lead",text:"SIM replacement and mobile number porting are legitimate services. They let subscribers replace a damaged or lost SIM, move to a compatible device or change network provider while retaining a number. The risk arises when someone initiates a change without the subscriber's authority."},
{type:"heading",text:"SIM replacement versus number porting"},
{type:"paragraph",text:"A SIM replacement generally moves an existing subscription and number to a new SIM or eSIM under the same operator. Number porting transfers a number between participating operators under the applicable national process. Checks, notifications, waiting periods and protections vary by provider and jurisdiction."},
{type:"bullet-list",title:"A legitimate request may involve",items:["Replacing a damaged, lost or faulty SIM.","Moving a subscription to a supported eSIM or new device.","Changing network provider while retaining the number through portability.","Updating subscriber information through an authorised operator process."]},
{type:"paragraph",text:"An attacker may abuse these processes by impersonating the subscriber, using stolen identity information or manipulating support. A familiar-looking procedure does not prove that a request is legitimate."},
{type:"scenario",title:"An unexpected replacement notification",setting:"A customer receives an operator notification that a SIM replacement was processed, although no request was made.",situation:"A caller claiming to be customer care asks for an OTP to cancel the request.",evidence:["The replacement was not authorised.","The caller's identity is unverified.","The caller requests an authentication code.","The operator's official contact details can be found independently."],decision:"Should the customer provide the OTP?",consequence:"The caller may be attempting to complete or extend the unauthorised change. Sharing the code could worsen the incident.",response:"Do not share the OTP. Contact the operator through its official app, published support number or verified service centre. Ask it to secure the subscription, investigate and explain next steps."},
{type:"steps",title:"Prepare for legitimate SIM changes",items:["Use only the operator's official service channels.","Ask what identity documents and verification steps apply.","Confirm how the operator notifies subscribers about SIM and account changes.","Ask whether a port-out or SIM-change restriction or extra safeguard is available.","Keep receipts, reference numbers and official notifications for requests you initiate.","Report an unauthorised change immediately and request a case reference."]},

{type:"callout",tone:"warning",title:"Verify replacement notices independently",body:"An unexpected replacement or porting notice may be genuine or fraudulent. Do not follow links or call numbers in an unsolicited message; check directly with the operator using its official contact route."},
{type:"professional-insight",title:"The change process is a high-value control point",body:"Operators authenticate subscribers before changing the binding between a number and SIM. Customers can reduce risk by understanding the official process, protecting identity data and promptly challenging unrecognised changes."},
{type:"callout",tone:"takeaway",title:"A legitimate process can still be abused",body:"Know the official replacement and porting process, retain evidence of your own requests and challenge changes you did not authorise."}
],
knowledgeCheck:[
{id:"CT-A06-M20-L03-Q01",prompt:"What is the general difference between SIM replacement and number porting?",options:["They are always identical","Replacement moves a subscription to a new SIM with the same operator; porting moves the number to another operator","Porting changes the IMEI","Replacement closes online accounts"],correctOption:1,explanation:"The procedures differ, and exact requirements depend on the operator and jurisdiction."},
{id:"CT-A06-M20-L03-Q02",prompt:"An unknown caller says they can cancel a SIM change if you provide an OTP. What should you do?",options:["Provide it","Ask for another code","End the call and contact the operator through a verified channel","Post it publicly"],correctOption:2,explanation:"Do not disclose authentication codes. Reach the operator using contact details you independently verify."},
{id:"CT-A06-M20-L03-Q03",prompt:"Why keep the reference number for a SIM replacement you requested?",options:["It documents and helps follow up on the request","It reveals your password","It prevents all future scams","It replaces the SIM PIN"],correctOption:0,explanation:"A reference number and official notification provide useful evidence if a request is disputed."}
,
      {
        "id": "CT-A06-M20-L03-Q04",
        "prompt": "What should you do if you receive an unexpected SIM replacement notification?",
        "options": [
          "Ignore it if the phone still works",
          "Contact the mobile operator through its official channel and secure linked accounts",
          "Share your PUK with the caller",
          "Click the link in an unsolicited message"
        ],
        "correctOption": 1,
        "explanation": "An unexpected replacement or porting event should be checked promptly with the operator using verified contact details."
      }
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
