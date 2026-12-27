const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character]);
}

function cleanString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function contactError(message: string, status: number) {
  return Response.json({ ok: false, error: message }, { status });
}

type ContactPayload = {
  name: string;
  email: string;
  organisation: string;
  message: string;
  website: string;
};

function parsePayload(body: unknown): ContactPayload | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  const data = body as Record<string, unknown>;

  return {
    name: cleanString(data.name),
    email: cleanString(data.email),
    organisation: cleanString(data.organisation),
    message: cleanString(data.message),
    website: cleanString(data.website),
  };
}

function validatePayload(payload: ContactPayload) {
  const errors: Record<string, string> = {};

  if (payload.name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (payload.name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (
    !payload.email ||
    payload.email.length > 254 ||
    !EMAIL_PATTERN.test(payload.email)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (payload.organisation.length > 120) {
    errors.organisation = "Organisation must be 120 characters or fewer.";
  }

  if (payload.message.length < 10) {
    errors.message = "Please tell us a little more (at least 10 characters).";
  } else if (payload.message.length > 5000) {
    errors.message = "Message must be 5,000 characters or fewer.";
  }

  return errors;
}

function buildEmail(payload: ContactPayload, sentAt: string) {
  const subject = `Website enquiry from ${payload.name.replace(/[\r\n]+/g, " ")}`;
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeOrganisation = escapeHtml(payload.organisation);
  const safeMessage = escapeHtml(payload.message).replace(/\r?\n/g, "<br>");

  const organisationRow = payload.organisation
    ? `<tr><td style="padding:4px 12px 4px 0;color:#526570">Organisation</td><td style="padding:4px 0">${safeOrganisation}</td></tr>`
    : "";

  const html = [
    '<div style="max-width:640px;font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#0b1f2c">',
    '<p style="margin:0 0 12px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#176e64">CCC AI Solutions — website enquiry</p>',
    `<h1 style="margin:0 0 20px;font-size:24px;font-weight:600">New enquiry from ${safeName}</h1>`,
    '<table style="border-collapse:collapse;margin:0 0 20px;font-size:15px">',
    `<tr><td style="padding:4px 12px 4px 0;color:#526570">Name</td><td style="padding:4px 0">${safeName}</td></tr>`,
    `<tr><td style="padding:4px 12px 4px 0;color:#526570">Email</td><td style="padding:4px 0"><a href="mailto:${safeEmail}" style="color:#176e64">${safeEmail}</a></td></tr>`,
    organisationRow,
    "</table>",
    '<p style="margin:0 0 8px;font-weight:600">Message</p>',
    `<div style="border-left:3px solid #176e64;padding-left:16px;white-space:normal">${safeMessage}</div>`,
    `<p style="margin:24px 0 0;font-size:12px;color:#526570">Sent from the CCC AI Solutions website · ${escapeHtml(sentAt)}</p>`,
    "</div>",
  ].join("");

  const text = [
    "CCC AI Solutions — website enquiry",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.organisation ? `Organisation: ${payload.organisation}` : null,
    "",
    payload.message,
    "",
    `Sent: ${sentAt}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return { subject, html, text };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const contentLength = Number(request.headers.get("content-length") ?? "0");

  if (!contentType.toLowerCase().includes("application/json")) {
    return contactError("Invalid request format.", 415);
  }

  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return contactError("Your message is too large to send.", 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return contactError("Invalid request format.", 400);
  }

  const payload = parsePayload(body);
  if (!payload) {
    return contactError("Invalid request format.", 400);
  }

  // Honeypot: accept silently so basic bots do not learn that they were caught.
  if (payload.website) {
    return Response.json({ ok: true });
  }

  const errors = validatePayload(payload);
  if (Object.keys(errors).length > 0) {
    return Response.json(
      {
        ok: false,
        error: Object.values(errors)[0],
        fields: errors,
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "CCC AI Solutions <onboarding@resend.dev>";
  const apiUrl =
    process.env.RESEND_API_URL?.trim() || "https://api.resend.com/emails";

  if (!apiKey || !to) {
    console.error(
      "[contact] Email is not configured. Set RESEND_API_KEY and CONTACT_TO_EMAIL.",
    );
    return contactError(
      "Email sending is not configured yet. Please try again soon.",
      503,
    );
  }

  const sentAt = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date());
  const { subject, html, text } = buildEmail(payload, sentAt);

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject,
        html,
        text,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });

    if (!response.ok) {
      const details = await response.text().catch(() => "");
      console.error(
        `[contact] Email provider returned ${response.status}: ${details.slice(0, 300)}`,
      );
      return contactError(
        "We couldn't send your message just now. Please try again shortly.",
        502,
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("[contact] Failed to send email.", error);
    return contactError(
      "We couldn't send your message just now. Please try again shortly.",
      502,
    );
  }
}
