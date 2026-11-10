import type { AcademyLessonContentRecord } from "./lesson-content";

export const ACADEMY_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A06-M18-L01": {
    lessonId: "CT-A06-M18-L01",
    version: "1.0",
    estimatedMinutes: 22,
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

      { type: "heading", text: "Understand what you are protecting" },
      { type: "paragraph", text: "Start by identifying the device's role and the information it can reach. A personal phone may hold family photographs, identity documents, saved payment methods and active messaging sessions. A work laptop may connect to customer records, internal systems or administrator tools. A shared tablet may contain several people's accounts. The more valuable the access, the more carefully the device should be configured and monitored." },
      { type: "bullet-list", title: "Map your device's exposure", items: ["Identify the accounts that remain signed in, especially email, banking, cloud storage and work services.", "Check whether the device stores identity documents, financial records, private photographs or confidential work files.", "Identify who can physically use the device and whether separate user profiles are available.", "Consider what would happen if the device were lost, stolen, borrowed or left unlocked.", "Check which other accounts can be recovered through the device's email address or phone number."] },
      { type: "heading", text: "Use the security features your device supports" },
      { type: "paragraph", text: "Modern phones and computers may provide storage encryption, secure boot, application sandboxing, biometric authentication, security chips and remote management. Availability and implementation differ by model and operating-system version. Keep supported protections enabled and consult the manufacturer's official documentation rather than installing unknown utilities that claim to activate advanced security features." },
      { type: "paragraph", text: "Encryption helps protect stored information when a device is powered off or otherwise inaccessible, but it does not make an unlocked, actively used device immune to misuse. If someone can use an unlocked session, they may be able to view information that the device has already decrypted for normal use. A strong screen lock, timely locking and careful physical control therefore remain important." },
      { type: "heading", text: "Choose applications and permissions carefully" },
      { type: "paragraph", text: "Before installing an application, check its publisher, purpose, reputation, update history and whether it is distributed through an official store or the device manufacturer's approved channel. Read the requested permissions and ask whether they make sense for the application's function. A torch application generally has no obvious need to read contacts or access the microphone. However, context matters: navigation software may reasonably need location while it is providing directions." },
      { type: "paragraph", text: "Review permissions periodically because needs change and applications can add features. Restrict background access where practical, remove unused applications and avoid granting accessibility, device-administrator or configuration-profile privileges to software you do not fully trust. These permissions can provide powerful capabilities, so investigate why they are requested before approving them." },
      { type: "heading", text: "Separate personal, work and shared use" },
      { type: "paragraph", text: "Using one device for many roles is convenient, but it can concentrate risk. Follow workplace rules for work accounts and files, and do not install unapproved remote-support or management tools. On shared computers, use separate user accounts where possible, avoid saving passwords, sign out after each session and do not leave sensitive documents in shared folders. When lending a phone, use a guest or app-pinning feature if supported and avoid handing over an unlocked session containing private accounts." },
      { type: "callout", tone: "warning", title: "Public charging and unknown accessories", body: "Use your own charger and a trusted power adapter where possible. If a device asks whether to trust a connected computer or accessory, do not approve the connection unless you recognise it and intend to share data. A charging opportunity is not a reason to grant access to files or device management." },
      { type: "heading", text: "Plan for loss before it happens" },
      { type: "paragraph", text: "Know how to locate, lock or erase your device using the manufacturer's official service. Configure these features in advance and protect the account that controls them with strong authentication. Keep backups of important information, verify that backups complete and protect the backup account. A backup that cannot be restored, or an account that an attacker can access, offers less protection than expected." },
      { type: "steps", title: "A simple monthly device review", items: ["Check for operating-system and application updates using official settings.", "Review the application list and remove anything unfamiliar or no longer needed.", "Review permissions for camera, microphone, location, contacts, files and accessibility.", "Confirm that automatic locking and a strong screen lock are enabled.", "Check that device-finding and backup features work and that their controlling accounts are protected.", "Review signed-in accounts and remove old devices or sessions you no longer recognise.", "Confirm that important information can be restored from a protected backup."] },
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
  },

  "CT-A06-M18-L02": {
    "lessonId": "CT-A06-M18-L02",
    "version": "1.0",
    "estimatedMinutes": 22,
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
        "type": "heading",
        "text": "Choose a lock method that resists guessing and observation"
      },
      {
        "type": "paragraph",
        "text": "A numeric PIN can be secure when it is sufficiently long, unique and not predictable. A longer alphanumeric password may offer stronger resistance, although it can be slower to enter. Avoid reusing an ATM PIN, banking password or a code used elsewhere. Do not choose a sequence that someone can infer from your birthday, address, phone number or public profile. When entering a passcode in public, shield the screen from nearby observers."
      },
      {
        "type": "paragraph",
        "text": "Patterns can be convenient, but repeated use may leave visible marks on a screen and simple shapes can be easy to guess. If you use a pattern, choose one that is not obvious and keep the screen clean. A device may limit attempts or introduce delays after repeated failures, but do not rely on those controls as a reason to choose a weak code."
      },
      {
        "type": "heading",
        "text": "Understand biometric unlock and its limits"
      },
      {
        "type": "paragraph",
        "text": "Fingerprint and face recognition are designed to make unlocking convenient while keeping biometric templates within protected device components where supported. Their implementation differs across devices. Some face-unlock systems provide stronger protection than others, so consult the manufacturer's documentation to understand whether the feature is intended for high-security use. Biometrics should complement a strong fallback passcode, not encourage you to share that passcode."
      },
      {
        "type": "paragraph",
        "text": "Biometric access can also behave differently during travel, after a restart, after multiple failed attempts or when the device detects certain security conditions. Learn how to use the passcode fallback and how your device's emergency or lockdown options work. Do not assume that every biometric system offers identical protection or legal treatment in every jurisdiction."
      },
      {
        "type": "heading",
        "text": "Reduce what can be done from a locked screen"
      },
      {
        "type": "bullet-list",
        "title": "Review lock-screen exposure",
        "items": [
          "Hide message content and one-time verification codes from notifications when the device is locked.",
          "Review whether calls, quick replies, payment controls or smart-home actions can be used without unlocking.",
          "Disable lock-screen shortcuts you do not need, especially if they expose sensitive functions.",
          "Set automatic locking to a short, practical interval and lock the device manually before putting it away.",
          "Check whether sensitive information appears on connected watches, car displays or other paired devices."
        ]
      },
      {
        "type": "paragraph",
        "text": "A lock screen may display useful information without unlocking the device. That convenience can also expose private messages, appointment details, account alerts or one-time codes to someone nearby. Configure notifications to show less detail while locked, and remember that paired devices may display the same information."
      },
      {
        "type": "heading",
        "text": "Use stronger access controls for work and shared devices"
      },
      {
        "type": "paragraph",
        "text": "For work devices, follow the organisation's device policy. It may require a minimum passcode length, automatic lock timing, encryption, multi-factor authentication or device management. Do not bypass these settings for convenience. On a shared computer, use an individual operating-system account and lock the session whenever you step away. Signing out of a website does not replace locking the entire device when other applications remain open."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not use one code for every purpose",
        "body": "Reusing your device passcode as a bank PIN or account password increases the impact if someone observes or obtains it. Keep device unlock credentials separate from financial and online account credentials."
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
    ,
      {
        "id": "CT-A06-M18-L02-Q04",
        "prompt": "Why should sensitive message previews be hidden on a locked device?",
        "options": [
          "They can expose private information or verification codes to someone nearby",
          "They make the battery charge faster",
          "They prevent all malware",
          "They replace a screen lock"
        ],
        "correctOption": 0,
        "explanation": "Lock-screen previews can reveal private content or codes without requiring the device to be unlocked."
      }
    ]
  },
  "CT-A06-M18-L03": {
    "lessonId": "CT-A06-M18-L03",
    "version": "1.0",
    "estimatedMinutes": 22,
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
        "type": "heading",
        "text": "Understand the different kinds of updates"
      },
      {
        "type": "paragraph",
        "text": "Operating-system updates protect the core software that manages device hardware, accounts, files and network connections. Application updates protect individual programmes such as browsers, messaging tools, banking applications and cryptocurrency wallets. Firmware updates may protect components such as routers, storage devices and other connected equipment. Updating only one layer does not update every other layer."
      },
      {
        "type": "bullet-list",
        "title": "Updates may include",
        "items": [
          "Security patches that correct weaknesses attackers could exploit.",
          "Stability fixes that reduce crashes or unexpected behaviour.",
          "Privacy and permission changes that affect how applications access data.",
          "Compatibility improvements for newer services, networks or hardware.",
          "Feature changes that may alter menus, settings or the way a task is completed."
        ]
      },
      {
        "type": "heading",
        "text": "Why delays create exposure"
      },
      {
        "type": "paragraph",
        "text": "When a vulnerability becomes publicly known, attackers may develop or reuse methods to target devices that have not received the relevant fix. A device does not become compromised simply because an update is pending, but leaving important updates uninstalled can extend the period during which a known weakness remains available. Devices that handle banking, identity information, business systems or cryptocurrency should receive particular attention."
      },
      {
        "type": "paragraph",
        "text": "Some devices stop receiving security updates after the manufacturer or software provider ends support. An old device may continue to work normally while its known weaknesses remain unpatched. Check the support status of the exact model and operating-system version. If it is no longer supported, reduce sensitive use and plan to move important accounts to a supported device when practical."
      },
      {
        "type": "heading",
        "text": "Prepare for updates safely"
      },
      {
        "type": "steps",
        "title": "Before a major update",
        "items": [
          "Confirm that the update is offered through the device's own settings or an official manufacturer channel.",
          "Check the model, operating-system version and release notes so you understand what is being installed.",
          "Back up important files and confirm that the backup is recent and recoverable.",
          "Ensure the device has sufficient battery or is connected to reliable power.",
          "Use a trusted network and allow enough time for the update and restart to complete.",
          "For a work-managed device, follow IT instructions and do not bypass approved testing or change windows."
        ]
      },
      {
        "type": "paragraph",
        "text": "A backup is important before a major upgrade because unexpected interruptions, compatibility problems or user mistakes can affect access to information. A backup should be protected by a strong account and, where possible, a separate recovery method. Do not assume that synchronisation is the same as a complete backup: deleting a file in one place may also delete the synchronised copy."
      },
      {
        "type": "heading",
        "text": "What to do when an update fails"
      },
      {
        "type": "paragraph",
        "text": "If an update fails, note the exact error and use the manufacturer's official troubleshooting guidance. Check available storage, network stability, battery level and device compatibility. Do not respond to a failed update by downloading a supposed repair tool from an advertisement, unsolicited message or unknown forum attachment. If the device is managed by an organisation, contact its IT team."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Authenticity matters as much as urgency",
        "body": "A genuine update should be verifiable through a trusted update mechanism. A countdown, warning logo or message claiming that an account will be blocked does not make a download link legitimate."
      },
      {
        "type": "heading",
        "text": "Build an update habit"
      },
      {
        "type": "paragraph",
        "text": "Enable automatic updates where appropriate and where the device is supported. Review update notifications rather than dismissing them indefinitely. For critical devices, schedule regular checks and make sure that applications which handle money, identity or work data are also kept current. If you manage several devices, maintain a simple inventory showing each device, its software version, support status and last update date."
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
    ,
      {
        "id": "CT-A06-M18-L03-Q04",
        "prompt": "Where should you obtain operating-system security updates?",
        "options": [
          "An unknown link in a message",
          "The device's official update settings or manufacturer-supported source",
          "A random file-sharing group",
          "A pop-up claiming your phone is infected"
        ],
        "correctOption": 1,
        "explanation": "Official update channels help ensure that updates are authentic and appropriate for the device."
      }
    ]
  },
  "CT-A06-M18-L04":   {
    "lessonId": "CT-A06-M18-L04",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Malware is software intentionally designed to perform harmful or unauthorised actions. It may steal information, monitor activity, disrupt a device, encrypt files or create an unauthorised route into accounts and systems. This lesson explains the main forms of malware, how infection happens, what warning signs mean and how to respond without making the situation worse."
      },
      {
        "type": "heading",
        "text": "What malware can do"
      },
      {
        "type": "paragraph",
        "text": "Malware is a broad term rather than the name of one particular virus. Its purpose may be to compromise confidentiality (exposing information), integrity (changing or damaging information) or availability (preventing access to a device or service). Some malware is designed for one task; other campaigns combine several behaviours or download additional components after installation."
      },
      {
        "type": "heading",
        "text": "Common malware categories"
      },
      {
        "type": "bullet-list",
        "title": "Recognise the different forms",
        "items": [
          "Trojans disguise malicious behaviour inside software that appears useful or legitimate.",
          "Spyware collects information or monitors activity without appropriate consent. Some forms target messages, browsing or credentials.",
          "Ransomware blocks access to files or systems, often by encrypting data and demanding payment. Paying does not guarantee recovery.",
          "Keyloggers attempt to record keystrokes, potentially capturing passwords and other sensitive entries.",
          "Adware displays intrusive advertising; some variants also track users or redirect browsing.",
          "Worms can spread between systems, sometimes without a user opening each copy.",
          "Malicious browser extensions may read page content, alter searches or access data beyond what their function requires.",
          "Stalkerware is a form of monitoring software used to track another person's activity without their informed consent. It can create serious personal-safety risks."
        ]
      },
      {
        "type": "paragraph",
        "text": "These categories can overlap. A Trojan may install spyware; a credential stealer may also collect session tokens. Focus on what the software can access and what may have been exposed, rather than relying only on its label."
      },
      {
        "type": "heading",
        "text": "How devices become infected"
      },
      {
        "type": "bullet-list",
        "title": "Common infection routes",
        "items": [
          "Untrusted APKs, cracked software, modified applications and fake utility tools.",
          "Attachments or links in phishing emails, SMS messages and messaging apps.",
          "Fake updates that imitate operating-system, browser, banking or security notices.",
          "Compromised websites or deceptive advertisements that lead to unsafe downloads.",
          "Removable storage or files transferred from an already infected device.",
          "Exploitation of unpatched software or insecure services.",
          "Misuse of powerful permissions, accessibility services, device-administrator privileges or browser extensions.",
          "Compromised accounts that allow an attacker to access cloud files, sessions or synchronised data."
        ]
      },
      {
        "type": "paragraph",
        "text": "Social engineering often creates the opening. A person may be told that an urgent security update, loan approval, delivery notice or account verification requires an installation or permission. The message's urgency does not make the file trustworthy. Verify the publisher and purpose through a separate official channel."
      },
      {
        "type": "scenario",
        "title": "A fake loan application requests unusual access",
        "setting": "A small-business trader receives a loan offer through a messaging group and downloads an APK from a link.",
        "situation": "During setup, the application demands access to contacts, SMS, files and accessibility features before explaining why those permissions are necessary. It says the loan will be rejected unless every request is approved.",
        "evidence": [
          "The download source is not independently verified.",
          "The requested access appears excessive for the advertised service.",
          "The app pressures the user to approve permissions immediately.",
          "The publisher and privacy information cannot be confirmed."
        ],
        "decision": "Should the trader grant every permission to continue the application?",
        "consequence": "Excessive access may expose contacts, messages, files or account activity. The app's claims do not prove that the permissions are legitimate.",
        "response": "Stop the setup. Do not grant unnecessary permissions or enter financial credentials. Verify the lender and application through independently located official channels; if the app cannot be verified, do not use it and remove it safely."
      },
      {
        "type": "heading",
        "text": "Warning signs: investigate, do not jump to conclusions"
      },
      {
        "type": "bullet-list",
        "title": "Indicators worth checking",
        "items": [
          "Unfamiliar applications, browser extensions or device-management profiles appear without a clear explanation.",
          "Unexpected pop-ups, redirects, changed browser settings or repeated security warnings occur.",
          "An app has permissions or privileged access that do not match its purpose.",
          "Security settings, accessibility permissions or administrator controls change unexpectedly.",
          "Accounts report unfamiliar sign-ins, password-reset requests or sessions you do not recognise.",
          "Files become inaccessible, names change unexpectedly or a ransom message appears.",
          "A reputable security tool reports a specific threat or unusual activity."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "One symptom is not proof of infection",
        "body": "Battery drain, overheating, high data use or slow performance can have ordinary causes such as ageing batteries, background updates or poorly optimised apps. Treat them as prompts to investigate, not proof that someone is spying on you."
      },
      {
        "type": "heading",
        "text": "Respond safely to suspected malware"
      },
      {
        "type": "steps",
        "title": "A measured first-response process",
        "items": [
          "Stop entering passwords, payment details or recovery information on a device you reasonably suspect is compromised.",
          "If there is active suspicious activity or a device is spreading malware, disconnect it from Wi-Fi and mobile data where safe and practical. Do not destroy or alter evidence unnecessarily.",
          "Use a separate trusted device to secure important accounts if credentials or sessions may have been exposed. Change affected passwords, revoke unfamiliar sessions and review recovery methods.",
          "Contact your bank or payment provider promptly through an independently verified channel if financial details or transactions may be affected.",
          "Review recently installed apps, permissions, browser extensions and device security alerts. Use built-in protections or reputable security software obtained from an official source.",
          "Preserve relevant messages, screenshots, dates, alerts and transaction references if fraud, harassment or a workplace incident may require investigation.",
          "Seek qualified technical assistance when the device is managed by an employer, the threat persists, or the incident involves sensitive data or personal safety.",
          "Consider a reset or reinstallation only after weighing evidence preservation and backup safety. A reset does not automatically secure compromised online accounts."
        ]
      },
      {
        "type": "paragraph",
        "text": "Avoid installing a random cleaner or antivirus app advertised by a pop-up or an unknown support contact. Such offers can be another route to infection. Use the device maker's guidance, built-in security features and reputable vendors; no single scanner can guarantee that every threat will be detected."
      },
      {
        "type": "heading",
        "text": "Special care when monitoring or stalkerware is suspected"
      },
      {
        "type": "paragraph",
        "text": "If you suspect a partner, family member or another person is using monitoring software to control or track you, prioritise personal safety. Abruptly removing the software or changing settings may alert the person and increase risk. If possible, use a safer device they cannot access to contact a trusted support organisation or qualified professional and plan next steps. Do not investigate in a way that places you at greater risk."
      },
      {
        "type": "professional-insight",
        "title": "Separate indicators, evidence and conclusions",
        "body": "A careful response establishes a timeline, identifies the affected device and accounts, reviews suspicious applications and privileges, and preserves relevant evidence. Technical indicators should be corroborated. Containment, malware removal, account recovery and incident reporting are related but separate tasks."
      },
      {
        "type": "callout",
        "tone": "principle",
        "title": "Protect the account as well as the device",
        "body": "Removing malicious software does not undo data already copied, revoke stolen sessions or recover money automatically. Secure exposed accounts and contact affected providers independently."
      },
      {
        "type": "practical-action",
        "title": "Complete a malware-readiness check",
        "items": ["Review your device's installed applications and permissions, confirm automatic security updates are enabled where practical, remove software you no longer need, and identify the official support route for your device and bank. Keep a separate, reliable backup of important files."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify first, contain carefully, recover completely",
        "body": "Use trusted sources, limit permissions, investigate multiple indicators and secure any accounts or information that may have been exposed."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M18-L04-Q01",
        "prompt": "Which statement best describes malware?",
        "options": [
          "Any app that uses mobile data",
          "Software designed to perform harmful or unauthorised actions",
          "A normal operating-system update",
          "A weak Wi-Fi signal"
        ],
        "correctOption": 1,
        "explanation": "Malware is malicious software. Its harmful purpose or behaviour distinguishes it from ordinary applications and device activity."
      },
      {
        "id": "CT-A06-M18-L04-Q02",
        "prompt": "A loan app from an unverified link demands contacts, SMS and accessibility access without a clear reason. What is the safest response?",
        "options": [
          "Grant everything because the offer is urgent",
          "Forward the APK to friends for testing",
          "Stop, avoid granting access and verify the provider independently",
          "Disable built-in security protections"
        ],
        "correctOption": 2,
        "explanation": "Unverified origin, excessive permissions and pressure are warning signs. Verify the publisher and necessity before installing or granting access."
      },
      {
        "id": "CT-A06-M18-L04-Q03",
        "prompt": "Your phone becomes hot and its battery drains quickly. What should you conclude?",
        "options": [
          "It is definitely infected with spyware",
          "The phone has been hacked by a specific person",
          "These symptoms justify checking, but do not prove malware by themselves",
          "A factory reset is always the first step"
        ],
        "correctOption": 2,
        "explanation": "Battery and performance symptoms have many possible causes. Look for corroborating indicators and use trusted checks rather than assuming infection."
      },
      {
        "id": "CT-A06-M18-L04-Q04",
        "prompt": "If malware may have captured your account password, what is an important recovery step after containing the device?",
        "options": [
          "Assume uninstalling the app revokes all sessions",
          "Use a separate trusted device to change the exposed password and review active sessions",
          "Share the password with the app's support contact",
          "Ignore account alerts until the phone works normally"
        ],
        "correctOption": 1,
        "explanation": "Removing malware does not reverse credential theft or revoke existing sessions. Secure the online account separately from a trusted device."
      }
    ]
  },
  "CT-A06-M18-L05":   {
    "lessonId": "CT-A06-M18-L05",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A device can be compromised through a chain of small decisions or technical weaknesses. An attacker may exploit an untrusted download, trick someone into revealing a password, abuse excessive app permissions, take advantage of an unpatched vulnerability or gain physical access to an unlocked phone. Learning these attack paths helps you interrupt them before valuable information or accounts are exposed."
      },
      {
        "type": "heading",
        "text": "Understand the attack path"
      },
      {
        "type": "paragraph",
        "text": "A compromise is not always a single dramatic event. It may begin with a message, a download or a reused password. The attacker then tries to gain an initial foothold, increase access, collect information, move into other accounts or maintain access. Not every incident follows the same sequence, but thinking in stages helps identify where to stop it."
      },
      {
        "type": "steps",
        "title": "A simplified compromise sequence",
        "items": [
          "Contact or opportunity: an attacker sends a message, advertises a fake service, exposes a malicious file or searches for a vulnerable system.",
          "Initial access: a person opens a malicious attachment, installs an unsafe app, enters credentials on a fake page or an attacker exploits a software weakness.",
          "Expanded access: the attacker abuses permissions, stolen sessions, weak authentication or access to other connected accounts.",
          "Impact: information may be copied, files disrupted, money stolen, accounts misused or the device enrolled in further malicious activity.",
          "Persistence or repeat access: stolen credentials, recovery methods or remaining sessions may allow the attacker to return even after one suspicious app is removed."
        ]
      },
      {
        "type": "heading",
        "text": "Common ways devices become compromised"
      },
      {
        "type": "bullet-list",
        "title": "Recognise the route and the protective action",
        "items": [
          "Untrusted downloads: modified apps, cracked software and unofficial APK files can contain hidden code. Verify the publisher and source; do not disable protections to force an installation.",
          "Phishing and fake sign-in pages: links can lead to pages that collect passwords or authentication codes. Reach important services through a known app or independently typed address.",
          "Excessive permissions: an app may request access to contacts, SMS, accessibility, notifications, microphone or files without a clear need. Deny unnecessary access and review permissions regularly.",
          "Unpatched software: outdated operating systems, browsers and apps may contain known weaknesses. Install updates through official settings and replace software that is no longer supported.",
          "Weak or reused passwords: a password exposed in one service may be tried elsewhere. Use unique passwords and multi-factor authentication, especially for email and financial accounts.",
          "Remote-access manipulation: an unsolicited caller may persuade a user to install a remote-control tool or reveal a session code. Never grant access based on an unexpected call.",
          "Physical access: an unlocked or unattended device can expose messages, files, payment apps and account sessions. Use a strong screen lock and avoid sharing unlock credentials.",
          "Insecure backups and synchronisation: cloud accounts or shared computers may expose copies of files even when the phone itself is protected. Secure the account and review who can access shared data.",
          "Unsafe accessories and removable media: unknown storage devices or accessories may introduce risk or expose data. Use trusted equipment and avoid connecting unknown media to important devices."
        ]
      },
      {
        "type": "heading",
        "text": "How attackers combine techniques"
      },
      {
        "type": "paragraph",
        "text": "Several routes can be combined. A fake delivery message may lead to a counterfeit website; the page may collect a password; the attacker may then attempt to sign in to the victim's email and reset other accounts. In another case, a fake support caller may use information from a phishing message to sound convincing before requesting remote access. A familiar logo, accurate personal detail or convincing caller ID does not prove the request is genuine."
      },
      {
        "type": "scenario",
        "title": "A fake support call follows a suspicious banking message",
        "setting": "A small-business owner in Port Harcourt receives an SMS claiming that a bank transfer has been placed on hold.",
        "situation": "A caller soon claims to be from the bank's fraud team. The caller knows the approximate transfer amount, asks the owner to install a remote-support app and requests the connection code to 'reverse the block'.",
        "evidence": [
          "The SMS link was not independently verified.",
          "The caller contacted the owner unexpectedly.",
          "The caller requests remote control while banking services are accessible.",
          "Knowing a transaction amount does not authenticate the caller.",
          "The bank's identity and the alleged hold have not been confirmed through an official channel."
        ],
        "decision": "Should the owner install the tool and share the code to release the transfer?",
        "consequence": "Remote access could expose screens and notifications or enable the caller to guide the owner into approving actions. The SMS and call may be parts of one coordinated social-engineering attempt.",
        "response": "End the call and do not share a code. Contact the bank using the number on the card or an official channel reached independently. If remote access was already granted, end the session, disconnect the device if active misuse is suspected, contact the bank promptly and secure accounts from a separate trusted device."
      },
      {
        "type": "heading",
        "text": "Recognise when a device or account may be at risk"
      },
      {
        "type": "bullet-list",
        "title": "Signals that deserve investigation",
        "items": [
          "An unfamiliar app, extension or device profile appears after a download or support interaction.",
          "A login alert, password-reset message or new session appears that you cannot explain.",
          "An app requests privileges that do not match its purpose.",
          "Security settings or recovery details change without your action.",
          "A remote-access session is active unexpectedly or an unknown person has seen your screen.",
          "A trusted security tool reports a specific threat or unusual activity."
        ]
      },
      {
        "type": "paragraph",
        "text": "No single symptom proves that a device has been compromised. Battery drain, heat, slow performance and high data use can have ordinary explanations. Compare the timing of symptoms with recent downloads, messages, account alerts and settings changes. Use trusted checks and seek qualified help when evidence is unclear."
      },
      {
        "type": "heading",
        "text": "Interrupt the attack at the right point"
      },
      {
        "type": "steps",
        "title": "Protect yourself before and after a suspicious event",
        "items": [
          "Pause before opening an unexpected attachment, installing a file, granting a permission or approving a sign-in prompt.",
          "Verify the sender, organisation and purpose through a contact route you locate independently.",
          "Use official app stores and publisher links; keep the operating system, browser and apps updated.",
          "Use unique passwords, multi-factor authentication and a strong device lock. Protect the email account used to recover other accounts.",
          "Review app permissions, active account sessions and connected devices when something unexpected occurs.",
          "If compromise is suspected, stop entering sensitive information and disconnect network access when active harm is occurring and it is safe to do so.",
          "Use a separate trusted device to change exposed passwords, revoke unfamiliar sessions and contact banks or service providers.",
          "Preserve relevant evidence and seek technical support before irreversible steps such as a factory reset, especially where fraud or workplace data is involved."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A security code is not a support code",
        "body": "One-time passwords, authenticator approvals, recovery codes and remote-access session codes can enable access or authorise actions. Do not disclose them to unsolicited callers or enter them into pages reached through suspicious links."
      },
      {
        "type": "professional-insight",
        "title": "Defence in depth breaks attack chains",
        "body": "No single control prevents every compromise. Independent verification, least-privilege permissions, timely patching, unique credentials, strong authentication, backups and session monitoring provide overlapping protections. If one control fails, another may limit the attacker's progress."
      },
      {
        "type": "practical-action",
        "title": "Map your own device's exposure",
        "items": ["Choose one important device. Review its installed apps and permissions, confirm its operating system is supported and updated, check the security of the email account linked to it, and identify the official support contact for your bank or device maker. Remove unnecessary apps and write down one safe action you would take if you received an unexpected remote-access request."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Break the chain before access becomes impact",
        "body": "Do not let urgency replace verification. Check the source, limit access, protect credentials and respond to suspicious activity through trusted channels."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M18-L05-Q01",
        "prompt": "Which sequence best describes a common social-engineering compromise?",
        "options": [
          "A verified update, a normal restart and a secure backup",
          "A deceptive message, an unsafe action, access to information and possible account misuse",
          "A strong password, a screen lock and a security review",
          "A device warranty check followed by a software update"
        ],
        "correctOption": 1,
        "explanation": "Attackers often use a deceptive contact to persuade someone to take an unsafe action, then try to use the resulting access or information."
      },
      {
        "id": "CT-A06-M18-L05-Q02",
        "prompt": "An unsolicited caller asks you to install remote-control software and read out its connection code. What should you do?",
        "options": [
          "Share the code because the caller knows your bank name",
          "Install it but keep the screen brightness low",
          "Refuse, end the call and verify the claim with the organisation independently",
          "Send the code to a friend for approval"
        ],
        "correctOption": 2,
        "explanation": "Remote access can expose information and allow interaction with the device. An unexpected caller must not be trusted with control."
      },
      {
        "id": "CT-A06-M18-L05-Q03",
        "prompt": "Why is reusing a password across several accounts dangerous?",
        "options": [
          "A password exposed in one service may be tried against other accounts",
          "It makes the device battery drain faster",
          "It prevents software updates",
          "It automatically disables screen locks"
        ],
        "correctOption": 0,
        "explanation": "Credential reuse allows attackers to try exposed passwords on other services. Unique passwords reduce this chain of risk."
      },
      {
        "id": "CT-A06-M18-L05-Q04",
        "prompt": "You suspect a device and an online account may both be compromised. What is a sound response?",
        "options": [
          "Only uninstall the last app and assume everything is safe",
          "Use a separate trusted device to secure the account, revoke unfamiliar sessions and seek device support",
          "Share your recovery codes with the caller",
          "Immediately delete all evidence"
        ],
        "correctOption": 1,
        "explanation": "Device cleanup does not automatically secure online accounts. Protect credentials and sessions separately, while preserving useful evidence."
      }
    ]
  },
  "CT-A06-M18-L06":   {
    "lessonId": "CT-A06-M18-L06",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Device security becomes more reliable when it is part of a repeatable routine. A good routine protects the device, the accounts connected to it and the information stored on it. It also prepares you to respond calmly if a phone is lost, stolen, damaged or suspected of compromise."
      },
      {
        "type": "heading",
        "text": "Build a routine around everyday habits"
      },
      {
        "type": "bullet-list",
        "title": "Daily habits",
        "items": [
          "Lock your device whenever it is not in use and set automatic locking after a short period.",
          "Do not leave a phone, tablet or laptop unattended in public or lend an unlocked device to someone you do not trust.",
          "Pause before opening unexpected links, installing files or approving sign-in and permission prompts.",
          "Keep your device physically secure during travel, work and public activities.",
          "Avoid entering sensitive information while someone is watching your screen or when using an untrusted device."
        ]
      },
      {
        "type": "bullet-list",
        "title": "Weekly and monthly reviews",
        "items": [
          "Review recently installed apps and remove software you no longer need.",
          "Check sensitive app permissions, accessibility access and device-administrator privileges.",
          "Install operating-system, browser and application updates through official settings; address critical updates promptly rather than waiting for a scheduled review.",
          "Review important account sign-in alerts, active sessions and connected devices.",
          "Confirm that backups are completing and periodically test restoration of important files.",
          "Check that your recovery email and phone number are still accessible and protected."
        ]
      },
      {
        "type": "paragraph",
        "text": "A schedule is a guide, not a guarantee. Respond to a credible security alert or critical update when it appears. Work and school devices may require additional rules, approved software, central management and support from an authorised administrator."
      },
      {
        "type": "heading",
        "text": "Protect your backups"
      },
      {
        "type": "paragraph",
        "text": "A backup helps restore information after loss, damage, theft or some forms of malware. It is useful only if it is current, complete enough for your needs, protected from unauthorised access and restorable. Secure the account that stores cloud backups with a unique password and strong authentication. Keep a separate backup for particularly important files where practical, and avoid leaving the only copy connected to a device that could be affected by ransomware."
      },
      {
        "type": "steps",
        "title": "Make backups dependable",
        "items": [
          "Choose which information matters: photos, documents, contacts, work files and other essential records.",
          "Use a trusted backup service or storage device and understand how synchronisation and deletion work.",
          "Protect the backup account with strong authentication and updated recovery details.",
          "Keep backup software and storage devices secure; disconnect offline copies when they are not being updated if practical.",
          "Periodically restore a small sample of files to confirm that the backup works.",
          "Do not assume that synchronisation is the same as a separate backup; accidental deletion or malicious changes may synchronise too."
        ]
      },
      {
        "type": "heading",
        "text": "Prepare for loss or theft before it happens"
      },
      {
        "type": "paragraph",
        "text": "If your phone disappears, time matters. Preparation makes it easier to locate or lock the device, protect accounts and contact the right providers. Learn the official device-finding process while you still have access to the phone. Confirm that remote-finding features are enabled where appropriate and that you can sign in to the associated account from another trusted device."
      },
      {
        "type": "steps",
        "title": "Prepare your recovery information",
        "items": [
          "Know how to use the manufacturer's official find, lock or erase feature, if supported.",
          "Keep the recovery email and phone number for your main device account current and protected.",
          "Record the device make, model, serial number and IMEI in a secure place for legitimate support or theft reporting.",
          "Know how to contact your mobile network provider to suspend a SIM or report suspected SIM misuse.",
          "Know how to contact banks and payment providers through official channels to protect financial accounts.",
          "Keep essential data backed up and understand how to restore it to a replacement device."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "An IMEI is an identifier, not a public tracking service",
        "body": "An IMEI can help identify a mobile device in legitimate carrier, support or law-enforcement processes. It does not let an ordinary person independently view a phone's live GPS location. Use official device-finding features for location where available, and be cautious of websites or individuals promising to track any phone by IMEI."
      },
      {
        "type": "scenario",
        "title": "A phone goes missing during a journey",
        "setting": "A learner travelling between Calabar and Ugep realises their Android phone is missing after leaving a vehicle.",
        "situation": "The phone contains active email, messaging and financial app sessions. The learner has access to a separate trusted device and previously enabled the manufacturer's device-finding feature.",
        "evidence": [
          "The missing phone may be outside the learner's physical control.",
          "The device may contain active sessions and personal information.",
          "Remote location or locking may be available if configured earlier.",
          "The learner can contact the mobile provider and financial institutions through official channels."
        ],
        "decision": "What should the learner prioritise instead of waiting and repeatedly calling the missing phone?",
        "consequence": "Delay may give an unauthorised person time to attempt access. Panic actions or sharing account credentials with an unknown recovery service can create additional risk.",
        "response": "Use a trusted device to access the official device-finding service and lock the phone if possible. Contact the mobile provider if SIM misuse is a concern, secure critical accounts, revoke unfamiliar sessions and notify financial providers if necessary. Report theft through appropriate local channels and preserve relevant details."
      },
      {
        "type": "heading",
        "text": "Know what to do after a suspicious event"
      },
      {
        "type": "steps",
        "title": "A calm response checklist",
        "items": [
          "Stop using a device for sensitive activity if you reasonably suspect active compromise.",
          "Use a separate trusted device to change exposed passwords and revoke unfamiliar account sessions.",
          "Contact your bank or payment provider promptly through an independently verified channel if financial information may be exposed.",
          "Preserve messages, screenshots, alerts, transaction references and a simple timeline if an investigation may be needed.",
          "Seek qualified support before a factory reset when evidence may matter or the device belongs to an organisation.",
          "After recovery, reinstall apps only from verified sources, restore clean backups and review account recovery methods."
        ]
      },
      {
        "type": "heading",
        "text": "Create a routine that fits your life"
      },
      {
        "type": "paragraph",
        "text": "A useful routine should be realistic. A personal phone may need a short weekly review; a business device may need documented checks, approved applications, update deadlines and a clear incident contact. Assign responsibility where devices are shared. Make sure family members or colleagues know not to disclose passcodes, one-time codes or recovery phrases to unsolicited callers."
      },
      {
        "type": "professional-insight",
        "title": "A baseline makes unusual changes easier to detect",
        "body": "Knowing which applications, permissions, accounts and devices are expected creates a reference point. Organisations can formalise this through an asset register, patch schedule, mobile-device policy, backup testing and incident-response procedure. Individuals can apply the same principle with a simple checklist and periodic review."
      },
      {
        "type": "practical-action",
        "title": "Set up your personal device-security routine",
        "items": ["Today, check your screen lock and automatic-lock settings, review installed apps and sensitive permissions, confirm updates are enabled, verify your backup, and locate the official remote-lock instructions. Save your network provider's and bank's official contact routes somewhere accessible without relying on the missing device."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Prepare while the device is still in your hands",
        "body": "A strong routine combines everyday prevention, reliable backups, account protection and a rehearsed recovery plan. Do not wait until a device is missing to discover how its security and recovery features work."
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
        "explanation": "A backup is valuable only if it contains the information you need and can actually be restored when required."
      },
      {
        "id": "CT-A06-M18-L06-Q02",
        "prompt": "What is an IMEI primarily used for?",
        "options": [
          "Showing live GPS location to anyone",
          "Identifying a mobile device in legitimate carrier or support processes",
          "Unlocking every phone",
          "Recovering a wallet recovery phrase"
        ],
        "correctOption": 1,
        "explanation": "An IMEI is a device identifier. It is not a public live-location tracking service."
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
      },
      {
        "id": "CT-A06-M18-L06-Q04",
        "prompt": "Which combination best supports an ongoing device-security routine?",
        "options": [
          "Updates, a strong screen lock, trusted apps, protected backups and regular account reviews",
          "One antivirus installation with no further checks",
          "Sharing passcodes with family groups",
          "Ignoring unexpected security alerts"
        ],
        "correctOption": 0,
        "explanation": "Device security relies on several maintained safeguards rather than a single application or one-time action."
      }
    ]
  }
