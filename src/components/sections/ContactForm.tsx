"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, CircleX, Info, LoaderCircle } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import {
  contactLimits,
  validateContact,
  type ContactErrors,
  type ContactPayload,
  type ContactResponse,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string; tone: "error" | "info" };

const empty: ContactPayload = { name: "", email: "", subject: "", message: "", company: "" };

export function ContactForm({ fallbackEmail }: { fallbackEmail?: string }) {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactErrors, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const update = (field: keyof ContactPayload, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (field in errors) setErrors(validateContact(next));
  };

  const blur = (field: keyof ContactErrors) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const all = validateContact(values);
    setErrors((e) => ({ ...e, [field]: all[field] }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length > 0) {
      const first = (["name", "email", "subject", "message"] as const).find((f) => found[f]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;

      if (data?.ok) {
        setStatus({ kind: "sent" });
        setValues(empty);
        setTouched({});
        return;
      }
      if (data && data.code === "invalid") {
        setErrors(data.errors);
        setStatus({ kind: "idle" });
        return;
      }
      if (data && data.code === "not_configured") {
        setStatus({
          kind: "error",
          tone: "info",
          message: fallbackEmail
            ? `The form isn't connected to an inbox yet, so your message wasn't sent. Please email me directly at ${fallbackEmail}.`
            : "The form isn't connected to an inbox yet, so your message wasn't sent. Please use one of the other contact options for now.",
        });
        return;
      }
      if (data && data.code === "rate_limited") {
        setStatus({
          kind: "error",
          tone: "info",
          message: "You've sent a few messages in a short time. Please wait a few minutes and try again.",
        });
        return;
      }
      throw new Error("send_failed");
    } catch {
      setStatus({
        kind: "error",
        tone: "error",
        message: fallbackEmail
          ? `Something went wrong and your message wasn't sent. Please try again, or email ${fallbackEmail}.`
          : "Something went wrong and your message wasn't sent. Please try again in a moment.",
      });
    }
  }

  const sending = status.kind === "sending";

  if (status.kind === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="flex h-full min-h-[24rem] flex-col items-start justify-center rounded-2xl border border-accent-ink/40 bg-bg-elevated p-8 md:p-10"
      >
        <CircleCheck size={32} className="text-accent-ink" aria-hidden="true" />
        <h3 className="mt-6 text-2xl font-medium tracking-tight">Message sent — thank you.</h3>
        <p className="mt-3 max-w-md leading-relaxed text-fg-muted">
          I&apos;ve received your message and will reply to the email address you provided.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-8 text-sm font-medium text-fg underline underline-offset-4 hover:text-accent-ink"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-describedby="contact-form-status"
      className="rounded-2xl border border-line bg-bg-elevated p-6 md:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="contact-name"
          label="Name"
          autoComplete="name"
          value={values.name}
          error={touched.name ? errors.name : undefined}
          maxLength={contactLimits.name}
          onChange={(v) => update("name", v)}
          onBlur={() => blur("name")}
        />
        <Field
          id="contact-email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          error={touched.email ? errors.email : undefined}
          maxLength={contactLimits.email}
          onChange={(v) => update("email", v)}
          onBlur={() => blur("email")}
        />
        <Field
          id="contact-subject"
          label="Subject"
          className="sm:col-span-2"
          value={values.subject}
          error={touched.subject ? errors.subject : undefined}
          maxLength={contactLimits.subject}
          onChange={(v) => update("subject", v)}
          onBlur={() => blur("subject")}
        />
        <Field
          id="contact-message"
          label="Message"
          multiline
          className="sm:col-span-2"
          value={values.message}
          error={touched.message ? errors.message : undefined}
          maxLength={contactLimits.message}
          onChange={(v) => update("message", v)}
          onBlur={() => blur("message")}
          hint={`${values.message.trim().length} / ${contactLimits.message}`}
        />
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-contrast transition-colors duration-300 hover:bg-fg hover:text-bg disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? (
            <>
              <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div id="contact-form-status" aria-live="polite" className="mt-5">
        <AnimatePresence>
          {status.kind === "error" ? (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(
                "flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed",
                status.tone === "error" ? "border-red-500/40 text-fg" : "border-line-strong text-fg",
              )}
            >
              {status.tone === "error" ? (
                <CircleX size={18} className="mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
              ) : (
                <Info size={18} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
              )}
              {status.message}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  className?: string;
  maxLength?: number;
  hint?: string;
}

function Field({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  type = "text",
  autoComplete,
  multiline,
  className,
  maxLength,
  hint,
}: FieldProps) {
  const errorId = useId();
  const inputClass = cn(
    "mt-2 w-full rounded-xl border bg-bg px-4 py-3.5 text-fg placeholder:text-fg-subtle transition-colors outline-none",
    "focus:border-accent-ink focus-visible:outline-none",
    error ? "border-red-500/60" : "border-line hover:border-line-strong",
  );
  const shared = {
    id,
    name: id.replace("contact-", ""),
    value,
    required: true,
    maxLength,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    onBlur,
  };

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {hint ? <span className="font-mono text-[0.68rem] text-fg-subtle">{hint}</span> : null}
      </div>
      {multiline ? (
        <textarea {...shared} rows={6} className={cn(inputClass, "resize-y")} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} className={inputClass} />
      )}
      {error ? (
        <p id={errorId} className="mt-2 text-sm text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
