import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <section className="axiom-gradient relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-axiom-accent" />
              Digital banking, done right
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Banking built on a simple axiom:
              <br />
              your money is always accounted for.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-indigo-100/90">
              Open an account in seconds, move money instantly, and see every
              transaction recorded in an append-only ledger you can always trust.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="cursor-pointer rounded-xl bg-white px-6 py-3.5 font-medium text-axiom-primary-dark shadow-lg shadow-black/10 transition-colors duration-200 hover:bg-indigo-50"
              >
                Open an account
              </Link>
              <Link
                href="/login"
                className="cursor-pointer rounded-xl border border-white/30 px-6 py-3.5 font-medium text-white transition-colors duration-200 hover:bg-white/10"
              >
                Log in
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-indigo-100/80">
              <TrustItem label="256-bit encryption" />
              <TrustItem label="Real-time ledger" />
              <TrustItem label="No monthly fees" />
            </div>
          </div>

          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="glass-panel-dark absolute -right-4 -top-6 w-full max-w-sm rounded-2xl p-6 text-white shadow-2xl">
              <p className="text-xs uppercase tracking-wide text-indigo-200/80">Available balance</p>
              <p className="mt-2 text-3xl font-semibold">12,480.00 UZS</p>
              <div className="mt-6 space-y-3 text-sm">
                <MockRow label="Transfer to AXB-9F21" amount="-300.00" tone="negative" />
                <MockRow label="Deposit" amount="+1,000.00" tone="positive" />
                <MockRow label="Transfer from AXB-3C10" amount="+450.00" tone="positive" />
              </div>
            </div>
            <div className="glass-panel-dark absolute -bottom-10 left-0 w-56 rounded-2xl p-5 text-white shadow-2xl">
              <p className="text-xs uppercase tracking-wide text-indigo-200/80">Ledger status</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-medium">
                <span className="h-2 w-2 rounded-full bg-axiom-accent" />
                Balanced &amp; verified
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-axiom-ink sm:text-3xl">
            Every transaction, accounted for
          </h2>
          <p className="mt-3 text-axiom-muted">
            The same money-safety guarantees a real ledger system needs — built in from day one.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <FeatureCard
            icon={<IconAtomic />}
            title="Atomic transfers"
            description="Every deposit, withdrawal, and transfer either completes in full or doesn't happen at all — never half-done."
          />
          <FeatureCard
            icon={<IconPrecision />}
            title="Precise to the cent"
            description="Balances are stored as exact decimals, never floating point — no rounding drift, ever."
          />
          <FeatureCard
            icon={<IconLedger />}
            title="Full transaction history"
            description="An append-only ledger records every movement of money on your account, in order."
          />
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6">
        <div className="axiom-gradient mx-auto max-w-6xl rounded-3xl px-8 py-14 text-center shadow-xl">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Ready to open your account?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-indigo-100/90">
            It takes less than a minute, and your account is ready the moment you sign up.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-block cursor-pointer rounded-xl bg-white px-7 py-3.5 font-medium text-axiom-primary-dark shadow-lg shadow-black/10 transition-colors duration-200 hover:bg-indigo-50"
          >
            Open an account
          </Link>
        </div>
      </section>
    </div>
  );
}

function TrustItem({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 2L4 5v6c0 5.25 3.4 9.7 8 11 4.6-1.3 8-5.75 8-11V5l-8-3z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </span>
  );
}

function MockRow({ label, amount, tone }: { label: string; amount: string; tone: "positive" | "negative" }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
      <span className="text-indigo-100/80">{label}</span>
      <span className={tone === "positive" ? "font-medium text-emerald-300" : "font-medium text-rose-300"}>
        {amount}
      </span>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-axiom-border bg-white p-7 shadow-sm shadow-slate-900/5 transition-shadow duration-200 hover:shadow-md">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-axiom-primary/10 text-axiom-primary">
        {icon}
      </div>
      <h3 className="mt-5 font-semibold text-axiom-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-axiom-muted">{description}</p>
    </div>
  );
}

function IconAtomic() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="4" stroke="currentColor" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="9" ry="4" stroke="currentColor" strokeWidth="1.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="4" stroke="currentColor" strokeWidth="1.6" transform="rotate(120 12 12)" />
    </svg>
  );
}

function IconPrecision() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconLedger() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="3.5" width="14" height="17" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 8h7M8.5 12h7M8.5 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
