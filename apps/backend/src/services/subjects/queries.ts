import { eq } from 'drizzle-orm';
import db from '@/lib/db';
import { subjects as subjectsTable } from '@/lib/db/schema';

export async function getSubjects(classId: string) {
  const subjects = await db.query.subjects.findMany({
    where: eq(subjectsTable.classId, classId),
  });

  return subjects;
}
