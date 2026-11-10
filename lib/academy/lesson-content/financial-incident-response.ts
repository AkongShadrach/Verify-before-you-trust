import type { AcademyLessonContentRecord } from "./lesson-content";

export const FINANCIAL_INCIDENT_RESPONSE_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A09-M31-L01": {
    "lessonId": "CT-A09-M31-L01",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A financial security incident is an event that may expose money, payment credentials, financial accounts or transaction records to unauthorised access or misuse. It can involve bank transfers, cards, point-of-sale payments, mobile banking, mobile money or cryptocurrency. Fast, careful reporting can improve the chance of limiting further loss, although recovery is never guaranteed."
      },
      {
        "type": "heading",
        "text": "Recognise financial incident types"
      },
      {
        "type": "bullet-list",
        "title": "Common financial security incidents",
        "items": [
          "Unauthorised transfers or withdrawals from a bank or mobile-money account.",
          "Card-not-present purchases or unfamiliar card transactions.",
          "POS terminal charges that differ from the amount agreed.",
          "Duplicate debits, failed transactions with unexpected debits or disputed reversals.",
          "SIM swap or account takeover affecting banking authentication.",
          "Payment redirection after email or messaging account compromise.",
          "Fraudulent investment, loan, cryptocurrency or recovery schemes."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish a dispute from a security incident"
      },
      {
        "type": "paragraph",
        "text": "A transaction can be delayed, duplicated in a display, reversed later or shown with a merchant name you do not recognise. A merchant descriptor may differ from its public trading name. Verify the transaction date, amount, reference and status through the financial institution's official application or support channel. If you did not authorise it, report it promptly as suspected fraud rather than assuming it is a harmless display issue."
      },
      {
        "type": "scenario",
        "title": "An unfamiliar debit appears",
        "setting": "A market trader in Calabar checks a bank notification after closing for the day.",
        "situation": "The account shows a debit the trader does not recognise. The phone also received an unexpected OTP earlier, but the trader did not share it.",
        "evidence": [
          "The debit was not knowingly authorised.",
          "An unexpected OTP may indicate an attempted transaction or account action.",
          "The transaction reference and time are available in the official banking app.",
          "The trader has not yet contacted the bank."
        ],
        "decision": "Should the trader wait to see whether another debit occurs?",
        "consequence": "If access or payment credentials remain exposed, additional transactions may take place.",
        "response": "Contact the bank immediately using a verified channel, report the transaction as unauthorised, request protective controls and preserve the reference and notification. Do not share the OTP with anyone."
      },
      {
        "type": "heading",
        "text": "Understand the first priorities"
      },
      {
        "type": "steps",
        "title": "Initial financial incident priorities",
        "items": [
          "Confirm the transaction using the bank or payment provider's official channel.",
          "Contact the issuing bank or relevant provider promptly and report suspected unauthorised activity.",
          "Ask what protective actions are available, such as blocking a card, restricting transfers or securing digital banking access.",
          "Preserve transaction references, timestamps, amounts, merchant details and notifications.",
          "Secure linked email, phone and other recovery accounts if they may be involved.",
          "Follow the institution's complaint and dispute process and keep its case reference."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never disclose a PIN, OTP or banking password",
        "body": "A bank or legitimate support representative should not need you to reveal an OTP, PIN, password or full card security code in order to report a suspicious transaction."
      },
      {
        "type": "heading",
        "text": "Understand the scope of a financial incident"
      },
      {
        "type": "paragraph",
        "text": "A financial incident is not limited to money disappearing from a bank account. It may involve unauthorised access to a payment application, exposure of card details, fraudulent use of a SIM-linked account, manipulation of a POS transaction, a compromised merchant account or a payment instruction changed through email impersonation. Some incidents begin with a technical compromise, while others rely on deception. The response should identify what was affected, stop further exposure and report through the institution responsible for the affected service."
      },
      {
        "type": "bullet-list",
        "title": "Financial services and channels that may be affected",
        "items": [
          "Bank accounts accessed through mobile, internet or branch banking.",
          "Debit and credit cards used online, at ATMs or through POS terminals.",
          "Mobile-money and wallet services linked to a phone number.",
          "Merchant and agent accounts used to receive customer payments.",
          "Cryptocurrency exchange accounts and custodial wallet services.",
          "Business payment platforms, supplier portals and invoice workflows."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish unauthorised activity from a transaction problem"
      },
      {
        "type": "paragraph",
        "text": "Not every unfamiliar entry proves fraud. A merchant may appear under a payment processor's name, a pending authorisation may later disappear, and a delayed reversal may take time to display. A duplicate notification is not always a duplicate debit. Compare the amount, date, time, status and transaction reference in the institution's official records. If the transaction is not yours or you suspect credentials have been misused, report it promptly even while the institution investigates its status."
      },
      {
        "type": "steps",
        "title": "Verify a suspicious financial entry",
        "items": [
          "Open the bank or payment provider's official application independently.",
          "Check the transaction status rather than relying only on an SMS or push notification.",
          "Compare the amount, currency, date, time, reference and merchant or recipient details.",
          "Check whether the entry is pending, completed, reversed or duplicated.",
          "Consider whether a household member or authorised user may have made the payment, without assuming that they did.",
          "If you still do not recognise or authorise it, report it as suspected unauthorised activity through a verified channel.",
          "Keep the original notification and transaction details for the investigation."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Verify the record, not just the alert",
        "body": "Messages can be delayed, spoofed or incomplete. Confirm suspicious activity in the official account record and contact the institution independently."
      },
      {
        "type": "heading",
        "text": "Recognise warning signs around a financial account"
      },
      {
        "type": "bullet-list",
        "title": "Possible indicators of compromise or fraud",
        "items": [
          "Transfers, withdrawals, card purchases or merchant payments you did not authorise.",
          "Unexpected OTPs, password-reset messages or sign-in notifications.",
          "A sudden loss of mobile network service that may indicate a SIM-related problem.",
          "A changed phone number, email address, device or recovery setting that you did not approve.",
          "New beneficiaries, saved cards, payment mandates or transfer limits.",
          "A request to move funds to a so-called safe account to prevent fraud.",
          "A caller or message asking for a PIN, OTP, password or full card security details."
        ]
      },
      {
        "type": "heading",
        "text": "Take immediate protective action"
      },
      {
        "type": "paragraph",
        "text": "When you suspect active financial compromise, do not wait for repeated losses before reporting it. Contact the relevant bank, card issuer, wallet provider or payment service using a verified channel. Explain that the activity is unauthorised or suspicious and ask which protective measures are available for the affected account or payment instrument. Depending on the circumstances, the institution may advise blocking a card, restricting digital transactions, changing credentials, disabling a payment mandate or securing a wallet. Follow the institution's instructions and keep a record of the actions taken."
      },
      {
        "type": "steps",
        "title": "First-response sequence",
        "items": [
          "Stop interacting with suspicious callers, links, messages or payment instructions.",
          "Use a trusted device and independently open the provider's official application or website.",
          "Contact the responsible institution's verified fraud or customer-support channel immediately.",
          "Identify the affected account, card, wallet, transaction and approximate time of the incident.",
          "Ask what temporary restrictions or protective controls are appropriate.",
          "Secure exposed credentials and linked email or phone recovery channels using official controls.",
          "Preserve transaction records, alerts, messages and the institution's complaint reference.",
          "Follow up through the institution's documented process and record each response."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Reject the safe-account instruction",
        "body": "A caller who tells you to transfer your money to a different account to keep it safe may be attempting to steal it. End the contact and verify any concern directly with your bank."
      },
      {
        "type": "heading",
        "text": "Protect authentication and personal information"
      },
      {
        "type": "paragraph",
        "text": "Never disclose a banking PIN, password, OTP, card PIN, CVV or recovery code to someone who contacts you. A genuine investigation may require identity checks, but those checks should take place through the institution's established process. Do not install remote-access software or share your screen because an unsolicited caller says it is necessary to reverse a transaction. If you have already disclosed a secret, tell the institution and treat the credential as exposed."
      },
      {
        "type": "heading",
        "text": "Understand the Nigerian payment context"
      },
      {
        "type": "paragraph",
        "text": "In Nigeria, a person may encounter transfers between bank accounts, instant payment notifications, card transactions, ATM withdrawals, POS purchases, agent banking and mobile or online payment services. The customer may interact with a sending bank, receiving bank, card issuer, merchant, payment service provider or agent. Report to the institution that holds the affected account or issued the payment instrument, and ask it to explain the applicable complaint route. If the issue involves a merchant or agent, preserve the location, terminal or receipt details where available. Do not assume that a social media contact or unofficial recovery agent can intervene in the payment system."
      },
      {
        "type": "scenario",
        "title": "A POS amount differs from the agreed purchase",
        "setting": "A customer in Ugep pays for household items at a local shop using a bank card.",
        "situation": "The customer agrees to pay ₦18,500, but the banking application later shows a completed POS debit of ₦81,500. The printed receipt is still available.",
        "evidence": [
          "The amount shown in the official account record differs from the agreed amount.",
          "The customer has a receipt and transaction notification.",
          "The POS terminal or merchant details may help identify the payment.",
          "The customer has not yet reported the discrepancy."
        ],
        "decision": "What should the customer do before assuming the difference will correct itself?",
        "consequence": "Delay may make it harder to establish the details promptly, and the customer may lose important evidence.",
        "response": "Preserve the receipt and transaction reference, verify the completed debit in the official banking application and contact the card-issuing bank through a verified channel to dispute the amount. Do not disclose the card PIN or OTP to the merchant or an unsolicited caller."
      },
      {
        "type": "heading",
        "text": "Preserve records without exposing secrets"
      },
      {
        "type": "paragraph",
        "text": "Useful records include the transaction reference, amount, date and time, recipient or merchant details, terminal information, receipts, relevant messages and the institution's case number. Keep original records where possible and make clear notes about what happened and when. Redact account numbers or personal information before sharing records publicly. Never include a PIN, password, OTP, CVV, private key or wallet recovery phrase in a complaint attachment or public post."
      },
      {
        "type": "bullet-list",
        "title": "A safe incident record should include",
        "items": [
          "A factual timeline of when the activity was noticed and reported.",
          "The transaction reference, amount, currency, date and time.",
          "The merchant, recipient, channel or terminal details visible in official records.",
          "The account or payment instrument affected, described without publishing secrets.",
          "Copies of relevant receipts, notifications and communications.",
          "The institution contacted, complaint reference and instructions received.",
          "A record of protective actions taken and any follow-up date provided."
        ]
      },
      {
        "type": "heading",
        "text": "Understand reporting and recovery expectations"
      },
      {
        "type": "paragraph",
        "text": "Reporting quickly is important, but it does not guarantee that money will be returned. The institution may need to investigate the transaction, contact another provider or follow a formal dispute process. The outcome can depend on the payment type, transaction status, timing, evidence and applicable rules. Ask for the institution's expected next steps and complaint escalation route. Be cautious of anyone who promises a guaranteed refund in exchange for a fee, OTP or private account information."
      },
      {
        "type": "scenario",
        "title": "A mobile banking customer receives an unexpected OTP",
        "setting": "A teacher in Calabar receives an OTP while preparing dinner and has not opened the banking application.",
        "situation": "A few minutes later, an unknown caller claims that a transfer is pending and asks the teacher to read out the code so it can be cancelled.",
        "evidence": [
          "The OTP was not requested by the account holder.",
          "The caller initiated contact and has not been independently verified.",
          "The caller asks for a secret authentication code.",
          "The teacher can contact the bank through its official application."
        ],
        "decision": "How should the teacher respond to the OTP and the call?",
        "consequence": "Sharing the OTP may authorise an action the account holder did not intend.",
        "response": "Do not disclose the code. End the call, check the account through the official application and contact the bank independently to report the unexpected OTP and request guidance on securing the account."
      },
      {
        "type": "heading",
        "text": "Know when to escalate"
      },
      {
        "type": "paragraph",
        "text": "Escalate immediately when funds are still leaving the account, the account is inaccessible, a card or SIM may be compromised, an attacker is impersonating you, or a business payment instruction has been changed. Contact the institution responsible for the affected service and follow its formal complaint process. If the institution does not resolve the complaint, ask for its official escalation route and consult the relevant regulator's current consumer complaint guidance. Keep the record factual and avoid posting sensitive account information online."
      },
      {
        "type": "practical-action",
        "title": "Create a personal financial incident response card",
        "items": [
          "List the official applications and verified contact routes for your main financial institutions.",
          "Identify where to report a lost card, unauthorised transfer or suspected account takeover.",
          "Write down the non-secret transaction details you should preserve during an incident.",
          "Record the steps you would take if you received an unexpected OTP or lost mobile network service.",
          "Identify which linked email and phone accounts must also be secured.",
          "Write a short rule for rejecting callers who ask for PINs, passwords, OTPs or remote access.",
          "Describe how you would record a complaint reference and follow up.",
          "Keep this response card somewhere accessible without storing passwords or authentication codes on it."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Financial incidents may involve multiple systems",
        "body": "A disputed debit can involve the customer's bank, card scheme, acquiring institution, merchant, POS provider or payment switch. Accurate references and a clear timeline help the relevant institutions investigate the transaction path."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Report quickly and preserve transaction details",
        "body": "Verify through official channels, protect remaining funds and keep the records needed for a formal investigation."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A09-M31-L01-Q01",
          "prompt": "What is a financial security incident?",
          "options": [
            "Any change in account theme",
            "A scheduled bank statement",
            "A normal merchant notification",
            "An event that may expose money, payment credentials or financial accounts to unauthorised use"
          ],
          "correctOption": 3,
          "explanation": "Financial incidents affect money, payment credentials or financial account access."
        },
        {
          "id": "CT-A09-M31-L01-Q02",
          "prompt": "What should you do when you see a debit you did not authorise?",
          "options": [
            "Contact the financial institution promptly through a verified channel",
            "Wait for another debit",
            "Share the OTP with a caller",
            "Delete the notification"
          ],
          "correctOption": 0,
          "explanation": "Prompt reporting allows the institution to advise on protective measures."
        },
        {
          "id": "CT-A09-M31-L01-Q03",
          "prompt": "Which information is useful to preserve?",
          "options": [
            "PIN and password",
            "OTP and card security code",
            "Transaction reference, amount, time and merchant details",
            "Banking password screenshot"
          ],
          "correctOption": 2,
          "explanation": "Non-secret transaction details support investigation and dispute handling."
        },
        {
          "id": "CT-A09-M31-L01-Q04",
          "prompt": "Does reporting an unauthorised transaction guarantee a refund?",
          "options": [
            "Yes, always",
            "No; reporting is important but recovery depends on the case and applicable process",
            "Only if an agent is paid",
            "Yes, if the caller promises it"
          ],
          "correctOption": 1,
          "explanation": "Reporting supports investigation but cannot guarantee recovery."
        }
      ]
  },
  "CT-A09-M31-L02": {
    "lessonId": "CT-A09-M31-L02",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "When a bank transfer or withdrawal was not authorised by you, act promptly. Contact the bank through the official app, a number on the bank's verified website or the number printed on your card. Do not use contact details supplied only in a suspicious message or by an unsolicited caller."
      },
      {
        "type": "heading",
        "text": "Secure access and report the transaction"
      },
      {
        "type": "steps",
        "title": "Immediate response",
        "items": [
          "Use a trusted device and independently open the bank's official application or website.",
          "Call or message the bank through its verified fraud-reporting channel.",
          "State clearly that the transaction was not authorised by you.",
          "Provide the transaction date, time, amount, reference and recipient details if visible.",
          "Ask the bank what immediate controls are available, such as restricting transfers, blocking digital access or freezing an affected card.",
          "Change exposed banking credentials using official controls and secure the linked email and phone accounts.",
          "Request a complaint or case reference and record the date, time and instructions received."
        ]
      },
      {
        "type": "heading",
        "text": "Understand transfer limitations"
      },
      {
        "type": "paragraph",
        "text": "A bank may be able to contact another institution or initiate a trace, recall request or dispute process depending on the payment type and timing. A transfer that has already been processed may not be reversible. Do not assume a recall will succeed, and do not delay reporting while searching for a guaranteed recovery service."
      },
      {
        "type": "scenario",
        "title": "An unauthorised transfer from a mobile banking app",
        "setting": "A civil servant in Abuja receives a debit alert while their phone is in their possession.",
        "situation": "The transaction was not initiated by the account holder. A caller then claims to be from the bank and asks for the OTP to cancel the transfer.",
        "evidence": [
          "The transfer is visible in the official banking app.",
          "The account holder did not authorise it.",
          "An unsolicited caller requests an OTP.",
          "The caller's identity has not been independently verified."
        ],
        "decision": "Should the account holder give the OTP so the bank can reverse the debit?",
        "consequence": "The OTP could authorise another transaction or account action, increasing the loss.",
        "response": "Refuse to share the OTP. End the call and contact the bank independently through its verified channel. Report the debit and ask for immediate account protection."
      },
      {
        "type": "heading",
        "text": "Keep the dispute factual"
      },
      {
        "type": "paragraph",
        "text": "Explain what you did and did not authorise. Do not guess who performed the transaction or alter records. If the transaction followed a scam or credential disclosure, state that accurately. The bank may request identity verification through its established process, but you should not disclose secret authentication codes to a caller or chat contact."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A caller cannot safely cancel a transfer by collecting your OTP",
        "body": "Do not share OTPs, PINs or passwords with anyone who contacts you. Contact the bank yourself using an independently verified channel."
      },
      {
        "type": "professional-insight",
        "title": "Time and transaction identifiers matter",
        "body": "Payment investigations rely on transaction references, timestamps, channel details and receiving institution information. Report promptly and keep the case reference for follow-up."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Contact the bank, protect access and retain the case reference",
        "body": "Report the unauthorised transfer immediately, refuse OTP requests and follow the bank's documented dispute process."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A09-M31-L02-Q01",
        "prompt": "Where should you report an unauthorised bank transfer?",
        "options": [
          "A number sent by an unknown caller",
          "The bank's independently verified official channel",
          "A public comment thread",
          "A recovery agent's private account"
        ],
        "correctOption": 1,
        "explanation": "Use the bank's verified channels, not contact details supplied by an unsolicited caller."
      },
      {
        "id": "CT-A09-M31-L02-Q02",
        "prompt": "What should you do if a caller asks for an OTP to reverse a transfer?",
        "options": [
          "Share it quickly",
          "Refuse and contact the bank independently",
          "Send your PIN instead",
          "Forward the OTP to a friend"
        ],
        "correctOption": 1,
        "explanation": "An OTP may authorise an account action or transaction."
      },
      {
        "id": "CT-A09-M31-L02-Q03",
        "prompt": "Can a bank always reverse a completed transfer?",
        "options": [
          "Yes, in every case",
          "No; options depend on payment type, timing and the institutions involved",
          "Only if a social media post is made",
          "Yes, after paying a recovery agent"
        ],
        "correctOption": 1,
        "explanation": "A recall or trace may be possible in some circumstances but is not guaranteed."
      },
      {
        "id": "CT-A09-M31-L02-Q04",
        "prompt": "Why keep the bank's complaint reference?",
        "options": [
          "It replaces the transaction",
          "It helps track the report and follow-up communications",
          "It is a secret PIN",
          "It guarantees a refund"
        ],
        "correctOption": 1,
        "explanation": "The reference links subsequent enquiries to the reported incident."
      }
    ]
  },
  "CT-A09-M31-L03": {
    "lessonId": "CT-A09-M31-L03",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "When money is transferred to a suspected fraudster, report it to the sending institution as soon as possible. The institution may advise whether a trace, recall request, beneficiary-bank notification or formal dispute is available. The process depends on the payment rail, receiving institution, timing and applicable rules."
      },
      {
        "type": "heading",
        "text": "Prepare a clear fraud report"
      },
      {
        "type": "bullet-list",
        "title": "Useful transaction information",
        "items": [
          "The date and approximate time the transfer was initiated.",
          "The amount and currency.",
          "The transaction reference, session ID or payment identifier shown by the institution.",
          "The beneficiary name, account details or wallet address as displayed.",
          "The channel used, such as mobile app, USSD, branch or POS.",
          "A factual description of how the payment was requested and why it is suspected to be fraudulent.",
          "Relevant messages, invoices, receipts and contact details, with secrets redacted."
        ]
      },
      {
        "type": "heading",
        "text": "Ask the institution what action is possible"
      },
      {
        "type": "paragraph",
        "text": "Ask whether it can initiate a trace, recall or notification to the receiving institution, and what additional complaint or fraud-reporting steps are required. Do not describe a recall as guaranteed. If the payment was made through an exchange, payment service or mobile-money provider, contact that provider too through its official channel."
      },
      {
        "type": "scenario",
        "title": "A supplier pays a fraudulent invoice",
        "setting": "A small enterprise in Lagos receives an email that appears to come from a regular supplier.",
        "situation": "The email says the supplier's bank details have changed. The enterprise transfers the invoice amount, then confirms through the supplier's known phone number that the new details were fraudulent.",
        "evidence": [
          "The bank details changed in an email thread.",
          "The supplier denies authorising the change.",
          "The transfer has a reference and beneficiary details.",
          "The payment was made recently."
        ],
        "decision": "What should the enterprise do next?",
        "consequence": "Delay may reduce the opportunity for institutions to trace or restrict the funds, while further invoices may be targeted.",
        "response": "Contact the sending bank immediately through its official fraud channel, report the transfer as suspected payment redirection, request available trace or recall action, preserve the email and invoice evidence, and warn the supplier through a trusted channel."
      },
      {
        "type": "heading",
        "text": "Follow up and escalate appropriately"
      },
      {
        "type": "steps",
        "title": "Reporting and follow-up",
        "items": [
          "Report to the sending bank or payment provider immediately.",
          "Request a case number and ask what documents or forms are required.",
          "Provide the beneficiary and transaction details accurately.",
          "Ask whether the receiving institution can be notified or a recall request initiated.",
          "Submit the formal complaint using the institution's stated process and retain copies.",
          "If appropriate, report suspected fraud to relevant official law-enforcement or financial-crime channels in your jurisdiction.",
          "Keep a timeline of calls, emails, case references and responses.",
          "Do not pay a third party who claims they can guarantee recovery."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not send a second payment to release the first",
        "body": "Fraudsters may demand taxes, clearance charges or verification deposits. Verify every new payment request independently and never pay an unsolicited recovery agent."
      },
      {
        "type": "professional-insight",
        "title": "Beneficiary details help the investigation",
        "body": "Payment references and receiving-account details allow institutions to identify the transaction route. A rapid report may support a trace or request to the receiving institution, but the outcome depends on timing and available controls."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Report promptly, document accurately and follow up",
        "body": "Use official financial-institution processes, keep case references and avoid promises of guaranteed recovery."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A09-M31-L03-Q01",
        "prompt": "What should you do immediately after discovering a fraudulent transfer?",
        "options": [
          "Contact the sending institution through its official fraud channel",
          "Pay the recipient another fee",
          "Delete the invoice",
          "Wait several weeks"
        ],
        "correctOption": 0,
        "explanation": "Prompt reporting gives the institution the earliest opportunity to assess available action."
      },
      {
        "id": "CT-A09-M31-L03-Q02",
        "prompt": "Which details help a bank investigate a transfer?",
        "options": [
          "Only the sender's profile photo",
          "Transaction reference, time, amount and beneficiary details",
          "The sender's OTP",
          "A recovery phrase"
        ],
        "correctOption": 1,
        "explanation": "Transaction identifiers and beneficiary information help trace the payment."
      },
      {
        "id": "CT-A09-M31-L03-Q03",
        "prompt": "What should you understand about a recall request?",
        "options": [
          "It guarantees a refund",
          "It may be available but success is not guaranteed",
          "It replaces formal reporting",
          "It is performed by any social media agent"
        ],
        "correctOption": 1,
        "explanation": "A recall depends on payment type, timing and receiving institution action."
      },
      {
        "id": "CT-A09-M31-L03-Q04",
        "prompt": "Why preserve the fraudulent invoice and email?",
        "options": [
          "They may show how payment instructions were manipulated",
          "They guarantee the sender's identity",
          "They reverse the transfer automatically",
          "They replace the bank reference"
        ],
        "correctOption": 0,
        "explanation": "Original communications can support the investigation into payment redirection."
      }
    ]
  },
  "CT-A09-M31-L04": {
    "lessonId": "CT-A09-M31-L04",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Card and point-of-sale fraud can involve stolen card details, counterfeit or altered terminals, unauthorised contactless use, card-not-present purchases, shoulder surfing or manipulation of a payment amount. A POS receipt and transaction reference are useful evidence, but they do not replace a prompt report to the issuing bank."
      },
      {
        "type": "heading",
        "text": "Recognise card and POS problems"
      },
      {
        "type": "bullet-list",
        "title": "Possible warning signs",
        "items": [
          "A card transaction you did not make.",
          "A POS debit that differs from the amount agreed with the merchant.",
          "A duplicate debit for one purchase.",
          "A failed POS transaction followed by a debit that remains unresolved.",
          "A merchant or operator asks for the card PIN or OTP outside the normal secure terminal process.",
          "A card is retained, misplaced or used after being lost.",
          "Unexpected online purchases using card details."
        ]
      },
      {
        "type": "heading",
        "text": "Respond to a suspicious card transaction"
      },
      {
        "type": "steps",
        "title": "Protect the card and report",
        "items": [
          "Contact the card issuer through its verified official channel immediately.",
          "Ask the issuer to block or freeze the card if it may be compromised.",
          "Report each disputed transaction with its amount, date, merchant descriptor and reference.",
          "Follow the bank's instructions for replacement, dispute forms or additional authentication.",
          "Review recent card activity and recurring payments for other unfamiliar charges.",
          "Change exposed online banking credentials from a trusted device.",
          "Keep the physical card and receipts unless the issuer instructs otherwise; do not share the PIN or card security code."
        ]
      },
      {
        "type": "scenario",
        "title": "A POS debit exceeds the agreed amount",
        "setting": "A customer in Ugep pays for goods at a local shop using a POS terminal.",
        "situation": "The merchant says the payment is ₦18,000, but the customer's banking alert shows ₦81,000. The merchant claims the extra digits are a display error and asks the customer to leave.",
        "evidence": [
          "The displayed bank debit is higher than the agreed purchase amount.",
          "The receipt may contain a terminal or transaction reference.",
          "The customer did not authorise the higher amount.",
          "The merchant's explanation has not been verified."
        ],
        "decision": "Should the customer ignore the difference because the merchant says it is a display issue?",
        "consequence": "An incorrect or unauthorised charge may remain unresolved and the transaction evidence may become harder to obtain.",
        "response": "Keep the receipt and alert, verify the debit in the bank's official channel and report the discrepancy promptly. Ask the issuer for a dispute reference and do not share the PIN or OTP."
      },
      {
        "type": "heading",
        "text": "Understand failed and duplicate POS transactions"
      },
      {
        "type": "paragraph",
        "text": "A terminal may show failed while the issuer records a debit, or a transaction may appear more than once before reconciliation. Do not assume that every duplicate display is a final duplicate settlement, and do not accept a second payment request without checking the original status. The issuing bank or payment provider can explain the status and dispute route."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never reveal your card PIN or OTP to a merchant or caller",
        "body": "Enter a PIN only into the legitimate payment terminal or official banking interface when required. Do not tell it to another person, even if they claim to be resolving a failed transaction."
      },
      {
        "type": "professional-insight",
        "title": "POS evidence includes more than the merchant name",
        "body": "A dispute may depend on the terminal identifier, retrieval reference, transaction time, amount and acquiring institution records. Keep the receipt and the bank notification so the issuer can reconcile the event."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Protect the card and preserve the receipt",
        "body": "Block a potentially compromised card through the issuer, report disputed charges and keep the transaction references."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A09-M31-L04-Q01",
        "prompt": "A POS debit is higher than the amount agreed. What should the customer do?",
        "options": [
          "Ignore it because the merchant says so",
          "Verify the debit with the bank and report the discrepancy with the receipt",
          "Share the PIN with the merchant",
          "Pay the merchant again immediately"
        ],
        "correctOption": 1,
        "explanation": "Verify and dispute the transaction through the issuing institution."
      },
      {
        "id": "CT-A09-M31-L04-Q02",
        "prompt": "What is useful evidence for a POS dispute?",
        "options": [
          "Only the merchant's first name",
          "Receipt, transaction reference, amount and time",
          "Card PIN",
          "Online banking password"
        ],
        "correctOption": 1,
        "explanation": "Receipts and transaction references help identify the payment."
      },
      {
        "id": "CT-A09-M31-L04-Q03",
        "prompt": "What should you do if a card may be compromised?",
        "options": [
          "Continue using it without checking",
          "Contact the issuer and ask about blocking or freezing it",
          "Post the card number online",
          "Give the PIN to the terminal operator"
        ],
        "correctOption": 1,
        "explanation": "The issuer can advise on protective controls and card replacement."
      },
      {
        "id": "CT-A09-M31-L04-Q04",
        "prompt": "A POS terminal says failed but the account shows a debit. What is the safest response?",
        "options": [
          "Pay again without checking",
          "Check the transaction status with the issuer before repeating payment",
          "Assume the bank is wrong",
          "Share an OTP with the merchant"
        ],
        "correctOption": 1,
        "explanation": "Confirm the original transaction status to avoid duplicate payment or further exposure."
      }
    ]
  },
  "CT-A09-M31-L05": {
    "lessonId": "CT-A09-M31-L05",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "After suspected financial fraud, protect the money and accounts that may still be safe. The attacker may have access to a card, mobile banking session, email recovery channel, SIM or saved payment method. Containment should be coordinated with the relevant bank or provider and performed through trusted channels."
      },
      {
        "type": "heading",
        "text": "Protect remaining funds"
      },
      {
        "type": "bullet-list",
        "title": "Immediate protective actions",
        "items": [
          "Ask the bank to restrict or freeze affected cards, accounts or transfer channels where appropriate.",
          "Secure mobile and internet banking credentials from a trusted device.",
          "Contact the mobile operator if SIM takeover or phone loss may be involved.",
          "Secure the email account and phone number used for financial recovery.",
          "Review scheduled transfers, beneficiaries, standing instructions and saved payment methods.",
          "Check other financial services that reused the same password or recovery channel.",
          "Monitor account activity and preserve every new alert or reference."
        ]
      },
      {
        "type": "heading",
        "text": "Avoid making a second mistake"
      },
      {
        "type": "paragraph",
        "text": "Do not move funds to an account supplied by an unsolicited caller who claims it is a safe account. Do not install remote-access software, share your screen with an unknown agent or disclose PINs, OTPs, passwords or card security codes. Confirm any proposed protective action directly with the financial institution."
      },
      {
        "type": "scenario",
        "title": "A caller offers a safe account",
        "setting": "A shop owner in Onitsha receives a call shortly after reporting an unauthorised debit.",
        "situation": "The caller claims to be from the bank's fraud unit and instructs the owner to transfer the remaining balance to a temporary safe account to protect it.",
        "evidence": [
          "The caller initiated contact.",
          "The destination account is supplied by the caller.",
          "The instruction requires a new transfer.",
          "The owner has not verified the caller with the bank."
        ],
        "decision": "Should the owner move the remaining money as instructed?",
        "consequence": "The owner may transfer the remaining funds directly to the fraudster.",
        "response": "Do not transfer money. End the call and contact the bank through its independently verified channel. Ask the bank what official account-protection measures are available."
      },
      {
        "type": "heading",
        "text": "Coordinate protection across providers"
      },
      {
        "type": "steps",
        "title": "Remaining-funds protection checklist",
        "items": [
          "Identify all accounts, cards and payment services that may be exposed.",
          "Contact each relevant provider through official channels and report the suspected incident.",
          "Ask about account restrictions, card blocks, beneficiary controls and session revocation.",
          "Secure the email and phone accounts used for financial authentication or recovery.",
          "Replace compromised credentials with unique ones and enable stronger authentication where available.",
          "Check whether new payees, standing orders, direct debits or saved cards were added.",
          "Keep case references and follow provider instructions; do not improvise transfers to unknown destinations."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "There is no universal safe account for customer transfers",
        "body": "A genuine bank can explain its official protection process. Do not move funds to an account supplied by an unsolicited caller or message."
      },
      {
        "type": "professional-insight",
        "title": "Containment must include payment dependencies",
        "body": "Financial access can depend on email, phone numbers, SIM security, saved cards and trusted devices. A complete response protects these dependencies as well as the visible bank account."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Protect remaining funds through verified providers",
        "body": "Block or restrict exposed access using official channels. Never transfer money to an unverified safe account."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A09-M31-L05-Q01",
        "prompt": "A caller tells you to transfer your remaining balance to a safe account. What should you do?",
        "options": [
          "Transfer immediately",
          "Refuse and contact the bank through an independently verified channel",
          "Ask the caller for another account",
          "Share your PIN"
        ],
        "correctOption": 1,
        "explanation": "A safe-account transfer request from an unsolicited caller is a common fraud tactic."
      },
      {
        "id": "CT-A09-M31-L05-Q02",
        "prompt": "Which linked service should be secured after suspected banking fraud?",
        "options": [
          "Only social media entertainment accounts",
          "Email and phone accounts used for financial recovery and authentication",
          "Only the phone wallpaper",
          "Only public profile settings"
        ],
        "correctOption": 1,
        "explanation": "Email and phone channels may be used to reset or authenticate financial accounts."
      },
      {
        "id": "CT-A09-M31-L05-Q03",
        "prompt": "What should be reviewed after financial compromise?",
        "options": [
          "New beneficiaries, standing instructions and saved payment methods",
          "Only the account profile image",
          "Only the bank branch location",
          "Only the phone ringtone"
        ],
        "correctOption": 0,
        "explanation": "Attackers may create payment routes that enable further loss."
      },
      {
        "id": "CT-A09-M31-L05-Q04",
        "prompt": "How should account restrictions or card blocks be requested?",
        "options": [
          "Through an unsolicited caller",
          "Through the financial institution's verified official channel",
          "Through a public social post",
          "Through a recovery agent"
        ],
        "correctOption": 1,
        "explanation": "Use the institution's own verified processes for protective actions."
      }
    ]
  },
  "CT-A09-M31-L06": {
    "lessonId": "CT-A09-M31-L06",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A clear financial incident record helps you explain what happened, support a bank dispute and track follow-up. Preserve original records and distinguish what you personally observed from what another person told you. Keep secrets out of the report and share sensitive transaction details only with appropriate verified institutions."
      },
      {
        "type": "heading",
        "text": "Build a financial incident timeline"
      },
      {
        "type": "bullet-list",
        "title": "Record the key facts",
        "items": [
          "When the suspicious event occurred and when you noticed it.",
          "The account or payment instrument involved, described without exposing full credentials.",
          "The transaction amount, currency, reference and displayed beneficiary or merchant.",
          "The payment channel, such as mobile banking, card, POS, USSD or transfer.",
          "What you authorised and what you did not authorise.",
          "Relevant messages, calls, receipts, alerts and documents.",
          "The time you contacted the institution, the case reference and the instructions received."
        ]
      },
      {
        "type": "heading",
        "text": "Preserve original evidence"
      },
      {
        "type": "paragraph",
        "text": "Keep original receipts, bank alerts, emails, SMS messages and screenshots where possible. Do not edit the only copy or delete the original conversation. If you annotate a copy, retain the original separately. Record the source and time of each item. Redact passwords, PINs, OTPs, full card security codes and recovery phrases before sharing any evidence."
      },
      {
        "type": "scenario",
        "title": "A disputed payment and a missing receipt",
        "setting": "A restaurant operator in Calabar discovers that a customer payment was debited twice through a POS terminal.",
        "situation": "The operator has one printed receipt, two bank alerts and a transaction reference visible in the merchant settlement record. The customer is asking for an immediate cash refund.",
        "evidence": [
          "Two debit alerts appear for one purchase.",
          "One terminal receipt is available.",
          "The settlement record may clarify whether both transactions were completed.",
          "The status has not yet been confirmed by the provider."
        ],
        "decision": "Should the operator issue a second payment or refund before checking the settlement status?",
        "consequence": "An immediate refund without checking may create another loss if one debit is only pending or later reversed.",
        "response": "Preserve both alerts and the receipt, check the settlement and transaction status with the payment provider, document the customer's report and follow the provider's dispute or reversal process."
      },
      {
        "type": "heading",
        "text": "Track the complaint"
      },
      {
        "type": "steps",
        "title": "Follow-up record",
        "items": [
          "Create a dated timeline of the event and every response action.",
          "Keep the bank or provider's complaint reference and the channel used.",
          "Record the names or reference identifiers of official representatives where provided.",
          "Note documents submitted, deadlines communicated and responses received.",
          "Ask for the institution's stated complaint escalation route if the issue remains unresolved.",
          "Keep copies of formal complaints and written decisions.",
          "Report new unauthorised activity immediately rather than waiting for the original case to close."
        ]
      },
      {
        "type": "heading",
        "text": "Protect private information in evidence"
      },
      {
        "type": "paragraph",
        "text": "A transaction reference, beneficiary detail or account statement may reveal sensitive financial activity. Share only what the verified institution or appropriate investigator needs. Never attach a PIN, OTP, password, private key or wallet recovery phrase to a complaint."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Evidence should not expose more than it proves",
        "body": "Keep original records secure and redact authentication secrets. Do not post full statements, card details or transaction records publicly."
      },
      {
        "type": "professional-insight",
        "title": "A chronology improves dispute handling",
        "body": "A structured record allows investigators to compare authorisation, settlement, merchant and notification times. Clear references reduce ambiguity when a case passes between teams or institutions."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Keep a factual timeline and follow the case",
        "body": "Preserve original evidence, record case references, protect sensitive information and escalate through the institution's documented process."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A09-M31-L06-Q01",
        "prompt": "What should a financial incident timeline include?",
        "options": [
          "Only the amount lost",
          "Event times, transaction references, payment channel and case communications",
          "PIN and OTP",
          "A guess about the suspect's identity"
        ],
        "correctOption": 1,
        "explanation": "A factual timeline helps institutions reconstruct the event."
      },
      {
        "id": "CT-A09-M31-L06-Q02",
        "prompt": "Why should original receipts and messages be preserved?",
        "options": [
          "They may support investigation and dispute handling",
          "They guarantee an automatic refund",
          "They replace the bank's case reference",
          "They should be edited before storage"
        ],
        "correctOption": 0,
        "explanation": "Original records help establish what was communicated and when."
      },
      {
        "id": "CT-A09-M31-L06-Q03",
        "prompt": "What should be redacted before sharing evidence?",
        "options": [
          "The transaction date",
          "Authentication secrets such as PINs, OTPs and passwords",
          "The transaction reference requested by the bank",
          "The merchant descriptor"
        ],
        "correctOption": 1,
        "explanation": "Do not expose credentials or authentication secrets in incident evidence."
      },
      {
        "id": "CT-A09-M31-L06-Q04",
        "prompt": "What should you do if new unauthorised activity occurs while a case is open?",
        "options": [
          "Wait for the first case to close",
          "Report the new activity immediately and add it to the record",
          "Delete the original case",
          "Contact an unsolicited recovery agent"
        ],
        "correctOption": 1,
        "explanation": "New activity may require urgent containment even while an earlier complaint is pending."
      }
    ]
  }
};
