import type { AcademyLessonContentRecord } from "./lesson-content";

export const BROWSING_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A06-M23-L01": {
    "lessonId": "CT-A06-M23-L01",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Safe browsing is the habit of checking where a link leads, understanding what a website is asking you to do and deciding whether the destination deserves your trust. A website can look professional and still be fraudulent. Browse with curiosity, but verify before entering credentials, downloading files or making payments."
      },
      {
        "type": "heading",
        "text": "Understand the browser's role"
      },
      {
        "type": "paragraph",
        "text": "A browser requests web content and displays pages from websites and online services. It also handles cookies, saved sessions, downloads, permissions, certificates and security warnings. Browsers provide useful protections, but they cannot decide whether every business claim, investment offer or message is honest."
      },
      {
        "type": "bullet-list",
        "title": "Common unsafe browsing situations",
        "items": [
          "Following shortened links from unsolicited messages without checking the destination.",
          "Entering credentials after a page redirects to an unfamiliar domain.",
          "Downloading documents or applications from unknown sources.",
          "Allowing unexpected notifications, pop-ups or browser extensions.",
          "Ignoring warnings or granting camera, microphone, location or notification permissions without a clear need."
        ]
      },
      {
        "type": "heading",
        "text": "A familiar page can still be an imitation"
      },
      {
        "type": "paragraph",
        "text": "Attackers copy logos, colours, page layouts and support language to make fake sites look genuine. A convincing design is not evidence of ownership. Verify the domain and the organisation through a channel you reach independently, especially before entering passwords, card details, personal information or cryptocurrency recovery data."
      },
      {
        "type": "scenario",
        "title": "A fake delivery notice",
        "setting": "A resident in Calabar receives an SMS claiming that a parcel cannot be delivered until a small fee is paid.",
        "situation": "The link opens a page with a courier logo and a form requesting the recipient's name, address and card details.",
        "evidence": [
          "The message was unexpected.",
          "The link uses a domain that does not match the courier's known website.",
          "The page requests card details for a small fee.",
          "The sender creates urgency by claiming the parcel will be returned immediately."
        ],
        "decision": "Should the recipient pay through the page because the logo looks familiar?",
        "consequence": "The page may be designed to collect card details or personal information rather than arrange delivery.",
        "response": "Do not enter payment details. Open the courier's official website independently or use a known tracking reference to check the delivery. Contact the courier through its verified support channel."
      },
      {
        "type": "heading",
        "text": "A safer browsing routine"
      },
      {
        "type": "steps",
        "title": "Before interacting with a website",
        "items": [
          "Pause before opening unexpected links, especially those involving money, account suspension, delivery fees or urgent verification.",
          "Check the full domain name and watch for misspellings, extra words, misleading subdomains and unusual endings.",
          "Reach important services through a saved trusted bookmark or by typing a known address.",
          "Check what information the page requests and whether it is necessary for the task.",
          "Avoid downloading files or installing extensions from unfamiliar pages.",
          "Keep the browser and operating system updated through official mechanisms.",
          "Use a password manager where appropriate; unexpected domain mismatches can help you notice imitation sites.",
          "Close suspicious pages and report them through the relevant service or browser process."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A padlock does not prove a website is honest",
        "body": "HTTPS helps protect the connection to a domain. It does not prove that the domain belongs to the organisation it claims to represent, or that its offers and requests are legitimate."
      },
      {
        "type": "professional-insight",
        "title": "Treat browsing as a sequence of trust decisions",
        "body": "Security practitioners examine the destination, domain registration context, certificate identity, redirects, scripts, downloads and requested permissions. No single indicator is conclusive. Combine independent evidence and avoid interacting with suspicious infrastructure unnecessarily."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the destination before trusting the page",
        "body": "Check the domain, the organisation and the reason the page requests your information. A familiar logo or secure connection is not enough."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M23-L01-Q01",
        "prompt": "What is the safest way to reach your bank's website?",
        "options": [
          "Follow any link in an unexpected SMS",
          "Use a trusted bookmark or type the known official address",
          "Search for a sponsored result and click the first option",
          "Use a link sent by an unknown caller"
        ],
        "correctOption": 1,
        "explanation": "A trusted bookmark or independently known address reduces the risk of following an imitation link."
      },
      {
        "id": "CT-A06-M23-L01-Q02",
        "prompt": "What does a professional-looking website prove?",
        "options": [
          "That the business is genuine",
          "That the website is regulated",
          "Nothing by itself; ownership and legitimacy still need verification",
          "That the page cannot steal information"
        ],
        "correctOption": 2,
        "explanation": "A website's appearance can be copied. Verify the domain and organisation independently."
      },
      {
        "id": "CT-A06-M23-L01-Q03",
        "prompt": "A courier page asks for card details after an unexpected SMS. What should you do?",
        "options": [
          "Pay immediately",
          "Verify the delivery through the courier's official channel",
          "Send the card PIN to the sender",
          "Forward the link to friends"
        ],
        "correctOption": 1,
        "explanation": "Use a known official courier channel rather than an unsolicited payment link."
      },
      {
        "id": "CT-A06-M23-L01-Q04",
        "prompt": "Why should you keep your browser updated?",
        "options": [
          "Updates can fix security weaknesses and improve protective features",
          "Updates make every website genuine",
          "Updates remove the need for passwords",
          "Updates prevent all social engineering"
        ],
        "correctOption": 0,
        "explanation": "Browser updates can correct vulnerabilities and improve security functionality."
      }
    ]
  },
  "CT-A06-M23-L02": {
    "lessonId": "CT-A06-M23-L02",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A secure website connection helps protect information exchanged between your browser and a website. Understanding HTTPS and TLS is important, but the encrypted connection is only one part of website verification. You must still confirm that you are communicating with the intended organisation."
      },
      {
        "type": "heading",
        "text": "What HTTPS and TLS do"
      },
      {
        "type": "paragraph",
        "text": "HTTPS is HTTP carried over TLS. TLS helps protect data in transit against interception and alteration, and certificates support authentication of the server for the domain being visited. Your browser checks certificate information and the domain name. A valid certificate does not certify that the site is ethical, financially sound or safe to trust with every kind of information."
      },
      {
        "type": "bullet-list",
        "title": "Understand the difference",
        "items": [
          "HTTPS/TLS: protects communication between the browser and the server for the requested domain.",
          "Certificate: supports authentication of the server identity for that domain under the browser's trust model.",
          "Website legitimacy: whether the domain and service really belong to the organisation claimed, and whether its activity is trustworthy.",
          "Business or regulatory status: requires separate checks through appropriate official sources."
        ]
      },
      {
        "type": "heading",
        "text": "Read browser security indicators carefully"
      },
      {
        "type": "paragraph",
        "text": "A browser may show a padlock or another connection indicator when a secure connection is established. The appearance of the indicator varies by browser and version. Open the browser's site information when you need connection details, but do not treat the icon as an endorsement of the site's claims."
      },
      {
        "type": "scenario",
        "title": "A fake investment portal uses HTTPS",
        "setting": "A young professional in Abuja receives a referral to an online investment portal promising unusually high guaranteed returns.",
        "situation": "The site displays HTTPS and a valid certificate. It also asks for a national identity number, bank details and an upfront activation fee.",
        "evidence": [
          "The promised return is unusually high and described as guaranteed.",
          "The operator's identity has not been independently verified.",
          "The page requests sensitive personal and financial information.",
          "The secure connection only authenticates the domain connection, not the investment claim."
        ],
        "decision": "Does the HTTPS indicator make it safe to submit the information?",
        "consequence": "The user may disclose sensitive information or pay a fraudulent operator through an encrypted connection.",
        "response": "Do not submit the information or pay. Verify the operator, registration and relevant authorisation through official sources, and independently confirm the domain and contact details."
      },
      {
        "type": "heading",
        "text": "Respond to certificate warnings"
      },
      {
        "type": "paragraph",
        "text": "A certificate warning may appear because the certificate is expired, does not match the domain, is not trusted or the device clock is incorrect. It can also indicate interception or a wrong destination. Do not bypass the warning on banking, email, payment or other sensitive services. Check the device date and time and reach the service through a verified address or trusted support channel."
      },
      {
        "type": "steps",
        "title": "Verify a secure connection",
        "items": [
          "Check the exact domain in the address bar, including spelling and subdomains.",
          "Open the browser's site information to inspect the connection status when needed.",
          "Do not ignore certificate or privacy warnings on sensitive services.",
          "If a warning appears, stop entering information and verify the address and device date/time.",
          "Use the organisation's official website or a known support route to report persistent connection problems.",
          "Separately verify the organisation, offer and requested information; TLS does not prove business legitimacy."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never treat HTTPS as proof of legitimacy",
        "body": "Fraudulent websites can obtain valid TLS certificates. Encryption protects the connection to the domain; it does not prove who operates the service or whether its claims are true."
      },
      {
        "type": "professional-insight",
        "title": "Certificate validation has a defined scope",
        "body": "Analysts review certificate validity periods, hostname matching, issuer trust and chain validation, but they also investigate domain ownership context, redirects, application behaviour and business identity. A valid TLS session is necessary for many services, not sufficient evidence of trustworthiness."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Check the connection and the organisation",
        "body": "Use HTTPS, respect browser warnings and independently verify the website's identity and purpose."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M23-L02-Q01",
        "prompt": "What does HTTPS primarily protect?",
        "options": [
          "The connection and data exchanged with the requested domain",
          "The honesty of every business using the domain",
          "The user's investment returns",
          "All files downloaded from the internet"
        ],
        "correctOption": 0,
        "explanation": "HTTPS with TLS protects data in transit and authenticates the server for the domain."
      },
      {
        "id": "CT-A06-M23-L02-Q02",
        "prompt": "A fraudulent site has a valid certificate. What does that establish?",
        "options": [
          "The business is licensed",
          "The offer is genuine",
          "The connection to that domain can be authenticated under the browser's trust model",
          "The site cannot collect personal data"
        ],
        "correctOption": 2,
        "explanation": "A valid certificate does not verify the business or its claims."
      },
      {
        "id": "CT-A06-M23-L02-Q03",
        "prompt": "What should you do when a banking website displays an unexpected certificate warning?",
        "options": [
          "Ignore it and continue",
          "Stop and verify the address and issue through trusted guidance",
          "Enter your password to test it",
          "Disable browser security"
        ],
        "correctOption": 1,
        "explanation": "Do not bypass certificate warnings on sensitive services."
      },
      {
        "id": "CT-A06-M23-L02-Q04",
        "prompt": "Which item requires a check separate from HTTPS?",
        "options": [
          "Whether the organisation is legitimate and authorised",
          "Whether TLS protects data in transit",
          "Whether the browser can validate a certificate",
          "Whether the connection uses HTTPS"
        ],
        "correctOption": 0,
        "explanation": "Business identity and regulatory status require independent verification."
      }
    ]
  },
  "CT-A06-M23-L03": {
    "lessonId": "CT-A06-M23-L03",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A suspicious website may use a misleading domain, imitate a trusted brand, redirect visitors through several pages or ask for information unrelated to the task. Website verification means collecting enough independent evidence to decide whether to proceed, stop or report."
      },
      {
        "type": "heading",
        "text": "Look beyond the logo"
      },
      {
        "type": "paragraph",
        "text": "Check the domain carefully. Attackers may use misspellings, extra characters, lookalike letters, misleading subdomains or names that place a trusted brand beside unrelated words. A page at a subdomain such as bank.example.attacker.test belongs to the registrable domain attacker.test, not necessarily to the bank named at the beginning."
      },
      {
        "type": "bullet-list",
        "title": "Warning signs worth investigating",
        "items": [
          "A domain that differs slightly from the organisation's known domain.",
          "A brand name placed in a subdomain or path to create a false impression.",
          "Unsolicited requests for passwords, card PINs, OTPs or wallet recovery phrases.",
          "Urgent threats, guaranteed rewards or pressure to pay immediately.",
          "Contact details that cannot be confirmed through an independent official source.",
          "Unexpected redirects, downloads or permission requests."
        ]
      },
      {
        "type": "scenario",
        "title": "A cloned mobile banking login",
        "setting": "A trader in Ugep searches for a bank's online portal after receiving a message about an account upgrade.",
        "situation": "A search result opens a page with the bank's logo, but the domain includes extra words and the page asks for the card PIN and an OTP before showing account information.",
        "evidence": [
          "The link came from an unsolicited message.",
          "The domain does not match the bank's known address.",
          "The page asks for secrets that should not be disclosed to a person or generic form.",
          "The upgrade message has not been confirmed by the bank."
        ],
        "decision": "Should the trader complete the form because the page looks familiar?",
        "consequence": "The information may be collected by an attacker for unauthorised transactions or account takeover.",
        "response": "Close the page without entering information. Open the bank's official app or type a known address, and contact the bank through a verified support channel. If details were submitted, report the exposure immediately."
      },
      {
        "type": "heading",
        "text": "Verify through independent evidence"
      },
      {
        "type": "steps",
        "title": "A practical website-verification sequence",
        "items": [
          "Do not use the suspicious page's own phone number, email address or support link as your only verification source.",
          "Reach the organisation through a known app, saved bookmark, official document or independently confirmed contact method.",
          "Compare the domain exactly with the address published by the organisation through its trusted channels.",
          "Check the organisation's identity and relevant authorisation through official registers or regulators where the activity requires it.",
          "Look for consistent contact details, policies and business information, while remembering that these can also be copied.",
          "Treat unusual payment instructions, urgency and requests for authentication secrets as reasons to stop.",
          "If evidence remains uncertain, do not proceed; report the link to the impersonated organisation or relevant platform."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never provide your PIN, OTP or recovery phrase to prove that a website is genuine",
        "body": "A legitimate verification process should not require you to disclose secrets to an unknown sender or support agent. Stop if a page asks for credentials unrelated to the service's normal sign-in process."
      },
      {
        "type": "professional-insight",
        "title": "Use multiple signals, not a single reputation score",
        "body": "Threat analysts correlate URL structure, domain and certificate context, redirect chains, hosting indicators, page content and reputation intelligence. Reputation feeds can be incomplete or delayed. A clean result is not proof of safety, and a suspicious indicator should be interpreted with context."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the domain and the organisation independently",
        "body": "Do not trust a website because it uses a familiar logo, appears in search results or has a secure connection."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M23-L03-Q01",
        "prompt": "Which is the strongest way to verify a bank website?",
        "options": [
          "Trust the logo and colours",
          "Use the bank's independently reached official app or known domain",
          "Follow the first sponsored search result",
          "Use a link from an unknown message"
        ],
        "correctOption": 1,
        "explanation": "Reach the bank through a known trusted channel rather than the suspicious page."
      },
      {
        "id": "CT-A06-M23-L03-Q02",
        "prompt": "What is a misleading subdomain example?",
        "options": [
          "A domain published by the organisation",
          "bank.example.attacker.test, where the registrable domain is attacker.test",
          "A saved official bookmark",
          "A known bank application"
        ],
        "correctOption": 1,
        "explanation": "The rightmost registrable domain determines the site owner; brand text earlier in the hostname can mislead."
      },
      {
        "id": "CT-A06-M23-L03-Q03",
        "prompt": "A page asks for your card PIN and OTP to activate an account upgrade. What should you do?",
        "options": [
          "Enter them quickly",
          "Stop and contact the bank through a verified channel",
          "Send the details to the page's support chat",
          "Post them for verification"
        ],
        "correctOption": 1,
        "explanation": "Do not disclose authentication secrets through unsolicited or unverified forms."
      },
      {
        "id": "CT-A06-M23-L03-Q04",
        "prompt": "Why should you not rely on one URL reputation result?",
        "options": [
          "Reputation data may be incomplete or delayed",
          "A clean result proves the site is safe",
          "A reputation result confirms business registration",
          "A reputation result replaces domain checking"
        ],
        "correctOption": 0,
        "explanation": "Threat intelligence is useful evidence but does not guarantee that a site is safe."
      }
    ]
  },
  "CT-A06-M23-L04": {
    "lessonId": "CT-A06-M23-L04",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Browser security warnings are designed to help you recognise risky connections, downloads and websites. They may be inconvenient, but dismissing them without understanding the cause can expose credentials or devices. Pause, read the warning and use a trusted route to resolve the issue."
      },
      {
        "type": "heading",
        "text": "Understand common browser warnings"
      },
      {
        "type": "bullet-list",
        "title": "Warnings you may encounter",
        "items": [
          "Certificate or privacy warning: the browser cannot establish a trusted secure connection to the requested domain.",
          "Deceptive-site or phishing warning: the browser or its protection service has identified a page as potentially harmful.",
          "Malware or dangerous-download warning: a file or page may pose a security risk.",
          "Insecure-content warning: some page elements are loaded without the expected protection.",
          "Permission prompt: a site requests access to location, camera, microphone, notifications or other device features."
        ]
      },
      {
        "type": "paragraph",
        "text": "Warnings are signals that need interpretation. A certificate warning can result from an expired certificate, domain mismatch, untrusted issuer, incorrect device clock or network interception. A phishing warning may be based on reputation and page indicators. False positives can occur, but you should not bypass a warning on a sensitive site simply because the page looks familiar."
      },
      {
        "type": "scenario",
        "title": "A browser blocks a supposed bank login page",
        "setting": "A customer in Lagos opens a link from a message claiming that the bank's mobile service has moved to a new portal.",
        "situation": "The browser displays a red warning that the page may be deceptive. The message says the warning is a mistake and instructs the customer to continue.",
        "evidence": [
          "The link was unsolicited.",
          "The browser identifies a potential deceptive site.",
          "The destination domain is unfamiliar.",
          "The message pressures the customer to ignore the warning."
        ],
        "decision": "Should the customer proceed because the message says the warning is false?",
        "consequence": "The page may be designed to steal credentials, and bypassing the warning removes an important protective barrier.",
        "response": "Do not proceed. Close the page, open the bank's official app or known website independently, and report the message to the bank through a verified channel."
      },
      {
        "type": "heading",
        "text": "Handle warnings safely"
      },
      {
        "type": "steps",
        "title": "What to do when a warning appears",
        "items": [
          "Stop before entering credentials, payment details or personal information.",
          "Read the warning and identify whether it concerns the connection, the page, a download or a permission request.",
          "Check the domain and reach the service through an independently verified address.",
          "For certificate issues, check device date and time and contact the service through trusted support; do not bypass the warning on sensitive services.",
          "For dangerous-download warnings, cancel the download unless an authorised security process confirms the file and source.",
          "Grant camera, microphone, location or notification permissions only when necessary and expected; review permissions later.",
          "Report suspected phishing or malware using the browser, platform or organisation's official reporting process."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not follow instructions from the suspicious page to disable browser protection",
        "body": "A page that tells you to ignore warnings, install a certificate, disable safe browsing or turn off security tools may be trying to remove safeguards. Verify any technical instruction with an authorised support team."
      },
      {
        "type": "professional-insight",
        "title": "A warning is an event to investigate",
        "body": "Analysts record the exact warning, URL, timestamp, browser version, certificate details and network context. They distinguish a user-facing warning from confirmed compromise and preserve relevant evidence without repeatedly visiting the suspected site."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Pause and verify before proceeding",
        "body": "A warning is not an obstacle to click through. Understand its cause and use an independently trusted route."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M23-L04-Q01",
        "prompt": "A browser displays a deceptive-site warning for a bank login link. What is the safest action?",
        "options": [
          "Continue because the message says it is safe",
          "Close the page and reach the bank through a known official channel",
          "Disable safe browsing",
          "Enter a small amount of information first"
        ],
        "correctOption": 1,
        "explanation": "Do not bypass a phishing warning; verify the destination independently."
      },
      {
        "id": "CT-A06-M23-L04-Q02",
        "prompt": "What can cause a certificate warning?",
        "options": [
          "A domain mismatch or expired certificate",
          "A full phone storage alone",
          "A low screen brightness",
          "A strong Wi-Fi signal"
        ],
        "correctOption": 0,
        "explanation": "Certificate warnings can arise from expiry, hostname mismatch, trust-chain problems or incorrect device time."
      },
      {
        "id": "CT-A06-M23-L04-Q03",
        "prompt": "A page asks you to disable browser protection to view a document. What should you do?",
        "options": [
          "Disable protection immediately",
          "Verify the instruction with an authorised source and avoid the untrusted page",
          "Install any certificate it provides",
          "Enter your email password"
        ],
        "correctOption": 1,
        "explanation": "Unexpected requests to disable protections are a serious warning sign."
      },
      {
        "id": "CT-A06-M23-L04-Q04",
        "prompt": "When should a website receive camera or microphone permission?",
        "options": [
          "Whenever a pop-up appears",
          "Only when needed for an expected feature and the site is trusted",
          "For every shopping website",
          "To prove your identity to an unknown sender"
        ],
        "correctOption": 1,
        "explanation": "Grant only necessary permissions to trusted sites and review them periodically."
      }
    ]
  },
  "CT-A06-M23-L05": {
    "lessonId": "CT-A06-M23-L05",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A redirect sends your browser from one web address to another. Redirects are common in legitimate services, such as payment processors and sign-in systems, but attackers can abuse them to hide a final destination, imitate a trusted brand or lead users to malicious pages."
      },
      {
        "type": "heading",
        "text": "Understand how redirects work"
      },
      {
        "type": "paragraph",
        "text": "A website may redirect a visitor for a normal reason: a page has moved, a user needs to sign in, a payment is being processed or a language-specific page is selected. A redirect is not automatically malicious. The important questions are whether the destination is expected, whether the transition is explained and whether the final domain is trustworthy."
      },
      {
        "type": "bullet-list",
        "title": "Redirect-related warning signs",
        "items": [
          "A shortened or obscured link hides the destination before opening.",
          "The browser passes through several unrelated domains without a clear reason.",
          "The final page imitates a bank, wallet or government service on an unrelated domain.",
          "A page opens unexpected pop-ups, downloads or permission prompts.",
          "The destination asks for passwords, card PINs, OTPs or recovery phrases unexpectedly.",
          "The URL changes after you enter credentials or submit a payment."
        ]
      },
      {
        "type": "scenario",
        "title": "A wallet connection request changes destination",
        "setting": "A cryptocurrency user in Nigeria follows a link shared in a community chat for a token claim.",
        "situation": "The link passes through a short URL and then redirects to a site that imitates a wallet provider. The page asks the user to connect a wallet and enter a recovery phrase to validate eligibility.",
        "evidence": [
          "The original destination was hidden by a short link.",
          "The final domain is not the wallet provider's known domain.",
          "The page requests a recovery phrase.",
          "The offer promises a token reward with a short claim deadline."
        ],
        "decision": "Should the user continue because the page uses familiar wallet branding?",
        "consequence": "Disclosing a recovery phrase can give an attacker control over the wallet and its assets.",
        "response": "Close the page. Never enter a recovery phrase into an unsolicited claim page or share it with support. Verify the campaign through official project channels reached independently, and inspect wallet permissions only through trusted wallet interfaces."
      },
      {
        "type": "heading",
        "text": "Inspect the destination without interacting"
      },
      {
        "type": "steps",
        "title": "Safer handling of suspicious redirects",
        "items": [
          "Avoid opening unexpected shortened links when the destination is unclear.",
          "Use a reputable link-expansion or security-checking service only when appropriate, and do not submit private or access-controlled URLs to public scanners.",
          "If a page redirects unexpectedly, stop before entering information or downloading files.",
          "Check the final domain carefully and compare it with the service's official address.",
          "Do not accept unexpected downloads, browser notifications or device permissions.",
          "If credentials were entered, secure the account from a trusted device and revoke unfamiliar sessions.",
          "Preserve the original message, visible URLs and timestamps for reporting."
        ]
      },
      {
        "type": "paragraph",
        "text": "Be careful when inspecting links: some URLs contain private access tokens, password-reset codes or invitation secrets. Do not paste such URLs into public analysis services or share them in public forums. Use an approved internal process or redact sensitive query values before seeking help."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never enter a wallet recovery phrase to complete a claim or connection",
        "body": "A legitimate wallet connection should not require you to reveal the recovery phrase. Anyone who obtains it may be able to restore the wallet elsewhere."
      },
      {
        "type": "professional-insight",
        "title": "Analyse the whole redirect chain",
        "body": "Security analysts record the initial URL, each redirect response, the final destination, timestamps and relevant page behaviour. They use controlled environments and avoid exposing personal tokens or credentials. A redirect chain is evidence to assess, not proof of maliciousness by itself."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Check where the browser finally takes you",
        "body": "A trusted-looking first link can end at an unrelated site. Verify the final domain and never disclose secrets to complete an unexpected process."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M23-L05-Q01",
        "prompt": "Are all website redirects malicious?",
        "options": [
          "Yes, every redirect is an attack",
          "No; redirects can be legitimate, but the final destination should be checked",
          "Only redirects from banks are safe",
          "Only redirects on mobile devices matter"
        ],
        "correctOption": 1,
        "explanation": "Redirects are common in legitimate workflows; assess whether the destination is expected and trustworthy."
      },
      {
        "id": "CT-A06-M23-L05-Q02",
        "prompt": "A token-claim page asks for your wallet recovery phrase. What should you do?",
        "options": [
          "Enter it to prove ownership",
          "Close the page and verify the campaign through official channels",
          "Send it to the community moderator",
          "Paste it into a public URL scanner"
        ],
        "correctOption": 1,
        "explanation": "A recovery phrase must remain secret and should never be disclosed for a claim."
      },
      {
        "id": "CT-A06-M23-L05-Q03",
        "prompt": "Why should private reset or invitation URLs not be submitted to public scanners?",
        "options": [
          "They may contain access tokens or secrets",
          "Scanners always delete accounts",
          "The URL becomes shorter",
          "It changes the website certificate"
        ],
        "correctOption": 0,
        "explanation": "A private URL can contain tokens that grant access to an account or resource."
      },
      {
        "id": "CT-A06-M23-L05-Q04",
        "prompt": "What should you record when investigating a suspicious redirect?",
        "options": [
          "The initial URL, redirect sequence, final destination and timestamps",
          "Only the page's background colour",
          "Your account password",
          "The OTP displayed on screen"
        ],
        "correctOption": 0,
        "explanation": "The redirect chain and timing help establish what the browser was directed to."
      }
    ]
  },
  "CT-A06-M23-L06": {
    "lessonId": "CT-A06-M23-L06",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Safe browsing becomes effective when you use the same careful habits across everyday tasks: opening messages, searching for services, downloading files, signing in, paying bills and managing accounts. A repeatable routine helps you pause before a risky action and respond consistently when something looks wrong."
      },
      {
        "type": "heading",
        "text": "Build a routine around high-risk actions"
      },
      {
        "type": "paragraph",
        "text": "Not every page requires the same level of investigation. A public news article may need a quick domain check, while a page requesting bank details, identity documents, cryptocurrency access or business credentials deserves stronger verification. Match the depth of checking to the sensitivity of the information and the potential impact."
      },
      {
        "type": "bullet-list",
        "title": "Pause especially before",
        "items": [
          "Entering passwords, one-time codes, card details or recovery information.",
          "Making a payment or changing supplier bank details.",
          "Downloading an executable, APK, browser extension or document from an unknown source.",
          "Submitting identity documents or personal information.",
          "Granting browser access to the camera, microphone, location or notifications.",
          "Following urgent account, delivery, tax, grant or investment messages."
        ]
      },
      {
        "type": "scenario",
        "title": "A grant application link arrives in a group",
        "setting": "A community organiser in Cross River receives a message about a new grant programme shared in a WhatsApp group.",
        "situation": "The link leads to a form using a familiar organisation's logo and requests an identity number, bank details and an application processing fee.",
        "evidence": [
          "The message has been forwarded several times.",
          "The domain is not published on the organisation's known website.",
          "The form requests payment before the programme is independently confirmed.",
          "The contact details belong to an unverified messaging account."
        ],
        "decision": "Should the organiser forward the form to community members to avoid missing the deadline?",
        "consequence": "Forwarding an unverified form can expose many people to identity theft or financial loss.",
        "response": "Do not forward it. Contact the organisation through its independently verified website or official public channel, confirm whether the programme exists and report the suspicious link if it is an impersonation."
      },
      {
        "type": "heading",
        "text": "Use a simple verify-before-you-trust sequence"
      },
      {
        "type": "steps",
        "title": "The five checks",
        "items": [
          "STOP: Pause when a message or page creates urgency, promises an unusual reward or asks for sensitive information.",
          "CHECK: Inspect the full domain, sender context, redirects and requested permissions.",
          "VERIFY: Reach the organisation independently through an official app, known website, trusted document or confirmed contact route.",
          "DECIDE: Proceed only when the destination, purpose and information request make sense; otherwise stop.",
          "REPORT: Preserve the message and relevant details, then report suspected fraud through the provider, platform or appropriate authority."
        ]
      },
      {
        "type": "heading",
        "text": "If you already interacted with a suspicious page"
      },
      {
        "type": "paragraph",
        "text": "Close the page and avoid further interaction. If you entered credentials, secure the affected account from a trusted device, change exposed passwords, revoke unfamiliar sessions and review recovery methods. If you disclosed card or banking details, contact the financial provider promptly. If a file was downloaded or installed, do not assume deleting it resolves the incident; assess device and account exposure and preserve evidence where necessary."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not amplify an unverified link",
        "body": "Before forwarding a grant, job, investment, delivery or account notice, verify that it is genuine. A well-intentioned forward can expose friends, customers or community members to the same scam."
      },
      {
        "type": "professional-insight",
        "title": "A good browsing routine is measurable",
        "body": "Organisations can reinforce safe browsing through approved bookmarks, web filtering, browser updates, user reporting, endpoint protection and clear incident procedures. Metrics should measure reporting quality and risk reduction, not simply count how many warnings users clicked."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Stop. Check. Verify. Decide. Report.",
        "body": "Use the same routine before sharing information, making payments or downloading files. When evidence is uncertain, do not proceed."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M23-L06-Q01",
        "prompt": "What is the first step when a website or message pressures you to act urgently?",
        "options": [
          "STOP and pause before interacting",
          "Forward it to everyone",
          "Enter your details to test it",
          "Disable browser warnings"
        ],
        "correctOption": 0,
        "explanation": "Pausing interrupts urgency and gives you time to verify the request."
      },
      {
        "id": "CT-A06-M23-L06-Q02",
        "prompt": "A grant form uses a familiar logo but its domain is not confirmed. What should you do?",
        "options": [
          "Forward it immediately",
          "Verify the programme through the organisation's official channel before sharing",
          "Pay the processing fee",
          "Upload identity documents first"
        ],
        "correctOption": 1,
        "explanation": "Independent verification prevents the spread of fraudulent forms."
      },
      {
        "id": "CT-A06-M23-L06-Q03",
        "prompt": "If you entered your password into a suspicious website, what should you do?",
        "options": [
          "Assume closing the page is enough",
          "Secure the account from a trusted device, change the exposed password and review sessions",
          "Wait for another message",
          "Share the password with a friend"
        ],
        "correctOption": 1,
        "explanation": "Credentials may already be exposed. Secure the account and revoke unfamiliar access."
      },
      {
        "id": "CT-A06-M23-L06-Q04",
        "prompt": "What is the correct five-step browsing routine?",
        "options": [
          "Stop, Check, Verify, Decide, Report",
          "Click, Pay, Share, Trust, Forget",
          "Search, Install, Disable, Enter, Forward",
          "Open, Ignore, Download, Approve, Close"
        ],
        "correctOption": 0,
        "explanation": "The five checks provide a consistent process for evaluating risky web interactions."
      }
    ]
  }
};
