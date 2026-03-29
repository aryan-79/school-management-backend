import { createBulkTransactions, insertTransactionSchema, patchTransactionSchema } from '@repo/lib';
import { Hono } from 'hono';
import { bulkCreateTransactionsSpecs, createTransactionSpecs, updateTransactionSpecs } from '@/docs/transaction-docs';
import { createSuccessResponse } from '@/lib/utils/response';
import { validator } from '@/lib/utils/validator';
import { bulkCreateTransactions, createTransaction, updateTransaction } from '@/services/transactions';

const app = new Hono().basePath('api/transactions');

app.post('/', createTransactionSpecs, validator('json', insertTransactionSchema), async (c) => {
  const input = c.req.valid('json');
  const result = await createTransaction(input);

  const res = createSuccessResponse(result, 'Transaction registered successfully');
  return c.json(res, 201);
});

app.patch('/:id', updateTransactionSpecs, validator('json', patchTransactionSchema), async (c) => {
  const input = c.req.valid('json');
  const transactionId = c.req.param('id');

  const result = await updateTransaction(transactionId, input);

  const res = createSuccessResponse(result, 'Transaction updated successfully');
  return c.json(res, 200);
});

app.post('/bulk', bulkCreateTransactionsSpecs, validator('form', createBulkTransactions), async (c) => {
  const { file } = c.req.valid('form');
  const result = await bulkCreateTransactions(file);

  return c.json(result, 201);
});

export default app;
