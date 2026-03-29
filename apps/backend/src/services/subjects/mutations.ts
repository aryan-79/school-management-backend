import type { CreateSubjectsInput } from '@repo/lib';
import db from '@/lib/db';
import { subjects as subjectsTable } from '@/lib/db/schema';

export async function createSubjects(classId: string, { subjects }: CreateSubjectsInput) {
  const result = await db
    .insert(subjectsTable)
    .values(
      subjects.map((subject) => ({ subjectName: subject.subjectName, teacherId: subject.assignedTeacherId, classId })),
    )
    .returning();
  return result;
}
