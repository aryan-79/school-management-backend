import { integer, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { users } from './auth-schema';

export const transactionType = pgEnum('transaction_type', ['credit', 'debit']);
export const paymentMethod = pgEnum('payment_method', ['cash', 'bank-transfer', 'wallet']);

export const transactions = pgTable('transactions', {
  id: uuid('id').primaryKey().defaultRandom(),
  amount: integer('amount').notNull(),
  transactionType: transactionType().notNull(),
  paymentMethod: paymentMethod().notNull(),
  billingYear: integer('billing_year').notNull(),
  billingMonth: integer('billing_month').notNull(), //NOTE: 0 based integer for month
  referenceId: text('reference_id'),
  remarks: text('remarks'),
  party: text('party')
    .notNull()
    .references(() => users.id, {
      onDelete: 'no action',
    }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdate(() => new Date()),
});
