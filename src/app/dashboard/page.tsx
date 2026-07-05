import Link from "next/link";
import { auth } from "@/auth";
import { getPrimaryAccountForUser, getTransactionHistory } from "@/lib/bank";
import { formatMoney, formatDate } from "@/lib/format";
import { DepositForm, WithdrawForm } from "@/components/deposit-withdraw-forms";
import { SignedAmount, TransactionTypeBadge } from "@/components/transaction-badge";

export default async function DashboardPage() {
  const session = await auth();
  const account = await getPrimaryAccountForUser(session!.user.id);

  if (!account) {
    return <p className="mx-auto max-w-4xl px-6 py-10">No account found for this user.</p>;
  }

  const transactions = await getTransactionHistory(account.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-axiom-ink">Welcome back, {session!.user.name}</h1>
      <p className="mt-1 text-sm text-axiom-muted">Here&apos;s what&apos;s happening with your account.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="axiom-gradient relative overflow-hidden rounded-2xl p-6 text-white shadow-lg lg:col-span-1">
          <p className="font-mono text-xs tracking-wide text-indigo-100/80">{account.accountNumber}</p>
          <p className="mt-3 text-3xl font-semibold tabular-nums">
            {formatMoney(account.balance.toString(), account.currency)}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-axiom-accent" />
            {account.status}
          </span>
        </div>

        <div className="rounded-2xl border border-axiom-border bg-white p-6 shadow-sm shadow-slate-900/5 lg:col-span-1">
          <h2 className="mb-4 font-semibold text-axiom-ink">Deposit</h2>
          <DepositForm />
        </div>
        <div className="rounded-2xl border border-axiom-border bg-white p-6 shadow-sm shadow-slate-900/5 lg:col-span-1">
          <h2 className="mb-4 font-semibold text-axiom-ink">Withdraw</h2>
          <WithdrawForm />
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/transfer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-axiom-primary hover:underline"
        >
          Make a transfer
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      <div className="mt-10">
        <h2 className="mb-4 font-semibold text-axiom-ink">Recent activity</h2>
        <div className="overflow-hidden rounded-2xl border border-axiom-border bg-white shadow-sm shadow-slate-900/5">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-axiom-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Balance after</th>
                <th className="px-5 py-3 font-medium">Counterparty</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-axiom-muted">
                    No transactions yet.
                  </td>
                </tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t.id} className="border-t border-axiom-border transition-colors duration-150 hover:bg-slate-50/70">
                    <td className="px-5 py-3 text-axiom-muted">{formatDate(t.createdAt)}</td>
                    <td className="px-5 py-3">
                      <TransactionTypeBadge type={t.type} />
                    </td>
                    <td className="px-5 py-3 tabular-nums">
                      <SignedAmount amount={formatMoney(t.amount.toString())} type={t.type} />
                    </td>
                    <td className="px-5 py-3 tabular-nums text-axiom-ink">{formatMoney(t.balanceAfter.toString())}</td>
                    <td className="px-5 py-3 font-mono text-xs text-axiom-muted">
                      {t.counterpartyAccountNumber ?? "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
