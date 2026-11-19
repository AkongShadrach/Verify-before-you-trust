import type { IntelligenceProvider } from "./provider";

const URLHAUS_API_URL =
  "https://urlhaus-api.abuse.ch/v1/url/";
const REQUEST_TIMEOUT_MS = 5000;

type UrlhausPayload = {
  firstseen?: string;
  filename?: string;
  file_type?: string;
  response_sha256?: string;
};

type UrlhausResponse = {
  query_status?: string;
  id?: string;
  urlhaus_reference?: string;
  url?: string;
  url_status?: string;
  host?: string;
  date_added?: string;
  threat?: string;
  tags?: string[];
  payloads?: UrlhausPayload[];
};

export type UrlhausResult = {
  checked: boolean;
  matched: boolean;
  urlStatus?: string;
  threat?: string;
  tags: string[];
  reference?: string;
  detail: string;
  status?: "not-configured" | "unavailable";
};

export async function checkUrlhaus(
  url: string
): Promise<UrlhausResult> {
  const authKey = process.env.URLHAUS_AUTH_KEY;

  console.log(
    "URLhaus Auth-Key loaded:",
    Boolean(authKey)
  );

  if (!authKey) {
    return {
      checked: false,
      matched: false,
      tags: [],
      status: "not-configured",
      detail:
        "URLhaus is not configured because the Auth-Key is unavailable.",
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS
  );

  try {
    const body = new URLSearchParams();
    body.append("url", url);

    const response = await fetch(
      URLHAUS_API_URL,
      {
        method: "POST",
        headers: {
          "Auth-Key": authKey,
          "Content-Type":
            "application/x-www-form-urlencoded",
        },
        body: body.toString(),
        cache: "no-store",
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      const message = await response.text();

      console.error(
        "URLhaus request failed:",
        {
          status: response.status,
          message,
        }
      );

      return {
        checked: false,
        matched: false,
        tags: [],
        detail:
          "URLhaus could not complete the malware-URL intelligence check.",
      };
    }

    const data =
      (await response.json()) as UrlhausResponse;

    if (data.query_status === "no_results") {
      return {
        checked: true,
        matched: false,
        tags: [],
        detail:
          "URLhaus did not identify the supplied URL in its malware-URL database.",
      };
    }

    if (
      data.query_status === "ok" &&
      data.id
    ) {
      const tags = data.tags ?? [];

      return {
        checked: true,
        matched: true,
        urlStatus: data.url_status,
        threat: data.threat,
        tags,
        reference:
          data.urlhaus_reference,
        detail:
          `URLhaus identified the supplied URL as a known malware URL${
            data.url_status
              ? ` with current status "${data.url_status}"`
              : ""
          }.`,
      };
    }

    return {
      checked: false,
      matched: false,
      tags: [],
      detail:
        "URLhaus returned an inconclusive response for this URL.",
    };
  } catch (error) {
    console.error(
      "URLhaus request error:",
      error
    );

    return {
      checked: false,
      matched: false,
      tags: [],
      detail:
        "URLhaus could not be reached. The URL was not treated as safe because of this failure.",
    };
  } finally {
    clearTimeout(timeout);
  }
}

export const urlhausProvider: IntelligenceProvider = {
  name: "URLhaus",
  access: "free",

  async check(url: string) {
    const result = await checkUrlhaus(url);

    const findings = [];

    if (result.matched) {
      findings.push({
        id: "urlhaus-malware-match",
        category:
          "threat-intelligence" as const,
        title:
          "URLhaus identified this URL as a known malware URL",
        severity: "high" as const,
        explanation:
          "URLhaus identified the supplied URL in its malware-URL database. URLhaus is specifically focused on URLs used to distribute malware. This is a strong warning signal and should not be interpreted as a general website-legitimacy score.",
        recommendation:
          "Do not open or interact with the destination. Do not download files, provide credentials, make payments or enter sensitive information.",
        source: "URLhaus",
      });
    }

    const evidence = [
      {
        category:
          "Threat intelligence",
        label: "URLhaus",
        status: result.checked
          ? ("checked" as const)
          : result.status === "not-configured"
            ? ("not-checked" as const)
            : ("unavailable" as const),
        result: result.matched
          ? ("positive" as const)
          : result.checked
            ? ("negative" as const)
            : ("inconclusive" as const),
        detail: result.detail,
        source: "URLhaus",
      },
    ];

    return {
      provider: "URLhaus",
      status: result.checked
        ? ("checked" as const)
        : result.status ?? ("unavailable" as const),
      evidence,
      findings,
    };
  },
};
