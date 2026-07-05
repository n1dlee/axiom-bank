import Link from "next/link";
import { auth } from "@/auth";
import { getPrimaryAccountForUser } from "@/lib/bank";
import { formatMoney } from "@/lib/format";
import { TransferForm } from "@/components/transfer-form";

export default async function TransferPage() {
  const session = await auth();
  const account = await getPrimaryAccountForUser(session!.user.id);

  if (!account) {
    return <p className="mx-auto max-w-md px-6 py-10">No account found for this user.</p>;
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-axiom-muted hover:text-axiom-primary"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to dashboard
      </Link>

      <h1 className="mt-4 text-2xl font-semibold text-axiom-ink">Transfer money</h1>

      <div className="mt-6 flex items-center justify-between rounded-2xl border border-axiom-border bg-white px-5 py-4 text-sm shadow-sm shadow-slate-900/5">
        <div>
          <p className="text-xs uppercase tracking-wide text-axiom-muted">Your account</p>
          <p className="mt-0.5 font-mono text-axiom-ink">{account.accountNumber}</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wide text-axiom-muted">Available</p>
          <p className="mt-0.5 font-semibold tabular-nums text-axiom-ink">
            {formatMoney(account.balance.toString(), account.currency)}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-axiom-border bg-white p-6 shadow-sm shadow-slate-900/5">
        <TransferForm />
      </div>
    </div>
  );
}
