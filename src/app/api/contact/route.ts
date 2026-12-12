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

/** Largest request body accepted. Generous for the field limits in lib/contact. */
const MAX_BODY_BYTES = 16 * 1024;

/**
 * Best-effort rate limit: per client IP, per server instance. Serverless
 * instances don't share memory, so this slows down casual abuse rather than
 * guaranteeing a global limit. Use a shared store (e.g. Upstash Redis) if the
 * form starts receiving real spam.
 */
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  if (recent.length >= RATE_LIMIT.max) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  // Keep memory bounded on a long-lived instance.
  if (hits.size > 5000) hits.clear();
  return false;
}

function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

/** Only accept posts from this site's own pages (blocks cross-site form abuse). */
function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host || new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

function json(body: ContactResponse, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Single-line field: drop control characters, including CR/LF. */
function oneLine(value: string) {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
}

/** Multi-line field: keep newlines and tabs, drop other control characters. */
function multiLine(value: string) {
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ ok: false, code: "bad_request" }, 403);

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json({ ok: false, code: "bad_request" }, 415);
  }

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return json({ ok: false, code: "bad_request" }, 413);

  let payload: Partial<ContactPayload>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json({ ok: false, code: "bad_request" }, 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json({ ok: false, code: "bad_request" }, 400);
    }
    payload = parsed as Partial<ContactPayload>;
  } catch {
    return json({ ok: false, code: "bad_request" }, 400);
  }

  // Bots fill hidden fields; pretend success without sending.
  if (payload.company) return json({ ok: true }, 200);

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, code: "invalid", errors }, 422);
  }

  if (rateLimited(clientIp(request))) {
    return json({ ok: false, code: "rate_limited" }, 429, { "Retry-After": "600" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return json({ ok: false, code: "not_configured" }, 503);
  }

  // validateContact has confirmed these are non-empty strings within limits.
  const name = oneLine(payload.name as string);
  const email = oneLine(payload.email as string);
  const subject = oneLine(payload.subject as string);
  const message = multiLine(payload.message as string);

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
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("Contact form: Resend responded with", res.status);
      return json({ ok: false, code: "send_failed" }, 502);
    }
    return json({ ok: true }, 200);
  } catch (error) {
    console.error("Contact form: delivery error", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, code: "send_failed" }, 502);
  }
}
