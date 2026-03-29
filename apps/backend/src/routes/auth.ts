import { changePasswordSchema, emailLoginSchema, resetPasswordRequestSchema, resetPasswordSchema } from '@repo/lib';
import { Hono } from 'hono';
import { changePasswordSpec, loginRouteSpec, requestPasswordResetSpec, resetPasswordSpec } from '@/docs/auth-docs';
import { auth } from '@/lib/auth';
import { validator } from '@/lib/utils/validator';
import { login, requestPasswordReset, resetPassword } from '@/services/auth';

const app = new Hono().basePath('/api/auth');

app.post('login', loginRouteSpec, validator('json', emailLoginSchema), async (c) => {
  return await login(c.req.valid('json'));
});

app.post(
  'request-password-reset',
  requestPasswordResetSpec,
  validator('json', resetPasswordRequestSchema),
  async (c) => {
    const input = c.req.valid('json');
    return await requestPasswordReset(input);
  },
);

app.post('reset-password', resetPasswordSpec, validator('json', resetPasswordSchema), async (c) => {
  const input = c.req.valid('json');

  await resetPassword(input);

  return c.json(
    {
      success: true,
      message: 'Password reset successfully',
    },
    200,
  );
});

app.patch('update-password', changePasswordSpec, validator('json', changePasswordSchema), async (c) => {
  return await auth.api.changePassword({
    body: c.req.valid('json'),
    headers: c.req.header(),
    asResponse: true,
  });
});

app.get('docs', async (c) => {
  const specs = await auth.api.generateOpenAPISchema();
  return c.json(specs);
});

export default app;
