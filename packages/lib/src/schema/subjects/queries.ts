import z from 'zod';
import { baseClassSchema, baseSubjectSchema, baseTeacherSchema, paginationSchema } from '../base';

export const getSubjectResponseSchema = baseSubjectSchema;
export const getSubjectsResponseSchema = z.array(baseSubjectSchema);

export const getSubjectWithRelationsResponseSchema = baseSubjectSchema.extend({
  class: baseClassSchema,
  teacher: baseTeacherSchema,
});

export type SubjectWithRelations = z.infer<typeof getSubjectWithRelationsResponseSchema>;

export const getSubjectsSchema = paginationSchema;

export type GetSubjectsInput = z.infer<typeof getSubjectsSchema>;
