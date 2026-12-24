import { claimReplyToken, getTokenStoreStats } from "@/lib/replyToken";

const REASON_MESSAGES = {
  server_not_configured: "REPLY_SECRET is not configured on the server.",
  missing: "Missing reply token. Open this page from the Reply button in your inquiry email.",
  malformed: "Invalid reply link format.",
  invalid_signature: "Reply link signature is invalid.",
  expired: "This reply link has expired (links expire 3 days after arrival, or 1 hour after first open).",
  used: "This reply link was already used to send a response.",
};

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

  const secret = process.env.REPLY_SECRET;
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
