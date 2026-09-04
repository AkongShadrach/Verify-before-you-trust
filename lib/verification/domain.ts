import dns from "node:dns/promises";
import net from "node:net";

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

function ipv4ToNumber(address: string): number | null {
  const parts = address.split(".");

  if (parts.length !== 4) {
    return null;
  }

  const octets = parts.map((part) => Number(part));

  if (
    octets.some(
      (octet) =>
        !Number.isInteger(octet) ||
        octet < 0 ||
        octet > 255
    )
  ) {
    return null;
  }

  return (
    ((octets[0] << 24) >>> 0) +
    (octets[1] << 16) +
    (octets[2] << 8) +
    octets[3]
  );
}

function isNonPublicIpv4(address: string): boolean {
  const value = ipv4ToNumber(address);

  if (value === null) {
    return true;
  }

  const inRange = (start: string, end: string) => {
    const startValue = ipv4ToNumber(start)!;
    const endValue = ipv4ToNumber(end)!;
    return value >= startValue && value <= endValue;
  };

  return (
    inRange("0.0.0.0", "0.255.255.255") ||
    inRange("10.0.0.0", "10.255.255.255") ||
    inRange("100.64.0.0", "100.127.255.255") ||
    inRange("127.0.0.0", "127.255.255.255") ||
    inRange("169.254.0.0", "169.254.255.255") ||
    inRange("172.16.0.0", "172.31.255.255") ||
    inRange("192.0.0.0", "192.0.0.255") ||
    inRange("192.168.0.0", "192.168.255.255") ||
    inRange("198.18.0.0", "198.19.255.255") ||
    inRange("198.51.100.0", "198.51.100.255") ||
    inRange("203.0.113.0", "203.0.113.255") ||
    inRange("224.0.0.0", "255.255.255.255")
  );
}

function isNonPublicIpv6(address: string): boolean {
  const normalized = address.toLowerCase();

  // IPv4-mapped IPv6 addresses must receive the same checks as IPv4.
  const mappedIpv4 = normalized.match(
    /::ffff:(?:0:)?(\d+\.\d+\.\d+\.\d+)$/
  )?.[1];

  if (mappedIpv4) {
    return isNonPublicIpv4(mappedIpv4);
  }

  const firstHextet = Number.parseInt(
    normalized.split(":")[0] || "0",
    16
  );

  if (!Number.isFinite(firstHextet)) {
    return true;
  }

  // Unspecified, loopback, link-local, unique-local, multicast,
  // documentation and other special-use IPv6 space are not public.
  return (
    normalized === "::" ||
    normalized === "::1" ||
    (firstHextet >= 0xfc00 && firstHextet <= 0xfdff) ||
    (firstHextet >= 0xfe80 && firstHextet <= 0xfebf) ||
    (firstHextet >= 0xff00 && firstHextet <= 0xffff) ||
    normalized.startsWith("2001:db8:") ||
    normalized.startsWith("2001:0db8:")
  );
}

function isNonPublicAddress(address: string): boolean {
  const version = net.isIP(address);

  if (version === 4) {
    return isNonPublicIpv4(address);
  }

  if (version === 6) {
    return isNonPublicIpv6(address);
  }

  return true;
}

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
      const nonPublicAddresses = addresses.filter(
        isNonPublicAddress
      );

      if (nonPublicAddresses.length > 0) {
        return {
          exists: false,
          addresses: [],
          checked: true,
          status: "unavailable",
          detail:
            "The hostname resolved to a non-public network address and was blocked by the verification service.",
        };
      }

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
      detail: "The domain did not return an IP address.",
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
