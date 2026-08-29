import type { IntelligenceProviderResult } from "../types";

export type IntelligenceProviderAccess = "free" | "paid";

export type IntelligenceProvider = {
  name: string;
  access: IntelligenceProviderAccess;
  check(url: string): Promise<IntelligenceProviderResult>;
};