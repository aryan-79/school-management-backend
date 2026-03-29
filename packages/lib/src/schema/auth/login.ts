import z from 'zod';
import { baseUserSchema } from '../base';

export const emailLoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  rememberMe: z.boolean().optional(),
  callbackUrl: z.url().optional(),
});

export type EmailLoginValues = z.infer<typeof emailLoginSchema>;

export const loggedinResponseSchema = z.object({
  redirect: z.boolean(),
  token: z.string(),
  url: z.string().optional(),
  user: baseUserSchema,
});

export type LoggedinResponse = z.infer<typeof loggedinResponseSchema>;

export const requestResetPasswordResponse = z.object({
  status: z.boolean(),
});

export const resetPasswordResponse = z.object({
  success: z.boolean().default(true),
  message: z.string().default('Password reset successfully'),
});
