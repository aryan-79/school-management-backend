import {
  changePasswordSchema,
  loggedinResponseSchema,
  requestResetPasswordResponse,
  resetPasswordResponse,
} from '@repo/lib';
import { describeRoute } from 'hono-openapi';
import { responseSpec } from '@/lib/utils/open-api';
import { errorSpecs } from './error-docs';

const tags = ['Auth'];

export const loginRouteSpec = describeRoute({
  tags,
  description: 'Login with email and password',
  responses: {
    200: responseSpec('success', {
      description: 'Logged in successfully',
      schema: loggedinResponseSchema,
    }),
    401: responseSpec('error', {
      description: 'Invalid email or password',
    }),
  },
});

export const requestPasswordResetSpec = describeRoute({
  tags,
  description: 'Request a password reset',
  responses: {
    200: responseSpec('success', {
      description: 'Password reset link sent to email',
      schema: requestResetPasswordResponse,
    }),
  },
});

export const resetPasswordSpec = describeRoute({
  tags,
  description: 'Reset your password',
  responses: {
    200: responseSpec('success', {
      description: 'Password reset successfully',
      schema: resetPasswordResponse,
    }),
    400: errorSpecs[400],
  },
});

export const changePasswordSpec = describeRoute({
  tags,
  description: 'Change password',
  responses: {
    200: responseSpec('success', {
      description: 'Password changed successfully',
      schema: changePasswordSchema,
    }),
  },
});
