"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "@/app/actions/auth";
import { SubmitButton, FieldError, TextField } from "@/components/form";

export default function LoginPage() {
  const [state, formAction] = useActionState(loginAction, undefined);

  return (
    <div className="axiom-gradient flex min-h-[calc(100vh-88px)] items-center justify-center px-4 py-16 sm:px-6">
      <div className="glass-panel w-full max-w-md rounded-3xl p-8 shadow-2xl shadow-black/10 sm:p-10">
        <h1 className="text-2xl font-semibold text-axiom-ink">Log in to Axiom Bank</h1>
        <p className="mt-1 text-sm text-axiom-muted">Welcome back.</p>

        <form action={formAction} className="mt-8 flex flex-col gap-4">
          <FieldError message={state?.error} />
          <TextField label="Email" name="email" type="email" required />
          <TextField label="Password" name="password" type="password" required />
          <SubmitButton>Log in</SubmitButton>
        </form>

        <p className="mt-6 text-center text-sm text-axiom-muted">
          New to Axiom Bank?{" "}
          <Link href="/register" className="font-medium text-axiom-primary hover:underline">
            Open an account
          </Link>
        </p>
      </div>
    </div>
  );
}
