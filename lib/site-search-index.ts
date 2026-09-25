export type SiteSearchStaticItem = {
  type: "Learning" | "Verify" | "Tool" | "Practice";
  title: string;
  description: string;
  keywords: string[];
  href: string;
  area?: string;
};

export const SITE_SEARCH_STATIC_ITEMS: SiteSearchStaticItem[] = [
  { type: "Tool", title: "Suspicious Message Analyzer", description: "Analyze suspicious messages, requests and conversations before you act.", keywords: ["message", "sms", "whatsapp", "email", "phone", "payment request", "bank request", "job offer", "investment", "seller", "crypto request", "social media", "scam", "phishing"], href: "/analyzer", area: "Scam, Phishing & Social Engineering" },
  { type: "Tool", title: "Suspicious Link Checker", description: "Check a suspicious link before opening it.", keywords: ["link", "url", "website", "phishing", "malicious link", "website verification"], href: "/link-checker", area: "Network & Internet Security" },
  { type: "Tool", title: "Security Hub", description: "Review security assessments, practical results and areas that need improvement.", keywords: ["security hub", "results", "assessment", "practical", "improve", "security health"], href: "/security-hub" },
  { type: "Tool", title: "Emergency Response", description: "Get first-response guidance when something has gone wrong.", keywords: ["emergency", "incident", "compromise", "hacked", "scammed", "stolen", "fraud", "recovery"], href: "/emergency", area: "Incident Response & Recovery" },

  { type: "Verify", title: "Protect Your Recovery Phrase", description: "Verify wallet recovery-phrase handling and recognize recovery scams.", keywords: ["recovery phrase", "seed phrase", "mnemonic", "wallet", "crypto", "private key", "backup"], href: "/verify/crypto-recovery-phrase", area: "Crypto & Digital Asset Security" },
  { type: "Verify", title: "Verify a Crypto Transaction", description: "Check recipient, network, amount, fees, destination and transaction details before signing or sending.", keywords: ["crypto transaction", "wallet address", "network", "gas", "fee", "token", "swap", "transaction", "crypto payment"], href: "/verify/crypto-transaction-verification", area: "Crypto & Digital Asset Security" },
  { type: "Verify", title: "First Response When Something Goes Wrong", description: "Take the right first actions after account, device, payment or credential compromise.", keywords: ["incident", "compromise", "hacked", "lost phone", "whatsapp takeover", "otp", "scammer", "wrong transfer", "malware"], href: "/verify/incident-first-response", area: "Incident Response & Recovery" },
  { type: "Verify", title: "Preserve Evidence and Report", description: "Record what happened, preserve useful evidence and report through appropriate channels.", keywords: ["evidence", "report", "incident", "screenshot", "fraud", "bank", "crypto", "lost phone"], href: "/verify/evidence-preservation", area: "Incident Response & Recovery" },
  { type: "Verify", title: "Business Account Security", description: "Protect organizational accounts, access, recovery methods, administrators and integrations.", keywords: ["business", "company", "admin", "employee", "offboarding", "access", "mfa", "recovery", "business account"], href: "/verify/business-account-security", area: "Business & Organization Security" },
  { type: "Verify", title: "Business Payment Changes", description: "Verify changed payment details, beneficiaries, invoices, payment links and urgent requests.", keywords: ["business payment", "supplier", "invoice", "beneficiary", "ceo fraud", "payment fraud", "bank change", "qr code"], href: "/verify/payment-fraud", area: "Business & Organization Security" },

  { type: "Verify", title: "WhatsApp Verification", description: "Verify unexpected WhatsApp messages, requests and account-related claims.", keywords: ["whatsapp", "message", "verification", "impersonation", "otp", "code", "scam"], href: "/verify/whatsapp", area: "Scam, Phishing & Social Engineering" },
  { type: "Verify", title: "Email Verification", description: "Check sender identity, links, requests and unusual email instructions.", keywords: ["email", "sender", "phishing", "link", "attachment", "invoice", "verification"], href: "/verify/email", area: "Scam, Phishing & Social Engineering" },
  { type: "Verify", title: "Payment Verification", description: "Verify payment requests, changed details and evidence before releasing money or goods.", keywords: ["payment", "money", "transfer", "screenshot", "beneficiary", "payment request"], href: "/verify/payment", area: "Financial & Payment Security" },
  { type: "Verify", title: "Bank Transfer Verification", description: "Verify beneficiaries, account details, amounts and transfer requests.", keywords: ["bank", "transfer", "account number", "beneficiary", "money", "payment"], href: "/verify/bank-transfer", area: "Financial & Payment Security" },
  { type: "Verify", title: "Job Offer Verification", description: "Verify recruiters, job offers, fees and requests for sensitive information.", keywords: ["job", "employment", "recruiter", "offer", "fee", "salary", "application"], href: "/verify/job-offer", area: "Scam, Phishing & Social Engineering" },
  { type: "Verify", title: "Investment Verification", description: "Verify investment identities, claims, returns and requests before committing money.", keywords: ["investment", "returns", "trading", "crypto", "money", "guaranteed profit"], href: "/verify/investment", area: "Scam, Phishing & Social Engineering" },
  { type: "Verify", title: "Online Seller Verification", description: "Verify online sellers, products, prices, payment requests and delivery claims.", keywords: ["seller", "online shop", "marketplace", "product", "payment", "delivery", "shopping"], href: "/verify/online-seller", area: "Scam, Phishing & Social Engineering" },
  { type: "Verify", title: "Social Media Verification", description: "Verify social-media accounts, identities and impersonation claims.", keywords: ["social media", "facebook", "instagram", "tiktok", "account", "impersonation"], href: "/verify/social-media", area: "Scam, Phishing & Social Engineering" },
];

export const SITE_SEARCH_LEARNING_ITEMS = [
  "Learning Center",
  "Knowledge Center",
  "Practice & Simulations",
  "Assessment Center",
  "Security Areas",
].map((title) => ({
  type: "Learning" as const,
  title,
  description: title === "Security Areas" ? "Explore the ten security areas used across the platform." : `Explore ${title.toLowerCase()} resources and build safer security habits.`,
  keywords: ["learning", "lesson", "module", "security", "practice", "assessment", "security areas"],
  href: title === "Learning Center" ? "/learn" : title === "Knowledge Center" ? "/knowledge" : title === "Practice & Simulations" ? "/simulations" : title === "Assessment Center" ? "/assessment" : "/learn/areas",
}));
