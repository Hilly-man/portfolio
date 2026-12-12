/** Shared contact-form validation, used by the client form and the API route. */

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot — must stay empty. */
  company?: string;
}

export type ContactErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export const contactLimits = {
  name: 100,
  email: 200,
  subject: 150,
  message: 5000,
  messageMin: 20,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Trimmed string value, or "" for anything that isn't a string (e.g. tampered JSON). */
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export function validateContact(input: Partial<ContactPayload>): ContactErrors {
  const errors: ContactErrors = {};
  const name = text(input.name);
  const email = text(input.email);
  const subject = text(input.subject);
  const message = text(input.message);

  if (!name) errors.name = "Please tell me your name.";
  else if (name.length > contactLimits.name) errors.name = "That name is a little long.";

  if (!email) errors.email = "An email address is needed so I can reply.";
  else if (!EMAIL_RE.test(email) || email.length > contactLimits.email)
    errors.email = "That email address doesn't look quite right.";

  if (!subject) errors.subject = "Add a short subject.";
  else if (subject.length > contactLimits.subject) errors.subject = "Please shorten the subject.";

  if (!message) errors.message = "Write a message.";
  else if (message.length < contactLimits.messageMin)
    errors.message = `A little more detail, please (at least ${contactLimits.messageMin} characters).`;
  else if (message.length > contactLimits.message)
    errors.message = `Please keep it under ${contactLimits.message} characters.`;

  return errors;
}

export type ContactResponse =
  | { ok: true }
  | { ok: false; code: "invalid"; errors: ContactErrors }
  | { ok: false; code: "not_configured" | "send_failed" | "bad_request" | "rate_limited" };
