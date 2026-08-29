export type VerificationRisk = "low" | "medium" | "high";

export type VerificationFindingCategory =
  | "url-structure"
  | "domain"
  | "reputation"
  | "threat-intelligence"
  | "content";

export type VerificationSeverity =
  | "info"
  | "low"
  | "medium"
  | "high";

export type VerificationFinding = {
  id: string;
  category: VerificationFindingCategory;
  title: string;
  severity: VerificationSeverity;
  explanation: string;
  recommendation: string;
  source?: string;
};

export type EvidenceStatus =
  | "checked"
  | "not-checked"
  | "unavailable"
  | "error";

export type EvidenceResult =
  | "positive"
  | "negative"
  | "inconclusive"
  | "not-applicable";

export type VerificationEvidence = {
  category: string;
  label: string;
  status: EvidenceStatus;
  result: EvidenceResult;
  detail: string;
  source?: string;
};

export type IntelligenceProviderStatus =
  | "checked"
  | "not-configured"
  | "unavailable"
  | "billing-required"
  | "error";

  export type IntelligenceCoverage = {
  provider: string;
  status: IntelligenceProviderStatus;
  access: "free" | "paid";
  checked: boolean;
  detail: string;
};

export type IntelligenceProviderResult = {
  provider: string;
  status: IntelligenceProviderStatus;
  evidence: VerificationEvidence[];
  findings: VerificationFinding[];
};

export type VerificationResult = {
  version: "1.0";
  url: string;
  domain: string;
  overallRisk: VerificationRisk;
  overallScore: number;
  confidence: number;
  intelligenceCoverage: IntelligenceCoverage[];
  findings: VerificationFinding[];
  evidence: VerificationEvidence[];
  couldVerify: string[];
  couldNotVerify: string[];
  nextActions: string[];
};

