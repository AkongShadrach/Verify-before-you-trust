import type { IntelligenceProvider } from "./provider";
import type { IntelligenceProviderResult } from "../types";
import { googleWebRiskProvider } from "./google-web-risk";
import { urlhausProvider } from "./urlhaus";

export async function runIntelligenceProviders(
  url: string,
  providers: IntelligenceProvider[]
): Promise<IntelligenceProviderResult[]> {
  const results = await Promise.all(
    providers.map(async (provider) => {
      try {
        return await provider.check(url);
      } catch (error) {
        console.error(
          `[${provider.name}] intelligence provider failed:`,
          error
        );

        return {
          provider: provider.name,
          status: "error" as const,
          evidence: [],
          findings: [],
        };
      }
    })
  );

  return results;
}

export const intelligenceProviders: IntelligenceProvider[] = [
  urlhausProvider,
  googleWebRiskProvider,
];