"use client";

import { useActionState } from "react";
import { transferAction } from "@/app/actions/bank";
import { SubmitButton, FieldError } from "@/components/form";

export function TransferForm() {
  const [state, formAction] = useActionState(transferAction, undefined);
  return (
    <form action={formAction} className="flex flex-col gap-4">
      <FieldError message={state?.error} />
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-axiom-ink">Destination account number</span>
        <input
          name="toAccountNumber"
          required
          placeholder="AXB-XXXXXXXX"
          className="rounded-xl border border-axiom-border bg-white px-3.5 py-2.5 font-mono text-sm text-axiom-ink outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-axiom-primary focus:ring-2 focus:ring-axiom-primary/20"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-axiom-ink">Amount</span>
        <input
          name="amount"
          type="number"
          step="0.01"
          min="0.01"
          required
          className="rounded-xl border border-axiom-border bg-white px-3.5 py-2.5 text-axiom-ink outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-axiom-primary focus:ring-2 focus:ring-axiom-primary/20"
        />
      </label>
      <SubmitButton>Send transfer</SubmitButton>
    </form>
  );
}
