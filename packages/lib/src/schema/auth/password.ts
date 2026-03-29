import z from 'zod';

export const passwordSchema = z.string().min(8, 'Password must be at least 8 characters long');

export const changePasswordSchema = z.object({
  currentPassword: passwordSchema,
  newPassword: passwordSchema,
  revokeOtherSessions: z.boolean(),
});

export type PasswordChangeInput = z.infer<typeof changePasswordSchema>;

export const resetPasswordRequestSchema = z.object({
  email: z.email(),
  redirectTo: z.url().optional(),
});

export type ResetPasswordRequest = z.infer<typeof resetPasswordRequestSchema>;

export const resetPasswordSchema = z.object({
  newPassword: passwordSchema,
  token: z.string(),
});

export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
