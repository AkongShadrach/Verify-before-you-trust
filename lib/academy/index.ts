export * from "./types";
export * from "./curriculum";
export { ACADEMY_LESSON_CONTENT } from "./lesson-content/devices";
export { SIM_LESSON_CONTENT } from "./lesson-content/sim";
export { LOST_DEVICE_LESSON_CONTENT } from "./lesson-content/lost-devices";
export { NETWORK_LESSON_CONTENT } from "./lesson-content/network";
export { BROWSING_LESSON_CONTENT } from "./lesson-content/browsing";
export { WALLET_RECOVERY_LESSON_CONTENT } from "./lesson-content/wallet-recovery";
export { TRANSACTION_LESSON_CONTENT } from "./lesson-content/transactions";
export { NETWORKS_RPC_LESSON_CONTENT } from "./lesson-content/networks-rpc";
export { TOKEN_TROUBLESHOOTING_LESSON_CONTENT } from "./lesson-content/token-troubleshooting";
export { CRYPTO_SCAMS_LESSON_CONTENT } from "./lesson-content/crypto-scams";
export { INCIDENT_RESPONSE_LESSON_CONTENT } from "./lesson-content/incident-response";
export { ACCOUNT_DEVICE_COMPROMISE_LESSON_CONTENT } from "./lesson-content/account-device-compromise";
export { FINANCIAL_INCIDENT_RESPONSE_LESSON_CONTENT } from "./lesson-content/financial-incident-response";
export { EVIDENCE_REPORTING_RECOVERY_LESSON_CONTENT } from "./lesson-content/evidence-reporting-recovery";
export { BUSINESS_SECURITY_FOUNDATIONS_LESSON_CONTENT } from "./lesson-content/business-security-foundations";
export { BUSINESS_ACCOUNT_PROTECTION_LESSON_CONTENT } from "./lesson-content/business-account-protection";
import { ACADEMY_LESSON_CONTENT } from "./lesson-content/devices";
import { SIM_LESSON_CONTENT } from "./lesson-content/sim";
import { LOST_DEVICE_LESSON_CONTENT } from "./lesson-content/lost-devices";
import { NETWORK_LESSON_CONTENT } from "./lesson-content/network";
import { BROWSING_LESSON_CONTENT } from "./lesson-content/browsing";
import { WALLET_RECOVERY_LESSON_CONTENT } from "./lesson-content/wallet-recovery";
import { TRANSACTION_LESSON_CONTENT } from "./lesson-content/transactions";
import { NETWORKS_RPC_LESSON_CONTENT } from "./lesson-content/networks-rpc";
import { TOKEN_TROUBLESHOOTING_LESSON_CONTENT } from "./lesson-content/token-troubleshooting";
import { CRYPTO_SCAMS_LESSON_CONTENT } from "./lesson-content/crypto-scams";
import { INCIDENT_RESPONSE_LESSON_CONTENT } from "./lesson-content/incident-response";
import { ACCOUNT_DEVICE_COMPROMISE_LESSON_CONTENT } from "./lesson-content/account-device-compromise";
import { FINANCIAL_INCIDENT_RESPONSE_LESSON_CONTENT } from "./lesson-content/financial-incident-response";
import { EVIDENCE_REPORTING_RECOVERY_LESSON_CONTENT } from "./lesson-content/evidence-reporting-recovery";
import { BUSINESS_SECURITY_FOUNDATIONS_LESSON_CONTENT } from "./lesson-content/business-security-foundations";
import { BUSINESS_ACCOUNT_PROTECTION_LESSON_CONTENT } from "./lesson-content/business-account-protection";

export function getAcademyLessonContent(lessonId: string) {
  return ACADEMY_LESSON_CONTENT[lessonId] ?? SIM_LESSON_CONTENT[lessonId] ?? LOST_DEVICE_LESSON_CONTENT[lessonId] ?? NETWORK_LESSON_CONTENT[lessonId] ?? BROWSING_LESSON_CONTENT[lessonId] ?? WALLET_RECOVERY_LESSON_CONTENT[lessonId] ?? TRANSACTION_LESSON_CONTENT[lessonId] ?? NETWORKS_RPC_LESSON_CONTENT[lessonId] ?? TOKEN_TROUBLESHOOTING_LESSON_CONTENT[lessonId] ?? CRYPTO_SCAMS_LESSON_CONTENT[lessonId] ?? INCIDENT_RESPONSE_LESSON_CONTENT[lessonId] ?? ACCOUNT_DEVICE_COMPROMISE_LESSON_CONTENT[lessonId] ?? FINANCIAL_INCIDENT_RESPONSE_LESSON_CONTENT[lessonId] ?? EVIDENCE_REPORTING_RECOVERY_LESSON_CONTENT[lessonId] ?? BUSINESS_SECURITY_FOUNDATIONS_LESSON_CONTENT[lessonId] ?? BUSINESS_ACCOUNT_PROTECTION_LESSON_CONTENT[lessonId];
}
