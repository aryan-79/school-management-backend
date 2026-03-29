import { adminProfileUpdateSchema, adminSignupSchema } from '@repo/lib';
import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { createAdminSpecs, getAdminDetailsSpecs, updateAdminSpecs } from '@/docs/admin-docs';
import { UNAUTHORIZED_MESSAGE } from '@/lib/constants/messages';
import { checkPermission } from '@/lib/middlewares/permissions';
import { createSuccessResponse } from '@/lib/utils/response';
import { validator } from '@/lib/utils/validator';
import { createAdmin, updateAdmin } from '@/services/admins';
import { getAdminDetails } from '@/services/admins/queries';

const app = new Hono();

app.post(
  '/',
  createAdminSpecs,
  checkPermission({
    permission: {
      user: ['create', 'impersonate'],
    },
  }),
  validator('json', adminSignupSchema),
  async (c) => {
    const user = await createAdmin(c.req.valid('json'));
    const response = createSuccessResponse(user, 'Admin created successfully');
    return c.json(response, 200);
  },
);

app.patch('/', updateAdminSpecs, validator('json', adminProfileUpdateSchema), async (c) => {
  const input = c.req.valid('json');
  const headers = c.req.raw.headers;
  await updateAdmin(input, headers);
  const res = createSuccessResponse(null, 'Details updated successfully');
  return c.json(res, 200);
});

app.get(
  '/me',
  getAdminDetailsSpecs,
  checkPermission({
    permissions: {
      user: ['list', 'impersonate'],
    },
  }),
  async (c) => {
    const session = c.get('session');
    if (!session?.user) {
      throw new HTTPException(401, { message: UNAUTHORIZED_MESSAGE });
    }
    const admin = await getAdminDetails(session.user.id);

    const res = createSuccessResponse(admin, 'Admin details fetched successfully');

    return c.json(res, 200);
  },
);

export default app;
