import type { AcademyLessonContentRecord } from "./lesson-content";

export const ACADEMY_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A06-M18-L01": {
    lessonId: "CT-A06-M18-L01",
    version: "1.0",
    estimatedMinutes: 12,
    contentStatus: "draft",
    blocks: [
      { type: "lead", text: "Your phone, tablet or computer is more than a device. It is a gateway to your messages, identity, money, work, photographs and online accounts. Device security is the practice of protecting that gateway so that losing control of the device does not automatically mean losing control of everything connected to it." },
      { type: "heading", text: "What device security means" },
      { type: "paragraph", text: "Device security is the combination of settings, updates, applications, user behaviour and physical safeguards that reduce the chance of a device being accessed, damaged or misused without permission. It is not a single application or a one-time configuration. It is an ongoing set of habits that keeps the device and the information on it safer." },
      { type: "paragraph", text: "A device can be exposed through several routes: someone may obtain physical access to an unlocked phone; a weak screen lock may make local access easier; an unsafe application may collect information; an outdated operating system may contain a known weakness; or a person may be tricked into installing software or approving access. Good security reduces these risks together rather than relying on one control." },
      { type: "heading", text: "The information your device can expose" },
      { type: "bullet-list", title: "A compromised device may expose:", items: ["Messages, email and social media sessions that are already signed in.", "Saved photographs, documents, contacts and identity information.", "Banking, payment and cryptocurrency applications or their notifications.", "Authentication prompts, recovery messages and one-time codes displayed on screen.", "Work files, customer information and access to business services."] },
      { type: "paragraph", text: "The exact impact depends on the device, its settings, the applications installed and the accounts connected to it. A phone that contains no saved password may still expose an active email session or display a security notification. Think about the access the device provides, not only the files stored locally." },
      { type: "heading", text: "Device security is a set of connected controls" },
      { type: "paragraph", text: "Start with a screen lock that cannot be guessed easily. Keep the operating system and applications updated through their official update mechanisms. Install applications from trusted sources and review the permissions they request. Use the device's built-in security features, such as encryption and remote-lock options, where supported. Back up important information through a service you control and protect the accounts used for those backups." },
      { type: "paragraph", text: "Physical protection matters too. Do not leave an unlocked device unattended in a public place. Be careful when lending a phone, using a shared computer or allowing another person to handle a device while important accounts remain open. When a device is no longer yours, sign out of accounts and remove personal information using the manufacturer's or service provider's recommended process." },
      { type: "callout", tone: "warning", title: "One symptom is not proof of compromise", body: "A slow phone, a warm battery or unusually high data use can have ordinary explanations such as background updates, ageing hardware or a demanding application. Treat unexpected behaviour as a reason to investigate carefully, not as proof that malware or surveillance is present." },
      { type: "scenario", title: "A phone used for banking and everyday communication", setting: "A learner in Cross River State uses an Android phone for WhatsApp, email, mobile banking and work documents.", situation: "The learner receives a message claiming that the phone is infected and that an attached application must be installed immediately to protect the bank account.", evidence: ["The message arrived unexpectedly and creates urgency.", "The application is not being offered through the phone's official app store.", "The sender has not been independently verified.", "The bank has not confirmed that the device needs this application."], decision: "Should the learner install the application because the message mentions the bank?", consequence: "Installing an untrusted application may expose information or create new access for an attacker. The message itself does not establish that the phone is infected.", response: "Do not install the file. Open the bank's official app or contact the bank using a trusted number already known to you. Review device security using the phone's built-in settings and trusted support resources." },
      { type: "heading", text: "Build a routine, not a false sense of certainty" },
      { type: "steps", title: "A practical device-security routine", items: ["Use a strong screen lock and configure automatic locking after a short period of inactivity.", "Install operating-system and application updates from official settings or trusted stores.", "Review installed applications and remove software you no longer need or cannot verify.", "Check permissions for access to location, camera, microphone, contacts, files and accessibility services.", "Enable device-finding and remote-lock features where available, and understand how to use them before a device is lost.", "Protect cloud backups and the email account used to recover the device.", "Review account sessions after lending, losing or replacing a device."] },
      { type: "professional-insight", title: "Protect the trust boundary around the device", body: "For a security practitioner, a device is an endpoint with identities, sessions, applications, data and network connections. Investigation should establish what was accessed, which accounts were active, what changed and what evidence is available. Avoid jumping from a single symptom to a malware conclusion. Preserve relevant evidence and use trusted tools before resetting or wiping a device." },
      { type: "callout", tone: "principle", title: "Layered protection is stronger than a single safeguard", body: "A screen lock cannot prevent every malicious application. An antivirus application cannot replace updates, careful installation and account protection. Combine physical security, authentication, updates, trusted software, permissions and recovery planning." },
      { type: "callout", tone: "takeaway", title: "Your device is a gateway to your digital life", body: "Protect it as carefully as you protect the accounts and information it can access. Keep it updated, lock it, review what is installed and know how to respond if it is lost or compromised." }
    ],
    knowledgeCheck: [
      { id: "CT-A06-M18-L01-Q01", prompt: "What is the best description of device security?", options: ["Installing one antivirus application", "A combination of settings, updates, applications and safe habits", "Keeping the phone screen bright", "Changing the wallpaper regularly"], correctOption: 1, explanation: "Device security is layered. No single application or setting protects every route into a device." },
      { id: "CT-A06-M18-L01-Q02", prompt: "A phone becomes slow. What should you conclude?", options: ["It is definitely infected", "Someone is tracking it", "The symptom needs investigation but does not prove compromise", "The phone must immediately be reset"], correctOption: 2, explanation: "Slow performance has many possible causes. Check evidence and ordinary explanations before concluding that malware is present." },
      { id: "CT-A06-M18-L01-Q03", prompt: "A message tells you to install an unknown APK to protect your bank account. What is the safest response?", options: ["Install it immediately", "Forward it to friends", "Verify independently with the bank and do not install the untrusted file", "Disable all phone security settings"], correctOption: 2, explanation: "An unexpected message is not an authoritative source. Verify through the bank's official app or a trusted contact channel." },
      { id: "CT-A06-M18-L01-Q04", prompt: "Why should you protect the email account connected to your device?", options: ["It can help recover other accounts and services", "It makes the battery last longer", "It replaces the screen lock", "It prevents every application from collecting data"], correctOption: 0, explanation: "Email is often used for account recovery and security notifications, so its protection affects the security of other services." }
    ]
  }

  "CT-A06-M18-L02": {
    "lessonId": "CT-A06-M18-L02",
    "version": "1.0",
    "estimatedMinutes": 12,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A screen lock is the first barrier between a person holding your device and the information already available on it. It does not make a phone impossible to compromise, but it reduces casual and opportunistic access when the device is lost, borrowed or left unattended."
      },
      {
        "type": "heading",
        "text": "Understand the main screen-lock options"
      },
      {
        "type": "paragraph",
        "text": "Most modern phones support a PIN, password, pattern, fingerprint or face-based unlock. A PIN or password is a knowledge factor: something you know. A fingerprint or face check is a biometric factor: something the device measures about you. Some devices combine these methods, but the exact security and fallback behaviour varies by manufacturer and operating-system version."
      },
      {
        "type": "paragraph",
        "text": "A longer, unique PIN or password is generally harder to guess than a short predictable one. Avoid birth years, repeated digits, simple sequences and patterns that are easy to observe. Choose a method you can remember without writing it where another person can easily find it."
      },
      {
        "type": "heading",
        "text": "Biometrics are convenient, not a complete replacement"
      },
      {
        "type": "paragraph",
        "text": "Fingerprint and face unlock can make secure access easier to use. However, the device usually retains a PIN or password as a fallback. That fallback matters: someone who learns or observes it may bypass the convenience layer. Review how your phone behaves after a restart, after several failed attempts and when biometric unlock is temporarily unavailable."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not share your unlock code casually",
        "body": "A person who knows your device passcode may be able to open messages, change account settings, approve actions or access information already available on the device. Treat the code as a private credential."
      },
      {
        "type": "scenario",
        "title": "A phone is borrowed during a busy day",
        "setting": "A small business owner in Ugep gives a colleague a phone briefly to make a call while banking and messaging applications remain signed in.",
        "situation": "The colleague asks for the unlock code and says it is easier than waiting for the owner to unlock the phone each time.",
        "evidence": [
          "The phone contains active personal and business sessions.",
          "The requested access is broader than the task requires.",
          "The owner can place the call or use a guest or temporary mode if supported."
        ],
        "decision": "Should the owner disclose the main device passcode?",
        "consequence": "The colleague may gain access beyond the intended call, and the owner may not know what was viewed or changed.",
        "response": "Unlock the device personally, supervise the specific task, or use a restricted guest or app-pinning feature if supported. Do not disclose the primary passcode."
      },
      {
        "type": "heading",
        "text": "Configure the lock screen carefully"
      },
      {
        "type": "steps",
        "title": "A safer screen-lock setup",
        "items": [
          "Choose a strong PIN or passcode that is not based on easily discovered personal details.",
          "Set the device to lock automatically after a short period of inactivity.",
          "Hide sensitive message previews and one-time codes from the lock screen where possible.",
          "Enable device encryption and secure-startup options when supported.",
          "Keep biometric unlock enabled only if you understand its fallback and emergency behaviour.",
          "Never tell another person your device passcode or store it beside the device."
        ]
      },
      {
        "type": "professional-insight",
        "title": "The lock screen is an access-control boundary",
        "body": "In endpoint security, a screen lock is only one layer. Analysts also consider device encryption, boot integrity, local account privileges, lock-screen notifications, session persistence and the ability to wipe or recover the device. A strong lock screen reduces exposure but does not replace account-level protection."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Make secure access the easy default",
        "body": "Use a strong private passcode, enable automatic locking and limit what can be read or approved from the locked screen."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M18-L02-Q01",
        "prompt": "Why should a phone still have a strong PIN when fingerprint unlock is enabled?",
        "options": [
          "The PIN is often the fallback authentication method",
          "The PIN increases screen brightness",
          "Biometrics remove the need for updates",
          "The PIN makes every app private automatically"
        ],
        "correctOption": 0,
        "explanation": "The device may request the PIN after a restart, failed biometric attempts or other security events. Protect the fallback credential."
      },
      {
        "id": "CT-A06-M18-L02-Q02",
        "prompt": "Which is the safest lock-screen practice?",
        "options": [
          "Use your birth year",
          "Use a unique passcode and hide sensitive previews",
          "Share the PIN with colleagues",
          "Disable automatic locking"
        ],
        "correctOption": 1,
        "explanation": "A unique passcode and reduced lock-screen exposure limit opportunistic access."
      },
      {
        "id": "CT-A06-M18-L02-Q03",
        "prompt": "A colleague only needs to make one call on your phone. What is the better choice?",
        "options": [
          "Give them your passcode",
          "Leave all accounts open and walk away",
          "Unlock it yourself or use a restricted mode if available",
          "Turn off the screen lock permanently"
        ],
        "correctOption": 2,
        "explanation": "Give only the access needed for the task. Avoid sharing the primary device credential."
      }
    ]
  },
  "CT-A06-M18-L03": {
    "lessonId": "CT-A06-M18-L03",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Software updates are a core security control. They can fix weaknesses, improve system stability and update built-in protections. Delaying updates indefinitely leaves a device running software that may no longer receive important security fixes."
      },
      {
        "type": "heading",
        "text": "What an update changes"
      },
      {
        "type": "paragraph",
        "text": "An operating-system update may correct a vulnerability in the way the device handles files, network traffic, permissions or system services. Application updates may fix weaknesses in a browser, messaging app, wallet or banking application. Some updates also change features or compatibility, so read release information when available."
      },
      {
        "type": "paragraph",
        "text": "Not every update is an emergency, and not every update is harmless in every environment. For personal devices, install supported updates through official settings or the application's trusted store. For business-managed devices, follow the organisation's approved update process and test critical workflows where necessary."
      },
      {
        "type": "heading",
        "text": "Why unofficial update links are dangerous"
      },
      {
        "type": "paragraph",
        "text": "A message that claims your phone is outdated and provides a download link is not a trusted update channel. Attackers can imitate device manufacturers, banks or app providers and offer modified installation files. Verify an update by opening device settings or the official application store independently."
      },
      {
        "type": "scenario",
        "title": "A fake urgent Android update",
        "setting": "A learner receives an SMS saying their phone will lose access to mobile banking unless they install a security patch from a shortened link.",
        "situation": "The link opens a page that imitates a familiar device brand and offers an APK file.",
        "evidence": [
          "The update arrived through an unsolicited SMS.",
          "The link is not the phone's built-in update screen.",
          "The page requests installation of an application package.",
          "The bank has not confirmed that the operating system is unsupported."
        ],
        "decision": "Should the learner install the file to avoid losing banking access?",
        "consequence": "The file could be modified software or malware, and installation would bypass the trusted update path.",
        "response": "Close the page. Check the operating-system update screen directly and contact the bank through its official app or a known support number if access is genuinely affected."
      },
      {
        "type": "heading",
        "text": "A safe update routine"
      },
      {
        "type": "steps",
        "title": "Update without taking unnecessary risks",
        "items": [
          "Check for updates in the device's built-in system settings.",
          "Update applications through the official store or approved enterprise management system.",
          "Use a trusted network and keep the device sufficiently charged during major updates.",
          "Back up important information before major operating-system upgrades.",
          "Review the publisher and requested permissions before installing an application update from any alternative source.",
          "Replace devices that no longer receive security updates when practical, especially when they handle sensitive accounts."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "An update notification is not automatically genuine",
        "body": "Do not install software from a message, pop-up or unfamiliar website simply because it uses words such as security patch, system repair or urgent update."
      },
      {
        "type": "professional-insight",
        "title": "Patch management is risk management",
        "body": "Organisations prioritise updates by exposure, exploitability, asset criticality and operational impact. A personal user can apply the same principle: keep supported software current, prioritise critical security updates and avoid untrusted installation channels."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Update through a channel you open yourself",
        "body": "Use built-in settings and trusted application stores. Treat unsolicited download links as unverified until independently confirmed."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M18-L03-Q01",
        "prompt": "Where should you normally check for an Android system update?",
        "options": [
          "A random SMS link",
          "The phone's built-in system settings",
          "A shortened link in a social media comment",
          "An unknown file-sharing page"
        ],
        "correctOption": 1,
        "explanation": "Open the update screen yourself through the operating system's settings rather than trusting an unsolicited link."
      },
      {
        "id": "CT-A06-M18-L03-Q02",
        "prompt": "Why are software updates important?",
        "options": [
          "They guarantee no attack can succeed",
          "They can fix known software weaknesses",
          "They replace backups",
          "They automatically verify every website"
        ],
        "correctOption": 1,
        "explanation": "Updates often include security fixes, though they are only one layer of protection."
      },
      {
        "id": "CT-A06-M18-L03-Q03",
        "prompt": "An SMS offers an urgent security patch as an APK. What should you do?",
        "options": [
          "Install it immediately",
          "Forward it to contacts",
          "Check for updates through the device settings instead",
          "Disable device security"
        ],
        "correctOption": 2,
        "explanation": "Verify update availability through the built-in update mechanism. Do not trust an unsolicited installation file."
      }
    ]
  },
  "CT-A06-M18-L04": {
    "lessonId": "CT-A06-M18-L04",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Malware is software intentionally designed to perform harmful or unauthorised actions. It can steal information, spy on activity, disrupt a device, encrypt files or give an attacker a route into accounts and systems. Understanding how malware reaches a device helps reduce the chance of infection."
      },
      {
        "type": "heading",
        "text": "Common categories of malware"
      },
      {
        "type": "bullet-list",
        "title": "Examples include",
        "items": [
          "Trojans: applications that appear useful or legitimate but perform hidden harmful actions.",
          "Spyware: software designed to collect information or monitor activity without appropriate consent.",
          "Ransomware: malware that blocks access to files or systems, often by encrypting data and demanding payment.",
          "Credential stealers: tools that attempt to capture passwords, session tokens or other authentication data.",
          "Worms: malware capable of spreading between systems, sometimes without a user opening each copy."
        ]
      },
      {
        "type": "paragraph",
        "text": "These categories can overlap. A malicious application may collect credentials and also download additional components. The label matters less than understanding the behaviour, the access it has and the information that may have been exposed."
      },
      {
        "type": "heading",
        "text": "How malware reaches devices"
      },
      {
        "type": "paragraph",
        "text": "Common routes include untrusted application packages, malicious email attachments, deceptive links, compromised websites, unsafe removable media and exploitation of unpatched software. Social engineering often plays a role: a person is persuaded to install a file, enable a powerful permission or ignore a security warning."
      },
      {
        "type": "scenario",
        "title": "A fake loan application requests unusual access",
        "setting": "A trader downloads a loan application from a link shared in a messaging group.",
        "situation": "During setup, the app requests access to contacts, SMS, accessibility features and files before explaining why those permissions are necessary.",
        "evidence": [
          "The application source is not independently verified.",
          "Several requested permissions appear unrelated to the advertised service.",
          "The app pressures the user to grant every permission before use.",
          "There is no clear, trustworthy publisher information."
        ],
        "decision": "Should the user grant all permissions because the app says approval depends on it?",
        "consequence": "Excessive access may expose contacts, messages or other sensitive information. The app's claims do not establish that the permissions are safe.",
        "response": "Stop setup, deny unnecessary permissions and verify the publisher and service independently. If the app cannot be trusted, uninstall it and seek a legitimate provider."
      },
      {
        "type": "heading",
        "text": "Respond carefully to suspected infection"
      },
      {
        "type": "steps",
        "title": "Initial response",
        "items": [
          "Stop entering passwords or payment details on a device you reasonably suspect is compromised.",
          "Use a separate trusted device to secure critical accounts if account theft is suspected.",
          "Review recently installed applications, permissions and device security alerts.",
          "Use reputable built-in or trusted security tools and follow manufacturer guidance.",
          "Preserve relevant evidence if fraud, harassment or a workplace incident may need investigation.",
          "Seek qualified support before resetting a device when important evidence may be lost."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not assume every unusual symptom is malware",
        "body": "Battery drain, heat, pop-ups or slow performance can have many causes. Look for multiple indicators and reliable evidence. Avoid declaring surveillance based on one symptom."
      },
      {
        "type": "professional-insight",
        "title": "Separate indicators from conclusions",
        "body": "Incident responders establish a timeline, identify suspicious processes or applications, examine permissions and network activity where appropriate, and preserve evidence. A factory reset may remove some malicious software but can also destroy useful evidence and does not automatically secure compromised online accounts."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Prevent unsafe installation before trying to clean up",
        "body": "Use trusted sources, limit permissions, keep software updated and investigate unusual behaviour with evidence rather than panic."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M18-L04-Q01",
        "prompt": "What is malware?",
        "options": [
          "Any application that uses mobile data",
          "Software designed to perform harmful or unauthorised actions",
          "A normal system update",
          "A slow internet connection"
        ],
        "correctOption": 1,
        "explanation": "Malware is malicious software. Its behaviour and purpose, not merely its presence on a device, define the risk."
      },
      {
        "id": "CT-A06-M18-L04-Q02",
        "prompt": "A loan app requests access to SMS, contacts and accessibility without a clear reason. What is the safest response?",
        "options": [
          "Grant everything",
          "Share the app with friends",
          "Stop and verify the app and its permissions independently",
          "Disable the device lock"
        ],
        "correctOption": 2,
        "explanation": "Unexpected or excessive permissions are a warning sign. Verify the app before granting access."
      },
      {
        "id": "CT-A06-M18-L04-Q03",
        "prompt": "Why should you be careful before factory-resetting a suspected compromised device?",
        "options": [
          "A reset always exposes passwords",
          "It may destroy evidence needed for an investigation",
          "It automatically recovers stolen funds",
          "It proves who installed malware"
        ],
        "correctOption": 1,
        "explanation": "A reset can remove data and evidence. Consider preservation and account protection before taking irreversible steps."
      }
    ]
  },
  "CT-A06-M18-L05": {
    "lessonId": "CT-A06-M18-L05",
    "version": "1.0",
    "estimatedMinutes": 12,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Devices are often compromised through ordinary-looking actions: installing an untrusted file, reusing a password, approving a remote-access request or leaving a device unlocked. Understanding these routes helps you recognise where a security decision can create unnecessary exposure."
      },
      {
        "type": "heading",
        "text": "Common compromise routes"
      },
      {
        "type": "bullet-list",
        "title": "Pay attention to these routes",
        "items": [
          "Untrusted downloads: modified apps, cracked software and unofficial APK files.",
          "Phishing: fake sign-in pages or attachments that capture credentials or deliver malware.",
          "Excessive permissions: apps granted access to accessibility, notifications, files or other sensitive capabilities without a clear need.",
          "Physical access: an unattended, unlocked or shared device.",
          "Unpatched software: known weaknesses that remain uncorrected.",
          "Remote access abuse: a caller persuades a user to install a remote-control tool or share a session code.",
          "Account compromise: stolen credentials or session tokens let an attacker access cloud services from another device."
        ]
      },
      {
        "type": "heading",
        "text": "A device can be affected without obvious warning"
      },
      {
        "type": "paragraph",
        "text": "Some attacks are noisy, while others are designed to avoid attracting attention. The absence of pop-ups or visible damage does not prove that a device is safe. At the same time, an unfamiliar notification does not prove that an attacker has control. Use account alerts, application history, device settings and trusted security tools to investigate."
      },
      {
        "type": "scenario",
        "title": "A caller asks for remote access to fix a bank problem",
        "setting": "A person receives a call from someone claiming to be a bank support officer.",
        "situation": "The caller says a transfer is pending and instructs the person to install a remote-support application and read out the connection code.",
        "evidence": [
          "The call was unexpected.",
          "The caller is asking for remote control of the device.",
          "The caller wants access while banking applications may be available.",
          "The bank's identity has not been independently verified."
        ],
        "decision": "Should the person install the tool and share the access code?",
        "consequence": "Remote control may allow another person to view the screen, interact with applications or guide the user into approving a transaction.",
        "response": "End the call. Contact the bank using the number on the card or official website reached independently. If remote access was already granted, disconnect the session and secure affected accounts from a trusted device."
      },
      {
        "type": "heading",
        "text": "Reduce the opportunities for compromise"
      },
      {
        "type": "steps",
        "title": "Practical safeguards",
        "items": [
          "Install software only from sources you can verify.",
          "Do not grant accessibility or device-administrator access to unfamiliar applications.",
          "Never share remote-access codes with unsolicited callers.",
          "Use unique passwords and strong authentication for important accounts.",
          "Keep the operating system, browser and applications supported and updated.",
          "Lock the device before handing it to another person.",
          "Review account sessions and connected devices when you notice suspicious activity."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Think in attack paths",
        "body": "A compromise often involves a chain: an attacker establishes contact, gains trust, obtains an initial action or access, then attempts to reach valuable accounts or data. Breaking any link—independent verification, permission denial, session revocation or account protection—can limit the impact."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "The first unsafe action is often preventable",
        "body": "Pause before installing, approving, sharing a code or granting access. Verify the person and the request through a separate trusted channel."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M18-L05-Q01",
        "prompt": "Which request is a strong warning sign of remote-access abuse?",
        "options": [
          "A known colleague asks you to call back",
          "An unsolicited caller asks you to install remote-control software and share a code",
          "Your phone displays a normal system update",
          "A trusted app requests an expected update"
        ],
        "correctOption": 1,
        "explanation": "An unsolicited caller seeking remote control can gain access to sensitive screens and actions. Verify independently."
      },
      {
        "id": "CT-A06-M18-L05-Q02",
        "prompt": "Can a device be compromised without obvious pop-ups?",
        "options": [
          "No, malware always announces itself",
          "Yes, some attacks are designed to be quiet",
          "Only when the screen is broken",
          "Only on public Wi-Fi"
        ],
        "correctOption": 1,
        "explanation": "Some malicious activity is deliberately quiet. Use reliable evidence and account alerts rather than relying on visible symptoms alone."
      },
      {
        "id": "CT-A06-M18-L05-Q03",
        "prompt": "What is a good way to interrupt a social-engineering attack path?",
        "options": [
          "Share the code quickly",
          "Verify the request through a separate trusted channel",
          "Install the suggested app",
          "Disable all account alerts"
        ],
        "correctOption": 1,
        "explanation": "Independent verification breaks the attacker's attempt to control the conversation and decision."
      }
    ]
  },
  "CT-A06-M18-L06": {
    "lessonId": "CT-A06-M18-L06",
    "version": "1.0",
    "estimatedMinutes": 12,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Device security becomes more reliable when it is part of a repeatable routine. A routine reduces dependence on memory and helps you notice changes before they become serious incidents."
      },
      {
        "type": "heading",
        "text": "Daily, weekly and occasional checks"
      },
      {
        "type": "bullet-list",
        "title": "A practical schedule",
        "items": [
          "Daily: lock the device when not in use, avoid unknown links and do not approve unexpected prompts.",
          "Weekly: review recent downloads and remove applications you no longer need.",
          "Monthly: check for operating-system and application updates, review sensitive permissions and confirm backups are working.",
          "After a suspicious event: review account sessions, change exposed credentials from a trusted device and preserve relevant evidence.",
          "When replacing a device: transfer data through trusted tools, secure the new device and wipe the old one using the manufacturer's instructions."
        ]
      },
      {
        "type": "paragraph",
        "text": "The schedule is a guide, not a guarantee. Critical updates or suspicious activity should be addressed when discovered rather than waiting for a monthly check. Business devices may need a formal policy, central management and documented responsibilities."
      },
      {
        "type": "heading",
        "text": "Backups are part of device security"
      },
      {
        "type": "paragraph",
        "text": "A backup helps you recover information after loss, damage, theft or some forms of malware. It is only useful if it is current, restorable and protected. Secure the account that stores the backup, use available encryption controls and periodically confirm that important files can actually be restored."
      },
      {
        "type": "scenario",
        "title": "A phone is lost while travelling",
        "setting": "A learner travelling between Calabar and Ugep realises their phone is missing.",
        "situation": "The device contains active email, messaging and financial app sessions.",
        "evidence": [
          "The phone may be outside the learner's physical control.",
          "The learner can access email and mobile accounts from another trusted device.",
          "Remote location and locking features may be available if configured earlier."
        ],
        "decision": "What should the learner do first?",
        "consequence": "Waiting may allow someone who obtains the device to attempt access, while panic actions can make recovery harder.",
        "response": "Use a trusted device to locate or lock the phone if the feature is available, contact the mobile provider if the SIM may be misused, secure critical accounts and review active sessions. Report theft where appropriate and preserve relevant information."
      },
      {
        "type": "heading",
        "text": "Prepare before an incident happens"
      },
      {
        "type": "steps",
        "title": "Create your personal device-security checklist",
        "items": [
          "Confirm that the screen lock and automatic-lock settings are enabled.",
          "Know where to find the official update screen.",
          "Know how to locate, lock or erase the device remotely, if supported.",
          "Keep recovery methods for email and critical accounts current.",
          "Protect backups and test that important data can be restored.",
          "Keep a record of device make, model and IMEI in a secure place for legitimate support or theft reporting.",
          "Know how to contact your mobile provider and financial institutions through trusted channels."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "An IMEI is an identifier, not a live tracking tool",
        "body": "An IMEI can help identify a mobile device in legitimate carrier or law-enforcement processes. It does not let an ordinary person independently see the phone's live GPS location. Use official device-finding features for location where available."
      },
      {
        "type": "professional-insight",
        "title": "A routine creates evidence of normal behaviour",
        "body": "When users know which apps are installed, which permissions are expected and which accounts are connected, unusual changes are easier to identify. Organisations can extend this into an asset register, patch schedule, mobile-device policy and incident-response checklist."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Prepare while the device is still in your hands",
        "body": "A secure device routine combines prevention, recovery preparation and periodic review. Do not wait until a phone is missing to learn how its recovery controls work."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M18-L06-Q01",
        "prompt": "Why should you test backups instead of only enabling them?",
        "options": [
          "A backup may be incomplete or impossible to restore",
          "Testing makes the device waterproof",
          "Backups prevent all phishing",
          "Testing replaces screen locks"
        ],
        "correctOption": 0,
        "explanation": "A backup is valuable only if it contains the information you need and can be restored when required."
      },
      {
        "id": "CT-A06-M18-L06-Q02",
        "prompt": "What is an IMEI primarily used for?",
        "options": [
          "Showing live GPS location to anyone",
          "Identifying a mobile device in legitimate carrier or support processes",
          "Unlocking every phone",
          "Recovering a wallet phrase"
        ],
        "correctOption": 1,
        "explanation": "IMEI is a device identifier. It is not a public live-location tracking service."
      },
      {
        "id": "CT-A06-M18-L06-Q03",
        "prompt": "When should you learn how to remotely lock a device?",
        "options": [
          "Only after it is stolen",
          "Before an incident, while you still have access",
          "After deleting all backups",
          "Only when someone sends a suspicious link"
        ],
        "correctOption": 1,
        "explanation": "Prepare recovery and remote-lock options in advance so you can respond quickly if a device goes missing."
      }
    ]
  }
,
};

export function getAcademyLessonContent(lessonId: string) {
  return ACADEMY_LESSON_CONTENT[lessonId];
}
