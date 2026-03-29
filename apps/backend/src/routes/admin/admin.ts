import { Hono } from 'hono';
import { getAdminDetailsSpecs } from '@/docs/admin-docs';
import { checkPermission } from '@/lib/middlewares/permissions';
import { createSuccessResponse } from '@/lib/utils/response';
import { getAdminDetails } from '@/services/admins/queries';

const app = new Hono().basePath('/:admin-id');

app.get(
  '/',
  checkPermission({
    permissions: {
      user: ['list', 'impersonate'],
    },
  }),
  getAdminDetailsSpecs,
  async (c) => {
    const adminId = c.req.param('admin-id');
    const admin = await getAdminDetails(adminId);

    const res = createSuccessResponse(admin, 'Admin details fetched successfully');

    return c.json(res, 200);
  },
);

export default app;
