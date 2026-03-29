import z from 'zod';
import { createPaginatedSuccessReponseSchema } from '@/utils/pagination';
import { baseExperienceSchema, baseSubjectSchema, baseTeacherSchema, baseUserSchema, paginationSchema } from '../base';

export const getTeachers = paginationSchema;
export type GetTeachersInput = z.infer<typeof getTeachers>;

const teacherSchema = baseUserSchema.extend({
  teacher: baseTeacherSchema.extend({
    experiences: z.array(baseExperienceSchema).nullable(),
    subjects: z.array(baseSubjectSchema),
  }),
});

export type Teacher = z.infer<typeof teacherSchema>;

export const getTeacherSchema = z.object({
  id: z.string(),
});

export type GetTeacherInput = z.infer<typeof getTeacherSchema>;

export const getTeacherResponse = teacherSchema;

export const getTeachersResponse = createPaginatedSuccessReponseSchema(z.array(teacherSchema), 'teachers');

export type PaginatedTeachersResponse = z.infer<typeof getTeachersResponse>;
