import { createMiddleware } from 'hono/factory';
import { HTTPException } from 'hono/http-exception';
import { auth } from '../auth';
import { UNAUTHORIZED_MESSAGE } from '../constants/messages';

// type Permissions = ReturnType<typeof ac.newRole>['statements'];

type PermissionCheckPayload = Parameters<typeof auth.api.userHasPermission>[0]['body'];

export const checkPermission = (body: PermissionCheckPayload) =>
  createMiddleware(async (c, next) => {
    const session = c.get('session');

    console.log('session: ', session);

    if (!session) {
      throw new HTTPException(401, {
        message: UNAUTHORIZED_MESSAGE,
      });
    }

    const { error, success } = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        ...body,
      },
    });

    if (error || !success) {
      throw new HTTPException(403, { message: "You don't have the permission to perform this action" });
    }
    await next();
  });
