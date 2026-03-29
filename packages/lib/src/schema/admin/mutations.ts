import z from 'zod';
import { baseSignupSchema } from '../base';

export const adminSignupSchema = baseSignupSchema;

export type AdminSignupValues = z.infer<typeof adminSignupSchema>;

export const adminProfileUpdateSchema = baseSignupSchema.partial().omit({
  email: true,
  password: true,
});

export type AdminProfileUpdateValues = z.infer<typeof adminProfileUpdateSchema>;

export const adminCreatedResponseSchema = z.object({
  name: z.string(),
  role: z.literal('admin'),
});
