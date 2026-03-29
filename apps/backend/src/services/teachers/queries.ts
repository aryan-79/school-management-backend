import type { GetTeachersInput } from '@repo/lib';
import { getOffset } from '@repo/lib';
import { eq } from 'drizzle-orm';
import { HTTPException } from 'hono/http-exception';
import db from '@/lib/db';
import { users } from '@/lib/db/schema';
import { getTotalCount } from '../users';

/**
 * @param id - id from users table
 */
export async function getTeacher(id: string) {
  const teacher = await db.query.users.findFirst({
    where: eq(users.id, id),
    with: {
      teacher: {
        columns: {
          userId: false,
        },
        with: {
          subjects: {
            columns: {
              teacherId: false,
            },
          },
        },
      },
    },
  });

  if (!teacher) throw new HTTPException(404, { message: 'Teacher not found' });

  return teacher;
}

export async function getTeachers({ page, limit }: GetTeachersInput) {
  const offset = getOffset(page, limit);
  const teachers = await db.query.users.findMany({
    where: eq(users.role, 'teacher'),
    offset,
    limit,
    with: {
      teacher: {
        columns: {
          userId: false,
        },
        with: {
          subjects: true,
        },
      },
    },
  });

  const total = await getTotalCount('teacher');
  return { teachers, total };
}
