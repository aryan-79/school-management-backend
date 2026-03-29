import { bulkCreateTransactionsResponse, transactionSchema } from '@repo/lib';
import { describeRoute } from 'hono-openapi';
import { responseSpec } from '@/lib/utils/open-api';
import { errorSpecs } from './error-docs';

const tags = ['Transactions'];

export const createTransactionSpecs = describeRoute({
  tags,
  description: 'Create a transaction',
  responses: {
    201: responseSpec('success', {
      description: 'Transaction created successfully',
      schema: transactionSchema,
    }),
    ...errorSpecs,
  },
});

export const updateTransactionSpecs = describeRoute({
  tags,
  description: 'Update a transaction',
  responses: {
    200: responseSpec('success', {
      description: 'Transaction updated successfully',
      schema: transactionSchema,
    }),
    ...errorSpecs,
  },
});

export const bulkCreateTransactionsSpecs = describeRoute({
  tags,
  description: 'Add transactions in bulk',
  responses: {
    201: responseSpec('success', {
      description: 'Transactions added successfully',
      schema: bulkCreateTransactionsResponse,
    }),
    ...errorSpecs,
  },
});
