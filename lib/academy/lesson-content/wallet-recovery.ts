import type { AcademyLessonContentRecord } from "./lesson-content";

export const WALLET_RECOVERY_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A07-M24-L01": {
  "lessonId": "CT-A07-M24-L01",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "A cryptocurrency wallet is a tool for managing the keys and instructions used to interact with digital assets on a blockchain. Understanding what a wallet stores—and what it does not store—is the first step in protecting your assets. Your recovery phrase can restore control of a wallet, so it must be treated as a highly sensitive secret. Before receiving or buying digital assets, understand who controls the keys, how access is recovered and which actions you are being asked to approve."
    },
    {
      "type": "heading",
      "text": "Understand what a wallet does"
    },
    {
      "type": "paragraph",
      "text": "In most blockchain systems, coins and tokens are not stored as files inside a phone or computer. The blockchain records balances and transaction history associated with addresses. A wallet manages or accesses cryptographic keys that allow a user to view information and authorise transactions. The wallet application provides an interface to those keys and the relevant blockchain network."
    },
    {
      "type": "paragraph",
      "text": "A wallet may be a mobile application, desktop program, browser extension, hardware device or service provided by a company. The appearance of the interface does not tell you who controls the keys. Two applications that both display a balance may have very different custody, recovery and security arrangements. Understand the model before transferring funds or relying on the service."
    },
    {
      "type": "heading",
      "text": "Know the important wallet terms"
    },
    {
      "type": "bullet-list",
      "title": "Core concepts",
      "items": [
        "Public address: an identifier used to receive assets. It can generally be shared, although sharing it may reveal transaction history and activity.",
        "Private key: secret cryptographic material that authorises control over an account or address. It must remain private.",
        "Recovery phrase: a human-readable sequence of words from which wallet keys can be restored, according to the wallet's design and derivation standard.",
        "Wallet application: software or a device interface that helps manage keys, addresses, networks and transactions.",
        "Seed or key derivation: a process by which wallet software derives one or more keys from protected recovery material.",
        "Blockchain: the distributed ledger where the relevant asset balances and transactions are recorded."
      ]
    },
    {
      "type": "heading",
      "text": "Understand custodial and self-custody wallets"
    },
    {
      "type": "paragraph",
      "text": "With a self-custody wallet, you control the recovery material or signing keys and are responsible for protecting them. The provider of the wallet software may not be able to restore access if you lose the recovery phrase and every usable device. You must also verify transactions because the wallet cannot decide whether a recipient or contract is honest."
    },
    {
      "type": "paragraph",
      "text": "With a custodial wallet, a provider controls the keys on the customer's behalf. You generally access the service through an account, password and additional authentication. The provider may offer account recovery, but access, withdrawals and recovery depend on its policies, security and applicable requirements. Custody does not remove the need to verify the provider or protect account credentials."
    },
    {
      "type": "bullet-list",
      "title": "Compare the responsibilities",
      "items": [
        "Self-custody: you hold the signing authority and must protect recovery material, devices and transaction approvals.",
        "Custodial service: the provider holds or manages keys, while you protect account access and rely on the provider's operational controls and recovery process.",
        "Some services use hybrid arrangements; read their documentation to understand who can sign transactions and who can restore access.",
        "Neither model guarantees asset value, reversibility of transactions or protection from every scam."
      ]
    },
    {
      "type": "heading",
      "text": "Understand what a recovery phrase can do"
    },
    {
      "type": "paragraph",
      "text": "A recovery phrase is not simply a password or a customer reference number. In many wallet designs, it can be used to regenerate the cryptographic keys associated with the wallet. Someone who obtains a valid phrase may be able to restore the wallet on another compatible device and control the assets or accounts it protects. A device PIN or application password may lock one installation, but it does not necessarily protect a recovery phrase that has been disclosed."
    },
    {
      "type": "paragraph",
      "text": "Some wallet systems use additional recovery settings, passphrases or account-specific derivation choices. A phrase alone may not restore the exact same accounts if the wallet uses a different network, derivation path or additional secret. Follow the wallet's official recovery documentation, and never experiment by entering your phrase into an unfamiliar website or application."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Your recovery phrase can transfer control",
      "body": "Anyone who obtains a valid recovery phrase may be able to restore the wallet elsewhere. Do not send it through chat, email, forms, screenshots, cloud notes or support conversations."
    },
    {
      "type": "heading",
      "text": "Choose and verify a wallet carefully"
    },
    {
      "type": "steps",
      "title": "Before installing or funding a wallet",
      "items": [
        "Identify the wallet's official website and verify the application publisher or hardware-device source independently.",
        "Be cautious of sponsored search results, unsolicited links, fake support pages and lookalike app names.",
        "Read the wallet's documentation to understand whether it is custodial or self-custody and how recovery works.",
        "Check which blockchain networks and assets the wallet supports; a displayed token name does not prove that an asset is genuine.",
        "Understand any fees, custody terms, withdrawal restrictions and recovery requirements before depositing assets.",
        "Create the wallet only through its genuine application or device setup process, not through a link sent by an unknown person.",
        "Do not fund the wallet until you understand how to protect access and safely recover it."
      ]
    },
    {
      "type": "heading",
      "text": "Protect the device and the recovery material"
    },
    {
      "type": "paragraph",
      "text": "A strong screen lock, device updates and reputable security protections reduce the risk of unauthorised access to the wallet application. They do not protect a recovery phrase that has been copied, photographed or disclosed. Keep recovery material private and use an offline storage method appropriate to your circumstances and recovery needs. Avoid storing an unencrypted phrase in screenshots, messaging applications, email drafts, cloud drives or ordinary notes."
    },
    {
      "type": "paragraph",
      "text": "Consider physical risks as well as online threats. A paper backup can be damaged by water, fire or fading; a stored backup can be found by another person. More durable storage may introduce its own risks if it is poorly labelled, hidden in an inaccessible place or exposed to theft. Choose a method you can recover from safely, restrict access to it and make sure trusted continuity arrangements do not reveal the phrase to unauthorised people."
    },
    {
      "type": "heading",
      "text": "Understand what a wallet can and cannot guarantee"
    },
    {
      "type": "paragraph",
      "text": "A wallet interface can display balances, request signatures and broadcast transactions, but it cannot guarantee that a recipient is honest, a token is valuable or a smart contract is safe. A transaction signed by the user may be irreversible or difficult to reverse. Some approvals grant a contract permission to move certain tokens, potentially beyond one immediate transaction. Read the requested action and understand its scope before approving."
    },
    {
      "type": "scenario",
      "title": "A new wallet on a replacement phone",
      "setting": "A student in Calabar replaces a damaged phone and wants to restore a self-custody wallet.",
      "situation": "A person in a cryptocurrency group offers to help restore the wallet and asks the student to send the recovery words privately. The helper claims that this is the normal way to verify ownership.",
      "evidence": [
        "The recovery phrase can restore wallet control on another compatible device.",
        "The helper is not an independently verified wallet provider or authorised support channel.",
        "A legitimate recovery process should not require disclosure of the phrase to a stranger.",
        "The student's urgency to regain access may make the request seem reasonable."
      ],
      "decision": "Should the student send the phrase to receive assistance?",
      "consequence": "The recipient may restore the wallet on another device and transfer its assets without the student's permission. A device lock on the original phone would not prevent use of a phrase that has been disclosed.",
      "response": "Do not share the phrase. Use the wallet's official documentation and verified application, and enter recovery material only into the genuine wallet recovery flow on a trusted device. If the phrase has already been disclosed, treat the wallet as compromised and seek trusted incident-response guidance."
    },
    {
      "type": "heading",
      "text": "Establish safe wallet foundations"
    },
    {
      "type": "steps",
      "title": "A practical protection checklist",
      "items": [
        "Choose a wallet through its independently verified official website or a verified app-store publisher.",
        "Understand whether the service is custodial or self-custody and who controls the keys.",
        "Protect the device with a strong screen lock, current security updates and appropriate security protections.",
        "Keep recovery material private and offline using a storage method you can maintain and recover safely.",
        "Never share recovery words, private keys, passwords, PINs or one-time codes with a person claiming to provide support.",
        "Verify the network, recipient address, asset, amount and requested action before signing a transaction.",
        "Review wallet connections and token approvals using the genuine wallet interface and revoke permissions you no longer need where supported.",
        "Maintain a recovery plan that does not depend on one fragile device or one untrusted helper."
      ]
    },
    {
      "type": "heading",
      "text": "Recognise common wallet-support impersonation"
    },
    {
      "type": "paragraph",
      "text": "Scammers may pose as wallet developers, exchange staff, community moderators, blockchain investigators or recovery specialists. They may contact users after seeing a public complaint about a lost transaction or a wallet problem. They can claim to synchronise a wallet, validate a balance, migrate an account or recover lost funds. Treat unsolicited help with caution, verify support channels independently and never disclose the recovery phrase or private key."
    },
    {
      "type": "professional-insight",
      "title": "Wallet security is key management and transaction control",
      "body": "Security reviews distinguish custody, key generation and storage, signing authority, device security, network configuration and transaction intent. A secure device does not protect a phrase that has already been disclosed, and a well-protected phrase does not make a malicious transaction safe to sign. Assess the complete lifecycle: creation, backup, use, recovery and incident response."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Understand your wallet before funding it",
      "body": "Know who controls the keys, how recovery works and which actions require your signature. Protect the recovery phrase as a secret capable of restoring wallet control."
    },
    {
      "type": "practical-action",
      "title": "Identify your wallet's custody and recovery model",
      "items": ["Using the wallet's official documentation—not a link from a message—identify whether your wallet is custodial or self-custody, who controls the keys and what the official recovery process requires. Do not reveal, photograph, copy or enter your recovery phrase during this exercise. If you do not use a wallet, compare the documented models of two reputable wallet services without creating or funding an account."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M24-L01-Q01",
      "prompt": "Where are cryptocurrency balances generally recorded in a self-custody wallet system?",
      "options": [
        "Only inside the phone's wallet application",
        "On the relevant blockchain, associated with addresses",
        "Inside the recovery phrase document",
        "On the phone's SIM card"
      ],
      "correctOption": 1,
      "explanation": "The blockchain records asset state and transactions. The wallet manages keys and provides an interface to interact with that network."
    },
    {
      "id": "CT-A07-M24-L01-Q02",
      "prompt": "What is the defining responsibility in a self-custody wallet?",
      "options": [
        "The wallet provider always controls the signing keys",
        "The user is responsible for controlling and protecting the key or recovery material",
        "The user never needs a recovery plan",
        "The wallet guarantees that transactions can be reversed"
      ],
      "correctOption": 1,
      "explanation": "In self-custody, the user controls the signing authority and must protect the keys and recovery material."
    },
    {
      "id": "CT-A07-M24-L01-Q03",
      "prompt": "Why should you never send a recovery phrase to a group helper?",
      "options": [
        "It is the same thing as a public receiving address",
        "It may allow the recipient to restore and control the wallet",
        "It only identifies the phone model",
        "It is required for every ordinary transfer"
      ],
      "correctOption": 1,
      "explanation": "A valid recovery phrase can allow someone to regenerate wallet keys on another device and gain control of the assets."
    },
    {
      "id": "CT-A07-M24-L01-Q04",
      "prompt": "What should you verify before signing a cryptocurrency transaction?",
      "options": [
        "Only the wallet's colour theme and display settings",
        "The network, recipient, asset, amount and requested action",
        "Only the sender's profile photo",
        "The phone battery percentage"
      ],
      "correctOption": 1,
      "explanation": "A signature authorises an action. Check the network, destination, asset, amount and permissions or contract action before approval."
    }
  ]
},
  "CT-A07-M24-L02": {
  "lessonId": "CT-A07-M24-L02",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "A wallet recovery phrase—also called a seed phrase or mnemonic phrase in many wallet systems—is a sequence of words used to restore wallet access. It is not an ordinary password, public address or customer-support reference. In compatible wallet systems, someone who obtains the phrase may be able to recreate key material and take control of the assets. Understanding how recovery phrases work helps you protect both confidentiality and future access."
    },
    {
      "type": "heading",
      "text": "Understand what a recovery phrase represents"
    },
    {
      "type": "paragraph",
      "text": "Many wallets use a standardised process to convert random data, known as entropy, into a sequence of words. Wallet software can use that sequence as input to derive cryptographic keys and accounts. The phrase is therefore a human-readable backup of highly sensitive cryptographic material, not a list of coins or a record of transaction history."
    },
    {
      "type": "paragraph",
      "text": "The exact wallet design matters. Wallets may differ in supported phrase standards, word counts, derivation paths, account structures, networks and optional passphrase features. A phrase may restore accounts in compatible software, but a different wallet may initially display different or no accounts until the correct network, account type or derivation settings are selected. Use the wallet's official documentation rather than guessing or entering the phrase into an unfamiliar recovery site."
    },
    {
      "type": "bullet-list",
      "title": "What a recovery phrase is—and is not",
      "items": [
        "It is sensitive recovery material that can restore wallet access in compatible wallet software.",
        "It is not a public receiving address and should never be posted publicly.",
        "It is not safe to share with a wallet developer, moderator, friend, investigator or support agent.",
        "It is not protected merely because it is stored in a password-protected chat, email account or cloud note.",
        "It does not prove that a website, token, support agent or transaction is legitimate.",
        "It is not a transaction password that should be typed whenever you send or receive funds."
      ]
    },
    {
      "type": "heading",
      "text": "Understand how the phrase relates to keys and accounts"
    },
    {
      "type": "paragraph",
      "text": "A recovery phrase can act as the root input for deriving one or more private keys, depending on the wallet's design. Those keys are used to authorise transactions for associated blockchain accounts. A single phrase may therefore protect multiple accounts or addresses across supported networks. Disclosing it can expose more than the one balance currently visible on the wallet's home screen."
    },
    {
      "type": "paragraph",
      "text": "A public address is designed to receive assets and can usually be shared. A private key and recovery phrase are different: they provide signing or recovery authority and must remain secret. Never confuse a receiving address or transaction ID with recovery material, and never assume that a phrase is safe to share because a helper says they only need to check one account."
    },
    {
      "type": "heading",
      "text": "Recovery phrase versus an optional wallet passphrase"
    },
    {
      "type": "paragraph",
      "text": "Some wallet standards and applications support an additional passphrase that changes the keys derived from the recovery phrase. This is sometimes informally called a '25th word', but it is not simply another word required by every wallet. If this feature is enabled, the recovery phrase and the exact additional passphrase may both be needed to restore the intended wallet. A mistyped or forgotten passphrase can lead to a different wallet rather than an obvious error."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Do not experiment with advanced recovery settings",
      "body": "An optional passphrase is not universal. Do not enable it, change it or rely on it unless you understand the wallet's documented recovery process and can preserve the exact information securely."
    },
    {
      "type": "heading",
      "text": "Recognise how recovery phrases are exposed"
    },
    {
      "type": "bullet-list",
      "title": "Common exposure routes",
      "items": [
        "Fake support: an impersonator asks you to paste the phrase into chat or a support form.",
        "Phishing pages: a cloned wallet website displays a fake synchronisation or validation screen that requests the words.",
        "Malicious applications: a counterfeit or compromised application captures information entered during setup or recovery.",
        "Screenshots and recordings: images may synchronise to cloud accounts, backups or other devices without your awareness.",
        "Clipboard and notes: copied text, keyboard tools, browser extensions or ordinary notes may expose sensitive material.",
        "Physical access: another person may read a written backup, photograph it or take it from its storage location.",
        "Remote-access pressure: a scammer persuades you to share your screen or install software while opening wallet recovery information."
      ]
    },
    {
      "type": "scenario",
      "title": "A screenshot requested by a support agent",
      "setting": "A wallet user in Lagos contacts a social media account claiming to be official wallet support.",
      "situation": "The account asks for a screenshot of the recovery words to diagnose a synchronisation problem. It uses the wallet logo and warns that the user's account may be suspended if the request is ignored.",
      "evidence": [
        "The support contact began through social media rather than a verified support route.",
        "The request asks for the complete recovery phrase, not a public address or transaction reference.",
        "A screenshot can be copied, backed up, forwarded or accessed from another signed-in device.",
        "A logo and urgent warning do not establish that the account is genuine."
      ],
      "decision": "Should the user send the screenshot if the account has the wallet logo?",
      "consequence": "The phrase may be captured and used to restore the wallet on another device. The scammer may transfer assets or expose other accounts derived from the same phrase.",
      "response": "Do not send it. Stop the conversation, preserve relevant evidence without capturing or sharing the phrase, and contact support using the wallet's independently verified official website or in-app help route. Never expose the phrase during troubleshooting."
    },
    {
      "type": "heading",
      "text": "Protect the phrase during creation and recovery"
    },
    {
      "type": "steps",
      "title": "Safe handling principles",
      "items": [
        "Create or view the phrase only during the genuine wallet setup process on a trusted device.",
        "Follow the wallet's official instructions and confirm that you are using the correct application or hardware device.",
        "Keep the phrase away from screenshots, screen recordings, clipboard history, messaging apps, email and ordinary notes.",
        "Never type it into a website, online form, search engine, chat or public recovery tool.",
        "Do not disclose it to support staff, moderators, friends or people offering to recover funds.",
        "Use a secure offline backup method and protect it from theft, fire, water and accidental disposal.",
        "Limit physical access to the backup and consider how legitimate continuity or inheritance arrangements can work without revealing it to unauthorised people.",
        "Understand the wallet's recovery process before relying on the backup; use official documentation and a safe, low-risk procedure where appropriate."
      ]
    },
    {
      "type": "heading",
      "text": "Balance confidentiality with recoverability"
    },
    {
      "type": "paragraph",
      "text": "A backup must remain secret, but it must also remain available when the original phone, computer or hardware wallet is lost or damaged. A paper backup may be affected by water, fire, fading or theft. A digital copy may be exposed through cloud synchronisation, malware or a compromised account. More durable physical storage can reduce some environmental risks but may create new risks if it is poorly secured or impossible to access when needed."
    },
    {
      "type": "paragraph",
      "text": "Choose a method that fits your threat environment, technical confidence and recovery needs. Keep the backup in a controlled location, protect it from unauthorised access and avoid unnecessary copies. If you create more than one backup, each copy becomes another location that must be secured. Do not label a storage container in a way that advertises what sensitive material it contains."
    },
    {
      "type": "callout",
      "tone": "principle",
      "title": "A backup must be both secret and usable",
      "body": "A phrase exposed to an attacker is unsafe. A phrase destroyed, lost or made inaccessible may also leave you unable to restore the wallet. Plan for confidentiality, durability and legitimate recovery together."
    },
    {
      "type": "heading",
      "text": "What to do if a phrase may have been exposed"
    },
    {
      "type": "steps",
      "title": "Treat possible disclosure seriously",
      "items": [
        "Do not enter the phrase again or send it to anyone claiming to investigate the exposure.",
        "If you still control the wallet and have reason to believe the phrase was copied, use a trusted device and wallet-specific official guidance to move assets to a newly generated, secure wallet.",
        "Create the replacement wallet through its genuine application or device setup process and protect its new recovery material separately.",
        "Check all relevant accounts, networks and assets associated with the exposed phrase; do not assume only the visible account is affected.",
        "Review connected applications and token approvals, while recognising that revoking an approval does not make an exposed recovery phrase safe again.",
        "Preserve scam messages, URLs, transaction IDs and timestamps without including the recovery phrase in the evidence.",
        "If funds have moved, contact the relevant exchange or platform through verified channels promptly; blockchain transfers are often difficult or impossible to reverse."
      ]
    },
    {
      "type": "professional-insight",
      "title": "Recovery security is a lifecycle control",
      "body": "A mature key-management process covers generation, backup, access control, storage, recovery, rotation or replacement after exposure, and incident evidence. Confidentiality without availability can cause permanent loss; availability without confidentiality can enable theft. The process must address both."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Keep recovery words private and recoverable",
      "body": "Treat the phrase as secret key material. Protect it from digital exposure, unauthorised physical access and loss. Follow wallet-specific recovery guidance, and never disclose it to a support contact."
    },
    {
      "type": "practical-action",
      "title": "Review your recovery-phrase safety plan",
      "items": ["Without opening or revealing your recovery phrase, review the official documentation for your wallet. Identify where its recovery process is explained, whether it supports an optional passphrase, and what offline backup method you can maintain safely. Check that you have not stored the phrase in screenshots, chat messages, email or ordinary cloud notes. Do not test recovery by entering the phrase into an unfamiliar website or sharing it with another person."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M24-L02-Q01",
      "prompt": "What is the main purpose of a wallet recovery phrase?",
      "options": [
        "To display the wallet's public market price",
        "To restore wallet access and derive key material in compatible wallet software",
        "To confirm a bank transfer from a mobile phone",
        "To identify the SIM card used during registration"
      ],
      "correctOption": 1,
      "explanation": "A recovery phrase is sensitive wallet recovery material used by compatible software to derive keys; it is not a public identifier or payment confirmation."
    },
    {
      "id": "CT-A07-M24-L02-Q02",
      "prompt": "A support agent asks for a screenshot of your recovery phrase. What is the safest response?",
      "options": [
        "Send it if the account uses the wallet's logo",
        "Refuse and contact support through an independently verified official route",
        "Send only some of the words so the agent can identify the wallet",
        "Post it in a private group with trusted members"
      ],
      "correctOption": 1,
      "explanation": "A recovery phrase should never be disclosed to support staff. Verify the support route independently and keep the phrase secret."
    },
    {
      "id": "CT-A07-M24-L02-Q03",
      "prompt": "What does an optional wallet passphrase sometimes called a '25th word' do in supported wallet designs?",
      "options": [
        "It is a universal extra word required by every wallet",
        "It changes the key material derived when used with the recovery phrase",
        "It is a public transaction identifier displayed on the blockchain",
        "It replaces the need to protect the recovery phrase"
      ],
      "correctOption": 1,
      "explanation": "In supported designs, an additional passphrase changes the derived wallet. It is not universal, and losing or mistyping it can prevent restoration of the intended accounts."
    },
    {
      "id": "CT-A07-M24-L02-Q04",
      "prompt": "Which backup approach best balances protection and future recovery?",
      "options": [
        "A screenshot saved in a cloud photo album",
        "A message containing the words sent to yourself",
        "A carefully protected offline backup with a recovery plan you understand",
        "A post saved in a private wallet-support group"
      ],
      "correctOption": 2,
      "explanation": "A protected offline backup reduces common online exposure risks, while a clear recovery plan helps ensure the backup remains usable when needed."
    }
  ]
},
  "CT-A07-M24-L03": {
  "lessonId": "CT-A07-M24-L03",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Recovery phrase theft is often achieved through deception rather than advanced cryptography. Attackers impersonate wallet support, build fake claim pages, distribute malicious applications, exploit exposed devices or pressure users into revealing their words. A valid phrase may allow an attacker to restore the wallet elsewhere and control assets associated with it. Learning the attack patterns helps you recognise the request before disclosure occurs."
    },
    {
      "type": "heading",
      "text": "Understand why recovery phrases are targeted"
    },
    {
      "type": "paragraph",
      "text": "A recovery phrase can provide access to the cryptographic keys used by a wallet. Unlike a password reset for an ordinary website, disclosure may allow an attacker to create a separate wallet installation and act independently of the victim's device. Changing an application password or deleting a suspicious message does not make an exposed phrase secret again."
    },
    {
      "type": "paragraph",
      "text": "Attackers often target people when they are worried, excited or confused: after a failed transfer, a wallet update, an account migration announcement, a new token launch or a public request for technical help. They may monitor public groups and contact users privately, using details from the conversation to make their approach seem credible."
    },
    {
      "type": "heading",
      "text": "Common recovery phrase theft techniques"
    },
    {
      "type": "bullet-list",
      "title": "How attackers try to obtain recovery material",
      "items": [
        "Fake support: an impostor claims to fix a wallet, verify an account, reverse a transaction or recover missing assets.",
        "Phishing websites: cloned wallet pages request recovery words under the guise of synchronisation, migration, validation or security checks.",
        "Fake airdrops and giveaways: a reward claim asks users to enter a phrase or approve a deceptive wallet connection.",
        "Malicious applications and browser extensions: software imitates a genuine wallet or captures sensitive information entered by the user.",
        "Impersonated community moderators: attackers contact users privately after seeing a help request in a public group.",
        "Remote-access manipulation: a caller persuades a user to install remote-control software or share a screen while opening wallet settings.",
        "Fake technical tools: websites claim to check wallet health, validate a phrase or scan a transaction but collect the recovery words."
      ]
    },
    {
      "type": "heading",
      "text": "Recognise the psychology behind the attack"
    },
    {
      "type": "paragraph",
      "text": "Scammers commonly combine authority, urgency, fear, curiosity and reward. They may claim that funds are frozen, a wallet will expire, a migration is incomplete, a security incident requires immediate action or a limited reward will disappear. A countdown, official-looking badge, familiar logo or technical vocabulary does not prove that the request is genuine."
    },
    {
      "type": "bullet-list",
      "title": "Pressure tactics to notice",
      "items": [
        "Urgency: a short deadline is used to prevent you from checking independently.",
        "Fear: the message threatens suspension, loss of funds or permanent account closure.",
        "Authority: the sender claims to be a developer, administrator, exchange employee or security investigator.",
        "Reward: a bonus, airdrop or investment opportunity is offered in exchange for a quick action.",
        "Isolation: the sender tells you not to contact official support or discuss the request with anyone else.",
        "Blame or shame: the attacker makes you feel responsible for a technical problem and pushes you to comply."
      ]
    },
    {
      "type": "scenario",
      "title": "A fake wallet migration notice",
      "setting": "A Pi and cryptocurrency community member in Cross River sees a post announcing an urgent wallet migration.",
      "situation": "A linked page uses familiar branding and says the wallet will be suspended unless the user enters the recovery phrase before midnight. A person claiming to be a moderator sends a private message offering to guide the process.",
      "evidence": [
        "The notice is shared by an unverified account and the destination domain has not been independently confirmed.",
        "The page asks for the recovery phrase rather than directing users to an independently verified official application.",
        "The moderator initiated an unsolicited private conversation.",
        "The deadline and threat of suspension are designed to discourage independent verification."
      ],
      "decision": "Should the member enter the phrase to avoid losing access?",
      "consequence": "The attacker may restore the wallet and transfer assets. The deadline is a pressure tactic, not evidence that the migration is genuine.",
      "response": "Do not enter the phrase. Close the page, reach official project or wallet channels independently, compare the announcement with verified information and report the impersonation. Never use a recovery link supplied only by the suspicious message."
    },
    {
      "type": "heading",
      "text": "Inspect suspicious websites and applications safely"
    },
    {
      "type": "paragraph",
      "text": "Look carefully at the complete domain name, not just the logo, page design or words in the link. Attackers may use misspellings, extra words, misleading subdomains, lookalike characters or unrelated domain endings. A padlock or HTTPS connection only indicates an encrypted connection to that site; it does not prove that the site is genuine or trustworthy."
    },
    {
      "type": "paragraph",
      "text": "Download wallet software only through independently verified official sources. Check the publisher and application details, and be cautious of sponsored search results, links in group chats and files sent by strangers. Do not install unknown APKs, browser extensions or remote-access tools to resolve a wallet problem."
    },
    {
      "type": "heading",
      "text": "Recognise suspicious requests"
    },
    {
      "type": "steps",
      "title": "Stop when you see these behaviours",
      "items": [
        "A person asks you to reveal, photograph or paste recovery words into a conversation.",
        "A website requests the phrase to claim a reward, verify identity, synchronise a wallet or unlock a balance.",
        "A stranger offers guaranteed recovery of funds in exchange for a phrase, private key or upfront payment.",
        "An application asks for recovery material outside the expected wallet restoration process you deliberately initiated.",
        "A caller asks you to install remote-access software or share your screen while opening wallet recovery information.",
        "A message says you must act immediately and must not contact official support independently.",
        "A supposed investigator asks you to move funds to a temporary or safe wallet they control."
      ]
    },
    {
      "type": "heading",
      "text": "Distinguish legitimate wallet recovery from a theft attempt"
    },
    {
      "type": "paragraph",
      "text": "A wallet may legitimately ask you to enter recovery material when you deliberately restore that wallet in its genuine application or trusted hardware-device workflow. The distinction is who initiated the process, whether the software is authentic and whether you are entering the phrase locally into the expected recovery flow. It is not the same as sending the phrase to another person, entering it into a link from a message or submitting it to a website claiming to validate ownership."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "A recovery phrase entered into a fake page may be compromised immediately",
      "body": "Do not assume that deleting browser history, changing a wallet app password or closing the tab removes the exposure. If you entered the phrase into an untrusted page or application, treat the wallet as compromised and follow a safe incident-response plan."
    },
    {
      "type": "heading",
      "text": "Respond when you suspect a theft attempt"
    },
    {
      "type": "steps",
      "title": "If you have not disclosed the phrase",
      "items": [
        "Stop interacting with the suspicious person, page or application.",
        "Do not click further links, download files or install remote-access tools.",
        "Reach the wallet or project through independently verified official channels.",
        "Report the fake account, domain or application to the relevant platform and wallet provider.",
        "Preserve evidence such as messages, URLs, account names and timestamps without copying the recovery phrase into the evidence.",
        "Warn affected contacts or community administrators through a trusted channel, without forwarding the malicious link as if it were safe."
      ]
    },
    {
      "type": "steps",
      "title": "If you already entered or shared the phrase",
      "items": [
        "Assume the phrase is exposed; do not use it again or send it to anyone offering to investigate.",
        "If you still control the assets, use a trusted device and official wallet guidance to create a new wallet with newly generated recovery material.",
        "Move assets to the new wallet after carefully verifying its address and network; do not move funds to an address supplied by the suspected attacker.",
        "Check other accounts and networks derived from the exposed phrase, not only the account visible on the screen.",
        "Preserve transaction IDs, destination addresses, messages and timestamps. Do not publish the recovery phrase.",
        "Contact relevant exchanges or platforms through verified channels if funds have moved; provide transaction evidence and act promptly."
      ]
    },
    {
      "type": "paragraph",
      "text": "Blockchain transfers are often difficult or impossible to reverse. Be cautious of anyone who promises guaranteed recovery, asks for another payment to unlock funds or requests the new wallet's recovery phrase. Such follow-up approaches may be recovery scams targeting someone who has already suffered a loss."
    },
    {
      "type": "professional-insight",
      "title": "The attack surface includes people, devices and interfaces",
      "body": "An investigation should consider the initial message, impersonated identity, domain, application source, permissions, remote-access tools and subsequent transaction history. Preserve evidence without exposing additional secrets, isolate compromised devices where appropriate and use independently verified channels for incident response."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Urgency is not proof of authority",
      "body": "No giveaway, support agent, migration notice or recovery specialist should persuade you to disclose recovery words. Verify announcements independently and keep control of your wallet recovery process."
    },
    {
      "type": "practical-action",
      "title": "Practise identifying a recovery-phrase theft attempt",
      "items": ["Review a suspicious wallet-support or migration message without clicking its links. Identify the sender, domain, requested action, urgency tactic and any request for secret information. Decide how you would verify the announcement through an independently reached official channel. Do not enter, copy or share any real recovery phrase during this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M24-L03-Q01",
      "prompt": "Which behaviour is a common social-engineering method for stealing a wallet recovery phrase?",
      "options": [
        "A fake support agent asks the user to disclose the phrase",
        "A public receiving address is used to accept a transfer",
        "A blockchain explorer displays a confirmed transaction",
        "A device screen lock is enabled"
      ],
      "correctOption": 0,
      "explanation": "Impersonated support is used to persuade victims to reveal recovery material that can restore wallet control."
    },
    {
      "id": "CT-A07-M24-L03-Q02",
      "prompt": "A migration page threatens wallet suspension unless you enter your recovery phrase tonight. What is the safest response?",
      "options": [
        "Enter the phrase before the deadline",
        "Stop and verify the announcement through independently reached official channels",
        "Send the phrase to the moderator who shared the notice",
        "Install the browser extension linked on the page"
      ],
      "correctOption": 1,
      "explanation": "A deadline and threat do not establish legitimacy. Independently verify the announcement and never enter a phrase into an untrusted page."
    },
    {
      "id": "CT-A07-M24-L03-Q03",
      "prompt": "In which situation may entering a recovery phrase be an expected part of wallet use?",
      "options": [
        "An unknown caller requests it during troubleshooting",
        "You deliberately restore your wallet inside its genuine application",
        "A social media moderator asks you to prove ownership",
        "An unsolicited prize page requests it"
      ],
      "correctOption": 1,
      "explanation": "A genuine, user-initiated wallet restoration may require entering the phrase locally in the authentic wallet recovery flow."
    },
    {
      "id": "CT-A07-M24-L03-Q04",
      "prompt": "You entered your recovery phrase into a fake website. What should you do next?",
      "options": [
        "Only clear the browser history and continue using the same wallet",
        "Treat the wallet as compromised and follow a safe response plan",
        "Wait for the website operator to contact you",
        "Send the phrase to another helper for confirmation"
      ],
      "correctOption": 1,
      "explanation": "Closing the page or clearing history does not undo disclosure. The phrase must be treated as exposed, and assets should be secured using trusted wallet-specific guidance."
    }
  ]
},
  "CT-A07-M24-L04": {
  "lessonId": "CT-A07-M24-L04",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Secure recovery-phrase storage protects against both digital theft and physical loss. The right method depends on the assets at risk, the environment, the people who may need legitimate recovery access and the consequences of losing the backup. The goal is to keep the phrase confidential while ensuring that you—or an authorised successor under a carefully planned arrangement—can recover it when needed."
    },
    {
      "type": "heading",
      "text": "Start with a realistic threat assessment"
    },
    {
      "type": "paragraph",
      "text": "Before choosing a storage method, consider who might try to access the phrase, where it could be exposed and what could destroy or make it inaccessible. Think about theft, unauthorised visitors, fire, flooding, humidity, device compromise, cloud-account compromise and accidental disposal. Also consider whether you may need access during travel, illness or an emergency."
    },
    {
      "type": "bullet-list",
      "title": "Storage risks to consider",
      "items": [
        "Cloud notes and email may be exposed if the account is compromised or shared across devices.",
        "Screenshots and phone galleries can synchronise to other devices and services without the owner noticing.",
        "Paper can be lost, damaged by water or fire, fade or be seen by visitors.",
        "Physical storage can be stolen or accessed by someone who has a key, code or other access authority.",
        "Unnecessary duplicate backups create more places that must be protected.",
        "A backup known to nobody else may become inaccessible if the owner dies or becomes incapacitated.",
        "Poorly planned splitting or encryption can make recovery impossible if instructions or required components are lost."
      ]
    },
    {
      "type": "heading",
      "text": "Compare common storage approaches"
    },
    {
      "type": "bullet-list",
      "title": "Offline and digital options",
      "items": [
        "Paper backup: simple and offline, but vulnerable to water, fire, fading, theft and unauthorised viewing.",
        "Durable physical backup: materials such as metal may withstand some environmental damage, but still require secure storage and controlled access.",
        "Encrypted digital storage: can protect data when configured correctly, but introduces risks from weak passwords, malware, compromised devices, lost encryption keys and cloud synchronisation.",
        "Password managers: some can store sensitive notes securely, but their suitability depends on the provider, account protection, device security and the user's threat model. A normal note or photo gallery is not equivalent.",
        "Multiple backups: can improve resilience against loss, but every copy increases exposure and must be tracked and secured."
      ]
    },
    {
      "type": "paragraph",
      "text": "No material or product is automatically secure. A metal plate in an unlocked drawer can be less secure than a carefully controlled paper backup. A well-known storage product does not remove the need to verify its design, understand its limitations and protect the location where it is kept."
    },
    {
      "type": "scenario",
      "title": "A phrase stored in a phone gallery",
      "setting": "A small business owner in Abuja stores wallet recovery words in a screenshot for convenience.",
      "situation": "The phone gallery synchronises with a cloud account also used on a shared family computer. The owner later receives an unfamiliar login alert and realises the screenshot may have been backed up.",
      "evidence": [
        "The recovery phrase exists as an image on the phone.",
        "The gallery may synchronise copies beyond the phone.",
        "The cloud account is used on a shared device and may have other active sessions.",
        "An unfamiliar login alert may indicate that the cloud account has been accessed by someone else."
      ],
      "decision": "Is deleting the screenshot from the phone enough to make the phrase safe again?",
      "consequence": "A synced copy or backup may remain accessible, and the account itself may be compromised. Deleting one image does not reverse disclosure if another person has already copied it.",
      "response": "Treat the phrase as exposed if unauthorised access is plausible. From a trusted device, follow the wallet's official guidance to secure assets in a newly generated wallet where appropriate. Secure the cloud account, review active sessions and remove exposed copies where possible, but do not assume deletion makes a disclosed phrase secret again."
    },
    {
      "type": "heading",
      "text": "Build a recoverable offline backup"
    },
    {
      "type": "steps",
      "title": "Storage planning checklist",
      "items": [
        "Understand the wallet's exact recovery format and any optional passphrase feature before making a backup.",
        "Create or record the backup in a private environment, away from cameras, screen sharing and untrusted devices.",
        "Choose a durable offline medium suitable for the physical risks in your location.",
        "Store it in a controlled location protected from casual access, theft and environmental damage.",
        "Avoid unnecessary copies; know where every authorised copy is and who can access it.",
        "Use discreet labelling that does not advertise the presence of wallet recovery material.",
        "Consider a documented inheritance or emergency-access arrangement that does not expose the phrase to unnecessary people.",
        "Review the backup's physical condition and access arrangements periodically."
      ]
    },
    {
      "type": "heading",
      "text": "Protect access to the storage location"
    },
    {
      "type": "paragraph",
      "text": "Physical security matters even when the phrase is offline. Consider the people who can enter the room, open the cabinet or access the safe. Do not leave the backup visible during visitors' presence, routine cleaning, repairs or travel. If you use a safe or lockbox, understand who controls its keys or combination and how you would regain access if the mechanism fails."
    },
    {
      "type": "paragraph",
      "text": "For a household or small organisation, separate responsibilities carefully. A person who helps maintain a safe should not automatically receive access to the phrase itself. Where continuity is important, document a controlled process for authorised recovery and ensure the instructions do not accidentally reveal the secret to everyone who handles the document."
    },
    {
      "type": "heading",
      "text": "Understand advanced backup methods carefully"
    },
    {
      "type": "paragraph",
      "text": "Some wallet ecosystems support multisignature arrangements or standardised secret-sharing schemes. Multisignature designs can require approvals from more than one key, while secret-sharing schemes can divide recovery authority into defined parts. These approaches can reduce dependence on one secret or one person, but they introduce setup, coordination and recovery complexity. They are not interchangeable and are not supported by every wallet."
    },
    {
      "type": "paragraph",
      "text": "Do not improvise by dividing words into arbitrary groups, changing their order or using an unfamiliar online splitter. Such methods may make restoration impossible, create hidden single points of failure or expose enough information for an attacker. Use only well-documented, compatible mechanisms that you understand and can recover, and seek qualified guidance for substantial holdings."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Do not upload recovery words to test a backup",
      "body": "Never use an unknown website, online form, public recovery checker or messaging contact to validate a phrase. Test recovery only through the genuine wallet software and a controlled, low-risk process."
    },
    {
      "type": "heading",
      "text": "Test your recovery plan safely"
    },
    {
      "type": "paragraph",
      "text": "A backup is useful only if it can be restored when required. Read the wallet's official recovery instructions and understand which wallet version, network, account type and optional passphrase settings are relevant. A restored wallet may initially show a different account or no balance if the wrong network or derivation settings are selected; do not respond by entering the phrase into random tools."
    },
    {
      "type": "steps",
      "title": "A safer recovery-readiness review",
      "items": [
        "Locate the official recovery instructions through an independently verified wallet source.",
        "Confirm that you know the wallet type and any additional recovery settings you deliberately configured.",
        "Check that the backup is legible, complete and protected without exposing its contents to another person.",
        "Where appropriate, practise with a separate low-value test wallet or an official recovery procedure before relying on the backup for significant assets.",
        "Never conduct a recovery test on a public computer, shared device or website supplied by an unsolicited message.",
        "Record non-secret instructions for authorised recovery, and store those instructions separately from the secret where practical."
      ]
    },
    {
      "type": "professional-insight",
      "title": "Storage is a lifecycle, not a one-time decision",
      "body": "A robust key-management plan documents generation, access control, backup, physical protection, recovery testing, authorised continuity and response to suspected exposure. Confidentiality, durability and operational availability must be considered together. A backup that is exposed—or a backup that cannot be found or restored—does not provide reliable protection."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Protect confidentiality and recoverability together",
      "body": "Choose a durable, controlled backup method, minimise copies and maintain a recovery plan you understand. Never trade secrecy for convenience by storing recovery words in ordinary screenshots, chats or cloud notes."
    },
    {
      "type": "practical-action",
      "title": "Audit your recovery storage without revealing the phrase",
      "items": ["Review where your wallet recovery backup is kept, who can physically access it and what could damage or destroy it. Check whether any copy exists in screenshots, cloud notes, email or chat. Read the wallet's official recovery guidance and write down a non-secret plan for how you would locate and restore the backup. Do not photograph, copy, type or share the recovery phrase during this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M24-L04-Q01",
      "prompt": "What is a major risk of storing a recovery phrase as a phone screenshot?",
      "options": [
        "It may synchronise to cloud services or be exposed through the device",
        "It automatically expires after a day",
        "It changes the blockchain address",
        "It prevents every future wallet restoration"
      ],
      "correctOption": 0,
      "explanation": "Screenshots can be copied or synchronised to other devices and accounts, increasing exposure if any of those systems are compromised."
    },
    {
      "id": "CT-A07-M24-L04-Q02",
      "prompt": "What should a secure recovery backup plan balance?",
      "options": [
        "Confidentiality and recoverability",
        "Public sharing and convenience only",
        "The largest possible number of duplicate copies",
        "Storage with no plan for legitimate access"
      ],
      "correctOption": 0,
      "explanation": "The backup must remain secret from unauthorised people while remaining available to its legitimate owner when recovery is needed."
    },
    {
      "id": "CT-A07-M24-L04-Q03",
      "prompt": "How should a user assess whether a wallet recovery plan works?",
      "options": [
        "Paste the phrase into an unknown online checker",
        "Use genuine wallet software in a controlled, low-risk process",
        "Send the phrase to a moderator for confirmation",
        "Upload the phrase to a public cloud document"
      ],
      "correctOption": 1,
      "explanation": "A controlled process using authentic wallet software avoids disclosing recovery material to unknown third parties or untrusted websites."
    },
    {
      "id": "CT-A07-M24-L04-Q04",
      "prompt": "Why can arbitrary splitting of recovery words be dangerous?",
      "options": [
        "It can make restoration impossible and create false confidence",
        "It automatically encrypts every part",
        "It guarantees that no person can recover the wallet",
        "It removes the need to protect each stored part"
      ],
      "correctOption": 0,
      "explanation": "Improvised splitting is not a standard recovery method and can lose essential ordering or information. Use only documented, compatible schemes that you understand."
    }
  ]
},
  "CT-A07-M24-L05": {
  "lessonId": "CT-A07-M24-L05",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Fake wallet-support scams exploit the fact that people often seek help when a wallet appears stuck, a transaction is delayed, a balance is missing or a recovery process is confusing. Attackers imitate official teams and offer urgent assistance. Their objective may be to obtain a recovery phrase, private key, login code, remote access or an unauthorised transaction approval. A professional-looking profile is not proof of authority."
    },
    {
      "type": "heading",
      "text": "Recognise fake support channels"
    },
    {
      "type": "bullet-list",
      "title": "Common impersonation patterns",
      "items": [
        "An account sends a private message immediately after you post a wallet problem publicly.",
        "A support profile uses a copied logo, similar username, fake verification badge or recently created account.",
        "A caller claims to be a developer, validator, moderator, exchange employee or wallet security officer.",
        "A website advertises a recovery service and requests an upfront fee, recovery phrase or private key.",
        "A supposed helper asks you to install remote-access software, share your screen or hand over device control.",
        "A support agent sends a form requesting wallet secrets or asks you to sign an unfamiliar transaction.",
        "A person claims to have detected funds in your wallet and promises to unlock, reverse or retrieve them if you act quickly."
      ]
    },
    {
      "type": "paragraph",
      "text": "A genuine organisation may provide public documentation, ticketing, status updates or in-app support. Verify the channel through the organisation's official website or application reached independently. A social profile, group membership, badge, follower count or confident technical language does not independently prove authority. Scammers can copy public branding and use information from a user's posts to make a message sound personalised."
    },
    {
      "type": "heading",
      "text": "Understand why wallet users are targeted"
    },
    {
      "type": "paragraph",
      "text": "A delayed transfer, missing token, failed connection or unfamiliar network can make a user anxious. Scammers watch public communities for these moments and approach people with claims that they can validate a wallet, synchronise a balance or reverse a transaction. They may ask for a phrase first, or begin with harmless-looking questions before escalating to requests for secrets, payments or transaction approvals."
    },
    {
      "type": "scenario",
      "title": "A fake administrator contacts a user",
      "setting": "A wallet user in Port Harcourt asks a public community group why a token balance is not visible.",
      "situation": "A new account with an administrator-style name sends a private message, claims the wallet needs validation and provides a link requesting the recovery phrase. The account refers to the user's public post to appear knowledgeable.",
      "evidence": [
        "The user did not initiate a private support request.",
        "The account's identity and authority have not been verified independently.",
        "The link requests recovery material that should remain secret.",
        "The proposed validation process is not explained in official documentation.",
        "The account uses knowledge of a public complaint to create a false impression of trust."
      ],
      "decision": "Should the user follow the link because the account knows the user's wallet issue?",
      "consequence": "The page may steal the recovery phrase and allow the attacker to restore and control the wallet on another device.",
      "response": "Do not open the link or share secrets. Reach the wallet's official support route independently, report and block the impersonating account, and preserve the message and URL as evidence. If the phrase was entered, treat the wallet as compromised and follow a safe response plan."
    },
    {
      "type": "heading",
      "text": "Verify support safely"
    },
    {
      "type": "steps",
      "title": "A trusted support process",
      "items": [
        "Start from the wallet or project's official website, verified application or published documentation that you reach independently.",
        "Navigate to the support route yourself instead of relying on an unsolicited direct message, advertisement or search result.",
        "Check the exact domain and account identity; beware of lookalike usernames, copied profiles and misleading subdomains.",
        "Describe the issue without including recovery phrases, private keys, passwords, PINs or one-time codes.",
        "Share only the minimum non-secret diagnostic information needed to explain the issue.",
        "Do not install remote-access tools or share control of your device at a stranger's request.",
        "Do not sign transactions or approve token permissions you cannot understand and independently verify.",
        "Keep a record of the support ticket and report impersonation through the genuine organisation's reporting route."
      ]
    },
    {
      "type": "heading",
      "text": "Understand legitimate troubleshooting boundaries"
    },
    {
      "type": "paragraph",
      "text": "Support may ask for non-secret diagnostic details such as the wallet application version, device type, public transaction hash, public receiving address or a redacted error message. A public address and transaction hash can reveal activity and balances, so share them only when necessary and with a verified support channel. Never provide private keys or recovery phrases. A legitimate troubleshooting process should not require an agent to take custody of your wallet secrets."
    },
    {
      "type": "paragraph",
      "text": "Screenshots can help explain an error, but inspect them before sharing. Remove or obscure recovery words, QR codes that encode sensitive information, personal details, account identifiers, email addresses and unrelated notifications. Do not share a full screen recording if it might reveal wallet recovery settings, one-time codes or other private information."
    },
    {
      "type": "heading",
      "text": "Recognise dangerous requests beyond the recovery phrase"
    },
    {
      "type": "bullet-list",
      "title": "Stop if a supposed helper asks you to",
      "items": [
        "Provide a one-time password, authenticator code, wallet PIN or account password.",
        "Approve a transaction whose purpose, destination or permissions you do not understand.",
        "Connect your wallet to an unfamiliar website to prove ownership or unlock a balance.",
        "Install an APK, browser extension or remote-access tool from a message.",
        "Transfer assets to a temporary, validation, escrow or safe address controlled by the helper.",
        "Pay an unexpected recovery fee to release funds that the helper claims to have located.",
        "Keep the conversation secret or avoid contacting the organisation through its published official channel."
      ]
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "No support agent should need your recovery phrase or private key",
      "body": "Do not disclose wallet secrets, OTPs or PINs to anyone claiming to be support. Do not approve unfamiliar transactions, connect to unknown sites or transfer funds to an address supplied by an unsolicited helper."
    },
    {
      "type": "heading",
      "text": "Respond to a suspected support impersonation"
    },
    {
      "type": "steps",
      "title": "If you have not shared secrets",
      "items": [
        "Stop the conversation and do not click further links or download files.",
        "Reach the wallet provider or project through an independently verified support route.",
        "Report the account, message, website or application to the genuine platform and community administrators.",
        "Preserve the account handle, message, URL and timestamp without copying any wallet secrets into the evidence.",
        "Review whether you shared public information that could reveal more about your holdings or activity.",
        "Warn relevant community members through a trusted channel without presenting the malicious link as safe."
      ]
    },
    {
      "type": "steps",
      "title": "If you shared a phrase, code or approved an action",
      "items": [
        "Treat a disclosed recovery phrase or private key as compromised; do not reuse it or send it to another helper.",
        "If assets remain under your control, use a trusted device and official wallet guidance to secure them in a newly generated wallet where appropriate.",
        "If you disclosed an account password or one-time code, secure the associated account through its official recovery process and review active sessions.",
        "If you approved a suspicious token permission or transaction, inspect the wallet's activity and use trusted documentation to understand whether the permission can be revoked.",
        "Preserve transaction IDs, destination addresses, messages and timestamps. Do not publish the recovery phrase or private keys.",
        "Contact relevant exchanges or platforms through verified channels promptly if assets have moved; provide evidence and avoid paying anyone who promises guaranteed recovery."
      ]
    },
    {
      "type": "paragraph",
      "text": "A transaction approval can have effects beyond the screen that displayed it. Some approvals grant a smart contract permission to move tokens, while a signed transfer may be difficult or impossible to reverse. If you are unsure what you approved, stop further activity and seek help through independently verified channels. Never let the same suspected helper guide the investigation."
    },
    {
      "type": "professional-insight",
      "title": "Support impersonation is a social-engineering incident",
      "body": "Preserve the account handle, message, URL, timestamp, application source and any transaction request. Distinguish public diagnostic data from secrets that grant access or signing authority. Report through the genuine platform and community moderation route. Do not engage the suspected actor to investigate, threaten them or reveal further information."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "You choose the support channel",
      "body": "Reach support independently, share only necessary non-secret diagnostics and reject requests for wallet secrets, remote control, unexplained payments or unfamiliar transaction approvals."
    },
    {
      "type": "practical-action",
      "title": "Create a safe wallet-support routine",
      "items": ["Identify the official support route for your wallet using a source you reach independently. Write down the non-secret details you could safely prepare for a support request, such as the app version, device type and—only when necessary—a public transaction hash. Record the secrets you must never disclose. Do not contact an unverified support account or share real wallet credentials during this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M24-L05-Q01",
      "prompt": "A new account privately messages you after you post a wallet problem and asks for your recovery phrase. What is this most likely to be?",
      "options": [
        "A required wallet verification procedure",
        "A fake support or impersonation attempt",
        "A normal blockchain confirmation",
        "A routine public-address lookup"
      ],
      "correctOption": 1,
      "explanation": "Unsolicited private support that requests recovery material is a strong impersonation and social-engineering warning sign."
    },
    {
      "id": "CT-A07-M24-L05-Q02",
      "prompt": "How should you reach genuine wallet support?",
      "options": [
        "Use the link sent by an unknown direct message",
        "Navigate from the official website or application reached independently",
        "Call a random support number found in a group chat",
        "Ask the stranger who contacted you to verify their identity"
      ],
      "correctOption": 1,
      "explanation": "Independently reach the organisation's official support route instead of trusting an unsolicited contact or link."
    },
    {
      "id": "CT-A07-M24-L05-Q03",
      "prompt": "Which diagnostic detail may be shareable with verified support when necessary, unlike a private key?",
      "options": [
        "The wallet recovery phrase",
        "The private signing key",
        "A public transaction hash",
        "The wallet account password"
      ],
      "correctOption": 2,
      "explanation": "A transaction hash is public blockchain information that can help locate a transaction. It may still reveal activity, so share it only when necessary and with a verified channel."
    },
    {
      "id": "CT-A07-M24-L05-Q04",
      "prompt": "A support agent asks you to approve an unfamiliar transaction to verify wallet ownership. What should you do?",
      "options": [
        "Approve it immediately to complete verification",
        "Refuse and independently verify the request before taking any action",
        "Share your one-time code instead",
        "Install remote-access software so the agent can approve it"
      ],
      "correctOption": 1,
      "explanation": "A transaction signature can authorise transfers or permissions. Do not approve an action you cannot understand and independently verify."
    }
  ]
},
  "CT-A07-M24-L06": {
  "lessonId": "CT-A07-M24-L06",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "If a recovery phrase may have been exposed, act as though someone else could restore the wallet. The priority is to protect remaining assets, prevent further disclosure and preserve useful evidence. Moving assets can be time-sensitive, but rushing into an unfamiliar recovery tool, address or transaction can create another loss. A calm, ordered response helps you contain the incident without handing control to a second scammer."
    },
    {
      "type": "heading",
      "text": "Recognise possible recovery-phrase exposure"
    },
    {
      "type": "bullet-list",
      "title": "Treat the wallet as at risk if",
      "items": [
        "You typed the phrase into a website or form that was not the genuine wallet recovery flow.",
        "You sent the phrase through chat, email, a screenshot or a support conversation.",
        "An unknown person saw, photographed or copied the phrase.",
        "A suspicious application, browser extension or remote-access session may have captured it.",
        "A person claims to have restored the wallet or you see transactions you did not authorise.",
        "A device containing an unprotected digital copy of the phrase may have been accessed by someone else."
      ]
    },
    {
      "type": "paragraph",
      "text": "A wallet may show no immediate sign of theft even after a phrase is exposed. An attacker may restore the wallet on another device and wait before moving assets. Do not rely on an unchanged balance, an empty transaction history or the fact that the suspicious page has been closed as proof that the phrase remains secret."
    },
    {
      "type": "heading",
      "text": "Prioritise safety before taking action"
    },
    {
      "type": "paragraph",
      "text": "Do not continue using the suspicious website, application or remote-access session. Avoid entering the exposed phrase again, and do not send it to someone who claims to investigate. Use a trusted device and genuine wallet software reached independently. If you suspect the device itself is compromised, use a different trusted device for sensitive recovery steps and seek qualified assistance where necessary."
    },
    {
      "type": "scenario",
      "title": "A phrase entered into a fake migration form",
      "setting": "A user in Lagos realises that a website shared in a community group was fraudulent.",
      "situation": "The user entered the recovery phrase into the form but has not yet noticed an outgoing transaction. A person claiming to be a recovery specialist sends a message offering to secure the wallet for a fee.",
      "evidence": [
        "The phrase was disclosed to an unverified website.",
        "The wallet may be restored by another person even if the visible balance has not changed.",
        "The new recovery specialist contacted the user without being independently verified.",
        "The user may need to move remaining assets and secure related accounts."
      ],
      "decision": "Should the user wait until funds disappear before acting, or follow the stranger's instructions?",
      "consequence": "Waiting may give an attacker time to transfer assets, while following the stranger's instructions may expose the wallet to another scam.",
      "response": "Do not wait for a theft to appear and do not trust the unsolicited recovery specialist. Use a trusted device and genuine wallet software to assess the wallet. If the phrase is compromised, create a new wallet with a completely new recovery phrase and carefully transfer remaining assets after verifying the network, destination and fees."
    },
    {
      "type": "heading",
      "text": "Respond in a controlled sequence"
    },
    {
      "type": "steps",
      "title": "Immediate containment plan",
      "items": [
        "Stop communicating with the suspected scammer and do not disclose additional information.",
        "Stop using the suspected website, application, browser extension or remote-access session.",
        "Use a trusted, updated device and genuine wallet software reached independently.",
        "Create a new wallet with a completely new recovery phrase generated securely in authentic software; do not reuse the exposed phrase.",
        "Protect the new phrase with a secure offline backup before relying on the new wallet.",
        "Verify the new wallet address through the genuine wallet interface and, where practical, a trusted independent check.",
        "Check the correct blockchain network, asset, destination and transaction fees before transferring remaining assets; consider a small test transfer where appropriate and feasible.",
        "Review other accounts and addresses that may be derived from the exposed phrase, not only the currently visible account.",
        "Review connected applications and token approvals through trusted interfaces; revoke suspicious permissions where supported, while recognising that this does not make an exposed phrase safe again.",
        "Secure related email, exchange and social accounts if their credentials, devices or recovery methods may also have been exposed.",
        "Preserve messages, URLs, timestamps, transaction hashes and wallet addresses as evidence without including secret recovery material.",
        "Report the incident to the relevant wallet provider, exchange, platform and appropriate authorities through verified channels."
      ]
    },
    {
      "type": "heading",
      "text": "Understand asset transfers and transaction risks"
    },
    {
      "type": "paragraph",
      "text": "Moving assets from a compromised wallet to a newly generated wallet can reduce the attacker's opportunity to take remaining funds, but the process must be handled carefully. Confirm the receiving address and network, and beware of clipboard malware that replaces a copied address. Verify the first and last characters and use the wallet's trusted interface or another reliable check. Never send assets to an address supplied by the suspected attacker or an unsolicited recovery agent."
    },
    {
      "type": "paragraph",
      "text": "Different assets and networks may require different steps. Some tokens need a small amount of the network's native asset to pay transaction fees. A token approval may also remain active after a transfer. Follow the wallet and network's official documentation, and seek qualified assistance if you cannot confidently identify the assets, networks or permissions involved."
    },
    {
      "type": "heading",
      "text": "Preserve evidence without exposing more secrets"
    },
    {
      "type": "steps",
      "title": "Evidence to record",
      "items": [
        "Write down when and how the phrase may have been exposed, using a timeline.",
        "Save the suspicious message, sender handle, email address, website domain and relevant timestamps.",
        "Record public wallet addresses, transaction hashes, asset names, network names and amounts involved.",
        "Keep original communications where possible and note any application or extension installed during the incident.",
        "Do not include the recovery phrase, private keys, passwords, PINs or one-time codes in screenshots, reports or messages.",
        "Avoid revisiting malicious pages or altering the affected device unnecessarily; prioritise containment if assets remain at risk."
      ]
    },
    {
      "type": "heading",
      "text": "Understand the limits of recovery"
    },
    {
      "type": "paragraph",
      "text": "Blockchain transactions are generally difficult or impossible to reverse once confirmed. A wallet provider or exchange may be able to flag an address, secure an account or assist an investigation, but no support agent can guarantee that funds will be recovered. Contact relevant exchanges promptly through verified channels if stolen assets reach a service they operate, and provide transaction evidence without revealing wallet secrets."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Beware of recovery scams after the first incident",
      "body": "A second scam often follows the first. Do not share the new phrase, private key, OTP or PIN, pay an unexpected recovery fee, install remote-access software or move funds to an address supplied by someone promising guaranteed recovery."
    },
    {
      "type": "heading",
      "text": "Secure related accounts and prevent repeat exposure"
    },
    {
      "type": "paragraph",
      "text": "If the incident involved a compromised phone, computer, email account or cloud backup, address those risks too. Update the device, remove suspicious applications, review account sessions and change affected passwords from a trusted device. Enable appropriate multi-factor authentication for custodial exchange and email accounts. These measures support recovery, but they do not replace creating a new wallet when its recovery phrase has been exposed."
    },
    {
      "type": "professional-insight",
      "title": "Preserve evidence while prioritising containment",
      "body": "A structured incident response records the timeline, affected wallet addresses, transaction hashes, domains, application names and communication handles. Keep original evidence where possible and separate public diagnostic information from secrets that grant control. Do not delay urgent containment when assets remain at risk, but avoid destroying devices or records that may support a later investigation."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "An exposed phrase requires new recovery material",
      "body": "Treat the old phrase as permanently compromised. Create a fresh wallet with new recovery material, secure remaining assets carefully, protect related accounts and preserve evidence. Never reuse the exposed phrase."
    },
    {
      "type": "practical-action",
      "title": "Prepare a recovery-phrase exposure response plan",
      "items": ["Write a short incident checklist that identifies the trusted device you would use, the official wallet recovery documentation, how you would create a new wallet, how you would verify a receiving address and where you would report suspicious activity. List the evidence you would preserve without including secrets. Do not disclose or enter any real recovery phrase as part of this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A07-M24-L06-Q01",
      "prompt": "You entered your recovery phrase into a fake website but no funds have moved. What should you assume?",
      "options": [
        "The wallet is safe because the balance is unchanged",
        "The phrase may be compromised and the wallet is at risk",
        "The phrase expires automatically after the website closes",
        "Only the website password is affected"
      ],
      "correctOption": 1,
      "explanation": "An attacker may restore the wallet later. An unchanged balance does not prove that the recovery phrase remains secret."
    },
    {
      "id": "CT-A07-M24-L06-Q02",
      "prompt": "What should you use to replace a wallet whose recovery phrase has been compromised?",
      "options": [
        "A newly created wallet with completely new recovery material",
        "The same wallet restored with the exposed phrase",
        "An address supplied by the suspected scammer",
        "A public support form that asks for the old phrase"
      ],
      "correctOption": 0,
      "explanation": "A new wallet with newly generated recovery material removes reliance on the exposed phrase. Remaining assets should be transferred carefully to the verified new address."
    },
    {
      "id": "CT-A07-M24-L06-Q03",
      "prompt": "Which evidence is useful to preserve during a wallet-compromise incident?",
      "options": [
        "Only the scammer's profile picture",
        "Messages, URLs, timestamps, transaction hashes and public wallet addresses",
        "Your new recovery phrase",
        "Your wallet PIN in a public report"
      ],
      "correctOption": 1,
      "explanation": "These records can support platform reports and investigations. Never include recovery phrases, private keys or authentication secrets in shared evidence."
    },
    {
      "id": "CT-A07-M24-L06-Q04",
      "prompt": "Someone promises guaranteed recovery of stolen cryptocurrency in exchange for an upfront fee and your new recovery phrase. What should you do?",
      "options": [
        "Pay immediately and provide the phrase",
        "Reject the request because it may be a recovery scam",
        "Send only half of the new phrase",
        "Install remote-access software so the person can help"
      ],
      "correctOption": 1,
      "explanation": "Recovery scammers often target victims again by promising guaranteed retrieval in exchange for money, secrets or remote access."
    }
  ]
}
};
