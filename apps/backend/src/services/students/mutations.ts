import { homedir } from 'node:os';
import { bulkRegisterStudentSchema, type RegisterStudentInput } from '@repo/lib';
import { and, eq, sql } from 'drizzle-orm';
import { HTTPException } from 'hono/http-exception';
import { auth } from '@/lib/auth';
import db from '@/lib/db';
import { classes, scholarships, students } from '@/lib/db/schema';
import { exportXLSX, parseExcel } from '@/lib/utils/excel';
import { generateRandomPassword } from '@/lib/utils/password';

export async function registerStudent(input: RegisterStudentInput) {
  const { name, email, password, image, assignedClass, ...rest } = input;

  try {
    const student = await db.transaction(async (tx) => {
      const { user } = await auth.api.createUser({
        body: {
          name,
          email,
          password,
          role: 'student',
          data: {
            image,
          },
        },
      });

      if (!user) throw new HTTPException(500, { message: 'Failed to create account' });

      const classDetails = await tx.query.classes.findFirst({
        where: eq(classes.id, assignedClass),
      });

      if (!classDetails) throw new HTTPException(404, { message: 'Assigned class not found' });

      const year = new Date().getFullYear().toString().slice(-2).padStart(2, '0');
      const cls = classDetails.grade;
      const section = classDetails.section;

      const sequenceName = `roll_${year}_${cls}`.toLowerCase().replace(/[^a-z0-9_]/g, '_');

      await tx.execute(sql`
        CREATE SEQUENCE IF NOT EXISTS ${sql.identifier(sequenceName)} START WITH 1
      `);

      const result = await tx.execute(
        sql.raw(`
    SELECT nextval('${sequenceName}') as seq
  `),
      );

      const sequenceNumber = result.rows[0].seq as number;

      const rollNumber = `${year}${cls}${section || ''}${sequenceNumber.toString().padStart(3, '0')}`;

      const [studentDetails] = await tx
        .insert(students)
        .values({
          userId: user.id,
          classId: assignedClass,
          rollNumber,
        })
        .returning();

      if (rest.scholarship && rest.scholarshipExpires) {
        await tx.insert(scholarships).values({
          scholarship: rest.scholarship,
          scholarshipExpires: new Date(rest.scholarshipExpires),
          studentId: studentDetails.id,
        });
      }

      return studentDetails;
    });

    return student;
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }

    console.error('Student registration error:', error);
    throw new HTTPException(500, {
      message: 'Failed to register student',
    });
  }
}

async function getClassId(academicYear: string, grade: string, section?: string) {
  const matchingClass = await db.query.classes.findFirst({
    columns: {
      id: true,
    },
    where: and(
      eq(classes.academicYear, academicYear),
      eq(classes.grade, grade),
      ...(section ? [eq(classes.section, section)] : []),
    ),
  });
  return matchingClass?.id;
}

export async function bulkRegisterStudents(file: File) {
  const parsedSheetData = await parseExcel(file);

  const invalidData: unknown[] = [];
  const failedRegisters: RegisterStudentInput[] = [];

  const dataWithRandomPassword = await Promise.all(
    parsedSheetData.map(async (d) => {
      const { success, data, error } = bulkRegisterStudentSchema.safeParse(d);

      if (!success) {
        console.error(`validatation failed for ${JSON.stringify(d, null, 2)}\n Error: ${error}`);
        invalidData.push({
          error,
          data: d,
        });
        return;
      }

      const { academicYear, grade, section, ...rest } = data;

      const assignedClassId = await getClassId(academicYear, grade, section);

      if (!assignedClassId) {
        invalidData.push({
          error: 'Class not found',
          data: d,
        });
        return;
      }

      const password = await generateRandomPassword();

      return {
        ...rest,
        password,
        assignedClass: assignedClassId,
      } satisfies RegisterStudentInput;
    }),
  );

  const validatedDataWithRandomPassword = dataWithRandomPassword.filter((el) => !!el);

  const successfulRegistrations: typeof validatedDataWithRandomPassword = [];

  const promises = validatedDataWithRandomPassword.map(async (data) => {
    try {
      const registeredStudent = await registerStudent(data);
      successfulRegistrations.push(data);
      return registeredStudent;
    } catch {
      failedRegisters.push(data);
    }
  });

  await Promise.all(promises);

  if (successfulRegistrations.length === 0) {
    throw new HTTPException(400, {
      message: 'Failed to register any student',
    });
  }

  if (process.env.NODE_ENV === 'development') {
    if (successfulRegistrations.length > 0) {
      exportXLSX(
        successfulRegistrations.sort((a, b) => {
          const name1 = a.name.toUpperCase();
          const name2 = b.name.toUpperCase();

          if (name1 < name2) {
            return -1;
          }
          if (name1 > name2) {
            return 1;
          }

          return 0;
        }),
        [
          {
            id: 'name',
            title: 'Name',
          },
          {
            id: 'email',
            title: 'Email',
          },
          {
            id: 'password',
            title: 'Password',
          },
        ],
        {
          dir: `${homedir()}/Documents/student-register-logs/`,
        },
      );
    }
  } else {
    //TODO: send mail with password to thier respective emails
    console.info('successful registrations: \n');
    console.table(successfulRegistrations);
  }

  return {
    invalid: invalidData.length === 0 ? null : invalidData,
    failed: failedRegisters.length === 0 ? null : failedRegisters,
    successful: successfulRegistrations,
  };
}
