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
  },
  "CT-A01-M01-L02": {
    lessonId: "CT-A01-M01-L02",
    version: "1.0",
    estimatedMinutes: 14,
    contentStatus: "draft",
    blocks: [
      {
        type: "lead",
        text: "A convincing appearance can influence your first impression, but it cannot establish that a message, document, profile, payment alert or website is genuine. Evidence is information that can be checked and that directly supports a particular claim. This lesson develops the habit of separating what something looks like from what it actually proves."
      },
      {
        type: "heading",
        text: "Appearance is a clue, not confirmation"
      },
      {
        type: "paragraph",
        text: "Fraudulent content can copy logos, colours, signatures, profile photographs, letterheads and familiar writing styles. A screenshot can be edited, an email display name can be changed, and a social profile can imitate a real person. These features may help you decide what to investigate, but they are weak evidence of identity or authenticity because an impostor can reproduce them."
      },
      {
        type: "bullet-list",
        title: "Common appearances that can mislead",
        items: [
          "A bank logo on a text message does not prove the bank sent it.",
          "A familiar display name or profile photo does not prove who controls the account.",
          "A payment receipt image does not prove that funds reached your account.",
          "A certificate or offer letter does not prove that the issuing organisation recognises it.",
          "A padlock or HTTPS connection does not prove that a website is the genuine website of the named organisation."
        ]
      },
      {
        type: "heading",
        text: "Ask what the evidence actually proves"
      },
      {
        type: "paragraph",
        text: "Evidence should be assessed against a specific claim. A screenshot may prove that someone created or possesses an image; it does not necessarily prove the event depicted happened. A caller's knowledge of personal details may show that the caller has access to those details; it does not establish their authority. An email arriving from a familiar display name does not prove that the genuine account owner sent it. Avoid allowing one piece of evidence to prove more than it can support."
      },
      {
        type: "steps",
        title: "Evaluate evidence in five steps",
        items: [
          "State the exact claim being made, such as 'the transfer has arrived' or 'this person represents my bank'.",
          "Identify the source of the evidence and whether that source can be independently trusted.",
          "Check whether the evidence is current, complete and relevant to the claim.",
          "Look for independent confirmation from the actual service, organisation, account or person involved.",
          "Decide whether the evidence is sufficient for the risk of the action. If it is not, pause and seek stronger confirmation."
        ]
      },
      {
        type: "heading",
        text: "Prefer evidence from the authoritative source"
      },
      {
        type: "paragraph",
        text: "The strongest practical confirmation usually comes from the system or organisation responsible for the fact being checked. To confirm a bank transfer, inspect the receiving account's transaction history or contact the bank through its official channel. To confirm a job offer, contact the employer through contact details independently obtained from its established website or office. To confirm a person's unusual request, use a previously verified number or a separate trusted communication channel."
      },
      {
        type: "heading",
        text: "Check context, not just isolated details"
      },
      {
        type: "paragraph",
        text: "Genuine information can be copied and used in a misleading context. An old payment receipt may be presented as a new payment. A real company name may appear on a fake recruitment advert. A legitimate website may be linked from a fraudulent message in a way that hides a different destination. Check dates, amounts, account identifiers, recipient details, the exact web address and whether the request fits the normal process. A detail that is accurate in isolation may still not validate the whole request."
      },
      {
        type: "scenario",
        title: "The payment alert that looks official",
        setting: "A phone accessories seller in Calabar is waiting for a customer to pay ₦85,000 for a device.",
        situation: "The customer shows the seller a screenshot with the bank's logo, the seller's name, the amount and a successful transaction message. The customer says the banking app is slow and asks to take the phone immediately.",
        evidence: [
          "The seller can see only an image on the customer's phone.",
          "The seller's own banking app has not shown a matching incoming transaction.",
          "The screenshot contains the expected name and amount, but those details can be edited or reused.",
          "The customer is applying pressure to release the device before confirmation."
        ],
        decision: "Does the screenshot prove that the seller has received ₦85,000?",
        consequence: "If the seller treats the image as proof and releases the device, the payment may never arrive. The seller may lose both the product and the opportunity to resolve the transaction before handover.",
        response: "Do not release the device based only on the screenshot. Check the receiving account or merchant transaction record directly. If the transaction is pending or absent, explain that the goods can be released after confirmed payment. Keep the interaction calm and retain relevant records if a dispute arises."
      },
      {
        type: "callout",
        tone: "warning",
        title: "Do not confuse a copy with the original record",
        body: "A screenshot, forwarded message, printed document or screen recording can be useful context, but it is not automatically an authoritative record. Confirm important facts at the source that controls them."
      },
      {
        type: "professional-insight",
        title: "Evidence quality should match decision impact",
        body: "Security teams distinguish indicators from confirmation. A suspicious logo mismatch may be an indicator; an independently verified account record is stronger evidence of a transaction. For high-impact actions, such as changing supplier bank details, granting administrator access or disclosing sensitive records, require stronger confirmation and an auditable approval process."
      },
      {
        type: "practical-action",
        title: "Practise separating appearance from proof",
        items: [
          "Choose a recent message, payment claim or online offer and write down exactly what it claims.",
          "List the visible features that make it look genuine, then identify which of those features an impostor could copy.",
          "Identify the authoritative source that could confirm the claim independently.",
          "For any important payment, access or identity request, wait for that confirmation before acting."
        ]
      },
      {
        type: "callout",
        tone: "takeaway",
        title: "Evidence must support the exact claim",
        body: "Do not ask only whether something looks genuine. Ask what it proves, who can verify it and whether that verification is independent. Appearance may attract attention; evidence should guide the decision."
      }
    ],
    knowledgeCheck: [
      {
        id: "CT-A01-M01-L02-Q01",
        prompt: "A message contains a bank logo and the bank's familiar colours. What does this establish?",
        options: [
          "The bank definitely sent the message",
          "The message is safe to follow",
          "Only that the message displays copied or familiar branding; the sender still needs verification",
          "That the account mentioned in the message exists"
        ],
        correctOption: 2,
        explanation: "Branding can be copied. It is a clue to investigate, not proof of the sender's identity or the message's legitimacy."
      },
      {
        id: "CT-A01-M01-L02-Q02",
        prompt: "A customer shows a screenshot of a successful transfer, but no payment appears in your receiving account. What is the strongest next step?",
        options: [
          "Release the goods because the screenshot looks official",
          "Confirm the transaction through your own bank or merchant account records",
          "Accept the customer's explanation that the bank is delayed",
          "Ask the customer to send the screenshot to another person"
        ],
        correctOption: 1,
        explanation: "The receiving account or official transaction record is the appropriate source for confirming whether funds arrived."
      },
      {
        id: "CT-A01-M01-L02-Q03",
        prompt: "Why should evidence be checked against the exact claim being made?",
        options: [
          "Because one genuine detail proves every part of a request",
          "Because evidence may support a limited fact without proving the wider claim",
          "Because screenshots are always false",
          "Because official organisations never use digital messages"
        ],
        correctOption: 1,
        explanation: "A real company name, accurate personal detail or copied receipt may be genuine in isolation but does not prove the whole request is authentic."
      },
      {
        id: "CT-A01-M01-L02-Q04",
        prompt: "Which is generally the strongest way to verify an unusual request from someone claiming to be a colleague?",
        options: [
          "Trust the display name and profile photo",
          "Reply in the same suspicious conversation",
          "Use a previously verified contact method or separate trusted channel",
          "Accept the request if its wording sounds familiar"
        ],
        correctOption: 2,
        explanation: "A separate, previously verified communication route helps confirm the person's identity without relying on the potentially compromised channel."
      }
    ]
  },
  "CT-A01-M01-L03": {
    lessonId: "CT-A01-M01-L03",
    version: "1.0",
    estimatedMinutes: 13,
    contentStatus: "draft",
    blocks: [
      {
        type: "lead",
        text: "Before deciding whether to trust a message or act on a request, identify exactly what is being claimed. Many misleading messages combine a plausible fact with an unproven conclusion or a risky instruction. Separating those parts helps you investigate the right question instead of accepting the sender's entire story."
      },
      {
        type: "heading",
        text: "A message can contain several different claims"
      },
      {
        type: "paragraph",
        text: "Consider a message that says: 'Your bank account has been flagged, your funds will be frozen tonight, and you must use this link to restore access.' This contains multiple claims: that the account was flagged, that a freeze is scheduled, and that the supplied link is an authorised recovery route. Even if one detail is true, the other claims do not automatically become true. Treat each important statement as something that needs its own support."
      },
      {
        type: "bullet-list",
        title: "Separate the parts of a message",
        items: [
          "Fact claim: something the sender says has happened, such as a payment being made or an account being restricted.",
          "Identity claim: who the sender says they are, such as a bank employee, recruiter or supplier.",
          "Authority claim: what the sender says they are permitted to do or request.",
          "Prediction or threat: what the sender says will happen if you do not act.",
          "Instruction: what the sender wants you to do, such as click, pay, approve, install or disclose information."
        ]
      },
      {
        type: "heading",
        text: "Turn vague statements into checkable questions"
      },
      {
        type: "paragraph",
        text: "A vague statement such as 'your account is at risk' does not tell you what happened, which account is involved, when the event occurred or what evidence exists. Rewrite it as a precise question: 'Has my bank recorded a security restriction on my account today?' A specific question points towards a source that can answer it. It also makes it harder for an alarming message to push you into following an unrelated instruction."
      },
      {
        type: "steps",
        title: "A practical claim-identification method",
        items: [
          "Pause before following any instruction, especially one involving money, credentials, identity documents or account access.",
          "Underline the exact statements that matter. Do not treat the entire message as one claim.",
          "Separate factual statements from identity, authority, prediction and instruction claims.",
          "Rewrite each important statement as a neutral question that could be answered with evidence.",
          "Identify which source is responsible for confirming each question, then investigate before deciding what to do."
        ]
      },
      {
        type: "heading",
        text: "Do not let an instruction answer its own claim"
      },
      {
        type: "paragraph",
        text: "A message that says 'your account is blocked, so sign in here' is not proof that the account is blocked, and the supplied link is not proof of an authorised route. The sender is making a claim and offering a solution at the same time. Verify the underlying issue independently before considering any action. Use an official app, a known website address or contact details you already trust rather than relying on the message's own link or phone number."
      },
      {
        type: "heading",
        text: "Check what is missing"
      },
      {
        type: "paragraph",
        text: "Important gaps can include an unclear account or transaction reference, an unexplained change of payment details, a missing date, a vague organisation name, no verifiable contact route or a request that does not match the normal process. Missing information does not automatically prove fraud, but it means you do not yet have enough information to accept the claim. Ask for clarification through a trusted channel without sharing secrets or using contact details supplied only in the suspicious message."
      },
      {
        type: "scenario",
        title: "The urgent scholarship message",
        setting: "A student in Ugep receives a WhatsApp message carrying a familiar education programme logo.",
        situation: "The message claims that the student's scholarship application has been approved, that a ₦12,000 processing fee must be paid before midnight, and that payment should be made to a personal bank account. It also says the offer will be cancelled if the student contacts the programme office.",
        evidence: [
          "The message contains three separate claims: approval, a required fee and a deadline.",
          "The sender has not provided a verifiable application reference or official notice.",
          "The payment instruction points to an individual account rather than a confirmed programme payment channel.",
          "The warning against contacting the programme office discourages independent checking."
        ],
        decision: "What should the student verify first, and should the payment instruction be treated as proof of approval?",
        consequence: "If the student accepts the claims as one package, the student may pay a fraudster without ever having received a genuine scholarship offer.",
        response: "Separate the approval claim from the fee, deadline and payment instructions. Check the application status with the programme using independently obtained official contact details. Do not pay or submit sensitive information until the programme confirms the offer and its legitimate process."
      },
      {
        type: "callout",
        tone: "warning",
        title: "A demand is not evidence",
        body: "A sender cannot prove that an account is blocked by telling you to click a link, or prove that a scholarship is approved by demanding a fee. Verify the underlying claim independently before following the proposed instruction."
      },
      {
        type: "professional-insight",
        title: "Claim decomposition improves incident triage",
        body: "Analysts break an alert or report into discrete, testable assertions: what happened, which asset or identity is involved, when it happened, what evidence supports it and what action is being requested. This prevents an unverified assumption from becoming the basis for a response or escalation."
      },
      {
        type: "practical-action",
        title: "Break down a real-world message",
        items: [
          "Choose a message that asks you to pay, sign in, approve access or share information. Do not click its links or follow its instructions.",
          "List each factual, identity, authority, prediction and instruction claim separately.",
          "Rewrite the important claims as neutral questions.",
          "Identify an independent source for each question and record what remains unconfirmed.",
          "Make no high-impact decision while a critical claim remains unsupported."
        ]
      },
      {
        type: "callout",
        tone: "takeaway",
        title: "Know exactly what you are being asked to believe",
        body: "Separate the story from the instruction. Turn each important claim into a clear question, verify it with the right source and do not allow urgency or a proposed solution to stand in for proof."
      }
    ],
    knowledgeCheck: [
      {
        id: "CT-A01-M01-L03-Q01",
        prompt: "A message says your bank account is restricted and instructs you to sign in through its link. What is the best way to assess it?",
        options: [
          "Treat the restriction and link as one confirmed fact",
          "Separate the restriction claim from the instruction and check the account through an official route",
          "Click the link to see whether the warning is genuine",
          "Assume the message is genuine if it includes your name"
        ],
        correctOption: 1,
        explanation: "The underlying account claim and the proposed sign-in route are separate claims. Verify the account status independently and do not rely on the message's link."
      },
      {
        id: "CT-A01-M01-L03-Q02",
        prompt: "Why should a long message containing several claims be broken into separate statements?",
        options: [
          "So that one true detail cannot make unrelated claims seem proven",
          "So you can ignore every part of the message",
          "Because every long message is fraudulent",
          "So you can follow the sender's instructions faster"
        ],
        correctOption: 0,
        explanation: "Each important statement needs evidence appropriate to that statement. One accurate detail does not validate the whole message."
      },
      {
        id: "CT-A01-M01-L03-Q03",
        prompt: "A scholarship message says an offer is approved but demands a fee and discourages contacting the programme office. What should the recipient do?",
        options: [
          "Pay quickly because the deadline is close",
          "Ask the sender to confirm using the same WhatsApp account",
          "Verify the application and payment process through independently obtained official programme contacts",
          "Share their identity documents to prove eligibility"
        ],
        correctOption: 2,
        explanation: "The approval, fee, deadline and payment destination are separate claims. The programme's independently verified channel should confirm the offer and legitimate process."
      },
      {
        id: "CT-A01-M01-L03-Q04",
        prompt: "Which is the most useful way to rewrite the vague claim 'your account is at risk'?",
        options: [
          "The sender must be an expert",
          "Has my bank recorded a security restriction on my account today?",
          "I should immediately use the link provided",
          "My account will certainly be closed"
        ],
        correctOption: 1,
        explanation: "A neutral, specific question can be checked with the organisation responsible for the account and avoids accepting the sender's interpretation."
      }
    ]
  },
  "CT-A01-M01-L04": {
    lessonId: "CT-A01-M01-L04",
    version: "1.0",
    estimatedMinutes: 14,
    contentStatus: "draft",
    blocks: [
      {
        type: "lead",
        text: "A suspicious message should not be used as the only source for confirming itself. Independent verification means checking a claim through a separate, trustworthy route that does not depend on the contact details, links or instructions supplied by the unverified message. This reduces the chance that one compromised channel controls both the claim and the supposed proof."
      },
      {
        type: "heading",
        text: "What makes a check independent?"
      },
      {
        type: "paragraph",
        text: "A check is independent when the confirmation comes from a source or route that is not controlled by the person making the original claim. If a message from an unknown number tells you to call another number in that same message, you have not independently confirmed the sender. If a social media account sends a link to a form hosted on an unfamiliar domain, opening that form does not verify the account's authority. Use a channel you already know to be genuine or obtain contact details from a trusted source separately."
      },
      {
        type: "bullet-list",
        title: "Examples of stronger independent channels",
        items: [
          "Open your bank's official app or type its known website address yourself instead of following a message link.",
          "Call a colleague using a number already saved and previously verified, not a new number supplied in the request.",
          "Check a job, grant or scholarship announcement through the organisation's established website or office contact details obtained separately.",
          "Confirm a supplier's changed bank details using a previously verified contact and an established approval process.",
          "Check a wallet or blockchain transaction using the correct network's trusted wallet records or a reliable block explorer reached independently."
        ]
      },
      {
        type: "heading",
        text: "Avoid circular verification"
      },
      {
        type: "paragraph",
        text: "Circular verification happens when the source making a claim also supplies the only route used to confirm it. A fake support agent may give you a second phone number that belongs to the same fraud operation. A fraudulent advert may link to a cloned application portal that repeats the advert's claims. Multiple pages, phone numbers or profiles do not create independence if they are all controlled by the same source. Look for a genuine relationship with the organisation and a route that existed independently of the suspicious request."
      },
      {
        type: "steps",
        title: "Verify through a separate route",
        items: [
          "Stop using the link, number, QR code or account supplied in the suspicious request.",
          "Identify the organisation or person whose authority or action needs confirmation.",
          "Find a contact route independently: use a known app, a saved trusted number, an official website address already known to you, or a verified physical office.",
          "Ask a precise question about the claim without disclosing passwords, OTPs, PINs or recovery phrases.",
          "Compare the response with the original request and record the confirmation source and time when the decision is important."
        ]
      },
      {
        type: "heading",
        text: "Independence is not the same as using any second source"
      },
      {
        type: "paragraph",
        text: "A random search result, forwarded message, online comment or second unfamiliar profile may repeat the same false information. Consider who operates the source, how it is connected to the organisation, whether it has authority over the fact and whether the information is current. For example, a bank's official transaction record is more useful for confirming a payment than a social media post discussing the same transfer."
      },
      {
        type: "heading",
        text: "Use extra care when contact details change"
      },
      {
        type: "paragraph",
        text: "A request to use a new phone number, email address, payment account or support channel is itself a reason to pause. Attackers often redirect a conversation to a channel they control. Do not treat a new contact detail as verified merely because it was sent from an account that looks familiar; that account may be compromised. Confirm the change using the previously established contact route and follow any required approval or callback procedure."
      },
      {
        type: "scenario",
        title: "A supplier changes bank details",
        setting: "A small business in Lagos regularly buys packaging materials from a supplier it has worked with for months.",
        situation: "A WhatsApp message arrives from the supplier's familiar account saying the supplier's bank account has changed. It includes a new account number and says the old account is no longer active. The message asks the business to transfer ₦240,000 immediately to avoid delaying delivery.",
        evidence: [
          "The request comes through the usual WhatsApp conversation, but the payment details are new.",
          "The message gives no independently verifiable reason for the change.",
          "The sender discourages delay and asks for immediate payment.",
          "The business has a previously verified supplier phone number and a process for confirming account changes."
        ],
        decision: "Is replying to the same WhatsApp account enough to verify the new bank details?",
        consequence: "If the supplier's account has been compromised, the person controlling it may confirm the fraudulent account details and receive the payment.",
        response: "Do not transfer to the new account based only on the message or a reply in the same chat. Call the supplier using the previously verified number, speak to an authorised contact and follow the business's account-change approval process. Record the confirmation before making payment."
      },
      {
        type: "callout",
        tone: "warning",
        title: "A second channel can still belong to the same attacker",
        body: "A second phone number, website or social profile is not independent simply because it is different. Establish that the route genuinely belongs to the organisation before relying on it."
      },
      {
        type: "professional-insight",
        title: "Independent confirmation protects business processes",
        body: "Organisations reduce payment-redirection and account-takeover risks through known-contact callbacks, dual approval for changes to beneficiary details, separation of duties and retained audit records. The goal is to prevent a single compromised email or messaging account from changing where money or sensitive information is sent."
      },
      {
        type: "practical-action",
        title: "Build your own trusted contact routes",
        items: [
          "For your bank, mobile network, employer, school and frequently used services, identify their genuine apps, websites and contact channels in advance.",
          "Save important contact details only after confirming them from a trusted source.",
          "When someone requests a new payment destination, phone number or support channel, verify the change using the old trusted route.",
          "For business payments, use a documented callback and approval process before changing beneficiary details."
        ]
      },
      {
        type: "callout",
        tone: "takeaway",
        title: "Verify outside the channel making the claim",
        body: "Do not let an unverified message choose how you verify it. Reach the real person or organisation through a trusted route you obtained independently, then confirm the exact claim before acting."
      }
    ],
    knowledgeCheck: [
      {
        id: "CT-A01-M01-L04-Q01",
        prompt: "A message from an unknown number tells you to call a second number included in the same message to confirm a bank warning. Why is this not independent verification?",
        options: [
          "Because phone calls can never be used for verification",
          "Because both numbers may be controlled by the same source that made the claim",
          "Because banks do not communicate with customers",
          "Because the second number is longer"
        ],
        correctOption: 1,
        explanation: "A second contact detail supplied by the unverified source may be part of the same deception. Use a contact route obtained independently."
      },
      {
        id: "CT-A01-M01-L04-Q02",
        prompt: "Your supplier sends new bank details through a familiar messaging account. What is the safest way to confirm the change?",
        options: [
          "Reply in the same chat and accept the confirmation",
          "Transfer a small amount immediately without checking",
          "Call the supplier using a previously verified number and follow the approved change process",
          "Ask the sender to forward the account number again"
        ],
        correctOption: 2,
        explanation: "A familiar account may be compromised. Confirm the change through a previously verified route and the established approval process."
      },
      {
        id: "CT-A01-M01-L04-Q03",
        prompt: "Which source is generally most appropriate for confirming whether a bank transfer has arrived in your account?",
        options: [
          "A forwarded screenshot from the sender",
          "A social media comment about the transaction",
          "The receiving bank's official app or transaction record",
          "A message from an unfamiliar support profile"
        ],
        correctOption: 2,
        explanation: "The receiving bank's own records are the authoritative source for activity on the receiving account."
      },
      {
        id: "CT-A01-M01-L04-Q04",
        prompt: "What is the key difference between a second source and an independent source?",
        options: [
          "An independent source has a trustworthy, separate relationship to the fact being checked",
          "A second source always uses a different logo",
          "An independent source must agree with the first message",
          "A second source is reliable if it appears near the top of search results"
        ],
        correctOption: 0,
        explanation: "Independence depends on the source's authority and whether it is genuinely separate from the original unverified claim, not simply on being another page or contact."
      }
    ]
  },
  "CT-A01-M01-L05": {
    lessonId: "CT-A01-M01-L05",
    version: "1.0",
    estimatedMinutes: 14,
    contentStatus: "draft",
    blocks: [
      {
        type: "lead",
        text: "A trustworthy verification decision depends on more than recognising a familiar name or checking one detail. You must examine who is behind the information, the circumstances in which it was sent and the exact destination of any link, payment or requested action. Source, context and destination work together: a genuine source can be misrepresented, genuine information can be used out of context, and a safe-looking message can lead to an unsafe destination."
      },
      {
        type: "heading",
        text: "Check the source: who is responsible for this information?"
      },
      {
        type: "paragraph",
        text: "The source is the person, account, organisation, system or publication from which information appears to come. Look beyond the display name, logo or profile photograph. Ask whether the source is known, whether it has authority over the subject and whether the account or channel is the one the organisation actually uses. A genuine organisation's name copied into a message does not make that organisation the source."
      },
      {
        type: "bullet-list",
        title: "Source questions to ask",
        items: [
          "Who created or sent this information?",
          "Does this person or organisation have authority to make the claim?",
          "Is the account, email address, phone number or website genuinely associated with them?",
          "Could the account have been impersonated or compromised?",
          "Can the source be confirmed through a separate, established channel?"
        ]
      },
      {
        type: "heading",
        text: "Check the context: does the information fit the situation?"
      },
      {
        type: "paragraph",
        text: "Context includes timing, purpose, history, audience and the surrounding events. A real invoice may be old, a genuine photograph may be used to advertise a false event, and a legitimate company announcement may be copied into a fake recruitment offer. Check whether the date, amount, recipient, application reference and requested action fit what you know. Consider whether the message unexpectedly changes a familiar process or introduces unusual urgency, secrecy or payment demands."
      },
      {
        type: "paragraph",
        text: "Context also matters when information is forwarded or cropped. A screenshot may omit the original sender, date, full web address or surrounding conversation. A real statement may be quoted selectively so that it appears to say something different. If important context is missing, obtain the original information from its source rather than filling the gaps with assumptions."
      },
      {
        type: "heading",
        text: "Check the destination: where will the action actually take you?"
      },
      {
        type: "paragraph",
        text: "A link's visible text may not match its actual destination. A QR code can hide a web address, a shortened link can conceal the final page, and a payment instruction can redirect money to a different beneficiary. Before opening a link or submitting information, inspect the actual domain carefully. Watch for misspellings, extra words, misleading subdomains and unexpected domain endings. HTTPS encrypts the connection to a site; it does not prove that the site belongs to the organisation it claims to represent."
      },
      {
        type: "bullet-list",
        title: "Destinations that deserve careful checking",
        items: [
          "A login page asking for bank, email or social media credentials.",
          "A form requesting NIN, identity documents, card details or personal information.",
          "A payment account or wallet address that differs from the expected recipient.",
          "An application download or file hosted outside the provider's established channel.",
          "A QR code or shortened link whose final destination is not clear."
        ]
      },
      {
        type: "steps",
        title: "Use the source–context–destination check",
        items: [
          "Source: establish who is responsible for the claim and whether that source is genuine and authorised.",
          "Context: check the date, purpose, surrounding conversation, expected process and whether the request makes sense.",
          "Destination: inspect where the link, QR code, payment or download will actually lead.",
          "Compare: make sure all three agree. A genuine source should not be used to justify an unrelated or suspicious destination.",
          "Pause: if one critical part cannot be confirmed, do not submit information, transfer funds or grant access until it is resolved."
        ]
      },
      {
        type: "heading",
        text: "One part can be genuine while another is unsafe"
      },
      {
        type: "paragraph",
        text: "Scams often combine real and false elements. A fraudulent advert may copy a genuine government programme name, use a real photograph of an event and direct applicants to a fake form. A real supplier's compromised account may send an invoice with accurate order details but a substituted bank account. Do not let accurate background information validate a new payment destination or an unrelated instruction. Evaluate each part of the request on its own merits."
      },
      {
        type: "scenario",
        title: "The genuine grant name and the fake application portal",
        setting: "A youth organisation in Cross River State sees an online advert for a grant using the name and logo of a real development programme.",
        situation: "The advert describes a real programme and includes a photograph from a previous event. It asks applicants to complete a form on a domain that contains the programme name with extra words, upload their NIN slip and pay a ₦5,000 registration fee to a personal account.",
        evidence: [
          "The programme name and logo belong to a real organisation.",
          "The photograph appears to show a genuine earlier event, but it does not establish that this advert is official.",
          "The application domain is not the programme's independently confirmed website.",
          "The form requests sensitive identity information and the payment goes to a personal account."
        ],
        decision: "Does the genuine programme name make the application form and payment destination trustworthy?",
        consequence: "Applicants may disclose identity information and send money to an unrelated person while believing they are applying to a real programme.",
        response: "Separate the genuine programme identity from the advert, form and payment request. Visit the organisation's established website independently or contact its confirmed office to check whether the application is open and which portal and fees, if any, are authorised. Do not upload identity documents or pay until those details are confirmed."
      },
      {
        type: "callout",
        tone: "warning",
        title: "HTTPS does not mean 'official'",
        body: "A secure connection protects data in transit between your device and a website. It does not prove that the website is operated by your bank, employer, school, government agency or another trusted organisation."
      },
      {
        type: "professional-insight",
        title: "Analysts evaluate the whole chain",
        body: "In security investigations, analysts assess provenance, surrounding events and the destination or infrastructure involved. A legitimate sender identity, a plausible story and a harmless-looking link are separate questions. Correlating them helps identify impersonation, compromised accounts, malicious redirects and payment substitution."
      },
      {
        type: "practical-action",
        title: "Inspect one real-world request",
        items: [
          "Choose an email, advert, invoice or message that contains a link, payment request or download. Do not open an untrusted destination just to investigate it.",
          "Record who appears to be the source and how you can confirm that identity independently.",
          "Check the date, purpose, expected process and whether the request fits the surrounding context.",
          "Inspect the actual destination and compare it with the organisation's established domain or expected payment details.",
          "Write down any mismatch and seek confirmation through a trusted route before acting."
        ]
      },
      {
        type: "callout",
        tone: "takeaway",
        title: "Source, context and destination must agree",
        body: "Check who is behind the information, whether it fits the situation and where the requested action will lead. A genuine name, accurate detail or secure connection cannot make an unverified destination safe."
      }
    ],
    knowledgeCheck: [
      {
        id: "CT-A01-M01-L05-Q01",
        prompt: "An advert uses the name and logo of a real grant programme. What does that prove?",
        options: [
          "The advert is officially authorised",
          "The application form is genuine",
          "Only that the advert displays the programme's branding; its source and destination still need checking",
          "That the registration fee is legitimate"
        ],
        correctOption: 2,
        explanation: "Branding can be copied from a genuine programme. It does not establish who published the advert or whether its form and payment instructions are authorised."
      },
      {
        id: "CT-A01-M01-L05-Q02",
        prompt: "Why should you check the context of a forwarded screenshot or announcement?",
        options: [
          "Because forwarded content is always false",
          "Because cropping or forwarding may remove dates, source details and information needed to interpret it accurately",
          "Because the context is less important than the logo",
          "Because a screenshot cannot contain genuine information"
        ],
        correctOption: 1,
        explanation: "A screenshot may omit important surrounding details or be reused in a different situation. Check the original source and context before accepting its meaning."
      },
      {
        id: "CT-A01-M01-L05-Q03",
        prompt: "A website uses HTTPS and displays your bank's logo. What is the correct conclusion?",
        options: [
          "It is definitely the bank's official website",
          "HTTPS proves the bank owns the domain",
          "The connection is encrypted, but the site's identity and domain still need verification",
          "It is safe to enter your password"
        ],
        correctOption: 2,
        explanation: "HTTPS protects the connection but does not establish the operator's identity. Verify the domain through the bank's known official channel."
      },
      {
        id: "CT-A01-M01-L05-Q04",
        prompt: "A genuine supplier's invoice contains a new bank account number. What should you do?",
        options: [
          "Pay because the supplier and invoice are familiar",
          "Check the new beneficiary details through a previously verified supplier contact and the normal approval process",
          "Assume the bank account changed because the invoice says so",
          "Send the payment to both the old and new accounts"
        ],
        correctOption: 1,
        explanation: "A real supplier account or accurate invoice details do not prove a changed payment destination is genuine. Confirm the change independently before transferring money."
      }
    ]
  },
  "CT-A01-M01-L06": {
    lessonId: "CT-A01-M01-L06",
    version: "1.0",
    estimatedMinutes: 15,
    contentStatus: "draft",
    blocks: [
      {
        type: "lead",
        text: "Verification is most effective when it becomes a normal part of how you use technology, communicate and make decisions. You do not need to investigate every harmless message in depth. You do need a consistent habit of pausing before high-impact actions, checking the right facts and keeping enough evidence to explain important decisions. This lesson turns the principles from this module into a practical daily routine."
      },
      {
        type: "heading",
        text: "Build a habit around risk, not fear"
      },
      {
        type: "paragraph",
        text: "A useful security habit is proportionate. Reading a public news article does not require the same checks as sending money, approving a login, changing a supplier's bank details or uploading identity documents. Focus your strongest verification on actions that could expose accounts, money, personal information, devices or other people. A short pause at the right moment is more useful than treating every notification as an emergency."
      },
      {
        type: "bullet-list",
        title: "Everyday moments to pause and verify",
        items: [
          "Before sending money, confirm the recipient, amount and payment destination.",
          "Before signing in, inspect the domain and use the service's known official route.",
          "Before sharing an OTP, PIN, password or recovery phrase, remember that legitimate support should not ask you to disclose these secrets.",
          "Before installing an application, check the developer and use the official app store or provider channel.",
          "Before approving an access prompt, confirm that you initiated the sign-in and recognise the device or action.",
          "Before sharing identity documents, confirm who is requesting them, why they need them and how they will be handled."
        ]
      },
      {
        type: "heading",
        text: "Use a repeatable pause–check–decide routine"
      },
      {
        type: "steps",
        title: "A practical daily verification routine",
        items: [
          "Pause: notice pressure, urgency, unexpected changes or requests involving money, access or sensitive information.",
          "Identify: state exactly what is being claimed and what action is being requested.",
          "Check: assess the source, context and destination, and use an independent trusted channel where needed.",
          "Decide: proceed only when the evidence is sufficient for the risk. If a key fact remains uncertain, delay or decline the action.",
          "Record: for important transactions or incidents, retain the relevant reference, confirmation and time without exposing secrets."
        ]
      },
      {
        type: "heading",
        text: "Prepare trusted routes before you need them"
      },
      {
        type: "paragraph",
        text: "It is easier to verify under pressure when you have already identified the official apps, websites and contact methods you use. Save verified bank and service contacts, know how to reach your employer or school through established channels, and understand the normal approval process for important payments. Keep recovery information private and stored securely. Do not rely on a phone number, link or account merely because it appeared in a message asking you to act urgently."
      },
      {
        type: "heading",
        text: "Make verification part of shared routines"
      },
      {
        type: "paragraph",
        text: "Families, schools, community groups and businesses can agree on simple rules: confirm unusual requests for money by calling a known number; never share authentication secrets; verify changes to payment details using a separate approval route; and report suspicious messages without forwarding dangerous links as if they were safe. A shared routine makes it easier for people to pause without embarrassment and reduces the chance that one person's rushed decision harms others."
      },
      {
        type: "heading",
        text: "Keep useful records without creating new risks"
      },
      {
        type: "paragraph",
        text: "For important payments, account changes and security incidents, keep relevant transaction references, official confirmations, dates and the contact route used. Store records in a secure location with access limited to people who need them. Avoid keeping passwords, OTPs, PINs or recovery phrases in screenshots, chat messages or incident notes. If you need to report a suspicious message, preserve its details safely and use the platform or organisation's official reporting process."
      },
      {
        type: "scenario",
        title: "A family member receives an urgent money request",
        setting: "A family WhatsApp group includes relatives who regularly help one another with school fees and emergencies.",
        situation: "A message appears from a familiar relative's account asking for ₦65,000 immediately. It says the relative has changed phones, cannot take calls and needs the money sent to a new account. The message asks everyone not to delay by making a phone call.",
        evidence: [
          "The request involves an immediate transfer and a new beneficiary account.",
          "The account is familiar, but the request asks people not to use a normal confirmation route.",
          "The relative's identity and the reason for the changed payment details have not been confirmed independently.",
          "The family has another previously verified phone number for the relative."
        ],
        decision: "What should the family do before sending money?",
        consequence: "A compromised account or impersonator could use the family's trust and urgency to redirect money to a fraudster.",
        response: "Do not transfer funds based on the message. Contact the relative using the previously verified number or another trusted family contact, confirm the request and beneficiary details, and only then decide whether to help. Agree that urgent requests for new payment details always require a callback."
      },
      {
        type: "callout",
        tone: "warning",
        title: "Never trade security for speed",
        body: "Urgency does not reduce the need for verification. If someone insists that you must skip a normal safety check, treat that pressure as a reason to pause rather than a reason to comply."
      },
      {
        type: "professional-insight",
        title: "Turn individual habits into operational controls",
        body: "In professional environments, reliable verification is built into workflows through checklists, approval thresholds, callback procedures, access reviews, logging and incident reporting. These controls reduce dependence on memory and make secure behaviour repeatable across a team."
      },
      {
        type: "practical-action",
        title: "Create your personal verification routine",
        items: [
          "Choose three high-risk actions you perform regularly, such as making transfers, signing in or sharing documents.",
          "For each action, write down the trusted source or route you will use to confirm it.",
          "Set one rule for unusual requests, such as a callback to a previously verified number before paying a new beneficiary.",
          "Identify where you will securely retain important transaction or incident references.",
          "Share one practical verification rule with a family member, colleague or team."
        ]
      },
      {
        type: "callout",
        tone: "takeaway",
        title: "Make verification your normal response",
        body: "Pause when the stakes are high, identify the claim, check through a trusted route and act only when the evidence is sufficient. A repeatable habit protects you more reliably than a moment of suspicion."
      }
    ],
    knowledgeCheck: [
      {
        id: "CT-A01-M01-L06-Q01",
        prompt: "Which action should receive the strongest verification before you proceed?",
        options: [
          "Reading a public article",
          "Sending money to a new beneficiary account",
          "Viewing a familiar contact's profile photo",
          "Opening a previously saved offline note"
        ],
        correctOption: 1,
        explanation: "A transfer to a new beneficiary can cause direct financial loss. Confirm the recipient and payment details through an independent trusted route before sending money."
      },
      {
        id: "CT-A01-M01-L06-Q02",
        prompt: "What is the best response when someone pressures you to skip a normal security check?",
        options: [
          "Comply because the request is urgent",
          "Treat the pressure as a reason to pause and verify",
          "Share your OTP to prove your identity",
          "Use the link they provide to save time"
        ],
        correctOption: 1,
        explanation: "Pressure to bypass a normal safeguard is a warning sign. Urgency does not replace verification."
      },
      {
        id: "CT-A01-M01-L06-Q03",
        prompt: "Which information is appropriate to retain as evidence of an important payment?",
        options: [
          "Your full banking password",
          "An OTP used to approve the payment",
          "The transaction reference, date and official confirmation",
          "Your wallet recovery phrase"
        ],
        correctOption: 2,
        explanation: "Transaction references, dates and official confirmations can support later review without exposing authentication secrets."
      },
      {
        id: "CT-A01-M01-L06-Q04",
        prompt: "How can a family make verification more consistent during urgent money requests?",
        options: [
          "Agree to send money first and ask questions later",
          "Use only the account name shown in a message",
          "Agree in advance to confirm unusual requests and new beneficiary details using a previously verified contact route",
          "Avoid discussing security rules because they slow people down"
        ],
        correctOption: 2,
        explanation: "A shared callback rule makes verification predictable and reduces the chance that an impersonator or compromised account can exploit urgency."
      }
    ]
  }
};
