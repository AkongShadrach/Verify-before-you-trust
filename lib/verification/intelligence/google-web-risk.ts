import type { IntelligenceProvider } from "./provider";

const WEB_RISK_API_URL =
  "https://webrisk.googleapis.com/v1/uris:search";
const REQUEST_TIMEOUT_MS = 5000;

type WebRiskThreatType =
  | "MALWARE"
  | "SOCIAL_ENGINEERING"
  | "UNWANTED_SOFTWARE"
  | "SOCIAL_ENGINEERING_EXTENDED_COVERAGE";

type WebRiskResponse = {
  threat?: {
    threatTypes?: WebRiskThreatType[];
    expireTime?: string;
  };
};

export type GoogleWebRiskResult = {
  checked: boolean;
  matched: boolean;
  threatTypes: WebRiskThreatType[];
  expireTime?: string;
  detail: string;
  status?: "not-configured" | "billing-required" | "unavailable";
};

export async function checkGoogleWebRisk(
  url: string
): Promise<GoogleWebRiskResult> {
  const apiKey = process.env.GOOGLE_WEB_RISK_API_KEY;

  console.log(
    "Google Web Risk API key loaded:",
    Boolean(apiKey)
  );

  if (!apiKey) {
    return {
      checked: false,
      matched: false,
      threatTypes: [],
      status: "not-configured",
      detail:
        "Google Web Risk is not configured because the API key is unavailable.",
    };
  }

  const params = new URLSearchParams();

  params.append("uri", url);
  params.append("key", apiKey);
  params.append("threatTypes", "MALWARE");
  params.append("threatTypes", "SOCIAL_ENGINEERING");
  params.append("threatTypes", "UNWANTED_SOFTWARE");
  params.append(
    "threatTypes",
    "SOCIAL_ENGINEERING_EXTENDED_COVERAGE"
  );

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS
  );

  try {
    const response = await fetch(
      `${WEB_RISK_API_URL}?${params.toString()}`,
      {
        method: "GET",
        cache: "no-store",
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      const message = await response.text();

      console.error("Google Web Risk request failed:", {
        status: response.status,
        message,
      });

      const billingRequired =
        response.status === 403 &&
        /billing|enable billing/i.test(message);

      return {
        checked: false,
        matched: false,
        threatTypes: [],
        status: billingRequired
          ? "billing-required"
          : "unavailable",
        detail: billingRequired
          ? "This threat-intelligence check could not be completed at this time."
          : "Google Web Risk could not complete the threat-intelligence check.",
      };
    }

    const data =
      (await response.json()) as WebRiskResponse;

    const threatTypes = data.threat?.threatTypes ?? [];

    if (threatTypes.length === 0) {
      return {
        checked: true,
        matched: false,
        threatTypes: [],
        detail:
          "Google Web Risk did not identify the supplied URL on the requested threat lists.",
      };
    }

    return {
      checked: true,
      matched: true,
      threatTypes,
      expireTime: data.threat?.expireTime,
      detail: `Google Web Risk identified the URL on ${threatTypes.length} threat list${
        threatTypes.length === 1 ? "" : "s"
      }.`,
    };
  } catch (error) {
    console.error("Google Web Risk request error:", error);

    return {
      checked: false,
      matched: false,
      threatTypes: [],
      detail:
        "Google Web Risk could not be reached. The URL was not treated as safe because of this failure.",
    };
  } finally {
    clearTimeout(timeout);
  }
}

export const googleWebRiskProvider: IntelligenceProvider = {
  name: "Google Web Risk",
  access: "paid",

  async check(url: string) {
    const result = await checkGoogleWebRisk(url);

    const findings = [];

    if (result.matched) {
      findings.push({
        id: "google-web-risk-match",
        category: "threat-intelligence" as const,
        title: "Google Web Risk identified a potential web threat",
        severity: "high" as const,
        explanation:
          `Google Web Risk identified this URL on one or more threat lists: ${result.threatTypes.join(
            ", "
          )}.`,
        recommendation:
          "Do not open the destination, sign in, provide sensitive information, download files or make payments. Verify the organisation through an independently obtained official source.",
        source: "Google Web Risk",
      });
    }

    return {
      provider: "Google Web Risk",
      status: result.checked
        ? ("checked" as const)
        : result.status ?? ("unavailable" as const),
      matched: result.matched,
      threatTypes: result.threatTypes,
      evidence: [
        {
          category: "Threat intelligence",
          label: "Google Web Risk",
          status: result.checked
            ? ("checked" as const)
            : result.status === "not-configured"
              ? ("not-checked" as const)
              : ("unavailable" as const),
          result: result.matched ? "positive" : result.checked ? "negative" : "inconclusive",
          detail: result.detail,
          source: "Google Web Risk",
        },
      ],
      findings,
    };
  },
};
