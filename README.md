# Axiom Bank

A standalone full-stack digital banking demo — Next.js (App Router) + Prisma + PostgreSQL. Built as a
companion piece to the [PayFlow](../payflow) Spring Boot project: same domain, same money-safety
lessons (exact decimals, atomic transfers, optimistic locking), reimplemented in TypeScript as a
portfolio-ready web app deployable on Vercel.

## Stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions, Turbopack) |
| Language | TypeScript |
| ORM | Prisma 7 (new `prisma-client` generator, driver adapters) |
| Database | PostgreSQL — local for dev, [Neon](https://neon.tech) in production (via Vercel's marketplace integration) |
| Auth | Auth.js / NextAuth v5, Credentials provider, JWT sessions |
| Styling | Tailwind CSS v4 |

## Local development

1. A PostgreSQL database is required. This project was built against a local instance on port 5000
   with a dedicated role/database:
   ```sql
   CREATE ROLE axiombank LOGIN PASSWORD 'axiombank' CREATEDB;
   CREATE DATABASE axiombank_dev OWNER axiombank;
   ```
   (`CREATEDB` is needed because `prisma migrate dev` creates a throwaway shadow database to detect
   drift.)
2. Copy `.env` and adjust `DATABASE_URL` if your Postgres isn't on `localhost:5000`.
3. Install dependencies and apply migrations:
   ```bash
   npm install
   npx prisma migrate dev
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```
   App is at http://localhost:3000.

## Architecture notes

- **`prisma/schema.prisma`** — `User` / `Account` / `Transaction`, mirroring the Java project's domain.
  Money is `Decimal(19,2)`, never `Float` — the same reason it's `BigDecimal` on the Java side.
- **`src/lib/bank.ts`** — the business logic layer (deposit/withdraw/transfer). Every mutation runs
  inside a single `prisma.$transaction`, and balance updates go through a conditional
  `updateMany({ where: { id, version } })` — Prisma's equivalent of JPA's `@Version` optimistic
  locking. A transfer between two accounts locks both rows in a deterministic order (lower id first)
  to avoid a classic two-way-transfer deadlock.
- **`src/lib/prisma.ts`** — Prisma 7's client generator dropped the old "just pass a connection
  string" constructor; it now requires an explicit driver adapter (`@prisma/adapter-pg` here). This
  turned out to be convenient for this project's goals, since driver adapters are also the
  recommended shape for serverless/edge deployments.
- **Registration auto-verifies and opens an account immediately** — deliberately simpler than the
  Java project's PENDING → KYC-verify → open-account flow, since there's no back-office user in this
  app to click "verify." This is a portfolio demo, not a re-run of that lesson.
- **`src/proxy.ts`** (not `middleware.ts` — renamed in Next.js 16) gates `/dashboard` and `/transfer`
  behind a session check.
- Every Server Action re-derives the caller's own account from their session (`requireOwnAccountId`)
  rather than trusting an `accountId` in the submitted form — otherwise a crafted request could move
  someone else's money.

## Deployment

Live at **https://axiom-bank.vercel.app**, deployed via the Vercel CLI (`vercel --prod`) — Vercel
runs Next.js and serverless functions but doesn't host a persistent database, so the production
Postgres is a [Neon](https://neon.tech) instance provisioned through Vercel's Neon marketplace
integration (`vercel integration add neon`), which also auto-populated `DATABASE_URL` and friends as
encrypted project env vars.

What's configured in the Vercel project:
- `DATABASE_URL` / `DATABASE_URL_UNPOOLED` / `POSTGRES_*` — from the Neon integration
- `NEXTAUTH_SECRET` — random 32-byte secret, Production + Preview
- `NEXTAUTH_URL` — `https://axiom-bank.vercel.app`
- `AUTH_TRUST_HOST` — `true`
- `postinstall: prisma generate` in `package.json`, so the client regenerates on every install

To redeploy after schema changes:
```bash
# Apply the new migration to the Neon database (use the unpooled URL for DDL)
DATABASE_URL="<neon-unpooled-connection-string>" npx prisma migrate deploy

# Ship it
npx vercel --prod
```

To reproduce this setup in a different Vercel account: `vercel link`, then
`vercel integration add neon`, then set `NEXTAUTH_SECRET`/`NEXTAUTH_URL`/`AUTH_TRUST_HOST` via
`vercel env add`, then `vercel --prod`.

## What's carried over from the Java project, and what isn't

Carried over: exact-decimal money, atomic multi-step operations, optimistic locking on concurrent
balance updates, append-only ledger (no transaction row is ever updated or deleted), ownership checks
on every mutation.

Not carried over (out of scope for a portfolio demo): idempotency keys, pessimistic locking,
double-spend load testing, daily withdrawal limits, admin/report endpoints, Flyway-style versioned
migrations (Prisma Migrate serves that role here instead).
