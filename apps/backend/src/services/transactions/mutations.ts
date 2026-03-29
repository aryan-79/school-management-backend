import { type InsertTransaction, insertTransactionSchema, type PatchTransaction } from '@repo/lib';
import { eq } from 'drizzle-orm';
import { HTTPException } from 'hono/http-exception';
import db from '@/lib/db';
import { transactions } from '@/lib/db/schema';
import { parseExcel } from '@/lib/utils/excel';

export async function createTransaction(input: InsertTransaction) {
  const [result] = await db.insert(transactions).values(input).returning();
  return result;
}

export async function updateTransaction(transactionId: string, input: PatchTransaction) {
  const [result] = await db.update(transactions).set(input).where(eq(transactions.id, transactionId)).returning();
  return result;
}

export async function bulkCreateTransactions(file: File) {
  const parsedData = await parseExcel(file);

  const failedTransactions: InsertTransaction[] = [];
  const invalidData: unknown[] = [];

  const promises = parsedData.map(async (item) => {
    const { success, data, error } = insertTransactionSchema.safeParse(item);

    if (!success) {
      console.error(`validatation failed for ${JSON.stringify(item, null, 2)}\n Error: ${error}`);
      invalidData.push({ error, data: item });
      return;
    }

    try {
      const res = await createTransaction(data);
      return res;
    } catch (error) {
      console.error('Error creating transaction: ', error);
      failedTransactions.push(data);
      return;
    }
  });

  const successfulTransactions = (await Promise.all(promises)).filter((el) => !!el);

  if (successfulTransactions.length === 0) {
    throw new HTTPException(500, {
      message: 'Failed to create any transaction',
    });
  }

  return {
    successful: successfulTransactions.length === 0 ? null : successfulTransactions,
    failed: failedTransactions.length === 0 ? null : failedTransactions,
    invalid: invalidData.length === 0 ? null : invalidData,
  };
}
