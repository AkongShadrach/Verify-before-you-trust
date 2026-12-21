import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { Webhook } from "https://esm.sh/standardwebhooks@1.0.0";

type User = {
  email?: string;
  new_email?: string;
  phone?: string;
  app_metadata?: Record<string, unknown>;
  user_metadata?: Record<string, unknown>;
};

type EmailData = {
  token?: string;
  token_hash?: string;
  token_new?: string;
  token_hash_new?: string;
  redirect_to?: string;
  site_url?: string;
  email_action_type?: string;
  old_email?: string;
  old_phone?: string;
  provider?: string;
  factor_type?: string;
};

type HookPayload = { user?: User; email?: EmailData; email_data?: EmailData };

const SUPABASE_PROJECT_REF = "uydfbmcfxwtjotxlmlqf";
const RESEND_API_URL = "https://api.resend.com/emails";
function isCybaKongHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return host === "cybakong.verifybeforeyoutrust.com" ||
    host === "verify-before-you-trust-cybakong.vercel.app" ||
    /^verify-before-you-trust-cybakong-[a-z0-9-]+\.vercel\.app$/.test(host);
}

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function isCybaKong(payload: HookPayload): boolean {
  if (payload.user?.app_metadata?.app_origin === "cybakong" ||
      payload.user?.user_metadata?.app_origin === "cybakong") return true;
  const redirect = (payload.email_data || payload.email)?.redirect_to;
  if (!redirect) return false;
  try {
    return isCybaKongHost(new URL(redirect).hostname);
  } catch {
    return false;
  }
}

function confirmationUrl(data: EmailData, tokenHash: string, branded: boolean, user: User): string {
  if (!tokenHash) throw new Error("Missing token hash for Auth email.");
  const type = data.email_action_type;
  // Prefer Supabase's redirect_to. If it is omitted from the hook payload,
  // use the signup's explicit CybaKong callback stored in user metadata.
  const metadataRedirect = typeof user.user_metadata?.cybakong_redirect_to === "string"
    ? user.user_metadata.cybakong_redirect_to
    : undefined;
  let redirect = data.redirect_to || data.site_url;
  if (branded) {
    // Supabase may supply its general VBYT site_url as redirect_to when the
    // signup request did not override the project default. Prefer the saved
    // CybaKong callback whenever the supplied URL is not an approved host.
    const candidates = [data.redirect_to, metadataRedirect].filter(
      (value): value is string => typeof value === "string" && value.length > 0,
    );
    redirect = candidates.find((candidate) => {
      try {
        return isCybaKongHost(new URL(candidate).hostname);
      } catch {
        return false;
      }
    });
    if (!redirect) {
      throw new Error("Missing or untrusted CybaKong redirect URL for Auth email.");
    }
  }
  if (branded) {
    // For CybaKong, send the one-time token hash directly to our callback.
    // The callback uses Supabase verifyOtp({ token_hash, type }). Going through
    // /auth/v1/verify first changes the parameters/flow and caused the callback
    // to receive a code or an error instead of the token hash it expects.
    const callback = new URL(redirect!);
    callback.searchParams.set("token_hash", tokenHash);
    callback.searchParams.set("type", type || "signup");
    return callback.toString();
  }

  // Keep the established Supabase-hosted verification flow for general VBYT.
  const url = new URL(`https://${SUPABASE_PROJECT_REF}.supabase.co/auth/v1/verify`);
  url.searchParams.set("token", tokenHash);
  url.searchParams.set("type", type || "email");
  if (redirect) url.searchParams.set("redirect_to", redirect);
  return url.toString();
}

