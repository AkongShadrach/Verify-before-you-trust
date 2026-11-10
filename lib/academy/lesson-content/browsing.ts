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
      "text": "Choose a familiar public website or service that you are authorised to visit. Read its complete domain, identify how you reached it and review the information and permissions it requests. Compare the address with an independently obtained official source. Do not submit personal details, download files or change security settings for this exercise."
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
      "text": "Visit a familiar public website that you are authorised to access. Open your browser's site-information panel and locate its connection or certificate information. Note the exact domain and whether the browser reports a secure connection. Then compare the domain with an independently obtained official source. Do not bypass warnings, install certificates or enter personal information for this exercise."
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
