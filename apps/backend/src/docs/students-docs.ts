import {
  bulkRegisterStudentResponseSchema,
  getPaginatedStudentsResponseSchema,
  registerStudentSchema,
} from '@repo/lib';
import { describeRoute } from 'hono-openapi';
import { responseSpec } from '@/lib/utils/open-api';
import { errorSpecs } from './error-docs';

const tags = ['Students'];

export const registerStudentSpecs = describeRoute({
  tags,
  description: 'Register a student',
  responses: {
    201: responseSpec('success', {
      description: 'Student registered succesfully',
      schema: registerStudentSchema,
    }),
    ...errorSpecs,
  },
});

export const bulkRegisterSpecs = describeRoute({
  tags,
  description: 'Bulk register students',
  responses: {
    201: responseSpec('success', {
      description: 'Students registered succesfully',
      schema: bulkRegisterStudentResponseSchema,
    }),
    ...errorSpecs,
  },
});

export const getStudentsSpecs = describeRoute({
  tags,
  description: 'Get student lists',
  responses: {
    200: responseSpec('success', {
      description: 'Students fetched successfully',
      schema: getPaginatedStudentsResponseSchema,
    }),
    ...errorSpecs,
  },
});
