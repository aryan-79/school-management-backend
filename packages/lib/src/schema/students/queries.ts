import z from 'zod';
import { createPaginatedSuccessReponseSchema } from '@/utils';
import { baseClassSchema, baseStudentSchema, baseUserSchema, paginationSchema } from '../base';

export const getStudentsSchema = paginationSchema.extend({
  classId: z.uuid().optional(),
});

export type GetStudentsInput = z.infer<typeof getStudentsSchema>;

export const getStudentResponseSchema = baseStudentSchema.extend({
  user: baseUserSchema,
  class: baseClassSchema,
});

export const getPaginatedStudentsResponseSchema = createPaginatedSuccessReponseSchema(
  z.array(getStudentResponseSchema),
  'students',
);
