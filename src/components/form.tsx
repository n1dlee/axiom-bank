"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={
        className ??
        "w-full cursor-pointer rounded-xl bg-axiom-primary px-4 py-3 font-medium text-white shadow-sm shadow-axiom-primary/30 transition-colors duration-200 hover:bg-axiom-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
      }
    >
      {pending ? "Please wait…" : children}
    </button>
  );
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 8v5M12 16h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {message}
    </p>
  );
}

export function TextField({
  label,
  name,
  type = "text",
  required,
  placeholder,
  hint,
  minLength,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  minLength?: number;
  className?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-axiom-ink">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        minLength={minLength}
        className={
          className ??
          "rounded-xl border border-axiom-border bg-white px-3.5 py-2.5 text-axiom-ink outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-axiom-primary focus:ring-2 focus:ring-axiom-primary/20"
        }
      />
      {hint ? <span className="text-xs text-axiom-muted">{hint}</span> : null}
    </label>
  );
}
