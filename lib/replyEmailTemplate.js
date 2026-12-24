import { SITE } from "./data";

export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeUrl(raw = "") {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  if (/^(https?:\/\/|mailto:)/i.test(trimmed)) return trimmed;
  return "";
}

function formatParagraphsHtml(text = "") {
  const normalized = String(text || "").replace(/\r\n/g, "\n").trim();
  if (!normalized) {
    return `<p style="margin:0;color:#8a8070;font-style:italic;">Your reply message will appear here as you type...</p>`;
  }

  return normalized
    .split(/\n{2,}/)
    .map(
      (block) =>
        `<p style="margin:0 0 14px 0;font-size:15px;line-height:1.72;color:#221f1c;">${escapeHtml(
          block.trim()
        ).replaceAll("\n", "<br />")}</p>`
    )
    .join("");
}

function formatNextStepsHtml(nextSteps = "") {
  const lines = String(nextSteps || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);

  if (!lines.length) return "";

  const items = lines
    .map(
      (line) => `
      <tr>
        <td style="width:18px;vertical-align:top;padding:3px 0;color:#b9382c;font-family:Georgia,serif;font-size:14px;line-height:1.5;">&#9670;</td>
        <td style="vertical-align:top;padding:3px 0;font-size:14px;line-height:1.55;color:#2c2723;">${escapeHtml(
          line
        )}</td>
      </tr>`
    )
    .join("");

  return `
    <tr>
      <td class="email-pad" style="padding:4px 32px 22px 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#faf5ea;border:1px solid #e4d8c3;border-left:3px solid #b9382c;">
          <tr>
            <td style="padding:16px 20px;">
              <div style="font-family:'Courier New',monospace;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.14em;color:#962b21;margin-bottom:8px;">
                Proposed Next Steps &middot; 次の一歩
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${items}
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>`;
}

