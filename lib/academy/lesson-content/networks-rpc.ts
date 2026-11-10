import type { AcademyLessonContentRecord } from "./lesson-content";

export const NETWORKS_RPC_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A07-M26-L01": {
    "lessonId": "CT-A07-M26-L01",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A blockchain network is a distributed system of computers that maintain and validate a shared record according to agreed protocol rules. Wallets, exchanges, explorers and decentralised applications connect to particular networks to read data or submit transactions. Understanding what a network is—and how networks differ—helps prevent wrong-network transfers, misleading balances and unsafe wallet configuration."
      },
      {
        "type": "heading",
        "text": "What is a blockchain network?"
      },
      {
        "type": "paragraph",
        "text": "A blockchain network is made up of independent computers running compatible software and following a common set of rules. These computers communicate to share transactions and updates to the ledger or application state. Rather than relying on one central database owner, the network uses a consensus mechanism and protocol rules to determine which transactions and blocks are accepted."
      },
      {
        "type": "paragraph",
        "text": "The word blockchain is often used to describe the data structure in which records are grouped into blocks and linked cryptographically. Not every distributed ledger uses exactly the same design, but public blockchain networks commonly organise transaction history into an ordered chain of blocks. Participants can independently inspect and verify parts of this history using network software and tools."
      },
      {
        "type": "heading",
        "text": "Understand the main network components"
      },
      {
        "type": "bullet-list",
        "title": "Key components and concepts",
        "items": [
          "Node: a computer running network software that participates by validating, storing, relaying or serving blockchain data.",
          "Peer-to-peer communication: the way nodes exchange information with other nodes rather than relying on one central server for the whole network.",
          "Block: a data structure that groups transactions or state updates and links them to earlier network history.",
          "Consensus: the protocol process used by participants to agree on valid blocks or state transitions.",
          "Validator or miner: a network participant performing a consensus role; the exact role and terminology depend on the blockchain.",
          "Ledger or state: the recorded transaction history and/or current account and contract data maintained under network rules.",
          "Native asset: the network's built-in asset, which may be used for fees, staking or other protocol functions.",
          "Token: an asset represented through a token or smart-contract system on a network.",
          "Chain ID or network identifier: a value used by many networks and tools to distinguish one chain context from another.",
          "Explorer: a service that presents blockchain information for inspection; it is an interface to network data, not the network itself."
        ]
      },
      {
        "type": "heading",
        "text": "How a blockchain network processes activity"
      },
      {
        "type": "paragraph",
        "text": "A wallet prepares a transaction using the selected network's rules. The user reviews and signs the transaction with the wallet or trusted signing device. The signed transaction is then submitted to the network, often through a node or RPC service. Network participants check whether it follows protocol rules, and the transaction may be included in a block or otherwise processed according to that chain's design."
      },
      {
        "type": "steps",
        "title": "A simplified transaction journey",
        "items": [
          "A user selects a blockchain network in a wallet or application.",
          "The wallet prepares a transaction using that network's format, account information and fee rules.",
          "The user reviews the destination, asset, amount and requested action, then authorises it by signing.",
          "The signed transaction is sent to a node or network access service for broadcast.",
          "Network participants validate the transaction according to the protocol.",
          "The transaction may be included in a block or processed through the network's consensus mechanism.",
          "The wallet, explorer or receiving service updates its view as network data becomes available and the transaction progresses toward confirmation or finality."
        ]
      },
      {
        "type": "paragraph",
        "text": "This is a simplified model. Networks differ in how they order transactions, produce blocks, execute smart contracts and establish finality. A wallet's screen is an interface to the network; it is not itself the blockchain ledger."
      },
      {
        "type": "heading",
        "text": "Understand why networks are separate"
      },
      {
        "type": "paragraph",
        "text": "Each blockchain maintains its own network history, rules, participants and state. Two networks may use similar address formats or support similar tokens without sharing one ledger. A balance on one chain does not automatically appear on another. Moving assets between networks usually requires a supported bridge, exchange or other explicit transfer mechanism, each of which introduces its own requirements and risks."
      },
      {
        "type": "bullet-list",
        "title": "Networks can differ in important ways",
        "items": [
          "Consensus mechanism and how transactions reach finality.",
          "Address formats, account models and transaction formats.",
          "Chain identifiers and supported network configuration.",
          "Native assets and the asset used to pay transaction fees.",
          "Smart-contract platforms, token standards and contract compatibility.",
          "Block production, transaction throughput, fees and confirmation behaviour.",
          "Supported wallets, explorers, exchanges and decentralised applications."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish native assets from tokens"
      },
      {
        "type": "paragraph",
        "text": "A native asset is built into a blockchain's protocol and may be used to pay transaction fees or participate in network operations. A token is usually created through a token or smart-contract system operating on a network. The token's name and ticker are not enough to establish which asset it is: different projects can use similar names, and a token may exist on more than one network."
      },
      {
        "type": "paragraph",
        "text": "For example, a wallet may show a native network coin used to pay fees alongside several tokens issued on that chain. Sending a token may still require a small amount of the native asset to pay the network fee. Always verify the asset and its network context instead of relying only on a logo, ticker or displayed price."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "The network is part of the asset's identity",
        "body": "A token name or ticker alone does not prove that two displayed assets are the same. Verify the network and, where relevant, the token contract or official asset identifier."
      },
      {
        "type": "heading",
        "text": "Understand wallets and network connections"
      },
      {
        "type": "paragraph",
        "text": "A wallet is software or a device that manages keys and helps users interact with one or more blockchain networks. The wallet may connect to a node directly or use an RPC provider to request balances, transaction information, fee estimates and other network data. The wallet's selected network determines which chain context it uses for those requests."
      },
      {
        "type": "paragraph",
        "text": "Some wallet applications support multiple networks. The same wallet interface may show different balances, transaction histories and token lists as the selected network changes. An address that looks similar across compatible networks does not mean that balances, transactions or assets are interchangeable. Confirm the selected network before interpreting a balance or preparing a transfer."
      },
      {
        "type": "heading",
        "text": "Why network identity matters in everyday use"
      },
      {
        "type": "bullet-list",
        "title": "Practical situations where network knowledge protects you",
        "items": [
          "Receiving a cryptocurrency payment: confirm that the sender uses a network supported by your receiving wallet or exchange.",
          "Sending a token: check the recipient's required network, not just the token ticker or address format.",
          "Checking a missing balance: determine whether the asset was sent on another network or is simply not displayed by the wallet.",
          "Using a decentralised application: confirm that the wallet is connected to the intended chain before approving an action.",
          "Reviewing a transaction: use an explorer that supports the same network as the transaction.",
          "Paying network fees: confirm which native asset is required and whether the wallet has enough for the transaction."
        ]
      },
      {
        "type": "scenario",
        "title": "A token balance appears missing",
        "setting": "A user in Lagos opens a wallet after expecting a token payment from a business contact.",
        "situation": "The wallet shows no token balance on the currently selected network. A friend says the transfer failed and sends a website that promises to reveal hidden tokens if the user enters a recovery phrase.",
        "evidence": [
          "The sender may have used a different network from the one currently selected in the wallet.",
          "The wallet may not support or display the relevant network or token by default.",
          "The transaction hash and destination address can help establish what happened.",
          "The suggested website is asking for a recovery phrase, which is not required to inspect a public transaction.",
          "A missing display does not by itself prove that funds are lost or that the transfer failed."
        ],
        "decision": "Should the user enter the recovery phrase into the website to reveal the balance?",
        "consequence": "The user may expose wallet control material to a scammer when the actual issue may be a network or token display mismatch.",
        "response": "Do not disclose the phrase. Obtain the transaction hash and identify the network used. Check the transaction on a trusted explorer for that network, then consult the wallet's official instructions for supported networks and token display. Contact official support if the destination or asset remains unclear."
      },
      {
        "type": "heading",
        "text": "Verify the network before taking action"
      },
      {
        "type": "steps",
        "title": "A safe network identification routine",
        "items": [
          "Read the network name and identifier shown by the wallet or receiving service.",
          "Confirm whether the environment is mainnet or testnet; these are not interchangeable.",
          "Check the exact network and asset supported by the recipient before sending.",
          "Use official network or project documentation to verify configuration details.",
          "Use an explorer designed for the same network to inspect addresses and transactions.",
          "Confirm which native asset is needed to pay fees on that network.",
          "Do not add an unfamiliar network or token using details supplied only by an unsolicited message or reward post.",
          "Never enter a recovery phrase or private key to check a network, display a balance or configure an endpoint."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise common network misconceptions"
      },
      {
        "type": "bullet-list",
        "title": "Do not assume that",
        "items": [
          "All blockchains share one ledger or transaction history.",
          "The same-looking address means an asset exists on every compatible network.",
          "Tokens with the same ticker are necessarily the same asset.",
          "A wallet displaying a balance proves that the selected RPC or data source is trustworthy.",
          "A successful transaction on one network is automatically visible to an application connected to another network.",
          "A network logo or name supplied in a chat proves that a configuration is authentic.",
          "A missing token display means the funds have definitely been lost."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Wrong-network transfers can be difficult to resolve",
        "body": "Sending an asset on a network that the recipient does not support may leave the funds inaccessible through the expected service. Recovery depends on the destination, network and provider; it is not guaranteed. Verify compatibility before sending."
      },
      {
        "type": "professional-insight",
        "title": "Network identity is part of transaction context",
        "body": "Analysts correlate chain identifiers, node or RPC endpoints, block data, transaction hashes and asset contracts. An address alone is not enough to establish the network context of every transfer. Reliable verification checks the chain and the relevant transaction or asset data before drawing conclusions."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Know which blockchain you are using",
        "body": "A blockchain network has its own rules, participants and transaction history. Verify the network, asset, recipient support and fee requirements before connecting a wallet, adding a token or sending funds."
      },
      {
        "type": "practical-action",
        "title": "Explore a blockchain network without sending funds",
        "items": [
          "Choose a public blockchain network and locate its official documentation independently.",
          "Identify the network's native asset, consensus approach and chain or network identifier where applicable.",
          "Open a reputable public explorer for that network and inspect a publicly documented block or transaction.",
          "Identify which details belong to the network itself and which are displayed by the explorer interface.",
          "Compare the network's supported assets and fee requirements with another network you know.",
          "Write down three reasons why a token or address on one network should not automatically be treated as interchangeable with one on another network.",
          "Do not connect a wallet, sign a message, enter a recovery phrase or send cryptocurrency during this exercise."
        ]
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M26-L01-Q01",
        "prompt": "What best describes a blockchain network?",
        "options": [
          "A distributed system of participants maintaining shared ledger or state data under protocol rules",
          "A single wallet application that stores screenshots",
          "A central customer-support database",
          "A token price website"
        ],
        "correctOption": 0,
        "explanation": "Blockchain networks use participating nodes and protocol rules to maintain and validate shared ledger or state information."
      },
      {
        "id": "CT-A07-M26-L01-Q02",
        "prompt": "Why can a token balance appear missing from a wallet even when a transfer occurred?",
        "options": [
          "The wallet may be displaying a different network or may not show the token",
          "All tokens disappear when a phone restarts",
          "A recovery phrase expires every day",
          "Blockchains do not store transaction history"
        ],
        "correctOption": 0,
        "explanation": "The transfer may have occurred on another network, or the wallet interface may not display the relevant network or token. Verify the transaction before assuming funds are lost."
      },
      {
        "id": "CT-A07-M26-L01-Q03",
        "prompt": "Does an address that looks the same across compatible networks mean the networks share one balance and transaction history?",
        "options": [
          "Yes, all compatible networks share one ledger",
          "No; each network maintains its own state and transaction history",
          "Yes, if the token ticker is the same",
          "Only when the wallet uses the same logo"
        ],
        "correctOption": 1,
        "explanation": "Similar address formats do not make separate blockchain ledgers interchangeable. Network context determines where an asset and transaction exist."
      },
      {
        "id": "CT-A07-M26-L01-Q04",
        "prompt": "What should you verify before sending a token to another person or service?",
        "options": [
          "The network, asset and recipient's support for that exact network",
          "Only the token logo and ticker",
          "Only the recipient's nickname",
          "The phone model used by the recipient"
        ],
        "correctOption": 0,
        "explanation": "The intended network and asset must match the receiving destination's supported deposit or wallet configuration."
      }
    ]
  },
  "CT-A07-M26-L02": {
    "lessonId": "CT-A07-M26-L02",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Mainnet and testnet are separate blockchain environments with different purposes and consequences. Mainnet is the live production network where transactions can move assets with real economic value. A testnet is used to develop, experiment with and test applications or network behaviour, generally using test assets that are not intended to have market value. Recognising the environment before connecting a wallet or signing a transaction helps prevent costly mistakes."
      },
      {
        "type": "heading",
        "text": "Understand mainnet"
      },
      {
        "type": "paragraph",
        "text": "Mainnet is the production instance of a blockchain network. It is where normal users and applications carry out live activity under the network's operating rules. Transactions may transfer assets with real value, interact with deployed smart contracts and incur fees paid in the network's required asset."
      },
      {
        "type": "bullet-list",
        "title": "Mainnet characteristics",
        "items": [
          "It is the live environment intended for production use.",
          "Assets transferred on mainnet may have real financial value.",
          "Transactions can incur real network fees.",
          "Transactions and smart-contract actions can have lasting consequences and are generally not reversible simply because a user made a mistake.",
          "Wallets, applications and service providers may rely on mainnet data for live operations.",
          "Users should verify recipients, assets, amounts, network identity and transaction details before signing."
        ]
      },
      {
        "type": "heading",
        "text": "Understand testnet"
      },
      {
        "type": "paragraph",
        "text": "A testnet is a separate network environment used to test software, wallet connections, transaction flows, smart contracts and other features before or during development. It is designed to help developers and users experiment without using the mainnet assets intended for live economic activity. Testnet tokens are commonly distributed through faucets or development tools and are generally not intended to have market value."
      },
      {
        "type": "paragraph",
        "text": "A testnet is still a real functioning network environment in the technical sense: it can have nodes, blocks, transactions, validators, explorers and smart contracts. However, its purpose, participants, reliability and data history may differ from mainnet. Testnets can be upgraded, reset, replaced or discontinued. A successful testnet transaction is useful evidence about that test environment, but it is not proof that a production deployment is safe or ready."
      },
      {
        "type": "bullet-list",
        "title": "Testnet characteristics",
        "items": [
          "It is used for development, learning, demonstrations and controlled testing.",
          "Test assets are generally provided for testing and are not intended to represent real-value mainnet funds.",
          "Network activity and configuration may change or be reset.",
          "A testnet may use a different chain ID, RPC endpoint, explorer and fee asset from mainnet.",
          "Testnet behaviour may not perfectly match production conditions such as congestion, liquidity, external services or economic incentives.",
          "Users must still protect credentials and personal information; a test environment is not automatically safe from phishing or malware."
        ]
      },
      {
        "type": "heading",
        "text": "Compare mainnet and testnet"
      },
      {
        "type": "bullet-list",
        "title": "The important differences",
        "items": [
          "Purpose: mainnet supports live production activity; testnet supports experimentation and testing.",
          "Assets: mainnet assets may have real value; testnet assets are generally for testing and have no intended market value.",
          "Consequences: mainnet errors can cause financial loss; testnet mistakes usually have lower direct financial impact but can still expose secrets or damage test systems.",
          "Network identity: the two environments have distinct network configurations and should be identified separately.",
          "Data history: testnet balances, contracts and transaction history may be reset or changed.",
          "Operational readiness: a testnet success is one test result, not a guarantee of production security, reliability or correctness."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "A testnet is not a cheaper version of mainnet",
        "body": "It is a separate environment with its own network identity, data, assets and operational conditions. Always verify which environment is selected before acting."
      },
      {
        "type": "heading",
        "text": "Recognise network configuration differences"
      },
      {
        "type": "paragraph",
        "text": "Wallets and applications often distinguish environments through a network name, chain ID or other network identifier, RPC endpoint, explorer and native fee asset. These details must match the intended environment. A familiar network name or logo is not enough: check the configuration using official documentation or a trusted source reached independently."
      },
      {
        "type": "steps",
        "title": "Identify the environment in a wallet",
        "items": [
          "Open the wallet's network selector or network details without approving any transaction.",
          "Read the complete network name and, where supported, its chain ID or network identifier.",
          "Confirm whether the selected network is mainnet or a testnet.",
          "Check the RPC endpoint and explorer against the network's official documentation or a reputable provider.",
          "Check which native asset is used for fees and whether the displayed assets belong to this environment.",
          "If any detail is unfamiliar or inconsistent, stop and verify it before connecting to an application or signing."
        ]
      },
      {
        "type": "heading",
        "text": "Understand test tokens and faucets"
      },
      {
        "type": "paragraph",
        "text": "A testnet faucet is a service that distributes small amounts of test assets so developers can pay test-network fees or exercise a test workflow. A legitimate faucet should not need your wallet recovery phrase or private key. It may ask for a public wallet address, impose rate limits or require a basic anti-abuse check. Always verify the faucet through official network or development documentation rather than relying on unsolicited links."
      },
      {
        "type": "bullet-list",
        "title": "Faucet safety checks",
        "items": [
          "Reach the faucet through independently verified network documentation or a trusted developer resource.",
          "Use a test wallet or test account for development activity where practical.",
          "Never enter a recovery phrase, private key, wallet password or one-time code to receive test tokens.",
          "Treat requests to pay an unexpected fee, deposit mainnet funds or connect to an unrelated website as warning signs.",
          "Remember that test tokens are not a guaranteed source of income and are generally not redeemable for mainnet assets.",
          "Do not trust a person who claims that testnet tokens can automatically be converted into valuable mainnet funds."
        ]
      },
      {
        "type": "scenario",
        "title": "A developer tests a payment feature",
        "setting": "A developer in Abuja is testing a wallet payment flow for a new online service.",
        "situation": "The wallet is connected to a testnet. A test transaction succeeds, and a colleague suggests launching immediately because the payment feature has already worked once.",
        "evidence": [
          "The selected network is a test environment, not the production network.",
          "The test tokens are not evidence that a customer has paid real funds.",
          "The production RPC endpoint, network identifier and fee handling have not yet been reviewed.",
          "The receiving service's mainnet deposit and confirmation requirements have not been tested.",
          "A successful test transaction does not establish that the application is secure or ready for live users."
        ],
        "decision": "Should the team launch the payment feature solely because the testnet transaction succeeded?",
        "consequence": "The production application could use incorrect network settings, mishandle fees, display misleading payment status or expose users to an untested transaction flow.",
        "response": "Treat the testnet transaction as one successful test case only. Review production configuration, security controls, recipient and asset validation, error handling, monitoring and receiving-service requirements. Conduct controlled mainnet testing with appropriate safeguards before a wider release."
      },
      {
        "type": "heading",
        "text": "Do not confuse testnet activity with real payment"
      },
      {
        "type": "paragraph",
        "text": "A transaction hash can be valid on a testnet and still prove nothing about a payment on mainnet. An explorer showing a successful transaction only establishes that the transaction was recorded in the environment represented by that explorer. Before treating a payment as received, confirm the correct network, recipient, asset, amount and the receiving service's own requirements."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A testnet transaction is not proof of a mainnet payment",
        "body": "Never mark an invoice, order or customer deposit as paid just because a testnet explorer displays a successful transaction. Verify the production network and the receiving destination's records."
      },
      {
        "type": "heading",
        "text": "Protect secrets in both environments"
      },
      {
        "type": "paragraph",
        "text": "Testnet activity may involve real accounts, real devices, developer credentials, API keys or valuable source code. A malicious website can still steal a recovery phrase from someone who believes they are only testing. A testnet label does not make an unknown link trustworthy, and a request to reveal wallet secrets is unsafe regardless of the network."
      },
      {
        "type": "paragraph",
        "text": "For development, use dedicated test accounts and separate test credentials where practical. Do not reuse production secrets in public demos, sample code, test forms or repositories. Keep signing authority under the control of the wallet or trusted signing device, and review every signature or transaction request."
      },
      {
        "type": "steps",
        "title": "Keep test and production environments separate",
        "items": [
          "Use clearly labelled test and production configurations.",
          "Keep production private keys, recovery phrases, API credentials and signing permissions out of test environments.",
          "Use dedicated test accounts and test assets for experiments.",
          "Confirm the selected network before deploying contracts or submitting transactions.",
          "Review contract addresses, RPC endpoints, chain IDs and explorer links before each environment change.",
          "Use access controls and deployment approvals for production changes.",
          "Test failure handling, monitoring and security controls—not only the successful transaction path.",
          "Before live activity, verify the full transaction details as a real financial action."
        ]
      },
      {
        "type": "heading",
        "text": "When moving from testnet to mainnet"
      },
      {
        "type": "paragraph",
        "text": "Moving an application from testnet to mainnet is a controlled production release, not simply a network-selector change. Smart contracts may need a separate deployment, production addresses and configuration must be checked, and external services may behave differently. Review code, permissions, contract verification, monitoring, incident response and operational procedures before exposing users or funds to the live system."
      },
      {
        "type": "professional-insight",
        "title": "Environment separation is a security control",
        "body": "Development teams should separate test and production endpoints, credentials, signing authority, data and deployment approvals. A release checklist should confirm chain identity, contract addresses, access permissions, fee handling, monitoring and rollback or incident procedures. Testnet success is necessary evidence for some workflows, but it is never a substitute for production review."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Know whether you are testing or transacting live",
        "body": "Confirm the environment, network identity and asset before connecting, signing or sending. Protect credentials in both environments and never treat testnet activity as proof of a real payment."
      },
      {
        "type": "practical-action",
        "title": "Classify a wallet environment safely",
        "items": [
          "Open the network information in a wallet or use a documented sample configuration; do not initiate a transfer.",
          "Record the network name, identifier, RPC endpoint and explorer shown.",
          "Use the network's official documentation to determine whether the environment is mainnet or testnet.",
          "Identify which asset is used to pay fees and whether the displayed tokens are production or test assets.",
          "Explain what could go wrong if a user mistakes a testnet transaction for a customer payment.",
          "Write down three controls a development team should complete before moving a tested feature into production.",
          "Do not enter recovery words, private keys or passwords into a faucet, explorer or network setup page."
        ]
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M26-L02-Q01",
        "prompt": "A team is testing a smart-contract payment flow before production release. Which environment is intended for this kind of development testing?",
        "options": [
          "A testnet environment configured for the target blockchain",
          "The live mainnet used for customer payments",
          "A token price tracking website",
          "A wallet's transaction history export"
        ],
        "correctOption": 0,
        "explanation": "A testnet provides a separate environment for testing transaction and contract behaviour without using live mainnet assets."
      },
      {
        "id": "CT-A07-M26-L02-Q02",
        "prompt": "What should a user generally assume about tokens distributed by a testnet faucet?",
        "options": [
          "They are test assets and are not intended to have market value",
          "They are guaranteed to be redeemable for mainnet coins",
          "They are customer deposits waiting to be withdrawn",
          "They are proof that a production payment has settled"
        ],
        "correctOption": 0,
        "explanation": "Faucet tokens are generally supplied for testing network operations and do not represent real-value mainnet funds."
      },
      {
        "id": "CT-A07-M26-L02-Q03",
        "prompt": "A testnet transaction succeeds and appears in a testnet explorer. What does this establish?",
        "options": [
          "That the transaction was recorded in the testnet environment shown by that explorer",
          "That a customer has paid on mainnet",
          "That the application has passed every security review",
          "That the test tokens can be withdrawn as mainnet funds"
        ],
        "correctOption": 0,
        "explanation": "The explorer provides evidence about the network environment it represents. It does not establish a mainnet payment or overall production readiness."
      },
      {
        "id": "CT-A07-M26-L02-Q04",
        "prompt": "Which practice best reduces the risk of exposing production credentials during development?",
        "options": [
          "Use separate test accounts and keep production secrets out of test environments",
          "Copy production recovery phrases into public test forms",
          "Use the same unrestricted signing key in every demo",
          "Publish API credentials in sample code for convenience"
        ],
        "correctOption": 0,
        "explanation": "Separating test accounts and credentials helps prevent accidental disclosure or misuse of production signing authority."
      }
    ]
  },
  "CT-A07-M26-L03": {
    "lessonId": "CT-A07-M26-L03",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "RPC means Remote Procedure Call. It is a communication method that allows one computer program to request a service or operation from another program. In blockchain applications, an RPC interface lets wallets and decentralised applications communicate with a blockchain node or network service. Understanding RPCs helps you recognise where wallet data comes from, how transactions are relayed and why an endpoint should be chosen carefully."
      },
      {
        "type": "heading",
        "text": "Understand Remote Procedure Call"
      },
      {
        "type": "paragraph",
        "text": "A remote procedure call allows software to ask another system to perform a defined operation and return a result. The requesting application does not need to run the requested operation locally. It sends a request to a service over a communication channel, and the service responds if it supports the requested method and the request is valid."
      },
      {
        "type": "paragraph",
        "text": "In blockchain environments, RPC commonly refers to the interface through which a wallet, website or application communicates with a node or an infrastructure provider. Many Ethereum-compatible networks expose JSON-RPC methods. Other blockchain ecosystems may use different protocols, method names or API designs, so do not assume every chain uses identical RPC conventions."
      },
      {
        "type": "heading",
        "text": "What is an RPC endpoint?"
      },
      {
        "type": "paragraph",
        "text": "An RPC endpoint is the network address or service location an application contacts to send supported requests. It may be operated by a blockchain project, a node operator, an infrastructure company or an organisation running its own node. Wallet settings may label this address as an RPC URL or endpoint."
      },
      {
        "type": "bullet-list",
        "title": "An RPC endpoint can help an application",
        "items": [
          "Request network information such as a chain ID or current block height.",
          "Retrieve account balances and transaction-related data, depending on the network and supported methods.",
          "Read smart-contract state or call contract functions that do not require a transaction to be signed.",
          "Estimate transaction fees or gas requirements on supported networks.",
          "Submit or broadcast an already signed transaction to the network.",
          "Retrieve logs, receipts or other blockchain data made available by the node or provider."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the difference between a node and an RPC provider"
      },
      {
        "type": "paragraph",
        "text": "A blockchain node is software participating in a blockchain network. Depending on its configuration, it may validate data, maintain chain state, relay transactions or serve requests. An RPC provider operates infrastructure that exposes an API or endpoint for applications to access network functionality. The provider may run its own nodes, manage a distributed fleet of nodes or use other infrastructure arrangements."
      },
      {
        "type": "bullet-list",
        "title": "Related terms",
        "items": [
          "Node: software and infrastructure participating in a blockchain network.",
          "RPC interface: the defined methods an application can call to request information or operations.",
          "RPC endpoint: the address through which an application reaches an RPC service.",
          "RPC provider: the organisation or operator making the endpoint available.",
          "Wallet: software or hardware that manages keys and lets a user interact with blockchain networks.",
          "Explorer: a separate user-facing service for searching and displaying blockchain records; it may use node or provider data behind the scenes."
        ]
      },
      {
        "type": "heading",
        "text": "How an RPC request works"
      },
      {
        "type": "steps",
        "title": "A simplified request and response",
        "items": [
          "A wallet or application needs information, such as the current block number or an account balance.",
          "The application prepares a request using a method supported by the network's RPC interface.",
          "The request is sent to the configured RPC endpoint.",
          "The node or provider processes the request or obtains the relevant data from its infrastructure.",
          "The service returns a response, an error or an indication that the request cannot be fulfilled.",
          "The wallet or application interprets the response and displays or uses the result."
        ]
      },
      {
        "type": "paragraph",
        "text": "A response means the endpoint returned data for the request. It does not, by itself, prove that the provider is honest, that the data is complete or that the application has independently verified it. Applications should handle errors, stale responses and inconsistent data rather than treating every successful response as unquestionable truth."
      },
      {
        "type": "heading",
        "text": "RPC and transaction broadcasting"
      },
      {
        "type": "paragraph",
        "text": "A wallet commonly uses an RPC endpoint to submit a signed transaction to a network. The wallet prepares the transaction and the user reviews and signs it using the wallet or trusted signing device. The signed transaction is then sent to the endpoint for broadcast. The endpoint can relay the signed transaction, but it should not need the user's recovery phrase or private key to do so."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "An RPC endpoint is not your wallet key",
        "body": "An RPC URL is a communication address. It is not a recovery phrase or private key. Keep signing authority inside the wallet or trusted signing device, and never disclose wallet secrets to an RPC operator."
      },
      {
        "type": "heading",
        "text": "Understand what an RPC provider may see"
      },
      {
        "type": "paragraph",
        "text": "Depending on its design and logging practices, an RPC provider may observe request metadata such as the user's IP address, timing, queried public addresses, method calls and application-specific identifiers. Some providers require API keys or usage tokens, which should be protected. Review the provider's privacy, retention, security and service terms before relying on it."
      },
      {
        "type": "paragraph",
        "text": "A provider that controls the response path may return delayed, incomplete or misleading information, restrict access or fail to relay a transaction. This does not mean every third-party RPC provider is malicious. It means the endpoint is part of the trust and availability model and should be selected and monitored appropriately."
      },
      {
        "type": "heading",
        "text": "RPC endpoints can differ in reliability and trust"
      },
      {
        "type": "bullet-list",
        "title": "Questions to ask about an endpoint",
        "items": [
          "Who operates the endpoint, and how did you obtain its address?",
          "Is the provider identified in official network documentation or independently reputable?",
          "Does the endpoint support the intended network and chain identifier?",
          "Does the provider publish security, privacy, data-retention and service-availability information?",
          "Does it require an API key, and how should that credential be stored?",
          "Are there rate limits, usage restrictions or service fees?",
          "Can important results be cross-checked using another trusted source or node?"
        ]
      },
      {
        "type": "scenario",
        "title": "A stranger recommends a faster RPC",
        "setting": "A cryptocurrency user in Port Harcourt notices that wallet balances are loading slowly.",
        "situation": "A person in a chat group sends a custom RPC URL and promises faster transfers and access to a special token reward if the user adds it to the wallet.",
        "evidence": [
          "The endpoint was supplied through an unsolicited message.",
          "The provider's identity and operational practices are unknown.",
          "The claimed reward is not an ordinary function of an RPC endpoint.",
          "Changing the endpoint changes the service from which the wallet requests network data.",
          "The user has not compared the proposed chain ID or endpoint with official network documentation."
        ],
        "decision": "Should the user add the endpoint because the stranger claims it is faster and offers a reward?",
        "consequence": "The user may rely on an untrusted service that can provide misleading data, restrict requests or collect connection metadata. The reward claim may also lead to a separate phishing or malicious-signature attempt.",
        "response": "Do not add it based on the message. Verify the network's official documentation and the provider's identity independently. Compare the chain ID and endpoint details, review privacy and usage terms, and evaluate any reward link or transaction request as a separate security risk."
      },
      {
        "type": "heading",
        "text": "Recognise suspicious RPC instructions"
      },
      {
        "type": "bullet-list",
        "title": "Warning signs",
        "items": [
          "An endpoint is sent by an unknown person or through an unsolicited direct message.",
          "The operator promises guaranteed rewards, free funds or special wallet access for changing RPC settings.",
          "The setup page requests a recovery phrase, private key, wallet password or one-time code.",
          "The chain ID or network name conflicts with official documentation.",
          "The endpoint domain imitates a known provider or contains suspicious spelling.",
          "The instructions tell you to ignore wallet warnings or sign an unexplained transaction.",
          "The provider's identity, privacy terms and operational purpose cannot be established."
        ]
      },
      {
        "type": "heading",
        "text": "How to evaluate an RPC endpoint safely"
      },
      {
        "type": "steps",
        "title": "A safe endpoint verification routine",
        "items": [
          "Identify the blockchain network you intend to use.",
          "Find network documentation through an independently verified official project website.",
          "Check whether the proposed RPC endpoint is listed or whether the provider is otherwise independently reputable.",
          "Compare the network identifier or chain ID returned by the endpoint with the authoritative network details.",
          "Review the provider's privacy policy, security practices, rate limits and API-key requirements.",
          "Protect any provider API key and avoid publishing it in client-side code or public repositories when the provider requires it to remain secret.",
          "For important actions, cross-check relevant network data through a trusted explorer or another independent source.",
          "Do not sign a transaction merely because an endpoint or website recommends it."
        ]
      },
      {
        "type": "heading",
        "text": "What RPC cannot do"
      },
      {
        "type": "bullet-list",
        "title": "Do not attribute these powers to an ordinary RPC endpoint",
        "items": [
          "It does not automatically know or recover a user's private key.",
          "It does not need a recovery phrase to return public blockchain information.",
          "It cannot guarantee that a transaction will be included, confirmed or finalised.",
          "It cannot reverse a confirmed blockchain transfer simply because a user requests it.",
          "It does not make a testnet transaction into a mainnet payment.",
          "It does not prove that a displayed balance or contract response is correct merely by returning a successful response."
        ]
      },
      {
        "type": "paragraph",
        "text": "The exact capabilities of an endpoint depend on the network, its supported methods and the provider's configuration. Some services offer additional indexing, analytics or transaction-submission features. Check the documented capabilities rather than assuming that every RPC endpoint behaves the same way."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never disclose wallet secrets to an RPC provider",
        "body": "A legitimate RPC endpoint needs a network request, not your recovery phrase or private key. Any person or page asking for those secrets in order to configure an endpoint or check a balance should be treated as unsafe."
      },
      {
        "type": "professional-insight",
        "title": "RPC is part of the application's trust boundary",
        "body": "Developers and security analysts should assess endpoint provenance, transport security, authentication, rate limits, response validation, availability and privacy. High-value applications may use redundant providers or self-operated nodes and compare critical results. Signing authority should remain separate from ordinary read and broadcast infrastructure."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Know where your wallet gets its network information",
        "body": "An RPC endpoint connects an application to blockchain infrastructure. Verify who operates it, which network it serves and what information it can access before trusting it."
      },
      {
        "type": "practical-action",
        "title": "Inspect an RPC configuration without sending funds",
        "items": [
          "Choose a blockchain network and locate its official documentation independently.",
          "Identify an RPC endpoint listed by the network or a provider whose identity you can verify.",
          "Record the network identifier, endpoint domain and any documented authentication requirements; do not publish secret API keys.",
          "Explain which wallet actions may use RPC requests, such as reading balances or broadcasting signed transactions.",
          "List metadata an RPC provider may observe and identify where you would review its privacy practices.",
          "Describe how you would cross-check a critical transaction or balance using a trusted explorer or independent provider.",
          "Do not enter a recovery phrase, private key or wallet password, and do not sign or broadcast a transaction during this exercise."
        ]
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M26-L03-Q01",
        "prompt": "What does RPC stand for?",
        "options": [
          "Remote Procedure Call",
          "Rapid Payment Confirmation",
          "Registered Protocol Chain",
          "Remote Private Credential"
        ],
        "correctOption": 0,
        "explanation": "RPC means Remote Procedure Call, a method for one program to request an operation or information from another system."
      },
      {
        "id": "CT-A07-M26-L03-Q02",
        "prompt": "In a blockchain wallet, what is an RPC endpoint primarily used for?",
        "options": [
          "Providing a communication route for supported requests to a blockchain node or service",
          "Storing the user's recovery phrase on a public server",
          "Guaranteeing that every transaction is reversible",
          "Setting the market price of every token"
        ],
        "correctOption": 0,
        "explanation": "The endpoint lets the wallet or application send supported network requests and may relay signed transactions."
      },
      {
        "id": "CT-A07-M26-L03-Q03",
        "prompt": "A stranger offers a custom RPC URL and asks for your recovery phrase to activate it. What is the safest response?",
        "options": [
          "Stop and reject the request because RPC configuration does not require recovery words",
          "Enter the phrase if the endpoint has a professional logo",
          "Share only the first half of the phrase",
          "Send the phrase privately to the provider"
        ],
        "correctOption": 0,
        "explanation": "An RPC endpoint is a communication service and does not need the wallet's recovery phrase or private key."
      },
      {
        "id": "CT-A07-M26-L03-Q04",
        "prompt": "Why might a security-conscious application cross-check important blockchain data through another trusted source?",
        "options": [
          "An RPC provider may return incomplete, delayed or misleading data",
          "Every RPC provider always returns identical data",
          "A second source automatically reverses failed transactions",
          "An RPC endpoint cannot access public blockchain information"
        ],
        "correctOption": 0,
        "explanation": "Cross-checking can help identify stale or inconsistent responses and reduce reliance on a single data provider."
      }
    ]
  },
  "CT-A07-M26-L04": {
    "lessonId": "CT-A07-M26-L04",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A cryptocurrency wallet does more than display balances. It manages or uses cryptographic keys, prepares transaction requests, asks the user to approve actions and communicates with blockchain infrastructure to read data or submit signed transactions. Understanding this communication flow helps you distinguish what the wallet does, what an RPC provider does and what the blockchain network actually records."
      },
      {
        "type": "heading",
        "text": "Understand the wallet's role"
      },
      {
        "type": "paragraph",
        "text": "A wallet is software, hardware or a combination of both that helps a user manage cryptographic keys and interact with one or more blockchain networks. A wallet may display public addresses, balances, token information and transaction history. It can also prepare transactions and request signatures from the user. The wallet is an interface and key-management tool; it is not the blockchain network itself."
      },
      {
        "type": "bullet-list",
        "title": "Common wallet responsibilities",
        "items": [
          "Manage or access private keys and public addresses, depending on the wallet design.",
          "Display account and asset information obtained from network data sources.",
          "Prepare transaction details such as destination, amount, fees and contract calls.",
          "Present transaction or message details for the user to review.",
          "Request authorisation and signing through the wallet or trusted signing device.",
          "Submit signed transaction data to a network service for broadcast.",
          "Display transaction status and history based on responses from network infrastructure."
        ]
      },
      {
        "type": "heading",
        "text": "The main components in a wallet communication flow"
      },
      {
        "type": "bullet-list",
        "title": "Know the components",
        "items": [
          "User: selects an account, chooses an action and reviews the requested transaction.",
          "Wallet application: manages the interaction, prepares requests and displays information.",
          "Signing component: uses the relevant private key to sign an authorised transaction; this may be software protected by the device or a hardware wallet.",
          "RPC endpoint or node: receives supported requests and provides access to blockchain network data or transaction broadcasting.",
          "Blockchain network: participants process transactions according to the protocol and update the network's ledger or state.",
          "Explorer or indexer: presents searchable transaction and account information, often using node data or additional indexing infrastructure.",
          "Receiving application or service: may apply its own deposit, confirmation or payment-crediting rules after a transaction appears on-chain."
        ]
      },
      {
        "type": "heading",
        "text": "How a wallet reads blockchain information"
      },
      {
        "type": "paragraph",
        "text": "When a user opens a wallet or selects an account, the application may send requests to an RPC endpoint or another data service. It can ask for account balances, recent transactions, token information, current network details or fee estimates. The provider returns responses, and the wallet interprets those responses for display."
      },
      {
        "type": "steps",
        "title": "A simplified read-data flow",
        "items": [
          "The user opens the wallet and selects an account and network.",
          "The wallet identifies the configured RPC endpoint or data provider.",
          "The wallet sends supported requests for public account or network information.",
          "The node or provider processes the requests and returns responses or errors.",
          "The wallet displays the results, possibly combining data from more than one service.",
          "The user should remember that the displayed information depends partly on the provider and the wallet's implementation."
        ]
      },
      {
        "type": "paragraph",
        "text": "Reading public blockchain information generally does not require the wallet to sign a transaction. A wallet may be able to show a public address balance without asking the user to authorise a transfer. However, some applications also request permissions or signatures for separate purposes, so inspect each prompt rather than assuming every pop-up is a harmless read request."
      },
      {
        "type": "heading",
        "text": "How a wallet prepares and signs a transaction"
      },
      {
        "type": "paragraph",
        "text": "When a user initiates a transfer or smart-contract action, the wallet prepares a transaction using the selected network's rules. It may populate the destination, amount, fee parameters, nonce or other chain-specific fields. The exact fields vary by blockchain. The wallet then presents relevant details for review and requests authorisation."
      },
      {
        "type": "steps",
        "title": "A simplified transaction-signing flow",
        "items": [
          "The user selects the intended network and account.",
          "The user chooses a transfer or application action.",
          "The wallet prepares the transaction request and obtains relevant network data, such as a fee estimate.",
          "The wallet displays the destination, asset, amount, fee and other available action details.",
          "The user reviews the request and approves or rejects it.",
          "If approved, the wallet or trusted signing component signs the transaction using the appropriate key.",
          "The signed transaction is returned to the wallet application for submission."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Signing is a separate security decision",
        "body": "Connecting a wallet or reading public data is not the same as authorising a transaction. Review every signature, transfer and token approval independently. Reject requests whose purpose or consequences you cannot understand."
      },
      {
        "type": "heading",
        "text": "How signed transactions reach the network"
      },
      {
        "type": "paragraph",
        "text": "After signing, the wallet may send the signed transaction to its configured RPC endpoint or another network service. The endpoint can relay the signed data to the blockchain network. Nodes and network participants then process it according to the chain's rules. The endpoint does not need the user's recovery phrase or private key to relay a properly signed transaction."
      },
      {
        "type": "steps",
        "title": "A simplified broadcast and confirmation flow",
        "items": [
          "The wallet sends the signed transaction to a network endpoint.",
          "The endpoint attempts to relay the transaction to the network.",
          "Network participants check whether the transaction satisfies protocol rules.",
          "The transaction may be included in a block or processed through the network's transaction mechanism.",
          "The wallet may receive a transaction hash or another submission response.",
          "The wallet or an explorer checks subsequent network data to show whether the transaction is pending, confirmed, failed or otherwise finalised according to that chain's rules."
        ]
      },
      {
        "type": "paragraph",
        "text": "A successful submission response or transaction hash does not necessarily mean the recipient has received a completed payment. The transaction may still be pending, fail, be replaced or require additional confirmations. Verify the transaction on the correct network and check the receiving service's requirements."
      },
      {
        "type": "heading",
        "text": "Understand what a wallet connection does—and does not do"
      },
      {
        "type": "paragraph",
        "text": "Connecting a wallet to a decentralised application commonly allows the application to request access to a public account address and to ask for network or signing actions. The exact permissions depend on the wallet and connection protocol. A connection alone does not automatically authorise every later transaction, but it can expose public account information and create an ongoing connection that the user may later want to review or disconnect."
      },
      {
        "type": "bullet-list",
        "title": "Treat these actions as different",
        "items": [
          "Connect: establishes a session or permission for an application to interact with the wallet in a limited way.",
          "Read request: asks for public account or network information; it may not require a signature.",
          "Message signature: asks the wallet to sign a message; the meaning depends on the message and signing standard.",
          "Transaction signature: authorises a specific transaction to be submitted to the network.",
          "Token approval: may grant a smart contract permission to spend specified tokens under the approval's conditions.",
          "Broadcast: sends signed transaction data to network infrastructure for processing."
        ]
      },
      {
        "type": "heading",
        "text": "Understand what the RPC provider can and cannot do"
      },
      {
        "type": "paragraph",
        "text": "An RPC provider may supply network data and relay signed transactions. Depending on the provider and its logging practices, it may observe request metadata such as IP addresses, timing and queried public addresses. It may also return stale or incomplete information, restrict access or fail to relay a transaction. A normal RPC endpoint should not receive the user's private key or recovery phrase as part of ordinary wallet communication."
      },
      {
        "type": "paragraph",
        "text": "The wallet's signing component and the RPC provider have different responsibilities. A provider can influence the data shown to the wallet, but it should not be trusted to decide whether a transaction is safe for the user. The user must review the actual transaction or signature request, and applications should validate network identity and handle untrusted or inconsistent responses."
      },
      {
        "type": "scenario",
        "title": "A wallet connection becomes a transaction request",
        "setting": "A small business owner in Calabar visits a website offering to display a new token balance.",
        "situation": "The site asks the owner to connect a wallet. After connection, a second prompt requests a signature that the site describes only as a routine verification step. The transaction preview contains an unfamiliar contract interaction and token approval.",
        "evidence": [
          "The initial connection and the later signature are separate actions.",
          "The site has not explained why it needs a token approval to display a balance.",
          "The wallet preview shows a contract interaction rather than a simple read-only request.",
          "The destination contract and approval scope have not been independently verified.",
          "The user has not established whether the website is operated by the token project."
        ],
        "decision": "Should the owner sign the request because the wallet is already connected?",
        "consequence": "The user may authorise a token allowance or another contract action that can expose assets to unauthorised spending, depending on the contract and approval scope.",
        "response": "Reject the unexplained request. A balance lookup should not require an opaque approval. Verify the website through official project channels, inspect the contract and permission details, and only authorise a transaction whose purpose and scope are understood."
      },
      {
        "type": "heading",
        "text": "Recognise unsafe wallet communication patterns"
      },
      {
        "type": "bullet-list",
        "title": "Warning signs",
        "items": [
          "A website says that connecting a wallet automatically proves a payment or guarantees a reward.",
          "A page requests a recovery phrase or private key to synchronise the wallet with an RPC provider.",
          "A wallet prompt is described as a harmless login even though it contains a transaction or token approval.",
          "The displayed network differs from the network expected by the application.",
          "A site asks you to ignore wallet warnings or approve an unexplained message.",
          "A transaction preview hides or fails to explain the destination, contract or permission being requested.",
          "A service asks for remote access to your device to complete an ordinary wallet connection."
        ]
      },
      {
        "type": "heading",
        "text": "A safer wallet interaction routine"
      },
      {
        "type": "steps",
        "title": "Before connecting, signing or broadcasting",
        "items": [
          "Reach the application through an independently verified website or trusted source.",
          "Confirm that the wallet is using the intended network and account.",
          "Understand what information the connection will expose and which permissions it requests.",
          "Treat read requests, message signatures, transactions and token approvals as separate actions.",
          "Read the wallet's complete transaction preview, including destination, amount, fee, contract and approval scope where shown.",
          "Reject opaque or unexpected prompts; do not sign simply to discover what a request does.",
          "After broadcast, verify the transaction hash using a trusted explorer for the same network.",
          "Review connected applications and token approvals periodically using trusted wallet interfaces.",
          "Never disclose recovery phrases, private keys, passwords or one-time codes to a website, RPC operator or support contact."
        ]
      },
      {
        "type": "heading",
        "text": "What to do when wallet data looks inconsistent"
      },
      {
        "type": "paragraph",
        "text": "A balance or transaction display can be wrong or delayed because of network selection, provider availability, token display settings, indexing delays or an endpoint returning stale data. Do not immediately repeat a payment or install a suggested recovery tool. Confirm the selected network, compare the information with a trusted explorer and check the receiving service's own records. If you suspect a malicious signature or exposed key, stop interacting and follow a separate incident-response process."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never sign a request just to make a warning disappear",
        "body": "A signature can authorise a message, transfer or contract permission. Read the request and verify its purpose. If you cannot explain what it authorises, reject it."
      },
      {
        "type": "professional-insight",
        "title": "Separate the read path, signing path and broadcast path",
        "body": "A secure wallet architecture treats data retrieval, key custody and transaction submission as distinct responsibilities. Analysts should identify the RPC source, validate chain identity, inspect the signing request and verify the resulting transaction independently. A compromised read path can mislead decisions even when the provider never controls the user's private key."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Know who reads, who signs and who broadcasts",
        "body": "The wallet manages the user interaction and signing process, the RPC service provides network access, and the blockchain network processes transactions. Verify each stage and never disclose wallet secrets."
      },
      {
        "type": "practical-action",
        "title": "Map a wallet interaction safely",
        "items": [
          "Choose a wallet and a public blockchain network; use documentation or a demonstration environment rather than sending funds.",
          "Draw or list the path from user action to wallet request, RPC endpoint, network processing and explorer display.",
          "Mark which stage reads public data, which stage signs and which stage broadcasts a signed transaction.",
          "Identify what the RPC provider may observe and what it should never receive, such as a recovery phrase or private key.",
          "Review a sample wallet transaction preview and list the destination, asset, amount, fee and contract action where applicable.",
          "Explain why connecting a wallet is not the same as approving a token allowance or signing a transaction.",
          "Do not connect to an unknown site, reveal wallet secrets or sign a live transaction for this exercise."
        ]
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M26-L04-Q01",
        "prompt": "Which component normally performs the private-key signing operation in a wallet transaction flow?",
        "options": [
          "The wallet or trusted signing device",
          "A public blockchain explorer",
          "A random RPC website",
          "A token price feed"
        ],
        "correctOption": 0,
        "explanation": "The wallet or trusted signing component uses the key to sign an authorised transaction. The RPC provider should receive the signed transaction for broadcast, not the private key."
      },
      {
        "id": "CT-A07-M26-L04-Q02",
        "prompt": "What does an RPC provider commonly do in a wallet communication flow?",
        "options": [
          "Provides network data and may relay signed transactions",
          "Creates and stores the user's recovery phrase",
          "Guarantees the market value of tokens",
          "Reverses confirmed blockchain transfers"
        ],
        "correctOption": 0,
        "explanation": "An RPC service gives the wallet access to node methods and may broadcast transaction data that has already been signed."
      },
      {
        "id": "CT-A07-M26-L04-Q03",
        "prompt": "A decentralised application is connected to a wallet and then requests a token approval. What should the user understand?",
        "options": [
          "The approval is a separate authorisation that must be reviewed",
          "The initial connection automatically makes every later request safe",
          "The approval is always a read-only balance check",
          "The RPC provider has already signed on the user's behalf"
        ],
        "correctOption": 0,
        "explanation": "A token approval can grant a contract permission to spend tokens. It is separate from connecting the wallet and must be checked before signing."
      },
      {
        "id": "CT-A07-M26-L04-Q04",
        "prompt": "A wallet shows a transaction hash immediately after submission. What is the most accurate next step?",
        "options": [
          "Check the transaction on a trusted explorer for the same network and review its status",
          "Assume the recipient has received a final payment",
          "Send the same amount again immediately",
          "Share the recovery phrase with the RPC provider"
        ],
        "correctOption": 0,
        "explanation": "A submission response or hash does not alone establish confirmation or receipt. Verify the transaction's network, status and relevant details."
      }
    ]
  },
  "CT-A07-M26-L05": {
    "lessonId": "CT-A07-M26-L05",
    "version": "1.0",
    "estimatedMinutes": 24,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A wallet's network configuration determines where it reads blockchain data and where it may submit signed transactions. A deceptive or faulty configuration can show misleading information, disrupt transactions, expose request metadata or steer a user toward an unintended network. Learning to validate every part of a network profile is an essential wallet-safety skill."
      },
      {
        "type": "heading",
        "text": "What a network configuration contains"
      },
      {
        "type": "paragraph",
        "text": "A custom network profile commonly includes a display name, RPC endpoint, chain ID or network identifier, native currency symbol, and block-explorer URL. Wallets may also store details such as network type or supported features. These fields work together: a familiar display name does not prove that the endpoint or identifier is correct."
      },
      {
        "type": "bullet-list",
        "title": "Configuration fields to understand",
        "items": [
          "Network name: a human-readable label that can be chosen by whoever adds the profile; it is not proof of authenticity.",
          "Chain ID or network identifier: a technical identifier used by compatible networks and tools to distinguish chain contexts.",
          "RPC endpoint: the service address through which a wallet requests network data or submits signed transactions.",
          "Native currency symbol: a display label for the network's native asset; symbols can be reused and are not unique identifiers.",
          "Block-explorer URL: the web interface used to inspect blocks, addresses and transactions for a particular network.",
          "Network environment: whether the profile points to a production mainnet, testnet, development network or private chain."
        ]
      },
      {
        "type": "heading",
        "text": "Why a configuration can be suspicious"
      },
      {
        "type": "paragraph",
        "text": "A configuration may be deliberately malicious, compromised, outdated, incorrectly copied or simply unreliable. An endpoint can return stale or misleading data, fail to relay transactions, selectively refuse requests or collect metadata such as IP addresses and queried wallet addresses. A custom RPC is not automatically malicious; the important questions are who operates it, why it is needed and whether its details can be independently verified."
      },
      {
        "type": "bullet-list",
        "title": "Warning signs that deserve investigation",
        "items": [
          "The RPC URL arrives through an unsolicited direct message, giveaway post or unofficial support account.",
          "The chain ID conflicts with the network's independently located official documentation.",
          "The explorer URL uses a lookalike domain, misspelling or unrelated website.",
          "The network name and currency symbol imitate a well-known chain but the endpoint has no verified provenance.",
          "A tutorial pressures users to ignore wallet warnings or switch networks immediately to claim a reward.",
          "The endpoint repeatedly returns data that differs from trusted sources without a clear technical explanation.",
          "A setup page asks for a recovery phrase, private key, wallet password or one-time code.",
          "The wallet's network list or default selection changes unexpectedly."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "A label is not an identity check",
        "body": "Anyone can name a custom network profile after a famous blockchain. Verify the technical identifier, endpoint provenance and explorer independently; never rely on a logo, ticker or display name alone."
      },
      {
        "type": "heading",
        "text": "Understand chain ID mismatches"
      },
      {
        "type": "paragraph",
        "text": "On networks that use chain IDs, the identifier helps wallets and applications distinguish transaction contexts and protect against certain replay risks. A mismatch between a claimed network and its documented chain ID is a reason to stop and investigate. However, chain IDs are not globally unique proof of trust: a malicious or private network can use a copied identifier. Validate the endpoint and the network's official provenance as well."
      },
      {
        "type": "paragraph",
        "text": "Do not assume that a matching chain ID makes every other field safe. An endpoint may still be controlled by an untrusted operator, and a misleading explorer can display information from a different source. Treat network verification as a collection of checks rather than a single-number test."
      },
      {
        "type": "heading",
        "text": "Evaluate the RPC endpoint and its operator"
      },
      {
        "type": "paragraph",
        "text": "An RPC endpoint is a service interface, not the blockchain itself. The operator may be a network organisation, a recognised infrastructure provider, an application provider or an unknown third party. The provider can potentially observe request timing, IP address and queried public addresses. It should not need your recovery phrase or private key to answer normal network requests."
      },
      {
        "type": "bullet-list",
        "title": "Questions to ask about an endpoint",
        "items": [
          "Can you find the endpoint in documentation reached through the project's independently verified website?",
          "Is the operator identified, and does it explain service terms, privacy practices and availability?",
          "Does the endpoint use an expected secure transport such as HTTPS or an appropriately secured WebSocket connection?",
          "Does the domain exactly match the documented provider domain, without lookalike characters or unexpected redirects?",
          "Are API keys required, and do the provider's terms explain how those keys and request logs are handled?",
          "Can important network information be cross-checked through another trusted provider or explorer?"
        ]
      },
      {
        "type": "heading",
        "text": "Check the explorer separately"
      },
      {
        "type": "paragraph",
        "text": "A block explorer is an interface for viewing network information. It is not the network's authority simply because it displays a familiar logo or a transaction hash. A deceptive explorer may imitate a real service, show misleading token information or encourage users to connect a wallet and sign an unrelated message."
      },
      {
        "type": "steps",
        "title": "Inspect an explorer link safely",
        "items": [
          "Reach the project's official website independently rather than following an unsolicited shortened link.",
          "Use its published documentation to locate the recommended explorer domain.",
          "Read the domain carefully, including spelling, subdomains and the registered domain ending.",
          "Check that the explorer identifies the intended network and that its chain data is consistent with another trusted source.",
          "Do not connect a wallet merely to view public blocks, addresses or transaction hashes.",
          "Treat pop-ups asking for recovery words, private keys or urgent wallet synchronisation as unsafe."
        ]
      },
      {
        "type": "scenario",
        "title": "The Uyo token reward configuration",
        "setting": "A small business owner in Uyo sees a social media post announcing a limited token reward for early participants.",
        "situation": "The post instructs users to add a custom network. It supplies a network name resembling a familiar chain, a chain ID, an RPC URL and an explorer link. The details do not appear in the project's official documentation. A reply from an account claiming to be support says the reward expires in ten minutes.",
        "evidence": [
          "The reward deadline creates pressure to act before checking the details.",
          "The network configuration is published only in a social media post.",
          "The explorer domain differs from the domain linked by the project's official website.",
          "The support account is contacting users in replies and has not been independently verified.",
          "The claim page requests a wallet connection and a separate transaction signature."
        ],
        "decision": "Should the business owner add the network and sign the claim before the deadline?",
        "consequence": "The user may rely on an untrusted endpoint or approve a transaction whose purpose and destination have not been verified.",
        "response": "Do not proceed. Preserve the post and URLs, then independently visit the project's known official website and documentation. Compare every network field and verify the support channel. Evaluate any wallet signature separately; do not sign an unexplained claim transaction."
      },
      {
        "type": "heading",
        "text": "Distinguish a custom network from a malicious network"
      },
      {
        "type": "paragraph",
        "text": "Custom network support is a legitimate feature. Developers use private networks, testnets and specialist infrastructure; organisations may also operate trusted endpoints for their applications. The presence of a custom RPC alone does not establish wrongdoing. The risk comes from unverified provenance, inconsistent technical details, suspicious requests or behaviour that cannot be explained."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the source, not just the settings",
        "body": "A technically plausible configuration can still point to an untrusted operator. Confirm who published it, why it is needed and whether independent evidence supports it."
      },
      {
        "type": "heading",
        "text": "A disciplined network configuration validation process"
      },
      {
        "type": "steps",
        "title": "Validate before adding or using a network",
        "items": [
          "Identify the exact blockchain project and intended environment: mainnet, testnet or private network.",
          "Navigate independently to the project's official website and locate its network documentation.",
          "Compare the network name and chain ID with the documented values, while remembering that neither is sufficient alone.",
          "Compare the full RPC hostname and path with the published endpoint; inspect the domain carefully.",
          "Confirm the provider's identity, privacy terms, availability and any API-key requirements.",
          "Verify the explorer URL independently and confirm it supports the same network.",
          "Check the native currency symbol and fee expectations against authoritative documentation.",
          "Where practical, cross-check chain identity and public data through a separate trusted source.",
          "Add the configuration only if its provenance and purpose are clear; otherwise leave it out and ask the provider through a verified channel.",
          "After adding it, confirm the selected network before viewing balances or preparing any transaction."
        ]
      },
      {
        "type": "heading",
        "text": "What to do when the fields do not match"
      },
      {
        "type": "paragraph",
        "text": "Stop before connecting to a decentralised application, signing a message or broadcasting a transaction. Record which fields differ and where each value came from. A mismatch may be a documentation error or a legitimate network update, but it should be resolved through an authoritative channel rather than guessed."
      },
      {
        "type": "steps",
        "title": "Resolve a configuration discrepancy",
        "items": [
          "Do not use the questionable profile for financial activity while the discrepancy remains unresolved.",
          "Capture the displayed network name, chain ID, RPC hostname and explorer URL without exposing secrets.",
          "Compare the details with current official documentation and check whether a documented migration or endpoint change exists.",
          "Contact the network or wallet provider using contact details obtained independently.",
          "If the configuration is confirmed as wrong or untrusted, remove it using the wallet's normal settings and select a verified network.",
          "Recheck the wallet's selected network and recent activity before continuing."
        ]
      },
      {
        "type": "heading",
        "text": "If you already added a suspicious RPC"
      },
      {
        "type": "paragraph",
        "text": "Adding an endpoint does not by itself prove that funds have been stolen. The next steps depend on what happened afterward. Stop relying on the endpoint, avoid signing further requests and determine whether you only added a profile, connected a site, signed a message, approved a token allowance or submitted a transaction. These actions have different consequences."
      },
      {
        "type": "steps",
        "title": "Contain and investigate",
        "items": [
          "Stop using the suspicious network profile and disconnect from unfamiliar applications through the wallet's trusted interface.",
          "Preserve the configuration values, source message, website address, timestamps and relevant screenshots.",
          "Reconnect only through a network configuration obtained from independently verified documentation or a trusted provider.",
          "Review recent wallet activity and inspect transaction hashes on a trusted explorer for the correct network.",
          "If you signed a token approval, inspect and revoke unnecessary allowances using a trusted wallet or network tool; understand that revocation itself may require a transaction fee.",
          "If you signed an unfamiliar transaction or message, identify exactly what was authorised and assess any resulting permissions or transfers.",
          "If you exposed a recovery phrase or private key, treat the wallet as compromised and seek a safe migration plan using a clean, trusted device; do not enter the phrase into a support form.",
          "Report suspected fraud to the relevant wallet, provider or platform through independently verified channels."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never disclose wallet secrets to configure an RPC",
        "body": "Normal network configuration requires public network details and, sometimes, a provider API key. It does not require a recovery phrase or private key. Anyone requesting those secrets is asking for control of the wallet."
      },
      {
        "type": "heading",
        "text": "Preserve evidence without increasing risk"
      },
      {
        "type": "paragraph",
        "text": "Evidence can help a wallet provider, investigator or platform understand what happened. Keep original links and screenshots where safe, record the time and source of the configuration, and note the exact action taken. Do not revisit a suspicious page merely to collect more evidence, download unknown files or share sensitive wallet information."
      },
      {
        "type": "bullet-list",
        "title": "Useful evidence to preserve",
        "items": [
          "The original post, message or tutorial and the account that shared it.",
          "The exact network name, chain ID, RPC hostname and explorer URL shown in the wallet.",
          "The time the profile was added and any later connection or signing events.",
          "Transaction hashes, public wallet addresses and relevant explorer records.",
          "Screenshots of warnings, unexpected prompts or configuration changes.",
          "Support case references and the independently verified channels used to report the incident."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Assess configuration as a trust boundary",
        "body": "For a security analyst, an RPC provider is an external dependency in the wallet's data path. Assessment should cover endpoint provenance, transport security, chain identity, response consistency, privacy exposure, availability and change control. A correct chain identifier does not prove that every response is honest; compare critical observations with independent evidence and document uncertainty."
      },
      {
        "type": "heading",
        "text": "Common mistakes to avoid"
      },
      {
        "type": "bullet-list",
        "title": "Do not",
        "items": [
          "Treat a custom RPC as malicious solely because it is custom.",
          "Treat a familiar network name, currency ticker or logo as proof of authenticity.",
          "Assume a matching chain ID establishes provider trust.",
          "Use an explorer link simply because it appears beside an RPC URL in a message.",
          "Ignore a mismatch because a reward or deadline creates urgency.",
          "Connect a wallet or sign a transaction just to test whether a network profile works.",
          "Delete all messages and configuration evidence before recording what happened.",
          "Share a recovery phrase, private key, password or one-time code with an endpoint operator or support account."
        ]
      },
      {
        "type": "scenario",
        "title": "A wallet shows a different balance after changing RPC",
        "setting": "A learner in Calabar adds an RPC recommended in an online discussion and notices that the wallet's displayed token balance changes.",
        "situation": "The learner assumes the new balance is definitive and is about to send funds. A second trusted source shows a different result, while the custom endpoint's operator is unknown.",
        "evidence": [
          "The balance changed after the data provider changed, not after a verified transfer.",
          "The endpoint's operator and provenance are unclear.",
          "A second source reports different public network data.",
          "No transaction hash explains a change in the underlying account state."
        ],
        "decision": "Should the learner trust the new balance and proceed with a transfer?",
        "consequence": "The user could make a financial decision based on stale, incomplete or misleading information.",
        "response": "Pause the transfer. Restore a verified endpoint, check the selected network and compare the relevant address and token data on a trusted explorer. Record the discrepancy and investigate before taking action."
      },
      {
        "type": "heading",
        "text": "Practical configuration review"
      },
      {
        "type": "paragraph",
        "text": "You can practise validation without adding a network or connecting a wallet. Use a public network's official documentation as the reference and compare it with a sample configuration supplied by your instructor. Mark each field as matching, mismatching or not independently verified. Do not treat an unknown value as correct merely because it looks realistic."
      },
      {
        "type": "practical-action",
        "title": "Complete a safe network configuration audit",
        "items": [
          "Select a public blockchain network and navigate independently to its official documentation.",
          "Record the documented chain ID or network identifier, RPC endpoint, native currency symbol and explorer domain where these are published.",
          "Create a comparison table for a sample configuration; label every field as match, mismatch or unverified.",
          "Explain why a matching chain ID alone does not prove that an RPC operator is trustworthy.",
          "Identify what public metadata an RPC provider may observe and what secrets it must never request.",
          "Write a short response plan for a wallet that already contains an unverified custom network.",
          "Preserve the source and comparison notes, but do not add the sample endpoint, connect a wallet, sign a message or send funds."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Stop, verify, then connect",
        "body": "Confirm the provenance of the network profile, validate every relevant field and investigate discrepancies before relying on its data. A safe configuration never requires your recovery phrase or private key."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M26-L05-Q01",
        "prompt": "Which statement about a custom RPC endpoint is most accurate?",
        "options": [
          "Every custom RPC is malicious",
          "A custom RPC can be legitimate, but its operator and configuration must be verified",
          "A familiar network name proves the endpoint is safe",
          "An RPC endpoint must receive the wallet recovery phrase"
        ],
        "correctOption": 1,
        "explanation": "Custom endpoints are used for legitimate development and infrastructure purposes. Verify provenance, technical details and provider trust rather than assuming every custom endpoint is safe or malicious."
      },
      {
        "id": "CT-A07-M26-L05-Q02",
        "prompt": "A network profile has the expected chain ID, but its RPC domain is not documented by the project. What should you do?",
        "options": [
          "Trust it because the chain ID matches",
          "Use it only for large transfers",
          "Pause and independently verify the endpoint and its operator",
          "Enter the recovery phrase so the wallet can validate it"
        ],
        "correctOption": 2,
        "explanation": "A chain ID alone does not prove endpoint authenticity. Verify the provider and full configuration through independent authoritative sources."
      },
      {
        "id": "CT-A07-M26-L05-Q03",
        "prompt": "Which information should a normal RPC setup never require?",
        "options": [
          "A public RPC URL",
          "A network identifier",
          "A recovery phrase or private key",
          "A public explorer URL"
        ],
        "correctOption": 2,
        "explanation": "Recovery phrases and private keys control wallet assets. They are not needed to configure a network endpoint."
      },
      {
        "id": "CT-A07-M26-L05-Q04",
        "prompt": "You added an unfamiliar RPC and then noticed a different token balance. What is the safest response?",
        "options": [
          "Immediately send the displayed balance",
          "Trust the endpoint because the wallet accepted it",
          "Pause, return to a verified endpoint and cross-check the data independently",
          "Delete all records of the configuration"
        ],
        "correctOption": 2,
        "explanation": "A changed display may reflect different or unreliable data rather than an actual transfer. Stop financial activity, use a trusted endpoint and preserve evidence while investigating."
      }
    ]
  },
  "CT-A07-M26-L06": {
    "lessonId": "CT-A07-M26-L06",
    "version": "1.0",
    "estimatedMinutes": 26,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A transaction hash, a wallet notification or an explorer screenshot is not enough on its own to prove that a payment reached the intended destination. Reliable verification connects the network identity, transaction record, asset, recipient and receiving service requirements. This lesson builds a repeatable method for checking that evidence before you declare a transfer successful."
      },
      {
        "type": "heading",
        "text": "Start with the correct network context"
      },
      {
        "type": "paragraph",
        "text": "Every transaction belongs to a particular blockchain network or ledger. Before searching for a transaction, identify the network the sender actually used. Confirm whether it is mainnet, testnet or another environment, and compare its network identifier with authoritative documentation. A valid hash on the wrong network does not establish that the intended recipient has been paid."
      },
      {
        "type": "bullet-list",
        "title": "Establish network identity",
        "items": [
          "Network name and chain ID or other network identifier, where applicable.",
          "Mainnet, testnet or private-network environment.",
          "The endpoint or provider used to obtain the data and its provenance.",
          "An explorer that explicitly supports the same network.",
          "The relevant asset contract or official asset identifier, where tokens are involved.",
          "The recipient's supported network and deposit requirements."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Verify context before interpreting evidence",
        "body": "A transaction hash is meaningful only when you know which network to search. Similar-looking addresses and token symbols do not make separate networks interchangeable."
      },
      {
        "type": "heading",
        "text": "Understand what a transaction hash proves"
      },
      {
        "type": "paragraph",
        "text": "A transaction hash, sometimes called a transaction ID, is a value used to identify a submitted transaction on a particular network. It lets a user or analyst locate a transaction record. Possessing a hash does not prove that the transaction succeeded, reached the intended recipient, received sufficient confirmation or satisfied a merchant's deposit rules."
      },
      {
        "type": "bullet-list",
        "title": "A hash alone does not prove",
        "items": [
          "That the transaction is on the intended network.",
          "That it was accepted or included in a block.",
          "That it succeeded rather than reverted or failed.",
          "That the recipient address is correct.",
          "That the asset contract or token is genuine.",
          "That the receiving exchange or service has credited the deposit.",
          "That the payment is final under the network's rules."
        ]
      },
      {
        "type": "heading",
        "text": "Read the transaction record carefully"
      },
      {
        "type": "paragraph",
        "text": "When you open a transaction on a trusted explorer, inspect the record rather than relying on a green status label or a screenshot. Explorer terminology varies by network. Some networks expose a transaction receipt and execution status; others use different confirmation or finality models. Interpret the fields according to the network's documentation."
      },
      {
        "type": "bullet-list",
        "title": "Important transaction fields",
        "items": [
          "Transaction hash: the identifier you searched for; compare it character for character with the supplied hash.",
          "Status: pending, confirmed, failed, reverted or another network-specific state.",
          "Block or ledger reference: where the transaction was recorded, if included.",
          "From or sender: the account that initiated the transaction.",
          "To or recipient: the destination account or contract; for token transfers, inspect the transfer event or decoded call too.",
          "Asset: native coin or token, including the token contract or trusted asset identifier where relevant.",
          "Amount: the exact quantity and units, not merely an approximate fiat display.",
          "Network fee: the fee paid or charged for processing; this is not necessarily part of the amount received.",
          "Timestamp: the explorer's recorded time, interpreted with its timezone and network context.",
          "Confirmations or finality indicator: evidence of how far the transaction has progressed under that network's rules."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish transaction states"
      },
      {
        "type": "paragraph",
        "text": "A wallet may display a transaction immediately after it is submitted, before the network has included it in a block. Status labels differ across networks and interfaces, so read the explorer's explanation and the chain's finality model. Do not treat a pending state as completed payment."
      },
      {
        "type": "bullet-list",
        "title": "Common status meanings",
        "items": [
          "Pending: the transaction has been submitted or observed but is not yet included or settled according to the network's process.",
          "Confirmed or included: the transaction has been recorded in a block or ledger update; additional confirmations may still matter.",
          "Failed or reverted: the transaction did not complete the intended state change, although a network fee may still have been charged.",
          "Finalised: the network's finality rules indicate that the record has reached the relevant final state; the exact meaning depends on the chain.",
          "Dropped or replaced: a transaction may no longer be active in the expected way, for example after a replacement or expiry mechanism; verify current network behaviour."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Pending is not paid",
        "body": "Do not release goods, close an invoice or announce receipt solely because a sender shows a pending transaction or a newly generated hash. Apply the recipient's confirmation requirements."
      },
      {
        "type": "heading",
        "text": "Verify native-asset and token transfers differently"
      },
      {
        "type": "paragraph",
        "text": "A native-asset transfer may be represented directly in the transaction's value field. A token transfer is commonly executed through a token contract, so the transaction's top-level destination may be the token contract rather than the recipient. Inspect the decoded transaction details or transfer events to identify the actual token, recipient and amount."
      },
      {
        "type": "bullet-list",
        "title": "Token-specific checks",
        "items": [
          "Verify the token contract address or official asset identifier on the correct network.",
          "Check the transfer event or decoded call for the recipient and amount.",
          "Distinguish token decimals and base units from the human-readable display.",
          "Check for multiple transfer events if one transaction performs several actions.",
          "Do not rely on a token name, ticker, logo or price alone; unrelated tokens can imitate familiar assets."
        ]
      },
      {
        "type": "heading",
        "text": "Check the recipient, not just the sender's claim"
      },
      {
        "type": "paragraph",
        "text": "Compare the destination shown in the transaction record with the exact address or deposit instructions supplied by the recipient. For a business or exchange, verify that the receiving account supports that asset on that network and whether a memo, tag or other reference is required. A transfer to a valid address can still be wrong for the intended service."
      },
      {
        "type": "steps",
        "title": "Recipient and payment comparison",
        "items": [
          "Obtain the recipient's current deposit instructions through its official application or independently verified website.",
          "Compare the full destination address, not only the first and last few characters shown in a cropped screenshot.",
          "Confirm the exact asset and network combination accepted by the recipient.",
          "Check whether a memo, destination tag, payment reference or other identifier is required.",
          "Compare the on-chain amount with the invoice or expected payment, accounting for units and any fees.",
          "Confirm the receiving service's stated confirmation threshold and crediting process."
        ]
      },
      {
        "type": "scenario",
        "title": "A freelancer receives a payment hash",
        "setting": "A freelance designer in Port Harcourt is expecting payment from a client for completed work.",
        "situation": "The client sends a transaction hash and a screenshot showing a successful transfer. The designer searches the hash and finds a real transaction, but the explorer shows a different network and a token with a similar ticker to the agreed asset.",
        "evidence": [
          "The hash resolves to a real transaction, but on a network not listed in the payment agreement.",
          "The token ticker resembles the agreed asset, but its contract identifier is different.",
          "The recipient service only supports deposits on the agreed network.",
          "The screenshot does not show the full destination or token contract."
        ],
        "decision": "Should the designer mark the invoice as paid because the hash exists and the screenshot says successful?",
        "consequence": "The designer may release work or close the invoice even though the intended receiving account has not received a supported deposit.",
        "response": "Do not mark the invoice paid yet. Verify the network, token contract, recipient address and amount against the original instructions. Ask the client to resolve the mismatch through the established payment channel and confirm receipt with the receiving service."
      },
      {
        "type": "heading",
        "text": "Use more than one source intelligently"
      },
      {
        "type": "paragraph",
        "text": "Independent verification can reduce reliance on one faulty interface, but opening several websites does not automatically create independent evidence. Different explorers may use the same underlying node provider or indexing service. Understand what each source can establish and whether it shares the same data dependency."
      },
      {
        "type": "bullet-list",
        "title": "Useful evidence sources",
        "items": [
          "Official network documentation for chain identity, finality and transaction interpretation.",
          "A reputable explorer that supports the exact network and exposes transaction details.",
          "A second independent explorer or provider for cross-checking important observations.",
          "The wallet's own transaction history, treated as an interface record rather than sole proof.",
          "The recipient's official deposit history or merchant system for application-level crediting.",
          "A verified support channel when a service's deposit requirements or status remain unclear."
        ]
      },
      {
        "type": "heading",
        "text": "A complete transaction verification workflow"
      },
      {
        "type": "steps",
        "title": "Follow these checks in order",
        "items": [
          "Identify the intended network and confirm the mainnet or testnet environment.",
          "Obtain the exact transaction hash from the sender or wallet history.",
          "Navigate independently to a trusted explorer for that network; do not rely on an unsolicited explorer link.",
          "Search the exact hash and confirm that the record belongs to the expected network.",
          "Inspect the status, block or ledger reference, and confirmation or finality information.",
          "Compare sender, recipient, asset, token contract, amount, units and fee with the original instruction.",
          "For token transfers, inspect the actual transfer event or decoded action rather than assuming the top-level transaction destination is the recipient.",
          "Compare the destination and asset/network combination with the recipient's official requirements.",
          "Cross-check material details with another suitably independent source when the value or risk justifies it.",
          "Confirm application-level receipt with the receiving service before marking the payment complete.",
          "Preserve the hash and relevant evidence, and document any unresolved discrepancy."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise misleading proof of payment"
      },
      {
        "type": "bullet-list",
        "title": "Common forms of false or incomplete proof",
        "items": [
          "A cropped screenshot hiding the network, recipient or asset contract.",
          "A genuine transaction hash from an unrelated network.",
          "A pending transaction presented as completed.",
          "A successful transaction that sends a different token or amount.",
          "A transfer to the wrong address or an unsupported deposit network.",
          "A fake explorer page that imitates a known service.",
          "A wallet notification or edited image without independently verifiable transaction data.",
          "A real on-chain transfer that has not yet been credited by the recipient's service."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A real transaction can still be the wrong payment",
        "body": "Authenticity of the transaction record and correctness of the payment are separate questions. Verify both before accepting a payment as complete."
      },
      {
        "type": "heading",
        "text": "Understand confirmation and finality"
      },
      {
        "type": "paragraph",
        "text": "Some networks provide probabilistic confirmation, where confidence increases as more blocks are built on top of the transaction. Other networks use protocol mechanisms that provide stronger finality under defined assumptions. Exchanges and merchants may set their own confirmation thresholds to manage risk. Do not invent a universal number of confirmations; follow the network's and recipient's documented requirements."
      },
      {
        "type": "professional-insight",
        "title": "Separate on-chain status from business settlement",
        "body": "An analyst should report what the chain shows and what the receiving service confirms as distinct findings. A transaction can be included on-chain while a centralised exchange deposit remains pending review, below its confirmation threshold or unsupported. Record the source and time for each conclusion."
      },
      {
        "type": "heading",
        "text": "Preserve a clear evidence record"
      },
      {
        "type": "paragraph",
        "text": "When a payment is disputed, retain enough information to reproduce the verification without exposing secrets. Record the network, hash, explorer domain, timestamp checked and the fields that matched or differed. Keep original screenshots and messages where safe, but do not treat them as substitutes for independently retrieved records."
      },
      {
        "type": "bullet-list",
        "title": "Evidence checklist",
        "items": [
          "Exact transaction hash and network identifier.",
          "Trusted explorer domain and time of inspection.",
          "Status, block reference and confirmation or finality information.",
          "Sender, recipient, asset contract or identifier, amount and fee.",
          "Original payment instruction or invoice and the receiving service's supported network.",
          "Any discrepancy, follow-up communication and support case reference."
        ]
      },
      {
        "type": "heading",
        "text": "Respond when the evidence does not match"
      },
      {
        "type": "steps",
        "title": "A safe discrepancy response",
        "items": [
          "Pause the payment decision; do not release goods, credentials or completed deliverables based only on incomplete proof.",
          "Record the exact mismatch, such as wrong network, recipient, asset, amount or transaction state.",
          "Recheck the transaction on the correct network using an independently reached trusted explorer.",
          "Ask the sender to clarify through the existing trusted communication channel; do not use new contact details supplied in a suspicious message.",
          "Confirm deposit requirements and receipt directly with the recipient service.",
          "Preserve records and escalate suspected fraud through verified support or reporting channels.",
          "Do not share recovery phrases, private keys or one-time codes while resolving the issue."
        ]
      },
      {
        "type": "scenario",
        "title": "The transaction is confirmed but the deposit is missing",
        "setting": "A small online retailer in Calabar accepts a digital-asset payment for an order.",
        "situation": "The transaction appears confirmed on a trusted explorer and the amount seems correct. The retailer's exchange account has not credited the deposit. The sender insists that the retailer should release the goods immediately.",
        "evidence": [
          "The transaction is confirmed on-chain on the expected network.",
          "The receiving exchange's deposit history does not show a completed credit.",
          "The exchange's published policy requires additional confirmations or a supported deposit route.",
          "The sender's screenshot does not establish that the exchange has credited the account."
        ],
        "decision": "Should the retailer release the goods solely because the explorer says confirmed?",
        "consequence": "The retailer may take on avoidable settlement risk if the receiving service has not completed its own deposit process.",
        "response": "Follow the retailer's payment policy and the exchange's documented confirmation requirements. Preserve the hash and on-chain evidence, check the deposit status through the official account and verified support, and release the order only when the required receipt condition is met."
      },
      {
        "type": "heading",
        "text": "Avoid unsafe verification shortcuts"
      },
      {
        "type": "bullet-list",
        "title": "Never use these shortcuts",
        "items": [
          "Do not enter a recovery phrase into an explorer or transaction-verification website.",
          "Do not install unknown browser extensions or mobile applications to reveal a transaction.",
          "Do not connect a wallet just to inspect public transaction data.",
          "Do not sign a message or transaction to prove that you received a payment.",
          "Do not assume that a sender's screenshot, voice note or urgency establishes settlement.",
          "Do not resend funds merely because a transaction is pending; first determine its actual network state and replacement rules."
        ]
      },
      {
        "type": "practical-action",
        "title": "Verify a public transaction without using a wallet",
        "items": [
          "Choose a publicly documented transaction on a blockchain network, or use a sample hash supplied by your instructor.",
          "Independently navigate to a reputable explorer that supports the correct network.",
          "Record the network, hash, status, block reference and confirmation or finality information shown.",
          "Identify the sender, recipient, asset and amount; for a token transfer, inspect the contract or transfer event.",
          "Compare the record with a sample payment instruction and mark each field as match, mismatch or not verifiable.",
          "Cross-check one or more material details through an independent source where available, and note any shared data-provider limitations.",
          "Write a short conclusion distinguishing what the blockchain record proves from what a receiving service would still need to confirm.",
          "Do not connect a wallet, sign anything, enter secrets or send funds during this exercise."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the network, the transaction and the receipt",
        "body": "A reliable payment decision checks the correct chain, exact transaction, status, recipient, asset and amount—and then confirms that the receiving service has credited it under its own rules. Stop, verify and preserve evidence before you trust the claim."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M26-L06-Q01",
        "prompt": "What does a transaction hash establish by itself?",
        "options": [
          "That the intended recipient has received final payment",
          "An identifier that can be used to locate a transaction record on a particular network",
          "That a transaction succeeded on every blockchain",
          "That an exchange has credited a deposit"
        ],
        "correctOption": 1,
        "explanation": "A hash identifies a transaction record. You must still verify its network, status, details and whether the recipient's service has credited it."
      },
      {
        "id": "CT-A07-M26-L06-Q02",
        "prompt": "A token transfer appears in an explorer, but the top-level transaction destination is a contract address. What should you inspect?",
        "options": [
          "Only the sender's wallet balance",
          "The token transfer event or decoded action to identify the actual recipient and amount",
          "The token logo alone",
          "The sender's screenshot"
        ],
        "correctOption": 1,
        "explanation": "Token transfers are commonly executed through a token contract. Inspect the transfer event or decoded call to verify the recipient, asset and amount."
      },
      {
        "id": "CT-A07-M26-L06-Q03",
        "prompt": "An explorer shows a transaction as pending. What is the safest conclusion?",
        "options": [
          "The payment is final",
          "The recipient has definitely been credited",
          "The transaction has not yet reached the relevant completed state; verify its progress and recipient requirements",
          "The sender must immediately submit the same payment again"
        ],
        "correctOption": 2,
        "explanation": "Pending is not the same as confirmed or finalised. Follow the network's status model and the recipient's documented requirements."
      },
      {
        "id": "CT-A07-M26-L06-Q04",
        "prompt": "A transaction is confirmed on-chain, but the receiving exchange has not credited the deposit. What should the recipient do?",
        "options": [
          "Treat the exchange deposit as complete without checking",
          "Follow the exchange's official deposit requirements and confirm receipt through its account or verified support",
          "Share a recovery phrase with the sender",
          "Ignore the network and asset details"
        ],
        "correctOption": 1,
        "explanation": "On-chain confirmation and application-level crediting are separate. Confirm the receiving service's network, asset and confirmation requirements."
      }
    ]
  }

};
