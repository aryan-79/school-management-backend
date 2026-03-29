import z from 'zod';
import { baseSignupSchema } from '../base';

export const teacherRegisterSchema = baseSignupSchema.extend({
  position: z.string().min(1, "Teacher's position is required"),
  qualifications: z.string().min(1, "Teacher's qualifications are required"),
  salary: z
    .number({
      error: (iss) => (iss.input === undefined ? "Teacher's salary is required" : 'Please enter a valid number'),
    })
    .positive("Teacher's salary must be positive"),
  experiences: z
    .array(
      z.object({
        position: z.string().min(1, "Teacher's position is required"),
        organization: z.string().min(1, "Please enter the organization they've worked previously"),
        duration: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])\s*to\s*\d{4}-(0[1-9]|1[0-2])$/, {
          error: (iss) =>
            iss.input === undefined
              ? "Please enter duration they've worked for the organization"
              : 'Work duration must be in format `YYYY-MM to YYYY-MM`',
        }),
      }),
    )
    .optional(),
});

export type TeacherRegisterValues = z.infer<typeof teacherRegisterSchema>;

export const teacherProfileUpdateSchema = teacherRegisterSchema.partial().omit({
  email: true,
  password: true,
});

export type TeacherProfileUpdateValues = z.infer<typeof teacherProfileUpdateSchema>;

export const teacherProfileUpdateResponse = z.object({
  updated: z.boolean().default(true),
});
