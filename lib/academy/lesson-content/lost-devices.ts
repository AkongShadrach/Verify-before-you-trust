import type { AcademyLessonContentRecord } from "./lesson-content";

export const LOST_DEVICE_LESSON_CONTENT: AcademyLessonContentRecord = {
  "CT-A06-M21-L01": {
    "lessonId": "CT-A06-M21-L01",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A lost or stolen phone is not just a missing piece of hardware. It may contain active email, messaging, banking and work sessions, saved files, contacts and recovery channels. A calm, prioritised response can reduce the chance that someone uses the device to reach your accounts or impersonate you."
      },
      {
        "type": "heading",
        "text": "Understand what is at risk"
      },
      {
        "type": "paragraph",
        "text": "The impact depends on the device's lock, encryption, operating-system version, application settings and the accounts signed in. A locked, updated and encrypted phone is generally better protected than an unlocked device with visible notifications and persistent sessions. However, no single feature guarantees that data cannot be accessed."
      },
      {
        "type": "bullet-list",
        "title": "A missing device may expose",
        "items": [
          "Active sessions in email, messaging, social media, banking or payment applications.",
          "Notifications that reveal private messages, transaction details or one-time codes.",
          "Saved photographs, identity documents, contacts and business information.",
          "A SIM or phone number used for account recovery and verification.",
          "Access to cloud backups or other devices through a signed-in account."
        ]
      },
      {
        "type": "heading",
        "text": "Separate loss from confirmed theft or compromise"
      },
      {
        "type": "paragraph",
        "text": "A missing phone does not automatically mean that an attacker has accessed it. First establish what happened: when and where it was last seen, whether it may simply be misplaced, whether it was left unlocked, and whether there are signs of unauthorised activity. Avoid posting sensitive device or account details publicly while seeking help."
      },
      {
        "type": "scenario",
        "title": "A phone disappears after a bus journey",
        "setting": "A learner travelling between Calabar and Ugep realises that their Android phone is missing after leaving a bus.",
        "situation": "The phone has a screen lock and contains a signed-in email account, WhatsApp and a mobile banking app. The learner is unsure whether it was misplaced or stolen.",
        "evidence": [
          "The approximate time and last known location are known.",
          "The phone is normally protected by a screen lock.",
          "The learner can access their email from another trusted device.",
          "The phone number is linked to banking and account recovery."
        ],
        "decision": "What should the learner do first?",
        "consequence": "Waiting without taking protective steps may give someone more time to access notifications, attempt account recovery or use the SIM. Panicked actions may also destroy useful information.",
        "response": "Use a trusted device to locate or secure the phone through the manufacturer's official service if enabled. Contact the mobile operator and relevant financial providers through verified channels when theft or misuse is suspected. Secure important accounts and record the timeline."
      },
      {
        "type": "heading",
        "text": "Prioritise by potential impact"
      },
      {
        "type": "steps",
        "title": "First response to a missing device",
        "items": [
          "Use a trusted device to call the phone or check its last known location through the manufacturer's official device-finding service, if previously enabled.",
          "If theft is suspected, do not confront a suspected thief or travel to an unsafe location to retrieve the phone.",
          "Use the official service to lock the device or display a safe contact message where supported.",
          "Contact the mobile operator through its official customer-care channel to suspend or replace the SIM when appropriate.",
          "Contact your bank or payment provider promptly if the device, SIM or banking access may be exposed.",
          "Secure the primary email account and other high-impact accounts; review active sessions and recovery methods.",
          "Preserve transaction alerts, messages, location records and relevant dates. Consider remote erasure only after weighing recovery and evidence needs."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not share verification codes with anyone offering to help",
        "body": "A caller claiming to have found your phone, work for a bank or represent a mobile operator may ask for an OTP, PIN or account password. Do not disclose these secrets. Contact each provider using a channel you independently verify."
      },
      {
        "type": "professional-insight",
        "title": "Think in terms of identity, sessions and recovery paths",
        "body": "Incident responders assess more than the missing endpoint. They identify accounts signed in, authentication factors available on the device, recovery email and phone dependencies, business data exposure and evidence that may need preservation. Containment should reduce access without destroying information needed for a later investigation."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Act quickly, but act in order",
        "body": "Secure the device, SIM, financial access and important accounts using trusted channels. A missing device is a reason to assess exposure, not proof that every account has been compromised."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M21-L01-Q01",
        "prompt": "Why can a lost phone create risks beyond the cost of replacing the device?",
        "options": [
          "It may contain active account sessions, notifications and recovery channels",
          "It automatically reveals every password to everyone nearby",
          "It changes the owner's identity number",
          "It disables all online accounts"
        ],
        "correctOption": 0,
        "explanation": "A phone can provide access to signed-in services and recovery channels, depending on its protections and configuration."
      },
      {
        "id": "CT-A06-M21-L01-Q02",
        "prompt": "What is a sensible early step when a phone is missing?",
        "options": [
          "Post the banking PIN publicly",
          "Use a trusted device and the manufacturer's official finding or locking service",
          "Pay an unknown caller who claims to have located it",
          "Share an OTP with the person who calls"
        ],
        "correctOption": 1,
        "explanation": "Use official device tools and independently verified provider channels."
      },
      {
        "id": "CT-A06-M21-L01-Q03",
        "prompt": "Does a missing phone prove that someone accessed its data?",
        "options": [
          "Yes, always",
          "No; assess the device protections and evidence of access",
          "Only if the battery was full",
          "Yes, if it is an Android phone"
        ],
        "correctOption": 1,
        "explanation": "Loss and compromise are different states. Investigate evidence while taking proportionate precautions."
      },
      {
        "id": "CT-A06-M21-L01-Q04",
        "prompt": "Why should you preserve dates, alerts and messages after suspected theft?",
        "options": [
          "They may support reporting, financial disputes or an investigation",
          "They make remote tracking more accurate in every case",
          "They replace the need to contact the bank",
          "They unlock the device"
        ],
        "correctOption": 0,
        "explanation": "A clear timeline and retained records can help providers and investigators understand what happened."
      }
    ]
  },
  "CT-A06-M21-L02": {
    "lessonId": "CT-A06-M21-L02",
    "version": "1.0",
    "estimatedMinutes": 12,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "A shared phone or computer can expose private information even when everyone using it is familiar. The safest approach is to give each person only the access needed for the task, keep accounts separate and sign out when the session is over."
      },
      {
        "type": "heading",
        "text": "What makes a device shared?"
      },
      {
        "type": "paragraph",
        "text": "A shared device may be a family phone, a colleague's laptop, a cybercafé computer, a school computer or a device temporarily borrowed to make a call. The risk increases when users share one profile, leave accounts signed in, save passwords in a browser or allow the next person to view notifications and files."
      },
      {
        "type": "bullet-list",
        "title": "Common shared-device exposures",
        "items": [
          "A previous user's email, social media or cloud account remains signed in.",
          "Passwords or form data are saved in the browser.",
          "Files are downloaded into a folder that other users can open.",
          "One user can view another person's notifications, history or saved sessions.",
          "A public computer may contain unknown software or monitoring controls."
        ]
      },
      {
        "type": "heading",
        "text": "Use separate profiles and limited access"
      },
      {
        "type": "paragraph",
        "text": "Where possible, create a separate operating-system or browser profile for each person. Use guest mode or a private browsing session when appropriate, while remembering that private browsing does not make activity invisible to the device owner, network operator or websites. On a phone, use guest, multi-user, app-pinning or restricted-profile features only where the manufacturer supports them."
      },
      {
        "type": "scenario",
        "title": "A cybercafé session in Ugep",
        "setting": "A student uses a public computer to access an email account and download a school document.",
        "situation": "The browser asks whether to save the password. The student is in a hurry and the next customer is already waiting.",
        "evidence": [
          "The computer is not owned or managed by the student.",
          "The browser offers to save credentials.",
          "The student downloaded a document containing personal information.",
          "The next user may be able to access the same browser profile."
        ],
        "decision": "What should the student do before leaving?",
        "consequence": "A saved password or active session may allow the next user to access the email account or personal files.",
        "response": "Decline password saving, sign out of the email account, close the session and remove downloaded files if permitted by the venue's rules. From a personal trusted device, review account sessions and sign out remotely if uncertain."
      },
      {
        "type": "heading",
        "text": "A safer shared-device routine"
      },
      {
        "type": "steps",
        "title": "Before, during and after using a shared device",
        "items": [
          "Avoid signing in to banking, cryptocurrency wallets or other high-impact accounts on public devices unless absolutely necessary.",
          "Check that the address and connection are genuine before entering credentials.",
          "Do not save passwords, payment details or recovery information in a shared browser.",
          "Use a separate profile or guest session where available; do not assume private browsing hides activity from the device owner or network.",
          "Do not leave files, identity documents or message attachments in shared folders.",
          "Sign out of each service explicitly; closing a tab may not end the session.",
          "Close the browser and follow the venue's rules for clearing temporary downloads or session data.",
          "From your own trusted device, review active sessions and revoke any you do not recognise."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Private browsing is not a security shield",
        "body": "Private or incognito mode mainly limits what the browser stores locally after the session. It does not guarantee privacy from the device administrator, employer, school, network operator, websites or malicious software."
      },
      {
        "type": "professional-insight",
        "title": "Shared-device security is an access-control problem",
        "body": "Organisations should use individual accounts, least privilege, session timeouts, managed profiles and clear device-return procedures. Shared credentials make it difficult to attribute activity and revoke one person's access without affecting everyone."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Never leave your account behind",
        "body": "Use separate profiles, avoid saving credentials, sign out deliberately and review sessions after using a device you do not control."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M21-L02-Q01",
        "prompt": "What is the safest practice when using a public computer?",
        "options": [
          "Save your password for convenience",
          "Sign in to every financial service",
          "Avoid saving credentials and sign out of each service",
          "Leave the browser open"
        ],
        "correctOption": 2,
        "explanation": "Public devices are outside your control. Do not leave credentials or active sessions behind."
      },
      {
        "id": "CT-A06-M21-L02-Q02",
        "prompt": "What does private browsing generally NOT guarantee?",
        "options": [
          "Reduced local browsing history after the session",
          "That the device owner or network operator cannot observe activity",
          "A separate temporary browser session",
          "Less persistent local browser data"
        ],
        "correctOption": 1,
        "explanation": "Private browsing does not hide activity from the device administrator, network operator or websites."
      },
      {
        "id": "CT-A06-M21-L02-Q03",
        "prompt": "Why are separate user profiles useful?",
        "options": [
          "They help keep each person's data and sessions separate",
          "They make all users administrators",
          "They remove the need for screen locks",
          "They automatically encrypt every downloaded file"
        ],
        "correctOption": 0,
        "explanation": "Separate profiles reduce accidental access to another user's files, settings and sessions."
      },
      {
        "id": "CT-A06-M21-L02-Q04",
        "prompt": "You used email on a computer you do not trust. What can you do from your own device?",
        "options": [
          "Review active sessions and revoke unfamiliar ones",
          "Send your password to the café manager",
          "Disable all account alerts",
          "Assume closing the tab ended every session"
        ],
        "correctOption": 0,
        "explanation": "Account security settings often allow you to review and revoke active sessions remotely."
      }
    ]
  },
  "CT-A06-M21-L03": {
    "lessonId": "CT-A06-M21-L03",
    "version": "1.0",
    "estimatedMinutes": 13,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Device-location and remote-locking features can help you respond when a phone or computer is missing. They depend on prior setup, account access, device power, connectivity and the manufacturer's service. Learn their limits before you need them."
      },
      {
        "type": "heading",
        "text": "How device-finding services work"
      },
      {
        "type": "paragraph",
        "text": "Many manufacturers provide an account-based service that can show a device's approximate or last reported location, make it ring, mark it as lost, lock it or erase it. The available actions vary by device and operating-system version. Location may be unavailable or outdated when the device is switched off, disconnected, reset, out of coverage or unable to report."
      },
      {
        "type": "bullet-list",
        "title": "Features may include",
        "items": [
          "Showing a current or last-known location when the device can report it.",
          "Making the device ring to help locate a nearby misplaced phone.",
          "Locking the screen or marking the device as lost.",
          "Displaying a recovery message without exposing private contact information.",
          "Erasing data remotely when recovery is unlikely and the risks justify it."
        ]
      },
      {
        "type": "heading",
        "text": "Prepare before a device goes missing"
      },
      {
        "type": "paragraph",
        "text": "Enable the official finding service, keep the recovery account secure and confirm that location and network settings support the feature. Learn how to sign in from another trusted device. Store recovery codes safely and keep your contact and backup information current. Do not rely on a third-party tracking app promoted by an unknown message."
      },
      {
        "type": "scenario",
        "title": "A phone's location is not updating",
        "setting": "A phone owner in Abuja opens the manufacturer's official device-finding service after leaving a phone in a taxi.",
        "situation": "The map shows an old location from earlier in the day. The owner assumes the service is broken and considers paying a social-media account that promises live tracking by IMEI.",
        "evidence": [
          "The official service shows a last-known rather than current location.",
          "The phone may be switched off or disconnected.",
          "The social-media account asks for payment and device details.",
          "No independently verified evidence supports the account's tracking claim."
        ],
        "decision": "Should the owner pay for an alleged public IMEI tracking service?",
        "consequence": "The offer may be fraudulent and could collect personal information or money without providing legitimate access to a device location.",
        "response": "Do not pay or share sensitive information. Use the manufacturer's official service, contact the transport operator if appropriate, and report suspected theft to the relevant authorities or mobile operator through verified channels."
      },
      {
        "type": "heading",
        "text": "Choose remote actions carefully"
      },
      {
        "type": "steps",
        "title": "Use remote controls responsibly",
        "items": [
          "Open the manufacturer's official website or application by using a known address or trusted bookmark.",
          "Sign in to the account associated with the missing device and complete any required authentication.",
          "Review the time and accuracy of the reported location; treat it as an estimate, not a guarantee.",
          "Use ring or lock features when appropriate and safe.",
          "If theft is suspected, do not confront anyone or attempt a risky recovery based only on a map pin.",
          "Consider remote erasure only after weighing the value of recovery, backups, account protection and possible evidence preservation.",
          "After securing the device, change exposed account credentials and review active sessions as needed."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A map pin is not permission to confront someone",
        "body": "Location data can be approximate, delayed or wrong. Do not enter private property or put yourself at risk to retrieve a device. Contact appropriate authorities when theft is suspected."
      },
      {
        "type": "professional-insight",
        "title": "Remote management has prerequisites and limits",
        "body": "Enterprise endpoint management can enforce lock, locate and wipe actions on enrolled devices, but commands may remain pending until the endpoint reconnects. Investigators should record command time, service response and reported device status rather than treating a submitted command as proof that the action completed."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Set it up before the emergency",
        "body": "Enable the official service, protect its account and understand that location and remote actions depend on the device being able to communicate."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M21-L03-Q01",
        "prompt": "Why might an official device-finding service show only an old location?",
        "options": [
          "The device may be offline, switched off or unable to report",
          "The service always tracks every device continuously",
          "The SIM number has changed the phone's GPS hardware",
          "The owner has too many contacts"
        ],
        "correctOption": 0,
        "explanation": "A device must be able to report to the service. The last-known location may be delayed."
      },
      {
        "id": "CT-A06-M21-L03-Q02",
        "prompt": "What is the safest source for remote locking a missing phone?",
        "options": [
          "A social-media account offering paid tracking",
          "An unknown APK",
          "The manufacturer's official device-finding service",
          "A caller who requests your OTP"
        ],
        "correctOption": 2,
        "explanation": "Use the manufacturer's independently verified service and protect the associated account."
      },
      {
        "id": "CT-A06-M21-L03-Q03",
        "prompt": "What should you do if a map pin appears to identify the phone's location?",
        "options": [
          "Confront the person immediately",
          "Enter any property shown on the map",
          "Treat the location as approximate and avoid unsafe recovery attempts",
          "Publish the coordinates online"
        ],
        "correctOption": 2,
        "explanation": "Location can be delayed or imprecise. Personal safety comes first."
      },
      {
        "id": "CT-A06-M21-L03-Q04",
        "prompt": "What should you understand before remotely erasing a device?",
        "options": [
          "Erasure may affect recovery and remove evidence",
          "Erasure guarantees that the phone will be returned",
          "Erasure changes the device's IMEI",
          "Erasure always preserves every local file"
        ],
        "correctOption": 0,
        "explanation": "Remote erasure is an important decision. Consider backups, recovery prospects and evidence needs."
      }
    ]
  },
  "CT-A06-M21-L04": {
    "lessonId": "CT-A06-M21-L04",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "When a device is lost, the priority is to prevent unauthorised access to the accounts it could reach. Replacing the phone alone does not revoke every session, protect a compromised email account or reverse a fraudulent transaction. Work through the recovery steps systematically."
      },
      {
        "type": "heading",
        "text": "Start with the accounts that unlock others"
      },
      {
        "type": "paragraph",
        "text": "Your primary email account often receives password-reset links and security alerts. A mobile number may receive verification codes or support account recovery. Banking, payment, social media and work accounts may have different procedures. Identify which accounts were signed in and which recovery methods depend on the missing device or SIM."
      },
      {
        "type": "bullet-list",
        "title": "Prioritise these account categories",
        "items": [
          "Primary email and password-manager accounts.",
          "Mobile banking, payment and financial-service accounts.",
          "Messaging and social-media accounts used for identity or business communication.",
          "Cloud storage, work systems and accounts containing sensitive files.",
          "Cryptocurrency exchange accounts and wallet applications, while remembering that a self-custody recovery phrase must never be shared with support."
        ]
      },
      {
        "type": "scenario",
        "title": "The missing phone is linked to banking and email",
        "setting": "A small business owner in Lagos loses a phone used for business WhatsApp, email and mobile banking.",
        "situation": "The owner buys a replacement phone and plans to restore every application immediately, but has not yet contacted the mobile operator or reviewed account sessions.",
        "evidence": [
          "The old phone may still have active sessions.",
          "The SIM receives banking and email verification messages.",
          "The primary email account can reset other passwords.",
          "The owner has not checked for unfamiliar transactions or login alerts."
        ],
        "decision": "Is installing the same apps on a new phone enough to secure the accounts?",
        "consequence": "The old device or SIM may remain a route to account access. Restoring apps does not necessarily revoke old sessions or stop unauthorised transactions.",
        "response": "Secure the phone number through the operator, contact the bank if financial access may be exposed, secure the primary email from a trusted device, revoke unfamiliar sessions and then restore applications using official stores."
      },
      {
        "type": "heading",
        "text": "Recover access in a controlled sequence"
      },
      {
        "type": "steps",
        "title": "Account recovery after device loss",
        "items": [
          "Use a trusted device and a secure network to access your primary email or identity account.",
          "Change passwords for accounts that may have been exposed, starting with email and password management; use unique passwords.",
          "Review signed-in devices and active sessions, then sign out the missing device or any session you cannot recognise.",
          "Check recovery email addresses, phone numbers, passkeys and MFA methods; remove methods you no longer control and add secure replacements.",
          "Contact the mobile operator through an official channel to block or replace a missing SIM where appropriate. Ask about protecting the number against unauthorised SIM replacement or porting.",
          "Contact banks, payment providers and exchanges through verified channels if the device, SIM, credentials or transactions may be at risk.",
          "Restore applications only from official stores and sign in after the accounts and recovery methods are secured.",
          "Enable a strong screen lock, device-finding service and backup on the replacement device."
        ]
      },
      {
        "type": "heading",
        "text": "Check for signs of misuse"
      },
      {
        "type": "paragraph",
        "text": "Review account security alerts, login history, new devices, password-reset messages, changed recovery details and financial transactions. If you find activity you did not authorise, report it promptly to the relevant provider. Keep reference numbers, dates, screenshots and copies of communications."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "Do not rush to erase or discard the old device",
        "body": "If the device is recovered or an incident involves fraud, threats or workplace data, preserve relevant evidence and seek appropriate advice before wiping it. Do not attempt to bypass device security or access someone else's data."
      },
      {
        "type": "professional-insight",
        "title": "Recovery must close the old trust paths",
        "body": "A complete recovery plan addresses endpoint access, SIM control, identity provider sessions, MFA and recovery methods, financial exposure and evidence. Replacing hardware is only one step. Validate that old sessions and recovery routes have been revoked."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Secure accounts before rebuilding convenience",
        "body": "Protect email, phone number and financial access first. Then restore applications and establish new device protections."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M21-L04-Q01",
        "prompt": "Why should the primary email account be secured early after device loss?",
        "options": [
          "It may be used to reset passwords and receive security alerts for other accounts",
          "It automatically blocks the missing phone",
          "It replaces the mobile operator",
          "It erases every application"
        ],
        "correctOption": 0,
        "explanation": "Email often acts as a recovery channel for other services."
      },
      {
        "id": "CT-A06-M21-L04-Q02",
        "prompt": "What does signing out of the missing device's sessions help achieve?",
        "options": [
          "It can revoke access tokens or sessions for supported services",
          "It physically locates the phone",
          "It changes the phone's IMEI",
          "It guarantees that no data was copied"
        ],
        "correctOption": 0,
        "explanation": "Session revocation can prevent continued access through an old signed-in session, depending on the service."
      },
      {
        "id": "CT-A06-M21-L04-Q03",
        "prompt": "What should you do if you see an unauthorised bank transaction?",
        "options": [
          "Wait until you replace the phone",
          "Contact the bank promptly through a verified channel and preserve the details",
          "Post your card PIN online",
          "Delete all transaction notifications"
        ],
        "correctOption": 1,
        "explanation": "Prompt reporting helps the provider investigate and apply its available protections."
      },
      {
        "id": "CT-A06-M21-L04-Q04",
        "prompt": "Why is restoring apps on a new phone not a complete recovery?",
        "options": [
          "Old sessions, SIM access or compromised recovery methods may remain active",
          "The new phone cannot use applications",
          "Installing apps changes the owner's identity",
          "The old device automatically becomes harmless"
        ],
        "correctOption": 0,
        "explanation": "Secure the accounts and revoke old access paths; replacing hardware alone does not do this."
      }
    ]
  },
  "CT-A06-M21-L05": {
    "lessonId": "CT-A06-M21-L05",
    "version": "1.0",
    "estimatedMinutes": 12,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "The International Mobile Equipment Identity (IMEI) is a number used to identify mobile equipment on cellular networks. It can help operators and authorities identify a device in appropriate processes, but it is not a public live-location code and does not let an ordinary person track a phone on a map."
      },
      {
        "type": "heading",
        "text": "What an IMEI identifies"
      },
      {
        "type": "paragraph",
        "text": "An IMEI is generally a 15-digit identifier associated with a mobile device's cellular equipment. Some devices with multiple SIM capabilities may have more than one IMEI. It is different from a phone number, SIM card identifier, account username or GPS coordinate. A SIM can be replaced while the handset remains the same; a phone number can move to another handset."
      },
      {
        "type": "bullet-list",
        "title": "Do not confuse these identifiers",
        "items": [
          "IMEI: identifies mobile equipment for cellular-network purposes.",
          "Phone number: identifies a subscriber line or reachable number, subject to operator processes.",
          "SIM/ICCID: identifies a SIM or eSIM profile.",
          "IMSI: a subscriber identity used by a mobile network.",
          "GPS location: a location estimate produced by a device or location service, not an IMEI."
        ]
      },
      {
        "type": "heading",
        "text": "How IMEI information may be used"
      },
      {
        "type": "paragraph",
        "text": "Mobile operators may use equipment identifiers in network operations, device blocking or fraud investigations, subject to local law and their procedures. Law-enforcement agencies may request relevant information through lawful processes. The exact capabilities, records and procedures vary by country and operator. An IMEI alone does not provide the public with a handset's live GPS location."
      },
      {
        "type": "scenario",
        "title": "A paid IMEI tracking offer",
        "setting": "After a phone is stolen in Port Harcourt, the owner sees a social-media advert claiming that a 15-digit IMEI can reveal the phone's exact live location for a fee.",
        "situation": "The advertiser asks for payment, the IMEI, the owner's phone number and a copy of an identity document.",
        "evidence": [
          "The service is promoted through an unverified social-media account.",
          "It promises exact live tracking from an IMEI alone.",
          "It requests payment and additional personal information.",
          "The owner has not contacted the mobile operator or authorities."
        ],
        "decision": "Should the owner send the requested details and payment?",
        "consequence": "The offer may be a scam designed to steal money or personal information. The owner may also disclose device identifiers without any legitimate service being provided.",
        "response": "Do not pay or send identity documents to the advertiser. Use the manufacturer's official device-finding service if enabled, retain the IMEI for a report, and contact the operator and appropriate authorities through verified channels."
      },
      {
        "type": "heading",
        "text": "Find and store your IMEI safely"
      },
      {
        "type": "steps",
        "title": "Prepare a device record",
        "items": [
          "Check the device manufacturer's settings or the original packaging for the IMEI; the exact menu varies by model.",
          "Where supported, the device may display the IMEI using the standard dial code *#06#; use the manufacturer's instructions if this does not work.",
          "Record the IMEI privately alongside the model and purchase documentation.",
          "Keep the record somewhere secure and separate from the device.",
          "Share it only with a legitimate mobile operator, insurer, seller or authority when there is a clear reason and a verified process."
        ]
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "An IMEI is not a password, but treat it as sensitive device information",
        "body": "Do not publish it unnecessarily or send it to strangers promising recovery. Never confuse an IMEI lookup website with an authorised operator or law-enforcement tracking process."
      },
      {
        "type": "professional-insight",
        "title": "Identifiers support investigation; they do not replace authorisation",
        "body": "A practitioner should distinguish equipment identifiers from subscriber identities, network records and location data. Access to network-derived information is controlled and governed by operator processes and applicable law. Avoid claiming that a public tool can derive a live location from an IMEI."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Know your IMEI and understand its limits",
        "body": "Keep the identifier for legitimate reporting and device-management needs. It is not a public GPS tracker."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M21-L05-Q01",
        "prompt": "What does an IMEI primarily identify?",
        "options": [
          "A mobile device's cellular equipment",
          "The owner's current GPS coordinates",
          "The user's bank account",
          "The phone's screen-lock password"
        ],
        "correctOption": 0,
        "explanation": "IMEI is an equipment identifier used in mobile-network contexts."
      },
      {
        "id": "CT-A06-M21-L05-Q02",
        "prompt": "Can an ordinary person enter an IMEI into a public website and reliably obtain a phone's live GPS location?",
        "options": [
          "Yes, every time",
          "No; an IMEI alone is not a public live-location service",
          "Only during daylight",
          "Yes, if they know the phone number"
        ],
        "correctOption": 1,
        "explanation": "Live location requires appropriate device or network service access; IMEI alone does not provide it to the public."
      },
      {
        "id": "CT-A06-M21-L05-Q03",
        "prompt": "Which statement correctly distinguishes an IMEI from a phone number?",
        "options": [
          "They are always identical",
          "A SIM or number may change while the handset's IMEI remains associated with the equipment",
          "An IMEI is a GPS coordinate",
          "A phone number identifies the handset hardware"
        ],
        "correctOption": 1,
        "explanation": "A phone number relates to a subscriber line; an IMEI identifies mobile equipment."
      },
      {
        "id": "CT-A06-M21-L05-Q04",
        "prompt": "A social-media account promises exact IMEI tracking for a fee. What is the safest response?",
        "options": [
          "Pay immediately",
          "Send an identity document",
          "Do not trust the offer; use official device, operator and reporting channels",
          "Publish the IMEI in the comments"
        ],
        "correctOption": 2,
        "explanation": "Unverified paid tracking claims can be scams. Use legitimate channels."
      }
    ]
  },
  "CT-A06-M21-L06": {
    "lessonId": "CT-A06-M21-L06",
    "version": "1.0",
    "estimatedMinutes": 14,
    "contentStatus": "draft",
    "blocks": [
      {
        "type": "lead",
        "text": "Recovering from device loss or compromise involves more than buying another phone. You must decide whether the old device can be trusted, restore your information safely, protect accounts and SIM access, and prevent the same incident from happening again."
      },
      {
        "type": "heading",
        "text": "Decide whether the device is safe to reuse"
      },
      {
        "type": "paragraph",
        "text": "If a device was simply misplaced and recovered with no sign of tampering, a normal security review may be enough. If it was stolen, accessed by another person, infected with suspicious software or used during a financial incident, take a more cautious approach. The right response depends on evidence, the sensitivity of the data and whether the device is personally owned or managed by an organisation."
      },
      {
        "type": "bullet-list",
        "title": "Before restoring or reusing a device, consider",
        "items": [
          "Whether the device was unlocked or its passcode may have been disclosed.",
          "Whether unfamiliar applications, profiles, accessibility services or administrator privileges appeared.",
          "Whether account sessions, recovery details or MFA methods were changed.",
          "Whether financial, identity, work or customer information may have been exposed.",
          "Whether evidence must be preserved for a provider, employer, insurer or authority."
        ]
      },
      {
        "type": "scenario",
        "title": "A recovered phone behaves differently",
        "setting": "A business owner in Cross River State recovers a phone that was missing for two days.",
        "situation": "The phone powers on, but the owner notices an unfamiliar application and a new account session alert. A friend suggests immediately factory-resetting it.",
        "evidence": [
          "The device was outside the owner's control.",
          "An unfamiliar application is present.",
          "An account security alert reports a new session.",
          "The incident may involve business and financial information."
        ],
        "decision": "Should the owner immediately reset the device and restore the latest backup?",
        "consequence": "A reset may remove useful evidence and may not secure accounts or revoke sessions already created by an attacker.",
        "response": "Keep the device from sensitive use, preserve relevant alerts and details, secure accounts from a separate trusted device, and seek qualified assistance. Decide on reset or reinstallation after considering evidence and the device's role."
      },
      {
        "type": "heading",
        "text": "Restore from trusted sources"
      },
      {
        "type": "steps",
        "title": "A safer device recovery process",
        "items": [
          "Secure the email, mobile number and important online accounts before restoring access on the device.",
          "Install operating-system updates from the manufacturer's official settings or support process.",
          "Install applications only from official stores or an organisation's approved distribution channel.",
          "Restore data from a backup you trust; be cautious about restoring unknown applications or configuration profiles.",
          "Review application permissions, accessibility access, device administrator privileges and installed profiles.",
          "Set a strong screen lock and configure automatic locking and lock-screen notification privacy.",
          "Re-enable the official device-finding service and confirm that recovery information is current.",
          "Review account sessions and security alerts after signing in."
        ]
      },
      {
        "type": "heading",
        "text": "Replace a device without losing control of your identity"
      },
      {
        "type": "paragraph",
        "text": "When changing phones, transfer accounts through the provider's official process. Update MFA methods and recovery details deliberately. Some authenticator applications require a supported transfer or backup process; do not assume codes will automatically move with the SIM. Revoke the old device's sessions and remove it from trusted-device lists when it is no longer under your control."
      },
      {
        "type": "callout",
        "tone": "warning",
        "title": "A backup can restore unsafe settings or applications",
        "body": "Backups are valuable, but they should come from a source you trust. If compromise is suspected, consider restoring essential personal data without automatically reinstalling every old application or profile."
      },
      {
        "type": "heading",
        "text": "Prevent a repeat incident"
      },
      {
        "type": "practical-action",
        "title": "Create a personal device-recovery checklist",
        "items": [
          "Keep a private record of device model, serial number and IMEI where applicable.",
          "Enable the manufacturer's official device-finding and remote-lock service.",
          "Maintain a secure, tested backup and protect the account that stores it.",
          "Use a unique screen-lock credential and keep operating-system updates current.",
          "Know how to contact your mobile operator, bank and primary email provider through verified channels.",
          "Review account sessions and recovery methods after lending, losing or replacing a device."
        ]
      },
      {
        "type": "professional-insight",
        "title": "Recovery is a validation exercise",
        "body": "After remediation, verify that the endpoint is updated, trusted software is installed, privileged access is understood, accounts have new valid recovery methods and old sessions are revoked. Document what was changed and what evidence supports the decision to return the device to service."
      },
      {
        "type": "callout",
        "tone": "takeaway",
        "title": "Restore trust, not just files",
        "body": "A recovered or replacement device should return to use only after its software, accounts, sessions, backups and security settings have been reviewed."
      }
    ],
    "knowledgeCheck": [
      {
        "id": "CT-A06-M21-L06-Q01",
        "prompt": "A recovered phone has an unfamiliar app and a new account-session alert. What is the safest approach?",
        "options": [
          "Immediately ignore the alerts",
          "Preserve relevant details, secure accounts from a trusted device and assess before resetting",
          "Enter credentials into the unfamiliar app",
          "Restore every old app without checking"
        ],
        "correctOption": 1,
        "explanation": "The signs require investigation. Secure accounts and consider evidence before irreversible remediation."
      },
      {
        "id": "CT-A06-M21-L06-Q02",
        "prompt": "Why should you be careful when restoring a backup after suspected compromise?",
        "options": [
          "It may restore unwanted applications or settings",
          "Backups always contain malware",
          "Backups change the IMEI",
          "A backup disables the SIM"
        ],
        "correctOption": 0,
        "explanation": "A trusted backup is useful, but restoring every application or profile may reintroduce unwanted components."
      },
      {
        "id": "CT-A06-M21-L06-Q03",
        "prompt": "What should happen to old device sessions after replacing a phone?",
        "options": [
          "Leave them active forever",
          "Review and revoke sessions or trusted-device entries that should no longer be valid",
          "Share them with the phone seller",
          "Delete the new phone's screen lock"
        ],
        "correctOption": 1,
        "explanation": "Revoking old sessions helps close access paths from a device no longer under your control."
      },
      {
        "id": "CT-A06-M21-L06-Q04",
        "prompt": "What does a complete device recovery aim to restore?",
        "options": [
          "Only the device's appearance",
          "Trust in the device, accounts, sessions, backups and security settings",
          "Only the SIM card",
          "The old wallpaper"
        ],
        "correctOption": 1,
        "explanation": "Recovery should validate the whole access environment, not only restore files."
      }
    ]
  }
};
