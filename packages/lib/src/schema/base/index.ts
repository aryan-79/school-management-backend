import z from 'zod';
import { roles } from '@/constants/roles';

export const metadataSchema = z.object({
  id: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const baseSignupSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .transform((val) => {
      return val
        .split(' ')
        .map((el) => el.replace(el.charAt(0), el.charAt(0).toUpperCase()))
        .join(' ');
    }),
  email: z.email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  image: z.url().optional(),
  // role: z.enum(roles, 'Enter a valid role'),
});

export const paginationSchema = z.object({
  page: z.coerce.number().positive('Page must be greater or equal to 1'),
  limit: z.coerce.number().positive('Limit must be greater or equal to 1'),
});

export const baseUserSchema = metadataSchema.extend({
  email: z.email(),
  name: z.string(),
  image: z.string().optional().nullable(),
  emailVerified: z.boolean(),
  role: z.enum(roles),
  banned: z.boolean().default(false),
  banReason: z.string().nullable(),
  banExpires: z.string().nullable(),
  twoFactorEnabled: z.boolean().default(false),
});

export const baseTeacherSchema = metadataSchema.extend({
  id: z.string(),
  userId: z.string(),
  position: z.string(),
  salary: z.number(),
  qualifications: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const baseExperienceSchema = z.object({
  position: z.string(),
  organization: z.string(),
  duration: z.string(),
});

// export const baseSubjectSchema = z.object({
//   id: z.string(),
//   classId: z.string(),
//   teacherId: z.string(),
// });
//
export const examSchema = z.object({
  term: z.string().min(1, 'Please enter the term e.g. 1st Term'),
  schedule: z.array(
    z.object({
      subject: z.uuid('Invalid subject id'),
      date: z.iso.date(),
      time: z
        .string()
        .regex(
          /^(0[1-9]|1[0-2]):[0-5][0-9]\s(AM|PM)\s-\s(0[1-9]|1[0-2]):[0-5][0-9]\s(AM|PM)$/,
          'Invalid time range format. Use HH:MM AM/PM - HH:MM AM/PM',
        ),
    }),
  ),
});

export const baseClassSchema = metadataSchema.extend({
  grade: z.string(),
  section: z.string(),
  academicYear: z.string().default('2025'),
  feeAmount: z.number(),
  exams: z.array(examSchema).nullable(),
});

export const baseSubjectSchema = z.object({
  id: z.uuid(),
  subjectName: z.string(),
});

export const baseStudentSchema = metadataSchema.extend({
  rollNumber: z.string(),
  scholarship: z.number().default(0),
  scholarshipExpires: z.iso.datetime().nullable(),
  lastPaymentDate: z.iso.datetime().nullable(),
});
