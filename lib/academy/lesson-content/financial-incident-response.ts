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
    "estimatedMinutes": 24,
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
        "type": "heading",
        "text": "Recognise the different forms of unauthorised bank activity"
      },
      {
        "type": "paragraph",
        "text": "Unauthorised bank activity may appear as an instant transfer, scheduled payment, cardless withdrawal, ATM cash withdrawal, unfamiliar bill payment or change to a saved beneficiary. It may happen after credentials are stolen, a device is compromised, a SIM is taken over or a victim is manipulated into approving a transaction. Identify the channel shown in the bank's official record because the information needed to investigate may differ between transfer, card and cash activity."
      },
      {
        "type": "bullet-list",
        "title": "Examples of activity to report",
        "items": [
          "A transfer to a person or business you do not recognise or did not approve.",
          "An ATM withdrawal made when your card or account was not used by you.",
          "A new beneficiary, standing instruction or scheduled payment you did not create.",
          "A debit made after an unexpected password reset or sign-in alert.",
          "A transaction carried out while your phone or SIM was missing.",
          "A change to your account profile, transfer limit or contact details that you did not authorise."
        ]
      },
      {
        "type": "heading",
        "text": "Act quickly without relying on the suspicious contact"
      },
      {
        "type": "paragraph",
        "text": "Use a different, trusted contact route from the one involved in the suspicious activity. Open the bank's official app yourself, use contact details from its verified website or use the number printed on your card. If the banking application is inaccessible or the phone may be compromised, contact the bank from another trusted device or phone. State that you suspect an unauthorised transaction and ask for the correct fraud-reporting process."
      },
      {
        "type": "steps",
        "title": "What to tell the bank",
        "items": [
          "Identify yourself using the bank's normal secure identity-verification process.",
          "State clearly that you did not authorise the transaction or account change.",
          "Provide the amount, date, approximate time, transaction reference and recipient details available in the official record.",
          "Explain when you first noticed the activity and whether your card, phone, SIM or credentials were missing or exposed.",
          "Identify any related OTPs, password-reset alerts or unfamiliar sign-in notifications without disclosing the codes themselves.",
          "Ask whether the bank can block the affected card, restrict transfers, suspend digital access or apply another protective control.",
          "Ask whether the payment can be traced, recalled or referred to the receiving institution, while understanding that success is not guaranteed.",
          "Request a complaint reference, expected next steps and a safe way to provide supporting documents."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not wait for a second unauthorised transaction",
        "body": "One unexplained debit can indicate that credentials or payment access are already exposed. Report it promptly and ask the bank how to prevent further activity."
      },
      {
        "type": "heading",
        "text": "Protect the account and remaining funds"
      },
      {
        "type": "paragraph",
        "text": "Ask the bank which controls are appropriate for the affected account. These may include temporarily blocking a card, disabling a compromised digital channel, restricting transfers, removing a fraudulent beneficiary or resetting access through a verified process. The available controls vary by institution and account type. Do not move money to an account suggested by an unsolicited caller. If you need to change a password or PIN, use the bank's official process from a trusted device and never disclose the new secret to another person."
      },
      {
        "type": "steps",
        "title": "Secure related access paths",
        "items": [
          "Tell the bank if the phone, SIM, card or device used for banking is lost or suspected to be compromised.",
          "Secure the email account and phone number used for banking alerts and password recovery.",
          "Contact the mobile operator through a verified channel if the SIM or number may have been taken over.",
          "Change exposed passwords from a trusted device and review other accounts that reused them.",
          "Review saved beneficiaries, transfer limits, scheduled payments and linked devices after the bank advises that it is safe.",
          "Keep enough accessible funds for essential needs through a safe, bank-approved arrangement if the affected account is restricted."
        ]
      },
      {
        "type": "heading",
        "text": "Preserve transaction and communication evidence"
      },
      {
        "type": "paragraph",
        "text": "Keep the official transaction record and any debit alert, receipt or statement entry. Record the exact time you noticed the incident, when you contacted the bank and the instructions you received. Save suspicious messages and caller details where lawful and safe. Do not edit screenshots in a way that changes their meaning, and do not post unredacted statements or account information publicly. Never include PINs, passwords, OTPs or full card security details in evidence shared with a support contact."
      },
      {
        "type": "bullet-list",
        "title": "Useful non-secret evidence",
        "items": [
          "Transaction reference, amount, currency, date and time.",
          "Recipient name or account details as displayed in the official record.",
          "Transaction channel, such as mobile banking, internet banking, ATM or transfer.",
          "Debit alerts, relevant statement entries and bank-issued receipts.",
          "Dates and times of calls, chats or complaints made to the bank.",
          "Complaint reference and the names or service identifiers provided through official support."
        ]
      },
      {
        "type": "heading",
        "text": "Understand what the bank may investigate"
      },
      {
        "type": "paragraph",
        "text": "The bank may review authentication records, transaction channel information, beneficiary details, timestamps, device or session information and communications with other institutions. It may ask questions to determine whether the transaction was authorised, disputed, induced by deception or caused by account compromise. Answer accurately. If you accidentally approved a transaction after being deceived, explain what happened rather than describing it as something you know did not occur. Accurate facts help the institution classify and investigate the case."
      },
      {
        "type": "scenario",
        "title": "A transfer is made after a suspicious phone call",
        "setting": "A trader in Port Harcourt receives a call from someone claiming to be a bank security officer.",
        "situation": "The caller persuades the trader to follow instructions in the banking application. Shortly afterwards, a transfer appears that the trader did not intend to make.",
        "evidence": [
          "The transfer is visible in the official banking application.",
          "The trader was contacted by an unsolicited caller.",
          "The trader followed instructions but did not intend to send money to the recipient.",
          "The caller now asks for another OTP to reverse the payment."
        ],
        "decision": "How should the trader describe and report the incident?",
        "consequence": "Sharing another OTP may enable further activity, while an inaccurate report may make it harder to understand how the transfer occurred.",
        "response": "Do not share another code. Contact the bank through an independently verified channel, explain that the transfer followed a deceptive call and was not intended, provide the transaction details, request immediate protection and keep the complaint reference."
      },
      {
        "type": "heading",
        "text": "Follow the complaint process and escalate appropriately"
      },
      {
        "type": "paragraph",
        "text": "Ask the bank to explain its complaint stages, any required forms or documents, the expected response period and how to escalate an unresolved case. Keep copies of submissions and the case reference. If the response is delayed or unsatisfactory, use the bank's official escalation process and consult the current consumer complaint guidance of the relevant regulator. Do not rely on outdated deadlines or unofficial social media advice; confirm current requirements through official channels."
      },
      {
        "type": "steps",
        "title": "Manage the case after the initial report",
        "items": [
          "Write down the complaint reference and the date and time the report was received.",
          "Submit requested records through the bank's verified channel.",
          "Ask what action has been taken to protect the account and whether restrictions remain active.",
          "Keep a dated log of calls, messages, visits and responses.",
          "Follow up using the stated process and retain proof of each submission.",
          "If the issue remains unresolved, request the bank's formal escalation route and consult the relevant regulator's current guidance."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Report facts, not assumptions",
        "body": "Describe what you authorised, what you did not authorise, what you were told and what evidence is available. Let the institution investigate the transaction path."
      },
      {
        "type": "heading",
        "text": "Respond to suspected account takeover"
      },
      {
        "type": "paragraph",
        "text": "If you cannot sign in, receive unexpected password-reset messages or see changed recovery details, tell the bank that account access itself may be compromised. Do not repeatedly attempt recovery through links sent by callers. Use the official account recovery route and ask the bank whether digital access should be temporarily restricted while the incident is investigated. Secure the linked email and phone number as separate recovery dependencies."
      },
      {
        "type": "scenario",
        "title": "A customer loses network service and sees a debit",
        "setting": "A small business owner in Calabar suddenly loses mobile network service and later receives a debit notification from a trusted family member.",
        "situation": "The owner did not initiate the transaction and cannot receive calls or SMS on the usual number. A message from an unknown number claims the SIM must be reactivated through a supplied link.",
        "evidence": [
          "The mobile number unexpectedly stopped receiving service.",
          "A bank debit was not authorised by the account holder.",
          "The owner cannot use the normal phone-based recovery channel.",
          "The reactivation link came from an unverified sender."
        ],
        "decision": "What should the owner do first to protect the bank account and mobile number?",
        "consequence": "If a SIM takeover or account compromise is underway, further account recovery or transactions may be attempted.",
        "response": "Do not open the link. Contact the bank through a verified alternative channel and report the unauthorised debit and possible phone-number compromise. Contact the mobile operator independently to secure the number, then follow both providers' official recovery procedures."
      },
      {
        "type": "heading",
        "text": "Avoid secondary recovery fraud"
      },
      {
        "type": "paragraph",
        "text": "People who have lost money may be targeted by fake investigators, bank insiders, lawyers or recovery agents. Be cautious of anyone who promises a guaranteed refund, requests an upfront fee, asks for an OTP or directs you to move funds. Do not pay to have a complaint registered through an unofficial contact. Continue through the bank's documented complaint and dispute process."
      },
      {
        "type": "practical-action",
        "title": "Prepare an unauthorised bank transaction response checklist",
        "items": [
          "Identify the bank's official fraud-reporting route and an alternative verified contact method.",
          "List the transaction details you would preserve without recording any secret credentials.",
          "Write the first protective controls you would ask the bank about.",
          "Identify the email address and phone number linked to banking recovery and how you would secure them.",
          "Prepare a factual incident timeline using a fictional transaction.",
          "Record how you would store the complaint reference and follow up.",
          "Write a warning rule for OTP requests, safe-account instructions and upfront recovery fees.",
          "Explain when you would escalate an unresolved complaint through the bank's formal process."
        ]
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
    "knowledgeCheck":       [
        {
          "id": "CT-A09-M31-L02-Q01",
          "prompt": "Where should you report an unauthorised bank transfer?",
          "options": [
            "A number sent by an unknown caller",
            "A public comment thread",
            "The bank's independently verified official channel",
            "A recovery agent's private account"
          ],
          "correctOption": 2,
          "explanation": "Use the bank's verified channels, not contact details supplied by an unsolicited caller."
        },
        {
          "id": "CT-A09-M31-L02-Q02",
          "prompt": "What should you do if a caller asks for an OTP to reverse a transfer?",
          "options": [
            "Refuse and contact the bank independently",
            "Share it quickly",
            "Send your PIN instead",
            "Forward the OTP to a friend"
          ],
          "correctOption": 0,
          "explanation": "An OTP may authorise an account action or transaction."
        },
        {
          "id": "CT-A09-M31-L02-Q03",
          "prompt": "Can a bank always reverse a completed transfer?",
          "options": [
            "Yes, in every case",
            "Only if a social media post is made",
            "Yes, after paying a recovery agent",
            "No; options depend on payment type, timing and the institutions involved"
          ],
          "correctOption": 3,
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
    "estimatedMinutes": 24,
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
        "type": "heading",
        "text": "Understand the payment path before reporting"
      },
      {
        "type": "paragraph",
        "text": "A fraudulent transfer may involve a sending bank, a receiving bank, a payment service provider, a mobile-money operator, a merchant or an exchange. The first report should normally go to the institution that sent or processed the payment from your account. If another provider handled the payment, report through that provider's official channel as well. Do not delay the initial report while trying to identify every institution involved."
      },
      {
        "type": "bullet-list",
        "title": "Identify the payment channel",
        "items": [
          "Bank-to-bank transfer: capture the sending account's transaction reference and beneficiary details.",
          "USSD or mobile banking: record the channel, date, time and confirmation message.",
          "Card or POS payment: preserve the receipt, terminal or merchant details and card transaction reference.",
          "Mobile money or payment wallet: contact the provider that holds the wallet and identify the receiving account if visible.",
          "Cryptocurrency exchange transfer: report to the exchange if it processed the withdrawal and preserve the transaction hash and destination address.",
          "Business payment platform: notify the account administrator and payment provider using approved incident channels."
        ]
      },
      {
        "type": "heading",
        "text": "Prepare a complete and factual report"
      },
      {
        "type": "paragraph",
        "text": "A useful report explains what happened in chronological order. State what you intended to pay, what actually happened, how the instruction was received, when the payment was made and when the fraud was discovered. Distinguish facts you can verify from details you only suspect. If you were deceived into approving a transfer, explain that accurately. Do not change the description to fit what you think the bank wants to hear."
      },
      {
        "type": "steps",
        "title": "Build the incident timeline",
        "items": [
          "Record when the original request, invoice or payment instruction arrived.",
          "Record how you verified or failed to verify the recipient and payment details.",
          "Record the time and amount of the transfer and the channel used.",
          "Record when you first suspected fraud and what evidence led to that conclusion.",
          "Record when you contacted the sending institution and the case reference issued.",
          "Record subsequent contacts, instructions, submissions and responses.",
          "Keep original messages, emails, invoices and receipts in their original form where possible."
        ]
      },
      {
        "type": "heading",
        "text": "Request specific action from the sending institution"
      },
      {
        "type": "paragraph",
        "text": "Tell the institution that the payment is suspected to be fraudulent and ask what immediate steps it can take. Depending on the payment system and circumstances, it may be able to trace the transaction, send a notification to the receiving institution, request a recall, restrict access to the affected account or advise on a formal dispute. Ask whether it needs a signed complaint, identity verification or supporting documents. A request is not a guarantee that funds can be stopped or returned."
      },
      {
        "type": "bullet-list",
        "title": "Questions to ask the bank or provider",
        "items": [
          "Has the report been registered as suspected fraud, and what is its reference number?",
          "Can the transaction be traced or a recall request initiated?",
          "Can the receiving institution be notified urgently?",
          "What documents or forms are required to continue the investigation?",
          "What protective action should be taken on the sending account?",
          "What is the expected next update and how should the case be followed up?",
          "What is the formal complaint escalation route if the matter remains unresolved?"
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not contact the suspected recipient to negotiate a refund",
        "body": "Direct contact may alert the fraudster, expose more personal information or lead to further manipulation. Preserve the details and let the financial institutions or appropriate authorities advise on the next steps."
      },
      {
        "type": "heading",
        "text": "Report payment redirection and impersonation"
      },
      {
        "type": "paragraph",
        "text": "In invoice or supplier fraud, an attacker may impersonate a known supplier, employee or executive and change payment details. Contact the genuine supplier or colleague through a previously known phone number or another independent channel to confirm what happened. Notify your own organisation's finance and security contacts. Preserve the original email, message headers where available, invoice versions and approval records. Do not rely on a reply within the same suspicious email thread as independent verification."
      },
      {
        "type": "scenario",
        "title": "A supplier's payment details are changed in an email thread",
        "setting": "A small construction business in Port Harcourt receives an invoice that appears to be from a regular materials supplier.",
        "situation": "An email in the existing thread requests payment to a new account. The finance officer transfers the funds, then calls the supplier using a saved number and learns that the supplier never changed its bank details.",
        "evidence": [
          "The new account details appeared only in the email instruction.",
          "The supplier independently denies requesting the change.",
          "The transfer is recent and has an identifiable transaction reference.",
          "The email thread and invoice versions are still available."
        ],
        "decision": "What should the business report and preserve?",
        "consequence": "The fraudulent payment may be harder to trace if reporting is delayed, and the same impersonation may target other suppliers or staff.",
        "response": "Contact the sending bank immediately through its verified fraud channel, identify the transfer as suspected invoice redirection, request available trace or recall action, preserve the email and invoice records, notify internal finance and security leads, and warn the genuine supplier through the saved contact number."
      },
      {
        "type": "heading",
        "text": "Report cryptocurrency and digital-asset transfers accurately"
      },
      {
        "type": "paragraph",
        "text": "If the payment involved a cryptocurrency exchange or custodial service, report through the exchange's official support and security process immediately. Preserve the asset, amount, network, destination address, transaction hash and time. If the transfer is already confirmed on a blockchain, a bank-style reversal may not be available. Do not give anyone a wallet recovery phrase or private key, and do not pay a person who claims they can reverse a confirmed blockchain transaction. If a bank transfer funded the exchange deposit, report that bank transaction separately to the sending institution."
      },
      {
        "type": "heading",
        "text": "Submit evidence safely"
      },
      {
        "type": "bullet-list",
        "title": "Evidence to retain and submit when requested",
        "items": [
          "Official transaction receipt, statement entry and transaction reference.",
          "Beneficiary or recipient details as displayed by the provider.",
          "Original invoice, payment request and relevant email or message.",
          "Call logs and contact details relevant to the suspected deception.",
          "Screenshots showing the relevant context, with unrelated sensitive details protected.",
          "A dated incident timeline and the financial institution's complaint reference.",
          "Copies of forms or documents submitted and proof of submission."
        ]
      },
      {
        "type": "paragraph",
        "text": "Submit records only through a verified provider channel. Keep an untouched copy of original evidence. Do not publish account statements, identity documents or full account details on social media. Redact passwords, PINs, OTPs, card security codes, wallet recovery phrases and unrelated personal information. If the provider requests identity documents, use its documented secure submission process."
      },
      {
        "type": "heading",
        "text": "Understand escalation and official reporting"
      },
      {
        "type": "paragraph",
        "text": "If the payment institution does not resolve the matter, follow its formal complaint escalation process and consult current guidance from the relevant financial regulator or official law-enforcement channel. The appropriate route may depend on the type of institution, payment service and incident. For a Nigerian bank complaint, first use the bank's official complaint process and keep its reference and response records. Verify current regulator requirements directly rather than relying on old online posts or informal advice."
      },
      {
        "type": "steps",
        "title": "Manage a reported fraud case",
        "items": [
          "Keep the complaint reference and contact details for the institution's official case channel.",
          "Submit any requested supporting records within the stated process.",
          "Ask for confirmation that the report has been received and registered.",
          "Follow up using the reference and keep a dated record of every update.",
          "If the response is unsatisfactory, request the formal escalation route and applicable timelines.",
          "Where appropriate, report suspected criminal activity to the relevant official authority and retain the report reference.",
          "Continue monitoring the affected account and follow the provider's security instructions."
        ]
      },
      {
        "type": "scenario",
        "title": "A victim is targeted by a fake recovery investigator",
        "setting": "A resident in Calabar reports a fraudulent transfer to a bank and later receives a message from someone claiming to work with a financial-crime investigation team.",
        "situation": "The sender promises to recover the funds if the victim pays an administrative fee and forwards a one-time banking code.",
        "evidence": [
          "The sender contacted the victim unexpectedly.",
          "The sender requests an upfront fee outside the bank's complaint process.",
          "The sender asks for a one-time authentication code.",
          "The bank has already issued an official complaint reference."
        ],
        "decision": "Should the victim pay or provide the code to speed up recovery?",
        "consequence": "The victim may lose additional money or give an attacker the ability to access the account.",
        "response": "Do not pay or share the code. Preserve the message, block or report the sender as appropriate and continue the case through the bank's verified complaint channel and any appropriate official reporting route."
      },
      {
        "type": "heading",
        "text": "Protect against repeat payment fraud"
      },
      {
        "type": "paragraph",
        "text": "After reporting, review how the fraudulent instruction was trusted. Check whether a mailbox, supplier account, staff account or device was compromised. Update internal payment verification procedures, especially for new beneficiaries and changes to supplier bank details. Require independent confirmation using a known contact route and, for organisations, appropriate separation of payment preparation and approval. Warn relevant staff and suppliers without circulating sensitive account information."
      },
      {
        "type": "practical-action",
        "title": "Prepare a formal fraudulent-transfer report",
        "items": [
          "Use a fictional payment-redirection incident and write a short factual timeline.",
          "List the sending institution, payment channel, amount, time and transaction reference.",
          "Record the beneficiary details as displayed, without inventing missing information.",
          "Identify the original payment request and the evidence that suggests fraud.",
          "Draft the questions you would ask about tracing, recall, receiving-bank notification and account protection.",
          "List the evidence you would submit through the verified complaint channel.",
          "Write down how you would store the case reference and follow up or escalate.",
          "Identify one independent verification control that could prevent the same fraud from recurring."
        ]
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
    "knowledgeCheck":       [
        {
          "id": "CT-A09-M31-L03-Q01",
          "prompt": "What should you do immediately after discovering a fraudulent transfer?",
          "options": [
            "Pay the recipient another fee",
            "Contact the sending institution through its official fraud channel",
            "Delete the invoice",
            "Wait several weeks"
          ],
          "correctOption": 1,
          "explanation": "Prompt reporting gives the institution the earliest opportunity to assess available action."
        },
        {
          "id": "CT-A09-M31-L03-Q02",
          "prompt": "Which details help a bank investigate a transfer?",
          "options": [
            "Only the sender's profile photo",
            "The sender's OTP",
            "A recovery phrase",
            "Transaction reference, time, amount and beneficiary details"
          ],
          "correctOption": 3,
          "explanation": "Transaction identifiers and beneficiary information help trace the payment."
        },
        {
          "id": "CT-A09-M31-L03-Q03",
          "prompt": "What should you understand about a recall request?",
          "options": [
            "It may be available but success is not guaranteed",
            "It guarantees a refund",
            "It replaces formal reporting",
            "It is performed by any social media agent"
          ],
          "correctOption": 0,
          "explanation": "A recall depends on payment type, timing and receiving institution action."
        },
        {
          "id": "CT-A09-M31-L03-Q04",
          "prompt": "Why preserve the fraudulent invoice and email?",
          "options": [
            "They guarantee the sender's identity",
            "They reverse the transfer automatically",
            "They may show how payment instructions were manipulated",
            "They replace the bank reference"
          ],
          "correctOption": 2,
          "explanation": "Original communications can support the investigation into payment redirection."
        }
      ]
  },
  "CT-A09-M31-L04": {
    "lessonId": "CT-A09-M31-L04",
    "version": "1.0",
    "estimatedMinutes": 24,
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
        "type": "heading",
        "text": "Understand how card fraud happens"
      },
      {
        "type": "paragraph",
        "text": "Card fraud can occur in person, online, over the phone or through a compromised account. Criminals may use a stolen physical card, copied card details, a compromised merchant system, a deceptive payment page or information obtained through social engineering. A genuine-looking bank alert or merchant receipt does not by itself prove that a transaction was authorised by the cardholder. Check the transaction through the issuer's official app, statement or support channel."
      },
      {
        "type": "bullet-list",
        "title": "Common card-fraud patterns",
        "items": [
          "Lost or stolen card: another person uses the physical card before it is blocked.",
          "Card-not-present fraud: card details are used for online, telephone or in-app purchases without permission.",
          "Card-detail theft: details are captured through a deceptive website, compromised merchant or unsafe handling.",
          "Social engineering: a caller or message tricks the cardholder into revealing a PIN, OTP or other authentication detail.",
          "POS manipulation: the amount or transaction is misrepresented, or a customer is pressured to approve an unfamiliar payment.",
          "Account takeover: an attacker gains access to a banking profile and uses stored or linked payment methods."
        ]
      },
      {
        "type": "heading",
        "text": "Secure the card through the issuer"
      },
      {
        "type": "paragraph",
        "text": "If the card is lost, stolen or suspected to be exposed, use the bank's official app, number printed on the card or verified website to request a block or freeze. If you cannot reach the issuer, use another verified official channel. Do not rely on a phone number supplied by an unexpected caller, social-media account or suspicious message. Ask whether the card should be permanently cancelled and replaced, and whether linked digital wallets or recurring payment arrangements need separate attention."
      },
      {
        "type": "steps",
        "title": "Immediate response to suspected card compromise",
        "items": [
          "Stop using the card if you suspect its details or physical security have been compromised.",
          "Contact the issuer using a verified channel and request a block or freeze where appropriate.",
          "Identify each unfamiliar transaction by amount, date, time and merchant descriptor.",
          "Ask the issuer to register a formal dispute for transactions you did not authorise.",
          "Record the complaint or dispute reference and the next required action.",
          "Review recent transactions for small test charges as well as larger payments.",
          "Change exposed banking passwords from a trusted device and secure the associated email account.",
          "Follow the issuer's instructions for replacement cards and review any linked payment services."
        ]
      },
      {
        "type": "heading",
        "text": "Handle POS discrepancies carefully"
      },
      {
        "type": "paragraph",
        "text": "Before approving a POS transaction, check the amount displayed on the terminal. Keep the receipt and compare it with the bank notification or account activity. If the terminal displays an unexpected amount, decline or cancel before authorising and ask the merchant to correct it. If the payment has already been approved, do not rely only on a verbal promise that the amount will correct itself. Verify the posted or pending transaction with the issuer and ask for a dispute process if it is incorrect."
      },
      {
        "type": "bullet-list",
        "title": "What to record for a POS incident",
        "items": [
          "Merchant or business name and location.",
          "Date and approximate time of the transaction.",
          "Amount agreed with the merchant and amount shown by the terminal.",
          "Amount displayed in the banking app, alert or statement.",
          "Receipt details, terminal identifier and transaction reference if available.",
          "Whether the terminal showed approved, declined, failed or timed out.",
          "A factual description of what the operator said or did."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish failed, pending and duplicate transactions"
      },
      {
        "type": "paragraph",
        "text": "A terminal response and the issuer's account record may not update at the same moment. A debit may appear as pending, later reverse, or settle after the terminal has displayed an error. A duplicate-looking entry may also be a temporary authorisation rather than two completed charges. Check the status with the issuing bank or payment provider before paying again. Ask the merchant to verify its own transaction record, but do not disclose confidential authentication information to the operator."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Do not make a second payment until the first is checked",
        "body": "If a POS transaction appears to have failed but your account shows a debit, confirm its status with your issuer. Keep the receipt and reference so that any reversal or dispute can be followed up."
      },
      {
        "type": "scenario",
        "title": "A failed POS message is followed by a debit",
        "setting": "A customer buying groceries in Port Harcourt pays by card at a neighbourhood shop.",
        "situation": "The terminal prints no receipt and displays a failed message. The operator asks the customer to tap again, but a banking notification shows that the account has been debited.",
        "evidence": [
          "The terminal displayed a failed response.",
          "The account notification shows a debit for the purchase amount.",
          "There is no confirmed reversal at the time of the incident.",
          "The operator is asking for another payment."
        ],
        "decision": "Should the customer immediately repeat the transaction?",
        "consequence": "Repeating payment without checking could result in a second debit and a more complicated dispute.",
        "response": "Pause the second payment, verify the first transaction with the issuer through an official channel, retain any terminal slip or available reference, and ask the issuer how to proceed if the debit remains."
      },
      {
        "type": "heading",
        "text": "Respond to online and card-not-present fraud"
      },
      {
        "type": "paragraph",
        "text": "For unfamiliar online purchases, report the transactions to the card issuer promptly and ask whether the card should be blocked or replaced. Review where the card details may have been entered, but do not revisit a suspicious payment page or provide further details to its operators. Secure the email account and shopping accounts associated with the card, sign out unfamiliar sessions where available, and remove the compromised card from digital wallets or merchant accounts as directed by the issuer."
      },
      {
        "type": "bullet-list",
        "title": "Reduce exposure after online card fraud",
        "items": [
          "Use the issuer's official channel to block or replace an exposed card.",
          "Change passwords for affected shopping and email accounts, using unique passwords.",
          "Enable multi-factor authentication where available.",
          "Review saved payment methods and remove the affected card where appropriate.",
          "Check for unfamiliar subscriptions, orders, address changes or new devices.",
          "Do not share an OTP, PIN, CVV or full card details with anyone claiming to investigate."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the dispute and chargeback process"
      },
      {
        "type": "paragraph",
        "text": "The issuer can explain whether a transaction qualifies for a dispute, reversal or chargeback under the relevant card scheme and payment rules. The process and time limits vary by transaction type and institution. Report promptly, answer questions truthfully and submit requested documents through the secure channel. A dispute is not an automatic refund, and a merchant's informal promise does not replace a formal case reference. Keep copies of correspondence and note any deadlines the issuer provides."
      },
      {
        "type": "scenario",
        "title": "Unfamiliar online purchases appear overnight",
        "setting": "A student in Calabar checks a bank notification after waking up.",
        "situation": "Several online purchases appear that the student does not recognise. The physical card is still in the student's possession, and a caller claiming to be from the bank asks for an OTP to stop further charges.",
        "evidence": [
          "The cardholder did not make or approve the purchases.",
          "Multiple online transactions appear in the account.",
          "The physical card has not been lost.",
          "An unsolicited caller requests an OTP."
        ],
        "decision": "What is the safest response to the caller and the transactions?",
        "consequence": "Sharing the OTP may enable further unauthorised activity, while delaying a report may allow more transactions.",
        "response": "End the call, do not share the OTP, contact the issuer through a verified channel, request a block or replacement if advised, dispute the unfamiliar purchases and secure associated online accounts."
      },
      {
        "type": "heading",
        "text": "Protect card and payment information"
      },
      {
        "type": "bullet-list",
        "title": "Safe card-use habits",
        "items": [
          "Keep the card in your possession during a payment and check the amount before authorising.",
          "Shield the keypad when entering a PIN and never say the PIN aloud.",
          "Do not let another person photograph or copy the card.",
          "Use trusted payment pages and avoid entering card details through links in unsolicited messages.",
          "Turn on transaction notifications where available and review account activity regularly.",
          "Never disclose an OTP, PIN, CVV or banking password to a caller, merchant or supposed support agent.",
          "Report a lost card immediately rather than waiting to see whether it is used."
        ]
      },
      {
        "type": "practical-action",
        "title": "Complete a card and POS incident response exercise",
        "items": [
          "Choose a fictional scenario involving a lost card, suspicious online purchase, incorrect POS amount or failed transaction followed by a debit.",
          "Write down the exact transaction amount, date, time, merchant and reference details available.",
          "Identify the official issuer channel you would use to report and block the card.",
          "Draft a short factual explanation of what you did and did not authorise.",
          "List the evidence you would preserve, including receipts, alerts and relevant messages.",
          "Write three questions to ask the issuer about blocking, dispute registration and follow-up timelines.",
          "Identify the credentials or linked accounts that may also need securing.",
          "Explain why you would never share a PIN, OTP or card security code during the investigation."
        ]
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
    "knowledgeCheck":       [
        {
          "id": "CT-A09-M31-L04-Q01",
          "prompt": "A POS debit is higher than the amount agreed. What should the customer do?",
          "options": [
            "Ignore it because the merchant says so",
            "Share the PIN with the merchant",
            "Pay the merchant again immediately",
            "Verify the debit with the bank and report the discrepancy with the receipt"
          ],
          "correctOption": 3,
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
            "Post the card number online",
            "Contact the issuer and ask about blocking or freezing it",
            "Give the PIN to the terminal operator"
          ],
          "correctOption": 2,
          "explanation": "The issuer can advise on protective controls and card replacement."
        },
        {
          "id": "CT-A09-M31-L04-Q04",
          "prompt": "A POS terminal says failed but the account shows a debit. What is the safest response?",
          "options": [
            "Check the transaction status with the issuer before repeating payment",
            "Pay again without checking",
            "Assume the bank is wrong",
            "Share an OTP with the merchant"
          ],
          "correctOption": 0,
          "explanation": "Confirm the original transaction status to avoid duplicate payment or further exposure."
        }
      ]
  },
  "CT-A09-M31-L05": {
    "lessonId": "CT-A09-M31-L05",
    "version": "1.0",
    "estimatedMinutes": 24,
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
        "type": "heading",
        "text": "Understand the purpose of financial containment"
      },
      {
        "type": "paragraph",
        "text": "Containment aims to prevent additional unauthorised activity while the incident is investigated. It does not guarantee that money already transferred will be recovered. The safest actions depend on what was exposed: a card may need to be blocked, a banking session revoked, a transfer channel restricted, or a compromised email or phone account secured. Work with each provider through a channel you independently verify."
      },
      {
        "type": "bullet-list",
        "title": "Identify what may still be exposed",
        "items": [
          "Bank accounts and mobile or internet banking sessions.",
          "Debit and credit cards, including cards stored in apps or merchant accounts.",
          "New beneficiaries, scheduled transfers, standing orders and direct debits.",
          "Email accounts used for password resets, transaction alerts or account recovery.",
          "Phone numbers and SIM cards used to receive authentication messages.",
          "Devices that may contain active banking sessions or remote-access software.",
          "Other wallets, payment services or accounts that reuse the same password or recovery method."
        ]
      },
      {
        "type": "heading",
        "text": "Prioritise actions based on the type of exposure"
      },
      {
        "type": "steps",
        "title": "A practical containment sequence",
        "items": [
          "If a card is lost or its details are exposed, contact the issuer and request a block or replacement.",
          "If banking access may be compromised, ask the provider to revoke active sessions, reset access or restrict affected channels.",
          "If unauthorised beneficiaries or payment instructions appear, ask the institution to disable or review them.",
          "If the phone or SIM may be compromised, contact the mobile operator through its verified channel and secure the number.",
          "If email is exposed, secure it from a trusted device, change its password and review recovery details and active sessions.",
          "If a device may be controlled by an attacker, stop using it for financial activity and seek trusted technical assistance.",
          "Review linked payment services and notify each provider whose account or payment method may be exposed.",
          "Keep a record of each action, provider, case reference and instruction."
        ]
      },
      {
        "type": "heading",
        "text": "Secure the account recovery chain"
      },
      {
        "type": "paragraph",
        "text": "A bank account may be protected by more than its banking password. An attacker who controls the email address or phone number used for recovery may be able to request password resets or intercept alerts. Secure these channels as well as the financial account. Use a trusted device, create unique passwords, enable available multi-factor authentication and check that recovery phone numbers and email addresses still belong to you."
      },
      {
        "type": "bullet-list",
        "title": "Review email and phone recovery settings",
        "items": [
          "Check email forwarding rules, recovery addresses and unfamiliar signed-in sessions.",
          "Change reused passwords on other services, starting with email and financial accounts.",
          "Ask the mobile operator to investigate unexpected SIM replacement, loss of service or account changes.",
          "Set or update account security protections with the operator where available.",
          "Do not share an OTP or SIM replacement code with anyone who contacts you unexpectedly.",
          "Use a different trusted device if the original phone or computer may be compromised."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not install remote-access apps for a supposed bank investigation",
        "body": "An unsolicited caller may ask you to install an app, share your screen or read out a code to secure your funds. These actions can expose banking sessions and authentication messages. End the interaction and contact the provider independently."
      },
      {
        "type": "heading",
        "text": "Review payment routes and pending obligations"
      },
      {
        "type": "paragraph",
        "text": "Look for unfamiliar beneficiaries, saved cards, scheduled payments, direct debits and recurring subscriptions. Ask the institution how to pause or cancel suspicious instructions safely. Do not cancel every legitimate payment without considering essential obligations; identify the suspicious item and get provider guidance. For business accounts, notify authorised finance personnel and follow the organisation's approval and incident procedures."
      },
      {
        "type": "scenario",
        "title": "A compromised email threatens a business account",
        "setting": "A small retailer in Ugep discovers an unfamiliar banking transfer and notices that its finance mailbox has an unknown forwarding rule.",
        "situation": "The owner changes the banking password but continues using the same email account to receive password-reset links. The attacker may still control the mailbox and an active banking session.",
        "evidence": [
          "An unfamiliar transaction appears in the bank account.",
          "The mailbox contains a forwarding rule the owner did not create.",
          "The bank account uses that email address for recovery and alerts.",
          "The owner has not yet confirmed whether other sessions remain active."
        ],
        "decision": "Is changing only the banking password enough?",
        "consequence": "The attacker may use the compromised mailbox or an existing session to regain access or interfere with recovery.",
        "response": "Contact the bank through its verified channel and ask about session revocation and account restrictions. Secure the mailbox from a trusted device, remove unauthorised forwarding and sessions, update recovery settings and change reused credentials."
      },
      {
        "type": "heading",
        "text": "Protect funds without creating another transfer risk"
      },
      {
        "type": "paragraph",
        "text": "A real provider may offer account restrictions, card blocking, transfer limits or other protective controls. Ask the provider what is available and how to activate it. Do not transfer funds to a personal account, unfamiliar account or destination supplied by a caller or message. If you are advised to move money for a legitimate reason, independently verify the instruction with the institution using a known official contact route before taking action."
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
        "text": "Check other accounts and services"
      },
      {
        "type": "paragraph",
        "text": "Fraudsters may test the same credentials or personal details across multiple services. Review other bank accounts, payment apps, mobile-money wallets, exchange accounts and merchant profiles that share a password, card or recovery channel. Notify affected providers if there is evidence of exposure. Avoid making speculative changes that could lock you out; use each provider's documented recovery and security process."
      },
      {
        "type": "bullet-list",
        "title": "Monitor for signs of continuing access",
        "items": [
          "Unfamiliar login alerts, devices or active sessions.",
          "New beneficiaries, changed limits or altered contact information.",
          "Unexpected password-reset messages or authentication prompts.",
          "Small test transactions, unfamiliar merchant charges or repeated payment attempts.",
          "Unexpected loss of mobile network service or SIM-related notifications.",
          "New email forwarding rules, deleted alerts or changed recovery details.",
          "Messages from people pretending to be bank staff, investigators or recovery agents."
        ]
      },
      {
        "type": "heading",
        "text": "Coordinate containment for organisations"
      },
      {
        "type": "paragraph",
        "text": "In a business, tell the authorised finance lead and relevant security or management contact promptly. Use an established incident channel and limit information to people who need it. Review who can approve payments, who can add beneficiaries and whether a second approval is required. If a staff mailbox or device is compromised, suspend or revoke access according to the organisation's response procedure and preserve relevant records. Do not share banking credentials in group chats."
      },
      {
        "type": "scenario",
        "title": "A staff member's phone is lost after a banking alert",
        "setting": "A cooperative in Calabar uses a staff member's phone for payment notifications and account access.",
        "situation": "The phone is misplaced after the staff member receives an unexpected login alert. The cooperative is unsure whether the device is locked or whether a banking session remains active.",
        "evidence": [
          "The device is missing.",
          "An unexpected login alert was received shortly before the loss.",
          "The phone may contain an active financial session.",
          "The organisation has other authorised officers who can contact the provider."
        ],
        "decision": "What should the cooperative prioritise?",
        "consequence": "An active session or accessible recovery channel may allow additional unauthorised activity.",
        "response": "Have an authorised officer contact the bank through its verified channel, report the device and suspicious alert, ask about session revocation and account protections, contact the mobile operator about the SIM, and follow the organisation's device and incident procedures."
      },
      {
        "type": "heading",
        "text": "Keep a containment record and reassess"
      },
      {
        "type": "steps",
        "title": "Record each protective action",
        "items": [
          "List the affected account, card, device or recovery channel without recording secrets.",
          "Record the provider contacted, verified channel used and time of contact.",
          "Write down the action requested and the provider's response.",
          "Store case references and any instructions or deadlines.",
          "Record whether sessions, cards, beneficiaries or payment channels were restricted.",
          "Review account activity at intervals advised by the provider and report new suspicious events.",
          "Confirm that essential legitimate payments and account access remain manageable."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Contain the whole access chain",
        "body": "Protect exposed cards and accounts, secure email and phone recovery channels, review payment routes and use only verified provider processes. Never move money to an unverified safe account."
      },
      {
        "type": "practical-action",
        "title": "Build a remaining-funds protection plan",
        "items": [
          "Use a fictional case involving an unauthorised debit and identify which financial accounts may still be exposed.",
          "List the cards, devices, email addresses, phone numbers and payment services connected to those accounts.",
          "Prioritise the first three containment actions and explain why each is urgent.",
          "Draft the questions you would ask the bank about card blocks, session revocation, beneficiary controls and transfer restrictions.",
          "Write a safe plan for securing the associated email account and SIM without sharing authentication codes.",
          "Identify suspicious scheduled payments, beneficiaries or saved payment methods that need provider review.",
          "Create a simple incident log with provider, action, time, case reference and next follow-up.",
          "Explain how you would recognise and reject a fake safe-account or remote-access instruction."
        ]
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
    "knowledgeCheck":       [
        {
          "id": "CT-A09-M31-L05-Q01",
          "prompt": "A caller tells you to transfer your remaining balance to a safe account. What should you do?",
          "options": [
            "Transfer immediately",
            "Ask the caller for another account",
            "Refuse and contact the bank through an independently verified channel",
            "Share your PIN"
          ],
          "correctOption": 2,
          "explanation": "A safe-account transfer request from an unsolicited caller is a common fraud tactic."
        },
        {
          "id": "CT-A09-M31-L05-Q02",
          "prompt": "Which linked service should be secured after suspected banking fraud?",
          "options": [
            "Email and phone accounts used for financial recovery and authentication",
            "Only social media entertainment accounts",
            "Only the phone wallpaper",
            "Only public profile settings"
          ],
          "correctOption": 0,
          "explanation": "Email and phone channels may be used to reset or authenticate financial accounts."
        },
        {
          "id": "CT-A09-M31-L05-Q03",
          "prompt": "What should be reviewed after financial compromise?",
          "options": [
            "Only the account profile image",
            "Only the bank branch location",
            "Only the phone ringtone",
            "New beneficiaries, standing instructions and saved payment methods"
          ],
          "correctOption": 3,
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
  "CT-A09-M31-L06":   {
    "lessonId": "CT-A09-M31-L06",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A clear financial incident record helps you explain what happened, support a bank dispute and track follow-up. Preserve original records, distinguish observed facts from assumptions, and keep a reliable chronology of every action. Documentation does not guarantee reimbursement, but it helps institutions and authorised investigators understand the event and assess the available response."
      },
      {
        "type": "heading",
        "text": "Build a factual incident timeline"
      },
      {
        "type": "paragraph",
        "text": "Start with the earliest relevant event and move forward in time. Record when the payment request arrived, when you authorised or rejected it, when the transaction occurred, when you noticed the problem and when you contacted the provider. Use the date, local time and time zone where relevant. If a time is approximate, label it as approximate instead of presenting it as exact."
      },
      {
        "type": "bullet-list",
        "title": "Record the key facts",
        "items": [
          "The date and time of the suspicious event and when it was discovered.",
          "The affected account or payment instrument, described without exposing full credentials.",
          "The amount, currency, transaction reference and displayed beneficiary or merchant.",
          "The payment channel, such as mobile banking, card, POS, USSD, transfer or digital wallet.",
          "What you authorised, what you did not authorise and what remains uncertain.",
          "Relevant calls, messages, receipts, alerts, emails and documents.",
          "When each provider was contacted, the complaint reference and instructions received."
        ]
      },
      {
        "type": "heading",
        "text": "Separate facts, reports and assumptions"
      },
      {
        "type": "paragraph",
        "text": "A useful report does not guess who committed the fraud or state unverified conclusions as facts. Write that a transaction was unfamiliar if you do not recognise it. If a supplier denied changing bank details, record when and how that denial was independently confirmed. Attribute information received from another person to that person. Mark unresolved details as unknown and update the record when verified information becomes available."
      },
      {
        "type": "steps",
        "title": "Create a chronological incident log",
        "items": [
          "Assign the incident a simple reference for your own records.",
          "Enter the event date, time and time zone for each important development.",
          "Describe what happened in neutral, factual language.",
          "Identify the source of the information, such as a bank alert, receipt or phone call.",
          "Record the action taken and the provider or person contacted.",
          "Add the case reference, response and any promised next step.",
          "Correct errors transparently by adding a dated note rather than silently altering the original entry."
        ]
      },
      {
        "type": "heading",
        "text": "Preserve original evidence"
      },
      {
        "type": "paragraph",
        "text": "Keep original receipts, bank alerts, emails, SMS messages, chat records and screenshots where possible. Do not edit the only copy, crop away relevant context or delete the original conversation. If you need to annotate or redact a copy, retain the original separately and clearly label the working copy. Record where each item came from and when it was collected."
      },
      {
        "type": "bullet-list",
        "title": "Evidence that may support a financial incident report",
        "items": [
          "Bank statements, transaction notifications and official payment receipts.",
          "Transaction references, session identifiers and merchant or terminal details.",
          "Original emails, invoices, messages and relevant message headers where available.",
          "Call logs and notes of conversations, including dates and the numbers used.",
          "Screenshots that show the relevant content and surrounding context.",
          "Provider complaint acknowledgements, case references and written responses.",
          "A dated list of protective actions, documents submitted and follow-up contacts."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Preserve first; annotate a separate copy",
        "body": "Keep original records unchanged where possible. If you need to highlight, crop or redact information for a particular recipient, work on a copy and retain the original securely."
      },
      {
        "type": "heading",
        "text": "Protect private information in evidence"
      },
      {
        "type": "paragraph",
        "text": "A statement, receipt or screenshot can expose sensitive financial and personal information. Share only the material needed by the verified institution or appropriate investigator, and use its secure submission channel. Redact passwords, PINs, OTPs, full card security codes, private keys and wallet recovery phrases. Do not publish full statements or identity documents on social media, and do not send authentication secrets to anyone claiming to investigate."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Evidence should not expose more than it proves",
        "body": "Keep original records secure and redact authentication secrets before sharing copies. A legitimate bank or investigator does not need your PIN, OTP, password or wallet recovery phrase."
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
        "text": "Track the complaint from first contact to resolution"
      },
      {
        "type": "paragraph",
        "text": "A complaint reference is the link between your incident record and the provider's case process. Record the reference exactly as supplied, the date and channel of submission, and any next steps or deadlines communicated. If you speak with a representative, note the date, time, department or identifier provided and a neutral summary of the advice. Ask for written confirmation when available."
      },
      {
        "type": "steps",
        "title": "Follow-up record",
        "items": [
          "Create a dated timeline of the event and every response action.",
          "Keep the bank or provider's complaint reference and the verified channel used.",
          "Record the documents submitted and retain proof of submission.",
          "Note the provider's stated response time, deadlines and any additional requirements.",
          "Follow up through the official case channel and refer to the existing case number.",
          "Ask for the documented complaint escalation route if the issue remains unresolved.",
          "Keep copies of formal complaints, acknowledgements and written decisions.",
          "Report new unauthorised activity immediately rather than waiting for the original case to close."
        ]
      },
      {
        "type": "heading",
        "text": "Follow up without weakening the evidence"
      },
      {
        "type": "paragraph",
        "text": "When you receive an update, add it to the timeline with its source and date. If the provider asks for more information, submit only what is requested through the verified channel and keep a copy. If you disagree with a response, explain the specific issue, attach relevant evidence and ask what review or escalation process applies. Avoid repeatedly opening unrelated cases for the same event if the provider has instructed you to use one existing reference."
      },
      {
        "type": "scenario",
        "title": "A complaint receives no clear update",
        "setting": "A trader in Port Harcourt reports an unauthorised transfer through the bank's official complaint channel.",
        "situation": "The trader receives a case reference but hears nothing further. A social-media account claiming to be a bank escalation officer offers to speed up the investigation in exchange for the transaction receipt and an OTP.",
        "evidence": [
          "The bank's original complaint reference is available.",
          "No verified update has been received through the bank's official channel.",
          "The social-media account contacted the trader unexpectedly.",
          "The account asks for an OTP and financial evidence through a private message."
        ],
        "decision": "How should the trader pursue the complaint?",
        "consequence": "Sharing an OTP could expose the account to further compromise and sending records to an impersonator could disclose sensitive information.",
        "response": "Do not reply with an OTP or sensitive documents. Preserve the suspicious message, return to the bank's verified complaint channel, quote the existing case reference and ask for a status update and the formal escalation route."
      },
      {
        "type": "heading",
        "text": "Escalate through the correct official route"
      },
      {
        "type": "paragraph",
        "text": "If the provider's response is delayed or unsatisfactory, follow its formal complaint process and consult current guidance from the relevant regulator or official authority. The correct escalation route and any applicable timelines depend on the institution and payment service. For a Nigerian bank complaint, retain the bank's reference and evidence that its internal complaint process was used, then verify the current escalation requirements directly with the relevant official regulator. Do not rely on old posts, informal agents or people promising guaranteed recovery."
      },
      {
        "type": "bullet-list",
        "title": "Before escalating a complaint",
        "items": [
          "Confirm the provider's official complaint process and any stated response timeline.",
          "Keep the original case reference and copies of the complaint and supporting records.",
          "Summarise what outcome you requested and what response you received.",
          "Identify the specific unresolved issue and attach relevant evidence.",
          "Check the current official regulator or authority guidance for eligibility and submission requirements.",
          "Keep the escalation reference and continue recording updates."
        ]
      },
      {
        "type": "scenario",
        "title": "A business prepares a formal escalation",
        "setting": "A small business in Ugep has reported a fraudulent supplier payment to its bank and completed the bank's requested complaint steps.",
        "situation": "The business receives a written response that does not address the transaction reference it supplied. The finance lead wants to escalate but has only scattered screenshots and no single timeline.",
        "evidence": [
          "The original complaint reference and bank response are available.",
          "The transaction receipt and supplier email are preserved.",
          "The bank's response does not address one material point.",
          "The business has not yet organised its supporting records."
        ],
        "decision": "What should the finance lead prepare before using the formal escalation route?",
        "consequence": "A disorganised submission may make the unresolved issue difficult to understand and delay review.",
        "response": "Prepare a factual timeline, attach the original complaint and response, identify the unanswered point, include relevant transaction and communication evidence, and verify the current official escalation requirements."
      },
      {
        "type": "heading",
        "text": "Store incident records securely"
      },
      {
        "type": "paragraph",
        "text": "Keep incident files in a secure location with access limited to people who need them. Use a clear folder structure and descriptive filenames that include dates and document types without exposing full account numbers. Maintain a separate list of case references and follow-up dates. For an organisation, follow its retention, access-control and privacy policies. Do not forward sensitive evidence to personal accounts or public groups for convenience."
      },
      {
        "type": "professional-insight",
        "title": "A chronology improves dispute handling",
        "body": "A structured record allows authorised reviewers to compare transaction, authorisation, settlement, merchant and notification times. Clear references reduce ambiguity when a case passes between teams or institutions. Consistent evidence handling also helps an organisation learn from the incident and improve payment controls."
      },
      {
        "type": "heading",
        "text": "Close the incident record responsibly"
      },
      {
        "type": "paragraph",
        "text": "Do not mark a case resolved merely because a provider has acknowledged the complaint. Record the final written outcome, any reversal or reimbursement actually received, remaining disputed items and any protective controls still required. If the matter remains open, record the next action and follow-up date. After resolution, review how the incident occurred and identify a practical control that could reduce the chance of recurrence."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Keep a factual timeline and follow the case",
        "body": "Preserve original evidence, record case references, protect sensitive information and escalate through the institution's documented process. Report new unauthorised activity immediately."
      },
      {
        "type": "practical-action",
        "title": "Create a complete financial incident case file",
        "items": [
          "Use a fictional unauthorised transfer or POS dispute and write a chronological incident timeline.",
          "Separate confirmed facts, information reported by others and details that remain unknown.",
          "List the transaction references, payment channel, amount, date and beneficiary or merchant details available.",
          "Create an evidence inventory showing each item's source, date collected and secure storage location.",
          "Explain how you would preserve original messages and receipts while making redacted copies for submission.",
          "Draft a follow-up entry containing the provider, official channel, complaint reference, response and next action.",
          "Write a short escalation summary identifying the unresolved issue and evidence that supports it.",
          "List the secrets and sensitive details that must never appear in the report.",
          "Define what evidence of an actual resolution would be recorded before closing the case."
        ]
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A09-M31-L06-Q01",
        "prompt": "What should a financial incident timeline include?",
        "options": [
          "Only the amount lost",
          "PIN and OTP",
          "Event times, transaction references, payment channel and case communications",
          "A guess about the suspect's identity"
        ],
        "correctOption": 2,
        "explanation": "A factual timeline helps institutions reconstruct the event."
      },
      {
        "id": "CT-A09-M31-L06-Q02",
        "prompt": "Why should original receipts and messages be preserved?",
        "options": [
          "They guarantee an automatic refund",
          "They replace the bank's case reference",
          "They should be edited before storage",
          "They may support investigation and dispute handling"
        ],
        "correctOption": 3,
        "explanation": "Original records help establish what was communicated and when."
      },
      {
        "id": "CT-A09-M31-L06-Q03",
        "prompt": "What should be redacted before sharing evidence?",
        "options": [
          "Authentication secrets such as PINs, OTPs and passwords",
          "The transaction date",
          "The transaction reference requested by the bank",
          "The merchant descriptor"
        ],
        "correctOption": 0,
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
