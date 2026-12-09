import { createHmac, timingSafeEqual } from "node:crypto";

export const CYBAKONG_PUBLIC_SESSION_COOKIE = "cybakong_public_session";
export const CYBAKONG_PUBLIC_SIGNED_OUT_COOKIE = "cybakong_public_signed_out";
export const CYBAKONG_PUBLIC_SESSION_SECONDS = 60 * 60 * 24 * 7;

type PublicSessionPayload = { uid: string; username: string; exp: number };

function secret() {
  // Keep a separately configurable key. The existing Pi secret is only a
  // deployment-safe fallback until the public key is provisioned.
  const value = process.env.CYBAKONG_PUBLIC_SESSION_SECRET || process.env.PI_SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("CYBAKONG_PUBLIC_SESSION_SECRET_NOT_CONFIGURED");
  return value;
}

export function createCybaKongPublicSession(uid: string, username: string) {
  const payload: PublicSessionPayload = {
    uid,
    username,
    exp: Math.floor(Date.now() / 1000) + CYBAKONG_PUBLIC_SESSION_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret()).update(encoded).digest("base64url");
  return encoded + "." + signature;
}

export function readCybaKongPublicSession(value?: string): PublicSessionPayload | null {
  if (!value) return null;
  try {
    const [encoded, signature] = value.split(".");
    if (!encoded || !signature) return null;
    const expected = createHmac("sha256", secret()).update(encoded).digest("base64url");
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as PublicSessionPayload;
    if (typeof payload.uid !== "string" || !payload.uid.startsWith("public:") ||
        typeof payload.username !== "string" || typeof payload.exp !== "number" ||
        payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}
