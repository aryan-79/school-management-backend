import { and, eq } from 'drizzle-orm';
import { HTTPException } from 'hono/http-exception';
import db from '@/lib/db';
import { users } from '@/lib/db/schema';

export async function getAdminDetails(id: string) {
  const admin = await db.query.users.findFirst({
    where: and(eq(users.id, id), eq(users.role, 'admin')),
  });

  if (!admin) {
    throw new HTTPException(404, {
      message: 'Admin does not exist',
    });
  }

  return admin;
}
