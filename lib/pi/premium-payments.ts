import { createHmac, timingSafeEqual } from "node:crypto";
import { CYBAKONG_PREMIUM_PLANS, isCybaKongPremiumPlanKey, type CybaKongPremiumPlanKey } from "@/lib/pi/premium-plans";

const API_BASE = "https://api.minepi.com/v2";
const INTENT_LIFETIME_SECONDS = 15 * 60;

export type PiAppNetwork = "Pi Network" | "Pi Testnet";

export type PiPaymentDTO = {
  identifier: string;
  user_uid: string;
  amount: number;
  memo: string;
  metadata: Record<string, unknown>;
  direction: string;
  network: string;
  status: {
    developer_approved: boolean;
    developer_completed: boolean;
    transaction_verified: boolean;
    cancelled: boolean;
    user_cancelled: boolean;
  };
  transaction: null | { txid: string; verified: boolean };
};

export type PremiumPaymentIntent = {
  uid: string;
  plan: CybaKongPremiumPlanKey;
  expires: number;
  nonce: string;
};

function signingSecret(): string {
  const secret = process.env.PI_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("PI_SESSION_SECRET is not configured.");
  return secret;
}

export function createPremiumPaymentIntent(uid: string, plan: CybaKongPremiumPlanKey): string {
  const intent: PremiumPaymentIntent = {
    uid, plan, expires: Math.floor(Date.now() / 1000) + INTENT_LIFETIME_SECONDS,
    nonce: crypto.randomUUID(),
  };
  const payload = Buffer.from(JSON.stringify(intent)).toString("base64url");
  const signature = createHmac("sha256", signingSecret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyPremiumPaymentIntent(value: unknown, uid: string): PremiumPaymentIntent | null {
  if (typeof value !== "string" || value.length > 4096) return null;
  const parts = value.split(".");
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  try {
    const expected = createHmac("sha256", signingSecret()).update(payload).digest("base64url");
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const parsed: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!parsed || typeof parsed !== "object") return null;
    const intent = parsed as Partial<PremiumPaymentIntent>;
    if (intent.uid !== uid || !isCybaKongPremiumPlanKey(intent.plan) ||
        typeof intent.nonce !== "string" || intent.nonce.length < 10 ||
        typeof intent.expires !== "number" || intent.expires < Date.now() / 1000 ||
        intent.expires > Date.now() / 1000 + INTENT_LIFETIME_SECONDS) return null;
    return intent as PremiumPaymentIntent;
  } catch {
    return null;
  }
}

export function getExpectedPiNetwork(): PiAppNetwork {
  // Vercel provides VERCEL_ENV per deployment. Local development defaults to
  // Testnet; a non-Vercel production deployment must declare its network.
  const configured = process.env.PI_EXPECTED_NETWORK;
  if (configured === "Pi Network" || configured === "Pi Testnet") return configured;
  if (process.env.VERCEL_ENV === "production") return "Pi Network";
  if (process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV !== "production") return "Pi Testnet";
  throw new Error("PI_EXPECTED_NETWORK must be configured as Pi Network or Pi Testnet.");
}

export function assertExpectedPremiumPayment(payment: PiPaymentDTO, uid: string): PremiumPaymentIntent {
  if (!payment || typeof payment !== "object" || !payment.metadata) throw new Error("Payment details are incomplete.");
  const expectedNetwork = getExpectedPiNetwork();
  if (payment.network !== expectedNetwork) {
    throw new Error(`Pi payment network mismatch: expected ${expectedNetwork}.`);
  }
  const intent = verifyPremiumPaymentIntent(payment.metadata.cybakongPremiumIntent, uid);
  if (!intent || payment.user_uid !== uid || payment.direction !== "user_to_app" ||
      payment.amount !== CYBAKONG_PREMIUM_PLANS[intent.plan].amount ||
      payment.status?.cancelled || payment.status?.user_cancelled) {
    throw new Error("Pi payment does not match this user's Premium order.");
  }
  return intent;
}

export async function requestPiPayment(path: string, method: "GET" | "POST", body?: object): Promise<PiPaymentDTO> {
  const key = process.env.PI_API_KEY;
  if (!key) throw new Error("PI_API_KEY is not configured.");
  const response = await fetch(`${API_BASE}/payments/${path}`, {
    method,
    headers: { Authorization: `Key ${key}`, Accept: "application/json", ...(body ? { "Content-Type": "application/json" } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Pi payment API request failed (${response.status}).`);
  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || typeof (data as PiPaymentDTO).identifier !== "string") {
    throw new Error("Pi payment API returned an invalid response.");
  }
  return data as PiPaymentDTO;
}
