import {
  claimReplyToken,
  consumeReplyToken,
  getTokenStoreStats,
  mintReplyToken,
  resolveSigningSecret,
  verifyReplyToken,
} from "@/lib/replyToken";

const EMAIL_REGEX = /^[^\s@]+\@[^\s@]+\.[^\s@]+$/;

const REASON_MESSAGES = {
  server_not_configured:
    "Neither REPLY_SECRET nor EMAIL_PASS is configured on the server.",
  missing:
    "Missing reply token. Open this page from the Reply button in your inquiry email.",
  malformed: "Invalid reply link format.",
  invalid_signature: "Reply link signature is invalid.",
  expired:
    "This reply link has expired (links expire 3 days after arrival, or 1 hour after first open).",
  used: "This reply link was already used to send a response.",
};

function resolveSiteUrl(request) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || "";
  if (configured) return configured.replace(/\/$/, "");
  const origin = request?.headers?.get("origin") || "";
  if (origin) return origin.replace(/\/$/, "");
  const host =
    request?.headers?.get("x-forwarded-host") ||
    request?.headers?.get("host") ||
    "";
  const proto = request?.headers?.get("x-forwarded-proto") || "https";
  return host ? `${proto}://${host}` : "";
}

/**
 * PUT: Mint a 3-day reply token for the EmailJS contact form template (`reply_url`).
 */
export async function PUT(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: "Invalid JSON payload." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const secret = resolveSigningSecret();
  if (!secret) {
    return new Response(
      JSON.stringify({
        message: REASON_MESSAGES.server_not_configured,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const to = String(body?.to || "").trim();
  const name = String(body?.name || "").trim();
  const scope = String(body?.scope || "General inquiry").trim();

  if (!EMAIL_REGEX.test(to)) {
    return new Response(
      JSON.stringify({ message: "Valid recipient email is required." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const { token, expiresAt } = mintReplyToken({ to, name, scope, secret });
  const siteUrl = resolveSiteUrl(request);
  const replyUrl = `${siteUrl}/reply?token=${encodeURIComponent(token)}`;

  return new Response(
    JSON.stringify({
      token,
      replyUrl,
      expiresAt,
      store: getTokenStoreStats(),
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

/**
 * POST: Verify a 3-day token opened from email and shrink its TTL to 1 hour.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: "Invalid JSON payload." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const secret = resolveSigningSecret();
  const result = claimReplyToken(body?.token, secret);

  if (!result.valid) {
    const status = result.reason === "server_not_configured" ? 500 : 401;
    return new Response(
      JSON.stringify({
        message: REASON_MESSAGES[result.reason] || "Unauthorized reply token.",
        reason: result.reason,
      }),
      { status, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({
      token: result.activeToken,
      recipientEmail: result.data.to,
      recipientName: result.data.name,
      scope: result.data.scope,
      expiresAt: result.data.expiresAt,
      alreadyOpened: result.data.alreadyOpened,
      store: getTokenStoreStats(),
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

/**
 * DELETE: Consume and remove a reply token after EmailJS sends the reply.
 */
export async function DELETE(request) {
  const token = request.headers.get("x-reply-token") || "";
  const secret = resolveSigningSecret();
  const check = verifyReplyToken(token, secret);

  if (!check.valid) {
    const status = check.reason === "server_not_configured" ? 500 : 401;
    return new Response(
      JSON.stringify({
        message: REASON_MESSAGES[check.reason] || "Unauthorized reply token.",
        reason: check.reason,
      }),
      { status, headers: { "Content-Type": "application/json" } }
    );
  }

  consumeReplyToken(check.payload.jti);

  return new Response(
    JSON.stringify({
      message: "Token consumed.",
      store: getTokenStoreStats(),
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
