import type { AcademyLessonContentRecord } from "./lesson-content";

export const PRESSURE_MANIPULATION_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A01-M02-L01": {
    lessonId: "CT-A01-M02-L01",
    version: "1.0",
    estimatedMinutes: 15,
    contentStatus: "draft",
    blocks: [
      {
        type: "lead",
        text: "Pressure changes how people make decisions. A message that demands immediate payment, a caller who threatens account closure, or a supposed opportunity that expires in minutes can make a person act before checking the facts. The safest first response is to create enough time to think, identify what is being demanded and verify the claim independently. Slowing down does not mean ignoring genuine emergencies; it means refusing to let an unverified person dictate an unsafe action."
      },
      {
        type: "heading",
        text: "Why pressure is effective"
      },
      {
        type: "paragraph",
        text: "People are more likely to make mistakes when they feel rushed, frightened, embarrassed or afraid of losing an opportunity. Attackers exploit these ordinary reactions. They may claim that an account will be blocked, a parcel returned, a job offer withdrawn, a family member arrested or an investment reward lost unless the target acts immediately. The pressure is intended to shorten the time available for checking."
      },
      {
        type: "bullet-list",
        title: "Common pressure tactics",
        items: [
          "Urgency: 'You must do this in the next ten minutes.'",
          "Threats: 'Your account will be closed or you will face legal consequences.'",
          "Scarcity: 'Only one grant slot or investment place remains.'",
          "Secrecy: 'Do not tell anyone; this is a confidential instruction.'",
          "Authority: 'I am calling from the bank, police, government office or your employer.'",
          "Emotional pressure: 'If you care about your family, send the money now.'"
        ]
      },
      {
        type: "heading",
        text: "Urgency is not evidence"
      },
      {
        type: "paragraph",
        text: "A deadline can be real, but the existence of a deadline does not prove that the sender is genuine or that the requested action is safe. A genuine service may have a published deadline or a normal process for resolving an issue. A fraudster may invent a deadline to prevent you from contacting the organisation independently. Separate the two questions: is there a real issue, and is this particular message or caller authorised to tell you what to do?"
      },
      {
        type: "steps",
        title: "Use the PAUSE response",
        items: [
          "P — Pause the immediate action. Do not transfer money, share an OTP, disclose a password, install an app or approve access while under pressure.",
          "A — Assess the demand. Identify exactly what the person wants, the deadline they claim applies and what they say will happen if you refuse.",
          "U — Use an independent channel. Open the official app yourself, enter a known website address, use a trusted number already saved or contact the relevant person through an established route.",
          "S — Seek a second check for high-impact decisions. Ask a trusted colleague, family member, supervisor or authorised security contact without using contact details supplied in the suspicious request.",
          "E — Execute only when verified. If the claim cannot be confirmed, do not proceed; preserve the message and report it through the appropriate channel."
        ]
      },
      {
        type: "heading",
        text: "How to respond without escalating the pressure"
      },
      {
        type: "paragraph",
        text: "You do not need to argue with a caller or prove that a message is fraudulent before protecting yourself. Use a short, calm response such as: 'I will verify this through the organisation's official channel before taking action.' Then end the call or stop replying and make the independent check. Do not reveal additional information while trying to challenge the sender. A genuine representative should not need you to bypass normal security controls."
      },
      {
        type: "scenario",
        title: "The urgent bank account warning",
        setting: "A trader in Ugep is attending to customers when a text message arrives on the phone used for banking.",
        situation: "The message displays a bank name and says the trader's account will be restricted within fifteen minutes unless the trader follows a link and confirms the account with an OTP. A follow-up caller says the restriction is already being processed and insists that the code must be read out immediately.",
        evidence: [
          "The message creates a short deadline and threatens loss of account access.",
          "The link was supplied by the same unverified message making the claim.",
          "The caller asks for an OTP, which can authorise access or a transaction.",
          "No confirmation has been obtained through the bank's app or a trusted contact route."
        ],
        decision: "Should the trader follow the link or read the OTP to prevent the threatened restriction?",
        consequence: "The link may lead to a phishing page and the OTP may allow an attacker to sign in, reset access or approve an action. The pressure may turn a warning into an account compromise.",
        response: "Do not open the link or disclose the OTP. End the call, open the bank's official app independently or use the number printed on the bank card or another verified channel. Ask whether any restriction exists, follow the bank's documented process and report the suspicious message."
      },
      {
        type: "callout",
        tone: "warning",
        title: "Never trade a security code for reassurance",
        body: "A legitimate support process should not require you to read out your password, PIN, one-time password or wallet recovery phrase to a caller. Treat any request for these secrets as a serious warning, even when the caller sounds calm or authoritative."
      },
      {
        type: "heading",
        text: "When the deadline might be genuine"
      },
      {
        type: "paragraph",
        text: "Some real situations are time-sensitive: a bank may need a compromised card blocked, a delivery may have a collection window, or an employer may have a formal response deadline. You can act quickly and safely by contacting the organisation through a channel you independently know to be genuine. If a security incident is underway, use the official emergency or account-protection route rather than the link, number or instructions in the alarming message. Speed and verification can work together."
      },
      {
        type: "scenario",
        title: "A family emergency message",
        setting: "A resident of Calabar receives a WhatsApp message late in the evening from a number using a relative's photograph.",
        situation: "The sender claims that the relative has been detained after an accident and demands ₦120,000 immediately for release. The sender warns that calling other family members will make the situation worse and says there is no time to explain.",
        evidence: [
          "The sender is using a number that the recipient does not recognise.",
          "The message uses fear, secrecy and a demand for immediate payment.",
          "The recipient has not spoken directly with the relative or another independently known person at the location.",
          "The payment destination has not been verified."
        ],
        decision: "How can the recipient respond quickly without sending money to an impostor?",
        consequence: "An immediate transfer may be difficult to recover. Secrecy can isolate the recipient from family members who could independently confirm the emergency.",
        response: "Pause the transfer and contact the relative using a previously saved number or another known family contact. If there may be a genuine safety emergency, contact the relevant local emergency service or appropriate authority through independently obtained details. Do not let the sender prevent independent checks."
      },
      {
        type: "professional-insight",
        title: "Treat pressure as a risk signal, not a verdict",
        body: "Urgency alone does not prove fraud. It is a behavioural indicator that should increase scrutiny, especially when combined with secrecy, unusual payment instructions, credential requests or a change to normal procedures. In professional environments, use defined escalation paths, dual approval for sensitive transactions and documented exception handling. Do not let a caller create an informal bypass around established controls."
      },
      {
        type: "practical-action",
        title: "Prepare your own pause routine",
        items: [
          "Choose one trusted contact route for your bank and save it before an emergency occurs.",
          "Agree with family members how urgent requests for money will be independently confirmed.",
          "For work or business payments, define who can approve a new beneficiary or changed account details.",
          "Practise saying: 'I will verify this independently before I act.'",
          "Keep screenshots, message details and call times when a request appears suspicious, but do not forward sensitive codes or passwords."
        ]
      },
      {
        type: "callout",
        tone: "takeaway",
        title: "You are allowed to pause",
        body: "A deadline, threat or emotional demand does not remove your right to verify. Pause the risky action, check the claim through a trusted independent route and proceed only when the evidence supports it. Stop. Verify. Stay Safe."
      }
    ],
    knowledgeCheck: [
      {
        id: "CT-A01-M02-L01-Q01",
        prompt: "Why do scammers often create a very short deadline?",
        options: [
          "To give the target more time to research",
          "To reduce the time available for independent checking",
          "To prove that the request is official",
          "To make the payment easier to reverse"
        ],
        correctOption: 1,
        explanation: "Artificial urgency is intended to rush the target into acting before checking the sender, claim or destination."
      },
      {
        id: "CT-A01-M02-L01-Q02",
        prompt: "A caller says your bank account will be blocked unless you read out an OTP. What is the safest response?",
        options: [
          "Read it out because the caller knows your bank name",
          "Send the OTP by text instead of saying it aloud",
          "End the call and contact the bank through a trusted independent channel",
          "Ask the caller to wait while you share your PIN"
        ],
        correctOption: 2,
        explanation: "Do not disclose an OTP to a caller. Verify the account claim through the bank's official app or a trusted contact route you obtain independently."
      },
      {
        id: "CT-A01-M02-L01-Q03",
        prompt: "A WhatsApp message claims that a relative needs ₦120,000 urgently and tells you not to contact anyone else. What should you do first?",
        options: [
          "Transfer the money to show that you care",
          "Ask the sender to send a profile photograph",
          "Post the sender's number publicly",
          "Contact the relative or another trusted family member through a previously verified route"
        ],
        correctOption: 3,
        explanation: "Verify the emergency independently. Fear and secrecy are pressure tactics and do not establish the sender's identity or the payment destination."
      },
      {
        id: "CT-A01-M02-L01-Q04",
        prompt: "Which statement about urgent requests is most accurate?",
        options: [
          "Every urgent request is fraudulent",
          "A real deadline means you should skip verification",
          "Urgency is a risk signal; verify through an independent channel before taking a high-impact action",
          "A caller who sounds professional can be trusted"
        ],
        correctOption: 2,
        explanation: "Some deadlines are genuine, but urgency does not authenticate the sender. You can respond promptly while still using a trusted independent route."
      }
    ]
  }
  ,
  "CT-A01-M02-L02": {
    lessonId: "CT-A01-M02-L02",
    version: "1.0",
    estimatedMinutes: 16,
    contentStatus: "draft",
    blocks: [
      { type: "lead", text: "Scammers use urgency because rushed people have less time to question a request, compare details or contact the real organisation. They may invent a countdown, claim that an account is about to close, or insist that a payment must be made before an opportunity disappears. Recognising these tactics helps you separate a genuine deadline from pressure designed to defeat verification." },
      { type: "heading", text: "The purpose of an artificial deadline" },
      { type: "paragraph", text: "An artificial deadline is created or exaggerated to force a decision. It is often paired with a threatened loss: account access, a parcel, a grant, a job or a family member's safety. The deadline shifts attention away from evidence and towards avoiding the threatened consequence. Instead of asking who is making the claim and how it can be verified, the target starts asking how to stop the loss immediately." },
      { type: "bullet-list", title: "Common urgency patterns", items: [
        "Countdown pressure: a link or offer supposedly expires in minutes.",
        "Account pressure: a caller claims an account will be frozen unless a code or credential is supplied.",
        "Payment pressure: a supplier or supposed official demands an immediate transfer to a new account.",
        "Opportunity pressure: a job, grant, investment or giveaway supposedly has only one place left.",
        "Delivery pressure: a message threatens to return a parcel unless a fee is paid immediately.",
        "Emergency pressure: a sender demands money before the recipient can confirm a family member's situation."
      ]},
      { type: "heading", text: "How urgency narrows judgement" },
      { type: "paragraph", text: "A rushed person may click the first link, trust a caller because the caller knows a name, approve an unexpected login prompt or skip a normal payment approval. Repeated calls and messages can make a false claim feel more credible. A countdown is not proof, and repetition does not turn an unverified claim into evidence." },
      { type: "steps", title: "Break the urgency cycle", items: [
        "Notice the pressure language: identify the deadline, threatened loss or promised reward.",
        "Separate the claim from the instruction: an account issue may exist, but that does not prove the sender is authorised.",
        "Stop the high-risk action: do not send money, share codes, reveal credentials or install remote-access software while the claim is unverified.",
        "Check through a route you already trust: open the official app, use a saved number or visit the organisation's known website yourself.",
        "Ask for the normal process: a genuine organisation should explain how to resolve the issue without bypassing security controls.",
        "Record and report suspicious contact, including the message, sender details and time."
      ]},
      { type: "scenario", title: "The grant application countdown", setting: "A recent graduate in Cross River State sees a WhatsApp message shared in a community group claiming to represent a youth empowerment grant.", situation: "The message says applications close in twenty minutes and only the first thirty applicants will receive ₦250,000. A link requests the applicant's NIN, bank details and a ₦3,500 activation fee. A group administrator urges everyone to apply immediately.", evidence: [
        "The short countdown discourages independent checking.",
        "The message does not establish that the named organisation operates the grant.",
        "The form requests sensitive identity and banking information.",
        "The activation fee is demanded through a link in the same unverified message.",
        "The applicant has not confirmed the programme through an independently located official channel."
      ], decision: "Should the applicant submit personal information and pay before the countdown ends?", consequence: "The applicant may expose identity and financial information and lose the fee. The countdown is designed to make speed seem more important than verification.", response: "Do not submit the form or pay. Locate the organisation's official website or verified public channel independently. Confirm the programme, eligibility, dates and fees from an authoritative source. If it cannot be confirmed, do not proceed and report the message." },
      { type: "callout", tone: "warning", title: "A countdown does not authenticate a portal", body: "A website can display a timer, logo and official-sounding language without being authorised. Never use a forwarded deadline as the only reason to submit NIN details, bank information, passwords or payment." },
      { type: "heading", text: "When deadlines are legitimate" },
      { type: "paragraph", text: "Real services do have deadlines: a bank may publish a dispute window, a school may close registration, or a delivery company may set a collection period. The safe response is not to ignore every deadline. Confirm it independently and use the normal official process. If time is short, contact the organisation promptly through a known channel rather than relying on the link or number in an alarming message." },
      { type: "scenario", title: "A supplier changes payment details at the last minute", setting: "A small business in Ugep is preparing to pay an established supplier's invoice.", situation: "A WhatsApp account displaying the supplier's business name says the supplier's bank account is under review and the invoice must be paid to a different account within thirty minutes. The message warns that the supplier will not accept calls because staff are busy.", evidence: [
        "The payment destination differs from details previously verified by the business.",
        "The request introduces a new deadline and threatens cancellation.",
        "The sender discourages an independent call to the supplier.",
        "No authorised supplier contact has confirmed the new account through an established route."
      ], decision: "Should the business transfer the invoice amount to avoid losing the order?", consequence: "A transfer to an impostor-controlled account may be difficult to recover. Changed bank details combined with urgency and discouraged verification are serious payment-fraud indicators.", response: "Hold the payment. Contact the supplier using a number already held in business records, not the number in the message. Confirm the change with an authorised contact and follow payment approvals. Record and report the request if it is fraudulent." },
      { type: "professional-insight", title: "Urgency is a control-bypass technique", body: "Attackers use time pressure to bypass segregation of duties, beneficiary verification, change-control procedures and escalation paths. Treat last-minute payment changes as high risk regardless of the sender's display name. A secure process allows urgent requests to be escalated, but it does not remove independent verification or required approvals." },
      { type: "practical-action", title: "Create a deadline verification habit", items: [
        "For grants, jobs and public programmes, locate the official organisation and confirm dates independently.",
        "For banking alerts, open the bank's app yourself or use a trusted number already saved.",
        "For supplier payments, verify changed account details using a previously established contact.",
        "For family emergencies, contact the person or another trusted relative through a known route.",
        "If you cannot verify before the claimed deadline, allow the unverified request to expire rather than taking an unsafe action."
      ]},
      { type: "callout", tone: "takeaway", title: "Do not let the clock make the decision", body: "A real deadline can be checked. An invented deadline is designed to stop you checking. Verify the claim, sender and destination before acting. Stop. Verify. Stay Safe." }
    ],
    knowledgeCheck: [
      { id: "CT-A01-M02-L02-Q01", prompt: "What is the main purpose of an artificial deadline in a scam?", options: ["To make the organisation's process more transparent", "To reduce the target's time for independent verification", "To guarantee that a payment can be reversed", "To provide official proof of identity"], correctOption: 1, explanation: "Artificial deadlines create pressure so the target acts before checking the sender, claim, link or payment destination." },
      { id: "CT-A01-M02-L02-Q02", prompt: "A grant message says you must pay an activation fee within twenty minutes and submit your NIN. What is the safest response?", options: ["Pay quickly because the countdown is nearly finished", "Submit the NIN but delay the payment", "Verify the programme through an independently located official channel before sharing information or money", "Ask the WhatsApp group administrator to guarantee the grant"], correctOption: 2, explanation: "A forwarded message and countdown do not prove that a programme is genuine. Verify it independently before disclosing sensitive information or paying." },
      { id: "CT-A01-M02-L02-Q03", prompt: "An established supplier sends new bank details and says payment must be made in thirty minutes. What should the business do?", options: ["Pay the new account because the supplier name is familiar", "Verify the change using a previously established supplier contact and follow payment approvals", "Reply asking the sender to promise the account is correct", "Split the payment between the old and new accounts"], correctOption: 1, explanation: "A change of payment destination must be independently verified. Urgency and familiar branding do not authenticate the request." },
      { id: "CT-A01-M02-L02-Q04", prompt: "What should you do when a deadline may be genuine but the message carrying it is unverified?", options: ["Ignore the deadline and every related service", "Follow the message link so you do not miss out", "Send the requested details first and verify later", "Check the deadline and process through an official channel you locate independently"], correctOption: 3, explanation: "Real deadlines should be handled promptly through trusted official routes, not by obeying an unverified message." }
    ]
  },
  "CT-A01-M02-L03": {
    "lessonId": "CT-A01-M02-L03",
    "version": "1.0",
    "estimatedMinutes": 17,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Fear and emotional manipulation are powerful because they target what people care about: their safety, family, reputation, livelihood and sense of belonging. A scammer may threaten arrest, expose private information, claim a loved one is in danger or make a person feel guilty for asking questions. The goal is to replace careful judgement with an emotional reaction. You can take a threat seriously without accepting the sender's identity, story or instructions as genuine."
      },
      {
        "type": "heading",
        "text": "How fear is used to control decisions"
      },
      {
        "type": "paragraph",
        "text": "Fear-based messages often present a serious consequence and then offer one immediate action that supposedly prevents it. The sender may claim that an account will be blocked, a police case opened, a private photograph released, a school admission cancelled or a relative harmed unless money or information is supplied. The threat is designed to make the recipient focus on stopping the danger rather than verifying who is making the claim."
      },
      {
        "type": "bullet-list",
        "title": "Common emotional manipulation patterns",
        "items": [
          "Threats and intimidation: claiming that arrest, account closure, public exposure or another penalty is imminent.",
          "Fear for family: pretending that a child, spouse, parent or relative is in danger and demanding immediate help.",
          "Guilt and obligation: saying that refusal to pay or share information proves that you do not care.",
          "Shame and embarrassment: threatening to expose private conversations, images or alleged wrongdoing.",
          "False authority: using police, court, bank, school or government language to make an unverified demand sound official.",
          "Isolation: instructing you not to tell family, colleagues, a lawyer, your bank or the organisation being impersonated."
        ]
      },
      {
        "type": "heading",
        "text": "Separate the emotion from the evidence"
      },
      {
        "type": "paragraph",
        "text": "A message can make you afraid, but the strength of that feeling does not establish that the claim is true. Separate three things: what the sender claims has happened, what evidence is actually available, and what action the sender wants you to take. Check each independently. A familiar photograph, copied logo, official-sounding title or detailed personal information can be used to make a false story feel convincing."
      },
      {
        "type": "steps",
        "title": "Use the FACT check when a message frightens you",
        "items": [
          "F — Freeze the risky response. Do not transfer money, disclose a code, click a threat link, send private images or install an app while distressed.",
          "A — Ask what is known. Write down the exact claim and distinguish direct evidence from statements made by the sender.",
          "C — Confirm independently. Contact the relative, institution or service through a number, app or website you already know to be genuine.",
          "T — Tell an appropriate trusted person. For serious threats, seek support from a trusted family member, supervisor, bank, legal adviser or relevant authority through independently verified channels."
        ]
      },
      {
        "type": "scenario",
        "title": "The fake police payment demand",
        "setting": "A small business owner in Calabar receives a call from someone claiming to be an officer investigating a complaint.",
        "situation": "The caller mentions the owner's business name and says a warrant will be issued unless ₦85,000 is transferred immediately to a personal bank account. The caller warns the owner not to contact a lawyer or visit the station because doing so will make the situation worse.",
        "evidence": [
          "The caller's identity and authority have not been independently established.",
          "The demand includes a short payment deadline and a threat of arrest.",
          "The payment is requested to a personal account rather than through a verified official process.",
          "The caller discourages independent advice and contact with the relevant institution."
        ],
        "decision": "Should the owner transfer the money to avoid arrest, or verify the claim through an independent route?",
        "consequence": "A transfer may reward an impersonator, while the owner remains uncertain about whether any genuine complaint exists. The instruction not to seek advice isolates the target from people who could help verify the claim.",
        "response": "Do not transfer money or provide sensitive information during the call. End the conversation, record the caller's number and preserve messages. If the allegation may be genuine, contact the relevant police formation or appropriate authority using independently obtained official contact details and seek qualified legal advice where necessary. Do not rely on the caller's number or payment instructions."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not pay to make a threat disappear",
        "body": "A demand for urgent payment under threat of arrest, prosecution or public exposure is a serious warning sign. Do not assume a caller is an authorised official because they know your name or business. Verify the matter independently and seek appropriate support."
      },
      {
        "type": "heading",
        "text": "When the fear involves someone you love"
      },
      {
        "type": "paragraph",
        "text": "Family-emergency scams exploit care and concern. A sender may use a copied profile photograph, a compromised account or a new number to claim that a relative has been injured, detained, stranded or kidnapped. They may demand secrecy and immediate payment. If a person may genuinely be in danger, respond promptly through safe channels: call the relative using a previously saved number, contact another trusted person who can check, and involve appropriate emergency authorities where necessary. Do not let the suspicious sender control which checks you are allowed to make."
      },
      {
        "type": "scenario",
        "title": "A frightening message from a supposed relative",
        "setting": "A parent in Ugep receives a WhatsApp voice note from an unfamiliar number using the name and photograph of the parent's adult child.",
        "situation": "The sender sounds distressed and claims to have been involved in an accident. They demand ₦150,000 for urgent treatment and say the parent must not call because the phone is about to go off. A second message says that delaying could cost a life.",
        "evidence": [
          "The message comes from a number that is not saved as the child's known number.",
          "The sender discourages a direct call and demands immediate payment.",
          "No hospital, location or independent contact has confirmed the story.",
          "The emotional language is intended to make the parent feel that verification is dangerous."
        ],
        "decision": "How can the parent respond urgently while avoiding payment to an impostor?",
        "consequence": "Sending money to an unverified account may cause financial loss and still do nothing to help the relative if the emergency is fabricated.",
        "response": "Call the child on a previously saved number and contact another trusted family member who may know their location. If the child cannot be reached and there is a credible safety concern, contact the relevant hospital or emergency authority through independently verified details. Do not use only the contact information supplied by the sender, and do not transfer funds until the situation and destination are verified."
      },
      {
        "type": "heading",
        "text": "Responding to blackmail and threats of exposure"
      },
      {
        "type": "paragraph",
        "text": "A blackmailer may threaten to publish private messages, photographs, account information or fabricated allegations unless money, more images or account access is provided. Paying does not guarantee that the material will be deleted; it may lead to repeated demands. Do not send additional material or credentials. Preserve relevant messages, usernames, payment details and timestamps. Use the platform's reporting and account-security processes, and seek help from trusted people or appropriate authorities. If intimate images or threats involving a child are involved, do not redistribute the material; seek urgent guidance from appropriate authorities and specialist support."
      },
      {
        "type": "professional-insight",
        "title": "Emotional pressure is part of the attack surface",
        "body": "In security operations, social engineering is assessed by the behaviour it attempts to trigger: disclosure, payment, access approval, secrecy or bypass of procedure. Fear and guilt can be as effective as technical deception. Responders should preserve evidence, establish a safe communication channel, verify the underlying claim and avoid blaming the person targeted. Organisational procedures should make it easy to escalate threats without informal payments or unauthorised disclosure."
      },
      {
        "type": "practical-action",
        "title": "Prepare before an emotional emergency",
        "items": [
          "Agree with family members how emergencies will be confirmed, including a second trusted contact.",
          "Save official contact details for your bank, school, employer and other important services before you need them.",
          "Never treat a caller's display name, profile photograph or knowledge of personal details as proof of identity.",
          "For threats involving money, account access or private information, pause and involve a trusted person before acting.",
          "Preserve the original messages, account details and timestamps; avoid editing or publicly reposting sensitive evidence.",
          "If you feel unsafe or overwhelmed, move to a safe place and seek help from a trusted person or appropriate authority."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "A strong emotion is not proof",
        "body": "Take genuine safety concerns seriously, but verify the person, claim and requested action separately. You do not have to obey an unverified threat in order to protect someone you love. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A01-M02-L03-Q01",
        "prompt": "A caller threatens arrest unless you transfer money to a personal account immediately. What is the safest first response?",
        "options": [
          "Transfer the money to avoid trouble",
          "Share your bank details so the caller can confirm your identity",
          "End the call and verify the claim through independently obtained official channels",
          "Ask the caller to send a payment link"
        ],
        "correctOption": 2,
        "explanation": "A threat and deadline do not establish official authority. Do not pay or disclose information; verify the matter independently and seek appropriate advice."
      },
      {
        "id": "CT-A01-M02-L03-Q02",
        "prompt": "A WhatsApp message claims that your relative is in danger and tells you not to call them. What should you do?",
        "options": [
          "Transfer the requested amount immediately",
          "Contact the relative or another trusted person using a previously verified route",
          "Keep the matter secret because the sender requested it",
          "Send your own OTP to prove you are family"
        ],
        "correctOption": 1,
        "explanation": "Family-emergency claims should be checked through known contact routes. Secrecy and discouraging verification are warning signs."
      },
      {
        "id": "CT-A01-M02-L03-Q03",
        "prompt": "Someone threatens to publish private messages unless you pay. Which action is safest?",
        "options": [
          "Pay once and assume the material will be deleted",
          "Send more private material to negotiate",
          "Preserve evidence, avoid further disclosure and seek trusted platform or authority support",
          "Delete every message before recording any details"
        ],
        "correctOption": 2,
        "explanation": "Payment does not guarantee deletion and may invite further demands. Preserve evidence and use trusted reporting and support channels."
      },
      {
        "id": "CT-A01-M02-L03-Q04",
        "prompt": "Which statement best describes fear-based social engineering?",
        "options": [
          "Fear proves that the threat is genuine",
          "A familiar profile photograph verifies the sender",
          "The target should obey first and verify later",
          "Fear is used to trigger rushed action, so the claim and requested action must be checked independently"
        ],
        "correctOption": 3,
        "explanation": "Emotional pressure is a manipulation technique, not evidence. Separate the claim, available evidence and requested action before responding."
      }
    ]
  },
  "CT-A01-M02-L04": {
    "lessonId": "CT-A01-M02-L04",
    "version": "1.0",
    "estimatedMinutes": 18,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "People naturally place confidence in familiar faces, recognised institutions and people who appear to hold authority. Social engineers exploit that confidence. They may impersonate a bank officer, government official, employer, school administrator, community leader, colleague or relative. They may also copy a real person's photograph, writing style, title or logo. The important distinction is this: a familiar identity or authoritative appearance is a claim to be verified, not proof of who is communicating."
      },
      {
        "type": "heading",
        "text": "Why authority and familiarity influence trust"
      },
      {
        "type": "paragraph",
        "text": "Authority can make a request feel compulsory. Familiarity can make it feel safe. When a message appears to come from a boss, lecturer, pastor, bank, police officer or family member, a recipient may be less likely to question an unusual instruction. Attackers use these expectations to obtain money, credentials, confidential information or access. A convincing message may still come from a fake account, a compromised account or an impersonator using publicly available details."
      },
      {
        "type": "bullet-list",
        "title": "Common impersonation approaches",
        "items": [
          "Institutional impersonation: copying the name, logo or language of a bank, government agency, school or service provider.",
          "Workplace authority: pretending to be a manager, director, finance officer or IT support staff member.",
          "Community trust: using the identity of a religious leader, association executive, traditional leader or respected community member.",
          "Family familiarity: copying a relative's photograph or taking over a messaging account.",
          "Supplier or customer familiarity: using a known business name or an existing conversation to introduce a new payment destination.",
          "Technical authority: claiming to be a platform administrator, wallet support agent or cybersecurity specialist."
        ]
      },
      {
        "type": "heading",
        "text": "A convincing identity can still be false"
      },
      {
        "type": "paragraph",
        "text": "A display name, caller ID, email signature, profile photograph, uniform, copied letterhead or correct personal detail can be imitated. An attacker may obtain information from public social media posts, breached data, a compromised mailbox or an earlier conversation. Even a genuine account can be taken over. Therefore, do not rely on one visual or contextual signal. Verify the person and the request using a separate, trusted communication route."
      },
      {
        "type": "steps",
        "title": "Use the VERIFY identity check",
        "items": [
          "V — View the request carefully. Identify the account, person or institution being claimed and the exact action requested.",
          "E — Examine what is unusual. Look for a new number, unfamiliar email address, changed bank details, unusual secrecy, unexpected attachment or departure from normal procedure.",
          "R — Reach the person independently. Call a previously saved number, use an established internal directory or start a fresh conversation through a known official channel.",
          "I — Inspect the authority and approval. For work, finance or institutional requests, confirm that the person is authorised to make that specific request.",
          "F — Follow the normal process. Use established approvals, payment controls and account-security procedures rather than a shortcut supplied in the message.",
          "Y — Yield no sensitive information until verified. Do not share passwords, PINs, OTPs, recovery phrases or confidential records to prove your identity."
        ]
      },
      {
        "type": "scenario",
        "title": "The director's urgent WhatsApp instruction",
        "setting": "An accounts assistant at a small organisation in Calabar receives a WhatsApp message displaying the director's name and photograph.",
        "situation": "The sender says a confidential supplier payment must be made before close of business. They provide a new bank account and instruct the assistant not to call because the director is in an important meeting. The message says the request must remain secret until the transaction is complete.",
        "evidence": [
          "The payment account is different from the supplier details already on file.",
          "The instruction arrives through a messaging account rather than the organisation's normal approval workflow.",
          "The sender discourages a direct confirmation call.",
          "The request uses secrecy and seniority to pressure the assistant.",
          "No independent approval or confirmation has been recorded."
        ],
        "decision": "Should the assistant obey because the message appears to come from the director?",
        "consequence": "If the account belongs to an attacker, the organisation may lose the payment. The use of a familiar photograph and senior title may also undermine normal financial controls.",
        "response": "Do not transfer the money. Contact the director through a previously known number or an established internal channel. Confirm the supplier and bank-detail change with an authorised contact using records already held, then follow the organisation's normal approval process. Report the suspicious account to the appropriate internal contact."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A senior title is not payment authorisation",
        "body": "Never treat a WhatsApp display name, profile photograph or email signature as sufficient approval for a financial transaction. New or changed beneficiary details must be independently verified and approved through established procedures."
      },
      {
        "type": "heading",
        "text": "Verify institutions without using the suspicious contact"
      },
      {
        "type": "paragraph",
        "text": "If a caller claims to represent a bank, government agency, school, delivery company or online platform, do not use the phone number, link or email address supplied in the suspicious contact as your only verification route. Open the official app yourself, use a website address you already know or locate contact details independently from a reliable source. For an in-person request, check the person's role through the institution's established reception or administrative process. Do not hand over a device, identity document or account access simply because someone displays a badge or letter."
      },
      {
        "type": "scenario",
        "title": "A fake bank support representative",
        "setting": "A student in Ugep receives a call from someone claiming to be a fraud-prevention officer at the student's bank.",
        "situation": "The caller correctly states the student's name and mentions a recent transaction. They say the account is under attack and ask the student to read an OTP so they can block the criminal. The caller sounds professional and says the matter must remain confidential.",
        "evidence": [
          "The caller's identity has not been confirmed through the bank.",
          "Knowing the student's name or transaction details does not prove the caller is authorised.",
          "The caller asks for an OTP, which may authorise account access or a transaction.",
          "The caller uses confidentiality and urgency to discourage independent checks."
        ],
        "decision": "Should the student read the OTP because the caller knows details about the account?",
        "consequence": "The code may allow the caller to complete a login, reset or transaction. The caller's knowledge may have come from a previous exposure and does not establish legitimate authority.",
        "response": "Do not share the OTP or any PIN. End the call and contact the bank using its official app or a trusted number obtained independently. Ask the bank to check the reported activity and follow its account-protection instructions. Report the call and preserve its details."
      },
      {
        "type": "heading",
        "text": "When the account itself may be genuine but compromised"
      },
      {
        "type": "paragraph",
        "text": "Not every impersonation uses a newly created fake profile. A scammer may gain control of a real email or messaging account and then contact the victim's existing network. This can make the request appear more credible because the conversation history, account name and previous messages look familiar. Treat unusual requests from known accounts with care, especially requests for money, codes, confidential files, remote access or changed payment details. Confirm high-impact requests through a second channel even when the account appears genuine."
      },
      {
        "type": "professional-insight",
        "title": "Identity assurance must be separate from message appearance",
        "body": "In a professional security environment, authentication answers who or what is accessing a system; authorisation determines what that identity is permitted to do. A recognised name does not establish either. Verify identity through approved channels, confirm authority for the requested action and preserve separation of duties. For sensitive requests, use dual approval and out-of-band confirmation rather than trusting the communication channel that delivered the request."
      },
      {
        "type": "practical-action",
        "title": "Build a reliable identity-verification routine",
        "items": [
          "Save official contact details for banks, employers, schools and key service providers before an incident occurs.",
          "Agree on a second-channel confirmation method for urgent family and workplace requests.",
          "Require independent confirmation for new or changed supplier bank details.",
          "Use an internal directory or known number to confirm unusual instructions from managers and colleagues.",
          "Never disclose passwords, PINs, OTPs, wallet recovery phrases or authentication approval codes to a caller.",
          "Report suspected impersonation promptly and preserve message headers, account names, phone numbers and timestamps where available."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Recognise the identity. Verify the request.",
        "body": "A familiar face, trusted title or official-looking logo can be copied. Confirm who is communicating, whether they have authority and whether the requested action follows a safe process. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A01-M02-L04-Q01",
        "prompt": "A WhatsApp message displays your director's name and photograph and requests payment to a new bank account. What should you do?",
        "options": [
          "Pay because the profile looks familiar",
          "Forward the message to customers for confirmation",
          "Verify the request with the director through a previously trusted channel and follow payment approvals",
          "Ask the sender to repeat the account number"
        ],
        "correctOption": 2,
        "explanation": "Names and photographs can be copied or accounts compromised. Confirm the instruction independently and use established payment controls."
      },
      {
        "id": "CT-A01-M02-L04-Q02",
        "prompt": "A caller knows your name and a recent bank transaction and asks for your OTP. What does this information prove?",
        "options": [
          "That the caller is a genuine bank officer",
          "That the caller is authorised to access your account",
          "That the OTP is safe to disclose",
          "Nothing conclusive about the caller's identity or authority"
        ],
        "correctOption": 3,
        "explanation": "Personal or transaction details can be obtained from many sources. They do not authenticate the caller, and an OTP must not be shared."
      },
      {
        "id": "CT-A01-M02-L04-Q03",
        "prompt": "Why should a suspicious message not be verified using only the phone number or link contained in that same message?",
        "options": [
          "Because the contact details may be controlled by the impersonator",
          "Because official organisations never use phones",
          "Because every website link is automatically unsafe",
          "Because verification is unnecessary when a message has a logo"
        ],
        "correctOption": 0,
        "explanation": "The suspicious sender may provide their own number or a fake website. Use a separate contact route that you independently know to be genuine."
      },
      {
        "id": "CT-A01-M02-L04-Q04",
        "prompt": "Which statement correctly distinguishes authentication from authorisation?",
        "options": [
          "They both mean that a profile photograph looks genuine",
          "Authentication checks identity; authorisation checks what that identity is permitted to do",
          "Authorisation proves that a message has no spelling errors",
          "Authentication is only needed for online banking"
        ],
        "correctOption": 1,
        "explanation": "A person may be correctly identified but still lack permission to approve a payment or access particular information. Both identity and authority must be checked."
      }
    ]
  },
  "CT-A01-M02-L05": {
    "lessonId": "CT-A01-M02-L05",
    "version": "1.0",
    "estimatedMinutes": 18,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Promises of money, jobs, grants, prizes, investment returns and exclusive opportunities can make people overlook warning signs. Scammers use the possibility of gain to create excitement, fear of missing out and pressure to act. The promise may be attractive, but it is not evidence that the opportunity exists. Before paying a fee, submitting personal information or connecting a wallet, verify who is offering the opportunity, what the terms are and whether the promised benefit is real."
      },
      {
        "type": "heading",
        "text": "Why rewards make people vulnerable"
      },
      {
        "type": "paragraph",
        "text": "A reward can make a request feel like a shortcut to solving a financial problem or improving a person's future. A message may promise a grant, scholarship, job placement, giveaway, airdrop or unusually high investment return. The sender may use a countdown, limited slots, testimonials or screenshots of supposed winners to make the offer seem popular and urgent. These features can be fabricated. The central question is not how attractive the reward sounds, but whether the organisation, offer, process and requested action can be independently verified."
      },
      {
        "type": "bullet-list",
        "title": "Common reward-based manipulation tactics",
        "items": [
          "Fake grants and empowerment programmes that request registration, activation or processing fees.",
          "Prize and giveaway messages claiming that you have won a competition you did not enter.",
          "Job offers promising unusually high pay but requiring payment for recruitment, training or equipment through an unverified contact.",
          "Investment schemes promising guaranteed or unusually high returns with little or no risk.",
          "Crypto airdrops and token giveaways asking for wallet connections, recovery phrases or suspicious transaction approvals.",
          "Referral schemes that promise rewards for recruiting friends before the underlying product or business is verified.",
          "Fake testimonials, winner lists and payment screenshots designed to create social proof."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise the psychology behind the promise"
      },
      {
        "type": "paragraph",
        "text": "Scammers may combine several emotional triggers. Greed is not the only factor: a grant may appear to offer relief, a scholarship may represent a long-awaited opportunity, and a job may seem like a route out of unemployment. Fear of missing out encourages people to act before checking. Social proof makes an offer appear safe because others supposedly participated. Reciprocity may be used when a sender claims that a small fee is required to release a much larger benefit. Recognising these techniques helps you pause without blaming yourself for finding the offer appealing."
      },
      {
        "type": "steps",
        "title": "Use the REWARD verification test",
        "items": [
          "R — Recognise the promise. Identify exactly what is being offered, its value and what you must do or provide to receive it.",
          "E — Establish the organisation. Find the real organisation independently and check whether the offer is announced through its established official channels.",
          "W — Weigh the conditions. Read eligibility rules, fees, deadlines, risks and privacy terms. Be cautious of guaranteed returns, unexplained charges or pressure to recruit others.",
          "A — Authenticate the process. Confirm application, payment and selection steps using contact details you obtain independently.",
          "R — Reject unsafe requests. Do not disclose passwords, OTPs, PINs or wallet recovery phrases, install unknown apps or approve unexplained wallet transactions.",
          "D — Document and decide. Preserve the offer and relevant details. Proceed only when the organisation, offer and process are supported by reliable evidence."
        ]
      },
      {
        "type": "scenario",
        "title": "The ₦300,000 youth empowerment grant",
        "setting": "A graduate in Yakurr sees a forwarded message in a WhatsApp community group advertising a ₦300,000 youth empowerment grant.",
        "situation": "The message uses the name and logo of a recognised public institution. It says applicants must complete a form within one hour, provide their NIN and bank details, and pay a ₦4,000 verification fee to secure a place. A comment below claims that someone has already received the money.",
        "evidence": [
          "The forwarded message does not establish that the institution created or authorised the programme.",
          "The application link is not independently confirmed as an official application channel.",
          "The form requests sensitive identity and banking information.",
          "The fee is demanded before the applicant has verified the programme or its selection process.",
          "The one-hour deadline and testimonial are being used to encourage immediate action."
        ],
        "decision": "Should the graduate submit personal details and pay the fee before the deadline?",
        "consequence": "The applicant may lose the fee and expose identity and financial information to an unknown operator. The copied logo and testimonial do not prove that the grant is genuine.",
        "response": "Do not pay or submit the form yet. Locate the institution's official website or verified public communication independently. Confirm the programme name, eligibility, application dates, fees and application portal through an authoritative channel. If the offer cannot be confirmed, do not proceed and report the message to the group administrators and relevant platform."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A fee does not guarantee a reward",
        "body": "A request for an activation, clearance, release or processing fee is not proof that a grant or prize exists. Verify the programme and its payment rules independently before sending money or identity information."
      },
      {
        "type": "heading",
        "text": "Job and scholarship offers that exploit hope"
      },
      {
        "type": "paragraph",
        "text": "Fraudulent recruiters may copy a real company's name, advertise a position that does not exist or offer selection without a credible assessment. They may request payment for an interview, placement, compulsory training, medical checks or equipment through a personal account. Scholarship scams can use similar tactics, asking for application or award-release fees while impersonating a school, foundation or government programme. A genuine opportunity should have a verifiable organisation, a clear process and terms that can be confirmed outside the message that advertised it. Do not assume every fee is fraudulent, but independently verify the fee, recipient and official policy before paying."
      },
      {
        "type": "scenario",
        "title": "The guaranteed remote job offer",
        "setting": "A job seeker in Calabar receives an email offering a remote data-entry position with a well-known company.",
        "situation": "The sender says the applicant has been selected without an interview and must pay ₦18,500 to a personal bank account for an onboarding certificate and work equipment delivery. The email uses the company's logo and says the offer will be withdrawn if payment is not received that day.",
        "evidence": [
          "The sender's email address and recruitment authority have not been verified.",
          "The applicant has not confirmed the vacancy on the company's official careers channel.",
          "The offer skips the expected selection process and requires payment to a personal account.",
          "The short deadline pressures the applicant to pay before checking.",
          "The logo alone does not establish that the company sent the email."
        ],
        "decision": "Should the applicant pay to secure the job?",
        "consequence": "The applicant may lose money and disclose personal information to an impersonator. The supposed employer may continue requesting additional fees.",
        "response": "Do not pay or send identity documents yet. Find the company's careers page independently and confirm the vacancy and recruitment process. Contact the organisation through an independently located official channel if necessary. Preserve the email and report it if it is impersonation."
      },
      {
        "type": "heading",
        "text": "Crypto rewards, airdrops and investment promises"
      },
      {
        "type": "paragraph",
        "text": "Crypto-related offers can be especially risky because a wallet connection or transaction approval may grant access to assets or authorise an irreversible transfer. A fake airdrop page may imitate a real project and ask for a recovery phrase, private key or signature. A supposed investment manager may promise fixed daily returns or guaranteed profit and display fabricated account balances. Never enter a recovery phrase into a website or share it with a person claiming to distribute rewards. Before interacting with a token or airdrop, verify the project through its independently confirmed official channels, check the domain carefully, understand what a wallet signature or approval permits, and avoid transactions you cannot explain."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never reveal a wallet recovery phrase to claim a reward",
        "body": "A recovery phrase gives control over the wallet. No legitimate airdrop, giveaway or support agent needs you to send it in a chat or enter it into an unverified claim page. Stop if a reward requires you to disclose it."
      },
      {
        "type": "professional-insight",
        "title": "Reward manipulation exploits decision incentives",
        "body": "In security awareness and fraud analysis, reward-based lures are assessed by the action they seek: payment, identity disclosure, credential submission, wallet connection, transaction approval or recruitment of others. Validate the sponsoring entity, the legitimacy of the opportunity and the safety of the requested workflow separately. A legitimate brand can be impersonated, and a genuine opportunity can still be delivered through an unsafe third-party channel. Use independent confirmation and documented approval before acting."
      },
      {
        "type": "practical-action",
        "title": "Create a safe opportunity-checking routine",
        "items": [
          "Search for grants, jobs, scholarships and public programmes through the sponsoring organisation's official channels, not only forwarded messages.",
          "Check whether the opportunity was one you entered or applied for before accepting a claim that you have won.",
          "Verify every fee, payment recipient and policy independently before paying.",
          "Do not share NIN details, bank credentials, OTPs or wallet recovery phrases with an unverified recruiter or reward agent.",
          "For crypto offers, inspect the domain and understand the wallet connection, signature or approval before proceeding.",
          "Treat guaranteed returns, secret offers, pressure to recruit others and unexplained charges as reasons for stronger scrutiny.",
          "Keep copies of suspicious messages, payment instructions and contact details so they can be reported."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the opportunity before pursuing the reward",
        "body": "A promise of money, employment, a scholarship or crypto rewards should never replace evidence. Confirm the organisation, offer and process independently before paying, sharing information or approving access. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A01-M02-L05-Q01",
        "prompt": "A forwarded grant message promises ₦300,000 but asks for a verification fee and NIN details before a one-hour deadline. What is the safest response?",
        "options": [
          "Pay quickly so you do not lose the slot",
          "Submit the form because the logo looks official",
          "Verify the programme, application channel and fee through the institution's independently located official channels",
          "Ask the group member who forwarded it to confirm the bank account"
        ],
        "correctOption": 2,
        "explanation": "A forwarded message, logo and deadline do not authenticate a programme. Confirm the organisation, offer, portal and payment rules independently before sharing information or money."
      },
      {
        "id": "CT-A01-M02-L05-Q02",
        "prompt": "A supposed employer offers you a job without an interview but requests payment to a personal account for onboarding. What should you do?",
        "options": [
          "Pay because the company logo appears on the email",
          "Verify the vacancy and recruitment process through the company's official careers channel before paying or sharing documents",
          "Send your bank login details to complete onboarding",
          "Recruit two friends to confirm that the offer is popular"
        ],
        "correctOption": 1,
        "explanation": "Impersonators can copy logos and job descriptions. Independently confirm the vacancy, recruiter and any official fees through the organisation's established channels."
      },
      {
        "id": "CT-A01-M02-L05-Q03",
        "prompt": "A crypto airdrop page asks you to enter your wallet recovery phrase to claim tokens. What should you do?",
        "options": [
          "Enter the phrase if the token reward is valuable",
          "Send the phrase to the project's support account",
          "Share only half of the recovery phrase",
          "Stop and do not disclose the phrase; verify the project and claim process independently"
        ],
        "correctOption": 3,
        "explanation": "A recovery phrase gives control over the wallet. Never disclose it to claim an airdrop or receive support. Verify the project and understand any wallet interaction before proceeding."
      },
      {
        "id": "CT-A01-M02-L05-Q04",
        "prompt": "Why do scammers use testimonials, winner screenshots and limited-time rewards?",
        "options": [
          "To create social proof and fear of missing out so people act before checking",
          "To provide independent proof that the offer is genuine",
          "To make payments reversible",
          "To show that the organisation has legal authority"
        ],
        "correctOption": 0,
        "explanation": "Testimonials and screenshots can be fabricated or taken out of context. They are not a substitute for independent confirmation of the organisation and offer."
      }
    ]
  },
  "CT-A01-M02-L06": {
    "lessonId": "CT-A01-M02-L06",
    "version": "1.0",
    "estimatedMinutes": 19,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Manipulation rarely depends on one warning sign. A scammer may combine urgency, fear, authority, familiarity, secrecy and an attractive reward until a request feels too important to question. This final lesson brings those patterns together. Your task is to recognise when emotions or social pressure are shaping a decision, pause the risky action, test the evidence and choose a safe response."
      },
      {
        "type": "heading",
        "text": "Recognise the pattern, not just the individual warning sign"
      },
      {
        "type": "paragraph",
        "text": "A message may look ordinary when viewed in isolation. A familiar name may appear trustworthy, a deadline may seem reasonable and a small fee may sound manageable. But when several signals appear together—an unexpected request, a new payment destination, secrecy, pressure, credential requests or a reward that seems unusually generous—the overall pattern deserves careful scrutiny. Do not wait for proof of fraud before protecting yourself from an unsafe action."
      },
      {
        "type": "bullet-list",
        "title": "The manipulation signals to recognise",
        "items": [
          "Urgency: the sender says there is no time to check or consult anyone.",
          "Fear: the sender threatens arrest, account closure, loss of money or harm to a loved one.",
          "Authority: the sender claims to be a bank officer, police officer, manager, government official or technical support agent.",
          "Familiarity: the sender uses a known name, photograph, writing style or compromised account.",
          "Reward: the sender promises a grant, job, prize, investment return or crypto benefit in exchange for quick action.",
          "Secrecy: the sender says not to tell family, colleagues, the bank or the organisation being impersonated.",
          "Unusual action: the sender asks for money, a new beneficiary, an OTP, a password, a recovery phrase, remote access or an unexplained wallet approval."
        ]
      },
      {
        "type": "heading",
        "text": "Use a complete decision process"
      },
      {
        "type": "steps",
        "title": "The STOP–VERIFY–DECIDE method",
        "items": [
          "STOP — Interrupt the pressure. Do not pay, click, disclose credentials, install software or approve a transaction while the request is unverified.",
          "IDENTIFY — State the claim and requested action in plain language. What is the sender saying has happened, and what do they want you to do?",
          "EXAMINE — Look for manipulation signals and inconsistencies. Check the sender, destination, deadline, payment details and whether the request follows normal procedure.",
          "VERIFY — Confirm the identity and claim through an independent channel you already trust. Do not use only the contact details supplied in the suspicious message.",
          "CONSULT — For high-impact decisions, involve an appropriate trusted person, supervisor, bank or professional adviser through a known route.",
          "DECIDE — Proceed only when the evidence supports the request and the action is safe. If it cannot be verified, refuse the risky action and report the contact.",
          "PRESERVE — Keep relevant messages, sender details, transaction references and timestamps when suspicious activity needs to be reported."
        ]
      },
      {
        "type": "scenario",
        "title": "The combined grant and bank-warning scam",
        "setting": "A trader in Ugep receives a WhatsApp message claiming that a government empowerment grant has been approved in the trader's name.",
        "situation": "The message promises ₦450,000 and displays an official-looking logo. It says the grant must be claimed within thirty minutes by paying a ₦5,000 release fee through a link. When the trader hesitates, a caller claims to be a bank security officer and warns that the trader's account may be blocked if the application is not completed. The caller asks for an OTP to 'protect' the account and says the discussion must remain confidential.",
        "evidence": [
          "The grant was not independently confirmed through the named institution's official channels.",
          "The release fee is requested through a link supplied by the unverified message.",
          "The short deadline and threat of account restriction create urgency and fear.",
          "The caller claims bank authority but has not been authenticated.",
          "The caller asks for an OTP and demands secrecy.",
          "The grant claim and bank warning are being used together to push the trader towards payment and credential disclosure."
        ],
        "decision": "What should the trader do, and which parts of the request must be verified separately?",
        "consequence": "Paying the fee may cause financial loss, while sharing the OTP may allow account access or a transaction. The combined story is designed to make two unverified claims reinforce each other.",
        "response": "Do not pay, open the link or disclose the OTP. End the call and contact the bank through its official app or a trusted number obtained independently. Separately verify the grant with the named institution through its official channels. Preserve the message, caller details and payment instructions, and report the suspected impersonation."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "One believable detail does not validate the whole story",
        "body": "A scammer may know your name, display a real logo or mention a genuine organisation. That does not authenticate the sender, prove the offer exists or make the requested action safe. Verify each important claim independently."
      },
      {
        "type": "heading",
        "text": "Choose the response that matches the risk"
      },
      {
        "type": "paragraph",
        "text": "Not every suspicious message requires the same response. A low-risk unsolicited promotion may simply be ignored and reported. A request for an OTP, password, wallet recovery phrase, remote access or payment requires immediate refusal and stronger protective steps. If you have already disclosed a code or approved a transaction, contact the relevant bank or service provider through a trusted channel as soon as possible, secure the affected account and follow its incident-reporting process. If a threat suggests immediate physical danger, move to safety and contact appropriate emergency support through independently verified details."
      },
      {
        "type": "bullet-list",
        "title": "A practical response guide",
        "items": [
          "Unexpected prize or grant: do not pay or submit sensitive information until the programme and application channel are verified.",
          "Threatening call or message: stop the conversation, preserve details and verify the alleged issue with the named institution independently.",
          "Known person asking for money: confirm through a previously saved number or another trusted contact route.",
          "Changed supplier or beneficiary details: hold payment and use established records and approval controls to confirm the change.",
          "OTP, PIN or password request: do not disclose it; contact the service provider through its official channel if an account issue is alleged.",
          "Wallet recovery or transaction request: do not share the recovery phrase or approve an unexplained signature; verify the project and transaction purpose independently.",
          "Threat of blackmail or exposure: avoid further disclosure, preserve evidence and seek trusted platform or appropriate authority support."
        ]
      },
      {
        "type": "heading",
        "text": "What if you have already acted?"
      },
      {
        "type": "paragraph",
        "text": "Do not let embarrassment or fear delay containment. If money has been transferred, contact your bank or payment provider immediately and provide the transaction reference, time, amount and recipient details. Ask what protective or dispute steps are available; recovery is not guaranteed. If you shared an OTP or password, use a trusted device and official service channel to secure the account, change exposed credentials where appropriate, revoke unfamiliar sessions and review recovery methods. If a wallet recovery phrase was exposed, treat the wallet as compromised and seek trusted guidance to move remaining assets to a newly secured wallet; never enter the exposed phrase into a recovery website supplied by a stranger. Preserve original evidence and report the incident through relevant official channels."
      },
      {
        "type": "professional-insight",
        "title": "Make decisions from verified evidence, not emotional intensity",
        "body": "A useful security decision records the claim, the requested action, the source of evidence, the independent verification performed and the approval or escalation outcome. This reduces the influence of urgency, seniority and familiarity. In organisations, use dual control for sensitive payments, known contact directories, documented exception handling and clear incident-reporting routes. In personal settings, agree on family verification methods and keep trusted service contacts available before an emergency occurs."
      },
      {
        "type": "practical-action",
        "title": "Build your personal manipulation-resistance routine",
        "items": [
          "Save trusted contact details for your bank, employer, school and key service providers.",
          "Agree with family members how urgent requests for money or help will be confirmed.",
          "For work and business payments, require independent confirmation of new or changed beneficiary details.",
          "Never disclose passwords, PINs, OTPs or wallet recovery phrases to someone who contacts you unexpectedly.",
          "Pause when a request combines a deadline, threat, secrecy or unusually attractive reward.",
          "Use a second trusted person or established approval process for high-impact decisions.",
          "Keep suspicious messages and transaction evidence in a safe place and report them through appropriate channels.",
          "If you have already acted, focus on containment and reporting rather than blame."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Make verification stronger than pressure",
        "body": "Urgency, fear, authority, familiarity and rewards are not proof. Identify the claim, verify the person and process independently, and act only when the evidence supports it. Stop. Verify. Stay Safe."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A01-M02-L06-Q01",
        "prompt": "A grant message promises ₦450,000, demands a release fee and is followed by a caller asking for an OTP. What is the safest response?",
        "options": [
          "Pay the fee but keep the OTP private",
          "Share the OTP because the caller claims to protect the bank account",
          "Stop both requests, verify the grant and bank claim separately through trusted independent channels, and disclose no OTP",
          "Forward the message to more people to ask whether they have received the grant"
        ],
        "correctOption": 2,
        "explanation": "The reward, deadline, threat and OTP request are separate claims that must not be trusted as a package. Do not pay or disclose the code; verify each claim independently."
      },
      {
        "id": "CT-A01-M02-L06-Q02",
        "prompt": "Which combination should trigger the strongest caution?",
        "options": [
          "A published deadline on an official website that you reached independently",
          "An unexpected request combining secrecy, a new payment destination and pressure to act immediately",
          "A routine message confirming an action you initiated inside an official app",
          "A colleague asking to arrange a meeting through the normal work calendar"
        ],
        "correctOption": 1,
        "explanation": "Secrecy, changed payment details and immediate pressure combine to bypass normal verification and approval controls."
      },
      {
        "id": "CT-A01-M02-L06-Q03",
        "prompt": "You have already shared an OTP with a suspicious caller. What should you do?",
        "options": [
          "Wait to see whether money disappears",
          "Delete the call log and message",
          "Send the caller another code to cancel the first one",
          "Contact the service provider through a trusted channel immediately, secure the account and follow its incident-response instructions"
        ],
        "correctOption": 3,
        "explanation": "Treat the account as potentially compromised. Contact the provider promptly through an official channel and take protective steps without further engaging the caller."
      },
      {
        "id": "CT-A01-M02-L06-Q04",
        "prompt": "What is the best overall response when a request uses fear, authority, familiarity or rewards to influence you?",
        "options": [
          "Act first because the sender may be important",
          "Reject every message that contains a deadline",
          "Identify the claim and requested action, verify independently, consult when needed and proceed only when evidence supports it",
          "Trust the request if at least one detail is correct"
        ],
        "correctOption": 2,
        "explanation": "A structured process separates emotional pressure from evidence. Verify identity, claim and action independently, then decide based on what can be confirmed."
      }
    ]
  }
};
