import type { AcademyLessonContentRecord } from "./lesson-content";

export const CRYPTO_SCAMS_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A07-M28-L01": {
    "lessonId": "CT-A07-M28-L01",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Cryptocurrency scams exploit the speed, complexity and often irreversible nature of digital-asset transactions. They may imitate exchanges, wallet providers, investment managers, friends, public figures or legitimate projects. The safest defence is to verify the person, platform, asset and requested action independently before connecting a wallet, sharing information or transferring funds."
      },
      {
        "type": "heading",
        "text": "Understand common crypto scam categories"
      },
      {
        "type": "bullet-list",
        "title": "Frequent patterns",
        "items": [
          "Investment and trading schemes that promise guaranteed or unusually high returns.",
          "Giveaway and airdrop scams that require an upfront payment or wallet approval.",
          "Impersonation of exchanges, wallet support teams, project administrators or public figures.",
          "Phishing websites and messages designed to steal credentials or recovery phrases.",
          "Fake recovery services targeting people who have already lost funds.",
          "Romance, employment and business relationship scams that gradually introduce crypto transfers.",
          "Address poisoning and payment redirection that exploit copied transaction history or lookalike addresses."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise the pressure tactics"
      },
      {
        "type": "paragraph",
        "text": "Scammers create urgency, secrecy, authority and fear of missing out. They may show fabricated dashboards, testimonials, screenshots or small initial payouts. A successful early withdrawal does not prove that an investment platform is legitimate; it may be bait to encourage a larger deposit."
      },
      {
        "type": "scenario",
        "title": "A guaranteed crypto investment",
        "setting": "A small business owner in Lagos is invited to a private investment group.",
        "situation": "An administrator promises a fixed daily return, displays screenshots of large profits and says the offer closes in one hour. Members are told not to discuss the opportunity outside the group.",
        "evidence": [
          "The return is described as guaranteed.",
          "The operator's identity and legal status are not independently established.",
          "Screenshots and group testimonials can be fabricated.",
          "Urgency and secrecy discourage verification."
        ],
        "decision": "Should the owner transfer funds before the deadline?",
        "consequence": "The operator may disappear, block withdrawals or demand additional fees to release supposed profits.",
        "response": "Do not transfer funds under pressure. Verify the business, operator, custody model, risks and withdrawal terms independently. Treat guaranteed returns and secrecy as serious warning signs."
      },
      {
        "type": "heading",
        "text": "Evaluate a crypto request"
      },
      {
        "type": "steps",
        "title": "Stop and verify",
        "items": [
          "Identify who is making the request and verify their identity through a separate trusted channel.",
          "Understand exactly what action is requested: payment, wallet connection, signature, token approval or disclosure.",
          "Verify the platform's official domain and app distribution source independently.",
          "Check token and network details using official documentation and trusted public data.",
          "Look for unrealistic returns, urgency, secrecy, upfront fees or threats.",
          "Do not rely on screenshots, testimonials, follower counts or group membership as proof.",
          "Pause if you cannot explain what a transaction or signature will authorise."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Crypto transfers may be difficult to reverse",
        "body": "Do not send funds to test a stranger's promise or pay an unexpected release fee. Verify the recipient and purpose before signing or transferring."
      },
      {
        "type": "heading",
        "text": "Understand why cryptocurrency attracts fraud"
      },
      {
        "type": "paragraph",
        "text": "Cryptocurrency systems can allow people to transfer value directly, interact with smart contracts and use services across borders. These features can be useful, but they also create risks. Transactions may be difficult to reverse, wallet addresses do not automatically reveal the identity of their owner, and users may interact with unfamiliar projects without the protections they expect from a regulated bank or conventional payment service. Scammers exploit gaps in knowledge about custody, networks, tokens and transaction permissions."
      },
      {
        "type": "bullet-list",
        "title": "Conditions scammers exploit",
        "items": [
          "Irreversibility: a confirmed transfer may not have a simple cancellation process.",
          "Pseudonymity: a public wallet address does not by itself establish who controls it.",
          "Technical complexity: unfamiliar networks, contracts and approvals can hide the real effect of an action.",
          "Fast-moving markets: fear of missing out can push people to skip checks.",
          "Cross-border activity: victims and operators may be in different jurisdictions.",
          "Public transaction data: scammers may use visible activity to personalise impersonation or follow-on fraud.",
          "Limited recourse: an intermediary may be unable to reverse a transfer once it has been confirmed."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish common crypto fraud models"
      },
      {
        "type": "paragraph",
        "text": "Crypto fraud is not one single technique. Some schemes steal access to an existing wallet; others persuade a person to transfer assets willingly, buy a counterfeit token, use a fake exchange or approve a malicious contract. Identifying the model helps determine what evidence to check and which action to avoid."
      },
      {
        "type": "bullet-list",
        "title": "How different schemes operate",
        "items": [
          "Investment fraud: an operator advertises unrealistic profits, fake trading activity or guaranteed returns to attract deposits.",
          "Pig-butchering or relationship investment fraud: a scammer builds trust over time before introducing a fabricated investment platform.",
          "Phishing: a counterfeit website or message captures login details, recovery phrases or other credentials.",
          "Impersonation: an attacker pretends to be a wallet provider, exchange, project administrator, public figure or trusted contact.",
          "Giveaway and airdrop fraud: a fake reward requires payment, a dangerous signature or a token approval.",
          "Fake exchange or wallet: a counterfeit application or website displays fabricated balances and blocks withdrawals.",
          "Address and payment manipulation: a lookalike or substituted address diverts a transfer.",
          "Recovery fraud: a second scammer promises to retrieve assets lost in an earlier incident."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise the stages of a multi-step crypto scam"
      },
      {
        "type": "steps",
        "title": "A common fraud sequence",
        "items": [
          "Attraction: the scammer uses an investment claim, giveaway, relationship, job offer or urgent warning to initiate contact.",
          "Trust building: fake credentials, testimonials, small payouts or copied branding make the offer appear credible.",
          "Commitment: the victim is encouraged to create an account, install an application, connect a wallet or make a small deposit.",
          "Escalation: the scammer requests larger transfers, additional permissions or more personal information.",
          "Obstruction: withdrawals fail, accounts are frozen or unexpected taxes and release fees appear.",
          "Repeat targeting: a fake investigator or recovery agent contacts the victim and promises to retrieve the lost funds."
        ]
      },
      {
        "type": "paragraph",
        "text": "A scam may not follow every stage, and some attacks happen in one message or transaction. The sequence is a useful investigation model, not a rule that every fraud must fit."
      },
      {
        "type": "scenario",
        "title": "A small withdrawal is used to build confidence",
        "setting": "A young professional in Ugep joins an online cryptocurrency investment community.",
        "situation": "The platform allows a small initial withdrawal after the user deposits a modest amount. The administrator then encourages a much larger deposit, claiming that the user's account has reached a higher investment tier.",
        "evidence": [
          "The platform's operator and custody arrangements have not been independently verified.",
          "The first withdrawal is being used as proof that larger withdrawals will work.",
          "The next deposit is tied to a deadline and a higher promised return.",
          "The user cannot independently verify the trading activity shown in the dashboard."
        ],
        "decision": "Does the successful small withdrawal prove that the platform is legitimate?",
        "consequence": "The early payout may be bait. A larger deposit may become inaccessible when the operator blocks withdrawals or demands additional fees.",
        "response": "Do not increase the deposit based on the early payout. Verify the operator, platform, legal status, custody arrangements and withdrawal terms independently. Treat guaranteed returns and pressure to deposit more as serious warning signs."
      },
      {
        "type": "heading",
        "text": "Check evidence instead of appearances"
      },
      {
        "type": "paragraph",
        "text": "A polished website, token logo, social-media following, influencer endorsement or dashboard can be copied or fabricated. Evidence should be relevant to the exact claim. A real company registration does not prove that a particular investment is safe. A token appearing on an explorer does not prove that it is valuable or endorsed by a project. A successful transaction does not establish that the recipient is trustworthy."
      },
      {
        "type": "bullet-list",
        "title": "Match each claim with appropriate evidence",
        "items": [
          "Identity claim: verify the person or organisation through independently published official channels.",
          "Platform claim: verify the exact domain, application publisher, service terms and relevant regulatory status.",
          "Investment claim: examine the business model, risks, custody, withdrawal conditions and independent evidence; do not treat returns as guaranteed.",
          "Token claim: verify the exact network and contract or asset identifier through trusted project documentation and public network data.",
          "Payment claim: confirm the recipient, amount, network and purpose before authorising a transfer.",
          "Support claim: contact the provider through a channel you reached independently, not through the message being investigated.",
          "Recovery claim: distinguish tracing or investigation from an actual ability to control or return assets."
        ]
      },
      {
        "type": "heading",
        "text": "Understand wallet connections, signatures and approvals"
      },
      {
        "type": "paragraph",
        "text": "A request to connect a wallet, sign a message, submit a transaction or approve token spending can have different consequences. Connecting a wallet may expose a public address and account activity. A signature may authenticate a message or authorise an action, depending on what is being signed. A token approval may grant a contract permission to spend tokens within specified limits. Do not assume every prompt is harmless simply because it appears inside a familiar wallet."
      },
      {
        "type": "steps",
        "title": "Pause before interacting with a crypto site",
        "items": [
          "Verify the exact domain and how you reached it.",
          "Identify the organisation and the purpose of the requested interaction.",
          "Read the wallet prompt and determine whether it is a connection, message signature, transaction or spending approval.",
          "Check the network, contract address, asset and permissions involved.",
          "Reject any request for a recovery phrase, private key or unexplained payment.",
          "If the effect cannot be understood or independently verified, cancel and seek official guidance."
        ]
      },
      {
        "type": "scenario",
        "title": "A familiar project account announces an urgent reward",
        "setting": "A crypto community member in Calabar sees a reward announcement in a messaging group.",
        "situation": "The post uses the project's familiar logo and administrator name. It links to a site that asks users to connect their wallet and approve a token allowance to claim the reward before midnight.",
        "evidence": [
          "The announcement was not independently located on the project's official channels.",
          "The domain differs from the project's known official domain.",
          "The requested token allowance is not explained by the reward announcement.",
          "The deadline is used to discourage careful review."
        ],
        "decision": "Should the member approve the allowance because the announcement appears to come from a familiar administrator?",
        "consequence": "The member may grant an unknown contract permission to move tokens from the wallet.",
        "response": "Do not approve. Verify the reward through independently reached official project channels, inspect the exact domain and contract, and reject permissions whose purpose and scope you cannot explain."
      },
      {
        "type": "heading",
        "text": "Protect yourself during crypto transactions"
      },
      {
        "type": "bullet-list",
        "title": "A pre-transaction safety routine",
        "items": [
          "Confirm the recipient using a previously verified address or an independent trusted channel.",
          "Check the exact asset, network, destination and amount in the wallet before confirming.",
          "Be alert to address substitution, lookalike addresses and last-minute changes.",
          "Understand any contract interaction or token approval before signing.",
          "Check fees and avoid unexplained release, tax or activation payments.",
          "Do not rely on screenshots or a sender's claim that a transfer is complete.",
          "For a significant transfer, consider a carefully verified test transaction only when it is appropriate and does not create additional risk.",
          "Keep transaction hashes and other relevant public evidence without exposing wallet secrets."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not pay a fee to unlock supposed profits",
        "body": "Unexpected taxes, verification charges, gas deposits or release fees demanded by an investment platform may be part of the fraud. Verify any legitimate fee directly with the actual service through an independent official channel."
      },
      {
        "type": "heading",
        "text": "Respond safely when you suspect crypto fraud"
      },
      {
        "type": "paragraph",
        "text": "If you suspect fraud, stop sending funds and stop signing unfamiliar requests. Do not confront the suspected operator or pay a recovery agent. Preserve public transaction hashes, wallet addresses, domains, messages, usernames, timestamps and payment records. Contact the relevant exchange, wallet provider or financial institution through verified channels, and report the incident to the appropriate authority. If wallet secrets may have been exposed, treat the wallet as compromised and follow a safe incident-response process."
      },
      {
        "type": "steps",
        "title": "First response checklist",
        "items": [
          "Stop the payment, wallet connection or signature process if it is still pending and can safely be cancelled.",
          "Do not send additional money to recover, unlock or validate the original transfer.",
          "Preserve messages, domains, account identifiers, transaction hashes, wallet addresses and timestamps.",
          "Contact the relevant exchange, wallet provider or financial institution using independently verified details.",
          "If credentials or recovery material were exposed, secure affected accounts and follow the wallet's official compromise guidance.",
          "Report through appropriate official channels and keep a factual record of what happened.",
          "Be alert to follow-on recovery scams targeting people who report losses publicly."
        ]
      },
      {
        "type": "practical-action",
        "title": "Analyse a cryptocurrency fraud claim",
        "items": [
          "Choose a hypothetical crypto offer, investment message, giveaway or wallet request; do not interact with a live suspicious service.",
          "Write down the exact claim and the action the sender wants the recipient to take.",
          "Identify the person, organisation, domain, asset, network and wallet permissions involved.",
          "List the independent evidence needed to verify each important claim.",
          "Identify pressure tactics, unexplained fees, secrecy requests and technical actions that are not clearly explained.",
          "Decide which action should be paused or refused until verification is complete.",
          "Write a safe next step that preserves evidence and uses official support or reporting channels.",
          "Do not connect a wallet, sign a message, approve a contract or disclose wallet secrets during the exercise."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Scams often combine multiple techniques",
        "body": "An investment fraud may begin with social engineering, move to a counterfeit platform, use a fake token balance as evidence and finish with a recovery-fee demand. Analyse the complete sequence rather than treating each message as an isolated event."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the person, platform and transaction",
        "body": "A convincing story or dashboard is not evidence. Slow down, verify independently and refuse unexplained payments or approvals."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M28-L01-Q01",
        "prompt": "Which is a strong warning sign of a crypto investment scam?",
        "options": [
          "A clear explanation of risk",
          "Guaranteed high returns combined with urgency",
          "Independent verification of the operator",
          "Transparent withdrawal terms"
        ],
        "correctOption": 1,
        "explanation": "Guaranteed returns and pressure to act quickly are common fraud indicators."
      },
      {
        "id": "CT-A07-M28-L01-Q02",
        "prompt": "Why are screenshots of profits insufficient proof?",
        "options": [
          "Screenshots can be fabricated or show a controlled demonstration",
          "Screenshots are always encrypted",
          "They prove legal registration",
          "They prove funds are withdrawable"
        ],
        "correctOption": 0,
        "explanation": "Visual evidence can be manipulated and does not establish real custody or withdrawals."
      },
      {
        "id": "CT-A07-M28-L01-Q03",
        "prompt": "What should you do when a crypto request arrives from a known person's account but seems unusual?",
        "options": [
          "Send immediately",
          "Verify the request through a separate trusted channel",
          "Ask the account to send its password",
          "Share your recovery phrase"
        ],
        "correctOption": 1,
        "explanation": "A familiar account may be compromised or impersonated."
      },
      {
        "id": "CT-A07-M28-L01-Q04",
        "prompt": "Which actions should be verified before approval?",
        "options": [
          "Only the wallet's colour theme",
          "Payments, wallet connections, signatures and token approvals",
          "Only social media likes",
          "Only the token logo"
        ],
        "correctOption": 1,
        "explanation": "Each action can expose funds or grant permissions."
      }
    ]
  },
  "CT-A07-M28-L02": {
    "lessonId": "CT-A07-M28-L02",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Crypto phishing uses deceptive messages, websites, QR codes, social accounts or browser prompts to steal access or trick a person into authorising a harmful transaction. The target may be a wallet recovery phrase, exchange password, one-time code, private key or permission to move tokens."
      },
      {
        "type": "heading",
        "text": "Recognise crypto phishing channels"
      },
      {
        "type": "bullet-list",
        "title": "Where phishing appears",
        "items": [
          "Direct messages claiming that a wallet needs verification or migration.",
          "Emails and SMS messages imitating exchanges or wallet providers.",
          "Sponsored search results and cloned project websites.",
          "Fake airdrop, token claim and giveaway pages.",
          "QR codes posted at events or sent in private messages.",
          "Social media accounts impersonating project moderators or support staff.",
          "Browser extensions or mobile applications distributed outside official channels."
        ]
      },
      {
        "type": "heading",
        "text": "Inspect the requested action"
      },
      {
        "type": "paragraph",
        "text": "A phishing page may look authentic but use a lookalike domain, misleading subdomain, altered character or unexpected redirect. More importantly, examine what it asks you to do. A page that requests a recovery phrase, private key or unexplained wallet signature is dangerous even if its visual design looks professional."
      },
      {
        "type": "scenario",
        "title": "A fake wallet verification alert",
        "setting": "A Pi community member receives a message in a social group.",
        "situation": "The message says the wallet will be suspended unless the user completes verification through a link. The page uses familiar colours and asks for the wallet passphrase and a transaction signature.",
        "evidence": [
          "The message is unsolicited and creates urgency.",
          "The domain is not confirmed through official Pi or wallet channels.",
          "The page requests secret recovery material.",
          "The signature purpose is not explained."
        ],
        "decision": "Should the user complete verification to avoid suspension?",
        "consequence": "The user may surrender wallet access or authorise an asset transfer.",
        "response": "Do not open or complete the link. Navigate independently to official services, verify any announcement through trusted channels and report the impersonation."
      },
      {
        "type": "heading",
        "text": "Verify a link safely"
      },
      {
        "type": "steps",
        "title": "Phishing-resistant link checks",
        "items": [
          "Do not use the message link as your starting point; navigate independently to the official service.",
          "Inspect the full domain, including spelling, subdomains and unusual characters.",
          "Treat HTTPS as transport protection, not proof that a website is genuine.",
          "Check announcements using more than one independently verified official channel.",
          "Do not enter recovery phrases, private keys, passwords or OTPs into unsolicited pages.",
          "Read every wallet signature and transaction request; reject anything you cannot explain.",
          "Report suspicious links and preserve the message, sender and timestamp without forwarding the link as a recommendation."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A real-looking page can still be a phishing page",
        "body": "Logos, padlocks, professional design and familiar names are easy to copy. Verify the exact domain and requested action independently."
      },
      {
        "type": "heading",
        "text": "Understand the different types of crypto phishing"
      },
      {
        "type": "paragraph",
        "text": "Crypto phishing is not limited to a fake login page. An attacker may imitate a project announcement, manipulate a search result, send a malicious QR code, compromise a legitimate social account or create a website that asks a wallet to sign a transaction. Some attacks steal information directly; others trick the victim into granting permission or transferring assets."
      },
      {
        "type": "bullet-list",
        "title": "Common phishing techniques",
        "items": [
          "Domain impersonation: a lookalike domain imitates the spelling or appearance of a genuine service.",
          "Subdomain deception: a trusted-looking name appears before a different registered domain.",
          "Unicode and homoglyph tricks: characters that look alike are used to disguise a domain or account name.",
          "Search advertising abuse: a sponsored result directs users to a counterfeit wallet or exchange page.",
          "QR phishing: a QR code hides a destination that may be difficult to inspect before opening.",
          "Social account compromise: a real community account is taken over and used to publish malicious links.",
          "Wallet drainer pages: a site encourages a connection or signature that can authorise harmful asset movement.",
          "Fake support conversations: an impersonator asks for recovery material, remote access or a transaction approval."
        ]
      },
      {
        "type": "heading",
        "text": "Read a web address correctly"
      },
      {
        "type": "paragraph",
        "text": "The registered domain is the key part of a web address to identify. In a URL such as https://wallet.example.com.security-check.test/path, the registered domain is security-check.test, not example.com. Attackers exploit the fact that people scan the beginning of a URL and stop reading. A familiar brand name appearing somewhere in the address does not mean the brand owns the site."
      },
      {
        "type": "steps",
        "title": "Inspect the destination",
        "items": [
          "Read the hostname from right to left to identify the registered domain and its ending.",
          "Check for misspellings, extra words, substituted characters, unexpected hyphens or unusual domain endings.",
          "Do not assume a padlock or HTTPS certificate means the organisation is genuine.",
          "Treat shortened links and redirects as unknown destinations until independently verified.",
          "Do not rely on a logo, page title, browser tab icon or search ranking as proof of ownership.",
          "When in doubt, close the page and type a known official address or use a saved trusted bookmark."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "The beginning of a URL can be misleading",
        "body": "A brand name or familiar word may be placed inside a much longer attacker-controlled domain. Identify the actual registered domain before trusting the destination."
      },
      {
        "type": "heading",
        "text": "Understand what a wallet prompt can expose"
      },
      {
        "type": "paragraph",
        "text": "A phishing page may ask you to connect a wallet, sign a message, approve token spending or submit a transaction. These are not interchangeable actions. A connection often reveals a public address; a signature may prove control or authorise a structured message; a token approval may grant a contract permission to spend assets; and a transaction may transfer assets or interact with a smart contract. The exact effect depends on the network, wallet and contract."
      },
      {
        "type": "bullet-list",
        "title": "Warning signs in wallet interactions",
        "items": [
          "The page asks for a recovery phrase or private key to connect or verify a wallet.",
          "The wallet prompt shows an unfamiliar contract or destination that the page does not explain.",
          "An approval requests unlimited or unexpectedly broad token spending permission.",
          "A message signature contains unfamiliar structured data or a request to authorise an asset-related action.",
          "The displayed network, asset, recipient or amount differs from the intended operation.",
          "The page says a transaction must be signed to receive a reward but does not explain what is being authorised.",
          "The site pressures you to approve multiple prompts quickly or discourages reading them."
        ]
      },
      {
        "type": "scenario",
        "title": "A sponsored search result imitates an exchange",
        "setting": "A trader in Port Harcourt searches for an exchange login page using a mobile browser.",
        "situation": "The first result is a sponsored listing with the exchange's logo and a familiar-looking name. The page loads over HTTPS and asks the trader to sign in, then requests an additional wallet verification signature.",
        "evidence": [
          "The result is an advertisement rather than a saved or independently verified official destination.",
          "The hostname contains extra words and does not match the exchange's independently confirmed domain.",
          "The page requests a wallet signature unrelated to the expected sign-in process.",
          "The logo and HTTPS connection do not establish that the page belongs to the exchange."
        ],
        "decision": "Should the trader continue because the result appears first and the page has a padlock?",
        "consequence": "The trader may disclose credentials or authorise an action on an attacker-controlled site.",
        "response": "Close the page without entering information or signing. Navigate to the exchange through a previously verified address or official application, and report the suspicious advertisement through appropriate channels."
      },
      {
        "type": "heading",
        "text": "Treat QR codes, attachments and mobile links carefully"
      },
      {
        "type": "paragraph",
        "text": "QR codes are simply a way to encode information, often a URL or payment destination. They do not make the destination trustworthy. A sticker can be placed over a genuine code at an event or merchant location, and a code shared in a group can direct users to a counterfeit claim page. On a phone, preview the destination before opening it and verify the domain independently. The same caution applies to files and browser extensions promoted as wallet updates or security tools."
      },
      {
        "type": "scenario",
        "title": "A fake QR code at a crypto community event",
        "setting": "A participant at a community event in Calabar sees a poster advertising a token reward.",
        "situation": "The poster displays a QR code and a familiar project logo. The page it opens asks the participant to connect a wallet and approve a contract to claim the reward.",
        "evidence": [
          "The poster does not identify an independently verifiable organiser.",
          "The QR destination has not been confirmed through the project's official channels.",
          "The contract approval is not explained as part of the reward.",
          "The reward is presented as time-limited to encourage quick action."
        ],
        "decision": "Should the participant approve the contract because the poster is displayed at a public event?",
        "consequence": "A malicious contract may receive permission to move tokens from the connected wallet.",
        "response": "Do not connect or approve. Verify the event and reward through independently reached official project channels, inspect the exact destination and contract, and alert the event organiser if the poster appears altered."
      },
      {
        "type": "heading",
        "text": "Recognise phishing beyond the website"
      },
      {
        "type": "bullet-list",
        "title": "Other places attackers hide malicious requests",
        "items": [
          "Messaging groups: fake administrators send private links and claim that members must migrate or verify accounts.",
          "Email: messages imitate exchange notices, tax alerts, account warnings or withdrawal confirmations.",
          "Social media: fake support accounts reply to public complaints and invite victims into private conversations.",
          "Browser extensions: untrusted extensions may observe browsing activity or interfere with wallet pages.",
          "Mobile applications: counterfeit apps may imitate wallets or request unnecessary device permissions.",
          "Clipboard manipulation: malware may replace a copied wallet address with an attacker's address.",
          "Remote support: a supposed technician asks the user to install software or share the screen while accessing a wallet."
        ]
      },
      {
        "type": "paragraph",
        "text": "A genuine account can be compromised, and a familiar contact can unknowingly forward a malicious link. Verify unusual requests through a separate channel, even when the sender's profile or conversation history looks familiar."
      },
      {
        "type": "heading",
        "text": "What to do if you opened a suspicious link"
      },
      {
        "type": "steps",
        "title": "Respond according to what happened",
        "items": [
          "If you only opened the page and entered nothing, close it, do not download files or approve prompts, and keep the link as evidence.",
          "If you entered a password, change it from the official service using a trusted device and review active sessions and recovery settings.",
          "If you shared an OTP or authentication code, contact the affected service immediately through its official channel and secure the account.",
          "If you disclosed a recovery phrase or private key, treat the wallet as compromised and follow a safe migration process using a trusted device and secure wallet setup.",
          "If you signed a message, submitted a transaction or approved token spending, inspect the exact action and relevant on-chain records; seek qualified help to assess and revoke permissions where appropriate.",
          "If you installed an application or browser extension, stop using it, assess device security and remove it through a safe process.",
          "Preserve the URL, messages, timestamps, wallet addresses and transaction hashes; do not share secrets while reporting."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not return to the phishing page to investigate",
        "body": "Do not revisit a suspicious site, reconnect a wallet or repeat a signature to understand what happened. Use trusted security tools, official support channels and public transaction records where appropriate."
      },
      {
        "type": "practical-action",
        "title": "Conduct a safe crypto phishing review",
        "items": [
          "Use a fictional or safely documented example URL rather than visiting an active suspicious website.",
          "Identify the registered domain and note any spelling, subdomain, redirect or character tricks.",
          "Record how the link was delivered: email, SMS, search result, QR code, social account or messaging group.",
          "Identify what the page asks the user to disclose, connect, sign, approve, download or pay.",
          "Match each requested action to its possible security impact.",
          "List independent sources that could confirm the organisation, domain or announcement.",
          "Write a safe response for someone who opened the link, entered credentials or approved a wallet request.",
          "Do not enter real credentials, disclose wallet secrets, connect a wallet or sign a transaction during this exercise."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Phishing is about the action, not just the URL",
        "body": "Modern wallet phishing may use legitimate hosting, compromised websites or authentic-looking connection flows. Analysts inspect domain provenance, redirect chains, requested permissions and transaction calldata where available."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Do not authenticate through unsolicited links",
        "body": "Navigate independently, verify the domain and never disclose recovery material or approve an unexplained wallet request."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M28-L02-Q01",
        "prompt": "What should you do with an unsolicited wallet suspension link?",
        "options": [
          "Open it and enter the recovery phrase",
          "Navigate independently to the official service and verify the alert",
          "Forward it to friends",
          "Connect every wallet to test it"
        ],
        "correctOption": 1,
        "explanation": "Independent navigation avoids relying on a potentially malicious link."
      },
      {
        "id": "CT-A07-M28-L02-Q02",
        "prompt": "What does HTTPS prove about a website?",
        "options": [
          "That the business is legitimate",
          "That the connection is encrypted and the certificate matches the domain",
          "That a wallet signature is safe",
          "That a token is genuine"
        ],
        "correctOption": 1,
        "explanation": "HTTPS protects the connection but does not establish the site's legitimacy."
      },
      {
        "id": "CT-A07-M28-L02-Q03",
        "prompt": "Which request is especially dangerous on an unsolicited page?",
        "options": [
          "A public transaction hash",
          "A recovery phrase or unexplained transaction signature",
          "A public project announcement",
          "A non-secret error message"
        ],
        "correctOption": 1,
        "explanation": "Recovery phrases and transaction signatures can expose wallet control."
      },
      {
        "id": "CT-A07-M28-L02-Q04",
        "prompt": "How should you verify a wallet announcement?",
        "options": [
          "Trust the first private message",
          "Check independently verified official channels",
          "Rely on the logo",
          "Use only a shortened URL"
        ],
        "correctOption": 1,
        "explanation": "Independent official channels reduce impersonation risk."
      }
    ]
  },
  "CT-A07-M28-L03": {
    "lessonId": "CT-A07-M28-L03",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Cryptocurrency recovery scams target people after a failed transfer, wallet compromise, lost phrase or fake investment. The scammer claims to be an investigator, blockchain specialist, exchange agent or recovery expert and promises to retrieve assets for an upfront fee or access to the wallet."
      },
      {
        "type": "heading",
        "text": "Recognise recovery fraud"
      },
      {
        "type": "bullet-list",
        "title": "Common recovery-scam signals",
        "items": [
          "Guaranteed recovery of any cryptocurrency or confirmed transfer.",
          "Unsolicited contact shortly after a victim posts about a loss.",
          "Claims of special access to blockchain administrators or secret reversal tools.",
          "Upfront fees, taxes or deposits demanded before any verifiable service.",
          "Requests for recovery phrases, private keys, OTPs or remote access.",
          "Fake legal documents, badges, testimonials or fabricated case references.",
          "Pressure to keep the recovery process secret or move to a private chat."
        ]
      },
      {
        "type": "heading",
        "text": "Understand what can and cannot be recovered"
      },
      {
        "type": "paragraph",
        "text": "A blockchain transaction that has been confirmed is generally not reversible by a wallet provider or a generic recovery agent. Some incidents may have practical reporting, exchange-freeze or law-enforcement avenues, depending on where assets went and how quickly the incident is reported. None guarantees recovery. A legitimate investigator can help document and trace public transactions without taking control of the victim's wallet."
      },
      {
        "type": "scenario",
        "title": "A second loss after an investment scam",
        "setting": "A victim in Abuja reports a crypto investment loss on social media.",
        "situation": "A person claiming to work with an international recovery unit sends a direct message. They promise to retrieve the funds after a processing payment and ask for a wallet phrase to confirm ownership.",
        "evidence": [
          "The contact was unsolicited.",
          "The recovery is guaranteed before a case assessment.",
          "An upfront payment is demanded.",
          "The phrase request would expose wallet control."
        ],
        "decision": "Should the victim pay and provide the phrase to begin recovery?",
        "consequence": "The victim may lose more money and expose remaining wallet assets.",
        "response": "Do not pay or disclose secrets. Preserve the contact and transaction evidence, report through appropriate official channels and seek independently verified professional or legal advice where warranted."
      },
      {
        "type": "heading",
        "text": "Respond without creating another loss"
      },
      {
        "type": "steps",
        "title": "Safer recovery response",
        "items": [
          "Stop communication with the suspected recovery scammer and do not send more funds.",
          "Preserve transaction hashes, public addresses, messages, dates and payment records.",
          "Contact the relevant exchange or service through its verified support channel if funds passed through it.",
          "Report suspected fraud to appropriate law-enforcement or financial-crime reporting channels in your jurisdiction.",
          "Secure remaining accounts and wallets from a trusted device if compromise is suspected.",
          "Verify any investigator or legal representative independently before sharing case details.",
          "Do not pay an unsolicited recovery fee or provide wallet secrets."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Recovery scammers often target victims twice",
        "body": "Never pay an unsolicited agent or share wallet secrets because they promise guaranteed recovery. A genuine investigation does not require surrendering private keys."
      },
      {
        "type": "heading",
        "text": "Understand the difference between tracing and recovery"
      },
      {
        "type": "paragraph",
        "text": "Blockchain transaction tracing examines public ledger activity to follow transfers between addresses and identify possible service touchpoints. It can help establish a timeline and support an investigation. It does not automatically identify the person controlling an address, prove criminal intent, freeze an asset or return funds. Recovery may require cooperation from an exchange or custodian, legal authority, jurisdictional processes and timely reporting. Each case has different facts and outcomes are uncertain."
      },
      {
        "type": "bullet-list",
        "title": "What a blockchain trace can and cannot establish",
        "items": [
          "Can show: publicly recorded transactions, amounts, timestamps, token contracts and address relationships.",
          "Can help identify: possible interactions with exchanges, bridges or other services, subject to the quality of available data.",
          "Cannot by itself prove: the real-world identity of an address controller.",
          "Cannot by itself establish: why a person sent or received funds or whether a particular person committed an offence.",
          "Cannot guarantee: that an exchange will freeze assets or that authorities can recover them.",
          "Cannot reverse: a confirmed transaction simply because a tracing report identifies its path."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise the main recovery-scam approaches"
      },
      {
        "type": "bullet-list",
        "title": "Common impersonation and payment tactics",
        "items": [
          "Fake blockchain investigator: claims to have traced funds and asks for a fee to release them.",
          "Fake law-enforcement officer: uses fabricated badges, case numbers or official-looking documents.",
          "Fake exchange recovery desk: asks the victim to move funds or disclose account credentials.",
          "Fake lawyer or claims agent: promises a guaranteed refund after an advance payment.",
          "Fake recovery software: requires installation, remote access or wallet connection.",
          "Fake smart-contract recovery: asks the victim to approve a contract or send funds to a supposed recovery address.",
          "Recovery chain: several accounts pose as separate experts but are controlled by the same fraud network."
        ]
      },
      {
        "type": "paragraph",
        "text": "A scammer may use genuine public transaction information to make a false offer appear credible. Knowing the victim's wallet address or transaction hash does not prove that the sender is connected to an exchange, law-enforcement body or recovery specialist. Verify the organisation and the contact independently."
      },
      {
        "type": "heading",
        "text": "Evaluate recovery claims with evidence"
      },
      {
        "type": "steps",
        "title": "Questions to ask before trusting a recovery claim",
        "items": [
          "Who exactly is offering the service, and can the organisation be independently verified?",
          "How did the provider learn about the incident, and was the contact unsolicited?",
          "Is the service tracing, incident response, legal representation or another clearly defined activity?",
          "What evidence supports the claim that the funds reached a particular service or address?",
          "What can the provider actually do, and what depends on an exchange, custodian or public authority?",
          "Are the fees, scope, risks and limitations provided in writing before any engagement?",
          "Does the provider ask for wallet secrets, remote access, unexplained signatures or payment to a personal wallet?",
          "Can the claimed relationship with an exchange, regulator or law-enforcement agency be confirmed directly through that institution?"
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Verify the service, not the success story",
        "body": "Testimonials, screenshots, badges and transaction diagrams can be fabricated or taken out of context. Verify the provider's identity, legal standing, actual service and limitations through independent sources."
      },
      {
        "type": "heading",
        "text": "Understand upfront fees and staged payment demands"
      },
      {
        "type": "paragraph",
        "text": "A legitimate professional service may charge for clearly described work, but an unsolicited demand for a release fee, tax, activation payment or refundable deposit is a major warning sign. Scammers often begin with a small amount and then invent new charges when the victim has already paid. A payment to a private wallet does not become legitimate because the sender calls it a blockchain fee."
      },
      {
        "type": "bullet-list",
        "title": "Payment demands that should trigger a stop",
        "items": [
          "A fee must be paid to a private wallet before the provider will disclose basic case information.",
          "A supposed regulator or investigator asks for cryptocurrency to unlock a refund.",
          "The amount increases after each payment because of new unexplained conditions.",
          "The provider refuses to supply a written agreement, receipt or verifiable business details.",
          "The provider says payment must be made immediately to avoid losing the recovery window.",
          "The provider promises a guaranteed return that is unrelated to a documented legal or service process."
        ]
      },
      {
        "type": "scenario",
        "title": "A fake investigator knows the victim's transaction hash",
        "setting": "A small business owner in Port Harcourt reports a crypto loss in an online forum.",
        "situation": "A person claiming to be a blockchain investigator sends the owner the exact transaction hash and says the funds have been located. The person requests an upfront payment to activate a recovery case.",
        "evidence": [
          "The transaction hash is public information and could have been obtained by anyone.",
          "The investigator contacted the owner without a verified referral.",
          "No independent organisation confirms the investigator's identity or authority.",
          "The payment is requested before a clear written scope or limitations are supplied."
        ],
        "decision": "Does knowing the correct transaction hash prove that the investigator can recover the funds?",
        "consequence": "The owner may pay a second fraudster who has only inspected public blockchain information.",
        "response": "Do not pay based on the transaction hash. Independently verify the provider and its claimed authority, preserve the contact and transaction evidence, and use verified exchange or official reporting channels."
      },
      {
        "type": "heading",
        "text": "Use official channels after a cryptocurrency loss"
      },
      {
        "type": "paragraph",
        "text": "The right reporting route depends on where the transfer occurred, which services were involved and the victim's jurisdiction. Contact the exchange or custodial platform involved using contact details reached independently. If a bank, card or regulated payment service was used to fund the scam, contact that provider promptly as well. Report suspected criminal activity to the appropriate law-enforcement or cybercrime authority. A report may support an investigation, but it does not guarantee a refund or asset recovery."
      },
      {
        "type": "steps",
        "title": "Prepare a factual incident report",
        "items": [
          "Write a timeline of events with dates, times and time zone where known.",
          "Record the public transaction hashes, networks, token identifiers, sending and receiving addresses.",
          "Preserve messages, usernames, phone numbers, email addresses, domains and social-media profile links.",
          "Keep bank, exchange or payment receipts and reference numbers where applicable.",
          "Describe what was promised, what action was taken and what loss or exposure occurred.",
          "Separate facts you can demonstrate from assumptions about the identity or location of the suspected operator.",
          "Submit the report through a verified official channel and keep its reference number.",
          "Do not include recovery phrases, private keys, passwords, OTPs or authentication backup codes."
        ]
      },
      {
        "type": "heading",
        "text": "Protect evidence and personal information"
      },
      {
        "type": "paragraph",
        "text": "Keep original messages and files where possible. Take screenshots that show relevant context, dates and sender details, but preserve the original records too. Do not edit transaction hashes or messages, and do not publish identity documents, private conversations or financial records in public groups. Share evidence only with verified service providers or authorities that need it."
      },
      {
        "type": "bullet-list",
        "title": "Evidence handling principles",
        "items": [
          "Keep original files and message exports rather than relying only on cropped screenshots.",
          "Record when and how each item was obtained.",
          "Preserve full transaction hashes and the network on which they appear.",
          "Keep a separate copy of relevant records in a secure location.",
          "Redact unrelated personal information before sharing where appropriate.",
          "Never attach wallet secrets or authentication codes to an incident report."
        ]
      },
      {
        "type": "heading",
        "text": "Respond when you have already paid a recovery scammer"
      },
      {
        "type": "paragraph",
        "text": "Stop further payments and do not accept a new explanation for another fee. Preserve payment details and contact the sending bank, exchange or payment provider immediately through its official channel. Explain that the payment may be fraudulent and ask what options are available. If you shared credentials or wallet secrets, secure affected accounts and treat exposed wallet control material as compromised. Be alert to follow-on messages from people claiming they can recover the recovery fee."
      },
      {
        "type": "scenario",
        "title": "The recovery fee keeps increasing",
        "setting": "A graduate in Calabar has already paid a supposed recovery consultant.",
        "situation": "After receiving a fabricated case document, the consultant demands a second payment described as a tax clearance fee. When the graduate questions it, the consultant threatens to close the case and says the original payment will be lost.",
        "evidence": [
          "The consultant has introduced a new fee after the first payment.",
          "The supposed case document cannot be verified with the named institution.",
          "The payment is directed to a personal wallet.",
          "Threats and urgency are being used to prevent independent checks."
        ],
        "decision": "Should the graduate pay the second fee to avoid losing the first payment?",
        "consequence": "The graduate may lose even more money without any genuine recovery process taking place.",
        "response": "Do not pay again. Preserve the messages, payment records and document, contact the payment provider through a verified channel, and report the suspected fraud to the appropriate authority. Do not engage with anyone offering another guaranteed recovery."
      },
      {
        "type": "heading",
        "text": "Secure remaining accounts and wallets"
      },
      {
        "type": "steps",
        "title": "Contain further exposure",
        "items": [
          "If a wallet recovery phrase or private key was exposed, treat the wallet as compromised and follow a safe migration process using a trusted device.",
          "If an exchange password was exposed, change it through the official service and review active sessions and withdrawal settings.",
          "Secure the email account and phone number used for account recovery.",
          "Review unfamiliar token approvals and connected applications using trusted wallet guidance.",
          "Remove suspicious applications or extensions through a safe device-maintenance process.",
          "Enable appropriate multi-factor authentication and use unique passwords.",
          "Do not allow a recovery agent to remotely control the device or wallet."
        ]
      },
      {
        "type": "practical-action",
        "title": "Assess a cryptocurrency recovery offer",
        "items": [
          "Use a fictional or redacted recovery offer; do not contact a suspected scammer.",
          "Identify how the provider contacted the victim and what authority or expertise it claims.",
          "Separate public transaction tracing from actual control over funds or legal recovery powers.",
          "List the requested fees, documents, wallet actions, permissions and personal information.",
          "Check the organisation and any claimed institutional relationship through independent official channels.",
          "Identify unsupported guarantees, urgency, secrecy, threats and repeated payment demands.",
          "Prepare a safe response that preserves evidence, stops further payment and uses verified reporting channels.",
          "Do not disclose wallet secrets, connect a live wallet or pay a fee during this exercise."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Preserve chain evidence without promising outcomes",
        "body": "Transaction tracing can identify addresses, flows and service touchpoints, but attribution and asset recovery are separate challenges. A trace is evidence for investigation, not a guarantee that funds can be frozen or returned."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Document, report and protect what remains",
        "body": "Do not turn one incident into two. Preserve evidence, use verified reporting routes and reject guaranteed recovery offers."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M28-L03-Q01",
        "prompt": "Which is a hallmark of a recovery scam?",
        "options": [
          "A request for public transaction details through a verified channel",
          "Guaranteed recovery in exchange for an upfront fee and recovery phrase",
          "A clear explanation of investigative limits",
          "Advice to preserve evidence"
        ],
        "correctOption": 1,
        "explanation": "Guaranteed outcomes, upfront fees and secret requests are major warning signs."
      },
      {
        "id": "CT-A07-M28-L03-Q02",
        "prompt": "Can a recovery agent generally reverse any confirmed blockchain transaction?",
        "options": [
          "Yes, with a special dashboard",
          "No; confirmed transfers are generally not reversible by a generic agent",
          "Yes, if paid in advance",
          "Only by using a recovery phrase"
        ],
        "correctOption": 1,
        "explanation": "Blockchain transaction finality means generic reversal promises are misleading."
      },
      {
        "id": "CT-A07-M28-L03-Q03",
        "prompt": "What should a victim preserve?",
        "options": [
          "Only a screenshot of the promised profit",
          "Transaction hashes, addresses, messages, dates and payment records",
          "Their recovery phrase",
          "The wallet password in a public report"
        ],
        "correctOption": 1,
        "explanation": "Non-secret records help support reporting and investigation."
      },
      {
        "id": "CT-A07-M28-L03-Q04",
        "prompt": "Why is transaction tracing not the same as recovery?",
        "options": [
          "Tracing may identify flows but does not guarantee attribution, freezing or return",
          "Tracing automatically reverses transactions",
          "Every address reveals a person's identity",
          "A trace replaces law enforcement"
        ],
        "correctOption": 0,
        "explanation": "Analysis of on-chain flows does not itself provide control over assets."
      }
    ]
  },
  "CT-A07-M28-L04": {
    "lessonId": "CT-A07-M28-L04",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Fake wallet support impersonates the people and organisations users trust when something goes wrong. Scammers may pose as wallet moderators, exchange staff, Pi community administrators, project developers or customer-care agents to obtain secrets, remote access or transaction approval."
      },
      {
        "type": "heading",
        "text": "Identify impersonation tactics"
      },
      {
        "type": "bullet-list",
        "title": "Common tactics",
        "items": [
          "A support agent privately messages first and asks the user to verify ownership.",
          "A social profile copies an official logo, display name or staff photograph.",
          "A fake help desk asks the user to move funds to a safe or temporary wallet.",
          "A moderator claims an account will be suspended unless the user acts immediately.",
          "A support agent requests screen sharing, remote access or an installation file.",
          "A fake administrator asks for OTPs, passwords, private keys or recovery phrases."
        ]
      },
      {
        "type": "heading",
        "text": "Understand legitimate support boundaries"
      },
      {
        "type": "paragraph",
        "text": "A legitimate support representative may ask for a public transaction hash, wallet address, error description or device/app version when needed. They should not need your recovery phrase, private key, password or OTP. Never assume a verified-looking badge, group role or familiar account name proves that a person is authorised."
      },
      {
        "type": "scenario",
        "title": "A fake administrator in a community group",
        "setting": "A Pi community user posts a question about a delayed wallet transaction.",
        "situation": "An account with the project logo replies publicly, then sends a private message offering priority support. It asks the user to install a remote-access app and share an OTP.",
        "evidence": [
          "The agent initiated private contact unexpectedly.",
          "The identity has not been verified through an official channel.",
          "Remote access and OTP disclosure are requested.",
          "The support request is unrelated to a documented process."
        ],
        "decision": "Should the user accept the private assistance?",
        "consequence": "The impersonator may access accounts, intercept authentication or manipulate wallet actions.",
        "response": "Decline remote access and do not share the OTP. Open the official support route independently and verify the agent's identity there."
      },
      {
        "type": "heading",
        "text": "Verify a support representative"
      },
      {
        "type": "steps",
        "title": "Support verification routine",
        "items": [
          "Find the support route from the official website or application, not from a private message.",
          "Check the exact domain and account identity using independent official references.",
          "Initiate the support conversation yourself where possible.",
          "Share only the minimum non-secret diagnostic information needed.",
          "Reject requests for recovery phrases, private keys, passwords, PINs and OTPs.",
          "Do not install remote-control tools or unknown applications at a support agent's request.",
          "End the interaction and report it if the agent pressures, threatens or asks for unexplained wallet actions."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Support staff do not need your wallet recovery phrase",
        "body": "Anyone asking for a recovery phrase, private key or OTP to provide support should be treated as untrusted."
      },
      {
        "type": "heading",
        "text": "Understand how fake support finds its targets"
      },
      {
        "type": "paragraph",
        "text": "Scammers monitor public posts, community groups and comment sections for people describing wallet errors, delayed transfers, account restrictions or lost access. They may copy a real support profile, create a lookalike account, compromise an existing account or use a familiar community name. They then approach the person when the person is worried and more likely to accept urgent help. A scammer may know the project's terminology without having any official role."
      },
      {
        "type": "bullet-list",
        "title": "Where impersonators operate",
        "items": [
          "Replies beneath public posts asking for help with wallets or transactions.",
          "Direct messages on social networks after a person joins a crypto discussion.",
          "Messaging groups using copied logos, administrator labels or similar display names.",
          "Lookalike websites and search advertisements that imitate a wallet's help centre.",
          "Email messages that copy the wording and layout of genuine service notices.",
          "Phone calls or voice notes from people claiming to be technical support.",
          "Fake job, ambassador or verification programmes that request account access."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish identity signals from real authorisation"
      },
      {
        "type": "paragraph",
        "text": "A logo, profile photograph, username, follower count, group badge or administrator label is not proof of authority. Similar-looking usernames may differ by a character, punctuation mark or hidden Unicode character. A genuine account can also be compromised. Stronger verification comes from independently navigating to an official website or application and checking whether the same support process or contact is recognised there."
      },
      {
        "type": "steps",
        "title": "Verify an organisation and its support route",
        "items": [
          "Close the message and navigate to the organisation's official website or application using a known bookmark or independently verified address.",
          "Locate the support or help section from within that official service.",
          "Compare the exact domain and contact details; do not rely on a link supplied by the person contacting you.",
          "If the organisation publishes official social accounts, reach them through links on its independently verified website.",
          "Ask the official channel whether the support case, representative or process exists.",
          "Treat a refusal to verify, pressure to stay in a private chat or demand for secrecy as a warning sign.",
          "Remember that a matching display name or copied case number does not establish that the original contact is genuine."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Verify through a separate route",
        "body": "Do not use the suspicious message to verify itself. Find the organisation independently and confirm the contact using a channel that the suspected impersonator does not control."
      },
      {
        "type": "heading",
        "text": "Know what support may reasonably request"
      },
      {
        "type": "paragraph",
        "text": "A support team may need enough information to understand a technical problem. Depending on the service, this can include the application version, device model, operating system, approximate time of an error, a public wallet address, a transaction hash or a screenshot with sensitive details removed. Provide only what is necessary through a verified support channel. A public address or transaction hash can still reveal financial activity, so avoid posting it publicly unless there is a clear reason."
      },
      {
        "type": "bullet-list",
        "title": "Information that must remain private",
        "items": [
          "Wallet recovery or seed phrase, including individual words from it.",
          "Private keys or exported wallet files that provide signing control.",
          "One-time passwords, authentication codes and backup codes.",
          "Wallet, exchange or email passwords and account PINs.",
          "Screen-sharing or remote-control access that exposes accounts or signing prompts.",
          "Unnecessary identity documents, financial statements or personal records.",
          "A request to sign a message or transaction that you do not understand and did not independently initiate."
        ]
      },
      {
        "type": "heading",
        "text": "Recognise dangerous support instructions"
      },
      {
        "type": "bullet-list",
        "title": "High-risk actions disguised as troubleshooting",
        "items": [
          "Moving assets to a so-called temporary, secure or synchronisation wallet.",
          "Entering a recovery phrase into a website, form, chat or support application.",
          "Installing an unknown APK, browser extension or remote-access application.",
          "Scanning a QR code that opens a wallet connection or payment request.",
          "Approving a token allowance or signing a transaction to supposedly validate the wallet.",
          "Disabling security settings or multi-factor authentication to complete a support process.",
          "Sharing a screen while opening a wallet, password manager, email inbox or banking application."
        ]
      },
      {
        "type": "paragraph",
        "text": "A wallet signature is not automatically harmless. Depending on the network and request, a signature or approval may authorise a transaction, grant token spending permission or expose the user to a malicious contract. Read the wallet's displayed details and reject unexpected requests. If the meaning is unclear, stop and seek help through independently verified documentation or support."
      },
      {
        "type": "scenario",
        "title": "A copied support profile in a Pi community",
        "setting": "A community member asks publicly about a wallet synchronisation issue.",
        "situation": "An account using a familiar project logo and a nearly identical administrator name sends a private message. It offers to synchronise the wallet and asks the member to enter the recovery phrase into a form.",
        "evidence": [
          "The contact was unsolicited and moved the conversation into a private channel.",
          "The account name contains a subtle difference from the known community account.",
          "The form requests the wallet recovery phrase.",
          "The claimed synchronisation process cannot be confirmed through an independently opened official support route."
        ],
        "decision": "Should the member complete the form because the profile looks familiar?",
        "consequence": "Submitting the phrase could give the impersonator control of the wallet and any assets it can access.",
        "response": "Do not open or complete the form. Preserve the message, report the impersonating account to the platform and verify the wallet issue through the official application or independently located support documentation."
      },
      {
        "type": "heading",
        "text": "Handle phone calls, voice notes and screen sharing safely"
      },
      {
        "type": "paragraph",
        "text": "A confident voice, professional language or knowledge of a transaction does not prove that a caller works for a wallet provider. Caller ID and profile names can be misleading. End an unexpected call and initiate contact through a verified support route. Never read an OTP aloud, share a screen containing secrets or install remote-control software because a caller says it is required."
      },
      {
        "type": "scenario",
        "title": "A caller claims to be exchange security staff",
        "setting": "A trader in Lagos receives a call shortly after posting about a delayed crypto withdrawal.",
        "situation": "The caller knows the exchange's name and claims a withdrawal is blocked by a security check. The caller asks the trader to share a screen and read out a code sent to the trader's phone.",
        "evidence": [
          "The call was not requested by the trader.",
          "The caller asks for a one-time authentication code.",
          "Screen sharing could expose account balances, messages and security settings.",
          "The claimed case can be checked by contacting the exchange through its official application."
        ],
        "decision": "Should the trader follow the caller's instructions to release the withdrawal?",
        "consequence": "The caller may use the code or screen access to take over the account or authorise unauthorised activity.",
        "response": "End the call, do not disclose the code and contact the exchange independently. Review account sessions and security notifications through the official service."
      },
      {
        "type": "heading",
        "text": "Respond if you have already interacted with fake support"
      },
      {
        "type": "steps",
        "title": "Contain the incident according to what happened",
        "items": [
          "If you only replied to a message, stop the conversation, avoid opening further links and report the account.",
          "If you opened a link but entered nothing or installed nothing, close it and avoid further interaction; review the device and browser for unexpected downloads or permissions.",
          "If you disclosed a password or OTP, use a trusted device to secure the affected account, revoke unknown sessions and contact the service through its verified route.",
          "If you disclosed a recovery phrase or private key, treat the associated wallet as compromised and arrange a safe migration to a newly generated wallet using a trusted device.",
          "If you installed remote-access software, disconnect the session, remove unauthorised access safely and seek trusted technical assistance to check the device.",
          "If you signed a transaction or token approval, inspect the relevant activity using trusted wallet and network tools and follow verified guidance to revoke risky permissions where possible.",
          "Preserve messages, account names, phone numbers, domains, transaction hashes and payment records.",
          "Notify relevant exchanges, payment providers or authorities when funds or accounts may have been compromised."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not let fake support supervise your recovery",
        "body": "After an incident, scammers may return as a second support agent or recovery specialist. Secure accounts through independently verified channels and never give the original contact another opportunity to control the process."
      },
      {
        "type": "scenario",
        "title": "A business is asked to install a support application",
        "setting": "A small business operator in Ugep reports that a wallet app is not displaying a token balance.",
        "situation": "A supposed support technician sends an APK file and offers to guide the operator through a remote session. The technician says the business must disable phone security warnings because the file is a special diagnostic tool.",
        "evidence": [
          "The technician's identity has not been independently confirmed.",
          "The application is supplied directly by an unsolicited contact rather than an official app store or verified developer route.",
          "The request asks the user to bypass device security warnings.",
          "Remote access could expose business accounts and financial information."
        ],
        "decision": "Should the operator install the file to fix the display problem?",
        "consequence": "The application could be malicious or give the impersonator access to sensitive business information.",
        "response": "Do not install the file or disable security protections. Delete or quarantine the unsolicited download, use the wallet's official troubleshooting documentation and contact verified support independently."
      },
      {
        "type": "practical-action",
        "title": "Audit a suspicious wallet-support conversation",
        "items": [
          "Use a fictional or redacted support conversation; do not contact the suspected account.",
          "Identify who initiated the conversation and whether the support route was independently verified.",
          "Compare the displayed identity with an official source without trusting links in the message.",
          "Mark every request for passwords, recovery phrases, OTPs, remote access, installations, signatures or transfers.",
          "Separate reasonable diagnostic details from information that could expose account control or private activity.",
          "Decide what to do if the user has only clicked, disclosed a credential, installed software or signed a wallet request.",
          "Write a safe response that ends the interaction and redirects the user to independently verified support.",
          "List the evidence to preserve and the relevant account or platform to notify."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Impersonation exploits trust in the channel",
        "body": "Attackers may compromise real accounts or operate inside genuine communities. Verify the support workflow through a separate official route instead of relying on account appearance or group membership."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "You choose the support channel",
        "body": "Initiate support independently, verify the representative and keep authentication secrets private."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M28-L04-Q01",
        "prompt": "What should you do when a supposed wallet agent privately asks for your OTP?",
        "options": [
          "Share it to prove ownership",
          "Refuse and contact support through an independently verified channel",
          "Send a recovery phrase instead",
          "Install remote access software"
        ],
        "correctOption": 1,
        "explanation": "OTP disclosure can allow account takeover."
      },
      {
        "id": "CT-A07-M28-L04-Q02",
        "prompt": "Which information may be appropriate for verified support?",
        "options": [
          "Private key",
          "Recovery phrase",
          "Public transaction hash and redacted error details",
          "Wallet password"
        ],
        "correctOption": 2,
        "explanation": "Public diagnostic details may help support without surrendering account control."
      },
      {
        "id": "CT-A07-M28-L04-Q03",
        "prompt": "Does a familiar logo or moderator role prove that an account is genuine?",
        "options": [
          "Yes, always",
          "No; impersonators can copy branding or compromise accounts",
          "Only if the account sends a QR code",
          "Only in large groups"
        ],
        "correctOption": 1,
        "explanation": "Visual identity and group membership are not sufficient verification."
      },
      {
        "id": "CT-A07-M28-L04-Q04",
        "prompt": "What is the safest way to reach wallet support?",
        "options": [
          "Use a link sent by an unknown direct message",
          "Find the official support route independently and initiate contact",
          "Search for the first sponsored result and share secrets",
          "Ask a stranger to take remote control"
        ],
        "correctOption": 1,
        "explanation": "Independent navigation helps avoid impersonated support channels."
      }
    ]
  },
  "CT-A07-M28-L05": {
    "lessonId": "CT-A07-M28-L05",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Malicious wallet websites and transaction requests are designed to turn a visit or wallet connection into an unauthorised approval, signature or transfer. The danger is not limited to a website stealing a password: a user may approve token spending or sign a message whose consequences they do not understand."
      },
      {
        "type": "heading",
        "text": "Understand risky wallet interactions"
      },
      {
        "type": "bullet-list",
        "title": "Potentially harmful actions",
        "items": [
          "Connecting a wallet to an unverified site that imitates a project or exchange.",
          "Signing a message that grants access or proves control in an unexpected context.",
          "Approving a smart contract to spend tokens without understanding the allowance.",
          "Signing a transaction that transfers assets or changes permissions.",
          "Using a fake revoke, migration, airdrop or token-claim page.",
          "Installing a malicious browser extension or mobile wallet application."
        ]
      },
      {
        "type": "heading",
        "text": "Distinguish connection, signature and approval"
      },
      {
        "type": "paragraph",
        "text": "Connecting a wallet may expose a public address and allow a site to request further actions; connection alone is not the same as transferring funds. A message signature proves or authorises something according to the message format and wallet context. A token approval or allowance can permit a contract or spender to transfer specified tokens up to an authorised amount. A transaction may directly move assets or change contract state. Read each request and understand its scope before proceeding."
      },
      {
        "type": "scenario",
        "title": "A fake airdrop claim",
        "setting": "A crypto user in Port Harcourt sees a social post announcing a limited token reward.",
        "situation": "The claim page connects to the wallet and requests an unlimited token allowance. A countdown timer warns that the reward will expire in minutes.",
        "evidence": [
          "The page is not confirmed by the project's official domain.",
          "The allowance is broader than a simple balance check requires.",
          "The countdown creates urgency.",
          "The spender contract has not been independently verified."
        ],
        "decision": "Should the user approve the unlimited allowance to claim the reward?",
        "consequence": "The spender may be able to transfer approved tokens from the wallet, depending on the token and contract behaviour.",
        "response": "Reject the request. Verify the claim through official project channels and inspect any required contract interaction using trusted tools before considering it."
      },
      {
        "type": "heading",
        "text": "Inspect before signing"
      },
      {
        "type": "steps",
        "title": "Wallet request review",
        "items": [
          "Verify the website domain independently before connecting.",
          "Identify whether the prompt is a connection, message signature, token approval or transaction.",
          "Read the spender, recipient, asset, amount, network and permission scope shown by the wallet.",
          "Reject unlimited or unexplained allowances unless there is a clearly understood and justified need.",
          "Do not sign a message whose purpose or contents you cannot explain.",
          "Use trusted wallet or network tools to review and, where appropriate, revoke suspicious approvals.",
          "Be cautious with revoke tools too: verify their official source and the contract interaction they request."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A wallet connection is not the only risk",
        "body": "A signature or token approval can grant authority even when no immediate transfer is shown. Never approve a request just to dismiss a warning or claim a reward."
      },
      {
        "type": "heading",
        "text": "Spot deceptive wallet websites"
      },
      {
        "type": "paragraph",
        "text": "A malicious wallet website may copy a legitimate exchange, wallet, token project, bridge or decentralised application. The page can look polished and may use familiar branding, copied announcements, fabricated testimonials or a countdown timer. Its objective is to make the user connect a wallet and approve an action that benefits the attacker. A padlock or HTTPS connection protects the connection to a domain; it does not prove that the domain or the organisation behind it is trustworthy."
      },
      {
        "type": "bullet-list",
        "title": "Website warning signs",
        "items": [
          "A domain with extra words, misspellings, substituted characters or an unfamiliar top-level domain.",
          "A link shared through an unsolicited message, comment, advertisement or group post.",
          "A page that asks for a recovery phrase or private key to check eligibility or synchronise a wallet.",
          "A claim that a reward, refund or account fix is available only if the user acts immediately.",
          "A website that requests permissions unrelated to the service it claims to provide.",
          "A contract address or token identifier that cannot be confirmed through independent official sources.",
          "A page that hides the destination or purpose of a wallet request behind vague buttons such as Continue or Verify."
        ]
      },
      {
        "type": "heading",
        "text": "Check the domain and the project independently"
      },
      {
        "type": "steps",
        "title": "Website verification routine",
        "items": [
          "Do not open a suspicious link directly from a message or advertisement; navigate independently to the project's known official website.",
          "Compare the complete domain, including spelling and the registered domain, rather than relying on the logo or page design.",
          "Check whether the project announces the campaign, application or contract through its established official channels.",
          "Confirm contract addresses and network details from more than one trustworthy official reference where possible.",
          "Treat search ranking, sponsored placement, HTTPS and social-media popularity as insufficient proof of legitimacy.",
          "If the domain, contract or requested permission cannot be verified, stop without connecting or signing.",
          "Report lookalike domains through appropriate platform or service reporting channels."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "A secure connection does not certify an honest website",
        "body": "HTTPS indicates that the connection to the site is encrypted. It does not establish that the site is operated by the wallet provider or project it imitates."
      },
      {
        "type": "heading",
        "text": "Understand the different wallet prompts"
      },
      {
        "type": "bullet-list",
        "title": "Four actions that should not be confused",
        "items": [
          "Wallet connection: may let a decentralised application see a public address and request further interaction; connection alone does not necessarily move assets.",
          "Message signature: signs data using the wallet. Depending on the format and application, it may prove control or authorise an off-chain action; inspect what is being signed.",
          "Token approval: grants a spender or contract permission to transfer a token within the approved allowance and token rules.",
          "Transaction: submits an on-chain operation that may transfer assets, interact with a contract or change permissions; confirmed transactions are generally irreversible."
        ]
      },
      {
        "type": "paragraph",
        "text": "The exact meaning of a signature depends on the chain, wallet, message format and application. A plain-looking sign request should not be assumed harmless. Typed-data signatures and other authorisations can have consequences beyond a simple login. If the wallet display is unclear or the request cannot be independently explained, reject it."
      },
      {
        "type": "heading",
        "text": "Read token allowances and contract permissions"
      },
      {
        "type": "paragraph",
        "text": "A token allowance commonly records how much of a token a particular spender is authorised to transfer from an owner's address. Some applications request a limited amount needed for a specific operation; others request an unlimited or very large allowance for convenience. A broad allowance can create exposure if the spender contract is malicious, compromised or otherwise unsafe. The actual risk depends on the token implementation, spender contract and network behaviour."
      },
      {
        "type": "bullet-list",
        "title": "Details to inspect before approving",
        "items": [
          "Token: identify the asset and verify its contract address rather than relying only on its displayed name or logo.",
          "Spender: determine which address or contract receives the permission.",
          "Allowance: check whether the requested amount is limited or effectively unlimited.",
          "Network: confirm that the wallet is on the intended blockchain network.",
          "Purpose: understand why the application needs the permission and whether it matches the action you initiated.",
          "Source: verify the application and contract using trusted project documentation and independent references."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Unlimited approval is not a routine click",
        "body": "An unlimited allowance can leave a broad permission in place after the immediate activity ends. Do not approve it unless the application, spender and consequences are understood and the permission is justified."
      },
      {
        "type": "scenario",
        "title": "A fake token migration page",
        "setting": "A crypto holder in Ugep receives a message claiming that a familiar token is moving to a new contract.",
        "situation": "The linked page copies the project's colours and asks the holder to connect a wallet, sign a message and approve a token allowance. The announcement cannot be found on the project's independently opened official channels.",
        "evidence": [
          "The migration notice arrived through an unsolicited message.",
          "The official project channels do not confirm the migration.",
          "The contract address is supplied only by the suspicious page.",
          "The wallet prompt requests an allowance that is not explained by the claimed migration."
        ],
        "decision": "Should the holder sign and approve because the page looks like the familiar project?",
        "consequence": "The holder may authorise a malicious spender or sign an action that exposes assets.",
        "response": "Stop before signing. Verify the migration and contract through independently located official project sources. Do not enter wallet secrets or approve permissions that cannot be explained."
      },
      {
        "type": "heading",
        "text": "Recognise dangerous signatures and transaction details"
      },
      {
        "type": "bullet-list",
        "title": "Pause when a wallet prompt shows",
        "items": [
          "An unfamiliar recipient or spender address.",
          "A token amount or allowance larger than the action requires.",
          "A network different from the one expected.",
          "A contract interaction that the website has not explained.",
          "A request to transfer assets to a temporary, verification or synchronisation address.",
          "A message that contains unfamiliar domains, permissions or structured data.",
          "A transaction that changes ownership, grants operator permissions or modifies security settings."
        ]
      },
      {
        "type": "steps",
        "title": "A safe pre-signing checklist",
        "items": [
          "Confirm that you initiated the action and that the website is the intended application.",
          "Read the wallet prompt rather than relying on the website's description.",
          "Check the network, recipient, token, amount, spender and permission scope.",
          "Compare contract addresses with independently verified project documentation.",
          "Reject unexplained signatures, transfers and broad approvals.",
          "If uncertain, cancel the prompt and seek guidance through independently verified support.",
          "Keep the wallet application and device software updated through trusted sources."
        ]
      },
      {
        "type": "heading",
        "text": "Be careful with airdrops, claims and revoke tools"
      },
      {
        "type": "paragraph",
        "text": "Airdrop and token-claim pages often use urgency and the promise of free assets to encourage quick approval. A legitimate reward should not require a user to disclose a recovery phrase. Revoke tools can help users inspect and remove certain token permissions, but a fake revoke site can request its own malicious signature or transaction. Verify the tool's source and inspect every wallet prompt just as carefully as you would on any other decentralised application."
      },
      {
        "type": "scenario",
        "title": "A fake approval-revocation service",
        "setting": "A user in Calabar searches online for a way to remove an unfamiliar token allowance.",
        "situation": "A top search result advertises instant approval cleanup. The site asks the user to connect a wallet and sign a transaction described only as Security Repair. The tool's domain is not referenced by the wallet or project documentation.",
        "evidence": [
          "The service was discovered through a search result rather than a trusted source.",
          "The domain cannot be confirmed through independent documentation.",
          "The wallet prompt does not clearly identify the intended permission change.",
          "The description on the page does not match the details shown by the wallet."
        ],
        "decision": "Should the user sign because the site claims to revoke dangerous permissions?",
        "consequence": "The user could authorise a different contract interaction or transfer instead of safely removing the intended allowance.",
        "response": "Cancel the request. Find a trusted wallet or network tool through official documentation and inspect the exact transaction before signing anything."
      },
      {
        "type": "heading",
        "text": "What to do after an unsafe approval or signature"
      },
      {
        "type": "paragraph",
        "text": "First determine what actually happened. Connecting a wallet, signing a message, approving a token allowance and submitting a transaction are different events. Review the wallet activity and relevant network records using trusted tools. If an allowance was granted, a supported and trusted interface may allow it to be reduced or revoked. Revocation itself generally requires a transaction and may involve network fees. If assets were transferred, preserve the transaction hash and report promptly; do not assume a revoke action can reverse a completed transfer."
      },
      {
        "type": "steps",
        "title": "Incident response after a suspicious wallet interaction",
        "items": [
          "Stop interacting with the suspicious website and disconnect the application where appropriate.",
          "Record the domain, time, wallet prompt, network, contract address and transaction hash if one exists.",
          "Check whether the event was only a connection, a message signature, an approval or a confirmed transaction.",
          "Use a trusted wallet or network tool to inspect relevant permissions and activity.",
          "If a risky allowance exists, use a verified method to revoke or reduce it, after checking the exact transaction and fee.",
          "If a recovery phrase or private key was exposed, treat the wallet as compromised and move remaining assets safely to a newly generated wallet.",
          "If a transaction transferred assets, preserve evidence and contact relevant exchanges or authorities through verified channels.",
          "Ignore unsolicited recovery agents who contact you after the incident."
        ]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Cancel first when you cannot explain the request",
        "body": "You do not have to complete a wallet prompt. Stop, verify the domain and contract, understand the permission and proceed only when the action is justified."
      },
      {
        "type": "practical-action",
        "title": "Review a suspicious wallet interaction",
        "items": [
          "Use a fictional, historical or read-only example; do not connect a live wallet to an unknown site.",
          "Identify the domain and determine how it can be independently verified.",
          "Classify the wallet prompt as a connection, message signature, token approval or transaction.",
          "Record the network, token, recipient, spender, amount and permission scope shown.",
          "Compare the requested action with the purpose claimed by the website.",
          "Identify any urgency, unsupported reward, secret request or unexplained permission.",
          "Write a safe decision and describe what evidence should be preserved if the user already interacted.",
          "Do not sign, approve, transfer assets or disclose wallet secrets during this exercise."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Approval risk is different from transaction risk",
        "body": "Investigators distinguish an allowance from a completed transfer. Reviewing spender identity, allowance amount, token contract and subsequent transfer events helps establish what authority was granted and whether it was used."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Understand the permission before you approve",
        "body": "Verify the site, inspect the exact wallet request and reject unexplained signatures, transactions or token allowances."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A07-M28-L05-Q01",
        "prompt": "What can a token approval allow?",
        "options":         [
                  "A website to change the blockchain consensus",
                  "A wallet to reveal every private key automatically",
                  "A contract or spender to transfer tokens within the authorised allowance",
                  "A transaction to become reversible"
        ],
        "correctOption": 2,
        "explanation": "Token approvals can grant spending authority within the allowance and token rules."
      },
      {
        "id": "CT-A07-M28-L05-Q02",
        "prompt": "What is the safest response to an unexplained unlimited allowance?",
        "options":         [
                  "Reject it and verify the site, spender and requested permission",
                  "Approve it quickly",
                  "Share the recovery phrase",
                  "Disable wallet notifications"
        ],
        "correctOption": 0,
        "explanation": "Unexplained broad permissions create avoidable exposure."
      },
      {
        "id": "CT-A07-M28-L05-Q03",
        "prompt": "Is connecting a wallet identical to transferring funds?",
        "options":         [
                  "Yes, every connection transfers all assets",
                  "Yes, if the site has HTTPS",
                  "No wallet can request signatures",
                  "No; connection, message signature, approval and transaction are distinct actions"
        ],
        "correctOption": 3,
        "explanation": "Different wallet prompts have different effects and should be evaluated separately."
      },
      {
        "id": "CT-A07-M28-L05-Q04",
        "prompt": "Why should a revoke website also be verified?",
        "options":         [
                  "Revocation always requires a recovery phrase",
                  "It may request its own contract interaction or permissions",
                  "All revoke websites are official",
                  "It cannot interact with a wallet"
        ],
        "correctOption": 1,
        "explanation": "A fake revoke tool can itself be used to trick users into harmful approvals or transactions."
      }
    ]
  },
  "CT-A07-M28-L06": {
    "lessonId": "CT-A07-M28-L06",
    "version": "1.0",
    "estimatedMinutes": 23,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "When cryptocurrency fraud is suspected, act quickly but carefully. The priorities are to stop further exposure, secure accounts and remaining assets, preserve evidence and report through verified channels. Do not let panic or promises of instant recovery create another risky transaction."
      },
      {
        "type": "heading",
        "text": "Prioritise containment"
      },
      {
        "type": "steps",
        "title": "Immediate response sequence",
        "items": [
          "STOP: Do not sign further transactions, approve permissions or send additional funds to the suspected party.",
          "PROTECT: From a trusted device, secure the email and exchange accounts linked to the wallet; change exposed passwords and strengthen authentication.",
          "ASSESS: Determine whether a recovery phrase, private key, password, session or token allowance may have been exposed.",
          "CONTAIN: If wallet secrets were exposed, treat the wallet as compromised. Use a trusted device and the wallet's official guidance to move remaining assets to a newly secured wallet, after carefully verifying the destination and network.",
          "REVIEW: Inspect token approvals and active sessions using trusted wallet or network tools; revoke suspicious permissions where appropriate.",
          "PRESERVE: Record transaction hashes, addresses, domains, messages, timestamps, screenshots and payment records.",
          "REPORT: Contact relevant exchanges, wallet providers and appropriate official reporting channels through independently verified routes."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the type of exposure"
      },
      {
        "type": "paragraph",
        "text": "A phishing password, exposed OTP, leaked recovery phrase, malicious approval and completed transfer require different responses. If a recovery phrase or private key is exposed, changing the wallet password alone does not restore security. If an allowance was granted, inspect and revoke it where supported. If funds have already moved, preserve the transaction trail and report promptly; do not assume that reporting guarantees recovery."
      },
      {
        "type": "scenario",
        "title": "A user approved a suspicious token request",
        "setting": "A user in Enugu realises that a token-claim page requested an approval from their wallet.",
        "situation": "The user has not yet confirmed whether the spender used the allowance. A message from a supposed recovery agent offers to reverse the approval if the user sends a fee.",
        "evidence": [
          "The approval transaction hash is available.",
          "The spender contract is unfamiliar.",
          "The recovery agent contacted the user unsolicited.",
          "No evidence establishes that assets have already been transferred."
        ],
        "decision": "Should the user pay the agent or ignore the approval?",
        "consequence": "Paying may cause another loss, while ignoring an active allowance may leave continuing exposure.",
        "response": "Do not pay the agent. Use a trusted wallet or network tool to inspect the allowance and spender, revoke it if appropriate, check for subsequent transfers, preserve evidence and report the suspicious site."
      },
      {
        "type": "heading",
        "text": "Build a useful incident record"
      },
      {
        "type": "bullet-list",
        "title": "Preserve non-secret evidence",
        "items": [
          "Public wallet addresses and transaction hashes.",
          "Blockchain network and approximate transaction time.",
          "Suspicious website domains, account handles and message headers where available.",
          "Screenshots of prompts, approvals, errors and conversations.",
          "Payment receipts, exchange references and support case numbers.",
          "A clear timeline of actions taken and any changes made."
        ]
      },
      {
        "type": "paragraph",
        "text": "Never include recovery phrases, private keys, passwords, PINs or OTPs in screenshots, public posts or reports. Public addresses and transaction hashes can reveal financial activity; share them only with appropriate verified providers or investigators."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not pay a stranger to reverse a transaction",
        "body": "There is no generic recovery agent who can guarantee reversal of a confirmed transfer. Preserve evidence and report through verified channels."
      },
      {
        "type": "heading",
        "text": "Classify the incident before choosing a response"
      },
      {
        "type": "paragraph",
        "text": "A cryptocurrency incident can involve several separate events: a password disclosure, an exposed one-time code, a compromised email account, a leaked recovery phrase, a malicious token allowance, a signed message, an on-chain transaction or a completed transfer. Do not assume that every wallet connection means funds have moved, or that a completed transfer can be fixed by disconnecting a website. Establish what happened from wallet records, account activity and trusted network data before deciding on containment."
      },
      {
        "type": "bullet-list",
        "title": "Match the exposure to the response",
        "items": [
          "Suspicious link opened only: close it, avoid downloads and permissions, and check for unexpected files or browser changes.",
          "Password disclosed: change it through the genuine service from a trusted device, secure the linked email and review active sessions.",
          "OTP or authentication code disclosed: contact the relevant service through its verified route, secure the account and revoke unknown sessions or devices.",
          "Recovery phrase or private key disclosed: treat the wallet as compromised; a password change does not invalidate the exposed secret.",
          "Token approval granted: inspect the spender and allowance through a trusted tool and revoke or reduce the permission where supported.",
          "Transaction signed or submitted: inspect the exact transaction and resulting activity; preserve the hash and determine whether it confirmed.",
          "Funds transferred: record the destination and transaction trail, then promptly notify relevant exchanges, custodians and authorities through verified channels."
        ]
      },
      {
        "type": "heading",
        "text": "Protect remaining wallet assets safely"
      },
      {
        "type": "paragraph",
        "text": "If a recovery phrase or private key has been exposed, assume an attacker may be able to control the wallet. Create a new wallet using a trusted wallet application obtained from its independently verified source, ideally on a clean and trusted device. Generate a new recovery phrase and keep it private offline. Verify the destination address and network carefully before moving remaining assets. Never enter the old phrase into a website or give it to a support agent. If you are unsure how to migrate assets safely, pause and use the wallet provider's independently verified security guidance."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not move assets to an address supplied by a stranger",
        "body": "A fake responder may claim that a temporary, secure or recovery wallet is needed. Only use a wallet you created and control, and verify its address independently before any transfer."
      },
      {
        "type": "heading",
        "text": "Contain account and device compromise"
      },
      {
        "type": "steps",
        "title": "Secure connected accounts",
        "items": [
          "Use a trusted device to secure the primary email account associated with exchanges and wallet services.",
          "Change exposed passwords to unique credentials and use the service's official security settings.",
          "Review active sessions, trusted devices, API keys, withdrawal addresses and account recovery methods.",
          "Revoke unknown sessions, devices, application connections or API permissions where the service supports it.",
          "Secure the phone number and SIM account used for authentication; contact the mobile provider if SIM-swap activity is suspected.",
          "Remove suspicious browser extensions or applications using a safe device-maintenance process.",
          "If remote access was granted, end the session and seek trusted technical assistance to assess the device before using it for sensitive accounts."
        ]
      },
      {
        "type": "paragraph",
        "text": "Do not rush to change every setting on a device that may still be controlled by an attacker. Use a separate trusted device where possible. If a business wallet or shared account is involved, notify the authorised security or management contact and coordinate changes so that evidence is preserved and other users are protected."
      },
      {
        "type": "heading",
        "text": "Inspect approvals and wallet activity"
      },
      {
        "type": "steps",
        "title": "Review on-chain exposure",
        "items": [
          "Identify the correct blockchain network and wallet address involved.",
          "Locate the relevant transaction hash in a trusted block explorer or wallet activity view.",
          "Determine whether the record is a connection, signature, approval or submitted transaction.",
          "For token approvals, identify the token contract, spender address and authorised amount.",
          "Check for subsequent token transfers or other activity associated with the suspicious spender.",
          "Use a trusted and independently verified interface to revoke or reduce a risky allowance if the chain and token support it.",
          "Inspect the revocation transaction before signing and understand that it may require a network fee.",
          "Continue monitoring the wallet and document any further unauthorised activity."
        ]
      },
      {
        "type": "paragraph",
        "text": "Revoking an allowance can prevent future spending under that permission, but it does not reverse transfers that have already occurred. A disconnect action may remove a site's active connection in a wallet interface, but it does not necessarily revoke on-chain token approvals. Keep these controls distinct when assessing what remains exposed."
      },
      {
        "type": "heading",
        "text": "Preserve evidence with a reliable timeline"
      },
      {
        "type": "bullet-list",
        "title": "Build an incident evidence pack",
        "items": [
          "Record the date, time and time zone of each important event.",
          "Preserve full transaction hashes, public wallet addresses, network names and relevant contract addresses.",
          "Save suspicious domains, URLs, social handles, phone numbers, email addresses and message content.",
          "Keep screenshots of wallet prompts, account alerts and conversations, along with original message exports or files where available.",
          "Save bank, mobile-money, card, exchange and payment receipts and reference numbers.",
          "Record the exact actions taken, including links opened, applications installed, information disclosed and transactions signed.",
          "Keep a note of every organisation contacted, the verified channel used and any report or case reference received."
        ]
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Preserve original evidence and separate facts from assumptions",
        "body": "Record what you observed and what the records show. Do not edit original files or claim that an address belongs to a named person unless that attribution is independently established."
      },
      {
        "type": "heading",
        "text": "Report through verified organisations"
      },
      {
        "type": "paragraph",
        "text": "Contact the exchange, wallet provider or custodial service involved using a support route reached independently through its official website or application. If a bank, card, mobile-money or payment service funded the scam, notify that provider promptly and ask what protective or dispute options may be available. Report suspected criminal activity to the appropriate law-enforcement or cybercrime authority in your jurisdiction. In Nigeria, use official channels of the relevant law-enforcement or financial-crime agencies and verify the contact details independently. Reporting can support investigation and may help a service assess whether intervention is possible, but it does not guarantee that assets will be frozen or returned."
      },
      {
        "type": "steps",
        "title": "Make a clear report",
        "items": [
          "State when the incident began and summarise what happened in chronological order.",
          "Explain which wallet, exchange, bank or payment service was involved without including passwords or wallet secrets.",
          "Provide relevant public addresses, transaction hashes, network details and payment references.",
          "Attach relevant messages, domains and screenshots while removing unrelated sensitive personal information.",
          "Describe what has already been done to secure accounts and remaining assets.",
          "Ask the receiving organisation what additional evidence it needs and how to preserve the case reference.",
          "Keep copies of the report and all follow-up communications."
        ]
      },
      {
        "type": "heading",
        "text": "Avoid secondary recovery fraud"
      },
      {
        "type": "paragraph",
        "text": "After a loss, victims may be approached by people claiming to be investigators, lawyers, exchange employees, blockchain analysts or government officials. Some use real transaction information to make their claims convincing. Do not pay an unsolicited release fee, tax, activation charge or deposit. Do not share a recovery phrase, private key, OTP or remote access. Verify every organisation independently and understand that tracing funds is not the same as controlling, freezing or returning them."
      },
      {
        "type": "scenario",
        "title": "A victim is contacted by a second recovery scammer",
        "setting": "A trader in Port Harcourt posts that a cryptocurrency transfer has gone to the wrong address.",
        "situation": "A person claiming to be a blockchain investigator sends the trader a transaction hash and promises to retrieve the funds. The person requests an upfront fee and asks the trader to connect a wallet to a recovery portal.",
        "evidence": [
          "The transaction hash is public and does not prove the sender has special access.",
          "The contact was unsolicited and the investigator's identity is unverified.",
          "The fee is demanded before a documented service scope is supplied.",
          "The recovery portal requests a wallet connection and an unexplained signature."
        ],
        "decision": "Should the trader pay and connect the wallet because the investigator knows the transaction hash?",
        "consequence": "The trader may lose additional money or authorise a malicious wallet interaction.",
        "response": "Do not pay or connect the wallet. Preserve the message, transaction hash and portal domain. Contact any relevant exchange or service through a verified route and report the suspected fraud."
      },
      {
        "type": "scenario",
        "title": "A small business discovers a compromised wallet phrase",
        "setting": "A business in Calabar realises that an employee entered the organisation's wallet recovery phrase into a fake support form.",
        "situation": "The business still has assets in the wallet and several staff members use the same device for routine operations. A supposed support agent says the phrase can be reset by paying a fee.",
        "evidence": [
          "The recovery phrase was entered into an untrusted website.",
          "The wallet's assets may be accessible to anyone who obtained the phrase.",
          "The support agent is asking for an additional payment.",
          "The device and shared account practices may create further exposure."
        ],
        "decision": "Is changing the wallet password and paying the agent sufficient to secure the assets?",
        "consequence": "The attacker may retain wallet control while the business loses time and potentially more funds.",
        "response": "Do not pay the agent. Notify the authorised business lead, use a trusted clean device and verified wallet guidance to create a new wallet and safely secure remaining assets. Preserve evidence and review the shared device and account access."
      },
      {
        "type": "heading",
        "text": "Communicate responsibly after an incident"
      },
      {
        "type": "paragraph",
        "text": "If other people may be affected, warn them through appropriate channels without publishing secrets or unverified accusations. A useful warning identifies the impersonating account or malicious domain, describes the behaviour and explains how people can reach the genuine service independently. For an organisation, coordinate public communication with the authorised response team and avoid sharing personal data or investigation details that could expose victims."
      },
      {
        "type": "practical-action",
        "title": "Create a cryptocurrency incident response plan",
        "items": [
          "Choose a fictional incident involving a leaked password, exposed recovery phrase, malicious approval or completed transfer.",
          "Classify exactly what was exposed or authorised and identify what remains at risk.",
          "Write the first three containment actions using trusted devices and verified service routes.",
          "List the public transaction details, messages, timestamps and payment records that should be preserved.",
          "Identify the exchange, payment provider or official reporting channel that may need to be contacted.",
          "Explain which actions can reduce ongoing exposure and which actions cannot reverse a completed transfer.",
          "Write a short warning for other affected users that contains no recovery phrase, password, OTP or unnecessary personal information.",
          "Reject any proposed step that requires an unsolicited fee, secret disclosure or unexplained wallet signature."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Incident response must match the compromise",
        "body": "Responders distinguish credential compromise, seed exposure, malicious allowance, signed transaction and completed transfer. The evidence and containment actions differ; preserve a timeline and avoid making unverified changes."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Stop further loss, secure, preserve and report",
        "body": "Act through trusted devices and verified channels. Protect remaining assets and never surrender secrets to a recovery service."
      }
    ],
    "knowledgeCheck":       [
        {
          "id": "CT-A07-M28-L06-Q01",
          "prompt": "What should you do first when you suspect a malicious wallet approval?",
          "options": [
            "Approve another transaction from the agent",
            "Delete all evidence",
            "Pay a recovery fee",
            "Stop signing, inspect the approval using trusted tools and preserve the transaction details"
          ],
          "correctOption": 3,
          "explanation": "Stop further exposure and establish what permission was granted."
        },
        {
          "id": "CT-A07-M28-L06-Q02",
          "prompt": "If a wallet recovery phrase is exposed, what is true?",
          "options": [
            "Changing the wallet password alone restores security",
            "The wallet should be treated as compromised and remaining assets secured using trusted guidance",
            "The phrase expires automatically",
            "No further action is needed"
          ],
          "correctOption": 1,
          "explanation": "Anyone with the phrase may be able to restore wallet control."
        },
        {
          "id": "CT-A07-M28-L06-Q03",
          "prompt": "Which evidence should be preserved?",
          "options": [
            "Transaction hashes, addresses, domains, messages and timestamps",
            "Only the scammer's profile picture",
            "The recovery phrase",
            "An OTP sent to the bank"
          ],
          "correctOption": 0,
          "explanation": "Non-secret records support investigation and reporting."
        },
        {
          "id": "CT-A07-M28-L06-Q04",
          "prompt": "Does reporting a crypto fraud guarantee the funds will be recovered?",
          "options": [
            "Yes, always",
            "Only if the scammer promises to cooperate",
            "No; reporting is important but recovery is not guaranteed",
            "Yes, after paying a processing fee"
          ],
          "correctOption": 2,
          "explanation": "Reporting may support investigation or intervention, but cannot guarantee recovery."
        }
      ]
  }
};
