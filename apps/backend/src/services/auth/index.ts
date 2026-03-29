import type { EmailLoginValues, ResetPasswordRequest, ResetPasswordSchema } from '@repo/lib';
import { HTTPException } from 'hono/http-exception';
import { auth } from '@/lib/auth';

export async function login(values: EmailLoginValues) {
  const res = await auth.api.signInEmail({
    body: values,
    asResponse: true,
  });
  return res;
}

export async function requestPasswordReset({ email, redirectTo }: ResetPasswordRequest) {
  const data = await auth.api.requestPasswordReset({
    body: {
      email,
      redirectTo,
    },
    asResponse: true,
  });

  return data;
}

export async function resetPassword(input: ResetPasswordSchema) {
  const { status } = await auth.api.resetPassword({
    body: input,
  });

  if (!status) {
    throw new HTTPException(500, {
      message: 'Something went wrong. Failed to reset password',
    });
  }

  return status;
}
