import type { AdminProfileUpdateValues, AdminSignupValues } from '@repo/lib';
import { APIError } from 'better-auth';
import { auth } from '@/lib/auth';

export async function createAdmin(input: AdminSignupValues) {
  const { image, ...rest } = input;
  const { user } = await auth.api.createUser({
    body: {
      ...rest,
      role: 'admin',
      data: {
        image,
      },
    },
  });

  return user;
}

export async function updateAdmin(input: AdminProfileUpdateValues, headers: HeadersInit) {
  const { status } = await auth.api.updateUser({
    body: {
      ...input,
    },
    headers,
  });

  if (!status) {
    throw new APIError('INTERNAL_SERVER_ERROR', {
      message: 'Failed to update admin details',
      code: 'internal_server_error',
    });
  }
  return;
}
