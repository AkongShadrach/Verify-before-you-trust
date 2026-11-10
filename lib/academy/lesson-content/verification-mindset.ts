import type { AcademyLessonContentRecord } from "./lesson-content";

export const VERIFICATION_MINDSET_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A01-M01-L01": {
    lessonId: "CT-A01-M01-L01",
    version: "1.0",
    estimatedMinutes: 14,
    contentStatus: "draft",
    blocks: [
      {
        type: "lead",
        text: "Cybersecurity begins with a decision: what will you trust, and what evidence supports that trust? A convincing message, familiar name, official-looking logo or urgent phone call is not proof. The verification mindset means pausing, identifying what is being claimed, checking it through a reliable and independent route, and acting only when the evidence is strong enough."
      },
      {
        type: "heading",
        text: "Trust is a decision, not a feeling"
      },
      {
        type: "paragraph",
        text: "People make digital decisions every day: opening links, approving login prompts, sending money, sharing identity documents, installing applications and responding to requests from people they know. Attackers exploit normal human habits such as politeness, speed, fear, curiosity and trust. A message can look professional and still be fraudulent. A caller can know your name and still be an impostor. Familiarity may be a reason to check, but it is never a substitute for checking."
      },
      {
        type: "bullet-list",
        title: "Examples of claims that require verification",
        items: [
          "A bank message says your account will be blocked unless you act immediately.",
          "A colleague asks you to pay a supplier using a new account number.",
          "A buyer sends a transfer screenshot and asks you to release goods.",
          "A support agent asks for your OTP, PIN or wallet recovery phrase.",
          "A website claims to be an official portal and requests your identity details."
        ]
      },
      {
        type: "heading",
        text: "Start by identifying the claim"
      },
      {
        type: "paragraph",
        text: "Before deciding whether something is genuine, state exactly what you are being asked to believe. Is the sender claiming to represent a bank, employer, government agency, school, delivery company, friend or cryptocurrency service? Are they claiming that money has arrived, an account is at risk, a reward is waiting or a payment destination has changed? A precise claim is easier to test than a vague feeling that something looks suspicious."
      },
      {
        type: "steps",
        title: "A practical verification sequence",
        items: [
          "Pause. Do not click, pay, disclose information or approve a request while under pressure.",
          "Identify the claim. Write down what the person, message or website wants you to believe or do.",
          "Identify the risk. Consider what could be lost: money, account access, personal information, devices or control of a business process.",
          "Choose an independent route. Use a trusted app already installed, a saved contact, a known official website address or another verified channel.",
          "Check the relevant evidence. Confirm the person, destination, transaction, request or account status using that independent route.",
          "Decide proportionately. Proceed only when the evidence supports the action; otherwise stop and escalate or report."
        ]
      },
      {
        type: "heading",
        text: "Independent verification matters"
      },
      {
        type: "paragraph",
        text: "A verification route is not independent if it comes from the same untrusted message. For example, calling a phone number printed in a suspicious SMS may simply connect you to the same fraud operation. Instead, use the number on your bank card, the official app already on your phone, a website address you know and enter yourself, or a contact method confirmed through a separate trusted source. Do not rely on a link, phone number or QR code supplied by the person whose claim you are checking."
      },
      {
        type: "heading",
        text: "Evidence must match the claim"
      },
      {
        type: "paragraph",
        text: "Different claims require different evidence. A payment screenshot does not prove that funds have arrived; check the account or wallet transaction record. A caller's knowledge of your name does not prove their identity; contact the organisation independently. A padlock icon or HTTPS connection only indicates an encrypted connection to a website; it does not prove that the website belongs to the organisation it imitates. Ask what evidence would genuinely confirm the claim, then check that evidence at its source."
      },
      {
        type: "scenario",
        title: "The supplier's bank details have changed",
        setting: "A small business in Ugep is preparing to pay a regular supplier for goods.",
        situation: "An employee receives a WhatsApp message from an account displaying the supplier's familiar business name. The message says the supplier has changed banks and asks that today's payment be sent to a new account immediately. The message includes an invoice with the supplier's logo.",
        evidence: [
          "The payment destination is different from the one used previously.",
          "The request arrived through a messaging account rather than the established payment-change process.",
          "The invoice logo and display name can be copied.",
          "No one has independently confirmed the change with the supplier."
        ],
        decision: "Should the employee pay because the message and invoice look familiar?",
        consequence: "If the account is controlled by an impostor, the money may be sent to a fraudster. A genuine supplier may not receive payment, and recovering a transfer can be difficult.",
        response: "Pause the payment. Contact the supplier using a previously verified phone number or established contact, not the number or link in the new message. Confirm the account name and full payment details, document who authorised the change, and follow the business's approval process before paying."
      },
      {
        type: "callout",
        tone: "warning",
        title: "A familiar appearance can be manufactured",
        body: "Names, profile photographs, logos, email signatures, invoices and screenshots can be copied or manipulated. Treat them as clues to investigate, not as proof of identity or authenticity."
      },
      {
        type: "professional-insight",
        title: "Verification is a control",
        body: "In professional security practice, verification reduces the chance that an untrusted instruction becomes an authorised action. It is especially important for high-impact actions such as payments, account recovery, access changes and disclosure of sensitive information. Independent confirmation, separation of duties and an auditable record make the decision more reliable."
      },
      {
        type: "practical-action",
        title: "Apply the mindset today",
        items: [
          "Choose one important account and confirm that its official recovery and support routes are known.",
          "Save trusted contact details for your bank and other essential services before an emergency occurs.",
          "Agree with family members or colleagues how unusual payment and urgent requests will be independently confirmed.",
          "Before your next online payment, verify the recipient, amount and purpose through a trusted route."
        ]
      },
      {
        type: "callout",
        tone: "takeaway",
        title: "Verify before you trust",
        body: "Pause, identify the claim, find independent evidence and then decide. When you cannot verify a request, do not proceed merely because it looks familiar, sounds official or feels urgent."
      }
    ],
    knowledgeCheck: [
      {
        id: "CT-A01-M01-L01-Q01",
        prompt: "What best describes the verification mindset?",
        options: [
          "Trusting messages that look professional",
          "Pausing and checking claims through reliable, independent evidence",
          "Rejecting every message received online",
          "Trusting a person whenever they know your name"
        ],
        correctOption: 1,
        explanation: "Verification means identifying a claim and checking it through a reliable route independent of the untrusted request."
      },
      {
        id: "CT-A01-M01-L01-Q02",
        prompt: "A message provides a phone number and asks you to call it to confirm an urgent bank warning. What is the safest next step?",
        options: [
          "Call immediately because the number is included",
          "Reply and ask the sender to prove they work for the bank",
          "Use a trusted bank contact route obtained independently",
          "Forward the message to friends and ask them to decide"
        ],
        correctOption: 2,
        explanation: "A number supplied in the suspicious message is part of the unverified request. Use a known, independently obtained bank contact route."
      },
      {
        id: "CT-A01-M01-L01-Q03",
        prompt: "A supplier sends new bank details from a familiar messaging profile. What should you do before paying?",
        options: [
          "Pay because the profile name is familiar",
          "Verify the change with the supplier through a previously trusted contact method",
          "Pay a small amount first without checking",
          "Accept the invoice logo as confirmation"
        ],
        correctOption: 1,
        explanation: "A familiar profile and copied invoice can be impersonated. Confirm payment changes through an established, independently verified channel."
      },
      {
        id: "CT-A01-M01-L01-Q04",
        prompt: "What does an HTTPS padlock on a website prove?",
        options: [
          "The website is owned by the organisation named on the page",
          "The offer on the website is genuine",
          "The website is safe because criminals cannot use HTTPS",
          "The connection is encrypted, but the website's identity and legitimacy still need checking"
        ],
        correctOption: 3,
        explanation: "HTTPS protects the connection in transit. It does not by itself establish that a website is legitimate or belongs to the organisation it claims to represent."
      }
    ]
  }
};
