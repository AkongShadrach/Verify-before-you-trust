import type { AcademyLessonContentRecord } from "./lesson-content";

export const NETWORK_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A06-M22-L01": {
    "lessonId": "CT-A06-M22-L01",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Every time your phone or computer connects to the internet, it communicates through a network. Network security is the practice of protecting those connections, the devices using them and the information moving between them. A secure connection reduces exposure, but it does not make every website or message trustworthy."
      },
      {
        "type": "heading",
        "text": "Understand the security issue"
      },
      {
        "type": "paragraph",
        "text": "Networks connect devices through wired or wireless links, routers, access points, mobile networks and internet service providers. At home, a router may connect phones, televisions and computers. At work, a business network may separate staff devices, guest access, servers and payment equipment. Public Wi-Fi provides connectivity in shared places but is controlled by someone else."
      },
      {
        "type": "bullet-list",
        "title": "Keep these points in mind",
        "items": [
          "A router is a security control, not merely a box that provides internet.",
          "Default passwords and outdated firmware create avoidable exposure.",
          "Guest devices should not automatically reach sensitive business systems.",
          "Network security includes configuration, monitoring and user behaviour."
        ]
      },
      {
        "type": "scenario",
        "title": "A small office network is left open",
        "setting": "A small business in Calabar installs a new wireless router for staff and customers.",
        "situation": "The owner leaves the router's default administrator password and uses one Wi-Fi password for staff computers, guest phones and the point-of-sale device.",
        "evidence": [
          "The router still uses default administration credentials.",
          "Guest and business devices share one network.",
          "The POS terminal handles sensitive transactions.",
          "The router has not been reviewed since installation."
        ],
        "decision": "Is changing only the Wi-Fi password enough?",
        "consequence": "An attacker or guest may gain unnecessary access to business devices, and the router's management settings may remain exposed.",
        "response": "Change default administrator credentials, update router firmware, use strong Wi-Fi encryption and separate guest access from business systems where supported. Ask the ISP or a qualified technician for help with secure configuration."
      },
      {
        "type": "heading",
        "text": "Practical protection"
      },
      {
        "type": "steps",
        "title": "Build a basic network-security baseline",
        "items": [
          "Change default router administrator credentials and store them securely.",
          "Use current security settings such as WPA2-AES or WPA3 where supported; avoid obsolete options such as WEP.",
          "Update router firmware through the manufacturer's or ISP's official process.",
          "Use a separate guest network for visitors and isolate sensitive business devices where possible.",
          "Disable remote administration and unused services unless there is a documented need.",
          "Change credentials if they have been shared widely or may have been exposed.",
          "Review connected devices and router alerts periodically."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not confuse Wi-Fi access with internet trust",
        "body": "Connecting to a network does not verify the identity of every device, router, website or service reachable through it. A familiar network name can be copied. Continue verifying websites and protecting accounts after connecting."
      },
      {
        "type": "professional-insight",
        "title": "A network is a shared trust boundary",
        "body": "Security practitioners map assets, trust zones, data flows, authentication and administrative interfaces. They reduce unnecessary paths between guest, user, server and payment environments and monitor changes to network configuration."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify before you trust",
        "body": "Secure the router, separate devices by purpose and keep network software updated."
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
        "explanation": "Network security protects the infrastructure and traffic connecting devices and services."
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
        "explanation": "Network separation limits the paths available from less-trusted devices to important business assets."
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
        "explanation": "Changing defaults and applying trusted updates are foundational security controls."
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
        "explanation": "Network access does not prove the legitimacy of websites or services."
      }
    ]
  },
  "CT-A06-M22-L02": {
    "lessonId": "CT-A06-M22-L02",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Public Wi-Fi is convenient in airports, hotels, cafés, schools and other shared spaces. It can also expose users to impersonated hotspots, poorly configured networks and other people on the same local network. You can reduce these risks by verifying the network, limiting sensitive activity and keeping your device protected."
      },
      {
        "type": "heading",
        "text": "Understand the security issue"
      },
      {
        "type": "paragraph",
        "text": "An attacker may create a hotspot with a name similar to a venue's genuine network, exploit weak router settings or attempt to observe unprotected traffic. Modern HTTPS protects much web traffic in transit, but it does not prove that a site is genuine, prevent phishing or make a compromised device safe. Public Wi-Fi risk depends on the network, device, applications and actions taken."
      },
      {
        "type": "bullet-list",
        "title": "Keep these points in mind",
        "items": [
          "Public Wi-Fi may be genuine, misconfigured or malicious.",
          "A familiar network name can be imitated.",
          "HTTPS does not prove a website is honest.",
          "Mobile data is a useful alternative for sensitive tasks."
        ]
      },
      {
        "type": "scenario",
        "title": "Two Wi-Fi names at a café",
        "setting": "A learner in Lagos visits a café and sees two networks: one named after the café and another with a similar name ending in 'Free'.",
        "situation": "A person nearby says the free network is faster and asks the learner to sign in through a page requesting an email password and mobile banking details.",
        "evidence": [
          "The venue has not confirmed the second network.",
          "The sign-in page requests unrelated sensitive information.",
          "The network name is similar but not identical.",
          "The learner only needs to check a public timetable."
        ],
        "decision": "Should the learner connect to the faster network and enter the requested details?",
        "consequence": "The learner may connect to an attacker-controlled hotspot and disclose credentials.",
        "response": "Ask venue staff for the exact network name and whether a password or captive portal is expected. Do not enter banking credentials into a Wi-Fi sign-in page. Use mobile data for sensitive tasks when practical."
      },
      {
        "type": "heading",
        "text": "Practical protection"
      },
      {
        "type": "steps",
        "title": "Safer public Wi-Fi habits",
        "items": [
          "Confirm the exact network name and connection instructions with venue staff using an independent interaction.",
          "Avoid networks that unexpectedly request banking PINs, wallet recovery phrases or unrelated account passwords.",
          "Prefer mobile data for banking or other high-impact activity when practical.",
          "Keep device software and applications updated; use a strong screen lock.",
          "Disable automatic connection to open networks and remove networks you no longer use.",
          "Use HTTPS and check the domain carefully, while remembering that HTTPS does not prove the site itself is legitimate.",
          "Turn off file sharing and unnecessary discovery features on public networks.",
          "Disconnect when finished and review saved networks periodically."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not rely on the network name alone",
        "body": "A copied SSID can look identical to a legitimate hotspot. Confirm the network through the venue's official instructions, and never provide secrets unrelated to network access."
      },
      {
        "type": "professional-insight",
        "title": "Encryption protects a channel, not the user's judgement",
        "body": "HTTPS and properly configured VPN tunnels can protect traffic against some local interception, but they do not prevent phishing, malicious downloads, compromised endpoints or fraudulent services. Analysts distinguish transport confidentiality from endpoint trust and application authenticity."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify before you trust",
        "body": "Verify the hotspot independently and keep sensitive account activity off untrusted networks when possible."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M22-L02-Q01",
        "prompt": "What is the safest way to confirm a café's Wi-Fi network?",
        "options": [
          "Choose the strongest signal",
          "Ask venue staff or check official venue instructions",
          "Use any network with the café's logo",
          "Enter banking details into its portal"
        ],
        "correctOption": 1,
        "explanation": "Verify the network name and access process through a trusted venue source."
      },
      {
        "id": "CT-A06-M22-L02-Q02",
        "prompt": "What does HTTPS NOT guarantee?",
        "options": [
          "That the connection to the site is encrypted in transit",
          "That the website itself is legitimate and non-fraudulent",
          "That a browser can validate a certificate",
          "That data is protected against some local interception"
        ],
        "correctOption": 1,
        "explanation": "HTTPS protects the connection to the named site; it does not establish that the site is trustworthy."
      },
      {
        "id": "CT-A06-M22-L02-Q03",
        "prompt": "A hotspot sign-in page asks for your bank PIN. What should you do?",
        "options": [
          "Enter it to gain access",
          "Stop and do not provide the PIN",
          "Send it to the café",
          "Use your wallet recovery phrase instead"
        ],
        "correctOption": 1,
        "explanation": "Wi-Fi access should not require banking secrets or wallet recovery phrases."
      },
      {
        "id": "CT-A06-M22-L02-Q04",
        "prompt": "Why can mobile data be preferable for sensitive activity?",
        "options": [
          "It avoids using an unknown public hotspot",
          "It guarantees every website is safe",
          "It removes the need for MFA",
          "It prevents all phishing"
        ],
        "correctOption": 0,
        "explanation": "Using your own mobile connection can avoid some risks associated with untrusted local Wi-Fi."
      }
    ]
  },
  "CT-A06-M22-L03": {
    "lessonId": "CT-A06-M22-L03",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Attackers can abuse weak or misconfigured networks to intercept traffic, impersonate services, reach exposed devices or manipulate users into connecting to malicious infrastructure. Understanding the attack methods helps you recognise warning signs without assuming that every network problem is an attack."
      },
      {
        "type": "heading",
        "text": "Understand the security issue"
      },
      {
        "type": "paragraph",
        "text": "Common network-related threats include rogue access points, evil-twin hotspots, weak router administration, insecure services, traffic interception and DNS manipulation. The impact depends on the attacker's position, the protections in use and the applications communicating. Encryption and secure configuration reduce risk, but users must still verify destinations and avoid unsafe downloads."
      },
      {
        "type": "bullet-list",
        "title": "Keep these points in mind",
        "items": [
          "A familiar Wi-Fi name does not prove that the access point is authorised.",
          "Unexpected captive portals that request work or personal credentials should be treated cautiously.",
          "Encryption reduces exposure but does not make every destination or network trustworthy.",
          "Weak router administration and unnecessary exposed services increase the attack surface.",
          "Report suspicious network behaviour to the network owner instead of attempting unauthorised tests."
        ]
      },
      {
        "type": "scenario",
        "title": "A suspicious hotspot appears near a workplace",
        "setting": "Staff at a business in Abuja notice a new Wi-Fi network with the same name as the office guest network.",
        "situation": "The new network opens a sign-in page that asks users to enter their work email password. Several employees report that the page looks slightly different.",
        "evidence": [
          "The network was not announced by the IT administrator.",
          "The sign-in page's domain does not match the organisation's normal sign-in domain.",
          "The page requests credentials unexpectedly.",
          "Employees are being urged to connect quickly."
        ],
        "decision": "Should staff enter credentials to avoid losing internet access?",
        "consequence": "Credentials may be collected by an attacker operating an imitation access point or portal.",
        "response": "Do not enter credentials. Disconnect, notify the authorised IT contact through a separate channel, and use the organisation's verified network instructions. If credentials were submitted, report it immediately and secure the account."
      },
      {
        "type": "heading",
        "text": "Practical protection"
      },
      {
        "type": "steps",
        "title": "Recognise common network attack patterns",
        "items": [
          "Rogue or evil-twin access point: an unauthorised hotspot imitates a legitimate network name.",
          "Traffic interception: an attacker positioned on a communication path attempts to observe or alter traffic that is not adequately protected.",
          "DNS manipulation: a device or network is given misleading name-resolution information that may direct it to an unintended destination.",
          "Exposed services: unnecessary remote administration or file-sharing services provide additional entry points.",
          "Credential harvesting: a fake captive portal or sign-in page collects account details."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never test your suspicions by attacking the network",
        "body": "Do not attempt to break into a hotspot, intercept another person's traffic or scan devices without permission. Report the evidence to the network owner or authorised security team."
      },
      {
        "type": "professional-insight",
        "title": "Respond without making unsupported assumptions",
        "body": "A suspicious SSID, unexpected portal or unusual redirect is an indicator that deserves investigation, not proof of a particular attacker or technique. Record the time, network name, observed page and affected device, then report through the authorised IT or security process. Analysts should corroborate observations with network logs and approved monitoring before drawing conclusions."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify before you trust",
        "body": "Disconnect from suspicious networks, preserve observations and report through authorised channels."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M22-L03-Q01",
        "prompt": "What is an evil-twin access point?",
        "options": [
          "A hotspot that imitates a legitimate wireless network",
          "A router with two antennas",
          "A device backup",
          "A secure password manager"
        ],
        "correctOption": 0,
        "explanation": "An evil-twin hotspot impersonates a trusted network to attract connections."
      },
      {
        "id": "CT-A06-M22-L03-Q02",
        "prompt": "A workplace Wi-Fi portal asks for credentials on an unfamiliar domain. What should you do?",
        "options": [
          "Enter the password quickly",
          "Disconnect and verify with the authorised IT team",
          "Disable MFA",
          "Share the page with colleagues and ask them to test it"
        ],
        "correctOption": 1,
        "explanation": "An unexpected sign-in domain is a reason to stop and verify independently."
      },
      {
        "id": "CT-A06-M22-L03-Q03",
        "prompt": "What is DNS manipulation intended to affect?",
        "options": [
          "How domain names are resolved to network destinations",
          "The physical size of a router",
          "A phone's battery capacity",
          "The device's IMEI"
        ],
        "correctOption": 0,
        "explanation": "DNS translates domain names into network records; manipulation may direct a user to an unintended destination."
      },
      {
        "id": "CT-A06-M22-L03-Q04",
        "prompt": "What should a learner do before testing a network for weaknesses?",
        "options": [
          "Obtain explicit authorisation and a defined scope",
          "Scan every nearby device",
          "Try default passwords on the router",
          "Capture traffic from other users"
        ],
        "correctOption": 0,
        "explanation": "Network testing must be authorised and limited to the agreed scope."
      }
    ]
  },
  "CT-A06-M22-L04": {
    "lessonId": "CT-A06-M22-L04",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A secure connection helps protect information as it moves between your device and an online service. Understanding encryption, HTTPS, certificates and VPNs helps you make better decisions, but no connection indicator should replace checking the service you are actually using."
      },
      {
        "type": "heading",
        "text": "Understand the security issue"
      },
      {
        "type": "paragraph",
        "text": "Encryption transforms readable information into a protected form using cryptographic keys. HTTPS uses TLS to protect communication between a browser or application and a server, and certificates help the client verify the server identity for the requested domain. A certificate does not certify that a business is honest. A VPN creates an encrypted tunnel to a VPN provider or organisation, but shifts trust to that provider and does not make phishing sites safe."
      },
      {
        "type": "bullet-list",
        "title": "Keep these points in mind",
        "items": [
          "HTTPS protects communication in transit but does not prove that a website is honest or officially operated.",
          "A valid certificate helps authenticate the requested domain; it does not certify the organisation's claims.",
          "Certificate warnings should be treated as a stop signal, especially before entering sensitive information.",
          "A VPN changes the network path and places trust in the VPN provider; it does not make phishing sites safe.",
          "Always verify the exact domain and service independently before signing in or making a payment."
        ]
      },
      {
        "type": "scenario",
        "title": "A fake investment page has a padlock",
        "setting": "A person in Cross River receives a link to an investment platform promising guaranteed daily returns.",
        "situation": "The page displays a padlock and HTTPS, so the person assumes the offer is genuine and prepares to enter identity and bank details.",
        "evidence": [
          "The domain is newly encountered and not independently verified.",
          "The investment return is described as guaranteed.",
          "The sender is unknown.",
          "The page uses HTTPS but offers no reliable evidence of regulatory or business legitimacy."
        ],
        "decision": "Does the padlock prove that the investment platform is genuine?",
        "consequence": "The user may disclose personal information or money to a fraudulent service over an encrypted connection.",
        "response": "Check the exact domain, verify the company and any relevant authorisation through official sources, and do not rely on HTTPS or a padlock as proof of legitimacy."
      },
      {
        "type": "heading",
        "text": "Practical protection"
      },
      {
        "type": "steps",
        "title": "Check the connection and the destination",
        "items": [
          "Check the exact domain name, including spelling and unexpected subdomains.",
          "Use the browser's security information to confirm that the connection is secure and that certificate warnings are not being ignored.",
          "Never bypass a certificate warning on a sensitive service without verified technical guidance.",
          "Use official bookmarks or type a known address for banking, email and financial services.",
          "Understand that a VPN protects a tunnel to its provider but does not guarantee the honesty of websites or prevent malware on your device.",
          "Keep browsers and applications updated so they can validate modern certificates and security protocols.",
          "If a service unexpectedly redirects you or requests unusual information, stop and verify through a separate trusted channel."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not ignore certificate warnings",
        "body": "Unexpected certificate warnings may indicate misconfiguration, interception or a wrong destination. Do not enter passwords or payment information until the issue has been resolved through trusted guidance."
      },
      {
        "type": "professional-insight",
        "title": "Encryption is not endorsement",
        "body": "A secure connection protects data in transit to a particular endpoint. It does not certify the endpoint's business practices, the truth of its claims or the safety of files it offers."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify before you trust",
        "body": "Check both the encrypted connection and the identity and legitimacy of the service."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M22-L04-Q01",
        "prompt": "What does HTTPS primarily provide?",
        "options": [
          "Encrypted communication and server authentication for the requested domain",
          "A guarantee that the company is honest",
          "Proof that an investment is regulated",
          "Protection against every form of malware"
        ],
        "correctOption": 0,
        "explanation": "HTTPS with TLS protects traffic and authenticates the domain according to the certificate trust model."
      },
      {
        "id": "CT-A06-M22-L04-Q02",
        "prompt": "A fraudulent investment site has a valid HTTPS padlock. What does this prove?",
        "options": [
          "The investment is safe",
          "The business is licensed",
          "The connection to that domain is protected; the offer still needs independent verification",
          "The site cannot collect information"
        ],
        "correctOption": 2,
        "explanation": "Encryption does not establish the legitimacy of a site's claims or business."
      },
      {
        "id": "CT-A06-M22-L04-Q03",
        "prompt": "What does a VPN change?",
        "options": [
          "It creates a tunnel to a VPN provider or organisation, which becomes part of the trust model",
          "It makes every website genuine",
          "It removes the need for device updates",
          "It guarantees anonymity from all parties"
        ],
        "correctOption": 0,
        "explanation": "A VPN can protect traffic between the device and VPN endpoint, but users must trust that provider."
      },
      {
        "id": "CT-A06-M22-L04-Q04",
        "prompt": "What should you do with an unexpected certificate warning on a banking site?",
        "options": [
          "Click through immediately",
          "Stop and verify the issue through trusted guidance",
          "Enter the card PIN to test it",
          "Disable browser security"
        ],
        "correctOption": 1,
        "explanation": "Do not bypass certificate warnings on sensitive services without resolving the issue."
      }
    ]
  },
  "CT-A06-M22-L05": {
    "lessonId": "CT-A06-M22-L05",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Shared networks are common in homes, schools, cafés, offices and community spaces. The fact that several people use the same internet connection does not mean every device should be able to reach every other device. Safe use combines sensible network settings with careful account and file-sharing behaviour."
      },
      {
        "type": "heading",
        "text": "Understand the security issue"
      },
      {
        "type": "paragraph",
        "text": "On a shared network, devices may discover one another or expose file sharing, printers, remote administration or media services. The risk is not that every person on the network can automatically read all traffic; modern encryption and operating-system protections matter. However, unnecessary services and weak local credentials can create avoidable access paths."
      },
      {
        "type": "bullet-list",
        "title": "Keep these points in mind",
        "items": [
          "Shared networks can expose unnecessary local services.",
          "File sharing should be disabled when it is not needed.",
          "Public network profiles and host firewalls reduce unwanted access.",
          "Sensitive documents require controlled sharing, not open network folders."
        ]
      },
      {
        "type": "scenario",
        "title": "A school laptop joins a community hotspot",
        "setting": "A teacher uses a personal laptop on a shared hotspot during a school outreach event in Yakurr.",
        "situation": "The laptop has file sharing enabled from a previous home network, and a folder containing student documents is shared with broad permissions.",
        "evidence": [
          "The network includes devices belonging to other event participants.",
          "The laptop is using a broad sharing configuration.",
          "The folder contains personal student information.",
          "The sharing permission is not needed for the current task."
        ],
        "decision": "Should the teacher leave file sharing enabled for convenience?",
        "consequence": "Other devices may be able to discover or access the shared folder, depending on the network and operating-system controls.",
        "response": "Turn off unnecessary sharing, use a private or trusted network profile only when appropriate, restrict folder permissions and transfer documents through an approved secure service."
      },
      {
        "type": "heading",
        "text": "Practical protection"
      },
      {
        "type": "steps",
        "title": "Use a shared network with fewer exposed services",
        "items": [
          "Set the device's network profile to public or untrusted when connecting to a network you do not control, where the operating system offers this setting.",
          "Disable file, printer and media sharing when they are not required.",
          "Use unique account passwords and avoid sharing local administrator credentials.",
          "Keep firewall protections enabled and apply system updates.",
          "Share documents through an approved secure service with access limited to intended recipients.",
          "Avoid connecting unknown USB devices or accepting unexpected file transfers.",
          "Disconnect from networks you no longer need and remove untrusted saved networks."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not expose other people's information",
        "body": "Only share student, customer or colleague information through approved channels and with appropriate permission. A public or community network is not an appropriate place to make sensitive folders broadly accessible."
      },
      {
        "type": "professional-insight",
        "title": "Protect data at the endpoint",
        "body": "Network segmentation helps, but endpoint configuration still matters. Analysts review host firewalls, local services, identity permissions, share access control lists and data classification. A shared network should not become a reason to expose sensitive files."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify before you trust",
        "body": "Limit discovery and sharing, keep firewalls enabled and give files access only to intended people."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M22-L05-Q01",
        "prompt": "What is a sensible setting when connecting to an unfamiliar public network?",
        "options": [
          "Enable broad file sharing",
          "Use a public or untrusted network profile where supported",
          "Disable the firewall",
          "Share administrator credentials"
        ],
        "correctOption": 1,
        "explanation": "A public profile generally reduces device discoverability and sharing exposure."
      },
      {
        "id": "CT-A06-M22-L05-Q02",
        "prompt": "Why should unused file sharing be disabled?",
        "options": [
          "It reduces unnecessary paths to local files",
          "It makes Wi-Fi faster in every case",
          "It hides the device's IMEI",
          "It prevents all phishing"
        ],
        "correctOption": 0,
        "explanation": "Services that are not needed should not be exposed on shared networks."
      },
      {
        "id": "CT-A06-M22-L05-Q03",
        "prompt": "How should sensitive school or customer documents be shared?",
        "options": [
          "Through an approved service with access limited to intended recipients",
          "In a public network folder",
          "Using an open guest account",
          "By posting them in a group chat"
        ],
        "correctOption": 0,
        "explanation": "Sensitive information requires controlled access and an approved sharing process."
      },
      {
        "id": "CT-A06-M22-L05-Q04",
        "prompt": "Does sharing a Wi-Fi network automatically mean every user can read all device traffic?",
        "options": [
          "Yes, always",
          "No; encryption and device protections matter, but unnecessary services still create risk",
          "Yes, if the network is public",
          "Only if the phone is Android"
        ],
        "correctOption": 1,
        "explanation": "Avoid overstating the risk: encryption protects much traffic, while exposed local services may still be vulnerable."
      }
    ]
  },
  "CT-A06-M22-L06": {
    "lessonId": "CT-A06-M22-L06",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Network safety is strongest when it becomes a routine. You do not need to become a network engineer to make safer choices: keep your devices updated, verify the networks you join, limit unnecessary sharing and know who to contact when something looks wrong."
      },
      {
        "type": "heading",
        "text": "Understand the security issue"
      },
      {
        "type": "paragraph",
        "text": "A practical routine covers the router, device, connection and accounts. At home, review router administration and connected devices. On public Wi-Fi, verify the hotspot and limit sensitive activity. At work or school, follow the organisation's rules and report unusual network behaviour rather than experimenting without permission."
      },
      {
        "type": "bullet-list",
        "title": "Keep these points in mind",
        "items": [
          "Know who manages your home, school or business network.",
          "Keep firmware and endpoint software updated.",
          "Use guest separation and least-access principles where available.",
          "Record and report unusual network changes instead of guessing."
        ]
      },
      {
        "type": "scenario",
        "title": "A new router is installed at home",
        "setting": "A household in Calabar replaces its internet router after repeated connection problems.",
        "situation": "The installer leaves a default admin password on a sticker, and the family connects phones, laptops and smart devices without reviewing the settings.",
        "evidence": [
          "The router administrator credential is unchanged.",
          "Firmware status is unknown.",
          "All devices use one shared wireless network.",
          "No one knows how to check connected devices or contact the ISP."
        ],
        "decision": "What should the household do after installation?",
        "consequence": "Default administration settings and unmanaged devices can leave the network unnecessarily exposed.",
        "response": "Follow the ISP or manufacturer's setup guidance, change default administration credentials, use modern Wi-Fi security, install approved firmware updates and learn how to review connected devices."
      },
      {
        "type": "heading",
        "text": "Practical protection"
      },
      {
        "type": "steps",
        "title": "A repeatable network-safety checklist",
        "items": [
          "At home, use a strong unique router administrator password and modern Wi-Fi security.",
          "Install router firmware updates from the ISP or manufacturer's official process.",
          "Review connected devices and remove unknown or obsolete access where appropriate.",
          "Use a guest network for visitors and separate sensitive devices when supported.",
          "On public Wi-Fi, verify the network name and avoid entering unrelated secrets into captive portals.",
          "Keep device firewalls, operating systems and applications updated.",
          "Disable unused sharing and automatic connections to open hotspots.",
          "Report suspected compromise to the network owner, ISP or authorised IT team through a verified channel."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Avoid making risky changes just to restore connectivity",
        "body": "Do not disable encryption, firewalls or router protections because an unknown caller or pop-up tells you to. Contact your ISP or authorised administrator through a number or support page you independently verify."
      },
      {
        "type": "professional-insight",
        "title": "Routine controls improve detection",
        "body": "A baseline makes changes easier to recognise. Network teams document expected devices, firmware versions, wireless settings, DNS configuration and administrative access. When a new device or configuration appears, it can be compared against the known baseline."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify before you trust",
        "body": "Build a simple routine and report unexpected changes through trusted support channels."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M22-L06-Q01",
        "prompt": "Why is a network baseline useful?",
        "options": [
          "It helps identify unexpected devices or configuration changes",
          "It guarantees that no attack can occur",
          "It replaces router updates",
          "It makes all Wi-Fi networks public"
        ],
        "correctOption": 0,
        "explanation": "A known-good baseline helps administrators recognise changes that need investigation."
      },
      {
        "id": "CT-A06-M22-L06-Q02",
        "prompt": "A caller asks you to disable your router firewall to fix a problem. What should you do?",
        "options": [
          "Disable it immediately",
          "Verify the request with your ISP or administrator through a known channel",
          "Give the caller your router password",
          "Install the caller's remote-access app"
        ],
        "correctOption": 1,
        "explanation": "Unexpected requests to weaken security should be verified independently."
      },
      {
        "id": "CT-A06-M22-L06-Q03",
        "prompt": "Which action belongs in a regular home network routine?",
        "options": [
          "Review connected devices and update router firmware through official guidance",
          "Share the administrator password",
          "Leave every service enabled",
          "Ignore unknown devices"
        ],
        "correctOption": 0,
        "explanation": "Regular review and official updates help maintain a safer network."
      },
      {
        "id": "CT-A06-M22-L06-Q04",
        "prompt": "What should you do when you suspect a workplace network issue?",
        "options": [
          "Attempt to access other devices",
          "Report observations to the authorised IT team",
          "Capture coworkers' passwords",
          "Install an unknown network scanner"
        ],
        "correctOption": 1,
        "explanation": "Report through authorised channels and do not conduct unapproved testing."
      }
    ]
  }
};
