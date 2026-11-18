import { createHmac, timingSafeEqual } from "node:crypto";

export const PI_SESSION_COOKIE = "cybertrust_pi_session";
export const PI_SIGNED_OUT_COOKIE = "cybertrust_pi_signed_out";
export const PI_RETURN_PATH_COOKIE = "cybertrust_pi_return_path";

export type PiSessionPayload = {
  uid: string;
  username: string;
  exp: number;
};

export function readPiSession(value?: string): PiSessionPayload | null {
  if (!value) return null;
  try {
    const secret = process.env.PI_SESSION_SECRET;
    if (!secret || secret.length < 32) return null;

    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;

    const expected = createHmac("sha256", secret).update(encoded).digest("base64url");
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (
      actualBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(actualBuffer, expectedBuffer)
    ) return null;

    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as PiSessionPayload;
    if (
      typeof payload.uid !== "string" ||
      typeof payload.username !== "string" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) return null;

    return payload;
  } catch {
    return null;
  }
}

export function getSafePiReturnPath(value?: string): string | null {
  if (!value || value.length > 4096) return null;
  try {
    // Decode a base64url UTF-8 path to avoid cookie percent-decoding differences.
    const decoded = Buffer.from(value, "base64url").toString("utf8");
    if (!decoded.startsWith("/pi/dashboard") || decoded.startsWith("//") || decoded.includes(String.fromCharCode(92)) || decoded.includes(String.fromCharCode(13)) || decoded.includes(String.fromCharCode(10))) return null;
    const parsed = new URL(decoded, "https://cybertrust.invalid");
    if (parsed.origin !== "https://cybertrust.invalid") return null;
    return parsed.pathname + parsed.search + parsed.hash;
  } catch {
    return null;
  }
}
