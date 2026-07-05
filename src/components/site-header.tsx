import Link from "next/link";
import { auth, signOut } from "@/auth";
import { AxiomLogo } from "@/components/logo";

export async function SiteHeader() {
  const session = await auth();

  return (
    <div className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <header className="glass-panel mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 shadow-sm shadow-slate-900/5">
        <Link href="/" className="cursor-pointer">
          <AxiomLogo />
        </Link>
        <nav className="flex items-center gap-2 text-sm sm:gap-4">
          {session ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-lg px-3 py-2 font-medium text-axiom-muted transition-colors duration-200 hover:bg-axiom-primary/8 hover:text-axiom-primary"
              >
                Dashboard
              </Link>
              <Link
                href="/transfer"
                className="rounded-lg px-3 py-2 font-medium text-axiom-muted transition-colors duration-200 hover:bg-axiom-primary/8 hover:text-axiom-primary"
              >
                Transfer
              </Link>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button className="cursor-pointer rounded-lg border border-axiom-border px-4 py-2 font-medium text-axiom-ink transition-colors duration-200 hover:bg-slate-50">
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3 py-2 font-medium text-axiom-muted transition-colors duration-200 hover:bg-axiom-primary/8 hover:text-axiom-primary"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="cursor-pointer rounded-lg bg-axiom-primary px-4 py-2 font-medium text-white shadow-sm shadow-axiom-primary/30 transition-colors duration-200 hover:bg-axiom-primary-dark"
              >
                Open an account
              </Link>
            </>
          )}
        </nav>
      </header>
    </div>
  );
}
