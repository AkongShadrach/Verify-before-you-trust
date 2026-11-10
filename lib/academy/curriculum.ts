import type {
  AcademyContentStatus,
  AcademyLesson,
  AcademyModule,
  AcademyPath,
  AcademyCurriculumSummary,
} from "./types";

export const ACADEMY_PATHS: AcademyPath[] = [
  { id: "start-here", code: "A01", sequence: 1, title: "Start Here — Cybersecurity Foundations", description: "Build the verification mindset and understand the foundations of safer digital decisions.", moduleNumbers: ["01", "02"] },
  { id: "accounts", code: "A02", sequence: 2, title: "Protect My Accounts", description: "Protect passwords, authentication, recovery methods, sessions and connected applications.", moduleNumbers: ["03", "04", "05", "06"] },
  { id: "money", code: "A03", sequence: 3, title: "Protect My Money", description: "Verify payments, transfers, POS transactions and financial requests before acting.", moduleNumbers: ["07", "08", "09", "10"] },
  { id: "identity", code: "A04", sequence: 4, title: "Protect My Identity & Privacy", description: "Protect identity documents, personal information, privacy and digital exposure.", moduleNumbers: ["11", "12", "13"] },
  { id: "messages", code: "A05", sequence: 5, title: "Handle Messages & Scams", description: "Recognise phishing, impersonation, fraudulent opportunities and social engineering.", moduleNumbers: ["14", "15", "16", "17"] },
  { id: "devices", code: "A06", sequence: 6, title: "Secure My Devices & Internet", description: "Secure devices, applications, SIMs, networks, websites and everyday browsing.", moduleNumbers: ["18", "19", "20", "21", "22", "23"] },
  { id: "crypto", code: "A07", sequence: 7, title: "Protect Crypto & Digital Assets", description: "Protect wallet recovery, verify transactions and understand blockchain networks and crypto scams.", moduleNumbers: ["24", "25", "26", "27", "28"] },
  { id: "incidents", code: "A08", sequence: 8, title: "Incident Response & Recovery", description: "Respond to security incidents, account compromise, financial fraud and evidence loss.", moduleNumbers: ["29", "30", "31", "32"] },
  { id: "business", code: "A09", sequence: 9, title: "Business & Work Security", description: "Apply security, access management, payment controls and recovery practices in organisations.", moduleNumbers: ["33", "34", "35", "36", "37", "38", "39", "40"] },
];

type ModuleSeed = {
  number: string;
  pathId: string;
  slug: string;
  title: string;
  description: string;
  legacySlugs?: string[];
  lessonTitles?: string[];
  lessonStatuses?: AcademyContentStatus[];
};

