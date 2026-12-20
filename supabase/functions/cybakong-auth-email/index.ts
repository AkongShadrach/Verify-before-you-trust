import "jsr:@supabase/functions-js/edge-runtime.d.ts";

type HookPayload = {
  user?: { email?: string; user_metadata?: Record<string, unknown> };
  email_data?: {
    email_action_type?: string;
    action_link?: string;
    redirect_to?: string;
    token?: string;
    token_hash?: string;
    site_url?: string;
  };
};

const RESEND_API_URL = "https://api.resend.com/emails";
const CYBAKONG_HOSTS = new Set([
  "cybakong.verifybeforeyoutrust.com",
  "verify-before-you-trust-cybakong.vercel.app",
]);

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function isCybaKong(payload: HookPayload): boolean {
  if (payload.user?.user_metadata?.app_origin === "cybakong") return true;
  const redirect = payload.email_data?.redirect_to;
  if (!redirect) return false;
  try {
    return CYBAKONG_HOSTS.has(new URL(redirect).hostname.toLowerCase());
  } catch {
    return false;
  }
}

function actionCopy(action: string): { subject: string; heading: string; message: string; button: string } {
  switch (action) {
    case "signup":
      return {
        subject: "Confirm your CybaKong email address",
        heading: "Confirm Your Email Address",
        message: "Confirm your email address to finish creating your CybaKong account.",
        button: "Confirm Email Address",
      };
    case "recovery":
      return {
        subject: "Reset Your CybaKong Password",
        heading: "Reset Your Password",
        message: "Click the button below to securely reset your CybaKong password.",
        button: "Reset My Password",
      };
    case "email_change":
      return {
        subject: "Confirm your CybaKong email change",
        heading: "Confirm Your New Email Address",
        message: "Confirm this email address to complete the change to your CybaKong account.",
        button: "Confirm Email Address",
      };
    case "magiclink":
      return {
        subject: "Your CybaKong sign-in link",
        heading: "Sign In to CybaKong",
        message: "Use the secure link below to sign in to your CybaKong account.",
        button: "Sign In to CybaKong",
      };
    case "invite":
      return {
        subject: "You're invited to CybaKong",
        heading: "You're Invited to CybaKong",
        message: "Use the button below to accept your invitation and continue to CybaKong.",
        button: "Accept Invitation",
      };
    case "reauthentication":
      return {
        subject: "Confirm your CybaKong account action",
        heading: "Confirm It's You",
        message: "Use the secure link below to confirm this account action.",
        button: "Confirm Action",
      };
    default:
      return {
        subject: "A secure action for your CybaKong account",
        heading: "Confirm Your Account Action",
        message: "Use the secure link below to continue.",
        button: "Continue Securely",
      };
  }
}

function cybakongHtml(copy: ReturnType<typeof actionCopy>, actionLink: string): string {
  const safeLink = escapeHtml(actionLink);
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

function generalHtml(action: string, actionLink: string): string {
  const link = escapeHtml(actionLink);
  const labels: Record<string, [string, string, string]> = {
    signup: ["Confirm your email address", "Follow the link below to confirm this email address and finish signing up.", "Confirm email address"],
    recovery: ["Reset your password", "Follow the link below to reset your password.", "Reset password"],
    email_change: ["Confirm your email address", "Follow the link below to confirm your email address change.", "Confirm email address"],
    magiclink: ["Sign in to your account", "Follow the link below to sign in to your account.", "Sign in"],
    invite: ["You have been invited", "Follow the link below to accept your invitation.", "Accept invitation"],
    reauthentication: ["Confirm your identity", "Follow the link below to confirm this action.", "Confirm"],
  };
  const [heading, message, button] = labels[action] ?? ["Confirm your account action", "Follow the link below to continue.", "Continue"];
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#fff;font-family:Arial,Helvetica,sans-serif;color:#222"><div style="max-width:520px;margin:0 auto"><h2>${heading}</h2><p>${message}</p><p><a href="${link}">${button}</a></p></div></body></html>`;
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const hookSecret = Deno.env.get("AUTH_EMAIL_HOOK_SECRET");
  const resendKey = Deno.env.get("RESEND_API_KEY");
  if (!hookSecret || !resendKey) {
    console.error("Auth email hook is missing required server configuration.");
    return new Response("Email service unavailable", { status: 500 });
  }
  if (req.headers.get("authorization") !== `Bearer ${hookSecret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  let payload: HookPayload;
  try {
    payload = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const recipient = payload.user?.email?.trim();
  const emailData = payload.email_data;
  const action = emailData?.email_action_type ?? "";
  const actionLink = emailData?.action_link ?? "";
  if (!recipient || !action || !actionLink) {
    return new Response("Missing required email hook fields", { status: 400 });
  }

  const cybakong = isCybaKong(payload);
  const copy = actionCopy(action);
  const from = cybakong
    ? "CybaKong <consultant@verifybeforeyoutrust.com>"
    : "Verify Before You Trust <consultant@verifybeforeyoutrust.com>";
  const subject = cybakong ? copy.subject : ({
    signup: "Confirm your email address",
    recovery: "Reset your password",
    email_change: "Confirm your email address",
    magiclink: "Sign in to your account",
    invite: "You have been invited",
    reauthentication: "Confirm your identity",
  } as Record<string, string>)[action] ?? "Confirm your account action";
  const html = cybakong ? cybakongHtml(copy, actionLink) : generalHtml(action, actionLink);
  const text = cybakong
    ? `${copy.heading}\n\n${copy.message}\n\n${copy.button}: ${actionLink}\n\nStop. Verify. Stay Safe.`
    : `${subject}\n\n${actionLink}`;

  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [recipient], subject, html, text }),
  });
  if (!response.ok) {
    console.error("Resend rejected Auth email:", response.status, await response.text());
    return new Response("Email delivery failed", { status: 502 });
  }
  return new Response(JSON.stringify({ delivered: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
});
