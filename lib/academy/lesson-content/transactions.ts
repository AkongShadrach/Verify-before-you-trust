import type { AcademyLessonContentRecord } from "./lesson-content";

export const TRANSACTION_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A07-M25-L01": {
  "lessonId": "CT-A07-M25-L01",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "A cryptocurrency transaction is an instruction submitted to a blockchain network to change the recorded state of assets or interact with a smart contract. Before trusting a payment or transfer claim, understand what the wallet requested, which network processed it and what the network actually recorded. A screenshot or notification may describe a transaction, but it is not the same as independently verified receipt."
    },
    {
      "type": "heading",
      "text": "Understand what a cryptocurrency transaction does"
    },
    {
      "type": "paragraph",
      "text": "A transaction may transfer a native cryptocurrency, move a token, interact with a smart contract, approve a contract to use tokens or perform another action supported by the blockchain. The transaction contains data that the network processes according to its protocol rules. The exact fields and processing steps differ between blockchains and transaction types."
    },
    {
      "type": "paragraph",
      "text": "A wallet is an interface for preparing and signing transactions. It does not itself create proof that a transfer has completed. The network processes the signed transaction, and a block explorer or other trusted network interface can help you inspect the result. A receiving business or individual should still confirm that the expected asset reached the intended address."
    },
    {
      "type": "heading",
      "text": "Understand the transaction lifecycle"
    },
    {
      "type": "steps",
      "title": "Typical stages of a transaction",
      "items": [
        "Preparation: the wallet constructs a transaction using the selected network, destination, asset, amount and other required data.",
        "Review and signing: the user reviews the requested action and authorises it with the relevant key or wallet approval mechanism.",
        "Broadcast: the signed transaction is submitted to the blockchain network, directly or through a connected service.",
        "Validation: network nodes or validators check the transaction against protocol rules and available account state.",
        "Pending or queued: the transaction may wait for processing, depending on network conditions and fee settings.",
        "Inclusion: the transaction may be included in a block or other network record.",
        "Confirmation and finality: the network provides evidence of inclusion and, according to its design, increasing confidence that the result will not be reversed.",
        "Application-level receipt: the receiving wallet, exchange or merchant recognises the expected asset and credits or records it according to its own rules."
      ]
    },
    {
      "type": "paragraph",
      "text": "Not every network uses the same confirmation model. Some networks use probabilistic finality, where additional blocks increase confidence; others use different consensus and finality mechanisms. Exchanges and merchants may also require their own number of confirmations or internal checks. Do not assume that one universal confirmation count applies to every asset and network."
    },
    {
      "type": "heading",
      "text": "Know the essential transaction details"
    },
    {
      "type": "bullet-list",
      "title": "Core transaction terms",
      "items": [
        "Sender: the account or address from which the transaction is initiated.",
        "Recipient: the destination address or smart contract specified by the transaction.",
        "Asset and amount: the native asset or token and quantity involved; token decimals can affect how displayed amounts are interpreted.",
        "Network: the blockchain on which the transaction is submitted. Similar-looking addresses may exist on different networks.",
        "Network fee: the fee paid or offered for processing the transaction, depending on the network design.",
        "Transaction status: an explorer or wallet's interpretation, such as pending, confirmed, failed or dropped.",
        "Transaction hash: a unique identifier used to locate a particular transaction on a blockchain.",
        "Block or inclusion reference: information showing where the transaction was recorded on the network.",
        "Confirmation or finality information: network-specific evidence about the transaction's inclusion and settlement confidence."
      ]
    },
    {
      "type": "heading",
      "text": "A transaction is not the same as a payment claim"
    },
    {
      "type": "paragraph",
      "text": "A screenshot, SMS, email, receipt image or sender's statement is not proof that a blockchain transfer succeeded. A screenshot can be edited, refer to a different transaction or show a transaction on the wrong network. A transfer may still be pending, may fail, may reach a different address or may involve a token that the recipient does not support. Verify the transaction on the correct network and confirm that the intended recipient received the expected asset."
    },
    {
      "type": "scenario",
      "title": "A customer shows a transfer screenshot",
      "setting": "A small electronics seller in Calabar is selling a phone accessory through an online marketplace.",
      "situation": "The buyer displays a wallet screenshot marked successful and asks to collect the item, but the seller's wallet balance has not changed. The buyer says network delays are normal and urges the seller to trust the screenshot.",
      "evidence": [
        "The screenshot can be edited or may refer to another transaction.",
        "The seller has not independently checked the transaction hash.",
        "The buyer may have selected a different network or token.",
        "The seller's wallet does not show the expected incoming amount.",
        "The buyer's urgency does not establish that payment has been received."
      ],
      "decision": "Should the seller release the item based only on the screenshot?",
      "consequence": "The seller may hand over goods without receiving the expected asset or may later discover that the transaction failed or went to another address.",
      "response": "Do not rely on the screenshot. Ask for the public transaction hash if appropriate, independently check it on the correct network and verify the recipient address, asset, amount and status. Confirm receipt in the seller's own wallet or merchant account before releasing the item."
    },
    {
      "type": "heading",
      "text": "Know what signing means"
    },
    {
      "type": "paragraph",
      "text": "Signing a transaction authorises the transaction data presented by the wallet, subject to the protocol and wallet implementation. It does not mean that the user has verified the website, recipient or smart contract as honest. Depending on the request, signing may transfer assets, interact with a contract or grant permissions that allow a contract to move tokens later."
    },
    {
      "type": "paragraph",
      "text": "Read the destination, amount, network, fee and any contract interaction. If the wallet presents an unfamiliar message, unlimited token allowance, unexpected network or unclear action, stop and investigate before signing. Never approve a transaction simply because a support agent, buyer or online guide tells you it is necessary."
    },
    {
      "type": "heading",
      "text": "Understand transaction status carefully"
    },
    {
      "type": "bullet-list",
      "title": "Common status descriptions",
      "items": [
        "Pending: the transaction has been submitted or observed but has not yet reached the relevant completion stage.",
        "Confirmed or included: the network has recorded the transaction in a block or equivalent structure; the meaning of confirmation depends on that network.",
        "Finalised: the network's consensus rules indicate that the transaction has reached its finality condition.",
        "Failed or reverted: the transaction was processed but the requested state change did not succeed; fees may still have been charged.",
        "Dropped or replaced: a transaction may no longer be active in the expected way, for example after being replaced or removed from a node's pending pool.",
        "Unknown: an explorer or wallet may not recognise the hash, network or transaction; check the network and source before drawing conclusions."
      ]
    },
    {
      "type": "paragraph",
      "text": "A status label from one wallet interface is not enough if the transaction is important. Check the hash on an appropriate explorer for the correct network, inspect the destination and value, and consider whether the receiving platform applies additional crediting or confirmation rules. A successful network transaction does not guarantee that an exchange, merchant or application will immediately display a balance."
    },
    {
      "type": "heading",
      "text": "Before you trust a transfer"
    },
    {
      "type": "steps",
      "title": "A practical verification sequence",
      "items": [
        "Identify the blockchain network involved and confirm that the receiving wallet or service supports it.",
        "Check the sender and recipient addresses; compare the destination with the address obtained from the intended recipient through a trusted channel.",
        "Confirm the asset and amount, including token units and decimals where relevant.",
        "Review the fee and the action being signed, including any contract interaction or token approval.",
        "After broadcast, obtain the transaction hash from the wallet or trusted service.",
        "Open an appropriate blockchain explorer independently and select the correct network.",
        "Verify that the hash, destination, asset, amount and status match the payment claim.",
        "Confirm that the receiving wallet or service records the expected asset before treating the payment as complete."
      ]
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "A screenshot or notification is not blockchain proof",
      "body": "Verify the actual transaction on the correct network. Do not release goods, mark an invoice paid or deliver a service based only on a sender's screenshot or message."
    },
    {
      "type": "heading",
      "text": "Understand common transaction mistakes"
    },
    {
      "type": "bullet-list",
      "title": "Errors that can lead to loss or confusion",
      "items": [
        "Wrong network: an asset is sent using a network the recipient does not support or monitor.",
        "Wrong address: a copied address is incorrect, substituted by malware or belongs to another recipient.",
        "Wrong asset: a token with a similar name or symbol is transferred instead of the intended asset.",
        "Wrong amount: token decimals, units or an input error lead to an unexpected quantity.",
        "Fee confusion: the user misunderstands the network fee or does not leave enough native asset for a required transaction.",
        "False completion: a pending or failed transaction is treated as settled because a screenshot says successful.",
        "Unintended approval: the user signs a contract permission that grants more access than expected."
      ]
    },
    {
      "type": "professional-insight",
      "title": "Separate intent, broadcast, inclusion and settlement",
      "body": "A transaction can be correctly signed but sent to the wrong destination. It can be broadcast but remain pending, be included but not yet satisfy an application's finality policy, or succeed on-chain without the receiving service crediting the user. Analysts distinguish the user's intent, the signed payload, network inclusion, consensus finality and application-level receipt."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Verify what the network recorded",
      "body": "Understand the requested action, inspect the transaction on the correct network and confirm that the expected asset reached the intended destination. Never treat a payment claim as proof by itself."
    },
    {
      "type": "practical-action",
      "title": "Practise verifying a transaction without sending funds",
      "text": "Use a trusted blockchain explorer and a publicly documented example transaction, or review a transaction hash from your own past activity. Identify the network, transaction status, sender, recipient, asset, amount and fee. Compare those details with the wallet's display. Do not connect your wallet, sign a message or send cryptocurrency as part of this exercise."
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M25-L01-Q01",
      "prompt": "What does a blockchain transaction generally represent?",
      "options": [
        "A change or instruction processed under a blockchain network's rules",
        "A screenshot sent by the sender",
        "A bank SMS alert",
        "A wallet's profile picture"
      ],
      "correctOption": 0,
      "explanation": "A transaction is an instruction processed by the network under its protocol rules, not merely a claim or screenshot."
    },
    {
      "id": "CT-A07-M25-L01-Q02",
      "prompt": "A buyer shows a successful transfer screenshot, but your wallet shows no receipt. What should you do?",
      "options": [
        "Release the goods immediately",
        "Verify the transaction hash, network, recipient, asset and amount independently",
        "Trust the buyer's explanation without checking",
        "Ask for the buyer's wallet password"
      ],
      "correctOption": 1,
      "explanation": "Check the transaction on the correct network and confirm that the expected asset reached your own receiving wallet or merchant account."
    },
    {
      "id": "CT-A07-M25-L01-Q03",
      "prompt": "What does signing a cryptocurrency transaction mean?",
      "options": [
        "You have verified the website's honesty",
        "You authorise the transaction data presented by the wallet",
        "The recipient is guaranteed to be trustworthy",
        "The transfer can always be reversed"
      ],
      "correctOption": 1,
      "explanation": "Signing authorises a specific transaction or requested action. It does not certify the counterparty, website or smart contract as safe."
    },
    {
      "id": "CT-A07-M25-L01-Q04",
      "prompt": "Which stages should be distinguished when checking a cryptocurrency transfer?",
      "options": [
        "Intent, broadcast, network inclusion and finality or application receipt",
        "Only screenshot creation and delivery",
        "Only the sender's message and profile",
        "Wallet colour, logo and token icon"
      ],
      "correctOption": 0,
      "explanation": "A transaction can be intended, broadcast, included and treated as final or credited by an application at different stages."
    }
  ]
},
  "CT-A07-M25-L02": {
  "lessonId": "CT-A07-M25-L02",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "A wallet address identifies a destination on a blockchain or account system. Sending assets to the wrong address, wrong network or wrong token contract can cause loss or difficult recovery. Learn to verify the complete destination instead of relying on a contact name, QR code or only the first and last few characters."
    },
    {
      "type": "heading",
      "text": "What a wallet address represents"
    },
    {
      "type": "paragraph",
      "text": "A wallet address is a public identifier that others can use to send assets or interact with an account on a supported network. It is commonly derived from cryptographic key material, although the exact design varies by blockchain. The address is not the private key and should not be treated as a password. Sharing a public receiving address is generally necessary to receive funds, but it can reveal transaction activity associated with that address."
    },
    {
      "type": "paragraph",
      "text": "A valid-looking address is not proof that it belongs to the person you intend to pay. It may be controlled by an unrelated person, an attacker or a smart contract. Address format checks can detect some errors, but they cannot establish the identity or honesty of the recipient."
    },
    {
      "type": "heading",
      "text": "Understand address formats and networks"
    },
    {
      "type": "paragraph",
      "text": "Address formats differ between blockchains. Some use hexadecimal strings, some use human-readable prefixes, and some include checksums or network-specific encoding. The same or similar address text may be usable across more than one network in some ecosystems, while other networks use distinct formats. Never assume that an address is suitable for every network or asset."
    },
    {
      "type": "bullet-list",
      "title": "Details to verify before sending",
      "items": [
        "Recipient: confirm that the address belongs to the person, business or service you intend to pay.",
        "Full address: compare the entire destination against a trusted source, not just a few opening or closing characters.",
        "Network: select the exact blockchain network supported by both sender and recipient.",
        "Asset: confirm the native coin or token being sent, including the correct token contract where relevant.",
        "Address format: check that the destination is valid for the selected network and wallet.",
        "Memo, tag or destination field: some networks and services require an additional identifier for crediting deposits.",
        "Purpose: distinguish a normal receiving address from a contract address or an address supplied for a different operation."
      ]
    },
    {
      "type": "heading",
      "text": "Address validity is not identity verification"
    },
    {
      "type": "paragraph",
      "text": "A checksum or wallet validation feature can help identify certain typing errors. It cannot tell you whether an address belongs to your supplier, exchange account or friend. A scammer can provide a perfectly valid address. Verify the beneficiary through an independent channel, especially when a payment address is new or has changed."
    },
    {
      "type": "heading",
      "text": "Watch for address poisoning"
    },
    {
      "type": "paragraph",
      "text": "In an address-poisoning attack, an attacker may send a tiny transaction from an address designed to resemble one you have used before. The attacker hopes you will copy the lookalike address from recent activity and send a larger payment to it. Similarity may involve the first and last characters, while the middle of the address differs. Some attackers also exploit address books, fake payment requests or copied clipboard content."
    },
    {
      "type": "scenario",
      "title": "A copied address from transaction history",
      "setting": "A small business owner in Abuja regularly pays a supplier using a saved wallet address.",
      "situation": "A tiny incoming transfer appears in the wallet history. The sender address looks similar to the supplier's address, so the owner considers copying it for the next payment. The supplier has not announced any change.",
      "evidence": [
        "The recent address is not the supplier's previously verified record.",
        "Only a few characters appear familiar; the complete address has not been compared.",
        "An unsolicited small transfer may be designed to create misleading transaction history.",
        "The supplier has not confirmed a new payment destination."
      ],
      "decision": "Should the owner use the address because it appears in recent transactions?",
      "consequence": "The payment may go to an attacker-controlled address and may be unrecoverable.",
      "response": "Do not copy an address from an unfamiliar transaction. Retrieve the supplier's destination from a trusted record, compare the complete address and confirm any change through a separate trusted channel before sending."
    },
    {
      "type": "heading",
      "text": "Clipboard substitution and copied addresses"
    },
    {
      "type": "paragraph",
      "text": "Some malware monitors copied text and replaces a cryptocurrency address in the clipboard with an attacker-controlled address. This can happen after a user copies a legitimate destination from a message, document or address book. Before approving a transfer, inspect the address shown in the wallet and compare it with the independently verified destination. Do not assume that the clipboard still contains what you copied."
    },
    {
      "type": "heading",
      "text": "QR codes do not remove the need to verify"
    },
    {
      "type": "paragraph",
      "text": "A QR code can encode a wallet address or a payment request, but scanning it does not prove who created it. A malicious sticker, altered invoice or fake website may display a QR code that directs funds to the wrong destination. After scanning, inspect the address, network, asset and amount shown in your wallet. Treat unexpected payment details as a reason to stop."
    },
    {
      "type": "heading",
      "text": "Verify address changes safely"
    },
    {
      "type": "steps",
      "title": "A practical address-checking routine",
      "items": [
        "Confirm the asset and blockchain network requested by the recipient.",
        "Retrieve the destination from a trusted, previously verified record or an independently confirmed channel.",
        "Compare the complete address carefully; use checksum validation where the wallet supports it.",
        "If you copy and paste, inspect the final address displayed by the wallet before approving.",
        "If a QR code is used, inspect the address and payment details populated by the wallet.",
        "Treat new or changed payment addresses as high risk and confirm changes using a second channel, such as a known phone number or established contact method.",
        "Confirm that the recipient can receive the selected asset on that network and whether a memo or tag is required.",
        "For a significant transfer, consider a small test transfer only after verifying the destination and understanding the fees, timing and risks. A test transfer does not replace full verification."
      ]
    },
    {
      "type": "heading",
      "text": "What to do if you suspect an address error"
    },
    {
      "type": "paragraph",
      "text": "If you have not signed or sent the transaction, stop and correct the destination before proceeding. If the transaction has already been broadcast, check its status and preserve the transaction hash and relevant records. Contact the receiving platform or service through its official channel if applicable. Blockchain transfers are often difficult or impossible to reverse, and anyone promising guaranteed recovery in exchange for a fee or your recovery phrase may be running a second scam."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "A familiar-looking address can still be wrong",
      "body": "Address-poisoning and clipboard attacks exploit rushed visual checks. Do not copy a destination from unknown recent activity; verify the complete address against a trusted source."
    },
    {
      "type": "professional-insight",
      "title": "Address validation and beneficiary verification are different controls",
      "body": "Format and checksum validation can detect certain malformed addresses or transcription errors. They do not establish who controls an address. Beneficiary verification requires independent evidence, while network and asset checks ensure the destination is compatible with the intended transfer."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Verify the full destination and network",
      "body": "Confirm the intended recipient, complete address, network, asset and any required memo or tag before signing or sending."
    },
    {
      "type": "practical-action",
      "title": "Practise an address verification without sending funds",
      "text": "Open a trusted wallet's receive screen or a reputable public blockchain explorer and inspect a public example address. Identify its network and format, then practise comparing the full address with a separate trusted record. Do not send funds, connect a wallet to an unfamiliar site or reveal a private key or recovery phrase."
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M25-L02-Q01",
      "prompt": "What does a valid-looking wallet address establish?",
      "options": [
        "That it belongs to the intended recipient",
        "That it may fit an address format, but ownership still needs independent verification",
        "That transfers to it can always be reversed",
        "That it supports every blockchain network"
      ],
      "correctOption": 1,
      "explanation": "Address format validation does not identify who controls the address or prove that it belongs to the intended beneficiary."
    },
    {
      "id": "CT-A07-M25-L02-Q02",
      "prompt": "What is the central trick in an address-poisoning attack?",
      "options": [
        "Changing the blockchain's consensus rules",
        "Placing a lookalike address in transaction history to tempt a user to copy it",
        "Increasing the recipient's wallet balance",
        "Encrypting a user's recovery phrase"
      ],
      "correctOption": 1,
      "explanation": "The attacker creates a visually similar address and relies on the user copying it from recent activity without checking the complete destination."
    },
    {
      "id": "CT-A07-M25-L02-Q03",
      "prompt": "A supplier sends a new wallet address for an invoice. What is the safest response?",
      "options": [
        "Use it immediately because it came with the invoice",
        "Confirm the change through a separate trusted channel and verify the full address",
        "Copy the first similar address in recent activity",
        "Ask an unknown group member to select the correct address"
      ],
      "correctOption": 1,
      "explanation": "A payment destination change should be independently confirmed, and the complete address should be checked before a transfer is authorised."
    },
    {
      "id": "CT-A07-M25-L02-Q04",
      "prompt": "After scanning a QR code for a cryptocurrency payment, what should you inspect before approving?",
      "options": [
        "Only the QR code's colour and design",
        "The address, network, asset and payment details displayed by the wallet",
        "Only the name of the website that displayed it",
        "The number of people who shared the QR code"
      ],
      "correctOption": 1,
      "explanation": "A QR code can encode an attacker-controlled destination, so inspect the actual payment details populated in the wallet before signing."
    }
  ]
},
  "CT-A07-M25-L03": {
  "lessonId": "CT-A07-M25-L03",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "The amount displayed in a wallet is only one part of a transaction. Before sending, verify the asset, quantity, denomination, decimal precision, network fee and final amount the recipient is expected to receive. Small display differences can matter, especially when a wallet shows token units or a converted fiat estimate."
    },
    {
      "type": "heading",
      "text": "Identify the exact asset before checking its amount"
    },
    {
      "type": "paragraph",
      "text": "A token name or ticker symbol is not a unique identifier. Different projects can use the same or similar names and symbols, and fake tokens may imitate established assets. Confirm the asset using the correct blockchain network and a trusted identifier, such as the official token contract address published by the project or receiving service. Do not select a token merely because its logo or ticker looks familiar."
    },
    {
      "type": "paragraph",
      "text": "Also distinguish a blockchain's native asset from a token issued on that blockchain. They may have different symbols, contract details and fee requirements. A recipient may support one version of an asset but not another, even when their names appear similar."
    },
    {
      "type": "heading",
      "text": "Understand units and decimal precision"
    },
    {
      "type": "paragraph",
      "text": "Many tokens represent balances using a smallest base unit and a decimal setting. A wallet may display a human-readable quantity while the underlying transaction stores an integer number of base units. For example, a token configured with 6 decimals represents 1 whole token as 1,000,000 base units. A token configured with 18 decimals represents 1 whole token as 1,000,000,000,000,000,000 base units. These are examples of unit conversion, not universal settings for every token."
    },
    {
      "type": "paragraph",
      "text": "Wallet interfaces usually convert base units into a readable display. A wrong token selection, unexpected decimal setting, rounding or confusing unit label can make a transfer appear larger or smaller than intended. Review the quantity and denomination shown in the wallet before signing."
    },
    {
      "type": "heading",
      "text": "Amount details to check"
    },
    {
      "type": "bullet-list",
      "title": "A complete amount review",
      "items": [
        "Asset name and symbol, plus a trusted asset identifier or token contract where applicable.",
        "Correct blockchain network and recipient compatibility.",
        "Quantity being sent and quantity expected to arrive.",
        "Unit labels and decimal precision used to display the quantity.",
        "Whether the wallet rounds or truncates a displayed value.",
        "Network fee and whether it is paid in the native asset or another supported fee asset.",
        "Any exchange, withdrawal, merchant or service fee charged separately.",
        "The final total deducted from your balance and the amount the recipient should receive."
      ]
    },
    {
      "type": "heading",
      "text": "Distinguish transfer amount from fees"
    },
    {
      "type": "paragraph",
      "text": "The amount sent to a recipient and the network fee are separate values. Depending on the network and transaction type, the fee may be estimated, variable or paid in a native asset. Some wallets deduct the fee in addition to the transfer amount; other transaction designs or services may account for it differently. Never assume the fee is included or excluded without reading the transaction summary."
    },
    {
      "type": "paragraph",
      "text": "A centralised exchange or payment service may add a withdrawal, conversion or processing fee. That charge is not necessarily the blockchain network fee. Check the service's confirmation screen and fee schedule, and compare the expected recipient amount with the amount that will actually leave your account."
    },
    {
      "type": "scenario",
      "title": "A token transfer with the wrong quantity and network",
      "setting": "A trader in Lagos intends to pay a supplier an agreed amount of a stablecoin.",
      "situation": "The wallet displays a token with a familiar ticker, but its contract and network differ from the supplier's instructions. The displayed fiat estimate looks similar, and the wallet also shows a separate network fee.",
      "evidence": [
        "The ticker symbol alone does not uniquely identify the token.",
        "The selected network differs from the supplier's stated network.",
        "The recipient has not confirmed acceptance of this token contract.",
        "The displayed fiat estimate does not prove that the asset is the agreed one.",
        "The network fee is a separate cost that must be reviewed."
      ],
      "decision": "Should the trader send because the ticker and estimated value look correct?",
      "consequence": "The supplier may not receive the expected asset. The transfer may be difficult or impossible to recover, even if the token has a similar market value.",
      "response": "Cancel the transaction. Confirm the exact asset, official token identifier or contract, network, quantity and fee with the supplier through a trusted channel. Prepare a new transaction only after the details match."
    },
    {
      "type": "heading",
      "text": "Review the transaction summary before signing"
    },
    {
      "type": "steps",
      "title": "Amount verification sequence",
      "items": [
        "Confirm the exact asset and network selected in the wallet.",
        "Check the recipient's requested quantity and the wallet's displayed quantity.",
        "Review the unit label and decimal precision; investigate any unexpected rounding or conversion.",
        "Check whether the network fee is added to or deducted from the transfer amount.",
        "Review any exchange, withdrawal or service charge separately.",
        "Compare the final transaction summary with the original payment instruction.",
        "Stop if the wallet displays an unfamiliar token, unexpected fee or unexplained amount change.",
        "After sending, verify the asset and quantity recorded on-chain and the amount credited by the recipient service."
      ]
    },
    {
      "type": "heading",
      "text": "Understand fiat estimates and price movement"
    },
    {
      "type": "paragraph",
      "text": "A wallet may display an approximate value in naira, dollars or another currency. This estimate depends on a price source, market conditions and the conversion time. It may differ from the amount a recipient receives or the value available when a transaction settles. A fiat estimate is useful context, but it does not replace checking the exact token quantity and network."
    },
    {
      "type": "paragraph",
      "text": "For volatile assets, the market value can change between preparing a payment and the recipient receiving it. If a payment agreement is based on a fiat value, confirm the agreed pricing method, conversion time and required token quantity with the recipient. Avoid making assumptions from a rounded display."
    },
    {
      "type": "heading",
      "text": "Investigate amount discrepancies"
    },
    {
      "type": "paragraph",
      "text": "If a wallet display differs from an explorer or recipient record, compare the network, asset contract, raw transaction value, token decimals, transfer logs where relevant, fee fields and any service-side conversion. Check whether the receiving platform has credited the transaction or is waiting for its own processing requirements. Preserve the transaction hash and records rather than repeating a payment immediately."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "A matching ticker does not guarantee a matching asset",
      "body": "Different tokens can use the same or similar names and symbols. Verify the network and trusted token identifier or contract before sending."
    },
    {
      "type": "professional-insight",
      "title": "Check raw units when investigating discrepancies",
      "body": "Analysts compare token contract metadata, decimals, raw transaction values, fee fields and application display conversions. A user interface can round values or show fiat estimates that change with market prices; the on-chain quantity and asset identity remain essential evidence."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Verify the asset, quantity and total cost",
      "body": "Check the exact token, network, amount, decimals, recipient amount and fees before authorising the transfer."
    },
    {
      "type": "practical-action",
      "title": "Practise checking token units without sending funds",
      "text": "Use a reputable public blockchain explorer or trusted wallet documentation to inspect a token's stated decimal precision. Work out how many base units represent one whole token for a 6-decimal and an 18-decimal example. Then review a public transaction and identify the asset, quantity and fee. Do not connect a wallet, sign a transaction or send cryptocurrency for this exercise."
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M25-L03-Q01",
      "prompt": "Why is a token ticker symbol alone insufficient to identify an asset?",
      "options": [
        "Different tokens may use the same or similar symbols",
        "A ticker always proves the issuer's identity",
        "A ticker confirms the network fee",
        "A ticker makes transfers reversible"
      ],
      "correctOption": 0,
      "explanation": "Names and symbols are not necessarily unique. Verify the token's trusted identifier or contract on the intended network."
    },
    {
      "id": "CT-A07-M25-L03-Q02",
      "prompt": "A token has 6 decimal places. How many base units represent 1 whole token?",
      "options": [
        "100 base units",
        "10,000 base units",
        "1,000,000 base units",
        "1,000,000,000 base units"
      ],
      "correctOption": 2,
      "explanation": "Six decimal places means one whole token is represented by 10⁶, or 1,000,000, smallest base units."
    },
    {
      "id": "CT-A07-M25-L03-Q03",
      "prompt": "What is the safest response when a wallet shows a familiar ticker on a different network from the supplier's instructions?",
      "options": [
        "Send because the ticker matches",
        "Cancel and confirm the exact asset and network",
        "Increase the amount to compensate",
        "Ignore the network field"
      ],
      "correctOption": 1,
      "explanation": "The asset and network must match the recipient's supported destination. A similar ticker or fiat estimate is not enough."
    },
    {
      "id": "CT-A07-M25-L03-Q04",
      "prompt": "Which statement best describes the network fee in a cryptocurrency transfer?",
      "options": [
        "It is always the same as the amount sent to the recipient",
        "It is a separate processing cost whose asset and calculation depend on the network or transaction",
        "It is the wallet's recovery password",
        "It is the transaction hash displayed by an explorer"
      ],
      "correctOption": 1,
      "explanation": "The network fee is distinct from the recipient's transfer amount. Its calculation and fee asset depend on the network and transaction design."
    }
  ]
},
  "CT-A07-M25-L04": {
  "lessonId": "CT-A07-M25-L04",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Blockchain verification means checking transaction data against the correct network rather than relying on a sender's screenshot, wallet notification or verbal claim. A blockchain explorer can help you inspect a transaction, but you must select the correct network, identify the exact transaction and understand what its status actually means."
    },
    {
      "type": "heading",
      "text": "Understand how blockchain records are verified"
    },
    {
      "type": "paragraph",
      "text": "A blockchain is a distributed ledger maintained according to a network's consensus rules. Nodes or validators check transactions against protocol requirements, and accepted transactions are included in the network's records. Depending on the blockchain, transactions may be grouped into blocks or another data structure. The network's consensus mechanism determines how participants agree on the valid history."
    },
    {
      "type": "paragraph",
      "text": "A blockchain explorer is a search and display service that reads blockchain data and presents blocks, transactions, addresses, token transfers and other network information. Explorers are interfaces to network data; they are not the blockchain itself. A third-party explorer can experience outages, indexing delays, incomplete token labels or display errors. For important checks, use a reputable explorer reached through the network's official documentation or another independently trusted source."
    },
    {
      "type": "heading",
      "text": "Understand the transaction hash"
    },
    {
      "type": "paragraph",
      "text": "A transaction hash, sometimes called a transaction ID, is an identifier derived from the transaction data using the network's hashing method. It allows a user or analyst to locate a transaction record on the relevant network. A hash is not a password, proof of the recipient's identity or a guarantee that the transaction succeeded. A hash from one network may not identify the same transaction on another network."
    },
    {
      "type": "paragraph",
      "text": "Treat a transaction hash as public transaction information. Sharing it may reveal addresses, amounts and activity associated with the transaction. It is generally not equivalent to sharing a private key or recovery phrase, but consider privacy before posting it publicly."
    },
    {
      "type": "heading",
      "text": "What to inspect in an explorer"
    },
    {
      "type": "bullet-list",
      "title": "Transaction verification fields",
      "items": [
        "Network: confirm that the explorer corresponds to the exact chain used by the sender.",
        "Transaction hash: search for the exact identifier rather than a similar-looking record.",
        "Status: distinguish pending, included, confirmed, failed or other network-specific states.",
        "From and to: compare sender and recipient addresses with the intended transfer.",
        "Asset identity: confirm the native asset or token contract, not just a ticker symbol.",
        "Amount: compare the recorded quantity and token units with the agreed payment.",
        "Fee: review the network fee where the explorer exposes it.",
        "Block and timestamp: inspect inclusion details and relevant confirmation or finality indicators.",
        "Logs or events: for token and smart-contract transactions, inspect relevant execution results where appropriate.",
        "Application receipt: confirm that the receiving wallet, exchange or service credited the expected amount."
      ]
    },
    {
      "type": "heading",
      "text": "Understand confirmations and finality"
    },
    {
      "type": "paragraph",
      "text": "Networks differ in how they produce blocks, confirmations and finality. On some networks, additional blocks reduce the likelihood that a transaction will be reorganised; others use consensus mechanisms with explicit finality rules. A transaction may be included in a block without yet meeting the finality threshold expected by a particular service. There is no universal confirmation count that is safe for every network or every transaction value."
    },
    {
      "type": "paragraph",
      "text": "Exchanges, payment providers and merchants may apply their own deposit thresholds, risk checks and processing times. These requirements are service policies, not universal blockchain rules. Check the receiving service's official deposit instructions for the exact asset and network. Do not rely on a confirmation count copied from advice about a different blockchain."
    },
    {
      "type": "scenario",
      "title": "A deposit is visible but not credited",
      "setting": "A user in Ugep sends a digital asset to an exchange deposit address.",
      "situation": "A block explorer shows the transaction included, but the exchange account still displays a pending deposit. The user considers sending the same amount again because the seller is asking for payment confirmation.",
      "evidence": [
        "The transaction is visible on the correct network.",
        "The exchange may require additional confirmations or indexing time.",
        "The exchange may support a different network or asset contract than the one used.",
        "The receiving platform's deposit rules determine when it credits the account.",
        "A second transfer could create a duplicate payment without resolving the first transaction."
      ],
      "decision": "Should the user submit another transfer immediately?",
      "consequence": "A duplicate payment may be sent unnecessarily, or the second transfer may repeat the same network or asset mismatch.",
      "response": "Do not send again until the first transfer is understood. Check the exchange's official deposit instructions, network support and confirmation requirements. If the stated processing period has passed, contact support through the genuine official route and provide the transaction hash and relevant details without disclosing wallet secrets."
    },
    {
      "type": "heading",
      "text": "Verify using a trusted explorer"
    },
    {
      "type": "steps",
      "title": "Independent transaction verification",
      "items": [
        "Identify the network from the wallet or original payment instruction.",
        "Reach an explorer through the network's official documentation or another independently trusted source; avoid sponsored lookalike links and unsolicited support links.",
        "Select the correct network and search the exact transaction hash.",
        "Check whether the record is pending, included, failed or finalised according to that network's terminology.",
        "Compare the sender and recipient addresses with the intended transfer.",
        "Verify the asset identity, token contract where relevant, amount and fee.",
        "Review block inclusion, timestamp and network-specific confirmation or finality information.",
        "For smart-contract or token transfers, inspect the relevant execution result or transfer event when available and when you understand the data.",
        "Compare the explorer result with the recipient wallet or service's deposit requirements.",
        "If the result is unclear, preserve the hash and records, then contact the provider through its official support route instead of repeating the payment."
      ]
    },
    {
      "type": "heading",
      "text": "Distinguish network success from service credit"
    },
    {
      "type": "paragraph",
      "text": "A transaction can succeed on-chain while an exchange or merchant account still shows a pending deposit. The service may need additional confirmations, indexing, compliance checks or manual review. A transfer can also be recorded on a network that the receiving service does not support. In those cases, the explorer's record and the service's internal crediting status answer different questions."
    },
    {
      "type": "paragraph",
      "text": "Do not assume that a service has received usable funds just because an explorer displays a successful transaction. Confirm that the exact destination, asset and network match the service's instructions, and use its official support process if the deposit is not credited within the stated timeframe."
    },
    {
      "type": "heading",
      "text": "Avoid explorer-related scams"
    },
    {
      "type": "bullet-list",
      "title": "Warning signs",
      "items": [
        "A stranger sends a link to a fake explorer that imitates a trusted service.",
        "A website asks for your recovery phrase or private key to display a transaction.",
        "A support agent asks you to connect a wallet and sign an unexplained message to release a deposit.",
        "A screenshot is presented instead of a verifiable transaction hash.",
        "A search result uses a different network from the one involved in the transfer.",
        "A website promises to reverse or recover a completed transfer after an upfront fee."
      ]
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "An explorer result does not automatically mean the recipient has been credited",
      "body": "The transaction may be pending, included but awaiting confirmations, sent to the wrong address or network, or unsupported by the receiving service. Verify the complete context."
    },
    {
      "type": "professional-insight",
      "title": "Explorer data needs network and execution context",
      "body": "Analysts verify the chain, transaction hash, execution status, receipt or event logs, token contract and block finality model. They also account for explorer indexing delays and distinguish network-level success from an exchange's internal crediting process."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Verify the correct network and the full transaction record",
      "body": "Check the exact hash, recipient, asset, amount and network-specific status. Then confirm receipt with the destination service."
    },
    {
      "type": "practical-action",
      "title": "Practise transaction verification without connecting a wallet",
      "text": "Use a reputable public blockchain explorer and a publicly documented example transaction. Identify its network, hash, sender, recipient, asset, amount, status and block information. Compare what the explorer says with the meaning of pending, included and finalised on that network. Do not connect a wallet, sign a message, enter a recovery phrase or send funds."
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M25-L04-Q01",
      "prompt": "What is a blockchain explorer?",
      "options": [
        "A service that searches and displays blockchain data",
        "A wallet recovery phrase",
        "A bank payment guarantee",
        "A tool that reverses completed transactions"
      ],
      "correctOption": 0,
      "explanation": "An explorer provides an interface for inspecting network records such as transactions, blocks and addresses; it is not the blockchain itself."
    },
    {
      "id": "CT-A07-M25-L04-Q02",
      "prompt": "Why is there no universal safe confirmation count for every cryptocurrency transfer?",
      "options": [
        "All networks use identical block times",
        "Networks and receiving services use different confirmation and finality requirements",
        "Confirmations are only decorative labels",
        "A transaction hash determines the recipient's identity"
      ],
      "correctOption": 1,
      "explanation": "Consensus and finality mechanisms vary between networks, and exchanges or services may set their own deposit thresholds."
    },
    {
      "id": "CT-A07-M25-L04-Q03",
      "prompt": "A transaction is visible on the correct explorer, but an exchange has not credited it. What should you do first?",
      "options": [
        "Send the same amount again immediately",
        "Check the exchange's official network support and confirmation requirements",
        "Share your recovery phrase with support",
        "Assume the transaction has been reversed"
      ],
      "correctOption": 1,
      "explanation": "The exchange may require more confirmations or processing time. Understand the first transfer and follow the service's official deposit guidance before considering another payment."
    },
    {
      "id": "CT-A07-M25-L04-Q04",
      "prompt": "Which set of details provides the strongest basic check that an explorer record matches an intended payment?",
      "options": [
        "The sender's display name and profile picture",
        "The exact hash, correct network, recipient, asset, amount and status",
        "The token's current market price and logo",
        "The number of comments on a transaction screenshot"
      ],
      "correctOption": 1,
      "explanation": "The transaction must match the intended payment across its network, identifier, destination, asset, quantity and status."
    }
  ]
},
  "CT-A07-M25-L05": {
    "lessonId": "CT-A07-M25-L05",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A transaction hash, also called a transaction ID or TxID on some networks, is an identifier used to locate a transaction. It can help a recipient or support team inspect a transfer, but it does not by itself prove that the payment succeeded, reached the intended recipient or was credited by a service."
      },
      {
        "type": "heading",
        "text": "Understand what a transaction hash tells you"
      },
      {
        "type": "paragraph",
        "text": "A transaction hash is commonly calculated from transaction data using a cryptographic hash function, although exact formats and transaction models vary by chain. It is useful for locating a transaction on the relevant network. The hash is not a password or a recovery phrase, but sharing it publicly can reveal transaction activity associated with addresses."
      },
      {
        "type": "bullet-list",
        "title": "A hash can help you",
        "items": [
          "Find the transaction record on a compatible explorer.",
          "Inspect status and block inclusion information.",
          "Review sender and recipient addresses.",
          "Check asset transfers, amounts and fees where the network exposes them.",
          "Provide a precise reference to a wallet provider or exchange when reporting a transaction issue."
        ]
      },
      {
        "type": "heading",
        "text": "A hash is not a payment receipt by itself"
      },
      {
        "type": "paragraph",
        "text": "A valid-looking hash may refer to a failed transaction, a pending transaction or a transfer on a different network. A sender can also give you a hash belonging to another payment. Verify that the transaction matches the expected sender, recipient, asset, amount, network and purpose."
      },
      {
        "type": "scenario",
        "title": "A seller receives an unrelated hash",
        "setting": "A merchant in Calabar is waiting for a customer's payment.",
        "situation": "The customer sends a transaction hash and insists that the transfer is complete. The hash opens an explorer record for a smaller amount sent to a different address several days earlier.",
        "evidence": [
          "The hash resolves to a real transaction, but not the expected payment.",
          "The recipient address differs from the merchant's address.",
          "The amount is lower than the agreed price.",
          "The transaction timestamp does not match the current purchase."
        ],
        "decision": "Should the merchant accept the hash as proof because it opens in an explorer?",
        "consequence": "The merchant may release goods without receiving the payment.",
        "response": "Do not accept it. Explain which details do not match and verify the correct payment independently. Keep the order pending until the expected asset reaches the correct destination."
      },
      {
        "type": "heading",
        "text": "Share transaction references carefully"
      },
      {
        "type": "paragraph",
        "text": "A public transaction hash is generally not sufficient to spend assets, unlike a private key or recovery phrase. However, transaction data may expose balances, counterparties and financial activity. Share a hash only with the recipient, provider or support team that needs it, and avoid posting more wallet information than necessary."
      },
      {
        "type": "steps",
        "title": "Validate a transaction hash",
        "items": [
          "Obtain the hash from the wallet or the transaction source, not only from a copied message.",
          "Identify the network on which the transaction was submitted.",
          "Open a trusted explorer for that network and search the exact hash.",
          "Compare the transaction timestamp and status with the claimed payment.",
          "Verify sender, recipient, asset, amount and fee details.",
          "Check whether the receiving service requires further confirmations or a separate deposit reference.",
          "Share the hash through the provider's genuine support process if investigation is needed."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A real hash can still be irrelevant to your payment",
        "body": "The transaction must match the intended recipient, amount, asset, network and timing. Do not treat the existence of a hash as proof of the claim."
      },
      {
        "type": "professional-insight",
        "title": "Hashes provide traceability, not identity assurance",
        "body": "A transaction identifier enables precise lookup, but the analyst must still verify chain context, transaction outcome, relevant events and destination. Public blockchain data can support investigation, but address attribution requires additional evidence."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Check what the hash actually identifies",
        "body": "Use the correct network explorer and compare every transaction detail with the payment instruction."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M25-L05-Q01",
        "prompt": "What is a transaction hash primarily used for?",
        "options": [
          "Locating a specific transaction on a blockchain network",
          "Restoring a wallet",
          "Proving a person's legal identity",
          "Replacing a private key"
        ],
        "correctOption": 0,
        "explanation": "A hash is an identifier for locating transaction data."
      },
      {
        "id": "CT-A07-M25-L05-Q02",
        "prompt": "A hash opens a real transaction, but it shows a different recipient and amount. What does that mean?",
        "options": [
          "The payment is valid anyway",
          "The hash does not prove the expected payment; the details do not match",
          "The merchant must release the goods",
          "The transaction can be edited"
        ],
        "correctOption": 1,
        "explanation": "The transaction must match the intended payment details."
      },
      {
        "id": "CT-A07-M25-L05-Q03",
        "prompt": "Is a public transaction hash the same as a recovery phrase?",
        "options": [
          "Yes, both restore wallet access",
          "No; a hash locates transaction data, while a recovery phrase can restore wallet keys",
          "Yes, both authorise transfers",
          "No, a hash is always a private key"
        ],
        "correctOption": 1,
        "explanation": "Hashes and recovery phrases have different purposes and security properties."
      },
      {
        "id": "CT-A07-M25-L05-Q04",
        "prompt": "Why should transaction hashes be shared thoughtfully?",
        "options": [
          "They can reveal financial activity and address relationships",
          "They automatically transfer funds",
          "They reveal the recovery phrase",
          "They change the blockchain"
        ],
        "correctOption": 0,
        "explanation": "Public transaction data can expose activity even when it does not grant spending authority."
      }
    ]
  },
  "CT-A07-M25-L06": {
    "lessonId": "CT-A07-M25-L06",
    "version": "1.0",
    "estimatedMinutes": 15,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A suspicious or incorrect cryptocurrency transfer needs a calm, evidence-based response. The transaction may be pending, failed, sent to an incorrect address, submitted on an unsupported network or part of a scam. The right next step depends on the actual network status and the wallet or service involved."
      },
      {
        "type": "heading",
        "text": "Identify the type of problem"
      },
      {
        "type": "bullet-list",
        "title": "Common transaction problems",
        "items": [
          "Pending: the transaction has been broadcast but is not yet included or final under the network's rules.",
          "Failed or reverted: the network did not complete the intended state change, although a fee may still have been charged.",
          "Wrong recipient: the transaction was sent to an address other than the intended destination.",
          "Wrong network or asset: the transfer used a chain or token the receiving service does not support for that deposit.",
          "Unexpected amount or fee: the signed transaction differs from the intended payment or costs more than expected.",
          "Unauthorised transfer: someone else may have accessed the wallet or induced the user to sign a harmful transaction."
        ]
      },
      {
        "type": "heading",
        "text": "Do not make the problem worse"
      },
      {
        "type": "paragraph",
        "text": "Do not send another payment until the first transaction has been understood. Do not share recovery material with a person promising to reverse or recover the transfer. Avoid random recovery websites, unknown wallet tools and remote-access support. A confirmed blockchain transfer is generally difficult or impossible to reverse, although a receiving service may sometimes assist if it controls the destination."
      },
      {
        "type": "scenario",
        "title": "A transfer sent on an unsupported network",
        "setting": "A user in Abuja withdraws tokens from an exchange to a wallet.",
        "situation": "The user selects a network that the receiving wallet interface does not currently display, then assumes the funds are lost and searches social media for recovery assistance.",
        "evidence": [
          "The transaction is visible on a network explorer.",
          "The destination address may be controlled by the user's wallet on another supported chain or network context, but this must be verified carefully.",
          "The receiving wallet's supported networks and token display options matter.",
          "Unverified recovery agents are contacting the user."
        ],
        "decision": "Should the user share the recovery phrase with an agent who promises to make the funds appear?",
        "consequence": "The user may lose control of the wallet in addition to facing the original network issue.",
        "response": "Do not share the phrase. Preserve the transaction hash and network details, consult the wallet's official documentation and exchange support, and confirm whether the wallet can safely access the relevant network. Do not attempt unfamiliar recovery steps."
      },
      {
        "type": "heading",
        "text": "Respond according to the evidence"
      },
      {
        "type": "steps",
        "title": "A safe response sequence",
        "items": [
          "Stop further transfers and do not approve unfamiliar transaction requests.",
          "Record the transaction hash, network, sender, recipient, asset, amount, fee and timestamp.",
          "Check the exact transaction on a trusted explorer for the correct network.",
          "If the transaction is pending, consult network- and wallet-specific guidance; do not assume it can be cancelled or replaced.",
          "If the transaction failed, inspect the failure reason and determine whether a fee was charged.",
          "If the destination or network is wrong, contact the receiving wallet or service through official support and provide only necessary public transaction details.",
          "If the transfer was unauthorised, treat the wallet and connected accounts as potentially compromised; secure them from a trusted device and consider moving remaining assets to a new wallet with new recovery material.",
          "Review token approvals and connected applications through trusted wallet interfaces, revoking suspicious permissions where supported.",
          "Preserve messages, websites, screenshots, wallet addresses and transaction records for reporting.",
          "Report suspected fraud to the wallet provider, exchange, platform and appropriate authorities."
        ]
      },
      {
        "type": "heading",
        "text": "Understand recovery limits"
      },
      {
        "type": "paragraph",
        "text": "A transaction cannot normally be edited after it has been confirmed on a public blockchain. Some pending transactions may have network-specific replacement or cancellation mechanisms, but these are not universal and require technical understanding. A receiving exchange or custodian may be able to investigate a deposit, but recovery is not guaranteed. Be wary of anyone demanding a fee, recovery phrase or private key to promise a reversal."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not trust guaranteed crypto recovery offers",
        "body": "Never pay an unsolicited recovery agent or disclose wallet secrets. Preserve evidence and contact the relevant provider through independently verified support channels."
      },
      {
        "type": "professional-insight",
        "title": "Classify before taking action",
        "body": "Incident handlers distinguish transaction failure, network mismatch, recipient error, malicious approval and key compromise. They preserve on-chain evidence and use chain-specific procedures. A response that is appropriate for a pending transaction may be unsafe for a confirmed unauthorised transfer."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify, contain and report",
        "body": "Understand the transaction status first. Stop further loss, protect the wallet, preserve evidence and use verified support channels."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M25-L06-Q01",
        "prompt": "What should you do before sending a second payment after a delayed transfer?",
        "options": [
          "Understand and verify the first transaction",
          "Send twice to be safe",
          "Share the recovery phrase with support",
          "Delete the transaction record"
        ],
        "correctOption": 0,
        "explanation": "Investigate the original transaction before risking a duplicate payment."
      },
      {
        "id": "CT-A07-M25-L06-Q02",
        "prompt": "A confirmed transfer went to the wrong address. What is generally true?",
        "options": [
          "It can always be edited",
          "It is generally difficult or impossible to reverse, though a receiving service may sometimes assist",
          "The sender can erase it from the blockchain",
          "A transaction hash reverses it"
        ],
        "correctOption": 1,
        "explanation": "Confirmed public blockchain transactions are generally difficult or impossible to reverse."
      },
      {
        "id": "CT-A07-M25-L06-Q03",
        "prompt": "A recovery agent promises to reverse a transfer if you pay and share your phrase. What should you do?",
        "options": [
          "Pay and share it",
          "Reject the offer and contact providers through verified support channels",
          "Send half the phrase",
          "Install remote access software"
        ],
        "correctOption": 1,
        "explanation": "Guaranteed recovery offers that demand money or secrets are common follow-on scams."
      },
      {
        "id": "CT-A07-M25-L06-Q04",
        "prompt": "What should be preserved when reporting a suspicious transfer?",
        "options": [
          "Transaction hash, network, addresses, amount, timestamp and relevant messages",
          "Only the wallet's colour theme",
          "Your recovery phrase",
          "Your password and OTP"
        ],
        "correctOption": 0,
        "explanation": "Public transaction details and communication evidence support investigation; never include wallet secrets."
      }
    ]
  }
};