,

  "CT-A06-M19-L01":   {
    "lessonId": "CT-A06-M19-L01",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "An application can access sensitive parts of your device and the accounts you use on it. Download safety means checking the source, publisher, purpose and requested access before installation—and continuing to review the app after it is installed. A familiar name, attractive icon or recommendation from a friend is not enough to establish that an app is genuine."
      },
      {
        "type": "heading",
        "text": "Start with a trusted distribution source"
      },
      {
        "type": "paragraph",
        "text": "For most Android users, Google Play is the usual starting point; Apple users generally use the App Store. Device manufacturers and employers may provide other approved stores or managed installation systems. The appropriate route depends on the device and its management policy. An unsolicited link in a message or community group should not replace a distribution channel you can verify independently."
      },
      {
        "type": "paragraph",
        "text": "An official-store listing is a useful signal, not a guarantee that an application is safe, accurate or suitable. Listings can be misleading, developers can change ownership, and legitimate apps can later introduce risky behaviour. Review the app itself and the organisation behind it rather than treating the store as the only check."
      },
      {
        "type": "heading",
        "text": "Verify the exact app and its publisher"
      },
      {
        "type": "steps",
        "title": "Check identity before tapping install",
        "items": [
          "Start from the official website or trusted store for the service you actually need; avoid links in unsolicited messages and advertisements.",
          "Compare the exact app name, developer or publisher, icon and description with information published by the provider through an independently reached official channel.",
          "Check the developer's other apps, support details and privacy information. Be cautious when the publisher identity is vague or unrelated to the service being claimed.",
          "Look for a credible update history and whether the app is actively maintained. A recent publication date alone does not prove safety.",
          "Read reviews critically. Repeated generic praise, sudden clusters of reviews or complaints about unexpected charges and access deserve caution; reviews are not proof either way.",
          "Check whether the app directs you to an unrelated website, asks you to leave the store or tells you to disable built-in protections.",
          "If an organisation requires a special app, confirm the request with its IT or support team using a contact route you already know."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the app's purpose and data needs"
      },
      {
        "type": "paragraph",
        "text": "Ask what the application is meant to do and what information it genuinely needs. A navigation app may reasonably need location while navigation is active; a photo editor may need access to selected photos. A simple torch or wallpaper app usually has no obvious reason to demand access to SMS, contacts or accessibility services. Context matters: permissions should be proportionate to the app's stated function."
      },
      {
        "type": "bullet-list",
        "title": "Questions to ask before installation",
        "items": [
          "Do I need this app, or can I use the provider's official website instead?",
          "Does the publisher match the organisation I intend to use?",
          "Are the requested permissions relevant to the app's core function?",
          "Can I understand what data is collected and why?",
          "Is there a clear privacy notice and a way to contact the publisher?",
          "Does the app demand sensitive information or access before explaining the service?",
          "Does the offer rely on urgency, guaranteed rewards or pressure to install immediately?"
        ]
      },
      {
        "type": "heading",
        "text": "Recognise deceptive download tactics"
      },
      {
        "type": "bullet-list",
        "title": "Warning signs",
        "items": [
          "A message says your bank, wallet or phone will stop working unless you install an attached file immediately.",
          "A social media post promises free premium access, a grant or a reward in exchange for installing an unknown app.",
          "The download page imitates a familiar brand but the domain or publisher does not match the official provider.",
          "The installer asks you to disable security protections or ignore an operating-system warning.",
          "The app asks for a wallet recovery phrase, bank PIN, one-time password or unrelated credentials.",
          "A supposed support agent sends a direct download link instead of directing you to an independently verifiable source."
        ]
      },
      {
        "type": "scenario",
        "title": "A fake wallet app is shared in a community group",
        "setting": "Members of a cryptocurrency community receive a message announcing a new official wallet update and a bonus for early users.",
        "situation": "The link opens an unfamiliar download page offering an APK. The message says the bonus expires soon and several group members claim they have already installed it.",
        "evidence": [
          "The link was shared in a group rather than through a verified wallet channel.",
          "The publisher identity and download domain are unclear.",
          "Urgency and a reward are used to encourage installation.",
          "The file bypasses the store listing the learner normally uses.",
          "A wallet application can expose valuable credentials or recovery material if it is fraudulent."
        ],
        "decision": "Should the learner install the file because other group members recommend it?",
        "consequence": "An imitation or malicious wallet app could collect information, redirect transactions or trick the user into entering a recovery phrase. Group popularity does not establish authenticity.",
        "response": "Do not install from the group link. Open the wallet provider's official website independently and follow its verified download instructions. Never disclose a recovery phrase or enter it into an unfamiliar app or page. Warn the group through an appropriate channel if the link appears fraudulent."
      },
      {
        "type": "heading",
        "text": "Use a safer installation process"
      },
      {
        "type": "steps",
        "title": "Before, during and after installation",
        "items": [
          "Confirm that the application is necessary and identify the trusted distribution route.",
          "Verify the exact publisher and listing through the provider's independently reached official website.",
          "Review the app description, privacy information, update history and permissions before installing.",
          "Keep built-in device security protections enabled; do not bypass warnings to satisfy an unknown download page.",
          "If the source or publisher cannot be verified, stop and ask the provider through an established support channel.",
          "After installation, grant only permissions needed for the feature you are using and choose limited or one-time access where the operating system offers it.",
          "Keep the app updated through its trusted distribution channel and review permissions again if its features or behaviour change.",
          "If you later discover the app is suspicious, stop entering sensitive information, review its access and secure any exposed accounts from a separate trusted device."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not share secrets to test an application",
        "body": "A legitimate-looking app should never be trusted with a bank PIN, one-time password or cryptocurrency recovery phrase simply because it claims to verify your account. Stop and confirm the request independently."
      },
      {
        "type": "professional-insight",
        "title": "Application trust is a lifecycle decision",
        "body": "The supply chain begins before installation and continues through updates, publisher account security, permissions and data handling. A trusted source reduces risk but does not remove the need to monitor behaviour and review access over time."
      },
      {
        "type": "practical-action",
        "title": "Perform a pre-installation verification",
        "items": ["Choose one app you plan to install or already use. Find its publisher through the provider's official website, compare the store listing, read its permission and privacy information, and decide whether each requested access is necessary. If you cannot establish the publisher or purpose, do not install it."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the publisher, source and purpose before installing",
        "body": "A familiar logo, high download count, group recommendation or urgent offer is not proof that an application is genuine. Stop, verify independently and grant only necessary access."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M19-L01-Q01",
        "prompt": "What is the strongest starting point when you want to install a mobile application?",
        "options": [
          "An APK link forwarded in a group chat",
          "A trusted app store or organisation-approved source, checked against the publisher's official channel",
          "The first search advertisement",
          "A file sent by an unknown support agent"
        ],
        "correctOption": 1,
        "explanation": "A trusted distribution source and an independent publisher check reduce the risk of installing an imitation or modified package."
      },
      {
        "id": "CT-A06-M19-L01-Q02",
        "prompt": "Does an official app-store listing guarantee that an application is safe and suitable?",
        "options": [
          "Yes, every listed app is guaranteed safe",
          "No; publisher identity, purpose, permissions and behaviour still need review",
          "Yes, if the icon looks familiar",
          "Only if the app is free"
        ],
        "correctOption": 1,
        "explanation": "Store review is one useful signal, not a complete guarantee. Continue checking the developer, requested access and app behaviour."
      },
      {
        "id": "CT-A06-M19-L01-Q03",
        "prompt": "A wallet download link is shared in a messaging group with a promise of a bonus. What should you do?",
        "options": [
          "Install it because other members recommend it",
          "Enter your recovery phrase to test it",
          "Verify the download through the wallet provider's independently reached official channel",
          "Forward the link to more groups"
        ],
        "correctOption": 2,
        "explanation": "Popularity and rewards do not establish authenticity. Use a separate verified source and never disclose a recovery phrase to an unfamiliar app."
      },
      {
        "id": "CT-A06-M19-L01-Q04",
        "prompt": "Which is a strong reason to stop an installation and investigate further?",
        "options": [
          "The app has a clear publisher and relevant permissions",
          "The app asks you to disable built-in protections and install an unknown file urgently",
          "The app is available through the provider's verified listing",
          "The app explains why it needs a selected permission"
        ],
        "correctOption": 1,
        "explanation": "An urgent request to bypass security protections and install an unknown file is a significant warning sign."
      }
    ]
  },
  "CT-A06-M19-L02":   {
    "lessonId": "CT-A06-M19-L02",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Mobile applications reach users through different distribution channels. These include official app stores, organisation-managed systems, direct publisher downloads, pre-installed software and manually installed packages. Understanding how each route works helps you decide who is responsible for checking the app, how its integrity is established and where future updates should come from."
      },
      {
        "type": "heading",
        "text": "The main application distribution methods"
      },
      {
        "type": "bullet-list",
        "title": "Common routes",
        "items": [
          "Official app stores: platforms such as Google Play and Apple's App Store provide a central listing, publisher information, update delivery and review processes. These checks reduce some risks but do not guarantee every app is safe.",
          "Manufacturer stores: some device makers operate their own app marketplaces. Confirm that the store is genuinely supplied by the manufacturer and supported for your device.",
          "Organisation-managed distribution: schools and employers may use mobile-device management (MDM), enterprise app catalogues or managed installation to deliver approved software to enrolled devices.",
          "Direct publisher downloads: a software provider may distribute an installer from its own official website. Verify the domain and publisher independently, and understand how updates and integrity checks work.",
          "Pre-installed applications: devices may arrive with software supplied by the manufacturer, network operator or seller. Review what is installed and whether it can be safely disabled or removed.",
          "Manual installation or sideloading: a user installs a package obtained outside the usual app store. This may be legitimate in controlled situations, but requires stronger source, integrity and update verification."
        ]
      },
      {
        "type": "heading",
        "text": "Understand the role of the platform and publisher"
      },
      {
        "type": "paragraph",
        "text": "An app store is a distribution intermediary. It may check submissions, provide developer details, scan packages, manage updates and offer a reporting process. The publisher remains responsible for the app's purpose, data practices, maintenance and security. Neither role removes the user's need to check whether the app is the correct one."
      },
      {
        "type": "paragraph",
        "text": "A store listing can be impersonated, a legitimate developer account can be compromised, or an app can change after an update. Treat the store as one part of a verification process. Check the developer against the service's official website, review the permissions and privacy information, and remain alert to unexpected changes."
      },
      {
        "type": "heading",
        "text": "What is an APK and what does sideloading mean?"
      },
      {
        "type": "paragraph",
        "text": "An Android Package Kit (APK) is a file format used to distribute and install Android applications. Sideloading generally means installing an application from outside the device's usual app-store route. The file extension does not tell you whether the package is authentic, safe or authorised. A malicious file can use a convincing name and icon."
      },
      {
        "type": "paragraph",
        "text": "Sideloading is not automatically malicious. Developers may use it for testing, and organisations may distribute internal software through controlled systems. The important questions are whether the method is genuinely required, whether the source is verified, whether the package's integrity can be checked and whether future updates will come through a trusted process."
      },
      {
        "type": "scenario",
        "title": "A school staff member receives an attendance app file",
        "setting": "A secondary-school staff member receives an APK through a personal WhatsApp message from someone claiming to be an IT contractor.",
        "situation": "The sender asks the staff member to allow installation from an unknown source and says the app must be installed before the next school day. No official notice has been sent to school management.",
        "evidence": [
          "The contractor's identity has not been verified through the school.",
          "The file arrived through a personal messaging account.",
          "There is no approved deployment notice or documented support contact.",
          "The installation requires changing a device security setting.",
          "The app may process staff or student information."
        ],
        "decision": "Should the staff member install the package to avoid delaying school work?",
        "consequence": "The file may be an imitation or unauthorised application that collects information or compromises the device. The urgency does not establish that the sender is authorised.",
        "response": "Do not install it yet. Confirm the deployment with the school's authorised IT contact or management using a known channel. Request the approved source, installation instructions, data-handling information and support route."
      },
      {
        "type": "heading",
        "text": "Distribution and updates are connected"
      },
      {
        "type": "paragraph",
        "text": "The first installation is only the beginning of the app's lifecycle. Updates may contain security fixes, new features or changes to permissions. If an app is installed manually or through an organisation, establish how updates are authenticated and delivered. Do not trust a new download link simply because an earlier version came from a legitimate source."
      },
      {
        "type": "steps",
        "title": "Evaluate a non-store installation method",
        "items": [
          "Confirm with the publisher or authorised administrator that this installation method is genuinely required.",
          "Reach the publisher's official website or organisation's deployment portal independently; do not rely solely on a forwarded link.",
          "Confirm the application name, publisher, package identifier and version against trusted instructions.",
          "Where available, verify the digital signature or checksum using the publisher's documented method. A checksum is useful only when the expected value comes from a trusted source.",
          "Understand which device setting is being changed and why. Do not disable protections just because an unknown page requests it.",
          "Confirm how future updates, security notices and support requests will be handled.",
          "If the app is for work or school, follow the organisation's approved deployment process and do not bypass device-management controls."
        ]
      },
      {
        "type": "heading",
        "text": "Understand organisational distribution"
      },
      {
        "type": "paragraph",
        "text": "Managed distribution can help an organisation control which applications are installed, enforce security settings and remove access when a device is lost or an employee leaves. Users should recognise the difference between an expected instruction from an authorised IT team and an unsolicited message claiming to represent that team. Verify unusual installation requests through a known helpdesk or supervisor."
      },
      {
        "type": "bullet-list",
        "title": "Good organisational practices",
        "items": [
          "Maintain an approved application catalogue and clear installation instructions.",
          "Use managed deployment tools where appropriate instead of informal file sharing.",
          "Verify publisher identity and package integrity before rollout.",
          "Document who approves an app and what data it is allowed to access.",
          "Provide a trusted update channel and a support contact for installation problems.",
          "Remove access to organisational apps when devices are retired, lost or no longer authorised."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not treat a forwarded APK as approved software",
        "body": "A colleague, friend or group administrator may forward a file without checking it. Verify the sender's authority and the package source independently before changing device settings or installing it."
      },
      {
        "type": "professional-insight",
        "title": "Distribution is part of software supply-chain security",
        "body": "The trust chain includes the developer, build and signing process, distribution service, update mechanism and device on which the software runs. In managed environments, application catalogues, device management, publisher verification and documented approvals reduce the chance of unauthorised software entering the fleet."
      },
      {
        "type": "practical-action",
        "title": "Trace the source of an application",
        "items": ["Choose one app on your device. Identify how it was installed, verify its publisher through an official source, check where updates arrive from and identify the correct support channel. If you cannot establish its origin or update path, investigate before using it for sensitive activity."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the route, not just the file",
        "body": "An APK is a package format, not a safety certificate. Confirm who supplied the app, why the distribution method is being used and how its updates will remain trustworthy."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M19-L02-Q01",
        "prompt": "What is an APK?",
        "options": [
          "A live location tracker",
          "An Android application package format",
          "A type of SIM card",
          "A bank transfer confirmation"
        ],
        "correctOption": 1,
        "explanation": "APK is an Android installation package format. It is not inherently safe or malicious; its source and integrity matter."
      },
      {
        "id": "CT-A06-M19-L02-Q02",
        "prompt": "A school staff member receives an attendance-app APK from an unverified WhatsApp contact. What should happen first?",
        "options": [
          "Install it immediately",
          "Disable security settings",
          "Verify the deployment with the school's authorised IT contact through a known channel",
          "Forward it to students"
        ],
        "correctOption": 2,
        "explanation": "The school must confirm the app and approved installation process through an authorised channel before the staff member installs it."
      },
      {
        "id": "CT-A06-M19-L02-Q03",
        "prompt": "Why is the update method important after an app is installed?",
        "options": [
          "Future updates can also be impersonated or modified",
          "Updates never affect security",
          "The app icon may change colour",
          "It removes the need to review permissions"
        ],
        "correctOption": 0,
        "explanation": "The software supply chain continues after installation. Future updates must also come through a trusted, verifiable channel."
      },
      {
        "id": "CT-A06-M19-L02-Q04",
        "prompt": "What is a key security concern when installing an application outside the usual app store?",
        "options": [
          "Its source, publisher and integrity may be harder to verify",
          "It can never request permissions",
          "It automatically receives official updates",
          "It is always harmless if a friend sent it"
        ],
        "correctOption": 0,
        "explanation": "Sideloading may bypass familiar review and update protections, so users must verify origin, integrity and the update process."
      }
    ]
  },
  "CT-A06-M19-L03":   {
    "lessonId": "CT-A06-M19-L03",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Application permissions control what an app can access or do on your device. Camera, microphone, location, contacts, files and other capabilities may be necessary for some features, but granting access without understanding why can expose private information. The safest approach is to give an app only the access it needs, for only as long as it needs it."
      },
      {
        "type": "heading",
        "text": "Understand common permission categories"
      },
      {
        "type": "bullet-list",
        "title": "What permissions may allow",
        "items": [
          "Camera: taking photos, scanning documents or joining video calls.",
          "Microphone: recording audio, voice messages or calls.",
          "Location: navigation, nearby services or location-based features; some apps may request access in the background.",
          "Contacts: finding people or sharing contact details, which can also expose information about others.",
          "Photos, videos and files: selecting, saving, uploading or managing content on the device.",
          "SMS and call-related access: reading messages or interacting with phone functions on supported devices; these can expose verification messages and private communications.",
          "Notifications: displaying alerts and previews that may contain personal messages or one-time codes.",
          "Accessibility services: assistive capabilities that can read or interact with on-screen content and controls; this is powerful access that should be granted carefully."
        ]
      },
      {
        "type": "paragraph",
        "text": "Permission names and controls differ across Android and iOS versions and device manufacturers. Some systems offer one-time access, access only while an app is in use, approximate location or access to selected photos rather than an entire library. Choose the narrowest option that still supports the feature you need."
      },
      {
        "type": "heading",
        "text": "Match access to the app's purpose"
      },
      {
        "type": "paragraph",
        "text": "A navigation app may reasonably need location while you are using directions. A video-calling app needs camera and microphone access during a call. A photo editor may need access to the pictures you select. A basic calculator has no obvious reason to read your contacts or record audio. Context matters: consider the app's core function, the feature you are using and whether a less intrusive option is available."
      },
      {
        "type": "scenario",
        "title": "A calculator requests access to contacts and microphone",
        "setting": "A learner installs a basic calculator app on an Android phone.",
        "situation": "The app requests contacts, microphone and location access before allowing simple arithmetic. Its publisher gives no clear explanation and the app refuses to continue when the learner denies the requests.",
        "evidence": [
          "The app's advertised purpose is basic calculation.",
          "The requested permissions do not appear necessary for arithmetic.",
          "The publisher's identity and privacy information are unclear.",
          "The app pressures the user to grant broad access."
        ],
        "decision": "Should the learner grant every permission just to use the calculator?",
        "consequence": "Unnecessary permissions may expose contacts, audio or location data. If the app is malicious or compromised, the extra access increases potential harm.",
        "response": "Deny permissions that are not needed. Verify the publisher and privacy information independently. If the app will not work without unjustified access, uninstall it and choose a reputable alternative."
      },
      {
        "type": "heading",
        "text": "Understand sensitive and powerful permissions"
      },
      {
        "type": "paragraph",
        "text": "Some permissions deserve particular attention because they can expose a large amount of information or allow actions across other apps. Accessibility access, notification access, device-administrator privileges and the ability to install unknown apps are not ordinary feature permissions. They may be legitimate for specific tools or managed devices, but should never be granted simply because a pop-up or caller demands it."
      },
      {
        "type": "bullet-list",
        "title": "Pause before granting these forms of access",
        "items": [
          "Accessibility access may allow a service to observe screen content or interact with controls. It is important for legitimate assistive technology, but can be abused.",
          "Notification access may reveal message previews, account alerts and one-time codes.",
          "Background location may allow an app to access location when you are not actively using it; check whether the feature genuinely requires this.",
          "SMS access can expose private messages and verification information on supported devices.",
          "Device-administrator or management privileges can give an app or organisation broader control over device settings.",
          "Install-unknown-app permissions can allow a source to install packages outside the normal store route. Grant only when a verified, necessary process requires it."
        ]
      },
      {
        "type": "heading",
        "text": "Use least privilege and temporary access"
      },
      {
        "type": "paragraph",
        "text": "The principle of least privilege means granting only the access required for a defined task. If an app needs the camera only when scanning a document, it should not need unrestricted access at all times. Where your operating system supports it, choose Ask every time, Only while using, one-time access, approximate location or selected-photo access. These choices reduce unnecessary exposure without automatically preventing the app from working."
      },
      {
        "type": "steps",
        "title": "Review and adjust permissions",
        "items": [
          "Open the device's Privacy, Security or Permission Manager settings; menu names vary by device and operating-system version.",
          "Review access to camera, microphone, location, contacts, photos, files, SMS, notifications and other sensitive capabilities.",
          "Check which apps have background access or special privileges such as accessibility and device administration.",
          "Ask whether each permission is needed for the app's main function or a feature you actively use.",
          "Change broad access to a narrower or temporary option where available.",
          "Revoke permissions that are no longer needed and uninstall apps you do not recognise after checking whether they are required by the device or organisation.",
          "Repeat the review after major updates, when an app changes its purpose or when you notice unexpected behaviour."
        ]
      },
      {
        "type": "heading",
        "text": "What happens when you deny a permission?"
      },
      {
        "type": "paragraph",
        "text": "Denying a permission usually prevents the related feature from working; it does not necessarily mean the app is malicious. For example, a video call cannot use the camera if camera access is denied, but the app may still support audio-only calls. If a feature genuinely needs access, you can decide whether to grant it at the time you use that feature. Be cautious when an app blocks unrelated functions until you grant access it cannot reasonably need."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Accessibility access is especially powerful",
        "body": "Grant accessibility access only to a service you understand and trust, such as a legitimate assistive tool you deliberately selected. An unsolicited caller or unfamiliar app should not persuade you to enable it to fix an account or receive a reward."
      },
      {
        "type": "professional-insight",
        "title": "Permission review is a form of data minimisation",
        "body": "Least privilege reduces the information and capabilities available to each application. In organisations, permission reviews should be paired with approved-app policies, device management and clear rules for handling sensitive data. Users should understand why a work app needs particular access and whom to contact if the request seems excessive."
      },
      {
        "type": "practical-action",
        "title": "Complete a permission audit",
        "items": ["Choose three apps on your device: one messaging app, one utility app and one app you rarely use. Review their camera, microphone, location, contacts, files and special access. For each permission, ask whether it is needed for a feature you use. Narrow or revoke access that is unnecessary, and remove apps you no longer trust or need."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Access should match purpose",
        "body": "Do not approve every permission automatically. Understand what the app wants, why it needs it and whether a narrower option is available. Verify before you grant access."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M19-L03-Q01",
        "prompt": "What does the principle of least privilege mean for app permissions?",
        "options": [
          "Grant every permission to avoid errors",
          "Grant only the access needed for the app's legitimate function",
          "Disable every permission on every device",
          "Give all apps access to contacts by default"
        ],
        "correctOption": 1,
        "explanation": "Least privilege limits an application's access to what is necessary for its intended function, reducing unnecessary exposure."
      },
      {
        "id": "CT-A06-M19-L03-Q02",
        "prompt": "A basic calculator requests contacts and microphone access without explanation. What should you do?",
        "options": [
          "Grant everything to avoid delays",
          "Deny unrelated permissions and verify or replace the app",
          "Share your contacts with the developer",
          "Disable the device screen lock"
        ],
        "correctOption": 1,
        "explanation": "Contacts and microphone access are not normally needed for basic calculations. Do not grant unexplained access."
      },
      {
        "id": "CT-A06-M19-L03-Q03",
        "prompt": "Why might an operating system offer one-time or while-in-use permission options?",
        "options": [
          "To limit how long or how broadly an app can access a capability",
          "To confirm the app publisher is genuine",
          "To guarantee that an app contains no malware",
          "To replace the need for software updates"
        ],
        "correctOption": 0,
        "explanation": "Temporary or limited permissions reduce exposure by restricting access to a specific use or period."
      },
      {
        "id": "CT-A06-M19-L03-Q04",
        "prompt": "An unfamiliar app asks for accessibility access to claim a bank reward. What is the safest response?",
        "options": [
          "Enable it because the reward is time-limited",
          "Enable it and share the banking password",
          "Refuse and verify the offer through the bank's official channel",
          "Grant access only after forwarding the app to friends"
        ],
        "correctOption": 2,
        "explanation": "Accessibility access is powerful and should not be enabled for an unverified reward or unsolicited request. Confirm the offer independently."
      }
    ]
  },
  "CT-A06-M19-L04":   {
    "lessonId": "CT-A06-M19-L04",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Fake and malicious applications imitate trusted services to persuade people to install them, disclose credentials or grant access to private information. They may copy logos, colours, screenshots, names and support language. A convincing appearance is not proof of a genuine publisher or safe software."
      },
      {
        "type": "heading",
        "text": "Understand how fake applications deceive"
      },
      {
        "type": "bullet-list",
        "title": "Common imitation and deception methods",
        "items": [
          "Lookalike names that differ by a character, punctuation mark or extra word.",
          "Copied logos, screenshots, ratings or descriptions from a genuine application.",
          "Fake banking, delivery, investment, government or customer-support apps promoted through messages and advertisements.",
          "Counterfeit cryptocurrency wallets that request recovery phrases, private keys or wallet connection approvals.",
          "Apps that request permissions unrelated to their stated purpose or redirect users to unrelated websites.",
          "Fake update notices that send users to a separate download rather than the app's normal update channel.",
          "Imitation apps that use a genuine organisation's name while being published by an unrelated developer."
        ]
      },
      {
        "type": "paragraph",
        "text": "Not every unfamiliar application is malicious, and a genuine app can still have poor privacy practices or weak security. Assess the evidence: publisher identity, distribution source, permissions, privacy information, update history and whether the service provider independently confirms the listing."
      },
      {
        "type": "heading",
        "text": "Verify the publisher and listing independently"
      },
      {
        "type": "steps",
        "title": "A verification process before installation",
        "items": [
          "Start from the service provider's official website by typing a known address yourself or using a trusted bookmark.",
          "Find the app link published on that official website and follow it to the relevant app store.",
          "Compare the exact app name, developer or publisher identity and product details. Similar names are not enough.",
          "Review the publisher's other apps, support information, privacy disclosures and update history. Treat these as evidence to assess, not guarantees.",
          "Check whether requested permissions make sense for the app's features and whether the app asks for sensitive information unusually early.",
          "Be cautious of reviews or ratings that appear repetitive, generic or unusually promotional; ratings alone do not establish authenticity.",
          "If the provider does not confirm the listing, do not install it. Contact the provider using contact details obtained independently."
        ]
      },
      {
        "type": "paragraph",
        "text": "Store verification features, developer labels and review processes vary. An app appearing in an official store is not a guarantee that it is harmless. Conversely, a legitimate organisation may distribute an app through a managed workplace or other controlled channel. Verify the specific distribution route with the organisation rather than assuming every alternative route is fraudulent."
      },
      {
        "type": "heading",
        "text": "Recognise dangerous requests"
      },
      {
        "type": "bullet-list",
        "title": "Stop and investigate if an app",
        "items": [
          "Requests your banking PIN, password or one-time code through an unexpected form or chat.",
          "Asks for a cryptocurrency recovery phrase or private key for routine support, verification or an airdrop.",
          "Claims that you must install a separate app to receive a refund, unlock a grant or restore an account.",
          "Pressures you to disable device protections or grant accessibility, notification or device-administrator access without a clear need.",
          "Uses support contacts, payment details or website addresses that cannot be confirmed through the organisation's official channel.",
          "Promises guaranteed investment returns, urgent rewards or exclusive access in exchange for sensitive information or payment."
        ]
      },
      {
        "type": "scenario",
        "title": "Two similar banking applications appear in a search",
        "setting": "A customer in Johannesburg searches for a mobile banking app and sees two listings with similar names and logos.",
        "situation": "One listing has a developer name that differs slightly from the bank's known identity. It asks for card details before displaying any account information and provides a support link to a personal messaging account.",
        "evidence": [
          "The developer identity does not match the bank's verified publisher information.",
          "The bank's official website does not link to this listing.",
          "The app requests sensitive financial details unusually early.",
          "The support contact cannot be independently connected to the bank."
        ],
        "decision": "Should the customer install the listing because its logo and screenshots look familiar?",
        "consequence": "An imitation app may capture login credentials, card information or one-time codes and use them to access accounts or conduct fraud.",
        "response": "Do not install the suspicious listing. Open the bank's official website independently and follow its app-store link. If information has already been entered, contact the bank through a trusted channel, secure the affected account and report the incident."
      },
      {
        "type": "heading",
        "text": "Cryptocurrency and financial app warning signs"
      },
      {
        "type": "paragraph",
        "text": "A fake wallet or exchange app can be particularly damaging because a recovery phrase or private key may give another person control of the assets. A legitimate support representative should not need you to disclose your recovery phrase. Be cautious of apps claiming to validate a wallet by importing its secret phrase, or asking you to approve an unfamiliar transaction or connection. Read transaction and permission details before approving anything."
      },
      {
        "type": "heading",
        "text": "If you have already installed a suspicious app"
      },
      {
        "type": "steps",
        "title": "Contain the risk and recover safely",
        "items": [
          "Stop entering information and do not follow further instructions from the app or its promoter.",
          "If safe to do so, disconnect the device from networks while you assess the situation; avoid actions that could create additional personal risk or destroy needed evidence.",
          "Use a separate trusted device to change exposed passwords, starting with email and financial accounts, and enable multi-factor authentication where available.",
          "Contact your bank, wallet provider or affected service through independently verified channels. Ask about blocking transactions, sessions or cards where relevant.",
          "Review the app's permissions and special access. If it has accessibility or device-administrator privileges, follow trusted device-provider guidance to remove them safely.",
          "Uninstall the app once evidence and safety needs have been considered. Run the device's built-in security checks and install updates from trusted channels.",
          "Preserve the app name, listing details, messages, receipts, dates and screenshots. Report the listing to the store and relevant service provider."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Never disclose a wallet recovery phrase",
        "body": "A recovery phrase or private key can give control over a cryptocurrency wallet. Do not enter it into an unfamiliar app, send it to support or share it with someone promising to recover funds."
      },
      {
        "type": "professional-insight",
        "title": "Brand imitation is a trust attack",
        "body": "Attackers borrow an organisation's reputation to bypass careful decision-making. Technical appearance, store presence and positive ratings are only pieces of evidence. Independent confirmation of the publisher and distribution route is stronger than trusting the app's own claims."
      },
      {
        "type": "practical-action",
        "title": "Verify one app you already use",
        "items": ["Choose a banking, messaging, shopping or wallet app on your device. Visit the provider's official website independently and check whether it links to the exact installed listing. Compare the publisher and review the permissions. Do not uninstall a work-managed or essential app until you understand its role and have a safe alternative."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Verify the source, not just the appearance",
        "body": "A familiar logo, polished screen or high rating can be copied. Confirm the publisher and listing independently before installation or disclosure of sensitive information."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M19-L04-Q01",
        "prompt": "What is the strongest practical way to confirm that a banking app listing is the one recommended by the bank?",
        "options": [
          "Trust the logo and colours",
          "Install the first result in a search",
          "Open the bank's official website independently and follow its app link",
          "Choose the listing with the most promotional screenshots"
        ],
        "correctOption": 2,
        "explanation": "Following the app link from the bank's independently verified website helps confirm the listing the bank itself recommends."
      },
      {
        "id": "CT-A06-M19-L04-Q02",
        "prompt": "Why can a fake application look convincing to a user?",
        "options": [
          "It can copy the branding and interface of a trusted service",
          "It must be approved by the genuine service provider",
          "It cannot collect information from a device",
          "It always has more security features than the genuine app"
        ],
        "correctOption": 0,
        "explanation": "Copying familiar names, logos and screens can make an imitation appear trustworthy even when its publisher is unrelated."
      },
      {
        "id": "CT-A06-M19-L04-Q03",
        "prompt": "A wallet app requests your recovery phrase for routine customer support. What should you do?",
        "options": [
          "Enter it to prove ownership",
          "Send it privately to the support agent",
          "Stop and verify the app; keep the recovery phrase secret",
          "Post it in a review so other users can check it"
        ],
        "correctOption": 2,
        "explanation": "A recovery phrase can give control over wallet assets. It must not be disclosed to support contacts or unfamiliar applications."
      },
      {
        "id": "CT-A06-M19-L04-Q04",
        "prompt": "Which combination is the most useful evidence when assessing an unfamiliar app?",
        "options": [
          "A familiar icon and a forwarded download link",
          "Publisher identity, independent provider confirmation and permission fit",
          "A high rating and a large number of screenshots",
          "A promise of rewards and a short installation time"
        ],
        "correctOption": 1,
        "explanation": "Independent publisher confirmation and a sensible permission profile provide more meaningful evidence than appearance or promotional claims."
      }
    ]
  },
  "CT-A06-M19-L05":   {
    "lessonId": "CT-A06-M19-L05",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Sideloading means installing an application package from outside the device's usual app-store route. It can be legitimate for controlled testing or organisation-managed software, but it shifts more responsibility to the person or organisation installing the app. An APK file, a familiar icon or a message from someone you know does not prove that the package is safe."
      },
      {
        "type": "heading",
        "text": "Understand APK files and sideloading"
      },
      {
        "type": "paragraph",
        "text": "APK is the Android application package format used to distribute and install many Android apps. Sideloading commonly describes installing an Android package without obtaining it through the device's usual app-store process. The term is often used for Android APKs; other operating systems have their own installation and distribution methods. Do not assume every file labelled APK is malicious, but treat an unexpected package as untrusted until its source and integrity are established."
      },
      {
        "type": "heading",
        "text": "Why organisations and developers may use sideloading"
      },
      {
        "type": "bullet-list",
        "title": "Legitimate situations can include",
        "items": [
          "A developer testing an application before public release.",
          "An organisation distributing an internal app to approved, managed devices.",
          "A manufacturer or service provider supplying software through a documented official channel.",
          "A controlled security or research environment using a test package."
        ]
      },
      {
        "type": "paragraph",
        "text": "A legitimate reason does not make every file safe. Confirm who authorised the installation, why the normal store route is not being used, which exact package and version are approved, and how updates and removal will be managed. For work or school devices, follow the organisation's IT policy and contact its administrator rather than bypassing controls."
      },
      {
        "type": "heading",
        "text": "Recognise the risks of untrusted APK files"
      },
      {
        "type": "bullet-list",
        "title": "An untrusted package may",
        "items": [
          "Imitate a genuine bank, wallet, messaging or government application to capture credentials.",
          "Contain malicious code or download additional components after installation.",
          "Request permissions that are unrelated to its advertised function.",
          "Read or misuse data made available through granted permissions.",
          "Be modified after the original developer released it, without the developer's knowledge.",
          "Use an attacker-controlled update route to deliver later harmful versions.",
          "Bypass organisational approval, device management and normal review processes."
        ]
      },
      {
        "type": "paragraph",
        "text": "An installation warning is a reason to pause and understand the source, not a nuisance to dismiss. A friend, colleague or group administrator may forward a file without knowing where it came from. The sender's identity does not establish the package's origin."
      },
      {
        "type": "heading",
        "text": "Verify source, publisher and integrity"
      },
      {
        "type": "steps",
        "title": "A controlled verification checklist",
        "items": [
          "Confirm the installation is genuinely necessary and authorised by the responsible organisation or publisher.",
          "Contact the publisher or administrator through a known official channel, not the phone number or link included only in the download message.",
          "Obtain the package from the publisher's official domain or approved device-management system.",
          "Confirm the exact application name, package identifier, version and expected publisher with the responsible source.",
          "Where the publisher provides a digital signature or checksum, follow its official instructions to validate it. A checksum is useful only when compared with a value obtained independently from a trusted source.",
          "Understand the requested permissions, special access and data the application handles.",
          "Confirm how updates will be delivered, how the app will be supported and how it can be removed.",
          "Keep built-in security protections enabled unless an authorised technical procedure has been independently confirmed and explains any temporary change."
        ]
      },
      {
        "type": "paragraph",
        "text": "A checksum is a calculated value used to detect whether a file differs from the expected file. Matching a checksum published by an unknown download page proves little about the publisher's identity. Digital signatures can help establish that a package was signed by a particular signing key and has not changed since signing, but users still need a trustworthy way to confirm who controls that key. Verification is a chain of evidence, not a single badge."
      },
      {
        "type": "scenario",
        "title": "A free premium streaming APK arrives in a group chat",
        "setting": "A student in Accra sees a message in a community group advertising a premium streaming application unlocked for free.",
        "situation": "The message links to an APK hosted on an unfamiliar file-sharing page. Installation instructions tell the student to disable built-in security checks if the phone blocks the package.",
        "evidence": [
          "The download is not linked from the streaming provider's official website.",
          "The sender cannot identify the developer or explain the package's origin.",
          "The offer promises paid features for free and creates pressure to install quickly.",
          "The instructions encourage the user to weaken device protections."
        ],
        "decision": "Should the student disable protections and install the APK because several group members say it works?",
        "consequence": "The package could be modified to steal credentials, collect private information or compromise the device. Other users' claims do not verify the file's integrity or publisher.",
        "response": "Do not install the package or disable protections. Use the provider's official app or website. If the file has already been installed, stop using it, assess account exposure from a trusted device, review device access and seek trusted technical assistance."
      },
      {
        "type": "heading",
        "text": "Understand installation prompts and security controls"
      },
      {
        "type": "paragraph",
        "text": "Android devices may require a user to allow a particular source, such as a browser or file manager, to install unknown apps. The exact setting and wording vary by Android version and manufacturer. This setting changes whether that source can initiate package installation; it does not certify the downloaded file as safe. Do not enable it simply because a webpage, unsolicited caller or message tells you to."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not disable security protections for an unknown download",
        "body": "A request to turn off built-in safeguards, ignore warnings or grant broad access is a serious reason to stop. Independently confirm any exceptional installation process with the authorised publisher or your organisation's IT team."
      },
      {
        "type": "heading",
        "text": "If you already installed an untrusted package"
      },
      {
        "type": "steps",
        "title": "Reduce exposure",
        "items": [
          "Stop using the app and do not enter further passwords, payment details or recovery phrases.",
          "If sensitive accounts may be exposed, use a separate trusted device to change passwords, revoke active sessions and enable multi-factor authentication.",
          "Contact banks, wallet providers or other affected services through independently verified channels if financial or account information was exposed.",
          "Review permissions and special access granted to the app. If it has device-administrator or accessibility privileges, use trusted device-provider guidance or qualified support to remove them safely.",
          "Uninstall the suspicious app after considering any safety, evidence or work-device requirements. Run built-in security checks and install system updates from trusted channels.",
          "Preserve the file name, source link, messages, dates and screenshots where appropriate. Report the distribution link to the relevant platform or organisation."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Sideloading changes the trust model",
        "body": "When software bypasses the usual app-store route, the installer must establish provenance, integrity, publisher identity, permissions and update control. Organisations should distribute approved packages through controlled channels, document versions and signing keys, and provide a clear support and removal process."
      },
      {
        "type": "practical-action",
        "title": "Evaluate an APK offer without installing it",
        "items": ["Find an APK offer or installation message you have received, but do not open or install the file. Identify who published it, whether the publisher's official website confirms the distribution route, how the package's integrity could be checked and who will provide updates. If any of these points cannot be independently verified, treat the package as untrusted and do not install it."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "An APK is a file, not a trust certificate",
        "body": "Only install a package when its source, publisher, integrity, purpose and update route have been verified. Never let urgency or a promised free benefit replace verification."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M19-L05-Q01",
        "prompt": "What does sideloading generally mean in the context of Android applications?",
        "options": [
          "Installing an app from outside the device's usual app-store route",
          "Updating the phone's SIM registration",
          "Restoring photographs from a backup",
          "Changing the device's screen-lock method"
        ],
        "correctOption": 0,
        "explanation": "Sideloading generally refers to installing an Android application package outside the usual app-store distribution route."
      },
      {
        "id": "CT-A06-M19-L05-Q02",
        "prompt": "A free modified app asks you to disable built-in security checks before installing its APK. What is the safest response?",
        "options": [
          "Disable the checks because the app is free",
          "Do not install it and obtain software through the provider's verified channel",
          "Forward the file to colleagues to see whether it works",
          "Enter your email password to unlock the package"
        ],
        "correctOption": 1,
        "explanation": "An unknown modified package combined with pressure to weaken protections is a strong warning sign. Use the provider's independently verified distribution channel."
      },
      {
        "id": "CT-A06-M19-L05-Q03",
        "prompt": "A publisher provides a checksum for an approved APK. What makes that checksum useful for integrity checking?",
        "options": [
          "It is compared with the downloaded file's checksum using the publisher's independently verified value",
          "It is copied from the same untrusted download page as the APK",
          "It proves that the app has no vulnerabilities",
          "It confirms that every permission requested by the app is necessary"
        ],
        "correctOption": 0,
        "explanation": "Comparing the downloaded file's checksum with a value obtained independently from a trusted publisher source can reveal whether the file differs from the expected package."
      },
      {
        "id": "CT-A06-M19-L05-Q04",
        "prompt": "An organisation requires an internal APK for a work device. Which step is essential before installation?",
        "options": [
          "Install any package with the organisation's logo",
          "Ask a colleague to forward the newest file from a chat group",
          "Confirm the exact package and version through the authorised administrator and approved distribution channel",
          "Disable all device protections permanently"
        ],
        "correctOption": 2,
        "explanation": "An authorised administrator and controlled distribution channel can confirm which package and version are approved and explain the installation and update process."
      }
    ]
  },
  "CT-A06-M19-L06":   {
    "lessonId": "CT-A06-M19-L06",
    "version": "1.0",
    "estimatedMinutes": 22,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Removing a suspicious application is one part of responding to a possible device-security incident. A safe response must also consider what the app could access, whether it gained special privileges, whether account credentials or sessions were exposed and whether evidence needs to be preserved. Do not let the suspicious app or its operator guide your recovery."
      },
      {
        "type": "heading",
        "text": "Pause and assess before cleanup"
      },
      {
        "type": "paragraph",
        "text": "Stop interacting with the app. Do not enter more passwords, payment details, one-time codes or wallet recovery information. Avoid installing a second cleaner or recovery tool advertised by a pop-up or unsolicited caller. Use the device's built-in settings and reputable security tools. If the phone is managed by an employer or school, contact its authorised IT administrator before removing required software."
      },
      {
        "type": "bullet-list",
        "title": "Consider the level of risk",
        "items": [
          "Was the app merely installed, or did you open it and grant permissions?",
          "Did you enter a password, card detail, one-time code, identity document or cryptocurrency recovery phrase?",
          "Did you approve accessibility, notification access, device-administrator privileges, a VPN or a management profile?",
          "Are there signs of unexpected messages, transactions, account alerts, pop-ups or settings changes?",
          "Is the device used for work, school, banking, safety or another sensitive purpose?"
        ]
      },
      {
        "type": "heading",
        "text": "Use a careful removal process"
      },
      {
        "type": "steps",
        "title": "Review and remove a suspicious app",
        "items": [
          "Stop using the app and avoid following its instructions, support links or phone numbers.",
          "If active misuse appears to be occurring, consider disconnecting the device from Wi-Fi and mobile data while you seek trusted help. Do not take steps that could put you or another person at risk.",
          "Note the app's name, source, installation time, visible permissions and suspicious behaviour. Preserve relevant screenshots or messages if an incident may need investigation.",
          "Review the app's permissions and special access in the device settings. Menu names vary by Android version and manufacturer.",
          "If it has accessibility, device-administrator, notification, VPN or other special privileges, use the operating system's documented process or qualified support to revoke the privileges safely.",
          "Uninstall the application through the device's normal settings once any evidence and safety needs have been considered.",
          "Run a security check using built-in protections or a reputable security product obtained through a trusted source.",
          "Restart the device if the manufacturer or trusted support guidance recommends it, then review installed apps, permissions and settings again."
        ]
      },
      {
        "type": "paragraph",
        "text": "Some malicious apps resist normal removal because they have been granted special privileges, or because the device is managed. Do not follow instructions from the app being investigated. Use official manufacturer guidance, a trusted service centre or qualified technical assistance. Avoid random commands or reset instructions found in unverified posts."
      },
      {
        "type": "scenario",
        "title": "An unfamiliar app resists removal",
        "setting": "A small-business owner in Nairobi notices an unfamiliar app installed after opening a message that promised a delivery-tracking update.",
        "situation": "The app has accessibility and device-administrator privileges. It displays a warning that removing it will damage the phone and tells the owner to call a number shown inside the app.",
        "evidence": [
          "The app has powerful privileges that the owner does not remember approving.",
          "The warning and support number are supplied by the app under investigation.",
          "The app resists normal removal.",
          "The original download came from a message rather than the delivery company's verified channel."
        ],
        "decision": "Should the owner call the number inside the app or follow its removal instructions?",
        "consequence": "The contact may be controlled by the same operator and could lead to further manipulation, credential theft or remote access.",
        "response": "Do not trust the in-app contact. Use a separate trusted device to find official manufacturer support or qualified assistance. Follow documented steps to revoke the app's privileges and remove it safely. Secure any accounts that may have been exposed."
      },
      {
        "type": "heading",
        "text": "Secure accounts separately"
      },
      {
        "type": "paragraph",
        "text": "Uninstalling an app does not reverse information already collected, change passwords or automatically revoke sessions stolen from an account. If you entered credentials or financial details, use a separate trusted device to secure the affected accounts. Start with the email account used for password resets, then prioritise banking, payment, social and other important services."
      },
      {
        "type": "steps",
        "title": "Account recovery actions",
        "items": [
          "Change exposed passwords from a separate trusted device; use unique passwords for important accounts.",
          "Use the service's official security settings to sign out unfamiliar sessions and revoke unknown devices or connected applications.",
          "Review recovery email addresses, phone numbers, authentication methods and forwarding rules for changes you did not make.",
          "Enable multi-factor authentication using a method supported by the service, and protect backup codes from disclosure.",
          "Contact your bank or payment provider through a verified channel if card details, banking credentials or transactions may be affected. Ask about blocking cards, transfers or sessions where appropriate.",
          "If a cryptocurrency recovery phrase or private key was exposed, treat the wallet as compromised. From a trusted device, seek the wallet provider's official guidance and move remaining assets to a newly secured wallet whose recovery phrase has never been exposed. Never share the new phrase with anyone.",
          "Monitor account alerts and statements for unfamiliar activity and report suspected fraud promptly."
        ]
      },
      {
        "type": "heading",
        "text": "Protect evidence and know when to reset"
      },
      {
        "type": "paragraph",
        "text": "If money was stolen, someone was threatened, identity information was misused or a workplace system was affected, preserve relevant messages, dates, transaction references, app details and screenshots. Store copies safely. Do not publish sensitive evidence or forward malware to other people. A factory reset may remove useful evidence and may not secure accounts that were already compromised."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not factory-reset automatically",
        "body": "A reset is disruptive and can erase information needed for investigation. Consider evidence, backups, device ownership and the nature of the incident first. If the device remains compromised or contains sensitive work data, seek qualified assistance or follow the organisation's incident-response process."
      },
      {
        "type": "paragraph",
        "text": "A factory reset may be appropriate in some cases, but it is not a universal cure. Follow official device guidance, make sure essential data is safely backed up where appropriate, and understand that restoring an infected app or unsafe backup could reintroduce the problem. Reinstall applications only from verified sources and review permissions again."
      },
      {
        "type": "heading",
        "text": "When to seek specialist assistance"
      },
      {
        "type": "bullet-list",
        "title": "Escalate when",
        "items": [
          "The app cannot be removed or keeps returning after removal.",
          "Accessibility, device-administrator or management privileges cannot be revoked.",
          "You see signs of continuing unauthorised control, unexplained account activity or financial loss.",
          "The device belongs to an employer, school or another organisation with an incident-response process.",
          "You face stalking, threats or personal safety concerns; use a safer device and trusted local support rather than confronting the suspected operator."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Containment and recovery are separate tasks",
        "body": "Removing a suspicious application addresses one possible entry point. Complete recovery may also require session revocation, password resets, payment-provider intervention, identity-protection measures, evidence preservation and monitoring. Record what was observed and what actions were taken so a support team can assess the incident."
      },
      {
        "type": "practical-action",
        "title": "Prepare a safe response plan",
        "items": ["Identify where your device's app-permission settings and built-in security checks are located. Save the official support route for your device manufacturer and your bank or key service providers. Decide which separate trusted device you could use to secure accounts if your main phone became unreliable. Do not install or run suspicious software as part of this exercise."]
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Remove the app and secure what it could access",
        "body": "A clean uninstall is not the same as a complete recovery. Review special privileges, protect accounts, preserve evidence when needed and seek trusted help if removal or safety is uncertain."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M19-L06-Q01",
        "prompt": "An unfamiliar app has accessibility and device-administrator privileges and resists removal. What is the safest next step?",
        "options": [
          "Call the support number displayed inside the app",
          "Use the operating system's documented process or trusted technical support",
          "Grant the app additional permissions",
          "Ignore the issue because the phone still works"
        ],
        "correctOption": 1,
        "explanation": "Special privileges can complicate removal. Use trusted system guidance or qualified support rather than contact details supplied by the suspicious app."
      },
      {
        "id": "CT-A06-M19-L06-Q02",
        "prompt": "You entered your email password into a suspicious app and then uninstalled it. What else should you do?",
        "options": [
          "Assume uninstalling reversed all exposure",
          "Secure the email account from a separate trusted device and review active sessions",
          "Delete your contacts to remove the password",
          "Wait for the app to request another password"
        ],
        "correctOption": 1,
        "explanation": "The password or an authenticated session may already have been exposed. Change the password through the official service and revoke unfamiliar sessions."
      },
      {
        "id": "CT-A06-M19-L06-Q03",
        "prompt": "Why might you delay a factory reset after a serious security incident?",
        "options": [
          "A reset can erase evidence that may be needed for investigation",
          "A reset automatically changes the phone's IMEI",
          "A reset always damages the battery",
          "A reset guarantees that stolen online sessions are revoked"
        ],
        "correctOption": 0,
        "explanation": "A factory reset can remove local evidence. It also does not automatically secure accounts or revoke sessions already exposed."
      },
      {
        "id": "CT-A06-M19-L06-Q04",
        "prompt": "A cryptocurrency wallet recovery phrase may have been entered into a suspicious app. What should the user do?",
        "options": [
          "Send the phrase to customer support for confirmation",
          "Assume uninstalling the app makes the phrase secret again",
          "Treat the wallet as compromised and follow official guidance to secure remaining assets in a new wallet",
          "Reuse the same phrase in several new wallet apps"
        ],
        "correctOption": 2,
        "explanation": "Once a recovery phrase is exposed, it should no longer be trusted as secret. Seek official wallet guidance and secure remaining assets in a newly created wallet without disclosing its phrase."
      }
    ]
  },
  "CT-A06-M21-L01": {
    lessonId: "CT-A06-M21-L01",
    version: "1.0",
    estimatedMinutes: 22,
    contentStatus: "draft",
    blocks: [
      { type: "lead", text: "A lost or stolen device can expose far more than its purchase value. It may contain active email and messaging sessions, saved documents, payment applications, photographs, work information and access to accounts that can reset other accounts. The response must protect both the physical device and the digital identities connected to it. Preparation before a loss makes a fast, calm response much easier." },
      { type: "heading", text: "Understand what is at risk when a device disappears" },
      { type: "paragraph", text: "A device may be lost in a taxi, left at a workplace, stolen from a bag or taken during a break-in. The risk depends on whether it was locked, what information it stores, which accounts remain signed in and whether the device is protected by encryption and current security controls. A locked device with a strong passcode is not equivalent to an unlocked phone displaying an email inbox or banking application." },
      { type: "bullet-list", title: "A missing device may expose", items: ["Active email, messaging, social media and cloud-storage sessions.", "Saved photographs, identity documents, contact lists and private files.", "Banking, payment, shopping and cryptocurrency applications.", "Authentication prompts, recovery messages and notifications visible on the lock screen.", "Work accounts, customer records, business communications and confidential documents.", "Access to other accounts through saved passwords, trusted-device approvals or recovery options."] },
      { type: "paragraph", text: "Do not assume that a device is safe simply because it has a screen lock. A weak or shared passcode, an unlocked session, exposed notification previews or an account that remains signed in may still create risk. Equally, do not assume that every missing device has been accessed. Establish what happened and act on the level of risk." },
      { type: "heading", text: "Distinguish a misplaced device from a stolen device" },
      { type: "paragraph", text: "A misplaced device may be nearby or held by someone who intends to return it. A stolen device may be deliberately taken and could be targeted for its resale value, stored information or access to accounts. The first steps overlap: protect accounts, use official device-finding tools and record the incident. If theft or personal danger is involved, prioritise physical safety and report it through appropriate local channels rather than confronting a suspected thief." },
      { type: "callout", tone: "warning", title: "Do not put yourself at risk to recover a device", body: "A location displayed by a device-finding service may be approximate, delayed or inaccurate. Do not visit a location or confront anyone based only on a map result. Share relevant information with appropriate authorities." },
      { type: "heading", text: "Prepare before a device is lost" },
      { type: "steps", title: "Set up your recovery controls in advance", items: ["Use a strong screen lock or passcode that is not shared with other people. Enable biometric unlocking only as a convenience alongside a secure passcode.", "Keep the operating system and applications updated through official settings.", "Enable the manufacturer's official device-finding service, if supported, and confirm which account controls it.", "Protect the account used for device finding with a unique password and strong authentication.", "Enable storage encryption and other built-in security protections where supported by the device.", "Keep important information backed up to an account you control, and periodically confirm that the backup can be restored.", "Record the device's make, model, serial number and IMEI where applicable, and store these details securely rather than publishing them.", "Know how to contact your mobile operator, bank and primary email provider from another device."] },
      { type: "paragraph", text: "Device-finding and remote-lock services usually need to be configured before the loss. Their names, availability and functions vary by manufacturer, operating system, account region and device state. Consult the official documentation for your model. Do not install an unknown tracking application or share your account password with someone who offers to locate the device." },
      { type: "heading", text: "Act quickly after discovering the loss" },
      { type: "steps", title: "Immediate response priorities", items: ["Move to a safe place and note when and where you last had the device. If theft or danger is suspected, do not pursue the person or location yourself.", "Use another trusted device to access the manufacturer's official device-finding service. Check the last known location and available status without assuming the location is exact.", "If the device appears nearby and is likely misplaced, use an available sound or locate feature where safe. If it may be stolen, avoid direct confrontation.", "Use the official service to remotely lock or mark the device as lost, if that feature is available. Display only a safe contact method that does not expose another sensitive account.", "Contact your mobile operator to suspend or replace the SIM or eSIM if the device contains a mobile subscription and unauthorised use is possible.", "Secure important accounts from a trusted device. Prioritise primary email, financial services, messaging accounts and any service that can reset other accounts.", "Contact your bank or payment provider if cards, payment applications or banking sessions may be exposed. Ask about protecting the account and reviewing suspicious activity.", "Report theft to the appropriate authorities and provide identifying details and supporting records when requested."] },
      { type: "paragraph", text: "The order may change depending on the circumstances. If you see active financial misuse, contact the financial provider immediately. If the phone number may be taken over, contact the operator through a separate trusted phone. If a work device is involved, notify the organisation's IT or security contact promptly and follow its incident procedure." },
      { type: "heading", text: "Protect accounts even if the device is locked" },
      { type: "paragraph", text: "A remote lock is useful, but it does not replace account security. A thief may already have seen information, know the passcode, or gain access through a session or recovery method. Review account activity and revoke sessions or trusted-device access for the missing device where the service allows it. Change exposed passwords from a trusted device and enable stronger authentication where supported." },
      { type: "bullet-list", title: "Accounts to review", items: ["Primary email and cloud accounts that can reset other services.", "Banking, mobile-money, payment and cryptocurrency exchange accounts.", "Messaging and social media accounts that could be used to impersonate you.", "Work email, remote access, collaboration tools and business systems.", "Password managers, authenticator applications and accounts used to approve sign-ins.", "Shopping accounts that store payment details or personal delivery information."] },
      { type: "callout", tone: "principle", title: "Locking the device and securing accounts are separate tasks", body: "Remote locking protects the missing device from further local use where supported. Revoking sessions, changing exposed credentials and contacting providers protect accounts that may remain accessible elsewhere." },
      { type: "heading", text: "Understand remote lock and remote erase" },
      { type: "paragraph", text: "A remote-lock or lost-device feature attempts to secure the device while preserving the possibility of recovery. A remote-erase feature may remove local information, but it can also make later recovery or evidence collection harder. Availability and behaviour differ between devices. Some devices must reconnect to a network before a pending command takes effect." },
      { type: "paragraph", text: "Do not rush to erase a device if you may need local evidence for an investigation or if the organisation that owns it has a forensic response process. If sensitive data is at immediate risk, follow the device owner's incident policy and the manufacturer's official guidance. Remember that erasing the device does not automatically revoke every cloud session, cancel a SIM, recover money or secure accounts." },
      { type: "scenario", title: "A phone goes missing after a customer visit", setting: "A small-business owner in Port Harcourt discovers that a smartphone is missing after leaving a customer's premises. The phone contains an active email account, business messaging, banking alerts and photographs of invoices.", situation: "The owner cannot call the phone. A colleague reports that a customer has received a message from the owner's account asking for an urgent deposit into a different bank account. The owner has access to a separate trusted laptop.", evidence: ["The device is missing and its current location is not confirmed.", "A contact reports a suspicious payment request from the owner's account.", "The phone contained active business and financial sessions.", "The owner can use a separate trusted device to contact providers."], decision: "Should the owner focus only on locating the phone, or also contain the accounts and warn customers?", consequence: "A location search alone may leave active sessions available. Customers may send money to a fraudster if the impersonation is not addressed quickly.", response: "Use the trusted laptop to access the manufacturer's official device-finding service and mark the device as lost or lock it if supported. Contact the mobile operator and bank through official channels, secure primary email and business accounts, revoke unfamiliar sessions, warn customers through another verified channel and preserve the suspicious message and provider references." },
      { type: "heading", text: "Preserve useful information and follow up" },
      { type: "paragraph", text: "Record the time the device was last seen, when the loss was discovered, the steps taken and the provider reference numbers. Preserve suspicious messages, sign-in alerts, transaction notifications and relevant device-finding information. If a work device or customer data is involved, report the incident through the organisation's established process. Do not post serial numbers, IMEI details, identity documents or account information publicly." },
      { type: "steps", title: "Recovery and closure checklist", items: ["Confirm whether the device has been recovered, remotely locked or reported stolen.", "Confirm with the operator whether the SIM or eSIM has been suspended, replaced or otherwise secured.", "Review important accounts for new sessions, changed recovery details and suspicious activity.", "Check financial accounts and report unauthorised transactions through official dispute channels.", "Restore information only from backups and accounts you trust; update the device before returning it to normal use.", "If the device is not recovered, follow the manufacturer's and provider's process for removing it from trusted-device lists and replacing it.", "Keep the incident timeline, police or provider reports and case references in a secure location."] },
      { type: "professional-insight", title: "Treat device loss as an access-control incident", body: "Incident responders assess the device's data classification, active sessions, authentication role, network connectivity and ownership. They coordinate device containment with identity-provider and application-session revocation. A lost device is not just an asset-tracking problem; it may be an access path into multiple systems." },
      { type: "callout", tone: "takeaway", title: "Protect the device, the accounts and the people connected to them", body: "Prepare remote controls and backups before loss occurs. After a loss, use trusted channels to lock or locate the device, secure linked accounts, contact relevant providers, warn contacts and preserve evidence." },
      { type: "practical-action", title: "Create your lost-device readiness note", items: ["Record your device model, where to access its official finding service, the operator's support route, the accounts that need immediate protection and a trusted alternative contact method. Store the note securely and keep passwords, OTPs and recovery phrases out of it."] }
    ],
    knowledgeCheck: [
      {
        id: "CT-A06-M21-L01-Q01",
        prompt: "You discover that your phone is missing and it contains active email and banking sessions. What should you do alongside trying to locate it?",
        options: [
          "Wait until the phone is found before taking any account action",
          "Use a trusted device to lock it where supported and secure important accounts through official channels",
          "Post your account password online so someone can help",
          "Install a tracking application sent by an unknown caller"
        ],
        correctOption: 1,
        explanation: "Device containment and account protection are separate tasks. Use official tools from a trusted device and secure accounts that may remain accessible."
      },
      {
        id: "CT-A06-M21-L01-Q02",
        prompt: "Why should you avoid confronting someone at a location shown by a device-finding service?",
        options: [
          "The location may be approximate or delayed, and confrontation may put you in danger",
          "The map always identifies the person holding the device",
          "The location feature automatically proves theft",
          "The device can only be found while you are nearby"
        ],
        correctOption: 0,
        explanation: "Location information may not be exact or current. Prioritise personal safety and share relevant information with appropriate authorities."
      },
      {
        id: "CT-A06-M21-L01-Q03",
        prompt: "What is an important limitation of remote erasing a missing device?",
        options: [
          "It automatically cancels the mobile subscription",
          "It guarantees that every cloud session is revoked",
          "It may remove local evidence and does not by itself secure every connected account",
          "It proves that the device has been recovered"
        ],
        correctOption: 2,
        explanation: "Remote erase can remove local information, but account sessions, SIM service and cloud access may need separate actions. Consider evidence and organisational procedures before erasing."
      },
      {
        id: "CT-A06-M21-L01-Q04",
        prompt: "A colleague reports receiving a payment request from your missing phone's messaging account. What is the safest response?",
        options: [
          "Assume the message is genuine because it came from your number",
          "Warn contacts through a separate trusted channel and secure the account from another device",
          "Ask the colleague to send their password to verify the sender",
          "Wait for the phone to reconnect before notifying anyone"
        ],
        correctOption: 1,
        explanation: "An active session may be misused to impersonate you. Warn people independently and contain the account through its official security controls."
      }
    ]
  },
  "CT-A06-M21-L02": {
    lessonId: "CT-A06-M21-L02",
    version: "1.0",
    estimatedMinutes: 22,
    contentStatus: "draft",
    blocks: [
      { type: "lead", text: "Shared devices are common in homes, schools, offices, libraries, cybercafés and small businesses. A phone or computer may be used by several people, but that does not mean their accounts and information should be shared. A careless sign-in, saved password or forgotten session can allow the next user to access private messages, financial information or work systems. Safe shared-device use is about keeping each person's identity and data separate." },
      { type: "heading", text: "What makes a device shared?" },
      { type: "paragraph", text: "A shared device is any phone, tablet or computer that more than one person can use, whether access is occasional or routine. Examples include a family tablet, a school computer, an office workstation, a community centre computer or a cybercafé system. A device can also become temporarily shared when you lend your phone to someone to make a call, view a document or complete a task." },
      { type: "paragraph", text: "The central risk is not simply that another person touches the device. It is that one user's active session, stored credentials, files, browsing history or notifications may remain available to the next user. Even a person you trust may accidentally open, copy, change or disclose information that was not intended for them." },
      { type: "bullet-list", title: "Information that may remain exposed", items: ["Email, messaging and social media accounts that have not been signed out.", "Saved passwords, browser autofill data and password-manager access.", "Downloaded identity documents, photographs, work files and financial records.", "Cloud storage, synchronised contacts and browser history.", "Banking, payment, shopping and cryptocurrency sessions.", "One-time codes, account recovery messages and private notifications."] },
      { type: "heading", text: "Use separate identities, not shared sign-ins" },
      { type: "paragraph", text: "Where the operating system supports multiple user accounts or profiles, give each regular user a separate account protected by their own credentials. This helps separate files, settings and sessions. On a computer, sign in with your own operating-system profile rather than using another person's account. On a phone or tablet, use supported guest, multi-user or restricted-profile features where available." },
      { type: "paragraph", text: "Not every device supports multiple profiles, and some workplace or school devices are managed centrally. Follow the owner's or organisation's access policy. If a separate profile is not available, avoid signing into sensitive accounts on the shared device unless necessary. Use a private session only as an additional privacy measure, not as a substitute for signing out or preventing local access." },
      { type: "callout", tone: "principle", title: "One person, one account", body: "Do not share your personal password or leave your account open for the next user. Separate user identities make it easier to protect privacy, assign responsibility and remove access when someone no longer needs it." },
      { type: "heading", text: "Before using a public or shared computer" },
      { type: "steps", title: "A safer sign-in routine", items: ["Check that you are using the intended computer and that the owner permits the activity you plan to perform.", "Avoid public or untrusted computers for banking, cryptocurrency wallets, sensitive work or other high-impact activities where possible.", "If you must access an important service, use a trusted device instead whenever practical. Do not bypass organisational security controls.", "Use a separate account or browser profile if the system provides one and the owner allows it.", "Do not allow the browser to save your password or payment details. Decline prompts to remember the account on a shared device.", "Avoid downloading sensitive documents. If a download is essential, save it only to an approved location and remove the local copy when finished.", "Do not leave the device unattended while signed in. Lock the session if you must step away.", "Sign out of the service and close the session when finished."] },
      { type: "paragraph", text: "A private or incognito browser window mainly limits what the browser stores locally after the window is closed. It does not make you anonymous to the website, network operator or monitoring software on the device. It does not prevent keylogging, screen capture, malicious extensions or someone observing what you type. Do not treat private browsing as a guarantee of safety." },
      { type: "heading", text: "Protect passwords and authentication" },
      { type: "paragraph", text: "Never ask a shared-device browser to remember your personal password. Browser autofill can make a later user's access easier, especially if the browser profile itself is not protected. Use a password manager only through a trusted, properly secured session and ensure that you sign out or lock it before leaving. Do not store recovery codes, authentication seeds or wallet recovery phrases in shared folders, public downloads or browser notes." },
      { type: "paragraph", text: "Multi-factor authentication can reduce the impact of a stolen password, but the approval prompt must still be checked carefully. Never approve a sign-in you did not initiate. Avoid receiving a one-time code on a device or account that other users can access. Where possible, use passkeys or an authenticator method that is securely controlled by you, following the service's official guidance." },
      { type: "heading", text: "Lending your personal phone safely" },
      { type: "paragraph", text: "When lending a phone, decide exactly what the other person needs to do. If the device supports guest mode, app pinning, guided access or a restricted profile, use the appropriate feature to limit access to the intended application. The names and availability of these features vary by manufacturer and operating-system version. Check the official instructions for your model." },
      { type: "steps", title: "Before handing over your phone", items: ["Open the specific application or screen the other person needs, rather than handing over unrestricted access to your unlocked home screen.", "Use a guest, restricted or app-pinning feature if available and appropriate.", "Hide sensitive notification previews on the lock screen where practical.", "Keep banking, password-manager, email and private messaging applications closed and protected.", "Do not disclose your screen-lock code or account passwords merely to make a quick task easier.", "Take the device back promptly and end the restricted session using the device's normal controls."] },
      { type: "callout", tone: "warning", title: "A trusted person still does not need your password", body: "Sharing a passcode or leaving a session open removes an important boundary. If someone needs to use a service, use its approved separate-user or delegated-access feature rather than giving them your personal credentials." },
      { type: "heading", text: "After using a shared device" },
      { type: "steps", title: "Close the session properly", items: ["Sign out of each website and application you used, especially email, cloud storage and financial services.", "Close browser tabs and windows, including private windows, after signing out.", "Remove files you downloaded if the device owner permits and the files are no longer required. Empty the download or recycle location where appropriate, while respecting the owner's rules.", "Remove any temporary local documents or printouts containing personal information.", "Check that the browser did not save your password, payment details or address.", "If you used a password manager, sign out or lock it and confirm that the session is closed.", "On a service that offers a list of active sessions, review it later from your trusted device and revoke any session you do not recognise."] },
      { type: "paragraph", text: "Closing a browser window is not always the same as signing out. Some services keep a persistent session until you explicitly sign out or revoke the session. If you are unsure whether you ended access, return from a trusted device, review the account's security or device list and terminate the shared-device session." },
      { type: "heading", text: "Shared devices in schools and workplaces" },
      { type: "paragraph", text: "Schools, offices and community organisations should provide clear rules for user accounts, access permissions, data storage and session closure. Staff and learners should use individual accounts where feasible, avoid sharing credentials and save documents only in approved locations. Administrators should configure automatic screen locking, managed updates, restricted privileges and appropriate session timeouts." },
      { type: "professional-insight", title: "Shared-device controls are an organisational responsibility too", body: "IT teams should maintain an inventory of shared devices, apply supported security updates, separate standard users from administrators, manage browser and application policies, restrict unauthorised software and define procedures for temporary users. Logging should be proportionate, transparent and consistent with applicable privacy and workplace rules." },
      { type: "scenario", title: "A cybercafé session remains open", setting: "A student in Calabar uses a cybercafé computer to access an email account and download a school document before an application deadline.", situation: "The student closes the browser tab but does not sign out. The next customer opens the browser and finds the email account still active. The account contains identity documents and messages used to reset other services.", evidence: ["The student used a public computer without a separate operating-system profile.", "The email session remained active after the tab was closed.", "Sensitive documents were downloaded to the computer.", "The next customer can access the previous user's account. "], decision: "What should the student and café operator do to reduce the exposure?", consequence: "The next customer may read messages, download private documents or use account recovery links to take over other services.", response: "The student should immediately use a trusted device to change the exposed password, review account activity, revoke the café session and secure recovery options. The café operator should end the session, remove temporary local files in line with the café's procedure, and review how shared accounts and browser profiles are managed." },
      { type: "heading", text: "If you suspect a shared device exposed your account" },
      { type: "paragraph", text: "Act from a trusted device, not from the computer or phone you suspect. Change the affected password through the official service, revoke the shared-device session and review recent sign-ins and recovery details. If the same password was reused elsewhere, change it on those services too. If financial or work information may have been exposed, contact the relevant provider or security team and follow its incident-reporting process." },
      { type: "bullet-list", title: "Warning signs worth investigating", items: ["An account remains signed in after you believe you signed out.", "The browser offers to autofill credentials you did not intend to save.", "A security alert shows a device, location or sign-in time you cannot explain.", "Files or browser downloads remain on a public or shared computer.", "A password, recovery email or phone number has changed without your authorisation.", "Messages appear to have been read, sent or deleted without your action."] },
      { type: "callout", tone: "takeaway", title: "Leave no active access behind", body: "Use separate profiles, keep credentials private, avoid sensitive work on untrusted devices and explicitly sign out. After a shared session, verify that accounts and local files are no longer exposed." },
      { type: "practical-action", title: "Audit your shared-device habits", items: ["Identify any shared computer, family device, school workstation or borrowed phone you use. Write down which accounts you access, whether separate profiles are available, how you sign out and how you can revoke a session later. Change one unsafe habit before your next shared-device session."] }
    ],
    knowledgeCheck: [
      {
        id: "CT-A06-M21-L02-Q01",
        prompt: "Why is closing a browser tab not enough when you finish using email on a public computer?",
        options: [
          "The computer will automatically delete all saved passwords",
          "The website session may remain active until you explicitly sign out or revoke it",
          "Closing a tab permanently disables the email account",
          "The next user cannot open previously used websites"
        ],
        correctOption: 1,
        explanation: "A service may maintain a persistent authenticated session after a tab is closed. Explicitly sign out and, if necessary, revoke the session from a trusted device."
      },
      {
        id: "CT-A06-M21-L02-Q02",
        prompt: "What is the safest way for several family members to use one computer regularly?",
        options: [
          "Use one shared administrator account and tell everyone the password",
          "Save all passwords in the same browser profile",
          "Create separate user accounts or profiles where the device supports them",
          "Keep every account signed in so users can switch quickly"
        ],
        correctOption: 2,
        explanation: "Separate profiles help keep each person's files, settings and sessions apart. Follow device-owner or organisational policy where profiles are managed."
      },
      {
        id: "CT-A06-M21-L02-Q03",
        prompt: "What does private or incognito browsing NOT guarantee?",
        options: [
          "That the browser will limit some local history storage",
          "That a website or network operator cannot observe activity or that the device is free of monitoring software",
          "That a private window can be closed",
          "That the user can open a website"
        ],
        correctOption: 1,
        explanation: "Private browsing mainly limits certain local browser records. It does not provide anonymity or protect against keyloggers, monitoring software or observation."
      },
      {
        id: "CT-A06-M21-L02-Q04",
        prompt: "You realise you left your email account signed in at a cybercafé. What is the best next step?",
        options: [
          "Wait to see whether the next customer sends a message",
          "Post your password in a public group to ask for help",
          "Use a trusted device to change an exposed password, revoke the session and review account activity",
          "Assume the account is safe because you closed the browser tab"
        ],
        correctOption: 2,
        explanation: "Secure the account from a trusted device, terminate the public-computer session and check for unauthorised changes or activity."
      }
    ]
  },
  "CT-A06-M21-L03": {
    lessonId: "CT-A06-M21-L03",
    version: "1.0",
    estimatedMinutes: 22,
    contentStatus: "draft",
    blocks: [
      { type: "lead", text: "Device-location and remote-locking tools can help you respond when a phone, tablet or computer is lost or stolen. They can show a recent or approximate location, make a device ring, display a recovery message, lock its screen or, in some circumstances, erase its data. These features are useful, but they are not magic tracking systems. Their availability and accuracy depend on the device, settings, connectivity, account access and the service provider." },
      { type: "heading", text: "Understand what device location services do" },
      { type: "paragraph", text: "A device-finding service uses information made available by the device and its ecosystem to help an authorised account holder locate or manage a device. Depending on the platform, location may be derived from GPS or other satellite positioning, nearby Wi-Fi networks, mobile networks, Bluetooth-based finding networks or a combination of signals. The service may display a current location, a last-known location or an approximate area." },
      { type: "paragraph", text: "The location shown on a map is not necessarily the device's exact physical position. Indoor environments, tall buildings, poor satellite visibility, network conditions, disabled location settings, battery state and delays in reporting can all affect the result. A map marker should be treated as an investigative clue, not proof that a particular person has the device or that it is inside a specific room or building." },
      { type: "bullet-list", title: "Common capabilities may include", items: ["Show a current or last-known location when the device and service can provide it.", "Play a sound to help locate a misplaced device nearby.", "Display a lost-device message or contact method on the lock screen.", "Remotely lock the device or mark it as lost, where supported.", "Show device details or its last reported status.", "Offer a remote erase option for situations where protecting local data takes priority."] },
      { type: "heading", text: "Location, locking and erasing are different actions" },
      { type: "paragraph", text: "Location helps you understand where a device may be. Remote locking attempts to prevent further ordinary access to the device. Remote erasing attempts to remove local data. These actions solve different problems and should not be confused. A location service does not automatically lock a device, and locking a device does not automatically revoke every account session or cancel its mobile subscription." },
      { type: "callout", tone: "principle", title: "Use the least disruptive effective action first", body: "When a device is missing, consider whether locating or locking it is enough. Erasing can be appropriate when data exposure is severe, but it may reduce recovery options or remove evidence. Follow official guidance and organisational policy before choosing." },
      { type: "heading", text: "Prepare the service before you need it" },
      { type: "steps", title: "Set up and check your device-finding options", items: ["Identify the official device-finding service for your operating system and manufacturer.", "Enable the feature in the device settings while you still have the device.", "Confirm that the device is associated with the correct personal or organisational account.", "Protect that account with a unique password and strong authentication.", "Review location and background permissions required by the service, using official settings and documentation.", "Check whether offline finding, last-known location or a trusted-device network is supported by your model and region.", "Learn where the remote lock, lost mode and erase controls are located without actually triggering them.", "Keep recovery codes and account recovery methods secure and accessible from another trusted device."] },
      { type: "paragraph", text: "Feature names and menu paths vary. Apple devices use Apple's Find My ecosystem; Android devices may use Google's Find Hub or manufacturer-supported services; Windows devices may offer a device-finding feature subject to edition, configuration and account requirements. Check the current official instructions for the exact model and software version. Do not rely on a third-party website that asks you to enter your device account password to locate a phone." },
      { type: "heading", text: "Know what must be true for location to work" },
      { type: "paragraph", text: "Some services need the device to be powered on, signed in, configured for finding and able to communicate. Others may provide limited offline or last-known-location features through supported hardware and networks. A device with a depleted battery, no network connection or disabled finding settings may not report a fresh location. Do not assume that the absence of a location update means the device has been destroyed, switched off or stolen by a particular person." },
      { type: "bullet-list", title: "Reasons a location may be missing or inaccurate", items: ["The device is powered off, has a depleted battery or has not reported recently.", "Mobile data, Wi-Fi, Bluetooth or location services are unavailable or restricted.", "The device is indoors or in an environment that reduces positioning accuracy.", "The account, operating system or device model does not support the expected feature.", "The service displays a last-known location rather than a live position.", "The device has not completed setup, or the relevant finding feature was not enabled before the loss."] },
      { type: "heading", text: "Use remote locking safely" },
      { type: "paragraph", text: "Remote locking or lost mode can help protect information while you attempt recovery. It may require the device to reconnect before the command is received. If a recovery message is displayed, use a safe contact route that does not reveal your personal email address, home address, account credentials or other sensitive details. Never include a password, one-time code or recovery phrase in the message." },
      { type: "steps", title: "A safe remote-lock process", items: ["Use a separate trusted device and manually navigate to the official manufacturer or platform service.", "Confirm that you are signed in to the account associated with the missing device.", "Select the correct device by checking its model and identifying details.", "Review the available options and select lost mode or remote lock if supported.", "Use a minimal recovery message and a safe contact method, if the service permits one.", "Record the action and any confirmation shown by the service.", "Continue protecting important accounts separately; do not assume the lock has revoked cloud sessions or financial access."] },
      { type: "callout", tone: "warning", title: "Beware of fake recovery messages", body: "After a theft, criminals may send messages claiming that the device has been found and ask you to sign in through a link, disclose a verification code or remove the device from your account. Do not use links in unsolicited messages. Access the official service independently and never disclose your password or authentication code." },
      { type: "heading", text: "Decide carefully before remote erasing" },
      { type: "paragraph", text: "Remote erase may be appropriate if sensitive information is at serious risk and recovery is unlikely, but it is a significant decision. Depending on the platform, the command may only complete when the device reconnects. Erasing local data does not necessarily erase cloud backups, revoke all account sessions, cancel a SIM or remove information already copied by another person." },
      { type: "paragraph", text: "If the device belongs to an employer, school or client, contact the responsible IT or security team before erasing it unless an established emergency procedure instructs you otherwise. An organisation may need to preserve evidence, meet reporting obligations or use a managed remote-wipe process. For a personal device, weigh the sensitivity of the data against the value of continued recovery and evidence collection." },
      { type: "heading", text: "Respect privacy and legal boundaries" },
      { type: "paragraph", text: "Device-finding services should be used to locate or manage devices you own or are authorised to administer. Do not use account access, tracking applications or location-sharing features to monitor another person without their knowledge and a lawful basis. A device's location is sensitive information. Protect screenshots, location history and identifying details, and share them only with appropriate people or authorities when necessary." },
      { type: "paragraph", text: "If a family member, employee or learner uses a device managed by someone else, explain the relevant location and management arrangements transparently and follow applicable law and organisational policy. Do not secretly install tracking software or bypass another person's account protections. For a missing person's emergency, contact the appropriate emergency services rather than attempting unauthorised access." },
      { type: "scenario", title: "A location marker appears near a shopping complex", setting: "A small-business owner in Lagos loses a work phone after visiting several shops. The official device-finding service later displays a location marker near a busy shopping complex.", situation: "A colleague suggests travelling to the marker and confronting anyone carrying a similar phone. The service labels the location as approximate and shows that the device last reported some time ago.", evidence: ["The location is approximate rather than a confirmed indoor position.", "The report is not live and may be delayed.", "The phone contains active work and personal accounts.", "The owner can access the official service from a trusted laptop."], decision: "Should the owner confront people at the displayed location or use the information as one part of a safer recovery process?", consequence: "A map marker can be inaccurate. Confrontation could endanger the owner or an innocent person, while delaying account protection could leave sensitive sessions exposed.", response: "The owner should use the official service to mark or lock the device if supported, secure important accounts, contact the mobile operator and employer, preserve the location report and incident details, and share relevant information with appropriate authorities. They should not confront anyone based on an approximate marker." },
      { type: "heading", text: "Verify that the action actually worked" },
      { type: "paragraph", text: "After issuing a remote command, check the official service for its reported status. A pending command is not the same as a completed command. Keep a record of the time, selected device, action and confirmation. If the service cannot reach the device, continue with account security and provider contacts rather than repeatedly relying on the map." },
      { type: "steps", title: "A practical missing-device response", items: ["Use a trusted device to open the official device-finding service.", "Check whether the displayed position is current, last known or approximate.", "Use sound only when the device is likely nearby and it is safe to do so.", "Mark the device as lost or remotely lock it where supported.", "Secure email, financial, messaging and work accounts from a trusted device.", "Contact the mobile operator to protect the SIM or eSIM if necessary.", "Consider erasing only after assessing data risk, evidence needs and recovery options.", "Preserve reports and reference numbers, and report suspected theft through appropriate channels."] },
      { type: "professional-insight", title: "Location is one signal in an incident, not a verdict", body: "Incident responders correlate device-finding data with timestamps, account sign-in records, operator information and reports from the device owner. They document uncertainty and avoid treating approximate geolocation as proof of identity, possession or intent." },
      { type: "callout", tone: "takeaway", title: "Prepare, lock, verify and protect accounts", body: "Enable official finding features in advance. Understand the difference between a location estimate, a remote lock and a remote erase. Verify command status, respect privacy and protect connected accounts independently." },
      { type: "practical-action", title: "Check your device recovery settings", items: ["On a device you own, locate the official finding service and confirm whether it is enabled. Read how to mark the device as lost and how to erase it, but do not trigger either action as a test. Record the official service name and the account recovery route securely."] }
    ],
    knowledgeCheck: [
      {
        id: "CT-A06-M21-L03-Q01",
        prompt: "A device-finding service shows an approximate location from several hours ago. What does this information establish?",
        options: [
          "It proves the device is currently inside a specific building",
          "It identifies the person who has the device",
          "It provides a location clue that may be delayed or imprecise",
          "It proves the device has been permanently switched off"
        ],
        correctOption: 2,
        explanation: "A location may be approximate or last known. It is a useful clue, not proof of current position, identity or possession."
      },
      {
        id: "CT-A06-M21-L03-Q02",
        prompt: "What is the main difference between remote locking and remote erasing?",
        options: [
          "Remote locking attempts to restrict device access, while remote erasing attempts to remove local data",
          "Remote locking cancels a SIM, while remote erasing contacts the police",
          "Both actions always delete every cloud backup",
          "Remote erasing guarantees that every account session is revoked"
        ],
        correctOption: 0,
        explanation: "Locking and erasing have different purposes. Neither action should be assumed to cancel a subscription or revoke all sessions in connected services."
      },
      {
        id: "CT-A06-M21-L03-Q03",
        prompt: "You receive a message saying your stolen phone has been found and asking you to enter your account password through a link. What should you do?",
        options: [
          "Enter the password quickly before the finder changes their mind",
          "Share your one-time code so the finder can prove ownership",
          "Remove the device from your account using the message link",
          "Avoid the link and independently open the official device-finding service"
        ],
        correctOption: 3,
        explanation: "Fake recovery messages may be designed to steal credentials or persuade owners to remove a device from account protection. Use the official service independently."
      },
      {
        id: "CT-A06-M21-L03-Q04",
        prompt: "Why might an organisation ask you to consult its security team before remotely erasing a missing work device?",
        options: [
          "Remote erase always damages the network",
          "The organisation may need to preserve evidence and follow its incident-response procedure",
          "Work devices cannot be remotely locked",
          "Erasing a device automatically restores every file"
        ],
        correctOption: 1,
        explanation: "A managed device may contain evidence or information subject to organisational and legal requirements. Follow the authorised response process before erasing."
      }
    ]
  },
  "CT-A06-M21-L04": {
    lessonId: "CT-A06-M21-L04",
    version: "1.0",
    estimatedMinutes: 22,
    contentStatus: "draft",
    blocks: [
      { type: "lead", text: "When a phone, tablet or computer is lost, stolen or accessed by someone else, the device is only one part of the incident. The accounts connected to it may still be reachable through active sessions, saved passwords, trusted-device approvals, recovery messages or a phone number. Securing those accounts quickly can prevent a missing device from becoming an email takeover, financial loss or wider identity compromise." },
      { type: "heading", text: "Think beyond the missing device" },
      { type: "paragraph", text: "A device may contain signed-in accounts even when you do not remember entering a password recently. Applications often keep sessions active to make everyday use convenient. A thief who can unlock the device, or who gains access through an exposed session, may be able to read messages, impersonate you, change account settings or request password resets elsewhere. A remote lock helps protect the physical device, but it does not automatically terminate every session or secure every account." },
      { type: "bullet-list", title: "Prioritise accounts by their ability to cause further harm", items: ["Primary email accounts used for password resets, security alerts and account recovery.", "Mobile network accounts and phone numbers used to receive verification messages.", "Banking, payment, mobile-money and cryptocurrency services.", "Password managers, authenticator applications and passkey or trusted-device controls.", "Messaging and social media accounts that can be used to impersonate you or contact others.", "Cloud storage, work accounts and services containing personal, customer or organisational data."] },
      { type: "heading", text: "Start from a trusted device and network" },
      { type: "paragraph", text: "Use a device you trust and a network you consider safe. Navigate independently to the official website or application of each service. Do not follow sign-in links in unexpected messages claiming to help recover the missing device. If your primary phone number may be compromised, avoid relying on SMS sent to that number as your only way to secure accounts. Use an alternative recovery method that you control and contact the mobile operator through an official channel." },
      { type: "steps", title: "Establish a secure response point", items: ["Use a trusted computer or another person's device only with their permission, and avoid saving credentials on it.", "Use a secure network and manually enter the official address of the service you need.", "Make sure the recovery email account or alternative authentication method you plan to use is itself secure.", "Keep a written incident timeline and provider reference numbers in a private location.", "If a work device is involved, notify the authorised IT or security team and follow its incident process."] },
      { type: "heading", text: "Secure your primary email first" },
      { type: "paragraph", text: "Email is often the control centre for digital identity. It may receive password-reset links, sign-in alerts, invoices, identity documents and private correspondence. If an attacker controls the email account, they may be able to reset other accounts even after the missing phone has been locked. Check the account's recent activity, signed-in devices, recovery email addresses, phone numbers, forwarding rules and connected applications." },
      { type: "steps", title: "Email account containment", items: ["Access the email provider through its official website or application from a trusted device.", "Change the password if it may have been stored on or exposed through the missing device. Use a unique password.", "Review active sessions and sign out the missing device and any session you do not recognise.", "Check recovery email addresses, phone numbers, forwarding rules, filters and delegated access for unauthorised changes.", "Review recent security alerts and account activity, noting unfamiliar sign-ins or changes.", "Enable or verify strong multi-factor authentication using a method that is not dependent solely on the missing device or number.", "Secure the recovery account and store backup codes safely outside the missing device."] },
      { type: "callout", tone: "principle", title: "Protect the account that protects the others", body: "A secure primary email account makes it harder for an attacker to reset other services. Prioritise it early, then review the accounts that depend on it." },
      { type: "heading", text: "Revoke sessions and trusted-device access" },
      { type: "paragraph", text: "Many services provide a security page showing devices, browsers or sessions that have accessed the account. Remove the missing device and revoke sessions you cannot identify. Some services distinguish between signing out of one device, revoking all sessions, removing a trusted device and deleting an account. Read the service's official instructions so you choose the correct control." },
      { type: "paragraph", text: "Changing a password may invalidate some sessions, but not every service handles sessions in the same way. Do not assume a password change has removed all access. Where available, use the explicit sign-out-everywhere or revoke-session function and verify the result. Review connected applications, app-specific passwords, API tokens and delegated access if the account supports them." },
      { type: "heading", text: "Protect financial and payment services" },
      { type: "paragraph", text: "If a missing device contained banking or payment applications, contact the bank or provider promptly using a verified telephone number, official application or branch. Explain that the device is missing and ask what steps are available to suspend mobile access, block cards or tokens, reset mobile banking registration, revoke trusted-device authorisations and monitor transactions. Procedures differ between providers, so follow their official advice." },
      { type: "steps", title: "Financial account response", items: ["Contact the bank or payment provider through an official channel from a separate device.", "Report any unauthorised transaction immediately and request a case or complaint reference.", "Ask whether mobile-app access, saved cards, payment tokens or trusted-device approvals should be suspended or reset.", "Review recent transfers, card transactions, beneficiaries and account-profile changes.", "Change exposed banking credentials through the provider's official process.", "Keep transaction alerts and evidence, and follow the provider's instructions for disputes and recovery."] },
      { type: "paragraph", text: "For cryptocurrency services, distinguish between a custodial exchange account and a self-custody wallet. Contact an exchange through its official security process if its account session or device access may be exposed. A self-custody wallet's recovery phrase is not a customer-support password. Never send a phrase or private key to anyone claiming to freeze, recover or secure the wallet. If a secret phrase may have been exposed, treat the wallet as compromised and follow trusted wallet guidance to protect remaining assets." },
      { type: "heading", text: "Secure your mobile number and messaging accounts" },
      { type: "paragraph", text: "If the missing device contains your SIM or eSIM, contact the mobile operator to report the loss and ask about suspending the line, replacing the SIM and protecting the account against unauthorised replacement or number porting. Verify the operator's identity checks and keep the reference number. A replacement SIM may restore your number, but it does not by itself secure email, banking or messaging sessions." },
      { type: "paragraph", text: "Messaging services may offer linked-device lists, session controls, PINs or registration locks. Use the official service to review linked devices and remove the missing one. Warn close contacts through another verified channel if there is a risk that someone may impersonate you, request money or distribute malicious links from your account." },
      { type: "heading", text: "Secure work, cloud and social accounts" },
      { type: "paragraph", text: "For a work device, the employer may be able to revoke corporate sessions, disable a managed account, rotate credentials or issue a remote wipe through approved management tools. Do not attempt to bypass those controls or independently erase a managed device. Report the loss promptly, especially if it held customer information, confidential documents, administrator access or regulated data." },
      { type: "bullet-list", title: "Further checks", items: ["Review cloud-storage sharing links and remove links that should no longer be active.", "Revoke access for connected applications you do not recognise or no longer need.", "Review social-media sessions, recovery details, administrator roles and advertising or business account access.", "Check collaboration tools, remote-access services and work VPN sessions.", "Review password-manager devices and authenticator recovery options.", "Notify the organisation's privacy, compliance or security contact if personal or customer data may be involved."] },
      { type: "scenario", title: "A missing phone and an unexpected bank alert", setting: "A trader in Abuja discovers that a phone containing email, messaging and mobile-banking applications has disappeared during a busy market day.", situation: "From a trusted laptop, the trader sees a bank notification for a transfer they did not make. A friend also reports receiving a message asking for an urgent loan from the trader's messaging account.", evidence: ["The phone is missing and its current location is uncertain.", "A financial transaction has been reported that the trader did not authorise.", "The messaging account may be used to impersonate the trader.", "The trader has access to a separate trusted laptop and can contact providers."], decision: "Should the trader wait to recover the phone before securing accounts, or contain the accounts and report the transaction immediately?", consequence: "Waiting may allow further transfers, password resets or fraudulent messages. A device location search alone cannot stop account misuse.", response: "The trader should contact the bank immediately through an official channel and report the transaction, secure the primary email account, revoke the missing device's sessions, contact the mobile operator, remove the missing device from messaging and other account lists, and warn contacts through a separate trusted channel. Preserve alerts and reference numbers." },
      { type: "heading", text: "Preserve evidence while containing the incident" },
      { type: "paragraph", text: "Keep relevant bank alerts, security notifications, suspicious messages, device-finding reports, support reference numbers and a timeline of actions. Record what was observed and when; avoid editing original messages or deleting evidence that may be needed for an investigation. If you take screenshots, store them securely and avoid sharing personal account details publicly. Follow official reporting procedures for suspected fraud, identity theft or workplace data exposure." },
      { type: "steps", title: "Verify that account recovery is complete", items: ["Confirm that the primary email password and recovery methods are under your control.", "Confirm that the missing device's sessions and trusted-device access have been revoked where supported.", "Check that no unfamiliar recovery email, phone number, forwarding rule or connected application remains.", "Confirm with the bank or payment provider that reported transactions and access restrictions have been handled.", "Verify that the mobile operator has secured the line and completed any requested SIM replacement or suspension.", "Check messaging, social, cloud and work accounts for suspicious activity and unauthorised changes.", "Re-enable or configure strong authentication on a replacement device using official instructions.", "Continue monitoring important accounts and keep the incident references until the matter is resolved."] },
      { type: "callout", tone: "warning", title: "Expect follow-up recovery scams", body: "After a device loss or financial incident, criminals may pose as bank staff, mobile operators, police officers, wallet support agents or recovery specialists. They may know some details about the incident. Independently contact each organisation using a verified channel, and never disclose passwords, one-time codes, private keys or recovery phrases." },
      { type: "professional-insight", title: "Identity containment must be coordinated", body: "Incident responders map the missing device to identities, sessions, recovery channels, financial services and organisational access. They revoke exposed access, preserve evidence, communicate with service owners and verify each control rather than assuming one password change resolves the incident." },
      { type: "callout", tone: "takeaway", title: "Secure identities, not just hardware", body: "Use a trusted device to protect primary email, revoke sessions, contact financial and mobile providers, secure messaging and work accounts, preserve evidence and verify recovery. The missing device may be recovered later; account containment should not wait." },
      { type: "practical-action", title: "Build your account-containment priority list", items: ["List the accounts that would cause the greatest harm if accessed through your phone or computer. Mark the official recovery route for each, identify how to revoke its sessions and record a separate provider contact method. Store the list securely without including passwords, one-time codes or recovery phrases."] }
    ],
    knowledgeCheck: [
      {
        id: "CT-A06-M21-L04-Q01",
        prompt: "Why should a person secure their primary email account early after losing a phone?",
        options: [
          "Email is always the only account on a phone",
          "Email may be used to reset passwords and control recovery for many other accounts",
          "Changing an email password automatically blocks every bank card",
          "Email security makes a missing device appear on a map"
        ],
        correctOption: 1,
        explanation: "Primary email often receives password-reset links and security alerts. If it is compromised, an attacker may take over other accounts."
      },
      {
        id: "CT-A06-M21-L04-Q02",
        prompt: "After changing a password, what should you do if the service provides a separate session-revocation option?",
        options: [
          "Assume every session has already ended",
          "Share the new password with the person who found the device",
          "Use the official security page to revoke the missing device's session and verify the result",
          "Delete the email account immediately"
        ],
        correctOption: 2,
        explanation: "Session handling differs by service. Explicitly revoke the missing device's session where supported and check the account's device list."
      },
      {
        id: "CT-A06-M21-L04-Q03",
        prompt: "You notice an unauthorised bank transfer after your phone goes missing. What is the priority?",
        options: [
          "Contact the bank or payment provider immediately through an official channel and report the transaction",
          "Wait until the phone is recovered",
          "Post your banking details online to ask for help",
          "Send your PIN to a caller claiming to be bank support"
        ],
        correctOption: 0,
        explanation: "Prompt reporting allows the provider to advise on account restrictions, transaction disputes and further protection. Never disclose PINs or authentication codes."
      },
      {
        id: "CT-A06-M21-L04-Q04",
        prompt: "What should you do if a self-custody wallet recovery phrase may have been exposed through a missing device?",
        options: [
          "Send the phrase to a recovery agent for verification",
          "Assume uninstalling the wallet makes the phrase secret again",
          "Reuse the same phrase in a new wallet without checking",
          "Treat the wallet as compromised and follow trusted wallet guidance to secure remaining assets"
        ],
        correctOption: 3,
        explanation: "An exposed recovery phrase should no longer be trusted as secret. Never disclose it to support agents; use official wallet guidance to protect remaining assets."
      }
    ]
  },
  "CT-A06-M21-L05": {
    lessonId: "CT-A06-M21-L05",
    version: "1.0",
    estimatedMinutes: 22,
    contentStatus: "draft",
    blocks: [
      { type: "lead", text: "The International Mobile Equipment Identity, usually called the IMEI, is a device identifier used by mobile networks and industry systems to distinguish cellular equipment. It can be useful when reporting a lost or stolen phone, checking device records or contacting a mobile operator. But an IMEI is not a live GPS tracker, a password, proof of ownership by itself or a guarantee that a device can be recovered. Understanding what it can and cannot do helps you use it safely." },
      { type: "heading", text: "What an IMEI identifies" },
      { type: "paragraph", text: "An IMEI is a unique equipment identifier assigned to a cellular device. It is commonly a 15-digit number and is associated with the mobile equipment rather than being the phone number assigned to a SIM. A phone number identifies a subscriber line or service; a SIM or eSIM profile contains subscriber credentials; and the IMEI identifies the cellular equipment presented to the network. These identifiers serve different purposes and should not be confused." },
      { type: "bullet-list", title: "Understand the difference", items: ["IMEI: identifies cellular equipment for network and device-management purposes.", "Phone number: identifies the mobile line or service through which calls and messages are routed.", "SIM or eSIM: contains subscriber credentials and network profile information used to authenticate a mobile subscription.", "Serial number: a manufacturer-assigned identifier used for product support, warranty and inventory purposes.", "Account identifier: identifies a person or organisation within a service such as email, banking or a device-finding platform."] },
      { type: "paragraph", text: "Some devices that support more than one SIM or cellular line may have more than one IMEI. The number of identifiers depends on the device design and cellular capabilities. A Wi-Fi-only tablet may not have an IMEI because it does not operate as cellular equipment. Always check the manufacturer's documentation for the exact model." },
      { type: "heading", text: "Where to find your IMEI safely" },
      { type: "paragraph", text: "Many cellular phones display the IMEI in the device settings, often under About phone, About device or a similar information screen. Some models display it when a standard device-information code is entered in the phone dialler; availability varies by manufacturer and model. The original packaging, purchase record or manufacturer account may also contain the identifier. A mobile operator or authorised service centre may be able to help confirm the equipment details after verifying your identity." },
      { type: "steps", title: "Record your device identifiers before a loss", items: ["Open the device's official settings and find the model and IMEI information.", "If the phone has multiple IMEIs, record each one and label which cellular slot or line it belongs to.", "Record the serial number and model separately; do not label the serial number as an IMEI.", "Compare the details with the original packaging or purchase documentation where available.", "Store the information in a secure password manager or protected personal record that you can access from another trusted device.", "Keep a purchase receipt or other ownership evidence separately from the identifier list."] },
      { type: "callout", tone: "warning", title: "Do not publish your IMEI", body: "An IMEI is a sensitive device identifier. Avoid posting it publicly, sharing it in open social-media comments or sending it to unknown people. Provide it only through verified operator, manufacturer, insurer, law-enforcement or authorised service channels when there is a legitimate need." },
      { type: "heading", text: "What an IMEI can help with" },
      { type: "paragraph", text: "A mobile operator may use an IMEI in equipment records and may be able to apply network-level restrictions to a reported device, subject to its processes, available systems and applicable rules. An IMEI may help distinguish the reported equipment from the SIM or phone number used in it. It can also be useful when making a theft report, submitting an insurance claim or asking an authorised service provider to confirm a device's identity." },
      { type: "paragraph", text: "In some countries and network environments, operators or authorised bodies use equipment identity registers or blocking arrangements to prevent certain reported devices from accessing participating networks. Coverage, sharing arrangements, eligibility and procedures differ. A block may not work across every network or country, and it does not necessarily stop use of the device over Wi-Fi or prevent access to data already stored on it." },
      { type: "heading", text: "What an IMEI cannot do by itself" },
      { type: "bullet-list", title: "Important limitations", items: ["It does not provide an ordinary user with a live map or GPS location of a phone.", "It does not reveal the name or identity of the person currently holding a device.", "It does not unlock a phone, reveal its passcode or provide access to its contents.", "It does not automatically suspend a SIM, cancel a mobile number or secure online accounts.", "It does not guarantee that a reported device will be blocked on every network or recovered by authorities.", "It does not prove ownership without supporting records such as a receipt, account record or formal report."] },
      { type: "paragraph", text: "Mobile networks may process equipment identifiers as part of network operations, but access to network records and location-related information is controlled by operators and applicable law. Ordinary users cannot lawfully obtain another person's private network location simply by knowing an IMEI. Be cautious of websites, applications or individuals claiming that entering a number will reveal a phone's exact live location." },
      { type: "callout", tone: "principle", title: "An identifier is not a tracking service", body: "The IMEI can help authorised organisations identify equipment and process a report. Use the manufacturer's official finding service for supported device-location features, and contact your operator about network-level protection." },
      { type: "heading", text: "Use the IMEI when reporting a missing device" },
      { type: "steps", title: "A responsible reporting process", items: ["Use a trusted device to access the manufacturer's official device-finding service and consider remote locking where available.", "Contact your mobile operator using its official support channel and report the missing device and affected SIM or eSIM.", "Ask whether the operator can suspend the line, replace the SIM and record or restrict the reported equipment identifier under its procedures.", "Provide the IMEI only through the verified channel and ask what documentation or proof of ownership is required.", "Report suspected theft to the appropriate authorities and provide the IMEI, model, serial number, purchase evidence and incident details as requested.", "Keep the operator and report reference numbers, dates and names or service identifiers of the channels used.", "Secure email, financial, messaging and work accounts independently; an equipment report does not replace account containment."] },
      { type: "paragraph", text: "A report should be factual. State when and where the device was last seen, whether theft is suspected, the make and model, the identifier and the actions already taken. Do not invent a location or accuse a person based on a device-finding estimate. Follow the operator's and authorities' instructions about additional evidence." },
      { type: "heading", text: "Understand IMEI tampering and suspicious services" },
      { type: "paragraph", text: "Be wary of people who offer to change, rewrite, clone or remove an IMEI to bypass a device restriction, hide the origin of a phone or evade network controls. Altering equipment identifiers may be unlawful or prohibited under applicable rules and can interfere with network integrity, investigations, warranty or device support. Do not attempt to alter an identifier or pay an unknown technician to do so." },
      { type: "paragraph", text: "A seller who refuses to provide ordinary purchase documentation, whose device details do not match its packaging, or who pressures you to buy a phone with a questionable network status deserves additional scrutiny. Check the device through the operator or authorised channels available in your country, and obtain a proper receipt. An online IMEI-check website may have incomplete or outdated data; a clean result is not a guarantee that a device is legitimate or will remain unblocked." },
      { type: "scenario", title: "A stolen phone and a fake tracking offer", setting: "A student in Enugu reports a missing smartphone after travelling home. A person on social media claims they can trace any phone's exact location using only its IMEI for a fee.", situation: "The person asks the student to send the IMEI, phone number, email password and an advance payment. They promise to recover the device within an hour.", evidence: ["The service is offered by an unknown social-media account.", "The person asks for credentials that are not needed to report an equipment identifier.", "The promise of exact live location from an IMEI alone is unsupported.", "The student has access to the mobile operator and the manufacturer's official device-finding service."], decision: "Should the student pay the account and disclose credentials, or use verified reporting and recovery channels?", consequence: "The student may lose money, expose accounts and provide a criminal with further personal information without receiving a legitimate location service.", response: "Do not pay or share passwords, codes or unnecessary identifiers. Use the official device-finding service, contact the mobile operator about the SIM and equipment report, report suspected theft through appropriate channels, preserve the social-media messages and secure linked accounts." },
      { type: "heading", text: "IMEI, privacy and responsible handling" },
      { type: "paragraph", text: "An IMEI can be linked to a particular device and may be associated with subscriber or network records when used. Treat it as personal or sensitive operational information. Share it only when needed for a legitimate support, ownership, insurance, reporting or law-enforcement process. Verify the recipient independently and use an official portal, branch or published support route." },
      { type: "paragraph", text: "Do not use an IMEI to try to identify, locate or monitor another person. Do not access operator systems, buy leaked records or use a tracking service that claims to bypass privacy protections. Requests for network information should be handled by authorised organisations under the relevant legal process." },
      { type: "heading", text: "Build a complete device record" },
      { type: "bullet-list", title: "Keep these details securely", items: ["Manufacturer, model and colour or other distinguishing description.", "IMEI or IMEIs for cellular equipment, labelled correctly.", "Serial number and purchase receipt or invoice.", "Date of purchase and seller or authorised retailer details.", "Mobile operator and line information, stored separately from passwords.", "Official device-finding service and account recovery route.", "Operator support route and any insurance or workplace asset reference."] },
      { type: "professional-insight", title: "Equipment identity is one part of incident handling", body: "A device incident may involve equipment identifiers, subscriber records, account sessions, location evidence and ownership records. Each data source has different access controls and evidential value. Analysts should document the source and time of each record, preserve original evidence and avoid claiming that an IMEI alone proves location, user identity or criminal conduct." },
      { type: "callout", tone: "takeaway", title: "Record it, protect it and report it correctly", body: "Know your device's IMEI before a loss. Keep it private, provide it only to verified channels and understand that it helps identify equipment rather than independently tracking a phone or securing accounts." },
      { type: "practical-action", title: "Create a secure device identity record", items: ["On a cellular device you own, locate the IMEI in the official settings and record it alongside the model, serial number and purchase evidence. If there are multiple IMEIs, label each one. Store the record securely and do not post it publicly or use an unverified tracking service."] }
    ],
    knowledgeCheck: [
      {
        id: "CT-A06-M21-L05-Q01",
        prompt: "What does an IMEI primarily identify?",
        options: [
          "The mobile subscriber's personal identity",
          "The cellular equipment or device",
          "The user's email account",
          "The SIM's phone number"
        ],
        correctOption: 1,
        explanation: "The IMEI is an equipment identifier. It is distinct from the phone number, SIM or eSIM subscriber credentials and online account identifiers."
      },
      {
        id: "CT-A06-M21-L05-Q02",
        prompt: "A website claims it can show the exact live GPS location of any phone when you enter its IMEI. What is the safest conclusion?",
        options: [
          "The claim is reliable because IMEIs are unique",
          "The website can identify the current phone owner automatically",
          "An IMEI alone is not an ordinary public live-tracking service; use official device-finding and operator channels",
          "You should provide your email password to activate the location"
        ],
        correctOption: 2,
        explanation: "An IMEI may help authorised organisations identify equipment, but it does not give ordinary users a live GPS location. Unverified tracking claims can be scams."
      },
      {
        id: "CT-A06-M21-L05-Q03",
        prompt: "Why should you keep your IMEI private and share it only through verified channels?",
        options: [
          "It is a sensitive identifier that may be linked to a specific device and its records",
          "It is the same as a one-time banking code",
          "Publishing it makes the phone battery run down",
          "It is required to unlock every mobile application"
        ],
        correctOption: 0,
        explanation: "The IMEI identifies equipment and may be associated with network or ownership records. Share it only when there is a legitimate need with a verified recipient."
      },
      {
        id: "CT-A06-M21-L05-Q04",
        prompt: "After your phone is stolen, which response makes appropriate use of its IMEI?",
        options: [
          "Post it publicly and ask strangers to trace it",
          "Give it to an unknown person who promises to change it",
          "Use it as a substitute for changing exposed account passwords",
          "Provide it to your verified mobile operator or appropriate authorities as part of a report"
        ],
        correctOption: 3,
        explanation: "The IMEI can support equipment identification and reporting through authorised channels. It does not replace SIM protection, device locking or account security."
      }
    ]
  },
  "CT-A06-M21-L06": {
    lessonId: "CT-A06-M21-L06",
    version: "1.0",
    estimatedMinutes: 22,
    contentStatus: "draft",
    blocks: [
      { type: "lead", text: "Recovering from a lost, stolen or compromised device is more than buying another phone or reinstalling applications. A safe recovery process protects your identity, restores trusted access, checks whether information was exposed and prevents the same compromise from following you to the replacement device. Move deliberately: contain the incident, prepare a trusted replacement, restore only what you need and verify that security controls work." },
      { type: "heading", text: "Understand what recovery needs to achieve" },
      { type: "paragraph", text: "A device may be missing permanently, physically damaged, infected with malicious software or suspected of being accessed by someone else. Each situation requires a slightly different response. A device that was merely misplaced may be recovered with little disruption. A stolen device containing active accounts may require account containment and a SIM replacement. A device suspected of compromise may need professional assessment before it is trusted again." },
      { type: "bullet-list", title: "A complete recovery should address", items: ["Physical recovery or safe replacement of the device.", "Protection of email, financial, messaging, cloud and work accounts.", "SIM or eSIM replacement and mobile-number security where relevant.", "Preservation of evidence and reporting obligations.", "Safe restoration of personal data from trusted backups.", "Removal of old sessions, device registrations and unnecessary access.", "Verification that the replacement device is updated and protected."] },
      { type: "heading", text: "Contain the incident before restoring normal use" },
      { type: "paragraph", text: "Do not rush to sign every account into a replacement device while the incident is still active. First determine which device and accounts may be exposed. Use a trusted device to secure primary email, financial accounts and other important services. Revoke sessions and trusted-device approvals for the missing or compromised device, contact the mobile operator if the line may be at risk and notify an employer or school if the device is managed or contains organisational information." },
      { type: "steps", title: "Containment checklist", items: ["Record when the loss or compromise was discovered and what symptoms or events were observed.", "Use official device-finding controls to locate, mark as lost or lock the device where supported.", "Secure the primary email and other accounts that can reset or authorise access to other services.", "Revoke the missing device's sessions and remove it from trusted-device lists where the services permit.", "Contact the mobile operator to suspend or replace a SIM or eSIM if necessary.", "Contact banks, payment services or exchanges if financial access may have been exposed.", "Notify the organisation's authorised IT or security team if work data or managed access is involved.", "Preserve relevant messages, alerts, transactions, support references and incident records."] },
      { type: "callout", tone: "warning", title: "Do not restore a suspected compromise onto a new device", body: "If you suspect that a backup, account or synchronised application contains malicious content or unauthorised configuration, do not blindly restore everything. Establish what is trusted, follow official recovery guidance and seek qualified support where necessary." },
      { type: "heading", text: "Choose a trustworthy replacement device" },
      { type: "paragraph", text: "Obtain a replacement from a reputable retailer, manufacturer or authorised source. Check the model, condition, warranty and purchase documentation. For a second-hand device, ensure it has been legitimately released by its previous owner, is not still enrolled in another person's account or organisation, and can complete its normal setup without bypassing an activation lock or management restriction. A device that remains linked to an unknown account or organisation should not be treated as ready for use." },
      { type: "bullet-list", title: "Before using a replacement", items: ["Confirm the device model and operating-system support lifecycle.", "Check that it can receive current security updates.", "Obtain a receipt and keep the serial number and IMEI, if applicable, in a secure record.", "Confirm that activation or account locks have been properly removed by the previous owner where relevant.", "Avoid devices with unexplained management profiles, unknown administrator accounts or modified security controls.", "Use official manufacturer setup and support instructions."] },
      { type: "heading", text: "Set up the replacement securely" },
      { type: "steps", title: "First setup sequence", items: ["Update the operating system using the official update mechanism before installing unnecessary applications.", "Set a strong screen lock or passcode and configure biometrics as an additional convenience where supported.", "Confirm encryption and built-in security protections are enabled.", "Install applications only from official stores or trusted organisational channels.", "Protect the primary email and device account with unique credentials and strong authentication.", "Configure the official device-finding service and check that it is associated with the correct account.", "Enable automatic locking and review lock-screen notification privacy.", "Install only the applications you need and review their permissions before granting access."] },
      { type: "paragraph", text: "Avoid transferring every old setting without review. A replacement device is an opportunity to remove abandoned applications, old accounts, unnecessary permissions and unsafe convenience features. If the previous device was suspected of compromise, follow the manufacturer's and relevant security team's guidance on whether to restore a backup, reinstall applications individually or seek a clean rebuild." },
      { type: "heading", text: "Restore information from trusted backups" },
      { type: "paragraph", text: "A backup can restore photographs, contacts, documents and application data, but it should come from an account you control and trust. Confirm that the backup was created before the suspected compromise when possible. Review what will be restored, and do not restore unknown applications, profiles or configuration files simply because they are included in a backup. Some services synchronise data continuously, so investigate whether unwanted changes or files may have synchronised to the replacement." },
      { type: "steps", title: "Safer restoration", items: ["Secure the cloud or backup account before connecting the replacement device.", "Confirm the backup date and source, and choose a known-good backup where possible.", "Restore essential personal files from trusted sources first.", "Reinstall applications from official stores rather than copying unknown installation files.", "Review restored account sessions, connected applications and sharing permissions.", "Scan or inspect files where appropriate and follow professional guidance if malware is suspected.", "Verify that important data is present and usable before retiring any remaining recovery copy."] },
      { type: "callout", tone: "principle", title: "Restore data, not old weaknesses", body: "A replacement device should not inherit unnecessary applications, weak settings, unknown profiles or exposed credentials. Review each category of information before restoring it." },
      { type: "heading", text: "Recover your SIM or eSIM safely" },
      { type: "paragraph", text: "If your mobile line was in the missing device, contact the operator through its verified channel and follow the identity checks for suspension, replacement or eSIM reactivation. Confirm which old SIM or eSIM profile is disabled and whether additional account protections can be applied. Do not share a one-time code or account password with an unsolicited caller claiming to help activate the replacement." },
      { type: "paragraph", text: "After the line is restored, check important services that use the phone number for account recovery. Confirm that the number is under your control and review account activity for changes made during the interruption. A replacement SIM restores access to the number; it does not automatically restore trust in every account that used the number." },
      { type: "heading", text: "Reconnect accounts in a controlled order" },
      { type: "steps", title: "Account restoration order", items: ["Start with the primary email and the account that manages the replacement device.", "Confirm recovery email addresses, phone numbers and authentication methods.", "Set up the password manager and authenticator using official recovery procedures.", "Restore banking and payment applications only after the provider confirms the account and device registration are secure.", "Reconnect messaging and social accounts, review linked devices and warn contacts if impersonation occurred.", "Restore work or school accounts only after the organisation authorises the replacement device.", "Review cloud storage, shared links, connected applications and trusted-device lists.", "Monitor sign-in alerts and transactions for unusual activity after recovery."] },
      { type: "paragraph", text: "Some services may require additional identity checks, waiting periods or support review before allowing a new device to be trusted. Do not try to bypass these controls. Use the official recovery process, retain case references and be patient with security checks designed to prevent account takeover." },
      { type: "heading", text: "Decide what to do with a recovered device" },
      { type: "paragraph", text: "If a missing device is recovered, do not immediately assume it is safe. If it was out of your control, inspect it for unexpected accounts, applications, management profiles or changed settings. Follow official support guidance and consider a professional assessment if there are credible signs of compromise. Change credentials that may have been exposed and keep sessions revoked until the device has been assessed and safely re-enrolled." },
      { type: "paragraph", text: "If the device belongs to an organisation, return it to the authorised IT or security team for inspection and re-enrolment. Do not independently reset, wipe or reconnect it to business systems if doing so could destroy evidence or violate incident procedures. If it is your personal device and you choose to reset it, understand that a factory reset removes local data and may not remove every account-side session or cloud-based threat." },
      { type: "scenario", title: "Replacing a phone after a suspected compromise", setting: "A small business owner in Port Harcourt replaces a smartphone after it was stolen during a journey. The old phone held business email, customer conversations, banking applications and photographs of invoices.", situation: "The new phone arrives, and the owner wants to restore the entire old backup and sign in to every service immediately. The bank has not yet confirmed whether the old mobile-banking registration has been revoked, and the operator is still processing the SIM replacement.", evidence: ["The old device was outside the owner's control and may have been accessed.", "The primary email and business messaging sessions were active on the old phone.", "The operator has not yet confirmed completion of the SIM replacement.", "A backup exists, but its date and contents have not been reviewed.", "The business owner can contact the bank and operator through verified channels."], decision: "Should the owner restore everything immediately, or complete containment and verify the backup and replacement line first?", consequence: "An uncontrolled restore could reintroduce unwanted applications or settings, while premature sign-ins may create confusion about which device is trusted and leave exposed sessions active.", response: "Complete account containment first. Confirm SIM replacement and old-session revocation with the operator and providers, secure primary email, verify the backup's date and source, update and harden the new phone, then restore essential data and reconnect accounts in a controlled order. Notify customers through a verified channel if impersonation is possible." },
      { type: "heading", text: "Close the incident and improve readiness" },
      { type: "paragraph", text: "Recovery is not complete simply because a new phone works. Confirm that the missing device is no longer trusted, the SIM and important accounts are secure, financial issues have been reported, and important data has been restored. Review what made the incident more damaging than it needed to be. Update the lost-device plan, backup schedule, account recovery methods and organisational procedures." },
      { type: "steps", title: "Final recovery verification", items: ["Confirm the old device's sessions and trusted-device approvals have been revoked where supported.", "Confirm the operator's status for the old SIM or eSIM and the replacement line.", "Verify that the replacement device is updated, locked, encrypted where supported and configured for finding.", "Check that only required applications, accounts and permissions are present.", "Verify that important files and contacts were restored from trusted backups.", "Check financial, email, messaging, cloud and work accounts for suspicious activity.", "Retain incident reports, transaction references and support case numbers securely.", "Update your device inventory and recovery plan for future incidents."] },
      { type: "professional-insight", title: "Recovery is a controlled re-entry into trusted systems", body: "Security teams distinguish containment, eradication, restoration and post-incident review. They validate device integrity, rotate exposed credentials, revoke sessions, confirm identity and access controls, restore known-good data and monitor for recurrence. A replacement asset should not regain privileged access until it meets the organisation's security baseline." },
      { type: "callout", tone: "takeaway", title: "Recover safely, not hurriedly", body: "Contain the incident first. Choose a trustworthy replacement, update and configure it, restore known-good data, reconnect accounts carefully and verify that old access has been removed." },
      { type: "practical-action", title: "Prepare a replacement-device checklist", items: ["Write a short checklist covering your official device-finding service, operator contact, primary email recovery, backup location, account-session revocation and the order in which you would reconnect important services. Store it securely without passwords, OTPs or recovery phrases."] }
    ],
    knowledgeCheck: [
      {
        id: "CT-A06-M21-L06-Q01",
        prompt: "What should generally happen before restoring all accounts and data to a replacement phone after a theft?",
        options: [
          "Contain the incident by securing important accounts and revoking exposed sessions",
          "Sign in to every account immediately, even if the old sessions remain active",
          "Share the new phone's passcode with the person who sold it",
          "Disable all security updates until restoration is complete"
        ],
        correctOption: 0,
        explanation: "Containment reduces the chance that the old device or exposed sessions can still be used. Secure accounts and recovery channels before reconnecting the replacement."
      },
      {
        id: "CT-A06-M21-L06-Q02",
        prompt: "What is the safest approach to restoring a backup after suspected device compromise?",
        options: [
          "Restore every application and setting without checking",
          "Use a trusted backup, review its date and contents, and reinstall applications from official sources",
          "Download replacement applications from links sent by unknown contacts",
          "Restore the backup before securing the cloud account that stores it"
        ],
        correctOption: 1,
        explanation: "A backup may contain unwanted files, settings or applications. Secure the backup account and restore known-good information selectively."
      },
      {
        id: "CT-A06-M21-L06-Q03",
        prompt: "After receiving a replacement SIM, what should you remember?",
        options: [
          "Every account that used the number is automatically secure",
          "The old device's cloud sessions are automatically revoked",
          "A replacement SIM restores the mobile line but does not by itself secure connected accounts",
          "You no longer need to review account recovery settings"
        ],
        correctOption: 2,
        explanation: "SIM replacement restores access to the number. Email, banking, messaging and other accounts still need independent security checks and session revocation."
      },
      {
        id: "CT-A06-M21-L06-Q04",
        prompt: "A recovered work phone may have been accessed while missing. What is the appropriate next step?",
        options: [
          "Immediately reconnect it to all business systems",
          "Erase it without informing anyone",
          "Give it to an unknown repairer to bypass its security controls",
          "Follow the organisation's incident process and have the authorised IT or security team assess it before re-enrolment"
        ],
        correctOption: 3,
        explanation: "A managed device may contain evidence and organisational access. The authorised team should assess it and restore it according to the organisation's security procedures."
      }
    ]
  }
,
};

export function getAcademyLessonContent(lessonId: string) {
  return ACADEMY_LESSON_CONTENT[lessonId];
}
