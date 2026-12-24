import nodemailer from "nodemailer";

const mode = "node"; // Only used if a client explicitly POSTs to /api/sendEmail

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml({ title, name, email, phone, choice, time, message }) {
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
                <a href="mailto:${safeEmail}?subject=${replySubject}" class="cta-btn" style="display:inline-block;padding:12px 24px;background-color:#b9382c;color:#fffdf7;font-size:14px;font-weight:600;text-decoration:none;border-radius:999px;">Reply to ${safeName} &rarr;</a>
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
  if (mode !== "node") {
    return new Response(
      JSON.stringify({ message: "Server email mode is disabled." }),
      { status: 501, headers: { "Content-Type": "application/json" } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: "Invalid JSON payload" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { title, name, email, phone, choice, time, message } = body;

  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    const result = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      replyTo: email,
      to: process.env.EMAIL_USER,
      cc: process.env.EMAIL_CC,
      subject: `[Portfolio] ${choice || "Inquiry"} — ${name || "New sender"}`,
      text: buildEmailText({ name, email, phone, choice, time, message }),
      html: buildEmailHtml({ title, name, email, phone, choice, time, message }),
    });

    return new Response(
      JSON.stringify({ message: "Email sent successfully!", result }),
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
