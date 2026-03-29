import type { Role } from '@repo/lib';
import { eq } from 'drizzle-orm';
import db from '@/lib/db';
import { users } from '@/lib/db/schema';

export async function getTotalCount(role?: Role) {
  const total = await db.$count(users, role && eq(users.role, 'teacher'));

  return total;
}
