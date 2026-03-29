import z from 'zod';
import { validateExtension } from '@/utils';

export const transactionTypeSchema = z.enum(['credit', 'debit']);
export const paymentMethodSchema = z.enum(['cash', 'bank-transfer', 'wallet']);

export const transactionSchema = z.object({
  id: z.uuid(),
  amount: z.int().positive('Amount must be positive'),
  transactionType: transactionTypeSchema,
  paymentMethod: z.preprocess((val) => {
    if (typeof val === 'string') {
      return val.toLowerCase();
    }
    return val;
  }, paymentMethodSchema),
  billingYear: z.int().positive(),
  billingMonth: z.int().min(0).max(11, 'Month must be 0-11 (0-based)'),
  referenceId: z.string().optional(),
  remarks: z.string().optional(),
  party: z.string('Party must be a valid user ID'),
  createdAt: z.iso.datetime().optional(),
  updatedAt: z.iso.datetime().optional(),
});

export const insertTransactionSchema = transactionSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const patchTransactionSchema = transactionSchema
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  })
  .partial();

export type Transaction = z.infer<typeof transactionSchema>;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type PatchTransaction = z.infer<typeof patchTransactionSchema>;
export type TransactionType = z.infer<typeof transactionTypeSchema>;
export type PaymentMethod = z.infer<typeof paymentMethodSchema>;

export const createBulkTransactions = z.object({
  file: z.file().superRefine((file, ctx) => {
    const { error } = validateExtension(file, ['xlsx', 'xlsm', 'ods']);

    if (error) {
      ctx.addIssue({
        code: 'custom',
        path: ['file'],
        message: error,
      });
    }
  }),
});

export const bulkCreateTransactionsResponse = z.object({
  successful: transactionSchema.array(),
  failed: insertTransactionSchema.nullable(),
  invalid: z
    .array(
      z.object({
        error: z.string(),
        data: z.object({}),
      }),
    )
    .nullable(),
});
