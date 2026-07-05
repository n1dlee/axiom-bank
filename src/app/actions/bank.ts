"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { deposit, getPrimaryAccountForUser, transfer, withdraw } from "@/lib/bank";
import {
  AccountFrozenError,
  AccountNotFoundError,
  ConcurrentUpdateError,
  InsufficientFundsError,
  InvalidAmountError,
  SameAccountTransferError,
} from "@/lib/errors";
import type { FormState } from "@/app/actions/auth";

const AmountSchema = z.object({
  amount: z.coerce.number().positive("Amount must be positive"),
});

const TransferSchema = AmountSchema.extend({
  toAccountNumber: z.string().min(1, "Destination account number is required"),
});

// Every mutation re-derives the caller's own account from the session instead
// of trusting an accountId from the form — a client could otherwise submit
// someone else's account id and move their money.
async function requireOwnAccountId(): Promise<string> {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }
  const account = await getPrimaryAccountForUser(session.user.id);
  if (!account) {
    throw new AccountNotFoundError("No account for the current user");
  }
  return account.id;
}

function describeError(error: unknown): string {
  if (
    error instanceof InsufficientFundsError ||
    error instanceof AccountFrozenError ||
    error instanceof InvalidAmountError ||
    error instanceof AccountNotFoundError ||
    error instanceof ConcurrentUpdateError ||
    error instanceof SameAccountTransferError
  ) {
    return error.message;
  }
  throw error;
}

export async function depositAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = AmountSchema.safeParse({ amount: formData.get("amount") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid amount" };
  }
  try {
    const accountId = await requireOwnAccountId();
    await deposit(accountId, parsed.data.amount);
  } catch (error) {
    return { error: describeError(error) };
  }
  revalidatePath("/dashboard");
  return undefined;
}

export async function withdrawAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = AmountSchema.safeParse({ amount: formData.get("amount") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid amount" };
  }
  try {
    const accountId = await requireOwnAccountId();
    await withdraw(accountId, parsed.data.amount);
  } catch (error) {
    return { error: describeError(error) };
  }
  revalidatePath("/dashboard");
  return undefined;
}

export async function transferAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = TransferSchema.safeParse({
    amount: formData.get("amount"),
    toAccountNumber: formData.get("toAccountNumber"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  try {
    const accountId = await requireOwnAccountId();
    await transfer(accountId, parsed.data.toAccountNumber.trim(), parsed.data.amount);
  } catch (error) {
    return { error: describeError(error) };
  }
  revalidatePath("/dashboard");
  revalidatePath("/transfer");
  return undefined;
}
