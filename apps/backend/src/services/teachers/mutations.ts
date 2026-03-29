import { roles, type TeacherProfileUpdateValues, type TeacherRegisterValues } from '@repo/lib';
import { eq } from 'drizzle-orm';
import { HTTPException } from 'hono/http-exception';
import { auth } from '@/lib/auth';
import { FORBIDDEN_MESSAGE, UNAUTHORIZED_MESSAGE } from '@/lib/constants/messages';
import db from '@/lib/db';
import { teachers, users } from '@/lib/db/schema';
import type { Session } from '@/types';

export async function updateTeacherDetails(userId: string, updates: TeacherProfileUpdateValues, session?: Session) {
  if (!session) {
    throw new HTTPException(401, { message: UNAUTHORIZED_MESSAGE });
  }

  if (session.user.role !== roles[0] && userId !== session.user.id) {
    throw new HTTPException(403, { message: FORBIDDEN_MESSAGE });
  }

  const userTableUpdates: Partial<typeof users.$inferInsert> = {};

  if (updates.name) userTableUpdates.name = updates.name;
  if (updates.image) userTableUpdates.image = updates.image;

  const teacherTableUpdates: Partial<typeof teachers.$inferInsert> = {};

  if (updates.position !== undefined) teacherTableUpdates.position = updates.position;
  if (updates.salary !== undefined) teacherTableUpdates.salary = updates.salary;
  if (updates.qualifications !== undefined) teacherTableUpdates.qualifications = updates.qualifications;
  if (updates.experiences !== undefined) teacherTableUpdates.experiences = updates.experiences;

  const hasUserUpdates = Object.keys(userTableUpdates).length > 0;
  const hasTeacherUpdates = Object.keys(teacherTableUpdates).length > 0;

  await db.transaction(async (tx) => {
    if (hasUserUpdates) {
      await tx
        .update(users)
        .set({
          name: userTableUpdates.name,
          image: userTableUpdates.image,
        })
        .where(eq(users.id, userId))
        .returning({
          targetUserId: users.id,
        });
    }

    if (hasTeacherUpdates) {
      await tx
        .update(teachers)
        .set({
          position: teacherTableUpdates.position,
          salary: teacherTableUpdates.salary,
          qualifications: teacherTableUpdates.qualifications,
          experiences: teacherTableUpdates.experiences,
        })
        .where(eq(teachers.userId, userId));
    }
  });

  return true;
}

export async function registerTeacher(input: TeacherRegisterValues) {
  const { experiences, position, salary, qualifications, ...rest } = input;
  const user = await db.transaction(async (tx) => {
    const { user } = await auth.api.createUser({
      body: {
        name: rest.name,
        email: rest.email,
        password: rest.password,
        role: 'teacher',
        data: {
          image: rest.image,
        },
      },
    });

    await tx.insert(teachers).values({
      userId: user.id,
      salary,
      position,
      qualifications,
      experiences,
    });
    return user;
  });

  return user;
}
