import { createClassResponseSchema, getClassesResponseSchema } from '@repo/lib';
import { describeRoute } from 'hono-openapi';
import { responseSpec } from '@/lib/utils/open-api';
import { errorSpecs } from './error-docs';

const tags = ['Classes'];

export const createClassResponseSpecs = describeRoute({
  tags,
  description: 'Create class',
  responses: {
    201: responseSpec('success', {
      description: 'Class created succesfully',
      schema: createClassResponseSchema,
    }),
    ...errorSpecs,
  },
});

export const getClassesResponseSpecs = describeRoute({
  tags,
  description: 'Get classes',
  responses: {
    200: responseSpec('success', {
      description: 'List of classes with representatives',
      schema: getClassesResponseSchema,
    }),
    ...errorSpecs,
  },
});
