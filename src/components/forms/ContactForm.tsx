"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "@/components/icons";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "sending" | "success";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_VALUES: FormValues = { name: "", email: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please tell us your name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "A few more details, please — at least 10 characters.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function updateField(field: keyof FormValues, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    setStatus("sending");
    // Demo only: simulate a request so the loading and success states are visible.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
  }

  function resetForm() {
    setValues(EMPTY_VALUES);
    setErrors({});
    setStatus("idle");
  }

  if (status === "success") {
    const firstName = values.name.trim().split(/\s+/)[0];

    return (
      <div
        role="status"
        className="flex min-h-[440px] flex-col items-center justify-center py-8 text-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-ink">
          <Check className="h-8 w-8" />
        </span>
        <h3 className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em]">
          Message received.
        </h3>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
          Thanks{firstName ? `, ${firstName}` : ""}. We’ll get back to you at{" "}
          <span className="text-ink">{values.email}</span> within two working days.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="group mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium transition-colors duration-300 hover:border-ink/40 hover:bg-surface"
        >
          Send another message
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
          Project enquiry
        </p>
        <p className="text-[10px] text-muted">
          <span aria-hidden="true">*</span> Required
        </p>
      </div>

      <div>
        <label
          htmlFor="name"
          className="block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
        >
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          ref={nameRef}
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Ada Lovelace"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="field mt-1"
        />
        {errors.name ? (
          <p id="name-error" className="mt-1.5 text-xs text-danger">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
        >
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="ada@company.com"
          value={values.email}
          onChange={(event) => updateField("email", event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="field mt-1"
        />
        {errors.email ? (
          <p id="email-error" className="mt-1.5 text-xs text-danger">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label
            htmlFor="message"
            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <span className="text-[10px] tabular-nums text-muted">{values.message.length}/1000</span>
        </div>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          rows={5}
          required
          maxLength={1000}
          placeholder="What are you building? Timeline, budget, dreams — all welcome."
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="field mt-1 resize-none"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-ink disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                aria-hidden="true"
              />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
          This demo validates in the browser only — no data is sent or stored.
        </p>
      </div>
    </form>
  );
}
