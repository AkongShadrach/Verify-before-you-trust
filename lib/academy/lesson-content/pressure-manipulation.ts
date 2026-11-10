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
};
