import type { AcademyLessonContentRecord } from "./lesson-content";

export const TOKEN_TROUBLESHOOTING_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A07-M27-L01": {
    "lessonId": "CT-A07-M27-L01",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A token may exist on a blockchain even when your wallet does not display it. Wallet interfaces use network data, token metadata and indexing services to decide what assets to show. A missing display is not automatically proof that funds have disappeared—and adding a token is not proof that it is genuine."
      },
      {
        "type": "heading",
        "text": "Understand token visibility"
      },
      {
        "type": "paragraph",
        "text": "A token is generally represented through a smart contract or another network-specific asset mechanism. A wallet may automatically display well-known assets but omit less common tokens until the user adds or enables their display. Some wallets also hide zero-balance assets, unsupported tokens or assets on networks that are not currently selected."
      },
      {
        "type": "bullet-list",
        "title": "Why a token may not appear",
        "items": [
          "The wallet is connected to a different network from the one where the token exists.",
          "The token is not included in the wallet's default asset list.",
          "The wallet's token metadata or balance index has not updated.",
          "The asset is unsupported by that wallet interface.",
          "The token contract or asset identifier entered is incorrect.",
          "The transfer has not completed, failed or was sent to another address."
        ]
      },
      {
        "type": "heading",
        "text": "Separate display from ownership"
      },
      {
        "type": "paragraph",
        "text": "A wallet's asset list is an interface, not the definitive record of every token associated with an address. To investigate, identify the correct network and use a trusted explorer to check the address and token contract. Even then, a displayed token balance does not establish that the token is valuable, transferable or legitimate."
      },
      {
        "type": "scenario",
        "title": "A token disappears after changing networks",
        "setting": "A user in Calabar opens a wallet after switching from one blockchain network to another.",
        "situation": "A token that was previously visible no longer appears. A message in a group offers a website that promises to restore hidden tokens if the user enters their recovery phrase.",
        "evidence": [
          "The wallet's selected network changed.",
          "The token may exist only on the previous network.",
          "The suggested website is not an independently verified wallet service.",
          "The recovery phrase is not required to check public token visibility."
        ],
        "decision": "Should the user enter the phrase to recover the display?",
        "consequence": "The user may expose wallet control material to a phishing site while the original token remains safely recorded on-chain.",
        "response": "Do not enter the phrase. Return to the expected network, inspect the address on a trusted explorer and consult the wallet's official token-display instructions."
      },
      {
        "type": "heading",
        "text": "Check before adding a token"
      },
      {
        "type": "steps",
        "title": "A safe visibility check",
        "items": [
          "Confirm the wallet address and selected blockchain network.",
          "Check the relevant address on a trusted explorer for that exact network.",
          "Look for the token contract or official asset identifier and the recorded balance.",
          "Confirm the asset identity through official project documentation or another trusted source.",
          "Use the wallet's supported token-import process only after verifying the contract and network.",
          "Refresh or resynchronise the wallet using its official controls; do not install unknown recovery tools.",
          "Remember that visibility does not prove market value, liquidity or project legitimacy."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not use a recovery phrase to fix a missing token display",
        "body": "A token display problem should be investigated using public address, network and contract information. Never enter recovery words into a token checker or unsolicited recovery website."
      },
      {
        "type": "professional-insight",
        "title": "Distinguish chain state from wallet indexing",
        "body": "Analysts compare the chain's token contract and account state with the wallet's metadata and indexing layer. A discrepancy may be a display or indexing issue rather than a change in on-chain ownership."
      },
      {
        "type": "heading",
        "text": "Understand the layers behind a wallet balance"
      },
      {
        "type": "paragraph",
        "text": "A wallet commonly combines several sources of information before showing an asset. It uses the selected network to request account data, may query token contracts or an indexing service, and then presents the result with a name, ticker, logo and estimated value. These layers can update at different times. A delay or error in one layer can make the screen incomplete without changing the underlying network record."
      },
      {
        "type": "bullet-list",
        "title": "The main layers involved in token display",
        "items": [
          "Network selection: determines which blockchain's account and contract data the wallet requests.",
          "Wallet address: identifies the account whose balances and activity are being viewed.",
          "Token contract or asset identifier: distinguishes the particular token from other assets with similar names.",
          "RPC or node connection: provides access to network data requested by the wallet.",
          "Indexer or token list: helps the wallet discover, organise or search for supported assets.",
          "Metadata: supplies presentation details such as a token name, ticker, decimals and logo.",
          "Wallet interface: displays the collected information and may cache some results temporarily."
        ]
      },
      {
        "type": "paragraph",
        "text": "A problem in any one of these layers can affect what appears on screen. For example, an outdated token list may omit an asset, an indexer may be delayed, or the wallet may be showing a different account. This is why a reliable check starts with the network and address, then verifies the asset using independent public information."
      },
      {
        "type": "heading",
        "text": "Distinguish a token from its name and logo"
      },
      {
        "type": "paragraph",
        "text": "A token's displayed name, ticker and logo are labels, not unique proof of identity. Different contracts can use the same or similar names and tickers. A fraudulent token can copy the branding of a recognised project and appear in a wallet after an unsolicited transfer. The contract address or network-specific asset identifier is a more useful technical reference, but it must still be checked against an independently reached official source."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "A familiar ticker is not an identity check",
        "body": "Verify the network and exact contract or asset identifier. Do not rely on a logo, token name, ticker, displayed price or unsolicited message to decide that an asset is genuine."
      },
      {
        "type": "heading",
        "text": "Understand custom token import"
      },
      {
        "type": "paragraph",
        "text": "Some wallets allow a user to add a token manually by entering its contract address or another supported asset identifier. This normally tells the wallet which asset to display; it does not create the token, transfer funds or prove that the project is legitimate. A malicious token can still be imported and displayed if the user supplies its contract details."
      },
      {
        "type": "steps",
        "title": "Verify a token before importing it",
        "items": [
          "Confirm the exact blockchain network on which the asset is meant to exist.",
          "Obtain the contract address or asset identifier from the project's official documentation reached independently.",
          "Compare the identifier character by character with the information shown by a reputable explorer for that network.",
          "Check the token's on-chain details, including the contract address and available supply or holder information where relevant.",
          "Check whether the wallet supports the token standard and network.",
          "Use the wallet's official import function only after the identity checks are complete.",
          "Treat an unfamiliar or unsolicited token as untrusted; do not visit links or sign transactions offered with it."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise misleading token metadata"
      },
      {
        "type": "paragraph",
        "text": "Token metadata is used to make an asset easier to recognise, but names, symbols and images can be chosen or supplied by the token creator or a data provider. A polished logo or a familiar project name does not prove that the contract belongs to that project. Metadata can also be missing, inconsistent or temporarily unavailable."
      },
      {
        "type": "bullet-list",
        "title": "Warning signs when reviewing an unfamiliar token",
        "items": [
          "The token arrived unexpectedly and is accompanied by a message urging you to claim a reward.",
          "The displayed name or ticker resembles a well-known asset but the contract identifier is different.",
          "The token's website asks you to connect a wallet and approve an unexplained transaction to view or unlock it.",
          "A supposed support agent asks for a recovery phrase, private key or one-time authentication code.",
          "The asset's displayed price or value is presented as guaranteed despite no independently verifiable market.",
          "The token directs you to a claim page, airdrop page or recovery tool that you did not seek out."
        ]
      },
      {
        "type": "scenario",
        "title": "A familiar token name hides a different contract",
        "setting": "A cryptocurrency user in Port Harcourt checks a wallet after receiving an unexpected token.",
        "situation": "The wallet displays a ticker and logo resembling a popular project. A message says the token is a reward and instructs the user to visit a claim website and approve a transaction to unlock its value.",
        "evidence": [
          "The token arrived without the user requesting it.",
          "Its contract identifier does not match the identifier published in the project's independently verified documentation.",
          "The claim website was supplied only in the unsolicited message.",
          "The requested approval has not been explained and may grant spending permissions."
        ],
        "decision": "Should the user connect the wallet and approve the claim transaction because the logo looks familiar?",
        "consequence": "The user may authorise a malicious contract or expose the wallet to a phishing flow while the unsolicited token remains harmless if left untouched.",
        "response": "Do not interact with the token or claim link. Compare the contract with official project information, inspect it through a reputable explorer and seek help through the wallet's independently verified support route if needed. Never sign an unexplained transaction."
      },
      {
        "type": "heading",
        "text": "Check whether the balance is actually recorded"
      },
      {
        "type": "paragraph",
        "text": "When a token is missing, use a trusted explorer that supports the correct network. Search for the public wallet address and inspect the token or contract section. Confirm that the explorer is showing the correct chain, account and asset identifier. If the explorer shows no relevant balance, investigate the transaction history and destination details rather than assuming that the wallet interface alone can explain what happened."
      },
      {
        "type": "bullet-list",
        "title": "Details to compare between wallet and explorer",
        "items": [
          "The selected network and its identifier.",
          "The public wallet address, checked in full.",
          "The token contract or asset identifier.",
          "The displayed balance and the units or decimals used.",
          "The transaction hash and its current status, if a transfer was expected.",
          "The destination address recorded by the transaction.",
          "Whether the explorer's information is current and whether the network is experiencing delays."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "An explorer result also needs context",
        "body": "A public explorer is a useful verification source, but confirm that it is the correct explorer for the network and that you are inspecting the correct address and contract. A search result, copied link or token page from an unknown site is not sufficient proof."
      },
      {
        "type": "heading",
        "text": "Understand decimals and displayed quantities"
      },
      {
        "type": "paragraph",
        "text": "Many token systems record balances in base units and use a decimal setting to present a human-readable quantity. A wallet or explorer converts the recorded integer into a displayed amount. If metadata is incorrect or a tool interprets decimals incorrectly, the quantity shown may be confusing or misleading. Do not make a payment, sale or transfer decision based only on a surprising display; compare the asset details and use trusted documentation."
      },
      {
        "type": "paragraph",
        "text": "For example, a token configured with six decimal places represents one whole token as one million base units. A token with eighteen decimal places uses a different scale. The decimal setting changes how the balance is displayed; it does not by itself establish the token's market value or legitimacy."
      },
      {
        "type": "heading",
        "text": "Use a controlled troubleshooting sequence"
      },
      {
        "type": "steps",
        "title": "A safe sequence for a missing or unexpected token",
        "items": [
          "Pause. Do not click unsolicited recovery, claim or synchronisation links.",
          "Confirm the wallet account and selected network.",
          "Check the public address on a reputable explorer for that network.",
          "If a transfer was expected, obtain the transaction hash from the sender through a trusted channel and inspect its status and destination.",
          "Verify the token contract or asset identifier using independent official information.",
          "Check whether the wallet supports the network and asset, then follow its official display or import instructions.",
          "Refresh the wallet only through its built-in controls or official documentation.",
          "If the evidence remains inconsistent, contact verified wallet support with non-secret diagnostic details."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Separate observation from conclusion",
        "body": "A wallet screenshot records what an interface displayed at a particular moment. It does not independently prove token authenticity, ownership, liquidity or successful receipt. An analyst records the selected network, public address, contract identifier, transaction hash and source used for verification before concluding whether the issue is a display problem, a transfer problem or a suspicious asset."
      },
      {
        "type": "practical-action",
        "title": "Perform a safe token-visibility investigation",
        "items": [
          "Use a public example address or a wallet address you control; never publish private account information.",
          "Select a reputable explorer for the exact blockchain network.",
          "Identify the network, public address and token contract or asset identifier.",
          "Compare the token identity with official project documentation reached independently.",
          "Record whether the issue appears to be network selection, wallet support, metadata, indexing or transaction status.",
          "Write down one safe next step and one action you must avoid.",
          "Do not connect a wallet, sign a transaction, approve a contract, send funds or reveal a recovery phrase during this exercise."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the asset, not just the display",
        "body": "A wallet screen is a useful interface, but it is not the final authority on token identity or value. Check the correct network, public address and exact asset identifier, and never use wallet secrets to solve a display problem."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "A hidden token is not automatically a lost token",
        "body": "Check the network, address and verified token contract before taking action. Never disclose wallet secrets to restore a display."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M27-L01-Q01",
        "prompt": "Why might a token not appear in a wallet?",
        "options": [
          "The wallet may be on another network or may not display the token by default",
          "All tokens disappear after a phone restart",
          "The recovery phrase has expired",
          "A token cannot exist without a logo"
        ],
        "correctOption": 0,
        "explanation": "Network selection, token support and indexing can affect wallet visibility."
      },
      {
        "id": "CT-A07-M27-L01-Q02",
        "prompt": "What is a reliable first step when a token is missing?",
        "options": [
          "Enter the recovery phrase into a checker",
          "Check the address and correct network on a trusted explorer",
          "Install an unknown recovery app",
          "Send a small payment to the token website"
        ],
        "correctOption": 1,
        "explanation": "Use public address and network information to investigate the on-chain record."
      },
      {
        "id": "CT-A07-M27-L01-Q03",
        "prompt": "Does a token appearing in a wallet prove that it is valuable or legitimate?",
        "options": [
          "Yes, always",
          "No; display does not establish value, liquidity or legitimacy",
          "Only if it has a logo",
          "Only if the ticker is familiar"
        ],
        "correctOption": 1,
        "explanation": "Wallet display is not an endorsement of the asset."
      },
      {
        "id": "CT-A07-M27-L01-Q04",
        "prompt": "What should never be entered into a token visibility website?",
        "options": [
          "A public token contract address",
          "A public transaction hash",
          "A wallet recovery phrase or private key",
          "A public network name"
        ],
        "correctOption": 2,
        "explanation": "Recovery material must remain secret and is not needed to check public token visibility."
      }
    ]
  },
  "CT-A07-M27-L02": {
    "lessonId": "CT-A07-M27-L02",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Wallets display digital assets by combining blockchain data with token metadata and interface settings. The displayed name, ticker, logo, price estimate and balance may come from different sources. Understanding those layers helps you avoid confusing a familiar-looking token with an authentic asset."
      },
      {
        "type": "heading",
        "text": "Understand the information a wallet displays"
      },
      {
        "type": "bullet-list",
        "title": "Common wallet display elements",
        "items": [
          "Asset name and ticker: labels used to identify an asset, but names and symbols can be duplicated.",
          "Token contract or asset identifier: identifies a token on a particular network.",
          "Balance: the quantity associated with an address according to the wallet's data source.",
          "Fiat estimate: a market-price conversion that may be delayed, unavailable or inaccurate.",
          "Logo and description: metadata that can be copied or supplied by third-party lists.",
          "Transaction history: a wallet's view of transfers and activity, which may depend on indexing services."
        ]
      },
      {
        "type": "heading",
        "text": "Metadata is not proof"
      },
      {
        "type": "paragraph",
        "text": "Token names, logos, descriptions and price estimates can be supplied by project teams, token registries, market-data providers or wallet services. These labels help users navigate assets but are not cryptographic proof of issuer identity or legitimacy. Fake tokens can copy the name and logo of a known project."
      },
      {
        "type": "scenario",
        "title": "Two tokens share a familiar ticker",
        "setting": "A user in Abuja searches a wallet for a popular token after receiving a message about a new distribution.",
        "situation": "Several assets appear with the same ticker and similar logos. One has a different contract address and a price estimate that looks unusually high.",
        "evidence": [
          "Ticker symbols are not globally unique.",
          "The contract address differs from the official token details.",
          "A displayed price may be stale or manipulated.",
          "The token was promoted through an unsolicited message."
        ],
        "decision": "Should the user choose the token with the familiar logo and highest price estimate?",
        "consequence": "The user may add or interact with a counterfeit token or misleading contract.",
        "response": "Do not select by logo, ticker or price. Confirm the exact network and token contract through official project documentation and trusted independent sources before adding or interacting with the asset."
      },
      {
        "type": "heading",
        "text": "Understand balance and price limitations"
      },
      {
        "type": "paragraph",
        "text": "A wallet may show a balance but no fiat value when market data is unavailable. Conversely, a price estimate may appear even when liquidity is limited or a market is unreliable. A displayed fiat estimate does not mean that the asset can be sold at that price or that a buyer exists."
      },
      {
        "type": "steps",
        "title": "Read a wallet asset entry carefully",
        "items": [
          "Check the selected network before interpreting the asset list.",
          "Inspect the token contract or network-specific asset identifier.",
          "Compare the identifier with official project documentation.",
          "Treat name, ticker, logo and description as labels, not proof.",
          "Check the balance and transaction history on a trusted explorer when necessary.",
          "Treat fiat prices as estimates and investigate liquidity separately before making financial decisions.",
          "Avoid interacting with unknown token contracts simply because they appear in the wallet."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A logo and ticker can be copied",
        "body": "Verify the token contract and network. Wallet metadata and displayed prices do not prove that an asset is official, safe or liquid."
      },
      {
        "type": "heading",
        "text": "Understand where wallet information comes from"
      },
      {
        "type": "paragraph",
        "text": "A wallet interface is a presentation layer that gathers information from several systems. Depending on the wallet, balance and transaction data may come from an RPC node, a wallet-operated backend, an indexing service or a combination of providers. Token names, logos and descriptions may come from token lists or metadata services, while fiat estimates may come from market-data providers. These sources can have different update schedules and reliability."
      },
      {
        "type": "bullet-list",
        "title": "Common information sources",
        "items": [
          "Blockchain node or RPC: provides network responses such as account balances, contract data and transaction information.",
          "Indexer: organises blockchain activity so wallets can search and display balances or transaction histories more efficiently.",
          "Token registry: supplies curated or community-submitted asset identifiers and metadata.",
          "Metadata service: provides names, symbols, decimals, logos and descriptions.",
          "Market-data provider: supplies price estimates, market capitalisation or trading information.",
          "Wallet cache: may temporarily retain previously retrieved information to make the interface faster."
        ]
      },
      {
        "type": "paragraph",
        "text": "A wallet can therefore display a balance correctly while showing an outdated logo or price. It can also show incomplete transaction history if an indexer is delayed. When two parts of the interface disagree, identify which data source is responsible before assuming that the blockchain record itself has changed."
      },
      {
        "type": "heading",
        "text": "Read token quantities and decimal precision"
      },
      {
        "type": "paragraph",
        "text": "Many token contracts store balances as integers in the smallest unit. The token's decimal setting tells a wallet how to convert that integer into a human-readable quantity. For example, a token with six decimals uses one million base units for one whole token. A token with eighteen decimals uses one quintillion base units for one whole token. Wallets apply this conversion when presenting the balance."
      },
      {
        "type": "paragraph",
        "text": "A decimal setting is not the same as a token's value or supply. If a wallet, explorer or third-party service interprets decimals incorrectly, the displayed quantity can be misleading. Compare the contract's verified information and the explorer's units before relying on an unusual balance."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Quantity, value and liquidity are different",
        "body": "A large token quantity does not prove that the asset has a high market value. A displayed fiat estimate does not prove that a buyer or sufficient liquidity exists at that price."
      },
      {
        "type": "heading",
        "text": "Understand fiat estimates and market information"
      },
      {
        "type": "paragraph",
        "text": "A wallet may multiply a token quantity by a price supplied by a market-data service to display an estimated fiat value. The estimate may use the last reported trade, an aggregated price or another pricing method. It may be delayed, unavailable or based on a market with little trading activity. It is not a guaranteed sale price or a promise that the displayed amount can be withdrawn."
      },
      {
        "type": "bullet-list",
        "title": "Questions to ask about a displayed price",
        "items": [
          "Which asset and exact contract does the price refer to?",
          "Does the price source identify the correct network and trading pair?",
          "When was the price last updated?",
          "Is there meaningful trading activity and liquidity?",
          "Could a small trade or manipulated market be distorting the displayed estimate?",
          "Does the wallet label the figure as indicative, estimated or unavailable?"
        ]
      },
      {
        "type": "scenario",
        "title": "A wallet displays a surprisingly large value",
        "setting": "A small business owner in Ugep checks a wallet after an unfamiliar token appears.",
        "situation": "The wallet displays a balance of several million units and a large naira estimate. A social media account claims the token is already worth that amount and offers to help the owner cash out after connecting the wallet to a website.",
        "evidence": [
          "The token was not expected and its contract has not been verified.",
          "The displayed price is supplied by a market-data source, not a guaranteed buyer.",
          "The token's trading activity and liquidity have not been independently checked.",
          "The cash-out website was introduced by an unsolicited social media account.",
          "The website requests a wallet connection and an unexplained approval."
        ],
        "decision": "Should the owner treat the wallet's naira estimate as money that can definitely be withdrawn?",
        "consequence": "The owner may approve a malicious contract or pay a fake release fee based on a price estimate that does not reflect a real, accessible market.",
        "response": "Do not connect to the unsolicited site or approve a transaction. Verify the token contract and network, inspect market information from independent sources and remember that a displayed estimate is not proof of liquidity or withdrawable value."
      },
      {
        "type": "heading",
        "text": "Recognise differences between wallet applications"
      },
      {
        "type": "paragraph",
        "text": "Different wallets may display the same on-chain asset differently. One may automatically list a token, another may require manual import, and another may not support that network or token standard at all. Transaction history can also differ because wallets use different indexers, filters and confirmation rules. A missing logo or history entry is not enough to conclude that a transaction never occurred."
      },
      {
        "type": "bullet-list",
        "title": "Why two wallets may show different information",
        "items": [
          "They may be connected to different networks or accounts.",
          "One wallet may support the token standard while another does not.",
          "Their token lists and metadata providers may differ.",
          "Their indexers may update at different speeds.",
          "One interface may hide small balances, spam tokens or zero-balance assets.",
          "Their price providers may use different markets or update intervals.",
          "One wallet may apply display filters or hide selected assets."
        ]
      },
      {
        "type": "heading",
        "text": "Check the account before comparing displays"
      },
      {
        "type": "steps",
        "title": "Compare two wallet displays safely",
        "items": [
          "Confirm that both wallets are showing the same public address or account.",
          "Confirm that both are set to the exact same blockchain network.",
          "Compare the token contract or asset identifier, not only its name or ticker.",
          "Check the balance on a reputable explorer for that network.",
          "Compare the timestamp or update status of each wallet's data where available.",
          "Separate balance information from price, logo and descriptive metadata.",
          "Do not import an unknown token or approve a transaction merely to make the two displays look the same."
        ]
      },
      {
        "type": "heading",
        "text": "Understand spam and unsolicited token transfers"
      },
      {
        "type": "paragraph",
        "text": "Public blockchain addresses can receive unsolicited token transfers. A token appearing in a wallet does not mean that the owner requested it, endorsed its project or must interact with it. Some spam tokens use names and symbols that advertise fake rewards, claim pages or support channels. The safest response is often to leave an unsolicited asset untouched and avoid following links or signing transactions associated with it."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not try to sell or remove a suspicious token through an unknown site",
        "body": "A token may be designed to lure users into connecting a wallet, approving spending permissions or paying a fake fee. Use only the wallet's official hide or report controls where available, and do not sign unexplained requests."
      },
      {
        "type": "heading",
        "text": "Review transaction history as evidence"
      },
      {
        "type": "paragraph",
        "text": "A wallet's transaction history is a convenient summary, but an explorer can provide additional public details such as the transaction hash, block, sender, recipient, contract interaction and status. The explorer must match the network used by the transaction. A transaction record can show that an on-chain event occurred, but it does not by itself establish the identity of a person behind an address or prove that a displayed token is valuable."
      },
      {
        "type": "steps",
        "title": "Verify an asset entry using public information",
        "items": [
          "Copy or obtain the public wallet address from the wallet's receive or account screen.",
          "Open a reputable explorer independently and select the correct network.",
          "Search the public address and locate the relevant token balance or transaction.",
          "Compare the token contract or asset identifier with official project documentation.",
          "Check the transaction status, destination and token quantity if a transfer is involved.",
          "Record the explorer name and the time of the check so another reviewer can reproduce it.",
          "Keep recovery phrases, private keys, passwords and OTPs out of notes and screenshots."
        ]
      },
      {
        "type": "scenario",
        "title": "Two wallets disagree about a recent transfer",
        "setting": "A student in Calabar receives a token transfer for a digital service and checks it in two wallet applications.",
        "situation": "One wallet shows the token balance, while the other shows no token and has no matching transaction in its history. The sender insists the transfer failed and asks the student to send the same amount again.",
        "evidence": [
          "Both applications may not be using the same network or account.",
          "The second wallet may not support or display the token.",
          "The transaction hash can be checked independently on the correct network.",
          "Repeating a transfer before checking the first transaction could create a duplicate payment."
        ],
        "decision": "Should the student send another payment immediately because one wallet does not display the token?",
        "consequence": "The student may pay twice when the original transfer was successful but the second wallet's display or indexing is incomplete.",
        "response": "Pause the second payment. Confirm the public address and network, obtain the transaction hash through a trusted channel and inspect it on a reputable explorer. Then follow the receiving wallet's official support guidance if its display remains inconsistent."
      },
      {
        "type": "heading",
        "text": "Build a reliable wallet-display review"
      },
      {
        "type": "bullet-list",
        "title": "A professional review should record",
        "items": [
          "Wallet application and version, where relevant.",
          "Public account address and selected network.",
          "Token contract or network-specific asset identifier.",
          "Balance and units shown by the wallet and explorer.",
          "Transaction hash and status, if a transfer is being investigated.",
          "Source and timestamp of any price estimate.",
          "Any discrepancy between the wallet, explorer and metadata provider.",
          "The next verification step, without including secrets."
        ]
      },
      {
        "type": "practical-action",
        "title": "Audit a wallet asset display without moving funds",
        "items": [
          "Use a public example or an account you control; do not expose private account information.",
          "Choose one token and identify its network and exact contract or asset identifier.",
          "Compare its name, ticker, logo and decimal setting with independently verified information.",
          "Check the public balance and a relevant transaction on a reputable explorer.",
          "Identify which displayed details may come from metadata, indexing or price providers.",
          "Write a short note explaining any differences between the wallet and explorer.",
          "Do not connect to unfamiliar sites, sign transactions, approve contracts or send funds during this exercise."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Wallet UI combines multiple trust sources",
        "body": "A wallet's display may depend on node responses, token metadata registries, price APIs and transaction indexers. Each layer has separate accuracy and trust assumptions; investigators compare identifiers and on-chain data rather than relying on visual presentation."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the asset identifier, not its appearance",
        "body": "Check the exact network and token contract. Treat logos, tickers and fiat estimates as informational labels only."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M27-L02-Q01",
        "prompt": "Which detail is more reliable for distinguishing tokens on the same network?",
        "options": [
          "Logo colour",
          "Ticker symbol alone",
          "The verified token contract or asset identifier",
          "The wallet's display name"
        ],
        "correctOption": 2,
        "explanation": "Token contracts or network-specific identifiers distinguish assets more reliably than copied labels."
      },
      {
        "id": "CT-A07-M27-L02-Q02",
        "prompt": "What does a wallet's fiat price estimate prove?",
        "options": [
          "That the asset can definitely be sold at that price",
          "Only that the wallet has a price estimate from a data source",
          "That the token is officially issued",
          "That the contract is safe"
        ],
        "correctOption": 1,
        "explanation": "A displayed price may be stale, unreliable or disconnected from actual liquidity."
      },
      {
        "id": "CT-A07-M27-L02-Q03",
        "prompt": "Two tokens share a ticker and logo. What should you compare?",
        "options": [
          "Their background colours",
          "Their verified network and contract addresses",
          "The order they appear in the list",
          "The number of social media likes"
        ],
        "correctOption": 1,
        "explanation": "Names and logos can be copied; verify the network and contract."
      },
      {
        "id": "CT-A07-M27-L02-Q04",
        "prompt": "Why can a wallet show a balance but no fiat value?",
        "options": [
          "Market-price data may be unavailable or unsupported",
          "The token must be fraudulent",
          "The wallet recovery phrase is wrong",
          "The blockchain has stopped"
        ],
        "correctOption": 0,
        "explanation": "Wallet balance data and price data may come from different services."
      }
    ]
  },
  "CT-A07-M27-L03": {
    "lessonId": "CT-A07-M27-L03",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A token exists in a particular blockchain context. To display or transfer it correctly, the wallet and recipient must use a compatible network and asset identifier. Similar names, tickers or address formats do not guarantee that two tokens or networks are interchangeable."
      },
      {
        "type": "heading",
        "text": "Understand network compatibility"
      },
      {
        "type": "paragraph",
        "text": "A token contract is deployed on a specific blockchain. A token with the same name on another chain may be a separate asset, a wrapped representation or an unrelated counterfeit. Bridges can move representations of assets between networks, but they introduce additional contracts, validators or custodial assumptions that must be understood."
      },
      {
        "type": "bullet-list",
        "title": "Compatibility details to verify",
        "items": [
          "The exact blockchain network and chain ID.",
          "The token contract address or network-specific asset identifier.",
          "The recipient wallet's support for that network and token.",
          "The correct destination address for the selected network.",
          "The native asset required to pay transaction fees.",
          "Any bridge or wrapped-token mechanism involved in moving assets between networks."
        ]
      },
      {
        "type": "heading",
        "text": "Understand bridges and wrapped assets"
      },
      {
        "type": "paragraph",
        "text": "A bridge generally facilitates movement or representation of assets between networks. Depending on its design, it may lock assets, mint a wrapped representation, use validators or rely on other mechanisms. A wrapped token is not automatically identical in risk to the original asset. Verify the bridge, destination network, contract and redemption process before using it."
      },
      {
        "type": "scenario",
        "title": "A token sent on an unsupported network",
        "setting": "A freelancer in Lagos asks a client to pay a token to a wallet address.",
        "situation": "The client sends the correct-looking token ticker but uses a network that the freelancer's exchange deposit page does not list as supported.",
        "evidence": [
          "The ticker matches the invoice.",
          "The selected network differs from the receiving service's instructions.",
          "The exchange may not monitor or credit deposits on that network.",
          "The transfer may be visible on-chain without being credited to the account."
        ],
        "decision": "Should the freelancer assume the exchange will automatically credit the deposit?",
        "consequence": "The funds may remain inaccessible through the service or require a difficult recovery request.",
        "response": "Do not assume compatibility. Check the exchange's official deposit instructions and contact its verified support with the transaction hash and network details. Do not send another payment until the issue is understood."
      },
      {
        "type": "heading",
        "text": "Check compatibility before transferring"
      },
      {
        "type": "steps",
        "title": "Network and token compatibility checklist",
        "items": [
          "Confirm the asset's official network and token contract.",
          "Confirm the recipient supports that exact network and token.",
          "Compare the destination address and network instructions supplied by the recipient.",
          "Check the native fee asset needed to send or interact with the token.",
          "If using a bridge, verify its official domain, supported routes, contracts, fees and risks.",
          "Do not assume a token with the same ticker on another chain is interchangeable.",
          "For exchange deposits, follow the exact network and memo or tag requirements published by the exchange."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "The same ticker does not mean the same network asset",
        "body": "A transfer can be visible on one blockchain but unsupported by the receiving wallet or exchange. Confirm compatibility before sending."
      },
      {
        "type": "heading",
        "text": "Distinguish a network from a token standard"
      },
      {
        "type": "paragraph",
        "text": "A blockchain network is the environment in which transactions and contract state are recorded. A token standard is a set of rules or interfaces that defines how a class of tokens behaves on that network. A familiar standard name does not make two assets identical, and support for a token standard on one network does not prove that a wallet or exchange supports every token using it."
      },
      {
        "type": "bullet-list",
        "title": "Keep these compatibility layers separate",
        "items": [
          "Network: the chain on which the asset and transaction exist.",
          "Network identifier: the chain ID or equivalent value used to distinguish network contexts.",
          "Token standard: the technical interface or rules followed by a token contract.",
          "Contract or asset identifier: the network-specific reference for the exact asset.",
          "Wallet support: whether the wallet can display and interact with that network and asset.",
          "Recipient support: whether the receiving wallet, exchange or service can accept and credit the transfer.",
          "Fee asset: the native asset required to pay transaction costs on the selected network."
        ]
      },
      {
        "type": "heading",
        "text": "Understand native, wrapped and bridged assets"
      },
      {
        "type": "paragraph",
        "text": "A native asset belongs to a network's protocol. A token issued through a contract exists within that network's application layer. A wrapped asset is a representation of another asset and may depend on reserves, custodians, smart contracts, validators or a bridge mechanism. The exact design varies. A wrapped token may track the value of an underlying asset, but its redemption and security depend on the system that issues and maintains the representation."
      },
      {
        "type": "bullet-list",
        "title": "Questions to ask about a wrapped asset",
        "items": [
          "Which underlying asset is it intended to represent?",
          "On which network does the wrapped version exist?",
          "Which contract or issuer creates and manages the representation?",
          "What mechanism locks, holds or otherwise accounts for the underlying asset?",
          "Who or what can authorise minting and redemption?",
          "What happens if the bridge, custodian, validator set or contract is compromised?",
          "Is there a documented redemption route and are there limits, fees or delays?"
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "A wrapped asset adds dependencies",
        "body": "Do not assume that a wrapped token has the same technical or operational risk as the underlying asset. Verify the issuer, bridge design, backing and redemption process."
      },
      {
        "type": "heading",
        "text": "Understand how cross-chain bridges work"
      },
      {
        "type": "paragraph",
        "text": "A bridge coordinates activity between separate networks. Depending on its architecture, it may lock an asset on a source chain and issue a representation on a destination chain, burn a representation before releasing an asset, use a set of validators to attest to events, or rely on other verification mechanisms. The details matter: the bridge is an additional system, not simply a change to the destination address."
      },
      {
        "type": "steps",
        "title": "A simplified lock-and-mint bridge flow",
        "items": [
          "The user selects a source network, asset and supported destination route.",
          "The user checks the bridge's official application, contract details, fees and limits.",
          "The user authorises the source-chain transaction after reviewing the exact asset and permissions.",
          "The bridge mechanism detects or verifies the source-chain event according to its design.",
          "The destination process issues or releases the corresponding asset representation.",
          "The user checks the destination transaction and asset using a trusted explorer for that network.",
          "The user confirms that the receiving wallet supports the resulting asset and knows the documented redemption route."
        ]
      },
      {
        "type": "paragraph",
        "text": "This is only one common bridge pattern. Some bridges use different custody, validation, liquidity or messaging designs. Never assume that every bridge locks and mints in the same way; read the documentation for the exact service and route."
      },
      {
        "type": "heading",
        "text": "Verify the destination before initiating a transfer"
      },
      {
        "type": "paragraph",
        "text": "A destination address may be syntactically valid while the receiving service still cannot use or credit the asset. Exchanges and custodial services often support only selected networks for deposits and withdrawals. A self-custody wallet may support a network but not automatically display every token on it. A transfer can therefore be confirmed on-chain without appearing in the expected account interface."
      },
      {
        "type": "steps",
        "title": "A pre-transfer compatibility check",
        "items": [
          "Open the recipient's official deposit or receiving instructions independently.",
          "Confirm the exact asset and network combination accepted by the recipient.",
          "Check whether the recipient requires a memo, destination tag or other additional identifier.",
          "Confirm that the destination address belongs to the selected network and service.",
          "Check minimum deposit amounts, supported token contracts and any stated restrictions.",
          "Identify the native asset needed for network fees and the source of those fees.",
          "If using a bridge, confirm that the bridge supports the exact source and destination route.",
          "Do not proceed if the recipient's instructions are unclear or inconsistent."
        ]
      },
      {
        "type": "scenario",
        "title": "A valid address, but the wrong network",
        "setting": "A trader in Port Harcourt prepares to deposit a stablecoin into a cryptocurrency exchange.",
        "situation": "The exchange displays a deposit address and supports the stablecoin on one network. The sender's wallet offers a cheaper network with a similar-looking address format. A group member says the exchange will detect the transfer automatically.",
        "evidence": [
          "The exchange's official deposit page lists only the supported network for this asset.",
          "The wallet's cheaper network is not listed in the exchange instructions.",
          "Address format similarity does not establish deposit support.",
          "The exchange may not monitor or credit deposits made through an unsupported route."
        ],
        "decision": "Should the trader choose the cheaper network because the address looks compatible?",
        "consequence": "The transaction may be confirmed on a different chain while the exchange account remains uncredited, and recovery may be unavailable or costly.",
        "response": "Do not send. Follow the exchange's exact asset and network instructions. If the required network or asset is not available in the wallet, resolve that compatibility issue through official channels before transferring."
      },
      {
        "type": "heading",
        "text": "Understand network fees and required assets"
      },
      {
        "type": "paragraph",
        "text": "A token transfer often requires the network's native asset to pay transaction fees. Holding the token alone may not be enough to send it. Different networks use different fee models and fee assets, and a bridge may charge a separate service fee in addition to source- and destination-network costs. Confirm the required asset and fee estimates before authorising an operation."
      },
      {
        "type": "bullet-list",
        "title": "Fee checks before sending or bridging",
        "items": [
          "Identify the native fee asset for the source network.",
          "Check whether a destination-network fee is also required.",
          "Distinguish network fees from bridge, exchange or service fees.",
          "Review whether fees are estimates and can change before confirmation.",
          "Avoid websites or support agents asking for an unrelated payment to unlock a transfer.",
          "Do not send extra funds to an address supplied through an unsolicited recovery message."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise cross-chain phishing and fake bridge services"
      },
      {
        "type": "paragraph",
        "text": "Scammers exploit the complexity of networks and bridges by creating fake bridge pages, copied token contracts, fake support accounts and urgent messages about migration or synchronisation. They may ask users to connect a wallet, sign a message, approve token spending or disclose recovery material. A familiar logo or search advertisement is not proof that a bridge is official."
      },
      {
        "type": "bullet-list",
        "title": "Warning signs",
        "items": [
          "A message claims that assets will be frozen unless the user bridges them immediately.",
          "The bridge link comes from a direct message or an unsolicited group post.",
          "The website asks for a recovery phrase or private key.",
          "The transaction requests broad token-spending approval without a clear explanation.",
          "The route, destination contract or supported network is absent from official documentation.",
          "A supposed agent requests a separate fee to release funds from a bridge.",
          "The page uses a lookalike domain or redirects to an unrelated site."
        ]
      },
      {
        "type": "scenario",
        "title": "A fake migration page targets token holders",
        "setting": "A community member in Cross River State sees a post claiming that a popular token is migrating to a new network.",
        "situation": "The post links to a page with copied branding. It urges holders to connect their wallets and approve an unlimited spending permission before a countdown expires.",
        "evidence": [
          "The migration notice is not linked from the project's independently verified channels.",
          "The destination domain differs from the official project domain.",
          "The requested approval is broader than the user expected.",
          "The countdown creates pressure without explaining the technical migration process."
        ],
        "decision": "Should the holder approve the request to avoid losing access to the token?",
        "consequence": "The holder may grant a malicious contract permission to move tokens from the wallet.",
        "response": "Stop and do not approve. Verify migration information through independently reached official project documentation, inspect the contract and permissions, and contact verified support if clarification is needed. Never share wallet secrets."
      },
      {
        "type": "heading",
        "text": "Investigate a transfer that has not arrived"
      },
      {
        "type": "steps",
        "title": "Evidence-led response to a missing cross-chain deposit",
        "items": [
          "Do not immediately repeat the transfer.",
          "Obtain the source transaction hash and confirm the source network.",
          "Inspect the transaction on a reputable source-chain explorer.",
          "Check whether the bridge or transfer service reports a completed, pending or failed operation.",
          "If a destination transaction exists, inspect it on the correct destination-chain explorer.",
          "Compare the destination asset contract and recipient address with the receiving service's official instructions.",
          "Contact verified service support with the transaction hash, network and relevant public details.",
          "Keep screenshots and timestamps, but never include recovery phrases, private keys, passwords or OTPs."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "On-chain confirmation is not the same as exchange credit",
        "body": "A source transaction can be confirmed while a bridge operation or receiving-service credit remains pending, unsupported or unsuccessful. Follow each stage using the correct network and official service records."
      },
      {
        "type": "professional-insight",
        "title": "Model compatibility as an end-to-end dependency",
        "body": "A successful transfer depends on more than address syntax. Analysts verify the source chain, source asset, bridge mechanism, destination chain, destination representation, recipient support and fee requirements. Each transition creates a separate point where assumptions can fail."
      },
      {
        "type": "practical-action",
        "title": "Build a network compatibility decision record",
        "items": [
          "Choose a hypothetical token transfer between two networks; do not initiate a real transaction.",
          "Record the source network, network identifier and exact token contract or asset identifier.",
          "Identify the destination network and confirm whether the receiving wallet or service supports the exact asset.",
          "If a bridge is part of the scenario, document its official source, route, contract references and stated trust model.",
          "List the source and destination fee assets and any additional service fees.",
          "Write down the evidence that would confirm the source transaction and destination receipt.",
          "Identify at least three conditions that would make you stop before sending.",
          "Do not connect a wallet, sign a message, approve a contract or disclose wallet secrets during this exercise."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Cross-chain transfers add trust assumptions",
        "body": "A bridge introduces another system whose contracts, operators, validators or custody model may affect asset availability. Analysts evaluate both source and destination networks and the bridge mechanism rather than treating a cross-chain route as a simple address change."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Match the asset and network at both ends",
        "body": "Confirm the exact token, contract, network and recipient support before transferring or bridging assets."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M27-L03-Q01",
        "prompt": "Why is a token with the same ticker on another network not automatically interchangeable?",
        "options": [
          "It may be a separate token or wrapped representation with different contracts and risks",
          "All networks share one token registry",
          "Tickers determine private keys",
          "A wallet address cannot receive tokens"
        ],
        "correctOption": 0,
        "explanation": "Asset identity is network-specific; same symbols do not prove equivalence."
      },
      {
        "id": "CT-A07-M27-L03-Q02",
        "prompt": "What should you check before using a bridge?",
        "options": [
          "Only the displayed reward",
          "The official bridge, supported route, contracts, fees and risks",
          "Only the token logo",
          "A link from an unknown support agent"
        ],
        "correctOption": 1,
        "explanation": "Bridge operations introduce additional technical and trust assumptions."
      },
      {
        "id": "CT-A07-M27-L03-Q03",
        "prompt": "A deposit is visible on-chain but the exchange does not support that network. What is the best next step?",
        "options": [
          "Assume automatic credit",
          "Check official deposit support and contact verified support with transaction details",
          "Send the payment again",
          "Share the recovery phrase"
        ],
        "correctOption": 1,
        "explanation": "On-chain visibility does not guarantee that a receiving service supports or credits the asset."
      },
      {
        "id": "CT-A07-M27-L03-Q04",
        "prompt": "What must match before a token transfer?",
        "options": [
          "The recipient's supported network and exact asset",
          "Only the ticker symbol",
          "Only the fiat estimate",
          "The wallet's theme"
        ],
        "correctOption": 0,
        "explanation": "The network and token must be supported at the receiving end."
      }
    ]
  },
  "CT-A07-M27-L04": {
    "lessonId": "CT-A07-M27-L04",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Wallet problems can arise from network selection, delayed indexing, application updates, token metadata, RPC availability or a genuine transaction issue. Safe troubleshooting begins with identifying the symptom and checking evidence—not installing unknown tools, revealing secrets or repeating a payment."
      },
      {
        "type": "heading",
        "text": "Common wallet problems"
      },
      {
        "type": "bullet-list",
        "title": "Symptoms and possible explanations",
        "items": [
          "Balance not visible: wrong network, hidden token, unsupported asset or delayed indexing.",
          "Transaction pending: network congestion, fee conditions or provider delay.",
          "Wallet cannot connect: network outage, RPC failure, internet issue or application problem.",
          "Token price missing: unsupported asset or unavailable market-data feed.",
          "Transaction history incomplete: explorer or wallet indexing delay.",
          "Unexpected approval or signature prompt: potentially risky contract interaction that needs careful review."
        ]
      },
      {
        "type": "heading",
        "text": "Troubleshoot in a safe order"
      },
      {
        "type": "paragraph",
        "text": "Start with low-risk checks: confirm the selected network, check connectivity, review the wallet's official service-status information and compare public transaction data on a trusted explorer. Avoid deleting wallet data, reinstalling applications or resetting devices until you understand how the wallet is backed up and can be restored safely."
      },
      {
        "type": "scenario",
        "title": "A wallet will not connect",
        "setting": "A small business owner in Uyo opens a self-custody wallet before making a scheduled payment.",
        "situation": "The wallet displays a connection error. A person in a chat group offers a modified wallet application that supposedly fixes the issue.",
        "evidence": [
          "The error may be caused by connectivity or an RPC provider outage.",
          "The suggested application is not from the wallet's official source.",
          "Installing modified wallet software may expose keys or transaction approvals.",
          "The user has not checked official service-status information."
        ],
        "decision": "Should the user install the modified application to complete the payment quickly?",
        "consequence": "The user may install malware or a fake wallet and expose wallet control material.",
        "response": "Do not install it. Check internet access and official wallet status, use documented troubleshooting steps and contact support through a verified channel. Delay the payment if the wallet cannot be safely verified."
      },
      {
        "type": "heading",
        "text": "Avoid risky troubleshooting shortcuts"
      },
      {
        "type": "steps",
        "title": "Safe troubleshooting sequence",
        "items": [
          "Record the exact error message and time without including secret information.",
          "Confirm the wallet application is genuine and up to date through its official distribution channel.",
          "Check internet connectivity and the selected network.",
          "Review official network or wallet service-status information.",
          "Check transaction status using the correct network explorer if a transfer is involved.",
          "Follow official guidance for refresh, resynchronisation or endpoint changes.",
          "Before clearing app data or reinstalling, confirm that you have a valid recovery method and understand its risks.",
          "Reject unknown APKs, browser extensions, recovery websites and remote-access assistance.",
          "Preserve relevant public transaction details and report unresolved issues through verified support."
        ]
      },
      {
        "type": "heading",
        "text": "Understand when to stop"
      },
      {
        "type": "paragraph",
        "text": "Stop troubleshooting if a step asks for a recovery phrase outside the genuine wallet restoration flow, requests an unexplained signature, disables device protections or transfers control to an unknown person. A delayed balance or connection error does not justify exposing wallet secrets."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not reinstall or reset before confirming recovery access",
        "body": "A self-custody wallet may become inaccessible if its local data is removed and the recovery material is unavailable. Confirm a safe recovery plan before destructive troubleshooting."
      },
      {
        "type": "heading",
        "text": "Classify the symptom before choosing a fix"
      },
      {
        "type": "paragraph",
        "text": "The same visible symptom can have several causes. A missing balance may be a display or indexing issue rather than a loss of funds. A pending transaction may reflect network conditions, fee settings or a service delay. A failed connection may originate from the device, internet connection, wallet application, RPC endpoint or blockchain network. Record what is happening before changing settings."
      },
      {
        "type": "bullet-list",
        "title": "A practical symptom-to-check guide",
        "items": [
          "Missing token: confirm the selected network, token contract or asset identifier, and whether the wallet supports or hides the asset.",
          "Incorrect balance: compare the wallet address and token contract against a trusted explorer on the correct network.",
          "Pending transaction: inspect its status and confirmations on the correct explorer; do not assume the wallet screen is the only source of truth.",
          "Failed transaction: read the explorer's status and available error details before attempting another transaction.",
          "Wallet cannot connect: check internet access, application status, network selection and official provider notices.",
          "Price or logo missing: distinguish a market-data or metadata display problem from an actual balance or transfer problem.",
          "Repeated sign-in or approval prompts: stop and verify the application and the purpose of each request."
        ]
      },
      {
        "type": "heading",
        "text": "Missing balances and tokens"
      },
      {
        "type": "paragraph",
        "text": "A wallet interface is a view of blockchain data, not the blockchain itself. A token may not appear because the wallet is on another network, does not automatically list the token, has stale cached data or relies on an indexer that has not updated. A token may also be unsupported by that wallet. Verify the public address and exact asset identifier using a reputable explorer for the relevant chain before concluding that assets are missing."
      },
      {
        "type": "steps",
        "title": "Check a balance that is not displayed",
        "items": [
          "Confirm the public wallet address you are checking; do not paste a private key or recovery phrase into any website.",
          "Confirm the selected network and its network identifier.",
          "Use a trusted explorer reached independently to inspect the public address.",
          "Check the exact token contract or network-specific asset identifier, not just the ticker or logo.",
          "Compare the explorer's balance with the wallet's displayed balance and note any difference.",
          "If the explorer shows the asset but the wallet does not, consult the wallet's official instructions for token visibility or refresh.",
          "If neither source shows the expected transaction or asset, investigate the original transaction details before taking further action."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Separate an interface problem from an asset problem",
        "body": "A wallet display can be incomplete while the on-chain record remains intact. Check the correct address, network and asset identifier before deciding that funds have disappeared."
      },
      {
        "type": "heading",
        "text": "Pending, failed and replaced transactions"
      },
      {
        "type": "paragraph",
        "text": "A pending transaction has been submitted but has not yet reached the required confirmation state. Network congestion, fee conditions, nonce handling, validator activity or provider delays may affect how it progresses. A failed transaction is different: the network has processed an attempt that did not complete as intended. Some networks and wallets also support replacing or cancelling certain pending transactions, but the method and consequences are network-specific."
      },
      {
        "type": "bullet-list",
        "title": "Transaction states are not interchangeable",
        "items": [
          "Submitted: the wallet or provider has broadcast or attempted to broadcast the transaction.",
          "Pending: the transaction is awaiting processing or confirmation under that network's rules.",
          "Confirmed or finalised: the transaction has reached the relevant confirmation or finality condition; terminology varies by network.",
          "Failed or reverted: the attempted operation did not complete successfully, though a network fee may still have been charged.",
          "Dropped or replaced: the original transaction may no longer be progressing because it was not accepted or another transaction superseded it; verify using the network's records."
        ]
      },
      {
        "type": "steps",
        "title": "Investigate a pending or failed transaction",
        "items": [
          "Copy the public transaction hash from the wallet, if one exists.",
          "Open the correct blockchain explorer independently and search for the hash.",
          "Confirm the network, sender, recipient, asset, amount and transaction status.",
          "Review the timestamp, fee information and any available failure details.",
          "Check official network or wallet provider status if the explorer is delayed or unavailable.",
          "Do not resend the payment until you know whether the original transaction succeeded, failed or remains pending.",
          "If replacement or cancellation is considered, follow the wallet's official network-specific instructions and understand that it may not be reversible."
        ]
      },
      {
        "type": "scenario",
        "title": "A customer is asked to pay twice",
        "setting": "A shop owner in Calabar sends a digital-asset payment to a supplier.",
        "situation": "The wallet continues to show pending. The supplier says no payment has arrived and asks the shop owner to send the same amount again.",
        "evidence": [
          "The first transaction has a public transaction hash.",
          "The wallet interface has not yet updated its status.",
          "The supplier has not provided independent evidence that the first transaction failed.",
          "A second transfer could create a duplicate payment if the first later confirms."
        ],
        "decision": "Should the shop owner immediately send the payment again?",
        "consequence": "The first transfer may later confirm, leaving the shop owner having paid twice.",
        "response": "Pause the second payment. Check the original hash on the correct explorer, confirm its status and share only appropriate public transaction details with the supplier. Resolve the first transaction before initiating another."
      },
      {
        "type": "heading",
        "text": "Connection failures, RPC errors and provider outages"
      },
      {
        "type": "paragraph",
        "text": "Wallets commonly rely on remote services, including RPC endpoints, to read blockchain data and submit transactions. An unavailable or misconfigured endpoint can make a wallet appear offline even when the underlying network is operating. A wallet may also connect successfully while a particular RPC provider returns incomplete or delayed data. Compare official service notices and, where appropriate, another trusted endpoint documented by the wallet or network."
      },
      {
        "type": "bullet-list",
        "title": "Low-risk connection checks",
        "items": [
          "Check whether other trusted internet services work on the device.",
          "Confirm the device date and time are set correctly.",
          "Check the wallet provider's official status page or verified announcements.",
          "Confirm the selected network is the intended one.",
          "Check whether the wallet documents an RPC provider incident.",
          "Use only endpoint details published through independently verified official documentation.",
          "Avoid RPC links or configuration instructions sent by strangers."
        ]
      },
      {
        "type": "paragraph",
        "text": "Changing an RPC endpoint can change which service supplies data to the wallet. It does not move assets to another chain, repair a failed transaction or prove that a new endpoint is trustworthy. Treat endpoint changes as configuration changes: verify the source, record the original setting and change one item at a time."
      },
      {
        "type": "heading",
        "text": "Application, cache and device problems"
      },
      {
        "type": "paragraph",
        "text": "An outdated application, corrupted cache, low device storage, restrictive network settings or an operating-system problem can interfere with wallet operation. Begin with reversible steps such as checking for an official update, restarting the application or device, and confirming available storage. Avoid clearing app storage, deleting wallet profiles or reinstalling until you have confirmed a safe and usable recovery method."
      },
      {
        "type": "steps",
        "title": "Use a cautious application-maintenance sequence",
        "items": [
          "Record the wallet version, device type, operating-system version and exact error.",
          "Check for an update through the wallet's official app store listing or verified distribution channel.",
          "Restart the application and, if appropriate, the device.",
          "Check available device storage and basic network permissions.",
          "Review the wallet's official guidance before clearing cache or changing app settings.",
          "Distinguish clearing temporary cache from clearing app data; the latter may remove local wallet information.",
          "Before reinstalling, confirm the recovery method is available, correct and usable without sharing it with anyone.",
          "After maintenance, verify the wallet address and network before relying on the displayed account."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never test recovery material on a random website",
        "body": "A website or support agent claiming to validate a recovery phrase may be attempting to take control of the wallet. Recovery material should only be used in the genuine wallet's documented restoration process on a device and application you trust."
      },
      {
        "type": "heading",
        "text": "Token metadata and market-data display problems"
      },
      {
        "type": "paragraph",
        "text": "A token can have a valid on-chain balance while its logo, name, description or fiat price is absent or incorrect. Wallets may obtain this information from registries, indexers or third-party market-data services. A missing price does not by itself mean that a token is worthless, and a displayed price does not prove that a token is authentic or liquid. Verify token identity through its network-specific contract or asset identifier and independent project documentation."
      },
      {
        "type": "scenario",
        "title": "A token appears to have lost its value",
        "setting": "A learner in Ugep checks a token balance after a wallet update.",
        "situation": "The token quantity is still visible, but the fiat estimate and logo have disappeared. A social-media account claims that the token has been frozen and offers a recovery link.",
        "evidence": [
          "The token quantity remains displayed.",
          "The wallet no longer shows a fiat estimate or familiar logo.",
          "No verified project notice confirms a freeze.",
          "The proposed recovery link comes from an unsolicited social-media message."
        ],
        "decision": "Should the learner connect the wallet to the recovery page?",
        "consequence": "The learner may expose wallet permissions or secrets while trying to fix a metadata display issue.",
        "response": "Do not use the link. Verify the token contract and balance on the correct explorer, check official wallet and project notices, and treat missing metadata separately from token ownership or transfer status."
      },
      {
        "type": "heading",
        "text": "Know when a wallet problem may be a security incident"
      },
      {
        "type": "paragraph",
        "text": "Not every wallet error is a technical fault. Unexpected outgoing transactions, unfamiliar token approvals, unknown connected sites, repeated unsolicited signature requests or alerts about a compromised device may indicate a security incident. Stop interacting with suspicious prompts. Preserve public transaction hashes, timestamps and relevant screenshots, and use a trusted device and independently verified support channels to assess the situation."
      },
      {
        "type": "bullet-list",
        "title": "Stop and escalate if you observe",
        "items": [
          "An outgoing transaction you did not authorise.",
          "A token approval or spending permission you do not recognise.",
          "A wallet application or browser extension that may be counterfeit.",
          "A request to reveal a recovery phrase, private key, password or one-time code.",
          "A remote-access request from an unknown helper.",
          "A device warning or evidence that the device may be compromised."
        ]
      },
      {
        "type": "practical-action",
        "title": "Create a safe wallet troubleshooting log",
        "items": [
          "Choose a wallet problem from a test environment or a hypothetical case; do not expose a live wallet to test it.",
          "Record the symptom, date, time, application version, device and selected network.",
          "List the checks performed and the public evidence consulted.",
          "For a transaction issue, record the public transaction hash and explorer status without sharing secrets.",
          "Change only one low-risk setting at a time and record the result.",
          "Mark any step that could delete local data, change signing permissions or expose wallet control material as a stop-and-review action.",
          "Write down the verified support channel and the evidence needed for escalation.",
          "Conclude whether the evidence points to a display issue, provider issue, transaction issue or possible security incident."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Troubleshooting should preserve evidence and key custody",
        "body": "A sound workflow captures symptoms, checks provider status, compares network data and changes one variable at a time. It avoids exposing signing authority or destroying useful logs before the cause is understood."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Diagnose before changing or reinstalling",
        "body": "Use official support, trusted network data and low-risk checks. Never trade wallet security for a quick fix."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M27-L04-Q01",
        "prompt": "What is a safe first step when a wallet balance is not visible?",
        "options": [
          "Confirm the selected network and check the address on a trusted explorer",
          "Install a modified wallet app",
          "Enter the phrase into a balance checker",
          "Send another transaction"
        ],
        "correctOption": 0,
        "explanation": "Start with low-risk network and public-data checks."
      },
      {
        "id": "CT-A07-M27-L04-Q02",
        "prompt": "Why should you confirm recovery access before clearing app data?",
        "options": [
          "Removing local wallet data may make restoration necessary",
          "It increases token value",
          "It reverses transactions",
          "It changes the blockchain"
        ],
        "correctOption": 0,
        "explanation": "A self-custody wallet may need recovery material to restore access after local data is removed."
      },
      {
        "id": "CT-A07-M27-L04-Q03",
        "prompt": "A stranger offers a modified wallet APK to fix connection errors. What should you do?",
        "options": [
          "Install it immediately",
          "Reject it and use official wallet troubleshooting and support",
          "Send the stranger your recovery phrase",
          "Disable device security"
        ],
        "correctOption": 1,
        "explanation": "Modified or unverified wallet software can compromise keys and transactions."
      },
      {
        "id": "CT-A07-M27-L04-Q04",
        "prompt": "What is a sensible troubleshooting approach?",
        "options": [
          "Change many settings at once",
          "Record the symptom and perform low-risk checks one at a time",
          "Delete all transaction evidence",
          "Approve every prompt"
        ],
        "correctOption": 1,
        "explanation": "A controlled approach preserves evidence and reduces accidental harm."
      }
    ]
  },
  "CT-A07-M27-L05": {
    "lessonId": "CT-A07-M27-L05",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Fake wallet recovery solutions target people who are worried about missing tokens, delayed transactions, lost access or incorrect network settings. Scammers promise to unlock funds, restore balances or repair wallets in exchange for money, recovery phrases, private keys or remote access."
      },
      {
        "type": "heading",
        "text": "Recognise recovery-scam patterns"
      },
      {
        "type": "bullet-list",
        "title": "Common warning signs",
        "items": [
          "A website claims it can recover any lost cryptocurrency for a guaranteed fee.",
          "A person asks for your recovery phrase or private key to synchronise a wallet.",
          "A tool promises to reveal hidden tokens after you connect and sign an unexplained transaction.",
          "A supposed support agent asks you to install remote-control software.",
          "A service demands an upfront payment before explaining its process or identity.",
          "A stranger claims to have special access to blockchain administrators who can reverse confirmed transactions."
        ]
      },
      {
        "type": "heading",
        "text": "Understand why the promises are misleading"
      },
      {
        "type": "paragraph",
        "text": "Public blockchain data can often be inspected, and wallet access can sometimes be restored using the wallet's legitimate recovery method. However, no generic website can guarantee recovery of assets sent to an attacker or reverse every confirmed transaction. A service that requests the recovery phrase gains the ability to restore the wallet and may take control of the assets."
      },
      {
        "type": "scenario",
        "title": "A hidden-token recovery service",
        "setting": "A user in Calabar cannot see a token in a wallet and searches online for help.",
        "situation": "A website advertises instant token recovery and asks the user to connect a wallet, enter the recovery phrase and pay an activation fee.",
        "evidence": [
          "The service is not linked from the wallet's official documentation.",
          "It asks for the recovery phrase.",
          "It guarantees recovery before inspecting the actual network or transaction.",
          "It demands payment through an unrelated channel."
        ],
        "decision": "Should the user proceed because the service promises instant results?",
        "consequence": "The phrase may be stolen and the activation fee may be lost, while the token display issue remains unresolved.",
        "response": "Do not use the service. Check the network, address and token contract using trusted public sources, and contact the wallet provider through its official support channel if needed."
      },
      {
        "type": "heading",
        "text": "Separate legitimate recovery from fraudulent promises"
      },
      {
        "type": "paragraph",
        "text": "Legitimate wallet recovery normally follows the wallet's documented process and requires the user to restore access in authentic software. Legitimate technical support may help interpret an error or locate public transaction data, but should not ask for the recovery phrase, private key or wallet password. Be cautious of services that claim they can recover assets from any address or guarantee a refund."
      },
      {
        "type": "steps",
        "title": "Evaluate a wallet recovery offer",
        "items": [
          "Identify who operates the service and verify its identity through independent sources.",
          "Check whether the wallet's official documentation describes the proposed recovery process.",
          "Reject any request for recovery phrases, private keys, passwords, PINs or OTPs.",
          "Do not install remote-access tools or share your screen with an unknown person.",
          "Do not sign transactions or approvals you cannot understand.",
          "Do not pay an unsolicited upfront fee for guaranteed recovery.",
          "Preserve the offer, messages, domain and payment details for reporting."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "No generic recovery website needs your recovery phrase",
        "body": "A phrase can restore wallet control. Enter it only into the genuine wallet recovery process you deliberately initiated—not into a recovery service or support form."
      },
      {
        "type": "heading",
        "text": "Understand what wallet recovery actually means"
      },
      {
        "type": "paragraph",
        "text": "The word recovery is used for several different situations, and they should not be confused. Restoring a wallet means regaining access to an existing wallet using its legitimate recovery method. Recovering a missing display means investigating why an asset is not visible in the interface. Investigating a transfer means tracing public transaction records. Recovering stolen assets is a different matter: it may involve exchanges, law enforcement, legal processes or other parties, and success is never guaranteed."
      },
      {
        "type": "bullet-list",
        "title": "Four situations scammers deliberately mix together",
        "items": [
          "Wallet restoration: using the genuine wallet's documented process to regain access to an existing wallet.",
          "Display troubleshooting: checking network, address, token identifier and wallet indexing when an asset is not visible.",
          "Transaction investigation: examining public transaction hashes and relevant network records to understand what happened.",
          "Stolen-asset recovery: attempting to identify, freeze or lawfully recover assets after theft, which depends on facts, jurisdictions and third parties."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "A transaction investigation is not a promise of recovery",
        "body": "A specialist may be able to trace public blockchain activity or help prepare evidence. That does not mean the specialist can control an address, reverse a confirmed transfer or guarantee that funds will be returned."
      },
      {
        "type": "heading",
        "text": "Recognise the common recovery-scam lifecycle"
      },
      {
        "type": "paragraph",
        "text": "Recovery fraud frequently follows an earlier loss. Scammers may find victims in public complaint posts, comment sections, messaging groups or fake support channels. They use the victim's urgency and emotional distress to create a second opportunity for theft. Some impersonate investigators, wallet developers, exchange staff, regulators or lawyers. Others claim to have discovered funds linked to the victim's address."
      },
      {
        "type": "steps",
        "title": "How a follow-on recovery scam can unfold",
        "items": [
          "A person reports a lost token, compromised wallet or failed transfer in a public forum.",
          "A fake support account contacts the person privately and claims to have a special recovery route.",
          "The account requests transaction details and may ask for a recovery phrase, private key or remote access.",
          "The scammer introduces an activation, tax, gas, verification or release fee.",
          "After payment, the scammer demands additional fees or disappears.",
          "The victim's wallet may also be compromised if signing authority or recovery material was disclosed."
        ]
      },
      {
        "type": "heading",
        "text": "Spot technical claims that do not make sense"
      },
      {
        "type": "paragraph",
        "text": "Scammers use technical vocabulary to make fabricated services appear credible. They may refer to blockchain synchronisation, wallet validation, liquidity unlocking, node activation, smart-contract repair or administrator intervention. A technical-sounding explanation is not evidence. Ask what exact system is involved, what public evidence supports the claim, and whether the process is documented by the wallet, exchange or network."
      },
      {
        "type": "bullet-list",
        "title": "Claims that require strong independent verification",
        "items": [
          "A person can reverse any confirmed transaction by contacting a blockchain administrator.",
          "A website can unlock any token simply by connecting a wallet.",
          "A wallet needs its recovery phrase entered into a third-party synchronisation portal.",
          "A payment to a private address will release funds already held by a smart contract.",
          "A secret recovery tool can access assets from any public wallet address.",
          "A guaranteed recovery percentage is available before the service has examined the evidence.",
          "A countdown or temporary recovery window means the victim must pay immediately."
        ]
      },
      {
        "type": "heading",
        "text": "Evaluate a recovery provider without surrendering control"
      },
      {
        "type": "steps",
        "title": "A safer provider assessment",
        "items": [
          "Do not respond through the unsolicited message; independently find the organisation's official contact details.",
          "Verify the organisation's legal identity, location, relevant professional credentials and track record through independent sources.",
          "Ask for a written explanation of the service, its limits, fees, risks and the evidence it needs.",
          "Ask whether the work is investigation, legal representation, exchange liaison or another specific service.",
          "Reject any request for recovery phrases, private keys, wallet passwords, OTPs or unrestricted remote access.",
          "Do not sign a transaction or message unless you understand exactly what it authorises and why it is needed.",
          "Check any claimed relationship with an exchange, wallet provider, regulator or law-enforcement body directly with that institution.",
          "Avoid upfront payments to personal accounts or unrelated wallets, especially where the provider promises guaranteed results.",
          "Keep written records and obtain independent legal or consumer-protection advice where significant funds are involved."
        ]
      },
      {
        "type": "paragraph",
        "text": "A legitimate professional may need public information such as a transaction hash, public wallet address, timestamps, correspondence or proof of an exchange account. Share only what is necessary through a verified channel. Public does not mean risk-free: transaction records can reveal financial activity and should be handled carefully."
      },
      {
        "type": "heading",
        "text": "Understand wallet permissions and signature risks"
      },
      {
        "type": "paragraph",
        "text": "Not every dangerous request asks for a recovery phrase. A fake recovery page may ask a user to connect a wallet and approve token spending, sign a transaction, or sign a message that the user does not understand. A connection alone does not always transfer assets, but subsequent approvals or signatures can grant authority or execute actions. Read the wallet's prompt and transaction details, verify the destination contract and reject requests that cannot be explained."
      },
      {
        "type": "bullet-list",
        "title": "Never treat these actions as harmless verification",
        "items": [
          "Approving a token allowance for an unknown contract.",
          "Signing a transaction that transfers assets or changes permissions.",
          "Signing an unfamiliar message that claims to validate ownership.",
          "Importing a wallet into an unverified application or browser extension.",
          "Installing remote-control software at the request of an unknown agent.",
          "Sharing a screen while entering a password, recovery phrase or one-time code."
        ]
      },
      {
        "type": "scenario",
        "title": "The recovery agent who asks for a small release fee",
        "setting": "A trader in Port Harcourt posts about a transfer sent to a fraudulent address.",
        "situation": "A person claiming to be a blockchain investigator says the funds have been located and can be returned after a small network activation payment. The person sends a wallet address and a screenshot of a supposed recovery dashboard.",
        "evidence": [
          "The investigator contacted the trader without being asked.",
          "The dashboard is not independently verifiable through an official institution.",
          "The payment is requested to a personal wallet address.",
          "The provider promises a return before explaining any lawful or technical mechanism.",
          "The provider says another fee will be required if the first payment is delayed."
        ],
        "decision": "Should the trader pay the activation fee to secure the recovered funds?",
        "consequence": "The trader may lose additional money to a second scam and expose more personal or financial information.",
        "response": "Do not pay. Preserve the messages, account identifiers, domain and payment details. Independently contact the relevant exchange or service and report the incident through appropriate verified channels. Treat the claimed recovery dashboard as untrusted."
      },
      {
        "type": "heading",
        "text": "Respond if recovery material has already been disclosed"
      },
      {
        "type": "paragraph",
        "text": "If a recovery phrase or private key has been entered into an untrusted site, assume the wallet may be compromised. Do not continue communicating with the scammer or use the compromised device to enter new secrets. From a clean, trusted device, seek the genuine wallet provider's security guidance. If assets remain, a carefully planned move to a newly created secure wallet may reduce further exposure, but this is a high-risk action: verify the destination, network, device and transaction details, and seek qualified help if uncertain. Never send additional funds to a recovery agent."
      },
      {
        "type": "steps",
        "title": "Immediate response to possible wallet-secret exposure",
        "items": [
          "Stop entering information into the suspicious page and disconnect from the scammer's session.",
          "Do not share additional phrases, keys, passwords, OTPs or identity documents.",
          "Use a trusted device and genuine wallet software to assess whether the wallet may be compromised.",
          "If assets remain, consider a secure migration to a newly generated wallet using independently verified guidance; do not rush or use a destination supplied by the scammer.",
          "Review token approvals and connected applications using trusted tools and official instructions.",
          "Change reused passwords and secure related email or exchange accounts; enable strong multi-factor authentication where available.",
          "Contact the relevant exchange or wallet provider through verified channels and provide necessary public evidence.",
          "Preserve transaction hashes, timestamps, domains, messages and payment records.",
          "Report the incident to the appropriate law-enforcement or cybercrime reporting channel in your jurisdiction."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not pay to recover a recovery phrase",
        "body": "A phrase or private key that has been exposed should be treated as compromised. A stranger cannot make it safe again by charging a fee or synchronising it."
      },
      {
        "type": "heading",
        "text": "Preserve evidence and protect yourself from repeat targeting"
      },
      {
        "type": "paragraph",
        "text": "Keep the original messages, usernames, phone numbers, email addresses, website domains, transaction hashes, wallet addresses and payment receipts. Record dates and times and avoid editing original evidence. Do not publish your full identity documents or sensitive financial details in public groups. After reporting, be cautious of anyone who claims to have obtained the case file and offers a private recovery arrangement."
      },
      {
        "type": "practical-action",
        "title": "Audit a wallet recovery offer",
        "items": [
          "Use a hypothetical recovery offer or a redacted example; do not contact a suspected scammer.",
          "Identify the organisation and determine whether the contact was unsolicited.",
          "List every requested item: public transaction details, personal information, wallet connection, signature, recovery phrase, payment or remote access.",
          "Check the claimed recovery process against the wallet or exchange's independently reached official documentation.",
          "Separate what the provider can plausibly investigate from what it claims it can guarantee.",
          "Record the red flags and evidence that would need independent verification.",
          "Write a safe response: stop engagement, preserve evidence and contact the relevant provider through a verified channel.",
          "Do not connect a live wallet, sign a message, disclose secrets or pay a fee during this exercise."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Recovery scams often follow the original incident",
        "body": "Victims may be contacted again by people claiming to be investigators, blockchain agents or asset-recovery specialists. Incident responders should warn victims about follow-on fraud and direct them to verified providers and reporting routes."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Be sceptical of guaranteed recovery",
        "body": "Verify the service, understand the documented process and never surrender wallet secrets or signing authority."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M27-L05-Q01",
        "prompt": "Which is a strong sign of a fake wallet recovery service?",
        "options": [
          "It asks for the recovery phrase and guarantees instant recovery",
          "It links to official wallet documentation",
          "It explains public transaction lookup",
          "It asks for a non-secret error message"
        ],
        "correctOption": 0,
        "explanation": "Requests for recovery material and guaranteed recovery claims are major red flags."
      },
      {
        "id": "CT-A07-M27-L05-Q02",
        "prompt": "Can a generic recovery website guarantee reversal of every confirmed blockchain transfer?",
        "options": [
          "Yes, always",
          "No; confirmed transfers are generally difficult or impossible to reverse",
          "Yes, if it has a logo",
          "Only if the user shares an OTP"
        ],
        "correctOption": 1,
        "explanation": "There is no universal mechanism to reverse confirmed blockchain transfers."
      },
      {
        "id": "CT-A07-M27-L05-Q03",
        "prompt": "What should you do when a support service requests your private key?",
        "options": [
          "Provide it after paying",
          "Reject the request and use official support",
          "Send a screenshot instead",
          "Enter it into a browser extension"
        ],
        "correctOption": 1,
        "explanation": "Private keys and recovery phrases must remain secret."
      },
      {
        "id": "CT-A07-M27-L05-Q04",
        "prompt": "Why are victims of an initial scam often targeted again?",
        "options": [
          "Recovery scammers exploit the victim's urgency and desire to retrieve assets",
          "The blockchain automatically publishes their password",
          "Wallets require a second fee to unlock",
          "Every support service is fraudulent"
        ],
        "correctOption": 0,
        "explanation": "Follow-on scammers exploit distress and promise unrealistic recovery outcomes."
      }
    ]
  },
  "CT-A07-M27-L06": {
    "lessonId": "CT-A07-M27-L06",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Safe wallet troubleshooting is a disciplined process: identify the symptom, verify the network and asset, consult trusted data, make only understood changes and preserve a path to recovery. It should never require you to disclose wallet secrets or trust an unsolicited recovery agent."
      },
      {
        "type": "heading",
        "text": "Use a structured troubleshooting workflow"
      },
      {
        "type": "steps",
        "title": "The six-stage process",
        "items": [
          "DESCRIBE: Record the symptom, wallet version, selected network and time of the problem without recording secrets.",
          "VERIFY: Confirm the wallet is genuine, the network is correct and the relevant asset or transaction exists on a trusted explorer.",
          "COMPARE: Check official network documentation, wallet support guidance and recipient requirements.",
          "CHANGE CAREFULLY: Make one documented, reversible configuration change at a time; avoid unknown software and destructive resets.",
          "RECHECK: Confirm whether the issue is resolved using trusted wallet and network information.",
          "PRESERVE: Keep relevant error messages, transaction hashes and support records, and report suspicious activity."
        ]
      },
      {
        "type": "heading",
        "text": "Know when a problem is security-related"
      },
      {
        "type": "paragraph",
        "text": "A missing token or connection error may be an ordinary display or service problem. An unfamiliar transaction, unexpected token approval, unknown wallet extension or request for recovery material may indicate a security incident. If you suspect compromise, stop signing transactions, use a trusted device, protect related accounts and follow the wallet's documented incident guidance."
      },
      {
        "type": "scenario",
        "title": "A wallet issue becomes a security incident",
        "setting": "A user in Cross River follows a video tutorial to add a custom token and network.",
        "situation": "After the setup, the user notices an unfamiliar token approval and receives a private message from someone claiming to be able to reverse it if the user shares the recovery phrase.",
        "evidence": [
          "The network and token details came from an unverified tutorial.",
          "The approval is unfamiliar and has not been reviewed.",
          "The support message is unsolicited.",
          "The request for recovery material is unsafe."
        ],
        "decision": "Should the user sign another transaction to let the helper reverse the approval?",
        "consequence": "The user may authorise another harmful action or expose the wallet's recovery material.",
        "response": "Do not sign or share secrets. Stop using the unverified configuration, inspect the approval through the wallet's trusted interface and official documentation, revoke it if appropriate and supported, and seek verified support. If the phrase may have been exposed, treat the wallet as compromised."
      },
      {
        "type": "heading",
        "text": "Keep a safe troubleshooting record"
      },
      {
        "type": "bullet-list",
        "title": "Useful non-secret information",
        "items": [
          "Wallet application name and version.",
          "Device operating system and approximate time of the issue.",
          "Selected network name and chain ID.",
          "Public wallet address, if necessary and appropriate to share.",
          "Public transaction hash and relevant explorer reference.",
          "Exact error message with personal or secret details redacted.",
          "Changes already made and the source of each configuration detail."
        ]
      },
      {
        "type": "paragraph",
        "text": "Do not include recovery phrases, private keys, passwords, PINs, OTPs, API secrets or private invitation links in a support ticket. A public address and transaction hash may reveal financial activity, so share them only with a provider or investigator who needs them."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Stop if troubleshooting asks you to surrender control",
        "body": "Never provide wallet secrets, install unknown recovery tools or approve an unexplained transaction just to fix a display or connection problem."
      },
      {
        "type": "heading",
        "text": "Establish a safe starting point"
      },
      {
        "type": "paragraph",
        "text": "Before troubleshooting, pause and determine whether the wallet is still under your control. If there are unexpected outgoing transfers, unknown approvals, suspicious software or a possible disclosure of recovery material, treat the situation as a potential security incident rather than an ordinary display fault. Do not continue experimenting with a wallet that may be compromised."
      },
      {
        "type": "bullet-list",
        "title": "Questions to answer before changing anything",
        "items": [
          "What exactly is failing: display, connection, transaction submission, confirmation or account access?",
          "When did the issue begin, and what changed immediately beforehand?",
          "Is the problem limited to one device, wallet application, network or account?",
          "Does a trusted public explorer show the same information as the wallet?",
          "Is there evidence of an unknown transaction, permission or connected application?",
          "Can the issue be investigated without deleting local data, exposing secrets or signing a transaction?"
        ]
      },
      {
        "type": "heading",
        "text": "Use a risk-based troubleshooting order"
      },
      {
        "type": "paragraph",
        "text": "Troubleshooting should move from observation to low-risk checks and only then to carefully controlled changes. Checking a public transaction hash is generally less risky than changing wallet permissions. Restarting an application is usually less destructive than clearing its data. Reinstalling, restoring a wallet or migrating assets can have serious consequences and should not be treated as routine first steps."
      },
      {
        "type": "steps",
        "title": "Order actions from lower to higher risk",
        "items": [
          "Observe and record the error without interacting with suspicious prompts.",
          "Check connectivity, application status, network selection and public explorer data.",
          "Consult the wallet's independently reached official documentation and service notices.",
          "Try reversible actions such as refreshing the interface or restarting the application when official guidance supports them.",
          "Review any proposed configuration change, its source and how to restore the previous setting.",
          "Pause before clearing data, reinstalling, restoring, changing signing permissions or moving assets.",
          "Escalate to verified support when the next action is unclear or could affect access to funds."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "One change at a time",
        "body": "Changing several settings together makes it harder to identify the cause and may introduce new problems. Record the original setting, make one understood change and verify the result before proceeding."
      },
      {
        "type": "heading",
        "text": "Protect recovery readiness before maintenance"
      },
      {
        "type": "paragraph",
        "text": "A self-custody wallet may depend on recovery material or another documented recovery mechanism. Clearing application data or uninstalling the wallet can remove local access information. Before maintenance, confirm that the genuine wallet supports the recovery method you intend to use and that you understand the process. Never test a recovery phrase by entering it into a website, online form, chat or tool claiming to validate it."
      },
      {
        "type": "bullet-list",
        "title": "Pre-maintenance safety checks",
        "items": [
          "Identify the exact wallet application and verify its official source.",
          "Read the wallet's current recovery and backup documentation.",
          "Confirm that the recovery method belongs to the correct wallet and account.",
          "Understand whether the proposed action clears cache, local data or the entire wallet profile.",
          "Make sure you can access required authentication methods for related accounts.",
          "Do not store recovery material in screenshots, email drafts, cloud notes or support tickets.",
          "If recovery readiness is uncertain, stop and seek verified guidance before destructive maintenance."
        ]
      },
      {
        "type": "heading",
        "text": "Handle token approvals and connected applications carefully"
      },
      {
        "type": "paragraph",
        "text": "Some wallet problems arise after connecting to a decentralised application or granting a token allowance. A token approval may allow a contract to spend tokens within the approved limits. Disconnecting a website from a wallet interface does not necessarily revoke an on-chain allowance. If an approval is unfamiliar, verify the contract and permission through trusted tools and the wallet's official guidance. Revoke only when you understand the transaction, network and fee requirements."
      },
      {
        "type": "steps",
        "title": "Review an unfamiliar wallet permission",
        "items": [
          "Stop interacting with the suspicious application and do not sign further prompts.",
          "Identify the network and token involved in the permission.",
          "Inspect the contract address and allowance using a reputable, independently reached source.",
          "Compare the permission with the action you intended to perform.",
          "Use official wallet guidance or a trusted permission-management tool to understand revocation.",
          "Verify the revocation transaction and its outcome on the correct network.",
          "Remember that revocation may require a network fee and does not reverse transfers that already occurred."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Disconnecting is not always revoking",
        "body": "Removing a website connection from the wallet interface may not cancel an on-chain token allowance. Verify the actual permission and its status rather than relying only on a disconnected-app label."
      },
      {
        "type": "heading",
        "text": "Know when to escalate instead of continuing"
      },
      {
        "type": "paragraph",
        "text": "Escalation is appropriate when evidence suggests compromise, when a transaction's status is unclear, when a wallet recovery process is not understood, or when the next proposed step could irreversibly affect assets. Use the wallet provider's official support channel, the receiving exchange's verified support route or an appropriate incident-response professional. Support should be able to explain why it needs each piece of information."
      },
      {
        "type": "bullet-list",
        "title": "Escalation triggers",
        "items": [
          "An outgoing transaction or approval you did not authorise.",
          "A recovery phrase or private key may have been exposed.",
          "The wallet application or extension may be counterfeit or compromised.",
          "A transaction is stuck and the correct next step is not clear.",
          "A proposed fix requires signing an unfamiliar message or transaction.",
          "The wallet may be unrecoverable after local data loss.",
          "A provider or support agent asks for secrets, remote access or an unexplained payment."
        ]
      },
      {
        "type": "scenario",
        "title": "A rushed fix could destroy access",
        "setting": "A student in Ugep uses a self-custody wallet on a phone with limited storage.",
        "situation": "The wallet crashes after an update. A video comment recommends clearing all app data. The student is unsure whether the wallet's recovery method is backed up and can be used.",
        "evidence": [
          "The wallet crashes after a software update.",
          "No evidence yet shows that the blockchain account or assets are missing.",
          "Clearing app data may remove local wallet information.",
          "The student has not confirmed recovery readiness."
        ],
        "decision": "Should the student clear all application data immediately?",
        "consequence": "The student may lose local access and be unable to restore the wallet if the recovery method is unavailable or incorrect.",
        "response": "Do not clear data yet. Record the error, check official maintenance guidance and confirm the genuine wallet's recovery process. Use lower-risk troubleshooting first and seek verified support if recovery readiness remains uncertain."
      },
      {
        "type": "heading",
        "text": "Preserve evidence without exposing sensitive information"
      },
      {
        "type": "paragraph",
        "text": "A useful troubleshooting record allows another person to reproduce the reasoning without receiving control of the wallet. Record timestamps, application versions, network details, public transaction hashes, exact error messages and each action taken. Redact account identifiers or personal information when they are not needed. Never include recovery phrases, private keys, passwords, PINs, OTPs, authentication backup codes or secret API credentials."
      },
      {
        "type": "steps",
        "title": "Prepare a support-ready incident summary",
        "items": [
          "Describe the expected behaviour and the actual behaviour.",
          "Record the time the issue started and any recent application or network changes.",
          "Identify the wallet application, version, device and selected network.",
          "Include a public transaction hash only when relevant to the problem.",
          "List the checks already completed and their results.",
          "Attach redacted screenshots that show the error without exposing secrets.",
          "State whether any unfamiliar transaction, approval or support contact appeared.",
          "Ask the provider for the next documented safe step; do not grant remote access or disclose wallet secrets."
        ]
      },
      {
        "type": "scenario",
        "title": "A suspicious approval during routine troubleshooting",
        "setting": "A small business owner in Calabar tries to fix a token display problem after adding a custom network.",
        "situation": "A wallet notification shows a new token allowance for a contract the owner does not recognise. A chat contact says the owner should approve a second transaction to reverse the first.",
        "evidence": [
          "The token display issue began after following an unverified tutorial.",
          "The allowance contract is unfamiliar.",
          "The proposed second transaction has not been independently explained.",
          "The helper contacted the owner through an unsolicited message."
        ],
        "decision": "Should the owner sign the proposed reversal transaction?",
        "consequence": "The second signature may authorise another harmful action or increase the attacker's access.",
        "response": "Do not sign. Stop interacting with the helper, preserve the public transaction and approval details, and inspect the permission through trusted wallet documentation and a reputable tool. Escalate through verified support and treat any exposed recovery material as compromised."
      },
      {
        "type": "heading",
        "text": "Apply a final verification before closing the issue"
      },
      {
        "type": "paragraph",
        "text": "Do not mark a wallet issue resolved merely because an error message disappears. Confirm the expected result using an appropriate independent source: a correct network and address, a public transaction record, a verified service-status update or a documented wallet operation. Check that no unexpected permissions or transactions remain and that the user can continue safely without exposing wallet control material."
      },
      {
        "type": "practical-action",
        "title": "Complete a safe troubleshooting case review",
        "items": [
          "Select a hypothetical wallet problem such as a missing token, pending transfer, connection error or unfamiliar approval.",
          "Write the symptom and the expected behaviour in one or two sentences.",
          "Identify the network, wallet application and public evidence that would help verify the issue.",
          "Order the proposed checks from lowest risk to highest risk.",
          "Mark any destructive action, secret disclosure, unexplained signature or remote-access request as a stop condition.",
          "Record the exact evidence that would demonstrate the issue is resolved.",
          "Prepare a support summary containing only necessary non-secret information.",
          "Conclude whether the case is a display issue, provider issue, transaction issue or potential security incident."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Safe troubleshooting is repeatable and auditable",
        "body": "A good process records the initial state, evidence, change made, result and escalation. This helps distinguish configuration problems from compromise and prevents repeated risky experimentation."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify first, change carefully, preserve evidence",
        "body": "Use official guidance and trusted network data. Protect key custody throughout the troubleshooting process."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M27-L06-Q01",
        "prompt": "What is the first stage of safe wallet troubleshooting?",
        "options": [
          "Describe the symptom and record non-secret context",
          "Install a recovery tool",
          "Share the recovery phrase",
          "Approve every wallet prompt"
        ],
        "correctOption": 0,
        "explanation": "Record the problem and context before making changes."
      },
      {
        "id": "CT-A07-M27-L06-Q02",
        "prompt": "What should you do if an unfamiliar token approval appears?",
        "options": [
          "Sign another transaction from an unknown helper",
          "Stop and inspect it through trusted wallet interfaces and documentation",
          "Ignore it and share the phrase",
          "Install a random browser extension"
        ],
        "correctOption": 1,
        "explanation": "Unfamiliar approvals may be security-related and should be investigated safely."
      },
      {
        "id": "CT-A07-M27-L06-Q03",
        "prompt": "Which information is appropriate for a support record?",
        "options": [
          "Recovery phrase and private key",
          "Public transaction hash and redacted error message",
          "Wallet password and OTP",
          "Private key screenshot"
        ],
        "correctOption": 1,
        "explanation": "Non-secret diagnostic details can help support; secrets must never be included."
      },
      {
        "id": "CT-A07-M27-L06-Q04",
        "prompt": "What is the best troubleshooting principle?",
        "options": [
          "Make many changes quickly",
          "Verify first, change carefully and preserve evidence",
          "Trust every tutorial",
          "Reset the wallet before checking recovery"
        ],
        "correctOption": 1,
        "explanation": "A controlled, evidence-based process reduces accidental loss and supports investigation."
      }
    ]
  }
};
