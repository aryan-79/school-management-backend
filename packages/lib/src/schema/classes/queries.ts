import z from 'zod';
import { baseClassSchema, baseStudentSchema, baseSubjectSchema, baseTeacherSchema } from '../base';

export const getRepresentativesResponseSchema = z.object({
  id: z.string(),
  class: baseClassSchema,
  classRepresentative: baseStudentSchema.nullable(),
  coordinator: baseTeacherSchema.nullable(),
});

export const getClassResponseSchema = baseClassSchema.extend({
  subjects: z.array(baseSubjectSchema),
  representatives: getRepresentativesResponseSchema.omit({
    class: true,
  }),
});
export type GetClassResponse = z.infer<typeof getClassResponseSchema>;

export const getClassesResponseSchema = z.array(getClassResponseSchema);
export type GetClassesResponse = z.infer<typeof getClassesResponseSchema>;
