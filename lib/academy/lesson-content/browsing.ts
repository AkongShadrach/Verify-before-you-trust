import type { AcademyLessonContentRecord } from "./lesson-content";

export const BROWSING_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A06-M23-L01": {
  "lessonId": "CT-A06-M23-L01",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Safe browsing is the habit of checking where a link leads, understanding what a website is asking you to do and deciding whether the destination deserves your trust. A page can look professional, use a familiar logo and display a secure connection while still being fraudulent. Browse with curiosity, but verify before entering credentials, downloading files, granting permissions or making payments."
    },
    {
      "type": "heading",
      "text": "Understand the browser's role"
    },
    {
      "type": "paragraph",
      "text": "A web browser requests and displays content from websites and online services. It also manages cookies, saved sessions, downloads, permissions, certificates, site storage and security warnings. Browsers include protections against some dangerous pages and downloads, but they cannot determine whether every business claim, investment offer, online seller or message is honest. Safe browsing combines browser protections with informed decisions by the user."
    },
    {
      "type": "paragraph",
      "text": "A website is made available through a domain name and supporting infrastructure. When you enter an address or follow a link, the browser resolves the destination and requests content. A page may also load content from other domains, redirect you elsewhere or ask you to download a file. The page you first see is not necessarily the only service involved, so pay attention when the address changes or a new permission or download request appears."
    },
    {
      "type": "heading",
      "text": "Understand common browsing risks"
    },
    {
      "type": "bullet-list",
      "title": "Situations that deserve caution",
      "items": [
        "Unexpected links in SMS, email, social media or messaging applications.",
        "Lookalike websites that copy the branding of banks, government agencies, delivery companies or popular platforms.",
        "Pages that request passwords, one-time codes, card details or identity information without a clear reason.",
        "Unexpected downloads, browser extensions, configuration profiles or software installers.",
        "Pop-ups claiming that your device is infected or that an account will be closed unless you act immediately.",
        "Websites that request camera, microphone, location, notification or file access without a task-related need.",
        "Redirects to unfamiliar domains, especially during login, payment or account recovery."
      ]
    },
    {
      "type": "heading",
      "text": "Verify the domain, not just the page design"
    },
    {
      "type": "paragraph",
      "text": "Fraudsters can copy logos, colours, page layouts, customer-service language and even photographs. A familiar design is not evidence that a website is owned by the organisation it claims to represent. Read the complete domain name carefully. Watch for misspellings, extra words, substituted characters, misleading subdomains and unfamiliar domain endings. A brand name appearing somewhere inside a long address does not make the whole domain official."
    },
    {
      "type": "paragraph",
      "text": "For example, a domain may place a brand name before an unrelated registered domain, or use a spelling that differs by one character. Do not rely on the logo, page title or text shown in a message preview. When a service matters, reach it through an official bookmark you created previously or by independently confirming its address through a trusted source."
    },
    {
      "type": "callout",
      "tone": "principle",
      "title": "A website's appearance is not proof of identity",
      "body": "Verify the complete domain and the organisation through a separate trusted channel. Do not let familiar branding replace independent checks."
    },
    {
      "type": "heading",
      "text": "Understand links, shortened URLs and redirects"
    },
    {
      "type": "paragraph",
      "text": "A hyperlink can display friendly text while leading to a different destination. Shortened links hide the final address until they are expanded or opened. Redirects can be legitimate—for example, when a service moves a page or routes a user through a sign-in provider—but attackers can also use them to conceal a destination or move visitors through several domains before reaching a fake page."
    },
    {
      "type": "steps",
      "title": "Handle an unfamiliar link safely",
      "items": [
        "Consider why the link was sent and whether you expected it.",
        "Check the sender through a separate trusted channel if the message is unusual or urgent.",
        "Preview the destination using your device's available link-inspection feature without opening it, where practical.",
        "Read the complete domain and look for spelling changes, misleading subdomains or unrelated destinations.",
        "Avoid entering credentials after an unexpected redirect; navigate to the service independently instead.",
        "Do not submit a shortened link to an online checking service if it contains private access tokens or personal information.",
        "If the destination remains unclear, do not open it; report the message or ask the organisation through its verified contact route."
      ]
    },
    {
      "type": "heading",
      "text": "HTTPS and the padlock have limits"
    },
    {
      "type": "paragraph",
      "text": "HTTPS helps encrypt communication between your browser and the domain you reached and supports authentication of that domain through a certificate. This protects many connections against eavesdropping and tampering in transit. It does not prove that the website is honest, that the company is licensed, that an investment is safe or that a seller will deliver goods. Criminals can also obtain certificates for domains they control."
    },
    {
      "type": "paragraph",
      "text": "If the browser shows a certificate or security warning, stop before entering sensitive information. Do not click through simply because the website looks familiar. The issue may be caused by a website configuration problem, an incorrect device clock or a network issue, but it needs to be resolved through trusted guidance. The padlock is one technical signal, not a complete trust assessment."
    },
    {
      "type": "heading",
      "text": "Check what the website asks you to do"
    },
    {
      "type": "paragraph",
      "text": "A legitimate service should request information that is reasonably connected to the task. A delivery tracking page may need a tracking reference, but an unexpected SMS link asking for your full card number, PIN and one-time code to release a parcel is a serious warning sign. A website should not need your bank password, email password or cryptocurrency wallet recovery phrase to provide an unrelated service."
    },
    {
      "type": "bullet-list",
      "title": "Pause when a page asks for",
      "items": [
        "A password or one-time code through an unexpected link or portal.",
        "A card PIN, full security credentials or remote access to your device.",
        "A wallet recovery phrase or private key to verify a balance or receive a payment.",
        "Identity documents unrelated to the service being requested.",
        "Payment through an unusual channel, personal account or urgent fee request.",
        "Permission to install software, certificates or browser extensions without a verified technical reason."
      ]
    },
    {
      "type": "heading",
      "text": "Manage downloads and browser permissions"
    },
    {
      "type": "paragraph",
      "text": "Files offered by websites may contain malicious code, misleading documents or unwanted software. Download only what you expect from a source you have independently verified. Be cautious with executable files, archives, scripts and documents that ask you to enable active content or macros. Keep your browser and operating system updated, and use built-in security protections or reputable endpoint security tools."
    },
    {
      "type": "paragraph",
      "text": "Websites may request access to your camera, microphone, location, notifications or clipboard. Grant a permission only when it is necessary for a task you initiated and you trust the service. A site that asks for microphone access to display a delivery tracking page has no obvious need for that permission. Review site permissions periodically and revoke access that is no longer needed."
    },
    {
      "type": "heading",
      "text": "Use browser privacy and account protections"
    },
    {
      "type": "paragraph",
      "text": "Cookies and site storage can maintain login sessions, preferences and other information. They are not all malicious, but persistent sessions can create risk if someone else uses your device or account. Avoid saving passwords on shared computers, sign out when finished and lock your device when stepping away. Use a password manager where appropriate; it can help identify domain mismatches because saved credentials generally should not autofill on an unrelated lookalike domain."
    },
    {
      "type": "paragraph",
      "text": "Private browsing or incognito mode mainly limits what is saved locally after the session, such as browsing history and some cookies. It does not make you anonymous to websites, employers, schools, internet providers or network operators, and it does not make malicious pages safe. Use privacy features for their intended purpose without treating them as a substitute for security."
    },
    {
      "type": "heading",
      "text": "Verify important services independently"
    },
    {
      "type": "steps",
      "title": "A safer approach to important websites",
      "items": [
        "For banking, government, email and payment services, use a saved official bookmark or independently confirmed address.",
        "Check the organisation's identity and contact information using sources separate from the page or message that introduced it.",
        "For job, grant, investment and shopping websites, verify the organisation, terms and relevant registration or authorisation where applicable.",
        "For delivery or account alerts, use a tracking reference or account dashboard reached independently rather than an unsolicited payment link.",
        "Compare requests against what the service normally needs; stop if it asks for unrelated secrets or unusual payment methods.",
        "If you are uncertain, contact the organisation using a phone number or support channel obtained independently."
      ]
    },
    {
      "type": "scenario",
      "title": "A fake delivery notice requests a small fee",
      "setting": "A resident in Calabar receives an SMS saying a parcel is being held because a delivery fee remains unpaid.",
      "situation": "The link opens a polished page using a courier logo. It requests the recipient's name, home address and card details, and warns that the parcel will be returned within a short deadline.",
      "evidence": [
        "The message was unexpected and the sender is not independently verified.",
        "The domain does not match the courier's known official address.",
        "The page requests card information to collect a small fee.",
        "The urgent deadline pressures the recipient to act without checking."
      ],
      "decision": "Should the recipient pay because the page looks professional and displays HTTPS?",
      "consequence": "The page may be designed to collect payment credentials or personal information rather than arrange delivery.",
      "response": "Do not enter details or pay through the link. Open the courier's official website independently and check the delivery using a known tracking reference. Contact verified support if the status remains unclear, and report the suspicious message."
    },
    {
      "type": "heading",
      "text": "What to do if you interacted with a suspicious page"
    },
    {
      "type": "steps",
      "title": "Respond according to what happened",
      "items": [
        "Close the suspicious page and avoid further downloads or permission approvals.",
        "If you entered a password, use the service's official site from a trusted device to change it and review active sessions.",
        "If you disclosed a one-time code or approved an unexpected login, notify the account provider immediately and secure the account.",
        "If you entered card or banking details, contact your bank or payment provider promptly using an official number or application.",
        "If you downloaded or installed a file, stop using it and seek help from trusted IT support or a qualified technician; do not enter more credentials on the affected device.",
        "Preserve the message, URL, screenshots and relevant times for reporting, while avoiding public sharing of sensitive information.",
        "Report the page or message through the browser, platform, organisation or appropriate local reporting channel."
      ]
    },
    {
      "type": "professional-insight",
      "title": "Treat website trust as a set of checks",
      "body": "Security practitioners assess the complete domain, certificate identity, redirects, page behaviour, scripts, downloads, requested permissions and the context in which a link was delivered. They correlate independent evidence rather than relying on one visual indicator. If a page appears suspicious, they avoid unnecessary interaction and preserve the observable evidence for authorised analysis."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Stop, inspect and verify before interacting",
      "body": "Check the domain, understand the request, respect browser warnings, limit downloads and permissions, and use independently verified routes for important services. A convincing page is not proof of a trustworthy destination."
    },
    {
      "type": "practical-action",
      "title": "Practise checking a familiar website",
      "items": ["Choose a familiar public website or service that you are authorised to visit. Read its complete domain, identify how you reached it and review the information and permissions it requests. Compare the address with an independently obtained official source. Do not submit personal details, download files or change security settings for this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M23-L01-Q01",
      "prompt": "What is the safest way to reach your bank's website when you receive an unexpected message containing a login link?",
      "options": [
        "Open the link because the message uses the bank's logo",
        "Use a trusted bookmark or independently confirmed official address",
        "Follow the first sponsored search result without checking it",
        "Ask the message sender to confirm that the link is genuine"
      ],
      "correctOption": 1,
      "explanation": "A trusted bookmark or independently confirmed address avoids relying on an unsolicited link that may lead to an imitation site."
    },
    {
      "id": "CT-A06-M23-L01-Q02",
      "prompt": "A website displays HTTPS and a padlock. What does this establish?",
      "options": [
        "The organisation is licensed and honest",
        "The products advertised on the page are genuine",
        "The connection to the reached domain is protected, but the site's legitimacy still needs verification",
        "The website cannot collect personal information"
      ],
      "correctOption": 2,
      "explanation": "HTTPS protects communication to the domain and helps authenticate that domain; it does not validate the organisation's claims or business practices."
    },
    {
      "id": "CT-A06-M23-L01-Q03",
      "prompt": "A website asks for microphone permission while you are only checking a parcel's delivery status. What is the safest response?",
      "options": [
        "Grant access because all websites need microphone permission",
        "Grant access only after refreshing the page",
        "Install a browser extension to approve the request",
        "Deny the unnecessary permission and continue only through a verified service"
      ],
      "correctOption": 3,
      "explanation": "A delivery-status task does not normally require microphone access. Grant permissions only when they are necessary for a task you initiated and trust."
    },
    {
      "id": "CT-A06-M23-L01-Q04",
      "prompt": "What is the main limitation of private or incognito browsing mode?",
      "options": [
        "It does not make you anonymous to websites, network operators or service providers",
        "It automatically verifies every website you visit",
        "It prevents malicious downloads from opening",
        "It guarantees that no account can be tracked"
      ],
      "correctOption": 0,
      "explanation": "Private browsing mainly limits certain local browser records; it does not hide activity from websites or the network and does not replace security controls."
    }
  ]
},
  "CT-A06-M23-L02": {
  "lessonId": "CT-A06-M23-L02",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "A secure website connection helps protect information exchanged between your browser and a website. Understanding HTTPS, TLS and digital certificates helps you recognise what a browser can verify—and what it cannot. Encryption is important, but it does not prove that a website belongs to the organisation it claims to represent or that its offers are honest."
    },
    {
      "type": "heading",
      "text": "What happens when you connect to a website"
    },
    {
      "type": "paragraph",
      "text": "When you visit a website, your browser locates the domain and establishes a connection to a server. For an HTTPS website, the browser and server use Transport Layer Security (TLS) to negotiate a protected session. The process includes checks that help the browser establish that it is communicating with a server presenting a certificate valid for the requested domain. Once established, TLS helps protect information travelling between your browser and that server."
    },
    {
      "type": "paragraph",
      "text": "This protection matters when you sign in, submit forms, make payments or access private information. Without appropriate transport protection, information may be exposed to interception or alteration on an untrusted network. HTTPS is therefore an essential baseline for modern websites, but it is not a complete security assessment of the service."
    },
    {
      "type": "heading",
      "text": "Understand HTTPS, TLS and certificates"
    },
    {
      "type": "bullet-list",
      "title": "The terms have different roles",
      "items": [
        "HTTP is the protocol browsers use to request and exchange web content.",
        "HTTPS is HTTP carried over a protected TLS connection.",
        "TLS is the security protocol that helps encrypt data in transit, detect tampering and authenticate the server endpoint.",
        "A digital certificate binds a domain name to a public key and contains identity and validity information that the browser can check.",
        "A certificate authority (CA) is an entity trusted by the browser or operating system to issue certificates under defined validation rules."
      ]
    },
    {
      "type": "paragraph",
      "text": "Certificate validation commonly includes checking whether the certificate is within its validity period, whether it matches the hostname being visited, whether its issuing chain leads to a trusted authority and whether the certificate has other validation problems. The exact checks and browser interface vary. A valid certificate generally confirms control or validation of a domain under the certificate process; it does not automatically establish the legal identity, honesty or quality of the business operating the site."
    },
    {
      "type": "heading",
      "text": "What encryption protects—and what it does not"
    },
    {
      "type": "bullet-list",
      "title": "HTTPS can help protect",
      "items": [
        "Information sent between your browser and the website server against ordinary network interception.",
        "The integrity of data in transit, helping detect unauthorised changes to the connection's traffic.",
        "Authentication of the server for the domain in the address bar, subject to certificate validation."
      ]
    },
    {
      "type": "bullet-list",
      "title": "HTTPS does not guarantee",
      "items": [
        "That the website is operated by the famous brand named in its logo or page content.",
        "That a seller will deliver goods or a financial platform will honour its promises.",
        "That an investment, charity, job offer or cryptocurrency service is genuine or authorised.",
        "That the website itself is free from malware, fraud, data misuse or poor security practices.",
        "That information is safe after it reaches the website operator or is stored on its systems."
      ]
    },
    {
      "type": "callout",
      "tone": "principle",
      "title": "Encryption protects a connection, not a business claim",
      "body": "A secure connection to a fraudulent domain is still a secure connection to the wrong destination. Verify who operates the site and why it needs your information."
    },
    {
      "type": "heading",
      "text": "Read browser connection indicators"
    },
    {
      "type": "paragraph",
      "text": "Browsers may show a padlock, tune or site-information icon, or another visual indicator to describe connection security. The appearance and wording differ between browsers and versions. You can usually open the site-information panel from the address bar to review connection details and permissions. Do not interpret the icon as a recommendation, business endorsement or guarantee that a page is safe."
    },
    {
      "type": "paragraph",
      "text": "Pay attention to the complete hostname in the address bar. A certificate can be valid for a deceptive domain that resembles a bank or popular service. For example, a criminal may register a lookalike domain and obtain a valid certificate for it. The browser can correctly confirm the connection to that lookalike domain while the visitor mistakenly believes it belongs to the real organisation."
    },
    {
      "type": "heading",
      "text": "Recognise certificate and privacy warnings"
    },
    {
      "type": "paragraph",
      "text": "A browser may warn that a certificate has expired, does not match the domain, is not trusted or cannot be validated. The cause might be a website configuration error, an incorrect device date or time, a captive portal on a public network, or a more serious connection problem. In some situations, an attacker or misconfigured network may interfere with the connection. You do not need to diagnose the cause before protecting yourself: stop and do not enter sensitive information."
    },
    {
      "type": "steps",
      "title": "What to do when a warning appears",
      "items": [
        "Do not select an option that bypasses the warning, especially for banking, email, payments, health or government services.",
        "Check that your device date, time and time zone are correct.",
        "Close the page and independently type a known official address or use a trusted bookmark.",
        "If the warning persists, contact the organisation through a verified support channel or wait until the issue is resolved.",
        "On a public Wi-Fi network, check whether the network requires a legitimate sign-in page; do not enter banking or email credentials into an unexpected portal.",
        "Do not install a certificate or security application simply because a pop-up tells you to. Obtain technical guidance from a trusted administrator when a managed network genuinely requires configuration."
      ]
    },
    {
      "type": "heading",
      "text": "Understand mixed content and website security"
    },
    {
      "type": "paragraph",
      "text": "A secure page may load some images, scripts or other resources from an unprotected HTTP address. This is often described as mixed content. Modern browsers block or upgrade many insecure resources, but behaviour varies by resource and browser. Mixed content can weaken the protection of a page and, depending on the resource, may expose users to tampering or privacy risks. If a browser reports that a page is not fully secure, avoid sensitive activity until the issue is resolved."
    },
    {
      "type": "paragraph",
      "text": "A secure connection also cannot prevent every form of website compromise. A legitimate website may contain a vulnerable application, malicious advertising, compromised third-party scripts or stolen administrator credentials. Users should still keep devices and browsers updated, use unique passwords and multi-factor authentication, and avoid downloading unexpected files."
    },
    {
      "type": "scenario",
      "title": "A fake investment portal has a valid certificate",
      "setting": "A young professional in Abuja receives a referral to an online investment portal promising unusually high guaranteed returns.",
      "situation": "The site displays HTTPS and a valid certificate. It asks for a national identity number, bank details and an upfront activation fee before the user can view an investment dashboard.",
      "evidence": [
        "The promised returns are unusually high and described as guaranteed.",
        "The operator's identity and regulatory status have not been independently verified.",
        "The page requests sensitive personal and financial information before providing meaningful details.",
        "The secure connection authenticates the domain connection; it does not verify the investment claim."
      ],
      "decision": "Does HTTPS make it safe to submit the information and pay the activation fee?",
      "consequence": "The user could disclose sensitive identity and banking information or transfer money to a fraudulent operator over an encrypted connection.",
      "response": "Do not submit information or pay. Independently verify the operator, its registration and any required authorisation through relevant official sources. Confirm the domain and contact details separately, and treat guaranteed high returns and pressure to pay as serious warning signs."
    },
    {
      "type": "heading",
      "text": "Verify the organisation separately"
    },
    {
      "type": "steps",
      "title": "A two-part verification check",
      "items": [
        "First inspect the connection: confirm the address is HTTPS and that the browser shows no certificate or privacy warning.",
        "Read the full domain carefully and make sure it is the independently confirmed official address—not a lookalike.",
        "Second inspect the organisation: confirm its identity, contact details, business purpose and relevant registration or authorisation through independent sources.",
        "Check whether the requested information and payment method are proportionate to the service.",
        "Reach support using contact details obtained independently, not phone numbers or links supplied only by the suspicious page.",
        "If the service is unfamiliar or high risk, do not proceed until you can establish who operates it and what protections apply."
      ]
    },
    {
      "type": "heading",
      "text": "Protect information after it reaches the website"
    },
    {
      "type": "paragraph",
      "text": "TLS protects data while it travels between your browser and the server, but the receiving organisation may store or process that information. A website can have HTTPS and still collect excessive data, store it insecurely or share it in ways you did not expect. Read privacy information where appropriate, share only what is necessary and avoid submitting highly sensitive information to services whose identity and purpose you cannot verify."
    },
    {
      "type": "paragraph",
      "text": "For accounts that support it, use a unique password and enable multi-factor authentication. A password manager can help avoid entering credentials on a lookalike domain. Never disclose a one-time code, card PIN, private key or cryptocurrency recovery phrase to someone who contacts you unexpectedly. A legitimate secure connection does not make an inappropriate request safe."
    },
    {
      "type": "professional-insight",
      "title": "Certificate validation is one control in a larger trust assessment",
      "body": "Security practitioners distinguish transport security from application security, domain identity and organisational legitimacy. They review hostname matching, certificate validity and trust chains, then correlate those signals with domain context, redirects, page behaviour and the business's independently verifiable identity. A green or secure connection indicator is not a substitute for that broader assessment."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Do not bypass browser warnings",
      "body": "A warning may have several causes, but bypassing it removes an important protection. Stop, verify the address and use a trusted route to resolve the issue before sharing sensitive information."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Check both the connection and the destination",
      "body": "Use HTTPS, respect certificate warnings, inspect the complete domain and independently verify the organisation. Encryption is necessary for safe browsing, but it is not proof that a website deserves your trust."
    },
    {
      "type": "practical-action",
      "title": "Inspect connection information without submitting data",
      "items": ["Visit a familiar public website that you are authorised to access. Open your browser's site-information panel and locate its connection or certificate information. Note the exact domain and whether the browser reports a secure connection. Then compare the domain with an independently obtained official source. Do not bypass warnings, install certificates or enter personal information for this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M23-L02-Q01",
      "prompt": "What does HTTPS using TLS primarily provide when your browser connects to a website?",
      "options": [
        "Proof that the organisation is honest and legally authorised",
        "Protection of data in transit and authentication of the server for the requested domain",
        "A guarantee that every file on the website is safe",
        "A guarantee that the website will never be compromised"
      ],
      "correctOption": 1,
      "explanation": "TLS helps protect data in transit and authenticate the server for the domain, subject to certificate validation. It does not certify the organisation's honesty or the security of every page and file."
    },
    {
      "id": "CT-A06-M23-L02-Q02",
      "prompt": "A suspicious investment website has HTTPS and a valid certificate. What can you reasonably conclude?",
      "options": [
        "The investment is genuine and its returns are guaranteed",
        "The operator is authorised by financial regulators",
        "The connection to that domain can be authenticated, but the operator and offer still need independent verification",
        "The website cannot collect or misuse submitted information"
      ],
      "correctOption": 2,
      "explanation": "A valid certificate does not establish that the business is legitimate, authorised or trustworthy. Verify the operator and offer separately."
    },
    {
      "id": "CT-A06-M23-L02-Q03",
      "prompt": "Your browser displays a certificate warning on your bank's login page. What should you do?",
      "options": [
        "Stop, avoid entering credentials and reach the bank through a trusted verified address or support channel",
        "Ignore the warning because banks always use certificates",
        "Disable browser security until the page loads",
        "Enter your password to see whether the login works"
      ],
      "correctOption": 0,
      "explanation": "Do not bypass certificate warnings on sensitive services. Verify the address and resolve the issue through a trusted route before proceeding."
    },
    {
      "id": "CT-A06-M23-L02-Q04",
      "prompt": "Which statement correctly describes the limits of HTTPS?",
      "options": [
        "It guarantees the website stores submitted data safely",
        "It confirms that every product advertised is genuine",
        "It proves the website has no malicious scripts",
        "It protects the connection in transit but does not prove the site's business claims or data-handling practices"
      ],
      "correctOption": 3,
      "explanation": "HTTPS protects communication between the browser and server, but the operator may still be fraudulent, compromised or careless with information after receiving it."
    }
  ]
},
  "CT-A06-M23-L03": {
  "lessonId": "CT-A06-M23-L03",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "A suspicious website may imitate a trusted brand, use a misleading domain, redirect visitors through several pages or request information unrelated to the task. A convincing design is easy to copy. Website verification means examining the address, the context in which you reached the page, its behaviour and the organisation behind it before deciding whether to proceed, stop or report."
    },
    {
      "type": "heading",
      "text": "Look beyond the logo and page design"
    },
    {
      "type": "paragraph",
      "text": "Fraudulent websites often copy familiar logos, colours, product photographs, login layouts and customer-service language. Some even copy genuine terms and contact details. Visual similarity is weak evidence because a page can be reproduced without the organisation's permission. Begin with the full address in the browser, then verify the organisation through a separate trusted channel."
    },
    {
      "type": "heading",
      "text": "Read the complete domain name"
    },
    {
      "type": "paragraph",
      "text": "A web address can contain a scheme such as https, a hostname, an optional port, a path, query parameters and a fragment. The hostname is especially important. Identify the actual registered domain rather than assuming that a familiar brand word anywhere in the address makes it official. In a hostname such as bank.example.attacker.test, the registrable domain is attacker.test; the word bank is only part of a subdomain."
    },
    {
      "type": "bullet-list",
      "title": "Domain warning signs",
      "items": [
        "Misspellings, added or missing letters, substituted characters or repeated words.",
        "Extra terms such as login, secure, verify or support attached to a brand name in an unfamiliar domain.",
        "A familiar brand appearing only in a subdomain or in the page path, while the registered domain belongs to someone else.",
        "Unusual domain endings or a domain that differs from the address published by the organisation.",
        "Lookalike characters from other alphabets that make a hostname appear similar to a genuine one.",
        "A shortened URL or link preview that does not reveal the final destination."
      ]
    },
    {
      "type": "paragraph",
      "text": "Be careful with internationalised domain names. Some characters from different writing systems can look almost identical to Latin letters. Browsers apply display and safety rules, but users should still compare the hostname with an independently confirmed official address. Do not assume that a familiar-looking spelling is genuine."
    },
    {
      "type": "heading",
      "text": "Understand subdomains, paths and search results"
    },
    {
      "type": "paragraph",
      "text": "A subdomain appears before the registered domain, while a path appears after the domain and first slash. Attackers can place a brand name in a subdomain or path to make an address look reassuring. Search results can also contain sponsored advertisements, copied business listings or newly created sites. Search ranking is not proof of ownership, safety or regulatory approval. Check the complete destination before interacting."
    },
    {
      "type": "paragraph",
      "text": "For example, a search for a bank may display an advertisement that resembles the bank's login page. The advertisement label does not certify the destination. Prefer the bank's official app, a saved bookmark you created from a verified source, or an address independently published by the bank. Never choose a login page solely because it appears first in search."
    },
    {
      "type": "heading",
      "text": "Assess the context and the request"
    },
    {
      "type": "bullet-list",
      "title": "Questions to ask before proceeding",
      "items": [
        "Did I expect this website or link, and does the reason for visiting make sense?",
        "Who sent the link, and can I verify that sender independently?",
        "Does the website request only information needed for the service?",
        "Is there pressure to act immediately, pay a fee, claim a prize or avoid an alleged penalty?",
        "Does the payment destination match the organisation and transaction I intended?",
        "Does the page ask for a PIN, one-time password, private key or recovery phrase that should never be disclosed?",
        "Are its contact details and organisational claims independently verifiable?"
      ]
    },
    {
      "type": "heading",
      "text": "Watch for copied identities and false claims"
    },
    {
      "type": "paragraph",
      "text": "A suspicious website may impersonate a bank, government agency, courier, school, employer, charity, investment company, online shop or cryptocurrency platform. It may display registration numbers, testimonials, certificates, badges or photographs that have been copied or fabricated. Treat these as claims to verify, not as proof. Check registration or authorisation through the relevant official register or regulator where applicable, and contact the organisation through independently obtained details."
    },
    {
      "type": "paragraph",
      "text": "For Nigerian services, do not assume that a displayed CAC number, government logo, NIN reference or financial-service badge proves legitimacy. Check the relevant official source and make sure the name and details match the actual entity. A registration record alone may not authorise a business to provide a regulated financial or investment service."
    },
    {
      "type": "heading",
      "text": "Recognise suspicious page behaviour"
    },
    {
      "type": "bullet-list",
      "title": "Behaviour that should make you pause",
      "items": [
        "A login form appears after an unexpected redirect to an unfamiliar domain.",
        "A page repeatedly opens pop-ups, new tabs or unrelated advertisements.",
        "A website triggers an unexpected download or asks you to install an extension or application.",
        "A page requests broad device permissions that do not match its purpose.",
        "A payment page changes the beneficiary or requests payment to an unrelated personal account.",
        "A page displays fake virus alerts, countdowns or threats designed to prevent you from closing it.",
        "The site asks you to disable security tools, ignore browser warnings or share your screen with an unknown support agent."
      ]
    },
    {
      "type": "scenario",
      "title": "A cloned mobile banking login",
      "setting": "A trader in Ugep searches for a bank's online portal after receiving a message about an account upgrade.",
      "situation": "A sponsored search result opens a page displaying the bank's logo. The address contains extra words and an unrelated registered domain. The page requests the trader's card PIN and a one-time password before showing account information.",
      "evidence": [
        "The account-upgrade message was unsolicited and has not been confirmed by the bank.",
        "The hostname does not match the bank's independently confirmed official domain.",
        "The search result is an advertisement, not proof that the destination is genuine.",
        "The form requests sensitive authentication details unrelated to a safe account-verification process."
      ],
      "decision": "Should the trader complete the form because the page looks familiar and appeared in search results?",
      "consequence": "The information could be captured by an attacker and used in an attempted account takeover or unauthorised transaction.",
      "response": "Close the page without entering details. Open the bank's official application or independently confirmed website and contact verified support. If credentials or codes were already disclosed, contact the bank immediately and follow its account-security instructions."
    },
    {
      "type": "heading",
      "text": "Verify through independent evidence"
    },
    {
      "type": "steps",
      "title": "A practical website-verification sequence",
      "items": [
        "Pause and do not enter information while the destination is uncertain.",
        "Inspect the full hostname and identify the actual registered domain; do not rely on brand text in a subdomain or path.",
        "Reach the organisation through a known official app, a trusted bookmark or contact details independently obtained from a reliable source.",
        "Compare the address exactly with the domain published through the organisation's trusted channels.",
        "Verify relevant business registration, professional status or regulatory authorisation through the appropriate official source.",
        "Check whether the request, payment method and information being collected are proportionate to the service.",
        "If the evidence is incomplete or inconsistent, do not proceed; report the suspicious page to the impersonated organisation, browser or relevant platform."
      ]
    },
    {
      "type": "heading",
      "text": "Use reputation and URL-checking tools carefully"
    },
    {
      "type": "paragraph",
      "text": "Browser protections and reputable URL-reputation services can help identify known phishing, malware or deceptive pages. They are useful supporting evidence, not guarantees. New malicious sites may not yet appear in a database, a legitimate site may have been compromised after its last review, and different services may return different results. A clean result does not override a suspicious domain, unexpected message or inappropriate request."
    },
    {
      "type": "paragraph",
      "text": "Do not submit private or personalised links to public scanning services if they contain access tokens, password-reset codes, private document identifiers or other sensitive information. For a suspicious link, preserve the message and report it through the appropriate provider. If you are part of an organisation, follow its approved security-reporting process."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Never disclose secrets to prove that a website is genuine",
      "body": "Do not provide your card PIN, one-time code, account password, private key or wallet recovery phrase to an unknown sender, support agent or unexpected form. Stop if a page asks for secrets outside the service's normal, verified sign-in process."
    },
    {
      "type": "heading",
      "text": "What to do if you have already interacted"
    },
    {
      "type": "steps",
      "title": "Respond based on what you shared",
      "items": [
        "If you only opened the page, close it and avoid further interaction or downloads.",
        "If you entered a password, navigate independently to the genuine service, change the password and review active sessions and recovery details.",
        "If you disclosed a one-time code or approved an unexpected login, contact the service provider immediately and secure the account.",
        "If you submitted card or banking details, contact your bank or payment provider through its official channel without delay.",
        "If you installed a file or application, stop using it and seek help from trusted technical support; do not enter further credentials on the potentially affected device.",
        "Keep the original message, full URL, screenshots and relevant times as evidence, while protecting personal information.",
        "Report the impersonation to the organisation and the platform where the link was distributed."
      ]
    },
    {
      "type": "professional-insight",
      "title": "Correlate multiple indicators",
      "body": "Threat analysts examine URL structure, registrable domains, certificate context, DNS and hosting information, redirect chains, page content, scripts, reputation intelligence and the circumstances in which a link was delivered. Each indicator has limitations. A clean reputation result or valid certificate is not proof of safety; decisions should be based on multiple independent signals and the potential impact of proceeding."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Verify the domain and the organisation independently",
      "body": "Do not trust a website because it uses a familiar logo, appears near the top of search results or has HTTPS. Inspect the actual domain, question unexpected requests and use trusted channels to confirm the organisation."
    },
    {
      "type": "practical-action",
      "title": "Compare a website address with an official source",
      "items": ["Choose a familiar public service that you are authorised to visit. Read its complete hostname and identify its registered domain. Then obtain the organisation's official web address from a separate trusted source and compare the two. Do not sign in, submit personal information, pay money or download files during this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M23-L03-Q01",
      "prompt": "Which is the strongest way to reach and verify your bank's online service?",
      "options": [
        "Trust a page because it displays the bank's logo",
        "Use the bank's independently reached official app or confirmed domain",
        "Choose the first sponsored search result",
        "Follow a login link from an unknown message"
      ],
      "correctOption": 1,
      "explanation": "An independently confirmed official app or domain avoids relying on an unsolicited link, copied branding or sponsored placement."
    },
    {
      "id": "CT-A06-M23-L03-Q02",
      "prompt": "What is the actual registered domain in the hostname bank.example.attacker.test?",
      "options": [
        "bank.example",
        "example.attacker",
        "attacker.test",
        "bank.example.attacker.test"
      ],
      "correctOption": 2,
      "explanation": "The registrable domain is attacker.test. The preceding text is made up of subdomains and does not make the address a bank-owned domain."
    },
    {
      "id": "CT-A06-M23-L03-Q03",
      "prompt": "A page asks for your card PIN and one-time password to activate an account upgrade. What should you do?",
      "options": [
        "Enter them quickly before the offer expires",
        "Send the details to the page's support chat",
        "Stop and contact the bank through an independently verified channel",
        "Share the details with a friend to confirm the page"
      ],
      "correctOption": 2,
      "explanation": "Do not disclose authentication secrets through an unsolicited or unverified form. Contact the bank using its official application or verified support channel."
    },
    {
      "id": "CT-A06-M23-L03-Q04",
      "prompt": "Why should you not rely on a single clean URL-reputation result?",
      "options": [
        "Reputation data can be incomplete or delayed, and a legitimate site may later be compromised",
        "A clean result proves that a business is registered",
        "A reputation result confirms that every payment is safe",
        "A reputation result replaces checking the domain and the request"
      ],
      "correctOption": 0,
      "explanation": "Reputation services are useful supporting evidence, but new threats may not be listed and compromised sites can change. Combine independent checks."
    }
  ]
},
  "CT-A06-M23-L04": {
  "lessonId": "CT-A06-M23-L04",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Browser security warnings are protective signals designed to help you recognise risky connections, deceptive websites, dangerous downloads and unexpected access requests. They may interrupt what you are doing, but dismissing them without understanding the cause can expose accounts, personal information or devices. Pause, identify what the browser is warning about and use a trusted route to resolve the issue."
    },
    {
      "type": "heading",
      "text": "Understand why browsers display warnings"
    },
    {
      "type": "paragraph",
      "text": "Browsers combine several security mechanisms. They check secure connections and certificates, use lists and reputation services to identify known deceptive or harmful destinations, inspect some downloads, enforce website permission controls and restrict certain unsafe content. The exact features and wording differ across browsers and versions. A warning means the browser has identified a condition that deserves attention; it does not always mean that your device is already infected or that a crime has occurred."
    },
    {
      "type": "bullet-list",
      "title": "Common browser warnings and prompts",
      "items": [
        "Certificate or privacy warning: the browser cannot establish a trusted secure connection to the requested domain.",
        "Deceptive-site or phishing warning: browser protection has identified a page as potentially deceptive or harmful.",
        "Malware or dangerous-download warning: a file or page may pose a security risk.",
        "Insecure-content warning: some page elements are not delivered with the expected connection protection.",
        "Permission prompt: a website requests access to features such as location, camera, microphone, notifications or clipboard.",
        "Pop-up or redirect warning: the browser blocks or flags behaviour that may be unwanted or unsafe."
      ]
    },
    {
      "type": "heading",
      "text": "Certificate and privacy warnings"
    },
    {
      "type": "paragraph",
      "text": "A certificate warning can occur when a certificate has expired, does not match the domain, has an untrusted issuing chain or cannot be validated. An incorrect device date or time can also cause certificate checks to fail. Network interception, captive portals or server configuration problems may be involved. The warning does not tell you which cause is responsible in every case, so do not guess and bypass it."
    },
    {
      "type": "paragraph",
      "text": "When a certificate warning appears on a banking, email, payment, government or other sensitive service, do not continue to the page or enter information. Check that your device date, time and time zone are correct, close the page and reach the service through an independently verified address or official application. If the issue continues, contact the organisation using a trusted support channel."
    },
    {
      "type": "heading",
      "text": "Deceptive-site and phishing warnings"
    },
    {
      "type": "paragraph",
      "text": "A browser may warn that a website is suspected of phishing, impersonation, malware distribution or another deceptive activity. These warnings may use threat intelligence, reported URLs and automated analysis. Attackers sometimes tell victims that the warning is a mistake, claim that the browser is outdated or instruct them to disable protection. Such instructions are not evidence that the site is safe."
    },
    {
      "type": "paragraph",
      "text": "Threat lists can be incomplete or delayed, and false positives can occur. However, uncertainty is not a reason to bypass a warning when the page asks for credentials, payment or personal information. Use another route to verify the service and report the warning if you believe a legitimate page has been incorrectly flagged."
    },
    {
      "type": "scenario",
      "title": "A browser blocks a supposed bank login page",
      "setting": "A customer in Lagos opens a link from a message claiming that the bank's mobile service has moved to a new portal.",
      "situation": "The browser displays a prominent warning that the page may be deceptive. The message says the warning is a mistake and instructs the customer to continue and enter their login details before the account is suspended.",
      "evidence": [
        "The link was unsolicited and the move to a new portal has not been confirmed.",
        "The destination domain is unfamiliar and differs from the bank's independently known address.",
        "The browser has identified a potential deceptive website.",
        "The message pressures the customer to ignore a security control and act quickly."
      ],
      "decision": "Should the customer proceed because the message claims that the browser warning is false?",
      "consequence": "The page may be designed to steal login credentials or one-time codes. Bypassing the warning removes an important protective barrier.",
      "response": "Do not proceed or enter information. Close the page, open the bank's official application or independently confirmed website, and contact the bank through a verified support channel. Report the suspicious message."
    },
    {
      "type": "heading",
      "text": "Dangerous downloads and harmful files"
    },
    {
      "type": "paragraph",
      "text": "Browsers may warn about files that are known to be malicious, uncommon, unexpected or potentially unsafe. A warning may also appear because the file type can run code or make changes to your device. Do not assume a file is safe because it has a familiar name, icon or document extension. Attackers can disguise installers, archives and documents as invoices, job forms, delivery notices or security updates."
    },
    {
      "type": "steps",
      "title": "Respond to a download warning",
      "items": [
        "Cancel or remove the download if you did not expect it or cannot verify its source.",
        "Do not disable browser or operating-system protections simply to open the file.",
        "Verify the sender and obtain the file through an independently confirmed official source.",
        "Check that the file is genuinely required for the task and that its type and publisher make sense.",
        "If the file is part of an authorised work process, ask your organisation's IT or security team to review it using approved tools.",
        "If you already opened or installed a suspicious file, stop entering sensitive information and seek trusted technical assistance."
      ]
    },
    {
      "type": "heading",
      "text": "Understand permission prompts"
    },
    {
      "type": "paragraph",
      "text": "Websites can request access to device capabilities. A map service may need location access for navigation; a video meeting may need camera and microphone access; a browser notification may be useful for a service you intentionally follow. A permission prompt is not proof that a site is trustworthy. Decide whether the request is necessary for the task, whether you trust the domain and whether you can use the service without granting access."
    },
    {
      "type": "bullet-list",
      "title": "Apply least-privilege thinking",
      "items": [
        "Allow camera or microphone access only for a meeting, recording or feature you deliberately started on a verified site.",
        "Allow location access only when it is needed for a service such as navigation or nearby search.",
        "Be cautious about notification requests from unfamiliar websites, especially those that promise prizes or urgent alerts.",
        "Deny access when the request has no reasonable connection to the page's purpose.",
        "Review saved site permissions in browser settings and revoke access that is no longer needed."
      ]
    },
    {
      "type": "heading",
      "text": "Recognise pop-ups that imitate security alerts"
    },
    {
      "type": "paragraph",
      "text": "Some malicious or deceptive pages display fake warnings claiming that your phone or computer is infected, that files will be deleted or that you must call a support number immediately. They may use flashing messages, countdowns, repeated vibration or full-screen prompts to create panic. A web page cannot reliably diagnose your entire device merely by displaying a dramatic warning. Do not call numbers, install remote-access applications or pay fees shown in an unsolicited pop-up."
    },
    {
      "type": "steps",
      "title": "Leave a suspicious pop-up safely",
      "items": [
        "Do not tap the pop-up's phone number, download button or permission prompt.",
        "Close the tab using the browser's normal controls; if it is difficult to close, exit the browser and reopen it without restoring the suspicious page.",
        "Do not call an unfamiliar support number or install software recommended by the alert.",
        "Review browser notification permissions and remove access for suspicious sites.",
        "Use the device's built-in security tools or trusted technical support if you have a genuine concern about infection."
      ]
    },
    {
      "type": "heading",
      "text": "Understand warnings on public and managed networks"
    },
    {
      "type": "paragraph",
      "text": "Some public Wi-Fi networks use a captive portal that asks users to accept terms or sign in before internet access is available. This can cause an initial redirect or connection message. Confirm that you joined the intended network and that the portal is the expected one for the venue. Do not enter bank, email or other sensitive credentials into an unfamiliar network sign-in page. On workplace or school devices, follow authorised IT guidance rather than installing certificates or changing security settings because an unexpected web page requests it."
    },
    {
      "type": "heading",
      "text": "A safe response sequence"
    },
    {
      "type": "steps",
      "title": "What to do whenever a browser warning appears",
      "items": [
        "Stop before entering credentials, payment details or personal information.",
        "Read the warning and identify whether it concerns the connection, website reputation, download, content or permission.",
        "Check the full address and consider how you reached the page.",
        "Close the page and reach the service through an independently verified address or official application.",
        "For certificate issues, check device date and time; do not bypass the warning on sensitive services.",
        "For dangerous downloads, cancel the file unless an authorised security process confirms its source and purpose.",
        "Grant permissions only when necessary for an expected feature on a trusted site; review and revoke them later if appropriate.",
        "Report suspected phishing, malware or a false positive through the browser, platform or organisation's official process."
      ]
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Do not disable protection because a page tells you to",
      "body": "A website that instructs you to ignore warnings, install an unknown certificate, disable safe browsing or turn off security tools may be trying to remove safeguards. Verify any technical instruction with an authorised support team using a separate trusted channel."
    },
    {
      "type": "heading",
      "text": "If you already bypassed a warning"
    },
    {
      "type": "paragraph",
      "text": "If you continued to a suspicious page but did not interact with it, close the tab and avoid returning. If you entered a password, reach the genuine service independently, change the password and review active sessions and recovery details. If you disclosed a one-time code or approved a login, contact the provider immediately. If you entered card or banking details, notify your bank or payment provider through its official channel. If you downloaded or installed a file, stop using the affected device for sensitive activity and seek trusted technical assistance."
    },
    {
      "type": "paragraph",
      "text": "Preserve useful evidence such as the original message, full URL, exact warning text, screenshots and approximate time. Do not repeatedly revisit the suspected page to collect more information. Avoid sharing private account details publicly when reporting the incident."
    },
    {
      "type": "professional-insight",
      "title": "A warning is an event to investigate, not a diagnosis",
      "body": "Analysts record the exact warning, URL, timestamp, browser and version, certificate details when relevant, device context and network conditions. They distinguish a user-facing warning from confirmed compromise, correlate independent indicators and preserve evidence without repeatedly visiting suspected infrastructure. They also report false positives through approved channels rather than instructing users to disable safeguards."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Pause, understand and verify",
      "body": "Read the warning, avoid unnecessary interaction, check the destination and use a trusted route to resolve the issue. A warning is a reason to investigate—not an obstacle to click through."
    },
    {
      "type": "practical-action",
      "title": "Review your browser's security and site permissions",
      "items": ["On your own device, open the browser's settings and locate its security or privacy protections and site-permission controls. Review which websites have permission to send notifications or access location, camera and microphone. Revoke permissions you no longer need. Do not visit suspicious websites, bypass warnings or install anything for this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M23-L04-Q01",
      "prompt": "A browser displays a deceptive-site warning for a bank login link from an unexpected message. What is the safest action?",
      "options": [
        "Continue because the message says the warning is a mistake",
        "Close the page and reach the bank through a known official channel",
        "Disable the browser's phishing protection",
        "Enter a small amount of information to test the page"
      ],
      "correctOption": 1,
      "explanation": "An unsolicited link and a browser warning require caution. Reach the bank through an independently verified application or address instead."
    },
    {
      "id": "CT-A06-M23-L04-Q02",
      "prompt": "Which situation can cause a browser certificate warning?",
      "options": [
        "The device screen brightness is low",
        "The phone storage is nearly full",
        "The website certificate has expired or does not match the hostname",
        "The Wi-Fi signal is strong"
      ],
      "correctOption": 2,
      "explanation": "Certificate expiry or hostname mismatch can prevent the browser from validating the secure connection. Device date and time errors can also affect validation."
    },
    {
      "id": "CT-A06-M23-L04-Q03",
      "prompt": "A web page displays a fake virus alert and asks you to call a support number or install remote-access software. What should you do?",
      "options": [
        "Call the number before closing the page",
        "Install the software to let the caller inspect the device",
        "Pay the requested fee to remove the warning",
        "Close the page without following its instructions and use trusted device-security support if needed"
      ],
      "correctOption": 3,
      "explanation": "A web pop-up is not reliable proof of infection. Do not call its number, install remote-access tools or pay; use trusted support independently."
    },
    {
      "id": "CT-A06-M23-L04-Q04",
      "prompt": "When should you grant a website access to your camera or microphone?",
      "options": [
        "When the feature is expected, necessary for a task you initiated and the website is trusted",
        "Whenever a permission pop-up appears",
        "Whenever a website offers a prize or urgent alert",
        "When an unfamiliar page says permission is required to verify your identity"
      ],
      "correctOption": 0,
      "explanation": "Grant device permissions only when they are necessary for an expected feature on a site you have independently verified."
    }
  ]
},
  "CT-A06-M23-L05": {
  "lessonId": "CT-A06-M23-L05",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "A redirect sends your browser from one web address to another. Redirects are common in legitimate services, including sign-in, payment processing and pages that have moved. Attackers can also abuse them to conceal a final destination, imitate a trusted organisation or lead visitors to phishing and malware pages. The key is not to fear every redirect, but to understand where the browser is taking you and whether that destination is expected."
    },
    {
      "type": "heading",
      "text": "Understand how redirects work"
    },
    {
      "type": "paragraph",
      "text": "A redirect occurs when a website or web application instructs the browser to request another address. It may happen because a page has moved, a user needs to sign in, a language or region is selected, or a payment service is handing the visitor back to a merchant. Redirects can be initiated by the server, by a web page or by application logic. A redirect is not automatically malicious; its context, sequence and final destination matter."
    },
    {
      "type": "paragraph",
      "text": "Some legitimate services use several domains. For example, a merchant may send a customer to a recognised payment provider and then return the customer to the merchant's confirmation page. The transition should make sense for the task. Unexpected changes to unrelated domains, requests for unusual secrets or downloads, and unexplained urgency deserve closer attention."
    },
    {
      "type": "heading",
      "text": "Recognise suspicious redirect patterns"
    },
    {
      "type": "bullet-list",
      "title": "Warning signs to investigate",
      "items": [
        "A shortened or obscured link hides the destination before opening.",
        "The browser passes through several unrelated domains without a clear reason.",
        "The final page imitates a bank, wallet, government service or delivery company on an unrelated domain.",
        "The destination changes after you enter credentials, approve a sign-in or submit a payment.",
        "A page opens unexpected pop-ups, downloads, browser notifications or device-permission prompts.",
        "The page asks for a password, card PIN, one-time code, private key or recovery phrase unexpectedly.",
        "A link uses urgency, a prize or a threat to pressure you into continuing."
      ]
    },
    {
      "type": "heading",
      "text": "Understand shortened links and tracking redirects"
    },
    {
      "type": "paragraph",
      "text": "URL-shortening services create shorter addresses that forward visitors to longer destinations. Organisations also use tracking links to measure clicks or route users through campaign systems. These services can be legitimate, but the visible short address may not reveal the final destination. Do not assume that a link is safe because it came from a familiar chat group or appears to use a recognised shortening service."
    },
    {
      "type": "paragraph",
      "text": "Where appropriate, use a reputable link-expansion or security-checking service to inspect an unfamiliar destination. Do not submit private or access-controlled URLs to public scanners. A password-reset link, invitation link or personalised document URL may contain tokens that grant access to an account or resource. Treat those values like secrets."
    },
    {
      "type": "heading",
      "text": "Recognise malicious web-page behaviour"
    },
    {
      "type": "bullet-list",
      "title": "Behaviours that should make you stop",
      "items": [
        "A page repeatedly redirects you to unrelated advertising, login or payment sites.",
        "A fake alert claims your device is infected and tells you to call a number or install remote-access software.",
        "A page opens unexpected tabs, downloads files or requests extensions.",
        "The site asks you to disable browser protection or ignore a security warning.",
        "A supposed wallet, bank or support page asks you to disclose authentication secrets.",
        "A payment flow changes the beneficiary, amount or destination without a clear explanation.",
        "A page prevents ordinary navigation or uses countdowns and repeated prompts to pressure you."
      ]
    },
    {
      "type": "paragraph",
      "text": "Some malicious pages attempt to abuse browser notifications so that alarming messages continue to appear after you leave the site. If you accidentally allowed notifications from an unfamiliar website, review your browser's site settings and revoke that permission. Do not click the notification to investigate it; open the browser settings directly."
    },
    {
      "type": "heading",
      "text": "Check the final destination"
    },
    {
      "type": "steps",
      "title": "Safer handling of an unexpected redirect",
      "items": [
        "Pause when a link or page takes you somewhere you did not expect.",
        "Do not enter credentials, payment information or personal details while the destination is uncertain.",
        "Read the complete final hostname and compare it with the official address of the service you intended to use.",
        "Ask whether the redirect makes sense for the task—for example, a known payment provider during checkout.",
        "If the final domain is unrelated or the request is unusual, close the page and reach the service independently.",
        "Do not accept unexpected downloads, browser notifications, extensions or device permissions.",
        "Preserve the original message, visible URLs, screenshots and timestamps for reporting, without sharing private tokens."
      ]
    },
    {
      "type": "heading",
      "text": "Protect sensitive information in URLs"
    },
    {
      "type": "paragraph",
      "text": "A URL may contain query parameters or fragments used for search, tracking, account recovery, invitations or access to a private resource. Some links contain password-reset tokens, session identifiers or other secrets. Anyone who obtains a valid access token may be able to use it, depending on the service. Do not paste personalised URLs into public forums, chat rooms or third-party scanners. If you need help, use an approved support process and remove sensitive values before sharing a link."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Never enter a wallet recovery phrase to complete a claim or connection",
      "body": "A legitimate wallet connection should not require you to reveal your recovery phrase. Anyone who obtains it may be able to restore the wallet elsewhere and control its assets. Keep it offline and private."
    },
    {
      "type": "scenario",
      "title": "A wallet connection request changes destination",
      "setting": "A cryptocurrency user in Nigeria follows a token-claim link shared in a community chat.",
      "situation": "The link passes through a short URL and redirects to a page that imitates a wallet provider. The page asks the user to connect a wallet and enter a recovery phrase to validate eligibility before a short claim deadline.",
      "evidence": [
        "The original destination was hidden by a shortened link.",
        "The final domain is not the wallet provider's independently confirmed domain.",
        "The page requests a recovery phrase, which should never be disclosed to claim a reward.",
        "The offer uses a short deadline to pressure the user."
      ],
      "decision": "Should the user continue because the page uses familiar wallet branding and promises a token reward?",
      "consequence": "Disclosing the recovery phrase may allow an attacker to restore the wallet and transfer its assets. A redirect can deliver the victim to a convincing imitation page without making the page legitimate.",
      "response": "Close the page and do not enter the phrase or approve unexpected wallet actions. Verify the campaign through official project channels reached independently. Use only the wallet's trusted interface to review connected applications and permissions. If the phrase was disclosed, treat the wallet as compromised and follow a trusted incident-response process."
    },
    {
      "type": "heading",
      "text": "If a redirect leads to a suspicious page"
    },
    {
      "type": "steps",
      "title": "Respond safely",
      "items": [
        "Close the suspicious tab and do not revisit the page merely to investigate it.",
        "If you entered a password, open the genuine service independently, change the password and review active sessions and recovery details.",
        "If you disclosed a one-time code or approved an unexpected login, contact the provider immediately.",
        "If you entered card or banking details, notify your bank or payment provider through its official channel.",
        "If you connected a wallet or approved a transaction, review activity using the wallet's trusted interface and seek reputable assistance; never share the recovery phrase with helpers.",
        "If you downloaded or installed a file, stop using the affected device for sensitive activity and seek trusted technical support.",
        "Preserve the original message, initial URL, final URL, screenshots and timestamps. Report the link to the platform and impersonated organisation."
      ]
    },
    {
      "type": "heading",
      "text": "How security professionals examine redirect chains"
    },
    {
      "type": "paragraph",
      "text": "A redirect chain is the sequence of addresses and responses that takes a browser from its initial link to the final page. Analysts may record the initial URL, each redirect destination, response details, timestamps, page behaviour and the final hostname. They use controlled environments and approved tools, avoid exposing personal tokens or credentials, and distinguish suspicious behaviour from proof of compromise. Users should not repeatedly visit suspected pages or run unknown scripts to investigate them."
    },
    {
      "type": "professional-insight",
      "title": "Analyse the whole chain, not just the first link",
      "body": "Security analysts correlate the original message, URL structure, redirect sequence, final domain, certificate context, page behaviour and threat-intelligence results. A redirect chain is evidence to assess, not proof of maliciousness by itself. Safe analysis protects credentials, access tokens and the analyst's own environment."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Check where the browser finally takes you",
      "body": "A trusted-looking first link can end at an unrelated site. Verify the final domain, question unexpected requests and never disclose secrets to complete an unsolicited process."
    },
    {
      "type": "practical-action",
      "title": "Review a link without exposing private information",
      "items": ["Choose a public, non-personal link from a trusted organisation or an example supplied in a security-awareness exercise. Inspect the visible destination and, where your browser provides it, preview the link before opening it. If you use an approved link-expansion tool, never submit a password-reset, invitation or personalised access URL. Record what makes the destination trustworthy or uncertain; do not enter credentials or download files."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M23-L05-Q01",
      "prompt": "Are all website redirects malicious?",
      "options": [
        "Yes, every redirect is an attack",
        "No; redirects can be legitimate, but the final destination and context should be checked",
        "Only redirects from financial websites are safe",
        "Only redirects on mobile devices need attention"
      ],
      "correctOption": 1,
      "explanation": "Legitimate services use redirects for sign-in, payments and moved pages. Check whether the transition is expected and whether the final destination is trustworthy."
    },
    {
      "id": "CT-A06-M23-L05-Q02",
      "prompt": "A token-claim page reached through a shortened link asks for your wallet recovery phrase. What should you do?",
      "options": [
        "Enter it to prove wallet ownership",
        "Send it to the community moderator",
        "Close the page and verify the campaign through independently reached official channels",
        "Paste the phrase into a public URL scanner"
      ],
      "correctOption": 2,
      "explanation": "A recovery phrase is a secret that can give someone control of the wallet. It must never be disclosed to claim a reward or prove eligibility."
    },
    {
      "id": "CT-A06-M23-L05-Q03",
      "prompt": "Why should a private password-reset or invitation URL not be submitted to a public link scanner?",
      "options": [
        "It may contain an access token or secret that grants access to an account or resource",
        "A scanner automatically changes the website certificate",
        "A scanner makes the URL expire immediately",
        "The URL becomes too short to recognise"
      ],
      "correctOption": 0,
      "explanation": "Personalised URLs can contain tokens or invitation secrets. Sharing them with a public service may expose access to the intended account or resource."
    },
    {
      "id": "CT-A06-M23-L05-Q04",
      "prompt": "Which information is useful when documenting a suspicious redirect for an authorised security team?",
      "options": [
        "The user's password and one-time code",
        "Only the page's background colour",
        "A private recovery phrase used to test the page",
        "The initial URL, observed redirect sequence, final destination and timestamps, with secrets protected"
      ],
      "correctOption": 3,
      "explanation": "The chain and its timing help establish where the browser was directed. Credentials, one-time codes and recovery phrases must never be included in the evidence."
    }
  ]
},
  "CT-A06-M23-L06": {
  "lessonId": "CT-A06-M23-L06",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Safe browsing is not a single tool or one-time check. It is a repeatable set of decisions you use when opening messages, searching for services, signing in, paying bills, downloading files and managing online accounts. A practical routine helps you pause before risky actions, verify important destinations and respond consistently when something looks wrong."
    },
    {
      "type": "heading",
      "text": "Match your checks to the level of risk"
    },
    {
      "type": "paragraph",
      "text": "Not every website requires the same level of investigation. Reading a public news article is different from entering banking credentials, submitting identity documents or connecting a cryptocurrency wallet. Consider what information or access is at stake, whether money could be lost and how difficult the consequences would be to reverse. The more sensitive the action, the stronger your verification should be."
    },
    {
      "type": "bullet-list",
      "title": "Pause and verify especially before",
      "items": [
        "Entering passwords, one-time codes, card details or account recovery information.",
        "Making a payment, changing supplier bank details or paying an unexpected fee.",
        "Downloading executable files, APKs, browser extensions or documents from unfamiliar sources.",
        "Submitting identity documents, NIN details or other personal information.",
        "Granting access to the camera, microphone, location, notifications or files.",
        "Following urgent account, delivery, tax, grant, recruitment or investment messages.",
        "Connecting a cryptocurrency wallet, signing a transaction or approving a token allowance."
      ]
    },
    {
      "type": "heading",
      "text": "Build a repeatable pre-browsing check"
    },
    {
      "type": "steps",
      "title": "Before opening or trusting a website",
      "items": [
        "Consider the context: were you expecting the link, and does the message or task make sense?",
        "Inspect the complete domain rather than relying on the page logo, search position or link preview.",
        "Reach important services through an official application, a trusted bookmark or an address independently confirmed through a reliable source.",
        "Check whether the page requests only information and permissions necessary for the task.",
        "Respect browser warnings and avoid unexpected downloads, extensions, pop-ups and redirects.",
        "For financial, government, employment or investment services, verify the organisation and relevant authorisation through appropriate official sources.",
        "If the destination or request remains uncertain, stop and use a separate verified contact route."
      ]
    },
    {
      "type": "heading",
      "text": "Use the STOP, CHECK, VERIFY, DECIDE, REPORT routine"
    },
    {
      "type": "paragraph",
      "text": "The five-step routine turns safe browsing into a practical habit. It can be used by individuals, families, schools, community groups and organisations before sharing information, making payments or acting on online instructions."
    },
    {
      "type": "steps",
      "title": "The five checks",
      "items": [
        "STOP: Pause when a message or page creates urgency, promises an unusual reward or asks for sensitive information. Do not let a deadline prevent careful checking.",
        "CHECK: Inspect the full domain, sender context, redirects, browser warnings, downloads and requested permissions.",
        "VERIFY: Reach the organisation independently through an official application, known website, trusted document or confirmed contact route.",
        "DECIDE: Proceed only when the destination, purpose and information request make sense. If evidence is incomplete or inconsistent, do not proceed.",
        "REPORT: Preserve the message and relevant details, then report suspected fraud through the provider, platform or appropriate authority."
      ]
    },
    {
      "type": "heading",
      "text": "Keep your browser and device ready"
    },
    {
      "type": "bullet-list",
      "title": "Routine maintenance that supports safer browsing",
      "items": [
        "Install browser and operating-system updates through official update mechanisms.",
        "Use a reputable password manager and unique passwords for important accounts.",
        "Enable multi-factor authentication where available, especially for email, banking and administrator accounts.",
        "Review saved site permissions and revoke unnecessary camera, microphone, location and notification access.",
        "Remove browser extensions you do not recognise or no longer need; install extensions only from trusted sources after checking their publisher and permissions.",
        "Use built-in browser and device security protections; do not disable them to satisfy an unexpected website request.",
        "Sign out of accounts on shared devices and avoid saving passwords or payment details on computers you do not control.",
        "Keep recovery information and backup methods secure and separate from the device or account they protect."
      ]
    },
    {
      "type": "heading",
      "text": "Browse safely on shared and public devices"
    },
    {
      "type": "paragraph",
      "text": "A shared computer in a school, cybercafé, library or workplace may retain browser sessions, downloads, saved form entries or files after you leave. Avoid sensitive transactions on devices you do not control where possible. If you must use one, verify the address carefully, do not save credentials, sign out fully, close the session and remove locally downloaded sensitive files where authorised. Do not assume private browsing mode makes activity invisible to the device owner, network operator or websites."
    },
    {
      "type": "paragraph",
      "text": "On public Wi-Fi, confirm the network name with the venue and be cautious with unexpected sign-in portals. Avoid entering sensitive credentials into unfamiliar network pages. Use HTTPS and respect browser warnings, but remember that a secure connection does not prove the organisation is genuine. For high-risk work, follow your organisation's approved network and remote-access guidance."
    },
    {
      "type": "heading",
      "text": "Protect others by checking before forwarding"
    },
    {
      "type": "paragraph",
      "text": "A suspicious link can spread quickly through WhatsApp groups, community pages, workplace chats and social networks. Forwarding a message because it might be useful can expose many people to the same fraudulent form or fake offer. Before sharing a grant, job, investment, delivery or account notice, verify that the programme or service exists through its official channel. If you cannot confirm it, do not forward it as genuine. If warning others, avoid reposting a live malicious link; describe the risk and share a verified reporting route instead."
    },
    {
      "type": "scenario",
      "title": "A grant application link arrives in a community group",
      "setting": "A community organiser in Cross River receives a message about a new grant programme shared in a WhatsApp group.",
      "situation": "The link leads to a form using a familiar organisation's logo. It requests an identity number, bank details and an application processing fee, and claims that registration closes within a few hours.",
      "evidence": [
        "The message has been forwarded several times, but the original source is unclear.",
        "The domain is not published on the organisation's independently confirmed website.",
        "The form requests payment and sensitive personal information before the programme has been verified.",
        "The contact details belong to an unverified messaging account and the deadline creates pressure."
      ],
      "decision": "Should the organiser forward the form to community members so they do not miss the deadline?",
      "consequence": "Forwarding an unverified form could expose many people to identity theft, account compromise or financial loss. Familiar branding does not establish that the programme is genuine.",
      "response": "Do not forward the form or pay the fee. Contact the organisation through its independently verified website or official public channel, confirm whether the programme exists and report the suspicious link if it is an impersonation. Share information with the group only after verification."
    },
    {
      "type": "heading",
      "text": "Respond if you already interacted with a suspicious page"
    },
    {
      "type": "steps",
      "title": "Take action based on what happened",
      "items": [
        "If you only opened the page, close it and avoid further interaction, downloads or permission approvals.",
        "If you entered a password, reach the genuine service from a trusted device, change the exposed password and review active sessions and recovery methods.",
        "If you disclosed a one-time code or approved an unexpected login, contact the service provider immediately and secure the account.",
        "If you submitted card or banking details, contact your bank or payment provider promptly through an official channel.",
        "If you connected a wallet or approved a transaction, review activity through the wallet's trusted interface and seek reputable assistance; never disclose the recovery phrase.",
        "If you downloaded or installed a suspicious file, stop using the affected device for sensitive activity and seek trusted technical support. Deleting the file alone may not resolve the incident.",
        "Preserve the original message, URL, screenshots and relevant timestamps. Report the incident to the provider, platform or appropriate authority."
      ]
    },
    {
      "type": "heading",
      "text": "Make safe browsing a shared organisational practice"
    },
    {
      "type": "paragraph",
      "text": "Schools, community organisations and businesses can support safe browsing by maintaining approved bookmarks for important services, keeping browsers updated, limiting unnecessary permissions, providing a simple reporting route and teaching staff how to recognise suspicious requests. Administrators should use approved web filtering and endpoint protections where appropriate, while ensuring users know how to report false positives and genuine threats."
    },
    {
      "type": "paragraph",
      "text": "Measure the quality of the process rather than simply counting warnings. Useful indicators include how quickly suspicious links are reported, whether users verify payment or account-change requests independently, whether browser updates are applied and whether incidents lead to practical improvements. A good reporting culture encourages early questions rather than blaming people who raise concerns."
    },
    {
      "type": "professional-insight",
      "title": "A good browsing routine is measurable and repeatable",
      "body": "Security teams combine technical controls—browser updates, approved bookmarks, web filtering, endpoint protection and identity safeguards—with user reporting and incident procedures. They review patterns, improve training and measure risk reduction rather than rewarding users for clicking through warnings or treating every alert as a confirmed compromise."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Do not amplify an unverified link",
      "body": "Before forwarding a grant, job, investment, delivery or account notice, verify that it is genuine. A well-intentioned forward can expose friends, customers or community members to the same scam."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Stop. Check. Verify. Decide. Report.",
      "body": "Use the same routine before sharing information, making payments, signing in or downloading files. When evidence is uncertain, do not proceed."
    },
    {
      "type": "practical-action",
      "title": "Create your personal safe-browsing checklist",
      "items": ["Write down the official routes you use for your bank, primary email, government services and other important accounts. Confirm each address independently and save trusted bookmarks on your own device. Review browser updates and site permissions, then practise the five-step STOP, CHECK, VERIFY, DECIDE, REPORT routine using a harmless example. Do not open suspicious links or submit personal information during the exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M23-L06-Q01",
      "prompt": "A website or message pressures you to act urgently and provide sensitive information. What should you do first?",
      "options": [
        "Stop and pause before interacting",
        "Forward the message to everyone",
        "Enter your details to test the page",
        "Disable browser warnings"
      ],
      "correctOption": 0,
      "explanation": "Pausing interrupts the pressure tactic and gives you time to inspect the destination and verify the request independently."
    },
    {
      "id": "CT-A06-M23-L06-Q02",
      "prompt": "A grant form uses a familiar organisation's logo, but its domain has not been confirmed. What is the safest next step?",
      "options": [
        "Forward it immediately so others can apply",
        "Pay the processing fee before the deadline",
        "Verify the programme through the organisation's independently reached official channel",
        "Upload identity documents to see whether the form works"
      ],
      "correctOption": 2,
      "explanation": "Independent confirmation helps establish whether the programme exists and whether the form is genuinely operated by the organisation."
    },
    {
      "id": "CT-A06-M23-L06-Q03",
      "prompt": "You entered your password into a suspicious website. Which response best reduces the risk of account takeover?",
      "options": [
        "Assume closing the page is enough",
        "Wait to see whether another message arrives",
        "Share the password with a friend for safekeeping",
        "Secure the account through its genuine service, change the exposed password and review active sessions"
      ],
      "correctOption": 3,
      "explanation": "The password may already have been captured. Change it through the genuine service and check for unfamiliar sessions and recovery changes."
    },
    {
      "id": "CT-A06-M23-L06-Q04",
      "prompt": "Which sequence represents the five-step safe-browsing routine taught in this lesson?",
      "options": [
        "Click, Pay, Share, Trust, Forget",
        "Stop, Check, Verify, Decide, Report",
        "Search, Install, Disable, Enter, Forward",
        "Open, Ignore, Download, Approve, Close"
      ],
      "correctOption": 1,
      "explanation": "The sequence provides a repeatable process for pausing, checking evidence, confirming the source, making a safe decision and reporting concerns."
    }
  ]
}
};