const seeds: ModuleSeed[] = [
  { number: "01", pathId: "start-here", slug: "the-verification-mindset", title: "The Verification Mindset", description: "Learn the core principles for verifying claims, people, messages and digital activity before trusting them.", legacySlugs: ["verify-before-you-trust", "recognize-proof-vs-appearance"] },
  { number: "02", pathId: "start-here", slug: "recognising-pressure-and-manipulation", title: "Recognising Pressure and Manipulation", description: "Understand how urgency, fear, authority, familiarity and rewards influence security decisions.", legacySlugs: ["slow-down-under-pressure"] },
  { number: "03", pathId: "accounts", slug: "password-security", title: "Password Security", description: "Create, store and manage strong unique passwords while reducing password reuse and exposure.", legacySlugs: ["protect-the-email-gateway"] },
  { number: "04", pathId: "accounts", slug: "strong-authentication-and-mfa", title: "Strong Authentication and MFA", description: "Use strong authentication methods and understand the limits and risks of verification codes and approval prompts.", legacySlugs: ["build-strong-authentication"] },
  { number: "05", pathId: "accounts", slug: "secure-account-recovery", title: "Secure Account Recovery", description: "Protect the email addresses, phone numbers and backup methods that can restore account access.", legacySlugs: ["secure-account-recovery"] },
  { number: "06", pathId: "accounts", slug: "account-sessions-and-connected-applications", title: "Account Sessions and Connected Applications", description: "Review active sessions, devices, app permissions and third-party access connected to important accounts." },
  { number: "07", pathId: "money", slug: "verify-before-you-pay", title: "Verify Before You Pay", description: "Check beneficiaries, account details, amounts and payment purposes before authorising a transaction.", legacySlugs: ["verify-before-you-pay"] },
  { number: "08", pathId: "money", slug: "payment-confirmation-and-evidence", title: "Payment Confirmation and Evidence", description: "Distinguish genuine transaction records from screenshots, alerts and other unverified payment claims.", legacySlugs: ["payment-screenshots-are-not-proof"] },
  { number: "09", pathId: "money", slug: "pos-transaction-safety-in-nigeria", title: "POS Transaction Safety in Nigeria", description: "Recognise amount switching, duplicate charges and other risks around point-of-sale transactions.", legacySlugs: ["check-the-pos-amount"] },
  { number: "10", pathId: "money", slug: "banking-transfer-and-marketplace-scams", title: "Banking, Transfer and Marketplace Scams", description: "Recognise fraudulent bank messages, transfer manipulation and unsafe marketplace payment requests." },
  { number: "11", pathId: "identity", slug: "protect-personal-information", title: "Protect Personal Information", description: "Understand personal information, sensitive data and the risks of unnecessary disclosure.", legacySlugs: ["protect-your-personal-information"] },
  { number: "12", pathId: "identity", slug: "identity-documents-and-verification", title: "Identity Documents and Verification", description: "Protect identity documents and distinguish legitimate identity verification from abusive requests.", legacySlugs: ["identity-information"] },
  { number: "13", pathId: "identity", slug: "privacy-permissions-and-digital-exposure", title: "Privacy, Permissions and Digital Exposure", description: "Manage privacy settings, application permissions and information exposed across digital services.", legacySlugs: ["clean-up-your-digital-exposure"] },
  { number: "14", pathId: "messages", slug: "recognise-phishing-messages", title: "Recognise Phishing Messages", description: "Identify deceptive email, SMS, messaging links and attachments designed to steal information or access.", legacySlugs: ["spot-a-phishing-message"] },
  { number: "15", pathId: "messages", slug: "impersonation-and-fake-support", title: "Impersonation and Fake Support", description: "Verify people and representatives independently before trusting support, bank or organisation claims.", legacySlugs: ["verify-a-person-separately"] },
  { number: "16", pathId: "messages", slug: "recognise-fake-opportunities", title: "Recognise Fake Opportunities", description: "Evaluate recruitment, grants, investments and donation requests before sharing information or money.", legacySlugs: ["recognize-fake-offers"] },
  { number: "17", pathId: "messages", slug: "specialised-social-engineering-scams", title: "Specialised Social Engineering Scams", description: "Recognise romance, remote-access and other targeted manipulation techniques." },
  { number: "18", pathId: "devices", slug: "protect-your-devices", title: "Protect Your Devices", description: "Understand device security, authentication, updates, malware and safe device habits.", legacySlugs: ["secure-your-phone"], lessonTitles: ["Understanding Device Security", "Understanding Screen Locks and Device Authentication", "Why Software and Security Updates Matter", "Understanding Malware and Device Infection", "Common Ways Devices Become Compromised", "Building a Device Security Routine"], lessonStatuses: ["expand", "expand", "expand", "expand", "new", "new"] },
  { number: "19", pathId: "devices", slug: "safe-applications-and-permissions", title: "Safe Applications and Permissions", description: "Evaluate application sources, permissions, sideloading risks and suspicious apps.", legacySlugs: ["think-before-installing"], lessonTitles: ["Understanding Application Download Safety", "How Mobile Applications Are Distributed", "Understanding Application Permissions", "Recognising Malicious and Fake Applications", "Understanding Sideloading and Untrusted APK Files", "Removing Suspicious Applications Safely"], lessonStatuses: ["expand", "new", "expand", "new", "new", "new"] },
  { number: "20", pathId: "devices", slug: "sim-and-mobile-security", title: "SIM and Mobile Security", description: "Understand SIM swapping, number porting, mobile network risks and protection of phone-linked accounts.", lessonTitles: ["Understanding SIM and Mobile Security", "How SIM Swapping Attacks Work", "Understanding SIM Replacement and Number Porting Risks", "Protecting Accounts Linked to Your Phone Number", "Recognising Suspicious Mobile Network Activity", "Responding to Suspected SIM Compromise"], lessonStatuses: ["expand", "new", "new", "new", "new", "new"] },
  { number: "21", pathId: "devices", slug: "lost-stolen-and-shared-devices", title: "Lost, Stolen and Shared Devices", description: "Protect accounts and information when devices are lost, stolen, shared or replaced.", lessonTitles: ["Understanding Lost and Stolen Device Risks", "Protecting Accounts on Shared Devices", "Understanding Device Location and Remote Locking", "Securing Your Accounts After Device Loss", "Understanding IMEI and Device Identification", "Recovering and Replacing a Compromised Device"], lessonStatuses: ["expand", "new", "new", "new", "new", "new"] },
  { number: "22", pathId: "devices", slug: "network-and-internet-safety", title: "Network and Internet Safety", description: "Understand public Wi-Fi, secure connections, network threats and safer internet use.", lessonTitles: ["Understanding Network and Internet Security", "Understanding Public Wi-Fi Risks", "How Attackers Exploit Insecure Networks", "Understanding Secure Connections", "Safe Internet Use on Shared Networks", "Building a Safer Network Usage Routine"], lessonStatuses: ["expand", "expand", "new", "expand", "new", "new"] },
  { number: "23", pathId: "devices", slug: "website-verification-and-safe-browsing", title: "Website Verification and Safe Browsing", description: "Recognise suspicious websites, browser warnings, redirects and unsafe browsing behaviour.", legacySlugs: ["verify-the-website"], lessonTitles: ["Understanding Safe Browsing", "Understanding Secure Website Connections", "Identifying Suspicious Websites", "Understanding Browser Security Warnings", "Recognising Redirects and Malicious Web Pages", "Building a Safe Browsing Routine"], lessonStatuses: ["expand", "new", "new", "new", "new", "new"] },
  { number: "24", pathId: "crypto", slug: "protect-your-wallet-recovery-phrase", title: "Protect Your Wallet Recovery Phrase", description: "Understand wallet recovery phrases, theft methods, secure storage and safe response to exposure.", legacySlugs: ["protect-your-recovery-phrase"], lessonTitles: ["Understanding Cryptocurrency Wallets", "Understanding Wallet Recovery Phrases", "How Recovery Phrase Theft Happens", "Secure Storage of Recovery Phrases", "Fake Wallet Support and Recovery Requests", "Responding to Recovery Phrase Exposure"], lessonStatuses: ["new", "expand", "new", "new", "new", "new"] },
  { number: "25", pathId: "crypto", slug: "verify-crypto-transactions", title: "Verify Crypto Transactions", description: "Verify wallet addresses, amounts, transaction hashes, confirmations and suspicious transfers.", legacySlugs: ["verify-a-crypto-transaction"], lessonTitles: ["Understanding Cryptocurrency Transactions", "Understanding Wallet Addresses", "Verifying Transaction Amounts", "How Blockchain Transaction Verification Works", "Understanding Transaction Hashes and Confirmations", "Responding to Incorrect or Suspicious Transactions"], lessonStatuses: ["new", "expand", "expand", "expand", "new", "new"] },
  { number: "26", pathId: "crypto", slug: "understand-blockchain-networks-and-rpcs", title: "Understand Blockchain Networks and RPCs", description: "Understand blockchain networks, mainnet and testnet, RPC endpoints and wallet network configuration.", lessonTitles: ["Understanding Blockchain Networks", "Understanding Mainnet and Testnet", "What Is a Remote Procedure Call (RPC)?", "How Wallets Communicate With Blockchain Networks", "Recognising Suspicious Network Configuration", "Verifying Network and Transaction Information"], lessonStatuses: ["new", "new", "new", "new", "new", "new"] },
  { number: "27", pathId: "crypto", slug: "token-visibility-and-wallet-troubleshooting", title: "Token Visibility and Wallet Troubleshooting", description: "Understand token visibility, network compatibility and safe wallet troubleshooting.", lessonTitles: ["Understanding Token Visibility", "How Wallets Display Digital Assets", "Understanding Token and Network Compatibility", "Common Wallet Troubleshooting Problems", "Recognising Fake Wallet Recovery Solutions", "Troubleshooting Wallet Problems Safely"], lessonStatuses: ["expand", "new", "new", "expand", "new", "new"] },
  { number: "28", pathId: "crypto", slug: "recognise-crypto-specific-scams", title: "Recognise Crypto-Specific Scams", description: "Recognise crypto phishing, fake support, recovery scams and malicious transaction requests.", lessonTitles: ["Understanding Cryptocurrency Scams", "Recognising Crypto Phishing Attacks", "Understanding Cryptocurrency Recovery Scams", "Fake Wallet Support and Impersonation", "Malicious Wallet Websites and Transaction Requests", "Responding to Cryptocurrency Fraud"], lessonStatuses: ["new", "expand", "expand", "new", "new", "new"] },
  { number: "29", pathId: "incidents", slug: "first-response-to-a-security-incident", title: "First Response to a Security Incident", description: "Recognise incidents, assess immediate risk, contain harm and prepare a safe response.", legacySlugs: ["first-response-when-something-goes-wrong"], lessonTitles: ["Understanding Cybersecurity Incidents", "Recognising Signs of a Security Incident", "Assessing Immediate Security Risks", "Containing an Active Security Incident", "What to Do Before Attempting Recovery", "Building a Personal Incident Response Plan"], lessonStatuses: ["expand", "new", "new", "new", "new", "new"] },
  { number: "30", pathId: "incidents", slug: "account-and-device-compromise", title: "Account and Device Compromise", description: "Identify and respond to unauthorised access, compromised accounts and lost or compromised devices.", lessonTitles: ["Understanding Account Compromise", "Identifying Unauthorised Account Access", "Responding to a Compromised Email or Social Account", "Responding to a Lost or Compromised Device", "Understanding Account Data Recovery", "Securing Accounts After Recovery"], lessonStatuses: ["expand", "new", "new", "expand", "expand", "new"] },
  { number: "31", pathId: "incidents", slug: "financial-incident-response", title: "Financial Incident Response", description: "Respond to unauthorised transactions, fraudulent transfers, card fraud and suspected financial compromise.", lessonTitles: ["Understanding Financial Security Incidents", "Responding to Unauthorised Bank Transactions", "Reporting Fraudulent Transfers to Financial Institutions", "Responding to Card and POS Fraud", "Protecting Remaining Funds After Suspected Fraud", "Documenting Financial Incidents and Following Up"], lessonStatuses: ["expand", "new", "new", "new", "new", "new"] },
  { number: "32", pathId: "incidents", slug: "evidence-reporting-and-recovery", title: "Evidence, Reporting and Recovery", description: "Preserve digital evidence, report incidents, recover information and prevent recurrence.", legacySlugs: ["preserve-evidence-and-report"], lessonTitles: ["Understanding Digital Evidence", "Preserving Screenshots, Messages and Transaction Records", "Understanding Incident Reporting and Escalation", "Understanding Backups and Data Recovery", "Restoring Information Safely", "Learning from Incidents and Preventing Recurrence"], lessonStatuses: ["expand", "new", "expand", "expand", "new", "new"] },
  { number: "33", pathId: "business", slug: "business-security-foundations", title: "Business Security Foundations", description: "Establish security foundations, identify critical information and define organisational responsibilities.", lessonTitles: ["Understanding Business Security", "Identifying Critical Business Information", "Understanding Business Cybersecurity Risks", "Understanding the CIA Triad in Business Security", "Establishing Business Security Responsibilities", "Developing a Basic Business Security Policy"], lessonStatuses: ["expand", "expand", "new", "new", "new", "new"] },
  { number: "34", pathId: "business", slug: "business-account-protection", title: "Business Account Protection", description: "Protect administrator accounts, MFA, recovery methods and shared business credentials.", legacySlugs: ["business-account-security"], lessonTitles: ["Understanding Business Account Security", "Securing Business Administrator Accounts", "Understanding Business MFA", "Managing Business Recovery Methods", "Risks of Shared Business Accounts", "Creating and Maintaining Secure Business Accounts"], lessonStatuses: ["expand", "expand", "expand", "expand", "expand", "new"] },
  { number: "35", pathId: "business", slug: "business-access-management", title: "Business Access Management", description: "Manage roles, permissions, least privilege, access reviews and employee role changes.", lessonTitles: ["Understanding Business Roles and Permissions", "Understanding Principle of Least Privilege", "Conducting Business Access Reviews", "Managing Business Device Assignments", "Managing Access When Employee Roles Change", "Building an Effective Access Management Process"], lessonStatuses: ["expand", "expand", "expand", "expand", "expand", "new"] },
  { number: "36", pathId: "business", slug: "employee-onboarding-and-offboarding", title: "Employee Onboarding and Offboarding", description: "Create employee accounts, assign access and devices, and remove access safely when people leave.", lessonTitles: ["Understanding Secure Employee Onboarding", "Creating Employee Accounts", "Setting Up Employee MFA", "Assigning Access and Devices to Employees", "Understanding Secure Employee Offboarding", "Managing Access During Employee Departure"], lessonStatuses: ["expand", "new", "expand", "new", "expand", "new"] },
  { number: "37", pathId: "business", slug: "business-payment-security", title: "Business Payment Security", description: "Establish payment approval controls and verify invoices, suppliers and bank-detail changes.", legacySlugs: ["verify-business-payments"], lessonTitles: ["Understanding Business Payment Verification", "Business Payment Approval Controls", "Recognising Business Invoice Fraud", "Executive Impersonation and Payment Fraud", "Verifying Supplier Bank Detail Changes", "Establishing Secure Business Payment Procedures"], lessonStatuses: ["expand", "expand", "expand", "expand", "expand", "new"] },
  { number: "38", pathId: "business", slug: "business-incident-response", title: "Business Incident Response", description: "Respond to business account compromise, data exposure, malware and payment incidents.", lessonTitles: ["Understanding Business Incident Response", "Responding to Business Account Compromise", "Investigating Business Account Compromise", "Responding to Business Data Exposure", "Responding to Lost Devices and Malware Incidents", "Business Payment Incidents and Escalation"], lessonStatuses: ["expand", "expand", "expand", "expand", "expand", "expand"] },
  { number: "39", pathId: "business", slug: "business-backup-and-recovery", title: "Business Backup and Recovery", description: "Protect business backups, test restoration and prepare for ransomware and data loss.", lessonTitles: ["Understanding Business Backups", "Protecting Business Backup Systems", "Testing Business Backup Restoration", "Responding to Ransomware and Data Loss", "Developing a Business Recovery Plan", "Assigning Business Recovery Responsibilities"], lessonStatuses: ["expand", "expand", "expand", "expand", "expand", "expand"] },
  { number: "40", pathId: "business", slug: "business-evidence-and-improvement", title: "Business Evidence and Improvement", description: "Preserve evidence, document incidents, review controls and improve business security.", lessonTitles: ["Understanding Business Evidence Preservation", "Documenting Business Security Incidents", "Conducting a Post-Incident Review", "Identifying Security Control Failures", "Developing Corrective and Preventive Actions", "Measuring and Improving Business Security"], lessonStatuses: ["expand", "new", "expand", "new", "new", "new"] },
];

