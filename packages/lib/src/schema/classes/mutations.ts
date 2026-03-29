import z from 'zod';

export const createClassSchema = z.object({
  grade: z.string('Class grade is required').toLowerCase().min(1, 'Class grade is required'),
  section: z.string('Enter section').toLowerCase().optional(),
  academicYear: z
    .string()
    .max(4, 'Please enter a valid year')
    .refine(
      (ctx) => {
        const year = Number(ctx);
        if (Number.isNaN(year)) return false;
        return true;
      },
      { error: 'Enter a valid number' },
    ),
  feeAmount: z.number('Fee amount for the class is required').positive('Fee amount must be greater than 0'),
});

export type CreateClassInput = z.infer<typeof createClassSchema>;

export const createClassResponseSchema = createClassSchema.extend({
  id: z.uuid(),
});
