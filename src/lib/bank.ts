import "server-only";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import type { Account, Transaction } from "@/generated/prisma/client";
import {
  AccountFrozenError,
  AccountNotFoundError,
  ConcurrentUpdateError,
  DuplicateEmailError,
  InsufficientFundsError,
  InvalidAmountError,
  SameAccountTransferError,
} from "@/lib/errors";

function generateAccountNumber(): string {
  const random = Math.random().toString(16).slice(2, 10).toUpperCase();
  return `AXB-${random}`;
}

function toDecimal(amount: string | number): Prisma.Decimal {
  const value = new Prisma.Decimal(amount);
  if (!value.isFinite() || value.lte(0)) {
    throw new InvalidAmountError("Amount must be a positive number");
  }
  return value;
}

export async function registerUser(input: {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}): Promise<{ userId: string; accountId: string }> {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) {
    throw new DuplicateEmailError(`An account with email ${input.email} already exists`);
  }

  const hashedPassword = await bcrypt.hash(input.password, 12);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        password: hashedPassword,
      },
    });
    const account = await tx.account.create({
      data: {
        accountNumber: generateAccountNumber(),
        userId: user.id,
        balance: new Prisma.Decimal(0).toFixed(2),
        currency: "UZS",
      },
    });
    return { userId: user.id, accountId: account.id };
  });
}

export async function getPrimaryAccountForUser(userId: string): Promise<Account | null> {
  return prisma.account.findFirst({ where: { userId }, orderBy: { createdAt: "asc" } });
}

export async function getTransactionHistory(accountId: string, limit = 50): Promise<Transaction[]> {
  return prisma.transaction.findMany({
    where: { accountId },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

// Same optimistic-locking shape as the Java project's @Version: read the
// current version, write conditionally on `WHERE version = <what we read>`,
// and treat "0 rows affected" as a lost race rather than silently retrying
// with stale data.
async function applyOptimisticBalanceUpdate(
  tx: Prisma.TransactionClient,
  account: Account,
  newBalance: Prisma.Decimal
) {
  const result = await tx.account.updateMany({
    where: { id: account.id, version: account.version },
    data: { balance: newBalance.toFixed(2), version: { increment: 1 } },
  });
  if (result.count === 0) {
    throw new ConcurrentUpdateError("Account was modified concurrently, please retry");
  }
}

function requireActive(account: Account) {
  if (account.status !== "ACTIVE") {
    throw new AccountFrozenError(`Account is ${account.status}, not ACTIVE`);
  }
}

// The balance update and the ledger insert live in the same $transaction —
// if either statement fails, Prisma rolls back both. Splitting them across
// separate calls (no shared transaction) is exactly the Мина №7 bug from the
// Java project: a balance change with no ledger row to show for it.
export async function deposit(accountId: string, amountInput: string | number): Promise<Transaction> {
  const amount = toDecimal(amountInput);

  return prisma.$transaction(async (tx) => {
    const account = await tx.account.findUnique({ where: { id: accountId } });
    if (!account) throw new AccountNotFoundError("Account not found");
    requireActive(account);

    const newBalance = account.balance.add(amount);
    await applyOptimisticBalanceUpdate(tx, account, newBalance);

    return tx.transaction.create({
      data: {
        accountId,
        type: "DEPOSIT",
        amount: amount.toFixed(2),
        balanceAfter: newBalance.toFixed(2),
        status: "COMPLETED",
      },
    });
  });
}

export async function withdraw(accountId: string, amountInput: string | number): Promise<Transaction> {
  const amount = toDecimal(amountInput);

  return prisma.$transaction(async (tx) => {
    const account = await tx.account.findUnique({ where: { id: accountId } });
    if (!account) throw new AccountNotFoundError("Account not found");
    requireActive(account);
    if (account.balance.lt(amount)) {
      throw new InsufficientFundsError(`Insufficient funds for a withdrawal of ${amount.toFixed(2)}`);
    }

    const newBalance = account.balance.sub(amount);
    await applyOptimisticBalanceUpdate(tx, account, newBalance);

    return tx.transaction.create({
      data: {
        accountId,
        type: "WITHDRAWAL",
        amount: amount.toFixed(2),
        balanceAfter: newBalance.toFixed(2),
        status: "COMPLETED",
      },
    });
  });
}

export async function transfer(
  fromAccountId: string,
  toAccountNumber: string,
  amountInput: string | number
): Promise<{ outgoing: Transaction; incoming: Transaction }> {
  const amount = toDecimal(amountInput);

  return prisma.$transaction(async (tx) => {
    const from = await tx.account.findUnique({ where: { id: fromAccountId } });
    if (!from) throw new AccountNotFoundError("Source account not found");

    const to = await tx.account.findUnique({ where: { accountNumber: toAccountNumber } });
    if (!to) throw new AccountNotFoundError(`No account with number ${toAccountNumber}`);

    if (from.id === to.id) {
      throw new SameAccountTransferError("Cannot transfer to the same account");
    }

    requireActive(from);
    requireActive(to);
    if (from.balance.lt(amount)) {
      throw new InsufficientFundsError(`Insufficient funds for a transfer of ${amount.toFixed(2)}`);
    }

    const fromNewBalance = from.balance.sub(amount);
    const toNewBalance = to.balance.add(amount);

    // Deterministic lock order (lower id first) so two transfers moving money
    // in opposite directions between the same two accounts can't deadlock on
    // each other's row lock.
    if (from.id < to.id) {
      await applyOptimisticBalanceUpdate(tx, from, fromNewBalance);
      await applyOptimisticBalanceUpdate(tx, to, toNewBalance);
    } else {
      await applyOptimisticBalanceUpdate(tx, to, toNewBalance);
      await applyOptimisticBalanceUpdate(tx, from, fromNewBalance);
    }

    const outgoing = await tx.transaction.create({
      data: {
        accountId: from.id,
        type: "TRANSFER_OUT",
        amount: amount.toFixed(2),
        balanceAfter: fromNewBalance.toFixed(2),
        status: "COMPLETED",
        counterpartyAccountNumber: to.accountNumber,
      },
    });
    const incoming = await tx.transaction.create({
      data: {
        accountId: to.id,
        type: "TRANSFER_IN",
        amount: amount.toFixed(2),
        balanceAfter: toNewBalance.toFixed(2),
        status: "COMPLETED",
        counterpartyAccountNumber: from.accountNumber,
      },
    });

    return { outgoing, incoming };
  });
}
