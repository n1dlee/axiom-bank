import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Next.js hot-reloads modules in dev, which would otherwise create a fresh
// PrismaClient (and a fresh connection pool) on every edit. Caching the
// instance on `globalThis` survives the reload.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Prisma 7's client generator always requires an explicit driver adapter —
// there's no more "just pass a connection string" constructor. This also
// happens to be the form that works well in serverless/edge deployments
// (Vercel), since the adapter manages its own short-lived connections rather
// than a long-lived native engine process.
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
