"use client";

import { useActionState } from "react";
import { depositAction, withdrawAction } from "@/app/actions/bank";
import { SubmitButton, FieldError } from "@/components/form";

const amountInputClass =
  "rounded-xl border border-axiom-border bg-white px-3.5 py-2.5 text-axiom-ink outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-axiom-primary focus:ring-2 focus:ring-axiom-primary/20";

export function DepositForm() {
  const [state, formAction] = useActionState(depositAction, undefined);
  return (
    <form action={formAction} className="flex flex-col gap-3">
      <FieldError message={state?.error} />
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-axiom-ink">Amount</span>
        <input name="amount" type="number" step="0.01" min="0.01" required className={amountInputClass} />
      </label>
      <SubmitButton className="cursor-pointer rounded-xl bg-axiom-accent px-4 py-2.5 font-medium text-white shadow-sm shadow-axiom-accent/30 transition-colors duration-200 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60">
        Deposit
      </SubmitButton>
    </form>
  );
}

export function WithdrawForm() {
  const [state, formAction] = useActionState(withdrawAction, undefined);
  return (
    <form action={formAction} className="flex flex-col gap-3">
      <FieldError message={state?.error} />
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-axiom-ink">Amount</span>
        <input name="amount" type="number" step="0.01" min="0.01" required className={amountInputClass} />
      </label>
      <SubmitButton className="cursor-pointer rounded-xl border border-axiom-border bg-white px-4 py-2.5 font-medium text-axiom-ink transition-colors duration-200 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60">
        Withdraw
      </SubmitButton>
    </form>
  );
}
