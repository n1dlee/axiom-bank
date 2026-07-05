"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction } from "@/app/actions/auth";
import { SubmitButton, FieldError, TextField } from "@/components/form";

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerAction, undefined);

  return (
    <div className="axiom-gradient flex min-h-[calc(100vh-88px)] items-center justify-center px-4 py-16 sm:px-6">
      <div className="glass-panel w-full max-w-md rounded-3xl p-8 shadow-2xl shadow-black/10 sm:p-10">
        <h1 className="text-2xl font-semibold text-axiom-ink">Open an Axiom Bank account</h1>
        <p className="mt-1 text-sm text-axiom-muted">
          Takes about thirty seconds. Your account is ready the moment you sign up.
        </p>

        <form action={formAction} className="mt-8 flex flex-col gap-4">
          <FieldError message={state?.error} />
          <TextField label="Full name" name="fullName" required />
          <TextField label="Email" name="email" type="email" required />
          <TextField label="Phone (optional)" name="phone" />
          <TextField
            label="Password"
            name="password"
            type="password"
            required
            minLength={8}
            hint="At least 8 characters."
          />
          <SubmitButton>Open account</SubmitButton>
        </form>

        <p className="mt-6 text-center text-sm text-axiom-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-axiom-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
