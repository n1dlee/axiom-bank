const POSITIVE_TYPES = new Set(["DEPOSIT", "TRANSFER_IN"]);

export function TransactionTypeBadge({ type }: { type: string }) {
  const isPositive = POSITIVE_TYPES.has(type);
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium " +
        (isPositive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600")
      }
    >
      <span className={"h-1.5 w-1.5 rounded-full " + (isPositive ? "bg-emerald-500" : "bg-slate-400")} />
      {type.replace("_", " ")}
    </span>
  );
}

export function SignedAmount({ amount, type }: { amount: string; type: string }) {
  const isPositive = POSITIVE_TYPES.has(type);
  return (
    <span className={isPositive ? "font-medium text-emerald-600" : "font-medium text-axiom-ink"}>
      {isPositive ? "+" : "-"}
      {amount}
    </span>
  );
}
