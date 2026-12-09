import { validateContact, type ContactPayload, type ContactResponse } from "@/lib/contact";

/**
 * Contact form endpoint.
 *
 * Messages are delivered through Resend (https://resend.com) when these
 * environment variables are set:
 *   RESEND_API_KEY     — API key
 *   CONTACT_TO_EMAIL   — inbox that receives messages
 *   CONTACT_FROM_EMAIL — optional verified sender, e.g. "Portfolio <hello@yourdomain.com>"
 *
 * Without them the endpoint replies `not_configured`, and the form tells the
 * visitor honestly that it can't send yet.
 */

function json(body: ContactResponse, status: number) {
  return Response.json(body, { status });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let payload: Partial<ContactPayload>;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, code: "bad_request" }, 400);
  }

  // Bots fill hidden fields; pretend success without sending.
  if (payload.company) return json({ ok: true }, 200);

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, code: "invalid", errors }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return json({ ok: false, code: "not_configured" }, 503);
  }

  const name = payload.name!.trim();
  const email = payload.email!.trim();
  const subject = payload.subject!.trim();
  const message = payload.message!.trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
        html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
      }),
    });

    if (!res.ok) {
      console.error("Contact form: Resend responded with", res.status);
      return json({ ok: false, code: "send_failed" }, 502);
    }
    return json({ ok: true }, 200);
  } catch (error) {
    console.error("Contact form: delivery error", error);
    return json({ ok: false, code: "send_failed" }, 502);
  }
}
