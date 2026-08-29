import dns from "node:dns/promises";

export type DomainCheckStatus =
  | "resolved"
  | "unresolved"
  | "unavailable";

export type DomainCheckResult = {
  exists: boolean;
  addresses: string[];
  checked: boolean;
  status: DomainCheckStatus;
  detail: string;
};

export async function checkDomainExists(
  hostname: string
): Promise<DomainCheckResult> {
  const domain = hostname.trim().toLowerCase();

  if (!domain) {
    return {
      exists: false,
      addresses: [],
      checked: false,
      status: "unavailable",
      detail: "No hostname was supplied for the domain check.",
    };
  }

  try {
    const result = await dns.lookup(domain, {
      all: true,
      verbatim: true,
    });

    const addresses = result.map((entry) => entry.address);

    if (addresses.length > 0) {
  const addressLabel =
    addresses.length === 1 ? "IP address" : "IP addresses";

  return {
    exists: true,
    addresses,
    checked: true,
    status: "resolved",
    detail: `The domain resolved successfully to ${addresses.length} ${addressLabel}.`,
  };
    }
  

    return {
      exists: false,
      addresses: [],
      checked: true,
      status: "unresolved",
      detail: "The domain did not return an IP addresses.",
    };
  } catch (error) {
    const code =
      typeof error === "object" &&
      error !== null &&
      "code" in error
        ? String((error as { code?: unknown }).code)
        : "";

    if (code === "ENOTFOUND" || code === "EAI_AGAIN") {
      return {
        exists: false,
        addresses: [],
        checked: true,
        status: "unresolved",
        detail:
          "The hostname could not be resolved by the DNS resolver.",
      };
    }

    return {
      exists: false,
      addresses: [],
      checked: false,
      status: "unavailable",
      detail:
        "The DNS check could not be completed because the resolver or network was unavailable.",
    };
  }
}