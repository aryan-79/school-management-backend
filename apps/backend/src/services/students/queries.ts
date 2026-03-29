import { type GetStudentsInput, getOffset, type Role } from "@repo/lib";
import { eq } from "drizzle-orm";
import db from "@/lib/db";
import { students as studentsTable } from "@/lib/db/schema";
import { getTotalCount } from "../users";

export async function getStudents(role: Role, params: GetStudentsInput) {
  const offset = getOffset(params.page, params.limit);

  const students = await db.query.students.findMany({
    where: params.classId
      ? eq(studentsTable.classId, params.classId)
      : undefined,
    limit: params.limit,
    offset,
    columns: {
      id: true,
      rollNumber: true,
      userId: false,
      classId: false,
      createdAt: false,
      updatedAt: false,
    },
    with: {
      user: {
        columns: {
          emailVerified: false,
          role: false,
          twoFactorEnabled: false,
        },
      },
      class: {
        columns: {
          id: true,
          grade: true,
          section: true,
          academicYear: true,
          feeAmount: role === "admin",
        },
      },
      scholarships: true,
    },
  });

  const total = await getTotalCount("student");

  return { students, total };
}
