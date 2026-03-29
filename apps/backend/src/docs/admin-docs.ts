import { adminCreatedResponseSchema, getAdminDetailsSchema } from '@repo/lib';
import { describeRoute } from 'hono-openapi';
import z from 'zod';
import { responseSpec } from '@/lib/utils/open-api';
import { errorSpecs } from './error-docs';

const tags = ['Admins'];

export const createAdminSpecs = describeRoute({
  tags,
  description: 'Create an admin user',
  responses: {
    201: responseSpec('success', {
      description: 'Admin created successfully',
      schema: adminCreatedResponseSchema,
    }),
    ...errorSpecs,
  },
});

export const updateAdminSpecs = describeRoute({
  tags,
  description: 'Update admin profile',
  responses: {
    200: responseSpec('success', {
      description: 'Admin profile updated',
      schema: z.null(),
    }),
    ...errorSpecs,
  },
});

export const getAdminDetailsSpecs = describeRoute({
  tags,
  description: 'Get admin details',
  responses: {
    200: responseSpec('success', {
      description: 'Admin details fetched successfully',
      schema: getAdminDetailsSchema,
    }),
    ...errorSpecs,
  },
});