function actionCopy(action: string) {
  switch (action) {
    case "signup":
      return { subject: "Confirm your CybaKong email address", heading: "Confirm Your Email Address", message: "Confirm your email address to finish creating your CybaKong account.", button: "Confirm Email Address" };
    case "recovery":
      return { subject: "Reset Your CybaKong Password", heading: "Reset Your Password", message: "Click the button below to securely reset your CybaKong password.", button: "Reset My Password" };
    case "email_change":
      return { subject: "Confirm your CybaKong email change", heading: "Confirm Your New Email Address", message: "Confirm this email address to complete the change to your CybaKong account.", button: "Confirm Email Address" };
    case "email":
      return { subject: "Your CybaKong email sign-in link", heading: "Continue to CybaKong", message: "Use the secure link below to continue with your CybaKong account.", button: "Continue to CybaKong" };
    case "magiclink":
      return { subject: "Your CybaKong sign-in link", heading: "Sign In to CybaKong", message: "Use the secure link below to sign in to your CybaKong account.", button: "Sign In to CybaKong" };
    case "invite":
      return { subject: "You're invited to CybaKong", heading: "You're Invited to CybaKong", message: "Use the button below to accept your invitation and continue to CybaKong.", button: "Accept Invitation" };
    case "reauthentication":
      return { subject: "Confirm your CybaKong account action", heading: "Confirm It's You", message: "Use the secure link below to confirm this account action.", button: "Confirm Action" };
    default:
      return { subject: "A secure action for your CybaKong account", heading: "Confirm Your Account Action", message: "Use the secure link below to continue.", button: "Continue Securely" };
  }
}

