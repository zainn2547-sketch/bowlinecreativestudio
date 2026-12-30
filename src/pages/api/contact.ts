import type { APIRoute } from "astro";

export const prerender = false;

interface SendEmailPayload {
  to: string | string[];
  from: string | { email: string; name?: string };
  replyTo?: string | { email: string; name?: string };
  subject: string;
  text: string;
  html?: string;
}

interface CloudflareEmailBinding {
  send(message: SendEmailPayload): Promise<{ messageId?: string }>;
}

interface ContactPayload {
  name?: string;
  business?: string;
  email?: string;
  phone?: string;
  service?: string;
  notes?: string;
  industry?: string;
  website?: string; // honeypot
}

const RECIPIENT = "zainn2547@gmail.com";
const SENDER = { email: "hello@bowlinecreative.ca", name: "Bowline Creative Studio" };

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

const escapeHtml = (str: string) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const POST: APIRoute = async ({ request, locals }) => {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }

  // Silently accept spam bots that fill the hidden honeypot field
  if (body.website && body.website.trim().length > 0) {
    return json({ ok: true });
  }

  const name = (body.name || "").trim().slice(0, 140);
  const business = (body.business || "").trim().slice(0, 160);
  const email = (body.email || "").trim().slice(0, 180);
  const phone = (body.phone || "").trim().slice(0, 60);
  const service = (body.service || "").trim().slice(0, 120);
  const notes = (body.notes || "").trim().slice(0, 4000);
  const industry = (body.industry || "").trim().slice(0, 80);

  if (!name || !business || !email || !service) {
    return json({ ok: false, error: "Please fill out all required fields." }, 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "Please enter a valid email address." }, 400);
  }

  const runtimeEnv = (locals as { runtime?: { env?: { EMAIL?: CloudflareEmailBinding } } })
    .runtime?.env;
  const emailBinding = runtimeEnv?.EMAIL;

  if (!emailBinding) {
    console.error(JSON.stringify({ event: "contact_email_error", message: "EMAIL binding missing" }));
    return json(
      { ok: false, error: "Email service is not configured yet. Please email hello@bowlinecreative.ca directly." },
      503
    );
  }

  const subject = `New Project Inquiry: ${name} (${business})`;
  const text = [
    "New project inquiry from bowlinecreative.ca",
    "",
    `Name: ${name}`,
    `Business: ${business}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : "",
    industry ? `Industry: ${industry}` : "",
    `Looking for: ${service}`,
    notes ? `\nProject notes:\n${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; color: #0f202e; line-height: 1.6;">
      <h2 style="margin: 0 0 16px; color: #003155;">New Project Inquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr><td style="padding: 6px 0; color: #465b6c; width: 130px;"><strong>Name</strong></td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #465b6c;"><strong>Business</strong></td><td style="padding: 6px 0;">${escapeHtml(business)}</td></tr>
        <tr><td style="padding: 6px 0; color: #465b6c;"><strong>Email</strong></td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #003155;">${escapeHtml(email)}</a></td></tr>
        ${phone ? `<tr><td style="padding: 6px 0; color: #465b6c;"><strong>Phone</strong></td><td style="padding: 6px 0;">${escapeHtml(phone)}</td></tr>` : ""}
        ${industry ? `<tr><td style="padding: 6px 0; color: #465b6c;"><strong>Industry</strong></td><td style="padding: 6px 0;">${escapeHtml(industry)}</td></tr>` : ""}
        <tr><td style="padding: 6px 0; color: #465b6c;"><strong>Looking for</strong></td><td style="padding: 6px 0;">${escapeHtml(service)}</td></tr>
      </table>
      ${notes ? `<div style="padding: 14px 16px; background: #f5f7f9; border-left: 3px solid #cd8f00; white-space: pre-wrap;">${escapeHtml(notes)}</div>` : ""}
      <p style="margin-top: 18px; font-size: 13px; color: #465b6c;">Reply directly to this email to respond to ${escapeHtml(name)}.</p>
    </div>
  `;

  try {
    await emailBinding.send({
      to: RECIPIENT,
      from: SENDER,
      replyTo: { email, name },
      subject,
      text,
      html,
    });
    return json({ ok: true });
  } catch (err) {
    console.error(JSON.stringify({ event: "contact_email_error", message: String(err) }));
    return json(
      { ok: false, error: "Could not send your message right now. Please email hello@bowlinecreative.ca directly." },
      500
    );
  }
};
