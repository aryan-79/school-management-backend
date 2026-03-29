import z from 'zod';
import { validateExtension } from '@/utils';
import { baseSignupSchema } from '../base';

export const registerStudentSchema = baseSignupSchema
  .extend({
    assignedClass: z.uuid('Please enter a valid class id'),
    scholarship: z
      .number('Please enter a valid number')
      .nonnegative('Scholarship must be greater or equal to 0')
      .max(100, 'Scholarship must be 100 or less')
      .optional(),
    scholarshipExpires: z.preprocess((val) => {
      if (val instanceof Date) {
        return val.toISOString();
      }
      return val;
    }, z.iso.datetime().optional()),
  })
  .superRefine((values, ctx) => {
    if (values.scholarship && !values.scholarshipExpires) {
      ctx.addIssue({
        code: 'custom',
        message: 'Please enter scholarship expiry time or remove scholarship',
        path: ['scholarship', 'scholarshipExpires'],
        input: values,
      });
    } else if (values.scholarshipExpires && !values.scholarship) {
      ctx.addIssue({
        code: 'custom',
        message: 'Please enter scholarship or remove scholarship expiry time',
        path: ['scholarshipExpires', 'scholarship'],
        input: values,
      });
    }
  });

export type RegisterStudentInput = z.infer<typeof registerStudentSchema>;

export const registrationFileSchema = z.object({
  file: z.file().superRefine((file, ctx) => {
    const { error } = validateExtension(file, ['xlsx', 'xlsm', 'ods']);

    if (error) {
      ctx.addIssue({
        code: 'custom',
        path: ['file'],
        message: error,
      });
    }
  }),
});

export const bulkRegisterStudentSchema = registerStudentSchema
  .omit({
    password: true,
    image: true,
    assignedClass: true,
  })
  .extend({
    academicYear: z.coerce.string().min(4, 'Academic year must be at least 4 digits').max(10),
    grade: z.coerce.string().toLowerCase(),
    section: z.string().toLowerCase().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.scholarship && !values.scholarshipExpires) {
      ctx.addIssue({
        code: 'custom',
        message: 'Please enter scholarship expiry time or remove scholarship',
        path: ['scholarship', 'scholarshipExpires'],
        input: values,
      });
    } else if (values.scholarshipExpires && !values.scholarship) {
      ctx.addIssue({
        code: 'custom',
        message: 'Please enter scholarship or remove scholarship expiry time',
        path: ['scholarshipExpires', 'scholarship'],
        input: values,
      });
    }
  });

export type BulkRegisterStudentInput = z.infer<typeof bulkRegisterStudentSchema>;

export const bulkRegisterStudentResponseSchema = z.object({
  invalid: z.array(
    z
      .object({
        error: z.string(),
        data: z.object({}).meta({
          description: 'This is the data that is invalid',
        }),
      })
      .nullable(),
  ),
  failed: bulkRegisterStudentSchema.array().nullable(),
  successful: z
    .object({
      id: z.string(),
      createdAt: z.iso.datetime(),
      updatedAt: z.iso.datetime(),
      rollNumber: z.string(),
      userId: z.string(),
      classId: z.uuid(),
    })
    .array(),
});