function cybakongHtml(copy: ReturnType<typeof actionCopy>, link: string): string {
  const safeLink = escapeHtml(link);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CybaKong</title></head>
<body style="margin:0;padding:30px 12px;background:#071521;font-family:Arial,Helvetica,sans-serif;color:#eaf2f8">
<div style="max-width:520px;margin:0 auto;background:#102a3a;border:1px solid #24485a;border-radius:14px;overflow:hidden">
<div style="padding:32px 25px;text-align:center">
<div style="font-size:30px;font-weight:800;letter-spacing:-1px;color:#fff">Cyba<span style="color:#55c7bc">Kong</span></div>
<div style="width:50px;height:3px;background:#55c7bc;margin:16px auto 25px;border-radius:5px"></div>
<h2 style="margin:0 0 15px;color:#fff;font-size:23px">${escapeHtml(copy.heading)}</h2>
<p style="margin:0 0 28px;color:#bdcdd7;font-size:14px;line-height:1.8">${escapeHtml(copy.message)}</p>
<a href="${safeLink}" style="display:inline-block;padding:15px 30px;background:#55c7bc;color:#06212b;text-decoration:none;font-size:14px;font-weight:bold;border-radius:8px">${escapeHtml(copy.button)}</a>
<div style="margin-top:28px;padding:17px;background:#0b202e;border:1px solid #24485a;border-radius:9px;text-align:left">
<p style="margin:0 0 8px;color:#55c7bc;font-size:13px;font-weight:bold">Security Notice</p>
<p style="margin:0;color:#bdcdd7;font-size:12px;line-height:1.8">If you did not request this email, you can safely ignore it. If you are concerned about your account, contact our support team.</p>
</div>
<p style="margin:24px 0 8px;color:#9eb3bf;font-size:12px;line-height:1.7">If the button doesn't work, copy this link into your browser:</p>
<p style="margin:0;font-size:12px;line-height:1.7;word-break:break-all"><a href="${safeLink}" style="color:#55c7bc">${safeLink}</a></p>
</div>
<div style="padding:22px 18px;background:#081b29;border-top:1px solid #24485a;text-align:center">
<p style="margin:0 0 9px;color:#55c7bc;font-size:14px;font-weight:bold">Stop. Verify. Stay Safe.</p>
<p style="margin:0;color:#8299a6;font-size:11px">© 2026 Verify Before You Trust Ltd. All rights reserved.</p>
</div></div></body></html>`;
}

function generalHtml(action: string, link: string): { subject: string; html: string; text: string } {
  const copy: Record<string, [string, string, string, string]> = {
    signup: ["Confirm your email address", "Follow the link below to confirm this email address and finish signing up.", "Confirm email address", "Confirm your email address"],
    recovery: ["Reset your password", "Follow the link below to reset your password.", "Reset password", "Reset your password"],
    email_change: ["Confirm your email address", "Follow the link below to confirm this email address change.", "Confirm email address", "Confirm your email address"],
    email: ["Continue to your account", "Follow the link below to continue to your account.", "Continue", "Continue to your account"],
    magiclink: ["Sign in to your account", "Follow the link below to sign in to your account.", "Sign in", "Sign in to your account"],
    invite: ["You have been invited", "Follow the link below to accept your invitation.", "Accept invitation", "You have been invited"],
    reauthentication: ["Confirm your identity", "Follow the link below to confirm this action.", "Confirm", "Confirm your identity"],
  };
  const [heading, message, button, subject] = copy[action] ?? ["Confirm your account action", "Follow the link below to continue.", "Continue", "Confirm your account action"];
  const safeLink = escapeHtml(link);
  const html = `<!doctype html><html lang="en"><body style="margin:0;padding:24px;background:#fff;font-family:Arial,Helvetica,sans-serif;color:#222"><div style="max-width:520px;margin:0 auto"><h2>${heading}</h2><p>${message}</p><p><a href="${safeLink}">${button}</a></p></div></body></html>`;
  return { subject, html, text: `${heading}\n\n${message}\n\n${link}` };
}


type NotificationCopy = { subject: string; heading: string; message: string };

function notificationCopy(action: string, data: EmailData, user: User, branded: boolean): NotificationCopy | null {
  const oldEmail = data.old_email || "your previous email address";
  const oldPhone = data.old_phone || "your previous phone number";
  const currentEmail = user.email || "your account email address";
  const currentPhone = user.phone || "your account phone number";
  const provider = data.provider || "an external";
  const factor = data.factor_type || "verification";
  const brand = branded ? "CybaKong" : "your account";
  const messages: Record<string, NotificationCopy> = {
    password_changed_notification: { subject: "Your " + brand + " password was changed", heading: "Your Password Was Changed", message: "The password for your account was recently changed. If you did not make this change, reset your password immediately and contact support." },
    email_changed_notification: { subject: "Your " + brand + " email address was changed", heading: "Your Email Address Was Changed", message: "The email address for your account was changed from " + oldEmail + " to " + currentEmail + ". If you did not make this change, contact support immediately." },
    phone_changed_notification: { subject: "Your " + brand + " phone number was changed", heading: "Your Phone Number Was Changed", message: "The phone number for your account was changed from " + oldPhone + " to " + currentPhone + ". If you did not make this change, contact support immediately." },
    identity_linked_notification: { subject: "A sign-in method was linked to " + brand, heading: "A Sign-in Method Was Linked", message: "A " + provider + " account was linked as a sign-in method for " + brand + ". If you did not make this change, contact support immediately." },
    identity_unlinked_notification: { subject: "A sign-in method was removed from " + brand, heading: "A Sign-in Method Was Removed", message: "A " + provider + " account was removed as a sign-in method for " + brand + ". If you did not make this change, contact support immediately." },
    mfa_factor_enrolled_notification: { subject: "A verification method was added to " + brand, heading: "A Verification Method Was Added", message: "The " + factor + " sign-in verification method was added to your account. If you did not make this change, contact support immediately." },
    mfa_factor_unenrolled_notification: { subject: "A verification method was removed from " + brand, heading: "A Verification Method Was Removed", message: "The " + factor + " sign-in verification method was removed from your account. If you did not make this change, contact support immediately." }
  };
  return messages[action] || null;
}

function notificationHtml(copy: NotificationCopy, branded: boolean): string {
  const heading = escapeHtml(copy.heading);
  const message = escapeHtml(copy.message);
  if (!branded) {
    return "<!doctype html><html lang='en'><body style='margin:0;padding:24px;background:#fff;font-family:Arial,Helvetica,sans-serif;color:#222'><div style='max-width:520px;margin:0 auto'><h2>" + heading + "</h2><p>" + message + "</p><p>If you did not make this change, secure your account and contact support.</p></div></body></html>";
  }
  return "<!doctype html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>CybaKong Security Notification</title></head><body style='margin:0;padding:30px 12px;background:#071521;font-family:Arial,Helvetica,sans-serif;color:#eaf2f8'><div style='max-width:520px;margin:0 auto;background:#102a3a;border:1px solid #24485a;border-radius:14px;overflow:hidden'><div style='padding:32px 25px;text-align:center'><div style='font-size:30px;font-weight:800;letter-spacing:-1px;color:#fff'>Cyba<span style='color:#55c7bc'>Kong</span></div><div style='width:50px;height:3px;background:#55c7bc;margin:16px auto 25px;border-radius:5px'></div><h2 style='margin:0 0 15px;color:#fff;font-size:23px'>" + heading + "</h2><p style='margin:0 0 22px;color:#bdcdd7;font-size:14px;line-height:1.8'>" + message + "</p><div style='margin-top:24px;padding:17px;background:#0b202e;border:1px solid #24485a;border-radius:9px;text-align:left'><p style='margin:0 0 8px;color:#55c7bc;font-size:13px;font-weight:bold'>Security Notice</p><p style='margin:0;color:#bdcdd7;font-size:12px;line-height:1.8'>If you did not make this change, take steps to secure your account and contact our support team. Do not share your password or verification codes.</p></div></div><div style='padding:22px 18px;background:#081b29;border-top:1px solid #24485a;text-align:center'><p style='margin:0 0 9px;color:#55c7bc;font-size:14px;font-weight:bold'>Stop. Verify. Stay Safe.</p><p style='margin:0;color:#8299a6;font-size:11px'>© 2026 Verify Before You Trust Ltd. All rights reserved.</p></div></div></body></html>";
}

async function sendEmail(to: string, from: string, subject: string, html: string, text: string, apiKey: string) {
  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html, text }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend delivery failed (${response.status}): ${detail}`);
  }
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const hookSecret = Deno.env.get("SEND_EMAIL_HOOK_SECRET");
  const resendKey = Deno.env.get("RESEND_API_KEY");
  const fromAddress = Deno.env.get("AUTH_EMAIL_FROM") || "Verify Before You Trust <consultant@verifybeforeyoutrust.com>";
  if (!hookSecret || !resendKey || !fromAddress) {
    console.error("Auth email hook is missing required server configuration.");
    return new Response("Email service unavailable", { status: 500 });
  }

  let payload: HookPayload;
  try {
    const rawBody = await req.text();
    const secret = hookSecret.replace(/^v1,whsec_/, "");
    const webhook = new Webhook(secret);
    payload = webhook.verify(rawBody, Object.fromEntries(req.headers)) as HookPayload;
  } catch (error) {
    console.error("Auth email hook signature verification failed:", error);
    return new Response("Unauthorized", { status: 401 });
  }

  const user = payload.user;
  const data = payload.email_data || payload.email;
  const action = data?.email_action_type || "";
  if (!user?.email || !data || !action) {
    return new Response("Missing required Auth email fields", { status: 400 });
  }

  try {
    const branded = isCybaKong(payload);
    const notification = notificationCopy(action, data, user, branded);
    if (notification) {
      const from = branded ? fromAddress.replace(/^([^<]+)</, "CybaKong <") : fromAddress;
      await sendEmail(user.email, from, notification.subject, notificationHtml(notification, branded),
        notification.heading + "\n\n" + notification.message + "\n\nStop. Verify. Stay Safe.", resendKey);
      return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
    }

    const authActions = new Set(["signup", "recovery", "email_change", "email", "magiclink", "invite", "reauthentication"]);
    if (!authActions.has(action)) return new Response("Unsupported Auth email action", { status: 400 });

    const targets: Array<{ to: string; tokenHash: string }> = [];

    if (action === "email_change" && user.new_email && data.token_hash_new && data.token_hash) {
      // Supabase's field names are counterintuitive:
      // token_hash_new belongs to the current email; token_hash belongs to the new email.
      targets.push({ to: user.email, tokenHash: data.token_hash_new });
      targets.push({ to: user.new_email, tokenHash: data.token_hash });
    } else if (action === "email_change" && user.new_email && data.token_hash) {
      // Secure Email Change disabled: send only to the new address.
      targets.push({ to: user.new_email, tokenHash: data.token_hash });
    } else {
      const hash = data.token_hash;
      if (!hash) throw new Error("Missing Auth token hash.");
      targets.push({ to: user.email, tokenHash: hash });
    }

    for (const target of targets) {
      const link = confirmationUrl(data, target.tokenHash, branded, user);
      if (branded) {
        const copy = actionCopy(action);
        await sendEmail(target.to, fromAddress.replace(/^([^<]+)</, "CybaKong <"), copy.subject, cybakongHtml(copy, link),
          `${copy.heading}\n\n${copy.message}\n\n${copy.button}: ${link}\n\nStop. Verify. Stay Safe.`, resendKey);
      } else {
        const copy = generalHtml(action, link);
        await sendEmail(target.to, fromAddress, copy.subject, copy.html, copy.text, resendKey);
      }
    }
  } catch (error) {
    console.error("Auth email delivery failed:", error);
    return new Response(JSON.stringify({ error: { http_code: 500, message: "Email delivery failed." } }), {
      status: 500, headers: { "Content-Type": "application/json" },
    });
  }

  return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
});
