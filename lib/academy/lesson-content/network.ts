import type { AcademyLessonContentRecord } from "./lesson-content";

export const NETWORK_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A06-M22-L01": {
    "lessonId": "CT-A06-M22-L01",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Every time a phone, computer, payment terminal or smart device connects to the internet, it communicates through a network. Network security protects those connections, the devices using them and the information moving between them. A secure network reduces exposure, but it cannot make every website, application or message trustworthy. Understanding how networks work helps you make safer decisions at home, at work and when using public connectivity."
      },
      {
        "type": "heading",
        "text": "What is a computer network?"
      },
      {
        "type": "paragraph",
        "text": "A network is a group of connected devices that communicate and share resources. Devices may connect through Ethernet cables, Wi-Fi, mobile networks or other communication technologies. A home network might include phones, laptops, televisions, printers and a router. A business network may include staff computers, servers, payment terminals, cameras, printers and guest access points. The internet is a vast interconnection of networks rather than one single computer system."
      },
      {
        "type": "paragraph",
        "text": "A router commonly directs traffic between a local network and another network, such as the internet. A wireless access point allows compatible devices to connect over Wi-Fi. A modem or other access technology connects a premises to an internet service provider. Some home devices combine these functions in one box. Understanding the equipment helps you identify where passwords, settings and security updates matter."
      },
      {
        "type": "heading",
        "text": "Understand the main network components"
      },
      {
        "type": "bullet-list",
        "title": "Common components and their roles",
        "items": [
          "Router: forwards traffic between networks and often provides local network services such as address assignment and basic firewall functions.",
          "Wireless access point: allows devices to join a network using Wi-Fi.",
          "Modem or access terminal: connects the premises to the provider's access network, depending on the technology.",
          "Switch: connects wired devices within a local network.",
          "Firewall: applies rules that permit or restrict network traffic between systems or network zones.",
          "Internet service provider: supplies connectivity and may manage or support customer equipment.",
          "Client device: a phone, laptop, server, printer or other endpoint that sends and receives network traffic."
        ]
      },
      {
        "type": "paragraph",
        "text": "A device can be connected to Wi-Fi without being connected to the wider internet. For example, a router may continue providing a local connection while the provider's external service is down. Similarly, a strong Wi-Fi signal only indicates a strong radio connection; it does not prove that the network is secure, that the internet is available or that a website is legitimate."
      },
      {
        "type": "heading",
        "text": "How information travels"
      },
      {
        "type": "paragraph",
        "text": "When you open a website or send a message, your device divides information into units of data and sends them through network equipment towards the intended service. Routers use addressing information to forward traffic. The destination service sends responses back through the network. Protocols define how devices identify one another, establish connections and exchange information. Examples include IP for addressing and routing, DNS for translating domain names into network addresses, and HTTPS for protecting many web connections."
      },
      {
        "type": "paragraph",
        "text": "Network traffic may cross equipment and infrastructure owned by different organisations. On an untrusted network, other parties may be able to observe some connection information or attempt to interfere with traffic, depending on the protocols and protections in use. Proper encryption, authentication, secure device configuration and careful browsing reduce risk. Encryption does not make a fraudulent destination trustworthy; it protects the connection to the destination you actually reached."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "A secure connection is not the same as a trustworthy destination",
        "body": "HTTPS can protect information exchanged with a website, but a scam website can also use HTTPS. Verify the domain and purpose of a service before entering passwords, payment details or personal information."
      },
      {
        "type": "heading",
        "text": "Understand network trust boundaries"
      },
      {
        "type": "paragraph",
        "text": "A trust boundary is a point where the level of control or confidence changes. Your personal home network, a visitor's phone, a public hotspot, a company server and the wider internet should not automatically be treated as equally trusted. If every device can communicate freely with every other device, a compromised or poorly secured endpoint may create paths to more sensitive systems."
      },
      {
        "type": "bullet-list",
        "title": "Examples of different trust zones",
        "items": [
          "Personal devices: phones and computers used by an individual or household.",
          "Guest network: internet access for visitors without access to private household or business devices.",
          "Business user network: managed staff devices with access limited to their work responsibilities.",
          "Server or administration network: systems that require stronger access controls and monitoring.",
          "Payment environment: point-of-sale equipment and services that handle payment information.",
          "Public network: connectivity provided in a shared place and managed by an organisation you may not know."
        ]
      },
      {
        "type": "paragraph",
        "text": "Separating networks by purpose can limit unnecessary access. A guest phone should not need to communicate with a business file server or payment terminal. A printer or camera should not automatically have access to administrator systems. Network separation may use guest Wi-Fi, VLANs, firewall rules or other controls, depending on the equipment and expertise available. Small organisations should ask their ISP or a qualified network professional to configure complex controls safely."
      },
      {
        "type": "heading",
        "text": "Common network security risks"
      },
      {
        "type": "bullet-list",
        "title": "Risks to recognise",
        "items": [
          "Weak or reused Wi-Fi passwords can allow unauthorised people to join a private network.",
          "Default router administrator credentials may allow someone to change network settings.",
          "Outdated router firmware can leave known security weaknesses unaddressed.",
          "Poorly configured guest access may expose private devices or business systems.",
          "Rogue or lookalike Wi-Fi hotspots may imitate a familiar network name.",
          "Unencrypted or poorly protected services may expose information in transit.",
          "Malicious devices or applications may attempt to scan, intercept or misuse network access.",
          "Misconfigured remote administration or unnecessary services may expose router management to the internet."
        ]
      },
      {
        "type": "paragraph",
        "text": "Not every network problem is an attack. Slow internet, dropped connections, high data use or a device failing to connect may result from provider outages, congestion, interference, damaged equipment or ordinary configuration errors. Treat unusual behaviour as a reason to investigate carefully. Do not accuse a neighbour, service provider or colleague based only on a weak signal or one unexplained symptom."
      },
      {
        "type": "heading",
        "text": "Secure the router and wireless network"
      },
      {
        "type": "steps",
        "title": "Build a basic network-security baseline",
        "items": [
          "Change the router's default administrator password to a unique, strong password and store it securely.",
          "Use WPA3 or WPA2-AES where supported; avoid obsolete security options such as WEP and open access for private networks.",
          "Set a strong Wi-Fi password that is different from the router administrator password.",
          "Install firmware updates through the manufacturer's or internet provider's official process.",
          "Change default network names if they reveal unnecessary personal or equipment details, but remember that hiding a network name is not a substitute for authentication.",
          "Disable remote administration and unused services unless there is a documented need and appropriate protection.",
          "Use a guest network for visitors and isolate sensitive business equipment where supported.",
          "Review connected devices and router security settings periodically.",
          "Replace equipment that no longer receives security updates when practical, using advice from the provider or a qualified technician."
        ]
      },
      {
        "type": "paragraph",
        "text": "Router menus and capabilities differ by model and provider. Do not install unofficial firmware or change advanced settings you do not understand on a network that supports work, payments or other critical services. Keep a record of approved configuration changes and know how to contact the provider if an update or setting causes a problem."
      },
      {
        "type": "heading",
        "text": "Protect devices connected to the network"
      },
      {
        "type": "paragraph",
        "text": "Network security depends on the devices that use the network too. Keep operating systems and applications updated, use strong screen locks, enable built-in firewalls where appropriate and install applications from trusted sources. Remove devices and accounts that are no longer needed. Do not share Wi-Fi credentials widely, and change them if they have been exposed or distributed beyond the intended group."
      },
      {
        "type": "paragraph",
        "text": "A network password is not a substitute for device authentication. Someone who joins a Wi-Fi network should not automatically be able to unlock your laptop or access your files. Use separate accounts, file permissions and device security controls. On business networks, give users only the access required for their work and avoid using administrator accounts for routine tasks."
      },
      {
        "type": "heading",
        "text": "Use public and shared networks carefully"
      },
      {
        "type": "paragraph",
        "text": "Public Wi-Fi is convenient in airports, hotels, cafés, schools, libraries and other shared locations. However, the network operator may be unfamiliar and other users may share the same infrastructure. A network name displayed on a sign or supplied by a staff member is a useful clue, but it does not by itself prove that the hotspot you select is genuine. Confirm the exact network name with the venue through a trusted method."
      },
      {
        "type": "steps",
        "title": "Safer public-network habits",
        "items": [
          "Confirm the correct network name with the venue rather than selecting a similar-looking name.",
          "Avoid sensitive transactions on a shared device or network when a trusted mobile connection is available.",
          "Use websites and applications that protect connections, and verify the domain before signing in.",
          "Do not ignore browser certificate or security warnings to force a connection.",
          "Turn off automatic connection to unknown Wi-Fi networks.",
          "Disable file sharing and unnecessary discovery features while using public networks.",
          "Forget the public network when you no longer need it, especially if you do not expect to use it again.",
          "Use a reputable VPN where appropriate, understanding that it shifts some trust to the VPN provider and does not make fraudulent websites safe."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A familiar network name can be copied",
        "body": "An attacker may create a hotspot with a name similar to a café, hotel or airport network. Confirm the correct network independently. Never assume that a network is genuine simply because its name looks familiar or it has a strong signal."
      },
      {
        "type": "heading",
        "text": "Recognise the limits of network protection"
      },
      {
        "type": "paragraph",
        "text": "A firewall, router password or VPN is only one layer of protection. A secure Wi-Fi network cannot prevent a user from entering credentials into a phishing page, installing a malicious application or approving a fraudulent payment. HTTPS does not verify the honesty of a business, and a VPN does not remove malware from a device. Continue using account security, software updates, website verification and safe payment practices."
      },
      {
        "type": "scenario",
        "title": "A small office network is left open",
        "setting": "A small business in Calabar installs a new wireless router for staff and customers.",
        "situation": "The owner leaves the router's default administrator password and uses one Wi-Fi password for staff computers, guest phones and the point-of-sale device. A visitor later reports seeing a printer and other business devices on the network.",
        "evidence": [
          "The router still uses default administration credentials.",
          "Guest and business devices share one network.",
          "The POS terminal handles sensitive transactions.",
          "The router has not been reviewed since installation."
        ],
        "decision": "Is changing only the Wi-Fi password enough to protect the business?",
        "consequence": "Changing the wireless password alone would not address default router administration credentials or the lack of separation between visitor devices and sensitive business systems.",
        "response": "Change default administrator credentials, update router firmware, use strong Wi-Fi encryption and a separate guest network, and isolate payment equipment from visitor devices where supported. Ask the ISP or a qualified technician for help with secure configuration."
      },
      {
        "type": "heading",
        "text": "Respond to a suspected network security problem"
      },
      {
        "type": "paragraph",
        "text": "If you suspect that an unknown person has access to your home or business network, avoid retaliatory actions or unauthorised attempts to investigate other devices. From a trusted device, review the router's connected-device list and security alerts if you are authorised to do so. Change exposed Wi-Fi and administrator credentials, update equipment through official channels and contact your ISP or IT support if the issue persists. If business systems or payment equipment may be affected, follow the organisation's incident-reporting process."
      },
      {
        "type": "steps",
        "title": "A safe first-response checklist",
        "items": [
          "Record what you observed, when it happened and which devices or services were affected.",
          "Check whether the provider has reported an outage or maintenance issue.",
          "Use the router's official administration interface only if you are authorised and know how to access it safely.",
          "Review connected devices and remove access you can confidently identify as unauthorised.",
          "Change exposed credentials and apply official firmware updates.",
          "Disconnect a device from the network if there is a credible immediate risk and doing so will not disrupt critical safety or business operations.",
          "Contact the ISP, qualified technician or authorised security team for further assessment.",
          "Preserve relevant alerts and configuration records; do not run unapproved scans or attempt to access other people's devices."
        ]
      },
      {
        "type": "professional-insight",
        "title": "A network is a shared trust boundary",
        "body": "Security practitioners map assets, trust zones, data flows, authentication and administrative interfaces. They reduce unnecessary paths between guest, user, server and payment environments, maintain supported configurations and monitor authorised changes to network access."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Secure the connection and the devices using it",
        "body": "Understand your network, protect router administration, use current encryption, separate guest access, update connected devices and continue verifying websites and services after connecting."
      },
      {
        "type": "practical-action",
        "title": "Map and review one network you use",
        "items": ["Choose a home, school or workplace network you are authorised to review. Identify its router or access point, administrator contact, connected device groups, guest access method and update process. Note one improvement you can safely make or ask the network owner to implement. Do not attempt to access devices or settings without permission."]
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M22-L01-Q01",
        "prompt": "What is the main goal of network security?",
        "options": [
          "Protect network connections, devices and information",
          "Increase screen brightness",
          "Make every website genuine",
          "Replace account passwords"
        ],
        "correctOption": 0,
        "explanation": "Network security protects the infrastructure and traffic connecting devices and services, but it does not guarantee that every destination is trustworthy."
      },
      {
        "id": "CT-A06-M22-L01-Q02",
        "prompt": "Why should a business separate guest Wi-Fi from its POS equipment?",
        "options": [
          "To reduce unnecessary access from visitor devices to sensitive systems",
          "To make guests pay more",
          "To hide the router's name",
          "To prevent software updates"
        ],
        "correctOption": 0,
        "explanation": "Network separation limits the paths available from less-trusted devices to important business assets such as payment equipment."
      },
      {
        "id": "CT-A06-M22-L01-Q03",
        "prompt": "Which router action is a sensible first step?",
        "options": [
          "Keep the default administrator password",
          "Change default credentials and install official firmware updates",
          "Enable every remote service",
          "Share the admin password publicly"
        ],
        "correctOption": 1,
        "explanation": "Changing default credentials and applying trusted updates are foundational router security controls."
      },
      {
        "id": "CT-A06-M22-L01-Q04",
        "prompt": "Does joining a familiar Wi-Fi network prove that every website is safe?",
        "options": [
          "Yes",
          "No; website and service verification are still necessary",
          "Only when the signal is strong",
          "Yes, if the network has a logo"
        ],
        "correctOption": 1,
        "explanation": "Network access does not prove the legitimacy of websites or services. Continue verifying domains and requests."
      }
    ]
  },
  "CT-A06-M22-L02": {
    "lessonId": "CT-A06-M22-L02",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Public Wi-Fi makes it easy to connect in cafés, hotels, airports, schools, libraries and other shared places. The convenience comes with a different trust relationship: you may not control the router, know who else is connected or understand how the network is configured. Public Wi-Fi is not automatically dangerous, but it deserves careful use. Learn how to verify the hotspot, protect your device and avoid exposing important accounts or information."
      },
      {
        "type": "heading",
        "text": "What makes public Wi-Fi different?"
      },
      {
        "type": "paragraph",
        "text": "A public or guest Wi-Fi network is provided for use by visitors or people who do not administer the underlying network. It may be operated by a café, hotel, airport, school, event organiser, telecom provider or another organisation. Users share wireless infrastructure, and the operator may apply access rules, registration pages, usage limits or monitoring consistent with its policies and applicable law."
      },
      {
        "type": "paragraph",
        "text": "The word public does not mean that every person on the network can automatically read every other person's traffic. Modern Wi-Fi security and encrypted application connections provide important protections. However, a shared network can still expose users to lookalike hotspots, misconfiguration, insecure services, malicious captive portals, device discovery and social engineering. Your own device settings and browsing choices also matter."
      },
      {
        "type": "heading",
        "text": "Recognise the risks without exaggerating them"
      },
      {
        "type": "bullet-list",
        "title": "Risks to consider on public Wi-Fi",
        "items": [
          "Lookalike hotspots: an attacker may create a network name similar to the venue's legitimate Wi-Fi.",
          "Rogue access points: an unauthorised access point may be placed where visitors expect to find a genuine service.",
          "Weak or open network configuration: some hotspots may not protect the wireless link adequately.",
          "Captive-portal deception: a fake sign-in page may ask for email, social-media or payment credentials unrelated to legitimate access.",
          "Unnecessary device sharing: file sharing, discovery or remote-access services may expose information or services on your device.",
          "Insecure applications or websites: data may be at risk if an application uses weak protection or a user ignores security warnings.",
          "Shoulder surfing and physical observation: people nearby may see passwords, messages, payment details or verification codes on your screen."
        ]
      },
      {
        "type": "paragraph",
        "text": "A hotspot operator may be able to observe some connection metadata, such as the devices connecting, timing, data volume or domain-related information, depending on the network and protocols. Proper HTTPS encryption protects the contents of many web sessions in transit, but does not hide every detail or protect information entered into a fraudulent website. Do not assume that encryption makes every activity private from every party."
      },
      {
        "type": "heading",
        "text": "Verify the hotspot before connecting"
      },
      {
        "type": "steps",
        "title": "Confirm that the network is genuine",
        "items": [
          "Ask venue staff for the exact Wi-Fi network name and any official access instructions.",
          "Check the spelling carefully; names with extra words, altered characters or unusual punctuation may be imitations.",
          "Do not rely on a network name alone. A name can be copied by another access point.",
          "Use information displayed through an official venue channel or confirmed directly with staff.",
          "Be cautious if the connection page requests unrelated passwords, one-time codes or sensitive identity information.",
          "If the venue cannot confirm the network, use a trusted mobile-data connection instead."
        ]
      },
      {
        "type": "paragraph",
        "text": "A captive portal is a web page that may appear before a hotspot grants internet access. A legitimate portal might request acceptance of terms, a room number, a ticket code or a limited registration detail. The exact process depends on the venue. A request for your email password, bank PIN, wallet recovery phrase or one-time authentication code is not a normal requirement for basic Wi-Fi access. Stop if a portal asks for credentials that do not make sense."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Beware of lookalike Wi-Fi names",
        "body": "A hotspot named after a familiar café, airport or hotel is not automatically operated by that venue. Confirm the exact network independently. Do not choose a network simply because it has the strongest signal or appears first in the list."
      },
      {
        "type": "heading",
        "text": "Protect your device before joining"
      },
      {
        "type": "steps",
        "title": "Prepare your phone or computer",
        "items": [
          "Install operating-system and application updates through official settings.",
          "Keep a strong screen lock enabled and lock the device when you leave it unattended.",
          "Turn off automatic connection to unknown or previously used public networks.",
          "Disable file sharing, network discovery and unnecessary remote-access services while on a shared network.",
          "Use the device firewall and built-in security protections where supported.",
          "Keep Bluetooth and other discovery features off when you do not need them.",
          "Remove old public networks from the saved list when they are no longer needed.",
          "Avoid installing a certificate, profile, application or configuration tool supplied by an unknown hotspot operator."
        ]
      },
      {
        "type": "paragraph",
        "text": "The names and locations of these settings vary by operating system and device version. Use the manufacturer's official guidance. Do not disable security protections simply because a public network's sign-in page tells you to. If a venue requires unusual configuration changes, verify the request through an independent official channel before proceeding."
      },
      {
        "type": "heading",
        "text": "Choose the right activities for a public connection"
      },
      {
        "type": "paragraph",
        "text": "For routine browsing, reading public information or checking non-sensitive content, a verified public hotspot may be reasonable. For banking, business administration, cryptocurrency management, confidential work or account recovery, prefer a trusted mobile-data connection or a network you control. If you must use public Wi-Fi for an important task, use a trusted device, verify the service address, use the official application or website and ensure the account has strong authentication."
      },
      {
        "type": "bullet-list",
        "title": "Activities that deserve extra caution",
        "items": [
          "Signing in to primary email or password-manager accounts.",
          "Accessing banking, payment or mobile-money services.",
          "Managing cryptocurrency wallets, exchange accounts or recovery settings.",
          "Uploading identity documents, private photographs or confidential work files.",
          "Approving account recovery or high-impact security changes.",
          "Accessing administrator consoles, business systems or sensitive customer records."
        ]
      },
      {
        "type": "heading",
        "text": "Understand HTTPS and VPN protection"
      },
      {
        "type": "paragraph",
        "text": "HTTPS helps encrypt information exchanged between your browser or application and the service you actually reached. Check that the domain is correct and that the browser does not show a certificate or security warning. A padlock or secure-connection indicator does not certify that a business is honest; phishing websites can also use HTTPS. Always verify the spelling and identity of the destination before entering information."
      },
      {
        "type": "paragraph",
        "text": "A reputable VPN can create an encrypted tunnel between your device and a VPN provider, which may reduce exposure to some local-network observation. It changes whom you trust: the VPN provider can see certain connection information and may have access to traffic metadata. A VPN does not prevent phishing, malicious downloads, unsafe applications, weak passwords or fraudulent payment requests. Avoid unknown free VPN applications that request excessive permissions or make unrealistic privacy promises."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Encryption helps protect the connection, not the decision",
        "body": "HTTPS and a reputable VPN can protect data in transit in different ways. Neither proves that a website, hotspot operator, application or payment request is legitimate."
      },
      {
        "type": "heading",
        "text": "Avoid unsafe captive-portal and login behaviour"
      },
      {
        "type": "paragraph",
        "text": "Some public hotspots ask visitors to accept terms, enter a room number or use a temporary access code. Treat the portal as a separate website that needs verification. Do not enter your main email password simply because a portal offers social sign-in, and do not reuse a banking or work password to obtain internet access. If a service offers an official guest registration method, use only the information reasonably required and review what you are agreeing to."
      },
      {
        "type": "paragraph",
        "text": "If the portal redirects to an unfamiliar domain, asks you to install an unknown application or requests a one-time code sent for another service, stop. Disconnect and ask venue staff to confirm the approved access process. Do not approve an authentication prompt that you did not initiate."
      },
      {
        "type": "heading",
        "text": "After using public Wi-Fi"
      },
      {
        "type": "steps",
        "title": "Close the connection safely",
        "items": [
          "Disconnect from the hotspot when you no longer need it.",
          "Turn off automatic connection to the network if you do not need to use it again.",
          "Forget the network if you do not trust it or do not expect to return.",
          "Close sensitive application sessions and sign out where appropriate, especially on a shared device.",
          "Check that no unexpected configuration profile, certificate or application was installed.",
          "Review important account activity if you entered credentials or approved a sign-in while connected.",
          "Report suspicious captive portals or network names to the venue through an independently verified channel."
        ]
      },
      {
        "type": "paragraph",
        "text": "Disconnecting from Wi-Fi does not automatically sign you out of websites or revoke sessions. If you used a sensitive account and suspect the network or portal was fraudulent, use a trusted connection to change exposed credentials, revoke unfamiliar sessions and review account activity."
      },
      {
        "type": "scenario",
        "title": "The two airport hotspots",
        "setting": "A traveller at an airport in Lagos sees two wireless networks with nearly identical names. One is confirmed by airport staff; the other has a stronger signal and opens a page asking for an email password and a one-time code.",
        "situation": "The traveller is in a hurry to send a work document and considers using the stronger network because it appears easier to connect.",
        "evidence": [
          "The venue has independently confirmed only one network name.",
          "The second hotspot uses a similar but different name.",
          "Its portal asks for an email password and a one-time code.",
          "The traveller can use mobile data if the hotspot cannot be verified."
        ],
        "decision": "Should the traveller use the stronger hotspot or choose a verified connection?",
        "consequence": "The lookalike hotspot may be designed to collect credentials. Entering the email password and code could expose the traveller's primary account and other services that depend on it.",
        "response": "Do not join the unverified hotspot or enter the requested credentials. Use the network confirmed by airport staff or mobile data. If credentials were already entered, use a trusted connection to change the password, revoke sessions and review account activity."
      },
      {
        "type": "heading",
        "text": "Respond to suspected public Wi-Fi exposure"
      },
      {
        "type": "steps",
        "title": "Take measured action",
        "items": [
          "Disconnect from the suspicious hotspot and do not revisit its portal.",
          "From a trusted connection, identify whether you entered a password, one-time code, payment detail or personal information.",
          "Change exposed credentials through the official service and revoke sessions you do not recognise.",
          "Review recent account activity, recovery details and financial transactions.",
          "Contact the bank, service provider or workplace security team if sensitive information or business access may be exposed.",
          "Preserve suspicious portal addresses, screenshots and alerts without publishing private account details.",
          "Report the hotspot to the venue or appropriate provider through a verified channel."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Public Wi-Fi risk is a combination of network and endpoint controls",
        "body": "Security practitioners assess the hotspot's authentication, encryption, segmentation, captive portal, DNS behaviour and client isolation alongside endpoint configuration and application protections. Users should not attempt unauthorised network testing; report concerns to the network owner or authorised security team."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the hotspot before trusting the connection",
        "body": "Confirm the network independently, protect your device, avoid unnecessary sensitive activity, verify websites and sign out of important sessions. If a hotspot asks for credentials that do not belong to its access process, stop."
      },
      {
        "type": "practical-action",
        "title": "Review your public Wi-Fi settings",
        "items": ["On a device you own, review saved Wi-Fi networks and automatic-connection settings. Remove networks you no longer trust, turn off unnecessary sharing and identify a safer alternative for banking or sensitive work when you are away from home."]
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M22-L02-Q01",
        "prompt": "What is the safest way to confirm a public Wi-Fi network is genuine?",
        "options": [
          "Choose the network with the strongest signal",
          "Select the first network in the list",
          "Confirm the exact network name through an independently verified venue channel",
          "Trust any network that uses the venue's logo"
        ],
        "correctOption": 2,
        "explanation": "Network names and logos can be copied. Confirm the exact network with venue staff or an official channel before connecting."
      },
      {
        "id": "CT-A06-M22-L02-Q02",
        "prompt": "A public Wi-Fi sign-in page asks for your email password and a one-time code sent for your email account. What should you do?",
        "options": [
          "Provide both details so the connection works",
          "Stop and verify the access process with the venue through an independent channel",
          "Use your banking PIN instead",
          "Approve the request because the page has a padlock"
        ],
        "correctOption": 1,
        "explanation": "A hotspot should not need your primary email password or its authentication code for ordinary guest access. Stop and verify the portal."
      },
      {
        "id": "CT-A06-M22-L02-Q03",
        "prompt": "What does a VPN NOT guarantee when using public Wi-Fi?",
        "options": [
          "It may encrypt a tunnel between your device and the VPN provider",
          "It changes which provider you trust with some connection information",
          "It prevents every phishing website, malicious application and fraudulent payment request",
          "It may reduce some exposure to local-network observation"
        ],
        "correctOption": 2,
        "explanation": "A VPN is not protection against phishing, malware, unsafe applications or dishonest services. Continue verifying websites and requests."
      },
      {
        "id": "CT-A06-M22-L02-Q04",
        "prompt": "You entered your email password into a suspicious public Wi-Fi portal. What is the best response?",
        "options": [
          "Disconnect and use a trusted connection to change the exposed password, revoke unfamiliar sessions and review account activity",
          "Assume the portal cannot have stored the password",
          "Send the password to venue staff to investigate",
          "Keep using the hotspot until the connection expires"
        ],
        "correctOption": 0,
        "explanation": "Treat the credential as exposed. Secure the account through its official service from a trusted connection and check for unauthorised access."
      }
    ]
  },
  "CT-A06-M22-L03": {
    "lessonId": "CT-A06-M22-L03",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "An insecure network can give an attacker opportunities to impersonate a trusted connection, observe exposed information, interfere with traffic or direct a user towards a deceptive service. These attacks do not all work in the same way: some target the wireless connection, some exploit weak network configuration, and others rely on users trusting a false sign-in page. This lesson explains the main patterns, the warning signs they may leave behind and the safe actions individuals and organisations can take."
    },
    {
      "type": "heading",
      "text": "Understand the attacker's position"
    },
    {
      "type": "paragraph",
      "text": "Network attacks are easier to understand when you ask where the attacker is positioned and what they can influence. An attacker may operate a nearby unauthorised hotspot, control a compromised router, use access to an insecure local network or simply send a victim to a malicious website. Being connected to the same Wi-Fi does not automatically mean an attacker can read all your information. The outcome depends on encryption, authentication, device configuration, application security and the attacker's actual access."
    },
    {
      "type": "bullet-list",
      "title": "Questions that help assess a network threat",
      "items": [
        "Who controls the access point, router or network service?",
        "Can the attacker influence the connection or only imitate its name?",
        "Is the information protected by properly validated encryption?",
        "Is a user being asked to install software, accept a certificate or disclose credentials?",
        "What evidence is available, and who is authorised to investigate?"
      ]
    },
    {
      "type": "heading",
      "text": "Rogue access points and evil-twin hotspots"
    },
    {
      "type": "paragraph",
      "text": "A rogue access point is an unauthorised wireless access point connected to or operating near a network. It may be installed by an insider without approval, or operated by an outsider. An evil twin is a deceptive hotspot configured to imitate a legitimate Wi-Fi network. It may use a familiar network name, similar branding or a convincing sign-in page to attract users. A matching network name is not proof that two access points are operated by the same organisation."
    },
    {
      "type": "paragraph",
      "text": "If a device automatically joins an imitation hotspot, the attacker may be able to present deceptive pages, observe certain connection details or attempt to interfere with traffic that lacks adequate protection. Modern HTTPS protects the contents of properly validated web sessions against many forms of interception, but it does not make a fake portal legitimate. Users should not ignore certificate warnings or install unknown certificates just because a hotspot requests them."
    },
    {
      "type": "heading",
      "text": "Traffic interception and man-in-the-middle risks"
    },
    {
      "type": "paragraph",
      "text": "Traffic interception describes attempts to observe communications as they travel between a device and a service. A man-in-the-middle attack occurs when an attacker positions themselves between communicating parties and attempts to relay, observe or alter information. The risk is greater when protocols are unencrypted, authentication is weak, a device trusts a malicious certificate, or a user is tricked into communicating with an impostor service."
    },
    {
      "type": "paragraph",
      "text": "Do not assume that every person sharing a Wi-Fi network can read passwords or messages. Properly implemented HTTPS and other end-to-end protections significantly limit what an ordinary network observer can see. However, network operators may still see some metadata, such as connection timing and destination information, and poorly protected applications or services can expose more. Users should keep applications updated, use trusted services and treat unexpected security prompts as a reason to stop."
    },
    {
      "type": "callout",
      "tone": "principle",
      "title": "Encryption protects a connection, not your judgement",
      "body": "A secure encrypted session can still connect you to a fraudulent website. Verify the domain, the requested action and the legitimacy of the service before sharing information."
    },
    {
      "type": "heading",
      "text": "DNS manipulation and misleading destinations"
    },
    {
      "type": "paragraph",
      "text": "The Domain Name System (DNS) helps translate names such as a website domain into the network records needed to reach a service. DNS manipulation occurs when this resolution process is altered or misleading information is supplied. A user may be directed to an unintended destination even after entering a familiar-looking name. Causes can include compromised router settings, malicious software, unauthorised changes to DNS settings or interference with a network's name-resolution process."
    },
    {
      "type": "paragraph",
      "text": "A suspicious redirect or unexpected website is not by itself proof of DNS manipulation. Advertising redirects, mistyped addresses, browser extensions, captive portals and ordinary service errors can produce confusing behaviour too. Avoid entering credentials when the destination looks wrong. Use a trusted device and connection to verify the official address, and ask the network administrator or service provider to investigate persistent problems."
    },
    {
      "type": "heading",
      "text": "ARP spoofing and local network deception"
    },
    {
      "type": "paragraph",
      "text": "On many local networks, Address Resolution Protocol (ARP) helps devices associate local network addresses with hardware addresses. ARP spoofing or poisoning involves sending misleading local network information so that devices may associate an address with the wrong hardware destination. In some environments, this can help an attacker position themselves to observe or interfere with traffic. The technique is relevant mainly within a local network segment and does not mean that every Wi-Fi user can automatically intercept every other user's communications."
    },
    {
      "type": "paragraph",
      "text": "Defences depend on the environment and may include secure network design, client isolation on guest Wi-Fi, managed switches with appropriate protections, endpoint safeguards and monitoring by authorised administrators. Ordinary users should not attempt to reproduce the attack on a live network. Report unexpected security alerts or suspected interception through the approved support channel."
    },
    {
      "type": "heading",
      "text": "Weak services, exposed administration and network scanning"
    },
    {
      "type": "paragraph",
      "text": "Devices and routers may expose services for administration, file sharing, remote access or device discovery. Services that are unnecessary, outdated or poorly protected can increase the network's attack surface. An attacker who can reach an exposed service may attempt to exploit a known weakness or guess weak credentials. Remote administration exposed directly to the internet is particularly sensitive and should be disabled unless there is a justified, securely managed requirement."
    },
    {
      "type": "paragraph",
      "text": "Network scanning is a method administrators and security professionals may use, with permission, to identify reachable devices and services. The same activity can be used for reconnaissance by an attacker. A scan result is not proof that a device has been compromised, and an unfamiliar device name is not enough to identify its owner. Testing must have explicit authorisation, a defined scope and safeguards to avoid disrupting systems."
    },
    {
      "type": "bullet-list",
      "title": "Configuration weaknesses worth addressing",
      "items": [
        "Default or shared router administrator passwords.",
        "Outdated router firmware, operating systems or network services.",
        "Unnecessary remote administration and open management interfaces.",
        "Guest devices that can reach staff computers, servers or payment equipment.",
        "Unprotected file sharing or services that no longer have a business purpose.",
        "Weak authentication or missing access restrictions on network equipment."
      ]
    },
    {
      "type": "heading",
      "text": "Credential harvesting through network deception"
    },
    {
      "type": "paragraph",
      "text": "Some network attacks focus less on technical interception and more on persuading a user to disclose information. A fake captive portal may claim that a user must sign in with an email, banking or workplace password before accessing Wi-Fi. A fraudulent support page may ask for a one-time code, recovery phrase or payment. These requests are not legitimate simply because they appear after connecting to a hotspot."
    },
    {
      "type": "steps",
      "title": "Respond to an unexpected network sign-in page",
      "items": [
        "Stop before entering any password, one-time code, recovery phrase or payment information.",
        "Check the full domain and whether the venue or organisation actually uses that sign-in process.",
        "Confirm the instructions with staff or an administrator through a separate, trusted channel.",
        "Do not install certificates, configuration profiles or applications supplied by an unverified portal.",
        "Disconnect and report the page if its identity or purpose cannot be confirmed.",
        "If credentials were entered, report the exposure promptly and change them from a trusted device; revoke active sessions where available."
      ]
    },
    {
      "type": "heading",
      "text": "Recognise signs without jumping to conclusions"
    },
    {
      "type": "paragraph",
      "text": "Possible warning signs include a new hotspot imitating a known network, a portal requesting unrelated credentials, repeated certificate warnings, unexpected DNS or proxy settings, or a router configuration change that nobody authorised. These observations justify caution and investigation, but they do not independently establish who is responsible or which attack technique occurred. Provider outages, misconfiguration, captive portals and device faults can produce similar symptoms."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Do not investigate by attacking back",
      "body": "Do not intercept another person's traffic, try passwords on a router, scan devices or access network equipment without explicit permission. Preserve what you observed and report it to the network owner or authorised security team."
    },
    {
      "type": "scenario",
      "title": "A lookalike hotspot targets a business",
      "setting": "A small accounting and POS services office in Port Harcourt provides guest Wi-Fi for visitors.",
      "situation": "An employee sees two networks with nearly identical names. The newly visible network opens a portal requesting the employee's work email password and one-time verification code. A colleague says the signal is stronger on the new network and urges everyone to use it.",
      "evidence": [
        "The IT contact did not announce a new access point.",
        "The portal domain differs from the organisation's approved sign-in domain.",
        "The page asks for a work password and one-time code to provide guest internet.",
        "The stronger signal does not establish that the hotspot is genuine."
      ],
      "decision": "What is the safest response before anyone signs in?",
      "consequence": "Entering credentials and a one-time code could allow an impostor to capture authentication information or attempt account access.",
      "response": "Do not use the suspicious hotspot or submit credentials. Confirm the approved network with the IT contact using a known channel, record the network name and portal address, and report the observation. If anyone entered details, notify the security contact immediately and secure the account from a trusted device."
    },
    {
      "type": "heading",
      "text": "A safe response and reporting process"
    },
    {
      "type": "steps",
      "title": "What individuals should do",
      "items": [
        "Disconnect from a network or portal that cannot be verified.",
        "Switch to a trusted mobile connection or wait until a trusted network is available for sensitive activity.",
        "Do not bypass browser warnings or approve unexpected certificate and profile installation requests.",
        "Record the time, network name, displayed domain, warning text and affected device without collecting other users' private traffic.",
        "Notify the venue, network owner, ISP or authorised IT/security contact through a verified channel.",
        "If account information may have been exposed, use a trusted device to change the affected password, revoke sessions and review MFA and recovery settings.",
        "Preserve relevant screenshots and alerts securely, following workplace evidence-handling rules."
      ]
    },
    {
      "type": "paragraph",
      "text": "Organisations should investigate using authorised records such as access-point inventories, router configuration history, DNS logs, endpoint alerts and approved network monitoring. They should establish what changed, which users or assets may be affected and whether sensitive services were reachable. Findings should distinguish observed facts from hypotheses. Escalate suspected exposure of payment systems, regulated information or business accounts according to the organisation's incident-response process."
    },
    {
      "type": "professional-insight",
      "title": "Think in terms of attack surface and evidence",
      "body": "A security analyst maps the network path, identifies trust boundaries and checks which controls protect each stage: wireless authentication, device configuration, name resolution, transport encryption, service authentication and access permissions. Analysts correlate multiple authorised data sources before attributing activity to a technique or actor. Good reporting records evidence, scope, time and uncertainty rather than presenting suspicion as fact."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Recognise the pattern, verify independently and report safely",
      "body": "A copied network name, deceptive portal, unexpected redirect or exposed service deserves attention. Stop risky activity, use a trusted channel to verify, preserve observations and let authorised personnel investigate."
    },
    {
      "type": "practical-action",
      "title": "Review a network you are authorised to use",
      "items": ["Choose a home, school or workplace network you are permitted to review. Ask its owner or administrator how legitimate access points are identified, whether guest devices are isolated, who manages router updates and where suspicious network activity should be reported. Record one improvement for the responsible administrator. Do not scan, intercept or access devices or settings without explicit authorisation."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M22-L03-Q01",
      "prompt": "What best describes an evil-twin hotspot?",
      "options": [
        "An unauthorised hotspot that imitates a legitimate Wi-Fi network",
        "A router that supports two frequency bands",
        "A normal guest network with a password",
        "A device that automatically updates firmware"
      ],
      "correctOption": 0,
      "explanation": "An evil twin imitates a trusted network name or appearance to attract connections; users should confirm the genuine network independently."
    },
    {
      "id": "CT-A06-M22-L03-Q02",
      "prompt": "A public Wi-Fi portal unexpectedly asks for your work password and one-time code. What should you do?",
      "options": [
        "Enter them because the portal appeared after connecting",
        "Use the same password but omit the one-time code",
        "Stop, disconnect and verify the process through a trusted channel",
        "Ask another visitor to enter their credentials first"
      ],
      "correctOption": 2,
      "explanation": "Unexpected credential requests may be credential harvesting. Verify the network and portal independently and never disclose one-time codes to an untrusted page."
    },
    {
      "id": "CT-A06-M22-L03-Q03",
      "prompt": "What is the purpose of DNS manipulation?",
      "options": [
        "To increase a router's wireless range",
        "To alter name-resolution information so a device may reach an unintended destination",
        "To encrypt every file stored on a phone",
        "To identify a device's physical owner"
      ],
      "correctOption": 1,
      "explanation": "DNS helps resolve domain names to network records. Manipulated responses or settings can misdirect a user, so unexpected destinations should be independently verified."
    },
    {
      "id": "CT-A06-M22-L03-Q04",
      "prompt": "You suspect a nearby network is intercepting traffic. Which response is appropriate?",
      "options": [
        "Capture other users' traffic to confirm the suspicion",
        "Try default passwords on the router",
        "Scan every device connected to the hotspot",
        "Record observations and report them to the authorised network owner or security team"
      ],
      "correctOption": 3,
      "explanation": "Investigation must be authorised. Preserve relevant observations and allow the network owner or security team to use approved monitoring and evidence."
    }
  ]
},
  "CT-A06-M22-L04": {
    "lessonId": "CT-A06-M22-L04",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "A secure connection helps protect information as it travels between your device and an online service. It can reduce the risk of eavesdropping, tampering and impersonation, but it cannot make every website, message or business trustworthy. To use the internet safely, understand what HTTPS, TLS, certificates, encryption and VPNs actually do—and what they do not do."
    },
    {
      "type": "heading",
      "text": "What does a secure connection protect?"
    },
    {
      "type": "paragraph",
      "text": "When you sign in, send a message or make a payment, information travels between your device and a service. Without suitable protection, information may be exposed or altered while moving across networks. A secure connection uses cryptographic protections to help keep data confidential, detect unauthorised changes and authenticate the service endpoint. These protections are strongest when the device, application, network and service are correctly configured."
    },
    {
      "type": "bullet-list",
      "title": "Three important security goals",
      "items": [
        "Confidentiality: prevents unauthorised parties from reading protected information in transit.",
        "Integrity: helps detect unauthorised changes to information exchanged between endpoints.",
        "Authentication: helps a device establish that it is communicating with the intended service or domain."
      ]
    },
    {
      "type": "heading",
      "text": "Understand HTTPS and TLS"
    },
    {
      "type": "paragraph",
      "text": "HTTPS is the secure form of HTTP used by websites. It uses Transport Layer Security (TLS) to protect communication between a browser or application and a server. During connection setup, the parties negotiate security settings and establish cryptographic keys. Once the secure session is established, information exchanged in that session is encrypted and protected against many forms of tampering."
    },
    {
      "type": "paragraph",
      "text": "A browser's padlock or connection indicator generally means that the browser has established an encrypted connection and accepted the certificate for the domain it reached. It does not mean the website has been audited, that its owner is honest, that its products are safe or that the information on the page is accurate. A scammer can register a deceptive domain and obtain a valid certificate for it."
    },
    {
      "type": "callout",
      "tone": "principle",
      "title": "HTTPS protects the route to a domain—not the truth of its claims",
      "body": "A fraudulent investment, giveaway or login page can use HTTPS. Check the domain and independently verify the organisation and request before sharing information or money."
    },
    {
      "type": "heading",
      "text": "What certificates do"
    },
    {
      "type": "paragraph",
      "text": "A TLS certificate binds a public key to a domain name and is issued or validated through a certificate authority trusted by the browser or operating system. During the connection, the browser checks whether the certificate is appropriate for the requested domain and whether it is within its validity period and trusted under its rules. This process helps the browser detect certain forms of impersonation."
    },
    {
      "type": "paragraph",
      "text": "Certificates have limits. A valid certificate does not prove that the organisation is licensed, that a person contacting you works there, or that an offer is genuine. Some certificates are issued after limited checks of control over a domain. The domain itself may still be a lookalike, a newly created scam site or a compromised legitimate website."
    },
    {
      "type": "heading",
      "text": "Recognise certificate and browser warnings"
    },
    {
      "type": "paragraph",
      "text": "A browser may warn when a certificate is expired, does not match the domain, is not trusted or cannot be validated. Such warnings can result from a misconfigured website, an incorrect device clock, network interception, captive portals or other technical problems. The warning alone does not tell you which cause applies. It does mean the browser cannot confidently establish the expected secure connection."
    },
    {
      "type": "steps",
      "title": "What to do when a warning appears",
      "items": [
        "Do not enter passwords, payment details, identity information or recovery codes on the affected page.",
        "Check that the device date and time are correct, but do not dismiss the warning simply to continue.",
        "Close the page and reach the service through a known official bookmark or independently verified address.",
        "If the warning persists on a legitimate service, contact its support team using contact details obtained separately.",
        "On a workplace device, report the warning to IT or security support and follow their approved process.",
        "Never install an unknown certificate or configuration profile because a pop-up or stranger tells you to."
      ]
    },
    {
      "type": "heading",
      "text": "Understand encryption and its limits"
    },
    {
      "type": "paragraph",
      "text": "Encryption transforms readable information into ciphertext using cryptographic keys. In a properly protected HTTPS session, network observers generally cannot read the contents of the protected session or silently modify them without detection. However, they may still observe some metadata, such as that a device connected to a particular service, the timing of traffic and approximate data volume. The exact information visible depends on the protocols and network configuration."
    },
    {
      "type": "paragraph",
      "text": "Encryption also does not protect information after it reaches an endpoint that is compromised. Malware, malicious browser extensions, unsafe applications, weak account security or an attacker who has taken control of the account may expose information on the device or server. Use updated devices, trusted applications, strong authentication and careful account practices alongside secure connections."
    },
    {
      "type": "heading",
      "text": "Understand VPNs without overestimating them"
    },
    {
      "type": "paragraph",
      "text": "A virtual private network (VPN) creates an encrypted tunnel between your device and a VPN endpoint operated by an organisation or provider. This can help protect traffic on an untrusted local network and allow authorised users to reach private organisational resources. A VPN changes who can observe parts of your network path: the local network may see less about the traffic inside the tunnel, while the VPN provider can see certain connection information and may be able to observe destinations or unencrypted traffic beyond the tunnel."
    },
    {
      "type": "bullet-list",
      "title": "A VPN does not automatically",
      "items": [
        "Make a fraudulent website legitimate.",
        "Prevent phishing, social engineering or unsafe payment decisions.",
        "Remove malware or secure a compromised device.",
        "Guarantee complete anonymity or prevent all tracking.",
        "Protect data after it reaches an unsafe endpoint.",
        "Make an unknown free VPN provider trustworthy."
      ]
    },
    {
      "type": "paragraph",
      "text": "Choose a VPN only when there is a clear need. For work, use the organisation's approved service and configuration. For personal use, research the provider's reputation, privacy policy, security practices and business model. Avoid unknown applications that demand excessive permissions or promise impossible levels of anonymity."
    },
    {
      "type": "heading",
      "text": "Secure connections in mobile applications and other services"
    },
    {
      "type": "paragraph",
      "text": "Mobile applications, email services, messaging tools and payment applications may use encrypted connections without displaying a browser padlock. Download applications from trusted sources, keep them updated and use the official application or website. Be cautious when an application asks you to install a certificate, change a proxy or configure a new VPN to continue. Verify such instructions with the service provider or your organisation through a separate trusted channel."
    },
    {
      "type": "paragraph",
      "text": "Some services use end-to-end encryption, where message content is designed to be readable only by the communicating endpoints. This is different from ordinary transport encryption, which protects data between a client and a service. Understand the service's security model and backups: a protected connection does not necessarily mean that every stored copy, backup or recipient device is protected in the same way."
    },
    {
      "type": "heading",
      "text": "Check the destination as well as the connection"
    },
    {
      "type": "steps",
      "title": "A practical verification routine",
      "items": [
        "Read the complete domain name, not just the logo, page design or first words of a link.",
        "Watch for misspellings, extra words, misleading subdomains and unusual domain endings.",
        "Reach banking, email, government and payment services through saved official bookmarks or independently confirmed addresses.",
        "Check that the requested action makes sense; a Wi-Fi portal should not need your bank password or wallet recovery phrase.",
        "Treat unexpected redirects, certificate warnings and requests to install software as reasons to stop.",
        "Verify important payment, investment and identity requests through official channels separate from the message or page that introduced them."
      ]
    },
    {
      "type": "scenario",
      "title": "The padlock on a fake investment platform",
      "setting": "A resident in Cross River receives a social-media message advertising an investment platform.",
      "situation": "The website uses HTTPS and displays a padlock. It promises guaranteed daily returns, requests a NIN image and bank details, and urges visitors to deposit money before an advertised deadline.",
      "evidence": [
        "The sender is not known or independently verified.",
        "The domain has not been confirmed through an official regulator or company source.",
        "The promised returns are described as guaranteed.",
        "The padlock only indicates a protected connection to the domain; it does not verify the investment."
      ],
      "decision": "Should the person treat HTTPS as proof that the investment is safe?",
      "consequence": "The person could disclose sensitive identity and financial information or transfer money to a fraudulent operator over an encrypted connection.",
      "response": "Do not submit information or funds. Verify the organisation, its legal identity and any required authorisation through official independent sources. Check the exact domain and report suspicious promotion through appropriate channels."
    },
    {
      "type": "heading",
      "text": "Secure connections on public and shared networks"
    },
    {
      "type": "paragraph",
      "text": "When using public Wi-Fi, ensure the browser or application uses its normal secure connection and do not bypass warnings to reach a page. A VPN may provide an additional encrypted tunnel, but it is not a substitute for HTTPS, application security or destination verification. If you cannot verify a network or service, postpone sensitive activity or use a trusted mobile connection."
    },
    {
      "type": "paragraph",
      "text": "On a shared computer, do not save passwords, leave accounts signed in or assume that HTTPS protects information from someone who can access the device itself. Sign out, close private sessions and avoid entering sensitive information on devices you do not control. Connection security and endpoint security must work together."
    },
    {
      "type": "heading",
      "text": "What to do if you used an unsafe connection"
    },
    {
      "type": "steps",
      "title": "Respond proportionately",
      "items": [
        "Stop using the suspicious page or network and switch to a trusted connection.",
        "If you entered credentials, treat them as potentially exposed and change them through the service's official site or application from a trusted device.",
        "Revoke unfamiliar active sessions and review account recovery methods and MFA settings.",
        "Contact your bank or payment provider promptly if financial details or transactions may be affected.",
        "Preserve the suspicious URL, screenshots, warning text and relevant times without sharing sensitive information publicly.",
        "Report the incident to the network owner, service provider or authorised security team."
      ]
    },
    {
      "type": "professional-insight",
      "title": "Assess the whole connection chain",
      "body": "Security practitioners assess endpoint identity, certificate validation, TLS configuration, DNS resolution, proxy settings, device health and application behaviour together. A secure transport session is one control in a larger system. Analysts distinguish what the browser verified from what remains unknown about the organisation, content and endpoint."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Verify both the connection and the service",
      "body": "Use updated software, respect certificate warnings, understand VPN trust, inspect the full domain and independently validate important requests. Encryption is essential, but it is not a substitute for verification."
    },
    {
      "type": "practical-action",
      "title": "Inspect the security of a familiar service",
      "items": ["On a device you own or are authorised to use, open a familiar official website or service. Review the browser's connection information, confirm the domain independently and identify what HTTPS can establish—and what it cannot establish—about the organisation. Do not bypass warnings, install certificates or change security settings for this exercise."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M22-L04-Q01",
      "prompt": "What does HTTPS with TLS primarily help provide?",
      "options": [
        "Encrypted communication, integrity protection and authentication of the requested domain",
        "Proof that the organisation is honest and licensed",
        "A guarantee that the device has no malware",
        "Protection against every fraudulent payment"
      ],
      "correctOption": 0,
      "explanation": "HTTPS uses TLS to protect communication and help authenticate the domain reached. It does not certify the honesty or regulatory status of the organisation."
    },
    {
      "id": "CT-A06-M22-L04-Q02",
      "prompt": "A website has a valid certificate and a padlock, but promises guaranteed investment returns. What should you conclude?",
      "options": [
        "The investment is safe because the connection is encrypted",
        "The website is officially approved",
        "The connection is protected, but the offer and organisation still require independent verification",
        "The site cannot collect personal information"
      ],
      "correctOption": 2,
      "explanation": "A certificate helps authenticate a domain for a secure connection; it does not validate business claims, investment returns or regulatory approval."
    },
    {
      "id": "CT-A06-M22-L04-Q03",
      "prompt": "Which statement best describes a VPN?",
      "options": [
        "It makes every website trustworthy",
        "It creates an encrypted tunnel to a VPN endpoint, making the provider part of the trust model",
        "It removes malware from the device",
        "It guarantees complete anonymity from every party"
      ],
      "correctOption": 1,
      "explanation": "A VPN protects traffic between the device and its VPN endpoint, but users must consider the provider and remain alert to phishing and endpoint risks."
    },
    {
      "id": "CT-A06-M22-L04-Q04",
      "prompt": "Your browser displays an unexpected certificate warning on a banking website. What is the safest action?",
      "options": [
        "Ignore it because the bank is familiar",
        "Enter your password to test whether the page works",
        "Install a certificate from a pop-up message",
        "Stop, avoid entering sensitive information and verify through a trusted route"
      ],
      "correctOption": 3,
      "explanation": "A certificate warning means the browser cannot confidently validate the expected connection. Do not bypass it on a sensitive service; verify independently or contact support."
    }
  ]
},
  "CT-A06-M22-L05": {
  "lessonId": "CT-A06-M22-L05",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Shared networks are used in homes, schools, cafés, hotels, offices, libraries and community spaces. They make connectivity convenient, but a shared internet connection should not mean unrestricted access between every connected device. Safe use requires attention to the network itself, the settings on your device, the information you share and the accounts you access."
    },
    {
      "type": "heading",
      "text": "Understand what shared network means"
    },
    {
      "type": "paragraph",
      "text": "A shared network is one used by multiple people or devices, often with different owners and levels of trust. A home network may include family phones, smart televisions, visitors and work laptops. A school or office network may connect staff computers, printers, cameras, student devices and guest phones. A public hotspot may connect people who have no relationship with one another. The network operator, configuration and protections vary from place to place."
    },
    {
      "type": "paragraph",
      "text": "Being on the same Wi-Fi does not automatically allow everyone to read all traffic or open every device. Encryption, operating-system firewalls, authentication and network isolation can prevent many forms of access. However, exposed file shares, weak local passwords, outdated services and unsafe device settings may create opportunities for unauthorised access. Treat a network you do not control as untrusted unless its owner provides clear, verified guidance."
    },
    {
      "type": "heading",
      "text": "Choose the right network profile"
    },
    {
      "type": "paragraph",
      "text": "Many computers let you classify a network as private or public. The names and behaviour differ by operating system, but the general purpose is to apply different discovery and sharing defaults. A private profile may allow trusted devices to discover one another and share printers or files. A public profile is generally more restrictive and is appropriate for unfamiliar networks such as café or airport Wi-Fi."
    },
    {
      "type": "steps",
      "title": "Before using an unfamiliar network",
      "items": [
        "Select the public or untrusted profile where your device offers this setting.",
        "Keep the built-in firewall enabled; do not disable it to solve a connection problem without trusted technical guidance.",
        "Turn off network discovery and file, printer or media sharing unless there is a clear need.",
        "Disable automatic connection to unknown wireless networks.",
        "Confirm the network name with the venue or network owner through a trusted channel.",
        "Avoid saving a shared network password on devices that other people can access."
      ]
    },
    {
      "type": "heading",
      "text": "Control file and printer sharing"
    },
    {
      "type": "paragraph",
      "text": "File sharing allows people or devices to access selected folders over a network. Printer sharing and media discovery provide similar convenience. These features should be enabled only when needed, and permissions should identify who is allowed to use them. A folder shared with broad access may expose documents to more people than intended, particularly if the device joins a network with many unfamiliar users."
    },
    {
      "type": "paragraph",
      "text": "Do not assume that a folder is private because its name is difficult to guess. Use account-based access controls, limit permissions to the smallest appropriate group and remove shares when they are no longer required. Avoid sharing an entire drive when only one file or folder needs to be transferred. On a work or school device, follow the organisation's approved file-sharing process."
    },
    {
      "type": "heading",
      "text": "Protect sensitive information on shared networks"
    },
    {
      "type": "paragraph",
      "text": "Sensitive information includes identity documents, student records, customer details, financial records, passwords, health information and confidential business files. A public folder, open network share or device-to-device transfer is not an appropriate default location for such information. Use an approved service that supports authentication, access restrictions and appropriate retention controls. Confirm the recipient before sharing and remove access when the task is complete."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Convenience is not permission",
      "body": "Do not expose student, customer, colleague or family information to other network users simply because sharing is easier. Share only what is necessary, with the intended recipients and through an approved channel."
    },
    {
      "type": "heading",
      "text": "Use accounts and devices safely"
    },
    {
      "type": "paragraph",
      "text": "Use separate user accounts where practical, lock your screen when stepping away and avoid using administrator privileges for everyday tasks. A network password does not authenticate someone to your laptop or protect files after a person gains access to an unlocked device. Keep operating systems, browsers and applications updated, and use unique passwords and multi-factor authentication for important accounts."
    },
    {
      "type": "paragraph",
      "text": "Be cautious with shared computers. Do not save passwords in a browser on a public or borrowed device, leave accounts signed in or download sensitive documents to a shared desktop. Sign out of services, close private sessions and remove local copies when permitted and appropriate. If you cannot establish that a device is under your control, avoid using it for banking, sensitive work or account recovery."
    },
    {
      "type": "heading",
      "text": "Handle printers, USB devices and local transfers carefully"
    },
    {
      "type": "paragraph",
      "text": "A shared printer may retain queued documents or print confidential pages where other people can collect them. Confirm the printer and collection point before sending sensitive material, and follow workplace procedures for secure printing. Do not connect an unknown USB drive or accept unexpected file transfers just because another person is on the same network. Files received from others should be treated cautiously and scanned using trusted security tools where available."
    },
    {
      "type": "heading",
      "text": "Use public Wi-Fi with care"
    },
    {
      "type": "paragraph",
      "text": "Public Wi-Fi is useful, but the network name, sign-in page and operator should be verified. A fake hotspot can imitate a venue's network. Use secure HTTPS connections, check the exact domain, and stop if a browser displays a certificate warning. A VPN may add protection for traffic between your device and a trusted VPN endpoint, but it does not make fraudulent websites safe or protect a compromised device."
    },
    {
      "type": "steps",
      "title": "A safer public Wi-Fi routine",
      "items": [
        "Ask venue staff or consult official venue instructions to confirm the exact network name and any sign-in process.",
        "Do not enter bank, email or workplace passwords into an unexpected captive portal.",
        "Use your mobile data or another trusted connection for sensitive activity if the public network cannot be verified.",
        "Keep device sharing and discovery disabled while connected to unfamiliar networks.",
        "Avoid accepting unknown certificates, installing profiles or downloading applications to gain access.",
        "Disconnect when finished and remove the saved network if you do not expect to use it again."
      ]
    },
    {
      "type": "heading",
      "text": "Understand guest networks and network isolation"
    },
    {
      "type": "paragraph",
      "text": "A well-configured guest network provides internet access without allowing visitors to reach private household or business devices. Some routers offer client isolation, which limits communication between devices on the same wireless network. These controls are useful but depend on the equipment and configuration; the presence of a guest network name alone does not prove that isolation is correctly enabled."
    },
    {
      "type": "paragraph",
      "text": "Businesses should keep payment terminals, administrative systems, servers and staff devices separate from visitor access where practical. Schools should consider the different needs of staff, students, visitors and critical systems. Complex network separation should be designed and maintained by authorised personnel. Users should not change router or firewall settings without permission."
    },
    {
      "type": "heading",
      "text": "Recognise unusual behaviour and report it"
    },
    {
      "type": "paragraph",
      "text": "Unexpected prompts to share files, unfamiliar devices appearing in a local discovery list, repeated login requests, or a printer receiving documents you did not send may warrant attention. These signs can also have benign explanations, such as shared equipment, software updates or configuration mistakes. Record what you observed and contact the network owner or IT support rather than attempting to access unknown devices."
    },
    {
      "type": "scenario",
      "title": "Student records on a community hotspot",
      "setting": "A teacher supporting a school outreach activity in Yakurr uses a personal laptop on a community hotspot.",
      "situation": "The laptop still has file sharing enabled from a previous home setup. A folder containing student attendance records is shared broadly, although the teacher only needs to upload one report to the school's approved system.",
      "evidence": [
        "The hotspot is used by people whose devices the teacher does not control.",
        "The shared folder contains personal student information.",
        "The folder permissions are broader than the current task requires.",
        "The school already provides an approved service for submitting the report."
      ],
      "decision": "What should the teacher do before continuing the task?",
      "consequence": "Depending on device and network protections, unnecessary sharing may make the folder discoverable or accessible to unintended users and expose student information.",
      "response": "Disable unnecessary file sharing, restrict access to the student records and use the school's approved service to submit only the required report. If the information may already have been exposed, notify the school’s authorised data or IT contact and follow its incident process."
    },
    {
      "type": "heading",
      "text": "Respond if you may have exposed information"
    },
    {
      "type": "steps",
      "title": "Contain and report a possible exposure",
      "items": [
        "Stop the unnecessary sharing or disconnect from the unfamiliar network if it is safe to do so.",
        "Restrict or remove the affected share using settings you are authorised to manage.",
        "Notify the data owner, school, employer or network administrator promptly, especially if personal or regulated information is involved.",
        "Record which files or accounts may have been exposed, when the event occurred and what actions you took.",
        "If credentials may have been exposed, change them from a trusted device and review active sessions.",
        "Preserve relevant logs or screenshots according to the organisation's evidence-handling rules; do not delete records needed for investigation.",
        "Follow the organisation's reporting and notification requirements rather than deciding alone that the incident is harmless."
      ]
    },
    {
      "type": "professional-insight",
      "title": "Shared networks require layered controls",
      "body": "Security teams combine network segmentation and guest isolation with endpoint firewalls, identity-based access, least privilege, data classification and secure collaboration tools. They review who can access each share, whether the service is necessary and whether access is removed when roles or tasks change. A network control cannot replace appropriate permissions on the device and the data."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Share less, restrict access and verify the network",
      "body": "Use public profiles on unfamiliar networks, keep firewalls enabled, disable unnecessary discovery and sharing, protect sensitive files and report suspicious activity through authorised channels."
    },
    {
      "type": "practical-action",
      "title": "Review sharing settings on one device",
      "items": ["On a device you own or are authorised to manage, review its network profile, firewall status, discovery and file-sharing settings. Check whether any shared folder is necessary and who can access it. Disable unnecessary sharing or ask the administrator to make the change. Do not inspect other users' devices or change systems without permission."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M22-L05-Q01",
      "prompt": "You connect a personal laptop to an unfamiliar café Wi-Fi network. Which network profile is generally the safer choice where the operating system offers public and private profiles?",
      "options": [
        "Public or untrusted profile",
        "Private profile with broad discovery",
        "Domain profile with shared administration",
        "Any profile after hiding the device name"
      ],
      "correctOption": 0,
      "explanation": "A public profile generally applies more restrictive discovery and sharing defaults for networks you do not control."
    },
    {
      "id": "CT-A06-M22-L05-Q02",
      "prompt": "A folder contains confidential student records, but the teacher only needs to send one report. What is the safest approach?",
      "options": [
        "Share the entire folder with everyone on the local network",
        "Copy the folder to a public shared drive",
        "Use the school's approved service and give access only to intended recipients",
        "Rename the folder so other users will not notice it"
      ],
      "correctOption": 2,
      "explanation": "The approved service and limited permissions reduce unnecessary exposure; sharing an entire folder is broader than the task requires."
    },
    {
      "id": "CT-A06-M22-L05-Q03",
      "prompt": "Why should file and printer sharing be disabled when they are not needed on an unfamiliar network?",
      "options": [
        "It guarantees that the device cannot be infected",
        "It reduces unnecessary services and access paths available to other network users",
        "It prevents the internet provider from seeing any metadata",
        "It automatically encrypts every file on the device"
      ],
      "correctOption": 1,
      "explanation": "Disabling unneeded sharing reduces discoverability and potential access paths; it does not guarantee protection against every threat."
    },
    {
      "id": "CT-A06-M22-L05-Q04",
      "prompt": "A shared Wi-Fi network contains several unfamiliar devices. Which statement is most accurate?",
      "options": [
        "Every connected user can automatically read all traffic",
        "Every connected device can automatically open every other device",
        "A shared network is always compromised",
        "Encryption and device protections limit many risks, but exposed local services can still create vulnerabilities"
      ],
      "correctOption": 3,
      "explanation": "Being on the same Wi-Fi does not automatically expose all traffic or devices; encryption, firewalls and permissions matter, while unnecessary exposed services still need attention."
    }
  ]
},
  "CT-A06-M22-L06": {
  "lessonId": "CT-A06-M22-L06",
  "version": "1.0",
  "estimatedMinutes": 22,
  "contentStatus": "draft",
  "blocks": [
    {
      "type": "lead",
      "text": "Network safety is most effective when it becomes a repeatable habit. You do not need to be a network engineer to reduce everyday risks: know who manages the network, secure the router and connected devices, verify unfamiliar Wi-Fi, limit unnecessary sharing and report suspicious changes. A simple routine helps prevent avoidable exposure and makes unusual activity easier to recognise."
    },
    {
      "type": "heading",
      "text": "Build your network-safety baseline"
    },
    {
      "type": "paragraph",
      "text": "A baseline is a record of the normal, approved state of a network. For a household, it may include the router administrator contact, Wi-Fi security settings, firmware update method and the usual connected devices. For a school or business, it may also include network zones, authorised access points, device inventories, approved services and incident-reporting contacts. You do not need to collect technical details beyond your role; know where the authorised information is maintained."
    },
    {
      "type": "paragraph",
      "text": "A baseline makes changes easier to recognise. A new device, unexpected administrator account, changed DNS setting or unfamiliar access point may deserve review. It is not automatically evidence of an attack: a family member may have bought a new phone, an ISP may have updated equipment, or an administrator may have made an approved change. Check with the responsible person before drawing conclusions."
    },
    {
      "type": "heading",
      "text": "Secure the router and wireless access"
    },
    {
      "type": "steps",
      "title": "At initial setup and after approved changes",
      "items": [
        "Change default router administrator credentials to a unique, strong password and store it securely.",
        "Use WPA3 or WPA2-AES where supported; avoid obsolete or open security settings for private networks.",
        "Use a Wi-Fi password that is different from the administrator password.",
        "Install firmware only through the ISP's or manufacturer's official process.",
        "Disable remote administration and unused services unless there is a justified, securely managed requirement.",
        "Use guest Wi-Fi for visitors and separate sensitive systems where the equipment supports it.",
        "Keep the router's support contact and instructions available to the person responsible for the network."
      ]
    },
    {
      "type": "paragraph",
      "text": "Router menus differ, and some providers manage equipment remotely. Do not reset a business, school or shared router or change advanced settings without permission. If an update or configuration change disrupts service, contact the authorised provider or administrator rather than downloading unofficial firmware or following instructions from an unknown caller."
    },
    {
      "type": "heading",
      "text": "Maintain connected devices"
    },
    {
      "type": "paragraph",
      "text": "Every connected phone, laptop, printer, camera and smart device contributes to the network's overall exposure. Keep operating systems, applications and device firmware supported and updated. Use screen locks, unique account credentials and multi-factor authentication where available. Remove old devices and accounts when they are no longer needed, and change shared Wi-Fi credentials if they have been exposed beyond the intended group."
    },
    {
      "type": "bullet-list",
      "title": "Device habits that support network safety",
      "items": [
        "Install applications from trusted sources and remove software that is no longer needed.",
        "Keep built-in firewalls and security protections enabled.",
        "Turn off file sharing, discovery and remote access when they are unnecessary.",
        "Do not connect unknown USB devices or approve unexpected pairing requests.",
        "Use separate user accounts and avoid routine work from administrator accounts.",
        "Replace unsupported equipment when practical and follow qualified advice for critical devices."
      ]
    },
    {
      "type": "heading",
      "text": "Use public and shared networks deliberately"
    },
    {
      "type": "paragraph",
      "text": "Before joining a public hotspot, confirm the network name and sign-in process with the venue through a trusted method. Turn off automatic connection to unknown networks and use a public or untrusted device profile where available. Avoid entering unrelated passwords into captive portals, respect browser certificate warnings and check the full domain before signing in. A VPN may protect the tunnel to its provider, but it does not make a fraudulent website legitimate."
    },
    {
      "type": "paragraph",
      "text": "When using school, office or community Wi-Fi, follow the network owner's rules. Keep private files and devices separate from guest access, avoid broad sharing and use approved services for sensitive documents. On a shared computer, do not save passwords or leave accounts signed in. Sign out and remove local copies of sensitive material when permitted."
    },
    {
      "type": "heading",
      "text": "Review access and connected devices safely"
    },
    {
      "type": "paragraph",
      "text": "If you are authorised to review a router's connected-device list, compare it with the devices expected by the household or organisation. Device names may be incomplete, duplicated or unfamiliar because of privacy features and manufacturer defaults. Do not assume that an unfamiliar label identifies an intruder. Ask the device owner or administrator to confirm it. Only remove access or change credentials when you are authorised and understand the operational impact."
    },
    {
      "type": "steps",
      "title": "A safe periodic review",
      "items": [
        "Confirm who is responsible for the network and how to contact them.",
        "Review the router's update status using its official interface or provider guidance.",
        "Check whether guest access and network separation still meet the household or organisation's needs.",
        "Ask the owner to confirm unfamiliar devices rather than making accusations.",
        "Review whether remote administration, file sharing and other services are still required.",
        "Check that critical devices receive security updates and that unsupported equipment has a replacement plan.",
        "Record approved changes and the date they were made so future reviews have a reliable reference."
      ]
    },
    {
      "type": "heading",
      "text": "Recognise and report suspicious changes"
    },
    {
      "type": "paragraph",
      "text": "Possible warning signs include a new hotspot imitating an approved network, unexpected router administration prompts, repeated certificate warnings, unexplained changes to DNS or proxy settings, unknown accounts, or security alerts from devices. Connectivity problems, slow internet and unfamiliar device labels can also have ordinary explanations. Preserve the observation and seek confirmation from the network owner or provider."
    },
    {
      "type": "callout",
      "tone": "warning",
      "title": "Do not weaken security to solve an unknown problem",
      "body": "Do not disable a firewall or encryption, share router passwords, install remote-access software or follow a caller's instructions simply to restore connectivity. Contact your ISP or authorised administrator using a phone number or support channel you independently verify."
    },
    {
      "type": "scenario",
      "title": "A new router is installed at home",
      "setting": "A household in Calabar replaces its router after repeated internet outages.",
      "situation": "The installer leaves the default administrator password on a label. Family phones, laptops and smart devices are connected immediately, but nobody checks firmware status, guest access or the router's support process. A few days later, an unfamiliar device name appears in the connected-device list.",
      "evidence": [
        "The router's default administrator credential has not been changed.",
        "The firmware update status is unknown.",
        "Family and visitor devices use the same wireless network.",
        "The household has not confirmed whether the unfamiliar device belongs to a family member or a visitor."
      ],
      "decision": "What should the household do first?",
      "consequence": "Leaving default administration settings and unmanaged access in place can create unnecessary exposure, while deleting an unfamiliar device without checking could disrupt a legitimate user.",
      "response": "Use the provider's official guidance to change the administrator password, confirm and apply supported firmware updates, establish guest access where available, and ask household members to identify the unfamiliar device. Record the approved baseline and keep the ISP support contact available."
    },
    {
      "type": "heading",
      "text": "Create a simple daily, weekly and periodic routine"
    },
    {
      "type": "bullet-list",
      "title": "Daily or whenever you connect",
      "items": [
        "Verify unfamiliar network names and sign-in pages before using them.",
        "Keep sharing disabled on networks you do not control.",
        "Respect browser security warnings and check the destination before entering credentials.",
        "Disconnect from public networks when you no longer need them."
      ]
    },
    {
      "type": "bullet-list",
      "title": "Weekly or during normal device maintenance",
      "items": [
        "Install available operating-system and application updates through official channels.",
        "Check for unexpected account alerts or device security notifications.",
        "Confirm that important devices remain protected by screen locks and account authentication.",
        "Report suspicious prompts or network changes to the responsible person."
      ]
    },
    {
      "type": "bullet-list",
      "title": "Monthly or at an agreed review interval",
      "items": [
        "Ask the network owner to review router firmware, administration access and connected devices.",
        "Review guest access, sharing permissions and the need for exposed services.",
        "Confirm that critical equipment remains supported and that contact details are current.",
        "Update the network inventory or baseline after authorised changes."
      ]
    },
    {
      "type": "paragraph",
      "text": "The schedule should match the network's importance and the responsibilities of the person carrying it out. A small household may use a short checklist, while a school or business may need formal reviews by an administrator. Do not delay reporting a credible security concern until the next scheduled review."
    },
    {
      "type": "heading",
      "text": "Respond to a suspected network compromise"
    },
    {
      "type": "steps",
      "title": "A safe first-response sequence",
      "items": [
        "Stop entering sensitive information on the suspicious network or page.",
        "Record the time, network name, affected device, warning or unusual behaviour and any relevant URL.",
        "Notify the network owner, ISP or authorised IT/security team through a verified channel.",
        "If credentials may have been exposed, use a trusted device and connection to change them and review active sessions.",
        "Contact the bank or relevant service promptly if payment information or financial accounts may be affected.",
        "Preserve relevant alerts and screenshots securely; do not delete evidence or investigate other people's devices.",
        "Follow the organisation's incident-response process and let authorised personnel determine the scope and next steps."
      ]
    },
    {
      "type": "professional-insight",
      "title": "Routine security is measurable security",
      "body": "Network professionals maintain an approved baseline of devices, access points, firmware, network zones, administrative access and configuration changes. They compare observations with that baseline, investigate deviations using authorised logs and monitoring, and document corrective actions. Consistent routines reduce configuration drift and improve the quality of incident response."
    },
    {
      "type": "callout",
      "tone": "takeaway",
      "title": "Make safe network use a habit",
      "body": "Secure the router, update devices, verify networks, limit sharing, review access with permission and report unusual changes. A repeatable routine is more reliable than reacting only after something goes wrong."
    },
    {
      "type": "practical-action",
      "title": "Create your personal or workplace network checklist",
      "items": ["Write a short checklist for one network you own or are authorised to use. Include who manages it, how router and device updates are handled, how guest access is separated, which sharing features are necessary, how unfamiliar devices are confirmed and where suspicious activity should be reported. Ask the responsible administrator to review any technical changes. Do not access or reconfigure systems without permission."]
    }
  ],
  "knowledgeCheck": [
    {
      "id": "CT-A06-M22-L06-Q01",
      "prompt": "What is the main purpose of maintaining a network baseline?",
      "options": [
        "To compare the approved normal state with later changes that may need investigation",
        "To guarantee that no attack can ever occur",
        "To replace firmware updates and access controls",
        "To make every connected device visible to all users"
      ],
      "correctOption": 0,
      "explanation": "A baseline records the expected devices and configuration so authorised personnel can identify and investigate unexpected changes."
    },
    {
      "id": "CT-A06-M22-L06-Q02",
      "prompt": "An unfamiliar device appears in a router's connected-device list. What is the safest first response?",
      "options": [
        "Accuse the nearest neighbour of hacking",
        "Immediately reset every device in the house",
        "Ask the network owner or administrator to confirm whether the device is authorised",
        "Try to access the device to identify its owner"
      ],
      "correctOption": 2,
      "explanation": "Device names can be unclear or change because of privacy features. Confirm with the responsible owner and investigate only within your authority."
    },
    {
      "id": "CT-A06-M22-L06-Q03",
      "prompt": "A caller claims to be from your ISP and asks you to disable the router firewall. What should you do?",
      "options": [
        "Disable it because the caller knows your provider",
        "Give the caller the administrator password",
        "Install any remote-access application they recommend",
        "End the interaction and verify the request using the ISP's independently confirmed support channel"
      ],
      "correctOption": 3,
      "explanation": "An unexpected request to weaken security is high risk. Contact the provider using a known official number or support route, not details supplied by the caller."
    },
    {
      "id": "CT-A06-M22-L06-Q04",
      "prompt": "Which activity belongs in a regular network-safety routine?",
      "options": [
        "Sharing the router administrator password with visitors",
        "Reviewing supported updates and access settings through authorised procedures",
        "Disabling encryption whenever connectivity slows",
        "Scanning nearby devices without permission"
      ],
      "correctOption": 1,
      "explanation": "Regular authorised reviews of updates and access settings help maintain security without exposing other devices or weakening protections."
    }
  ]
}
};
