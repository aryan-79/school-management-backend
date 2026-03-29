import { getSubjectsResponseSchema } from '@repo/lib';
import { describeRoute } from 'hono-openapi';
import { responseSpec } from '@/lib/utils/open-api';
import { errorSpecs } from './error-docs';

const tags = ['Subjects'];

export const createSubjectsSpecs = describeRoute({
  tags,
  description: 'Create subjects for a class',
  responses: {
    201: responseSpec('success', {
      description: 'Subjects created successfully',
      schema: getSubjectsResponseSchema,
    }),
    ...errorSpecs,
  },
});

export const getSubjectsSpecs = describeRoute({
  tags,
  description: 'Get subjects for a class',
  responses: {
    200: responseSpec('success', {
      description: 'Subjects fetched successfully',
      schema: getSubjectsResponseSchema,
    }),
    ...errorSpecs,
  },
});
