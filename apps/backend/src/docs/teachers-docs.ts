import {
  getTeacherResponse,
  getTeachersResponse,
  teacherProfileUpdateResponse,
  teacherRegisterSchema,
} from '@repo/lib';
import { describeRoute } from 'hono-openapi';
import { responseSpec } from '@/lib/utils/open-api';
import { errorSpecs } from './error-docs';

const tags = ['Teachers'];

export const teacherRegisterSpecs = describeRoute({
  tags,
  description: 'Register teacher',
  responses: {
    201: responseSpec('success', {
      description: 'Teacher registered succesfully',
      schema: teacherRegisterSchema,
    }),
  },
});

export const getTeacherDetailsSpecs = describeRoute({
  tags,
  description: 'Get teacher details',
  responses: {
    200: responseSpec('success', {
      description: 'Teacher details fetched succesfully',
      schema: getTeacherResponse,
    }),
    404: responseSpec('error', {
      description: 'Teacher not found',
    }),
  },
});

export const paginatedTeachersSpecs = describeRoute({
  tags,
  description: 'Get paginated teachers response',
  responses: {
    200: responseSpec('success', {
      description: 'Teachers fetched succesfully',
      schema: getTeachersResponse,
    }),
    ...errorSpecs,
  },
});

export const teacherProfileUpdateSpecs = describeRoute({
  tags,
  description: 'Update teacher profile',
  responses: {
    200: responseSpec('success', {
      description: 'Teacher profile updated succesfully',
      schema: teacherProfileUpdateResponse,
    }),
    ...errorSpecs,
  },
});
