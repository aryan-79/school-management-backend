import type { CreateClassInput, CreateSubjectInput } from '@repo/lib';
import { HTTPException } from 'hono/http-exception';
import db from '@/lib/db';
import { classes } from '@/lib/db/schema';

export async function createClass(input: CreateClassInput) {
  const res = await db.insert(classes).values(input).returning();

  if (!res) {
    throw new HTTPException(500, { message: 'Something went wrong. Failed to create class' });
  }

  return res;
}

export async function assignSubjectToClass(_classId: string, _subjects: CreateSubjectInput) {}
