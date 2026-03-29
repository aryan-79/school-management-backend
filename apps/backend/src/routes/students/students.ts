import { getStudentsSchema, type Role, registerStudentSchema, registrationFileSchema } from '@repo/lib';
import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { bulkRegisterSpecs, getStudentsSpecs, registerStudentSpecs } from '@/docs/students-docs';
import { checkPermission } from '@/lib/middlewares/permissions';
import { createPaginatedSuccessResponse, createSuccessResponse } from '@/lib/utils/response';
import { validator } from '@/lib/utils/validator';
import { bulkRegisterStudents, getStudents, registerStudent } from '@/services/students';

const app = new Hono();

app.post(
  '/',
  checkPermission({
    permission: {
      students: ['create'],
    },
  }),
  registerStudentSpecs,
  validator('json', registerStudentSchema),
  async (c) => {
    const studentData = c.req.valid('json');
    const result = await registerStudent(studentData);
    const res = createSuccessResponse(result, 'Student registered successfully');
    return c.json(res, 201);
  },
);

app.get(
  '/',
  checkPermission({
    permission: {
      students: ['read'],
    },
  }),
  getStudentsSpecs,
  validator('query', getStudentsSchema),
  async (c) => {
    const params = c.req.valid('query');
    const session = c.get('session');
    const { students, total } = await getStudents((session?.user?.role as Role) || 'student', params);
    const res = createPaginatedSuccessResponse(students, 'Students fetched successfully', 'students', {
      page: params.page,
      limit: params.limit,
      total,
    });
    return c.json(res, 200);
  },
);

app.post('/bulk', bulkRegisterSpecs, validator('form', registrationFileSchema), async (c) => {
  const { file } = c.req.valid('form');
  const res = await bulkRegisterStudents(file);

  return c.json(res, 201);
});

export default app;
