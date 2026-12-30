"use client";

import Link from "next/link";
import { useId } from "react";
import { BasketMotif } from "@/components/Patterns";
import { btn, field } from "@/components/ui";
import type { RequestReceived } from "@/lib/types";

// Small building blocks shared by the booking and order forms.

export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  children: (id: string, describedBy?: string) => React.ReactNode;
  className?: string;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className={field.label}>
        {label}
      </label>
      {hint && (
        <p id={hintId} className={field.hint}>
          {hint}
        </p>
      )}
      {children(id, hintId)}
    </div>
  );
}

export function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-full border-2 border-line bg-white"
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="size-11 rounded-full text-2xl font-bold text-brown disabled:opacity-30"
      >
        <span aria-hidden="true">−</span>
        <span className="sr-only">One fewer</span>
      </button>
      <output
        aria-live="polite"
        className="w-10 text-center text-lg font-bold tabular-nums"
      >
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="size-11 rounded-full text-2xl font-bold text-brown disabled:opacity-30"
      >
        <span aria-hidden="true">+</span>
        <span className="sr-only">One more</span>
      </button>
    </div>
  );
}

export function FormError({ message }: { message: string | null }) {
  return (
    <div aria-live="assertive">
      {message && (
        <p className="rounded-2xl border-2 border-[#a3341b]/40 bg-[#fbeee9] px-4 py-3 font-bold text-[#a3341b]">
          {message}
        </p>
      )}
    </div>
  );
}

/**
 * Name, phone and email. The boxes keep their own text (defaultValue, no
 * React state) on purpose: with React state, a value filled in by the browser
 * was wiped as soon as the guest typed anywhere else. Read them on submit with
 * readContact().
 */
export function ContactFields({
  emailRequired = true,
}: {
  emailRequired?: boolean;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Your name" className="sm:col-span-2">
        {(id) => (
          <input
            id={id}
            className={field.input}
            name="name"
            autoComplete="name"
            required
            defaultValue=""
          />
        )}
      </Field>
      <Field label="Phone or WhatsApp" hint="So we can reach you quickly.">
        {(id, hint) => (
          <input
            id={id}
            aria-describedby={hint}
            className={field.input}
            type="tel"
            name="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+264 81 ..."
            required
            defaultValue=""
          />
        )}
      </Field>
      <Field
        label={emailRequired ? "Email" : "Email (optional)"}
        hint={
          emailRequired
            ? "We use it to answer your request."
            : "If you would like updates by email."
        }
      >
        {(id, hint) => (
          <input
            id={id}
            aria-describedby={hint}
            className={field.input}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            required={emailRequired}
            defaultValue=""
          />
        )}
      </Field>
    </div>
  );
}

/**
 * What the contact fields really hold when the form is sent. Some browsers
 * and password managers fill a field without telling the page, so the boxes
 * themselves are read, not only what was typed.
 */
export function readContact(form: HTMLFormElement) {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? "").trim();
  return { name: get("name"), phone: get("tel"), email: get("email") };
}

/** Under every form: what sending it means for the guest's details. */
export function ConsentLine({ light = false }: { light?: boolean }) {
  const link = `font-bold underline underline-offset-2 ${light ? "text-white" : "text-brown"}`;
  return (
    <p className={`text-sm ${light ? "text-white/75" : "text-muted"}`}>
      By sending this you agree to our{" "}
      <Link href="/terms" target="_blank" className={link}>
        booking terms
      </Link>{" "}
      and to us using your details to deal with your request, as our{" "}
      <Link href="/privacy" target="_blank" className={link}>
        privacy policy
      </Link>{" "}
      explains.
    </p>
  );
}

export function Confirmation({
  received,
  title,
  children,
}: {
  received: RequestReceived;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="status"
      data-print-area
      className="relative animate-rise overflow-hidden rounded-[2rem] bg-brown px-6 py-12 text-center text-white sm:px-12"
    >
      <BasketMotif
        className="absolute -top-24 -right-24 size-72 animate-drift opacity-15"
        colour="#e8d8a6"
      />
      <p className="relative font-display text-5xl text-gold-light">
        Tangi unene!
      </p>
      <p className="relative mt-1 text-sm text-white/70">Thank you very much</p>
      <h2 className="relative mt-6 text-3xl text-white">{title}</h2>
      <p className="relative mt-4 text-white/80">Your reference</p>
      <p className="relative mt-1 inline-block rounded-xl bg-white/10 px-4 py-2 font-mono text-2xl tracking-wider">
        {received.reference}
      </p>
      <div className="relative mx-auto mt-6 max-w-lg space-y-2 text-white/85">
        {children}
      </div>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/40 px-6 py-3 font-bold text-white transition-colors hover:border-white"
        >
          Print this page
        </button>
        <Link href="/" className={btn.gold}>
          Back to the home page
        </Link>
      </div>
    </div>
  );
}
