import nodemailer from "nodemailer";
import {
  buildReplyEmailHtml,
  buildReplyEmailText,
  escapeHtml,
} from "@/lib/replyEmailTemplate";
import {
  consumeReplyToken,
  mintReplyToken,
  resolveSigningSecret,
  verifyReplyToken,
} from "@/lib/replyToken";

const EMAIL_REGEX = /^[^\s@]+\@[^\s@]+\.[^\s@]+$/;

const TOKEN_ERROR_MESSAGES = {
  server_not_configured: "REPLY_SECRET is not configured on the server.",
  missing:
    "Missing reply token. Open this page from the Reply button in your inquiry email.",
  malformed: "Invalid reply token format.",
  invalid_signature: "Reply token signature is invalid.",
  expired:
    "This reply link has expired (3 days after arrival, or 1 hour after first open).",
  used: "This reply link has already been used.",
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

function buildEmailHtml(
  { title, name, email, phone, choice, time, message },
  replyHref = ""
) {
  const safeTitle = escapeHtml(title || "New portfolio inquiry");
  const safeName = escapeHtml(name || "Unknown sender");
  const safeEmail = escapeHtml(email || "");
  const safePhone = escapeHtml(phone || "Not provided");
  const safeChoice = escapeHtml(choice || "General inquiry");
  const safeTime = escapeHtml(
    time ||
      new Date().toLocaleString("en-US", {
        timeZone: "Asia/Ho_Chi_Minh",
        dateStyle: "medium",
        timeStyle: "short",
      })
  );
  const safeMessage = escapeHtml(message || "").replaceAll("\n", "<br />");
  const replySubject = encodeURIComponent(
    `Re: ${choice || "Portfolio Inquiry"} - Portfolio Inquiry`
  );
  const finalReplyHref =
    replyHref || `mailto:${email || ""}?subject=${replySubject}`;
  const replyHint = replyHref
    ? "Link valid for 3 days (drops to 1 hour once opened) &middot; single-use"
    : "Add REPLY_SECRET to enable one-click Washi reply links";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light" />
    <meta name="supported-color-schemes" content="light" />
    <title>${safeTitle}</title>
    <style>
      @media only screen and (max-width: 600px) {
        .email-outer { padding: 16px 10px !important; }
        .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
        .meta-label { display: block !important; width: 100% !important; padding-bottom: 2px !important; border-bottom: none !important; }
        .meta-value { display: block !important; width: 100% !important; padding-top: 2px !important; }
        .cta-btn { display: block !important; text-align: center !important; }
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background-color:#f4eee1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1c1917;line-height:1.6;-webkit-font-smoothing:antialiased;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
      New brief from ${safeName} (${safeChoice}) — ${safeEmail}
      &zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="email-outer" style="background-color:#f4eee1;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#fffdf7;border:1px solid #e5dccb;border-radius:16px;overflow:hidden;">
            <tr><td style="height:4px;background-color:#b9382c;font-size:0;line-height:0;">&nbsp;</td></tr>
            <tr>
              <td class="email-pad" style="padding:24px 32px 18px 32px;border-bottom:1px solid #ece4d5;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="vertical-align:middle;">
                      <span style="display:inline-block;width:32px;height:32px;line-height:32px;border:2px solid #b9382c;border-radius:4px;text-align:center;font-family:Georgia,serif;font-size:15px;font-weight:700;color:#b9382c;vertical-align:middle;">富</span>
                      <span style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#1c1917;margin-left:10px;vertical-align:middle;">Paul<span style="color:#b9382c;">.</span></span>
                    </td>
                    <td align="right" style="vertical-align:middle;">
                      <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#eaf2ee;color:#285c47;font-family:'Courier New',monospace;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;">New Lead</span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:26px 32px 14px 32px;">
                <h1 style="margin:0 0 10px 0;font-family:Georgia,serif;font-size:24px;font-weight:700;color:#1c1917;line-height:1.25;">New brief from ${safeName}</h1>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="padding-right:10px;vertical-align:middle;">
                      <span style="display:inline-block;padding:4px 12px;border-radius:999px;background-color:#f6e7e5;color:#962b21;font-size:12px;font-weight:600;">${safeChoice}</span>
                    </td>
                    <td style="font-family:'Courier New',monospace;font-size:11px;color:#78716c;vertical-align:middle;">${safeTime} (GMT+7)</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:10px 32px 20px 32px;">
                <div style="font-family:'Courier New',monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#78716c;margin-bottom:8px;">Contact Details</div>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#faf6ec;border:1px solid #e8dfd0;border-radius:12px;border-collapse:separate;border-spacing:0;">
                  <tr>
                    <td class="meta-label" style="width:116px;padding:11px 16px;font-family:'Courier New',monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#78716c;border-bottom:1px solid #ece4d5;vertical-align:top;">Sender</td>
                    <td class="meta-value" style="padding:11px 16px;font-size:14px;font-weight:600;color:#1c1917;border-bottom:1px solid #ece4d5;word-break:break-word;">${safeName}</td>
                  </tr>
                  <tr>
                    <td class="meta-label" style="width:116px;padding:11px 16px;font-family:'Courier New',monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#78716c;border-bottom:1px solid #ece4d5;vertical-align:top;">Email</td>
                    <td class="meta-value" style="padding:11px 16px;font-size:14px;border-bottom:1px solid #ece4d5;word-break:break-word;"><a href="mailto:${safeEmail}" style="color:#b9382c;text-decoration:none;font-weight:500;">${safeEmail}</a></td>
                  </tr>
                  <tr>
                    <td class="meta-label" style="width:116px;padding:11px 16px;font-family:'Courier New',monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#78716c;vertical-align:top;">Phone / Zalo</td>
                    <td class="meta-value" style="padding:11px 16px;font-size:14px;color:#1c1917;word-break:break-word;">${safePhone}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:2px 32px 24px 32px;">
                <div style="font-family:'Courier New',monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#78716c;margin-bottom:8px;">Project Brief</div>
                <div style="padding:18px 20px;background-color:#ffffff;border:1px solid #e8dfd0;border-left:4px solid #b9382c;border-radius:8px;font-size:15px;line-height:1.65;color:#1c1917;word-break:break-word;">${safeMessage}</div>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:0 32px 28px 32px;">
                <a href="${escapeHtml(finalReplyHref)}" class="cta-btn" style="display:inline-block;padding:12px 24px;background-color:#b9382c;color:#fffdf7;font-size:14px;font-weight:600;text-decoration:none;">Reply to ${safeName} &rarr;</a>
                <div style="margin-top:8px;font-size:12px;color:#78716c;">${replyHint} &middot; or <a href="mailto:${safeEmail}?subject=${replySubject}" style="color:#962b21;text-decoration:underline;">open plain mailto</a></div>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:16px 32px;background-color:#faf6ec;border-top:1px solid #ece4d5;font-size:12px;color:#78716c;text-align:center;">
                Sent via your portfolio contact form &middot; Target reply: within 24 hours (GMT+7)
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildEmailText({ name, email, phone, choice, time, message }) {
  return [
    `New brief from ${name || "Unknown sender"}`,
    `Scope: ${choice || "General inquiry"}`,
    `Received: ${time || ""} (GMT+7)`,
    `Email: ${email || ""}`,
    `Phone / Zalo: ${phone || "Not provided"}`,
    "",
    "Project Brief:",
    message || "",
  ].join("\n");
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: "Invalid JSON payload" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return new Response(
      JSON.stringify({
        message: "EMAIL_USER or EMAIL_PASS is not configured on the server.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // Internal reply mode (protected strictly by single-use HMAC reply token)
  if (body.kind === "reply") {
    const providedToken =
      request.headers.get("x-reply-token") || body.token || "";
    const tokenCheck = verifyReplyToken(providedToken, resolveSigningSecret());

    if (!tokenCheck.valid) {
      const status = tokenCheck.reason === "server_not_configured" ? 500 : 401;
      return new Response(
        JSON.stringify({
          message:
            TOKEN_ERROR_MESSAGES[tokenCheck.reason] ||
            "Unauthorized reply token.",
          reason: tokenCheck.reason,
        }),
        { status, headers: { "Content-Type": "application/json" } }
      );
    }

    const to = String(body.to || tokenCheck.payload.to || "").trim();
    const subject = String(body.subject || "").trim();
    const messageBody = String(body.body || "").trim();

    if (!EMAIL_REGEX.test(to)) {
      return new Response(
        JSON.stringify({ message: "Please provide a valid recipient email." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    if (!subject || !messageBody) {
      return new Response(
        JSON.stringify({ message: "Subject and message body are required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const replyData = {
      recipientName: String(
        body.recipientName || tokenCheck.payload.name || ""
      ).trim(),
      scope: String(body.scope || tokenCheck.payload.scope || "").trim(),
      subject,
      greeting: String(body.greeting || "").trim(),
      body: messageBody,
      nextSteps: String(body.nextSteps || "").trim(),
      signoff: String(body.signoff || "Warm regards,").trim(),
      ctaLabel: String(body.ctaLabel || "").trim(),
      ctaUrl: String(body.ctaUrl || "").trim(),
      sentAt: new Date().toLocaleString("en-US", {
        timeZone: "Asia/Ho_Chi_Minh",
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    try {
      const result = await transporter.sendMail({
        from: `"Paul Nguyen" <${process.env.EMAIL_USER}>`,
        to,
        replyTo: process.env.EMAIL_CC || process.env.EMAIL_USER,
        cc:
          body.sendCopy && process.env.EMAIL_CC
            ? process.env.EMAIL_CC
            : undefined,
        subject,
        text: buildReplyEmailText(replyData),
        html: buildReplyEmailHtml(replyData),
      });

      // Immediately consume & remove the token from the Map so it is single-use
      consumeReplyToken(tokenCheck.payload.jti);

      return new Response(
        JSON.stringify({ message: "Reply sent successfully!", result }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } catch (error) {
      console.error("Reply send error:", error);
      return new Response(
        JSON.stringify({
          message: "Error sending reply email",
          error: error.message,
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  // Default incoming inquiry mode — mint a 3-day token ONLY into the owner's email
  const { title, name, email, phone, choice, time, message } = body;
  const senderEmail = String(email || "").trim();
  if (!EMAIL_REGEX.test(senderEmail) || !String(message || "").trim()) {
    return new Response(
      JSON.stringify({ message: "Valid email and message are required." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const siteUrl = resolveSiteUrl(request);
  let replyHref = "";
  const signingSecret = resolveSigningSecret();
  if (siteUrl && signingSecret) {
    const { token } = mintReplyToken({
      to: senderEmail,
      name: String(name || "").trim(),
      scope: String(choice || "General inquiry").trim(),
      secret: signingSecret,
    });
    replyHref = `${siteUrl}/reply?token=${encodeURIComponent(token)}`;
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      replyTo: senderEmail,
      to: process.env.EMAIL_USER,
      cc: process.env.EMAIL_CC,
      subject: `[Portfolio] ${choice || "Inquiry"} — ${name || "New sender"}`,
      text: buildEmailText({
        name,
        email: senderEmail,
        phone,
        choice,
        time,
        message,
      }),
      html: buildEmailHtml(
        { title, name, email: senderEmail, phone, choice, time, message },
        replyHref
      ),
    });

    // Never return the minted reply token to the public contact form caller
    return new Response(
      JSON.stringify({ message: "Email sent successfully!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Email send error:", error);
    return new Response(
      JSON.stringify({
        message: "Error sending email",
        error: error.message,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