function createLessons(seed: ModuleSeed, pathCode: string): AcademyLesson[] {
  return Array.from({ length: 6 }, (_, index) => {
    const title = seed.lessonTitles?.[index] ?? null;
    const status = title
      ? (seed.lessonStatuses?.[index] ?? "new")
      : "recovery-required";
    return {
      id: `CT-${pathCode}-M${seed.number}-L${String(index + 1).padStart(2, "0")}`,
      sequence: index + 1,
      title,
      contentStatus: status as AcademyContentStatus,
      assignmentType: "unassigned",
      supportingArticleSlugs: [],
    };
  });
}

export const ACADEMY_MODULES: AcademyModule[] = seeds.map((seed) => {
  const path = ACADEMY_PATHS.find((item) => item.id === seed.pathId)!;
  return {
    id: `CT-${path.code}-M${seed.number}`,
    number: seed.number,
    pathId: seed.pathId,
    slug: seed.slug,
    title: seed.title,
    description: seed.description,
    legacySlugs: seed.legacySlugs ?? [],
    lessons: createLessons(seed, path.code),
  };
});

export const ACADEMY_CURRICULUM_SUMMARY: AcademyCurriculumSummary = {
  paths: ACADEMY_PATHS.length,
  modules: ACADEMY_MODULES.length,
  lessons: ACADEMY_MODULES.reduce((total, module) => total + module.lessons.length, 0),
  recoveredLessonTitles: ACADEMY_MODULES.reduce((total, module) => total + module.lessons.filter((lesson) => Boolean(lesson.title)).length, 0),
  lessonTitlesRequiringRecovery: ACADEMY_MODULES.reduce((total, module) => total + module.lessons.filter((lesson) => !lesson.title).length, 0),
};

export function getAcademyModule(slugOrLegacySlug: string): AcademyModule | undefined {
  return ACADEMY_MODULES.find((module) =>
    module.slug === slugOrLegacySlug || module.legacySlugs.includes(slugOrLegacySlug)
  );
}

export function getAcademyLesson(lessonId: string): { module: AcademyModule; lesson: AcademyLesson } | undefined {
  for (const module of ACADEMY_MODULES) {
    const lesson = module.lessons.find((item) => item.id === lessonId);
    if (lesson) return { module, lesson };
  }
  return undefined;
}

export function getAcademyPath(pathId: string): AcademyPath | undefined {
  return ACADEMY_PATHS.find((path) => path.id === pathId);
}

export function getModulesForPath(pathId: string): AcademyModule[] {
  return ACADEMY_MODULES.filter((module) => module.pathId === pathId);
}
