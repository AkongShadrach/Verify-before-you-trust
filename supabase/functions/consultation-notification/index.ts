import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set(["https://verifybeforeyoutrust.com", "https://www.verifybeforeyoutrust.com", "https://verify-before-you-trust-pi.vercel.app", "http://localhost:3000", "http://localhost:5173"]);
const MAX_BODY_BYTES = 20_000;
const RESEND_TIMEOUT_MS = 8_000;

class RequestTooLargeError extends Error {
  constructor() {
    super("Request body too large");
    this.name = "RequestTooLargeError";
  }
}

async function readJsonBodyLimited(req: Request): Promise<Record<string, unknown>> {
  const reader = req.body?.getReader();
  if (!reader) throw new TypeError("Request body is empty");

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        try { await reader.cancel(); } catch { /* Body is already being rejected. */ }
        throw new RequestTooLargeError();
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  const parsed: unknown = JSON.parse(decoded);
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new TypeError("JSON body must be an object");
  }
  return parsed as Record<string, unknown>;
}
function corsHeaders(origin: string | null) { const allowOrigin = origin && allowedOrigins.has(origin) ? origin : "https://verifybeforeyoutrust.com"; return { "Access-Control-Allow-Origin": allowOrigin, "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json", "Cache-Control": "no-store", "Vary": "Origin" }; }
function response(body: unknown, status = 200, origin: string | null = null) { return new Response(JSON.stringify(body), { status, headers: corsHeaders(origin) }); }
function escapeHtml(value: string) { return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&#039;"); }
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
  if (req.method !== "POST") return response({ error: "Method not allowed." }, 405, origin);
  if (origin && !allowedOrigins.has(origin)) return response({ error: "Origin not allowed." }, 403, origin);
  const contentLengthHeader = req.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const contentLength = Number(contentLengthHeader);
    if (!Number.isSafeInteger(contentLength) || contentLength < 0) return response({ error: "Invalid request length." }, 400, origin);
    if (contentLength > MAX_BODY_BYTES) return response({ error: "Request too large." }, 413, origin);
  }
  try {
    let body: Record<string, unknown>;
    try {
      body = await readJsonBodyLimited(req);
    } catch (error) {
      if (error instanceof RequestTooLargeError) return response({ error: "Request too large." }, 413, origin);
      return response({ error: "Please provide a valid JSON request body." }, 400, origin);
    }
    const name = String(body?.name ?? "").trim(), email = String(body?.email ?? "").trim().toLowerCase(), service = String(body?.service ?? "").trim(), message = String(body?.message ?? "").trim(), website = String(body?.website ?? "").trim(), submissionChannel = String(body?.submission_channel ?? "verify_website").trim();
    if (website) return response({ ok: true }, 200, origin);
    if (!["verify_website", "cybakong_pi"].includes(submissionChannel)) return response({ error: "Invalid consultation submission channel." }, 400, origin);
    if (!name || name.length > 120 || !email || email.length > 254 || !service || service.length > 120 || !message || message.length > 5000) return response({ error: "Please provide valid consultation details." }, 400, origin);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return response({ error: "Please provide a valid email address." }, 400, origin);
    const supabaseUrl = Deno.env.get("SUPABASE_URL"), secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS"), resendKey = Deno.env.get("RESEND_API_KEY");
    if (!supabaseUrl || !secretKeysRaw || !resendKey) { console.error("[CONFIG] Required server configuration is missing"); return response({ error: "Unable to process the request right now." }, 500, origin); }
    let secretKeys: Record<string, string>;
    try { secretKeys = JSON.parse(secretKeysRaw); } catch (error) { console.error("[CONFIG] Invalid SUPABASE_SECRET_KEYS", error); return response({ error: "Unable to process the request right now." }, 500, origin); }
    const secretKey = secretKeys.default;
    if (!secretKey) { console.error("[CONFIG] Default Supabase secret key is missing"); return response({ error: "Unable to process the request right now." }, 500, origin); }
    const admin = createClient(supabaseUrl, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString(), oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    // Use the edge-populated client IP only; do not trust caller-supplied forwarding headers.
    const requestIp = req.headers.get("cf-connecting-ip")?.trim() || "";
    const validIp = /^(?:\d{1,3}\.){3}\d{1,3}$|^[0-9a-fA-F:]+$/.test(requestIp) ? requestIp : null;
    if (!validIp) {
      console.error("[RATE_CHECK_IP] Trusted client IP header is missing or invalid");
      return response({ error: "Unable to process the request right now." }, 503, origin);
    }
    const { data: recentEmail, error: emailRateError } = await admin.from("consultation_requests").select("id").eq("email", email).eq("submission_channel", submissionChannel).gte("created_at", tenMinutesAgo).limit(1);
    if (emailRateError) { console.error("[RATE_CHECK_EMAIL] FAILED", emailRateError); return response({ error: "Unable to process the request right now." }, 500, origin); }
    if (recentEmail?.length) return response({ error: "A consultation request from this email was already received recently." }, 429, origin);
    if (validIp) { const { count: ipCount, error: ipRateError } = await admin.from("consultation_requests").select("id", { count: "exact", head: true }).eq("request_ip", validIp).gte("created_at", oneHourAgo); if (ipRateError) { console.error("[RATE_CHECK_IP] FAILED", ipRateError); return response({ error: "Unable to process the request right now." }, 500, origin); } if ((ipCount ?? 0) >= 10) return response({ error: "Too many consultation requests from this network. Please try again later." }, 429, origin); }
    const { data: requestRow, error: insertError } = await admin.from("consultation_requests").insert({ name, email, service, message, request_ip: validIp, submission_channel: submissionChannel }).select("id, created_at").single();
    if (insertError) { console.error("[INSERT] FAILED", insertError); return response({ error: "Unable to save the consultation request." }, 500, origin); }
    const safeName = escapeHtml(name), safeEmail = escapeHtml(email), safeService = escapeHtml(service), safeMessage = escapeHtml(message).replace(/\n/g, "<br>");
    const notificationHtml = `<html><body style="font-family:Arial;line-height:1.6;color:#111827"><h2>New consultation request</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Service:</strong> ${safeService}</p><p><strong>Message:</strong><br>${safeMessage}</p><p><strong>Request ID:</strong> ${escapeHtml(requestRow.id)}</p></body></html>`;
    const isCybaKong = submissionChannel === "cybakong_pi";
    const confirmationSubject = isCybaKong
      ? "Your CybaKong consultation request has been received"
      : "Your Verify Before You Trust consultation request";
    const confirmationFrom = isCybaKong
      ? "CybaKong <consultant@verifybeforeyoutrust.com>"
      : "Verify Before You Trust <consultant@verifybeforeyoutrust.com>";
    const confirmationHtml = isCybaKong
      ? `<!doctype html><html><body style="margin:0;padding:32px 16px;background:#071923;font-family:Arial,Helvetica,sans-serif;color:#e8f4f4"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#0d2632;border:1px solid #24515a;border-radius:18px;overflow:hidden"><tr><td style="padding:28px 30px 20px;background:#102f3a;border-bottom:1px solid #24515a"><div style="font-size:28px;font-weight:800;letter-spacing:-1px;color:#f2fbfb">Cyba<span style="color:#63d1c4">Kong</span></div><div style="margin-top:8px;color:#8fe1d6;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase">Stop. Verify. Stay Safe.</div></td></tr><tr><td style="padding:30px"><h1 style="margin:0 0 18px;font-size:24px;line-height:1.3;color:#f2fbfb">Hello ${safeName},</h1><p style="font-size:16px;line-height:1.7;color:#c3d5da">Thank you for contacting <strong style="color:#8fe1d6">CybaKong</strong>. Your consultation request has been received successfully.</p><p style="font-size:16px;line-height:1.7;color:#c3d5da">Our team will review the details and get back to you as soon as possible.</p><div style="margin:24px 0;padding:18px 20px;background:#102f3a;border:1px solid #24515a;border-radius:12px"><div style="font-size:12px;font-weight:700;letter-spacing:1.5px;color:#8fe1d6;text-transform:uppercase">Requested service</div><div style="margin-top:8px;font-size:16px;color:#f2fbfb">${safeService}</div></div><p style="font-size:13px;line-height:1.6;color:#9eb7be">Please do not send passwords, PINs, OTPs, recovery phrases or private keys in follow-up messages.</p></td></tr><tr><td style="padding:20px 30px;background:#091f29;border-top:1px solid #24515a;color:#9eb7be;font-size:12px;line-height:1.7">CybaKong is a product of Verify Before You Trust Ltd.<br>Stop. Verify. Stay Safe.</td></tr></table></body></html>`
      : `<html><body style="font-family:Arial;line-height:1.6;color:#111827"><h2>Hello ${safeName},</h2><p>Thank you for contacting <strong>Verify Before You Trust</strong>.</p><p>Your consultation request has been received successfully.</p><p>We will review your request and get back to you as soon as possible.</p><p><strong>Service:</strong> ${safeService}</p><p><strong>Verify Before You Trust.</strong></p></body></html>`;
    const sendEmail = async (to: string, subject: string, html: string, idempotencyKey: string, replyTo?: string, from = "Verify Before You Trust <consultant@verifybeforeyoutrust.com>") => { const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS); try { const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json", "User-Agent": "VERIFY-BEFORE-YOU-TRUST/1.0", "Idempotency-Key": idempotencyKey }, body: JSON.stringify({ from, to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }), signal: controller.signal }); if (!r.ok) { console.error("[RESEND] HTTP", r.status); throw new Error(`Resend HTTP ${r.status}`); } return r; } finally { clearTimeout(timer); } };
    await sendEmail("consultant@verifybeforeyoutrust.com", `New consultation request: ${service}`, notificationHtml, `consultation-notify-${requestRow.id}`, email);
    await sendEmail(email, confirmationSubject, confirmationHtml, `consultation-confirm-${requestRow.id}`, undefined, confirmationFrom);
    return response({ ok: true, request_id: requestRow.id }, 200, origin);
  } catch (error) { console.error("[FATAL] Consultation request failed", error instanceof Error ? error.message : "Unknown error"); return response({ error: "Unable to process the consultation request." }, 500, origin); }
});