export function buildReplyEmailHtml({
  recipientName = "",
  scope = "",
  subject = "",
  greeting = "",
  body = "",
  nextSteps = "",
  signoff = "Warm regards,",
  ctaLabel = "",
  ctaUrl = "",
  sentAt = "",
}) {
  const safeName = escapeHtml(recipientName || "there");
  const safeScope = escapeHtml(scope || "Portfolio Correspondence");
  const safeSubject = escapeHtml(subject || "Re: Your Portfolio Inquiry");
  const safeGreeting = escapeHtml(
    greeting || `Hi ${recipientName || "there"},`
  );
  const safeSignoff = escapeHtml(signoff || "Warm regards,");
  const safeTime = escapeHtml(
    sentAt ||
      new Date().toLocaleString("en-US", {
        timeZone: "Asia/Ho_Chi_Minh",
        dateStyle: "medium",
        timeStyle: "short",
      })
  );
  const safeCtaUrl = sanitizeUrl(ctaUrl);
  const safeCtaLabel = escapeHtml(ctaLabel || "");

  const ctaSection =
    safeCtaUrl && safeCtaLabel
      ? `
    <tr>
      <td class="email-pad" style="padding:0 32px 26px 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td style="background-color:#b9382c;border:1px solid #962b21;">
              <a href="${escapeHtml(
                safeCtaUrl
              )}" class="cta-btn" style="display:inline-block;padding:12px 24px;font-family:'Courier New',monospace;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fffdf7;text-decoration:none;">
                ${safeCtaLabel} &rarr;
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>`
      : "";

  const githubUrl =
    SITE.socials.find((s) => s.id === "github")?.href ||
    "https://github.com/pauletop";
  const linkedinUrl =
    SITE.socials.find((s) => s.id === "linkedin")?.href ||
    "https://www.linkedin.com/in/nmphu/";
  const mleUrl = SITE.mlePortfolioUrl || "https://nmphux.github.io/nmphux/";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light" />
    <meta name="supported-color-schemes" content="light" />
    <title>${safeSubject}</title>
    <style>
      @media only screen and (max-width: 600px) {
        .email-outer { padding: 14px 8px !important; }
        .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
        .cta-btn { display: block !important; text-align: center !important; }
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background-color:#f4eee1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1c1917;line-height:1.6;-webkit-font-smoothing:antialiased;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
      Reply from Paul Nguyen regarding ${safeScope}
      &zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="email-outer" style="background-color:#f4eee1;padding:30px 14px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#fffdf7;border:1px solid #d9cbb2;">
            <!-- Dual ink & vermilion top rule -->
            <tr>
              <td style="height:4px;background-color:#b9382c;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="height:1px;background-color:#2c2723;font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Header with Hanko seal -->
            <tr>
              <td class="email-pad" style="padding:24px 32px 18px 32px;border-bottom:1px solid #e7dcc8;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="vertical-align:middle;">
                      <span style="display:inline-block;width:32px;height:32px;line-height:30px;border:2px solid #b9382c;text-align:center;font-family:Georgia,serif;font-size:15px;font-weight:700;color:#b9382c;vertical-align:middle;">${escapeHtml(
                        SITE.sealChar
                      )}</span>
                      <span style="font-family:Georgia,serif;font-size:21px;font-weight:700;color:#1c1917;margin-left:10px;vertical-align:middle;">${escapeHtml(
                        SITE.brand
                      )}<span style="color:#b9382c;">.</span></span>
                    </td>
                    <td align="right" style="vertical-align:middle;">
                      <span style="display:inline-block;padding:4px 10px;border:1px solid #d9cbb2;background-color:#faf5ea;font-family:'Courier New',monospace;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#6e655a;">
                        返書 &middot; Reply
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Scope & Date Strip -->
            <tr>
              <td class="email-pad" style="padding:18px 32px 6px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="font-family:'Courier New',monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#962b21;">
                      Re: ${safeScope}
                    </td>
                    <td align="right" style="font-family:'Courier New',monospace;font-size:11px;color:#78716c;">
                      ${safeTime} (GMT+7)
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Divider motif -->
            <tr>
              <td class="email-pad" style="padding:6px 32px 18px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="height:1px;background-color:#e7dcc8;font-size:0;line-height:0;">&nbsp;</td>
                    <td style="width:28px;text-align:center;color:#b9382c;font-size:11px;line-height:1;">&#10022;</td>
                    <td style="height:1px;background-color:#e7dcc8;font-size:0;line-height:0;">&nbsp;</td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Greeting & Letter Body -->
            <tr>
              <td class="email-pad" style="padding:0 32px 18px 32px;">
                <h1 style="margin:0 0 14px 0;font-family:Georgia,serif;font-size:21px;font-weight:700;color:#1c1917;line-height:1.3;">
                  ${safeGreeting}
                </h1>
                ${formatParagraphsHtml(body)}
              </td>
            </tr>

            ${formatNextStepsHtml(nextSteps)}
            ${ctaSection}

            <!-- Signature Block -->
            <tr>
              <td class="email-pad" style="padding:18px 32px 24px 32px;border-top:1px solid #e7dcc8;">
                <div style="font-family:Georgia,serif;font-size:14px;color:#575049;margin-bottom:12px;">
                  ${safeSignoff}
                </div>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="vertical-align:top;padding-right:14px;border-right:2px solid #b9382c;">
                      <div style="font-family:Georgia,serif;font-size:17px;font-weight:700;color:#1c1917;line-height:1.2;">
                        ${escapeHtml(SITE.fullName)}
                      </div>
                      <div style="font-family:'Courier New',monospace;font-size:11px;color:#78716c;margin-top:4px;letter-spacing:0.04em;">
                        ${escapeHtml(SITE.roleTag)}
                      </div>
                    </td>
                    <td style="vertical-align:top;padding-left:14px;font-size:12px;line-height:1.65;color:#575049;">
                      <div><a href="mailto:${escapeHtml(
                        SITE.email
                      )}" style="color:#962b21;text-decoration:none;font-weight:600;">${escapeHtml(
                        SITE.email
                      )}</a></div>
                      <div>${escapeHtml(SITE.shortLocation)}</div>
                      <div style="margin-top:2px;">
                        <a href="${escapeHtml(
                          githubUrl
                        )}" style="color:#2c2723;text-decoration:none;border-bottom:1px solid #c9bba4;">GitHub</a>
                        &nbsp;&middot;&nbsp;
                        <a href="${escapeHtml(
                          linkedinUrl
                        )}" style="color:#2c2723;text-decoration:none;border-bottom:1px solid #c9bba4;">LinkedIn</a>
                        &nbsp;&middot;&nbsp;
                        <a href="${escapeHtml(
                          mleUrl
                        )}" style="color:#2c2723;text-decoration:none;border-bottom:1px solid #c9bba4;">MLE Profile</a>
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td class="email-pad" style="padding:14px 32px;background-color:#faf5ea;border-top:1px solid #e7dcc8;font-family:'Courier New',monospace;font-size:11px;color:#78716c;text-align:center;letter-spacing:0.04em;">
                Paul. Studio &middot; Crafted with quiet clarity for ${safeName}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildReplyEmailText({
  recipientName = "",
  scope = "",
  greeting = "",
  body = "",
  nextSteps = "",
  signoff = "Warm regards,",
}) {
  const lines = [
    scope ? `Re: ${scope}` : "Portfolio Reply",
    "",
    greeting || `Hi ${recipientName || "there"},`,
    "",
    String(body || "").trim(),
  ];

  const steps = String(nextSteps || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);

  if (steps.length) {
    lines.push("", "Proposed Next Steps:");
    steps.forEach((step) => lines.push(`- ${step}`));
  }

  lines.push(
    "",
    signoff || "Warm regards,",
    SITE.fullName,
    SITE.roleTag,
    SITE.email,
    SITE.shortLocation
  );

  return lines.join("\n");
}
