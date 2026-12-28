"use client";

import { useState, type FormEvent } from "react";
import {
  ChevronDown,
  CircleCheck,
  CircleX,
  LoaderCircle,
  ShieldCheck,
  Send,
} from "lucide-react";

import { siteConfig } from "@/content/site";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15";

const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
const endpoint = apiBase ? `${apiBase}/api/contact` : "/api/contact";

function validate(values: {
  name: string;
  email: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.message.trim().length < 20) {
    errors.message = "Please add at least 20 characters about the project.";
  }

  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const [inquiryType, setInquiryType] = useState("");
  const isJobInquiry = inquiryType === "Remote full-time or contract role";

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      service: String(formData.get("service") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      message: String(formData.get("message") ?? ""),
      company: String(formData.get("company") ?? ""),
      source: "portfolio",
    };

    const nextErrors = validate(payload);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setServerMessage("");
    setStatus("submitting");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
      };

      if (!response.ok) {
        throw new Error(
          data.message ??
            "The message could not be sent right now. Please email me directly.",
        );
      }

      form.reset();
      setMessageLength(0);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof DOMException && error.name === "AbortError"
          ? "The request timed out. Please try again or email me directly."
          : error instanceof Error
            ? error.message
            : "Something went wrong. Please email me directly.",
      );
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === "success") {
    return (
      <div
        className="card-surface flex min-h-[420px] flex-col items-center justify-center p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CircleCheck className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold tracking-[-0.02em]">
          Message sent.
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          Thanks for reaching out. I read every message myself and reply within
          24 hours, usually much sooner.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-outline mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-surface p-6 sm:p-8"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">
            Name <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={() => clearError("name")}
            className={`${inputClass} mt-2`}
            placeholder="Your name"
          />
          {errors.name ? (
            <p id="name-error" role="alert" className="mt-1.5 text-xs text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={160}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={() => clearError("email")}
            className={`${inputClass} mt-2`}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id="email-error" role="alert" className="mt-1.5 text-xs text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className={isJobInquiry ? "sm:col-span-2" : undefined}>
          <label htmlFor="service" className="text-sm font-medium">
            What brings you here?
          </label>
          <div className="relative mt-2">
            <select
              id="service"
              name="service"
              defaultValue=""
              onChange={(event) => setInquiryType(event.currentTarget.value)}
              className={`${inputClass} appearance-none pr-9`}
            >
              <option value="">Choose an option (optional)</option>
              <option value="Remote full-time or contract role">
                Remote full-time or contract role
              </option>
              <option value="Full-stack web app">Full-stack web app</option>
              <option value="Landing page / business site">
                Landing page / business site
              </option>
              <option value="REST API">REST API</option>
              <option value="Auth & dashboard">Auth &amp; dashboard</option>
              <option value="Something else">Something else</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </div>

        {!isJobInquiry ? (
          <div>
            <label htmlFor="budget" className="text-sm font-medium">
              Project budget
            </label>
            <div className="relative mt-2">
              <select
                id="budget"
                name="budget"
                defaultValue=""
                className={`${inputClass} appearance-none pr-9`}
              >
                <option value="">Prefer not to say</option>
                <option value="Not sure yet">Not sure yet</option>
                <option value="Under $500">Under $500</option>
                <option value="$500–$1,500">$500–$1,500</option>
                <option value="$1,500–$5,000">$1,500–$5,000</option>
                <option value="$5,000+">$5,000+</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="message" className="text-sm font-medium">
            {isJobInquiry ? "Role details" : "Project details"}{" "}
            <span className="text-brand">*</span>
          </label>
          <span className="font-mono text-[0.65rem] text-muted-foreground">
            {messageLength}/3000
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          required
          minLength={20}
          maxLength={3000}
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          onChange={(event) => {
            setMessageLength(event.currentTarget.value.length);
            clearError("message");
          }}
          className="mt-2 w-full resize-y rounded-xl border border-input bg-background px-3.5 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15"
          placeholder={
            isJobInquiry
              ? "Share the position, team, responsibilities, and interview process."
              : "Share the project goal, who it is for, and the timeline."
          }
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="mt-1.5 text-xs text-destructive">
            {errors.message}
          </p>
        ) : (
          <p id="message-help" className="mt-1.5 text-xs text-muted-foreground">
            {isJobInquiry
              ? "A few sentences about the role and team is enough."
              : "A few sentences is enough. Links to a brief or existing site are welcome."}
          </p>
        )}
      </div>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" ? (
        <div
          className="mt-5 flex items-start gap-3 rounded-xl border border-destructive/25 bg-destructive/5 p-4 text-sm"
          role="alert"
        >
          <CircleX className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
          <div>
            <p className="font-medium text-destructive">Message not sent</p>
            <p className="mt-1 text-muted-foreground">
              {serverMessage} You can also email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-foreground underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-muted-foreground">
          I reply within 24 hours. No newsletters, no sharing your details.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              Sending
              <LoaderCircle className="animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Send message
              <Send aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <p className="mt-4 flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
        <ShieldCheck className="size-3.5" aria-hidden="true" />
        This form is rate-limited and protected by a honeypot field.
      </p>
    </form>
  );
}
